import { AppError } from "../../lib/errors.js";
import { hashPassword, verifyPassword } from "../../lib/password.js";
import { prisma } from "../../lib/prisma.js";
import { createToken, hashToken } from "../../lib/tokens.js";

const MINUTE = 60 * 1000;
const SESSION_TTL = (Number(process.env.SESSION_TTL_MINUTES) || 30) * MINUTE;
const RENEW_LIMIT = 7 * 24 * 60 * MINUTE;

// Checked when the email is unknown, so both failures take a similar time.
const dummyHash = await hashPassword("not-a-real-password-1");

// `data` must be the cleaned result of parseRegistration.
export async function registerUser(data) {
  const { password, ...profile } = data;
  const passwordHash = await hashPassword(password);

  try {
    return await prisma.user.create({
      data: { ...profile, passwordHash },
      // Only these are sent back. The hash never leaves (NFR-01).
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        department: true,
        yearOfStudy: true,
      },
    });
  } catch (error) {
    // P2002 means a unique value already exists. Here that is the email.
    if (error.code === "P2002") {
      throw new AppError(409, "EMAIL_TAKEN", "Email is already registered", "email");
    }
    throw error;
  }
}

// FR-AC-06: 5 failures in a row lock the account for 15 minutes.
async function recordFailure(userId) {
  const { failedLoginCount } = await prisma.user.update({
    where: { id: userId },
    data: { failedLoginCount: { increment: 1 } },
    select: { failedLoginCount: true },
  });
  if (failedLoginCount >= 5) {
    await prisma.user.update({
      where: { id: userId },
      data: { failedLoginCount: 0, lockedUntil: new Date(Date.now() + 15 * MINUTE) },
    });
  }
}

export async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (user?.lockedUntil && user.lockedUntil > new Date()) {
    throw new AppError(429, "ACCOUNT_LOCKED", "Too many failed attempts. Try again later");
  }

  const matches = await verifyPassword(password, user?.passwordHash ?? dummyHash);
  if (user && !matches) await recordFailure(user.id);

  // One message for every failure, so nobody learns which emails exist.
  if (!user || !matches || !user.isActive) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect");
  }

  // A successful sign-in ends the run of failures.
  await prisma.user.update({
    where: { id: user.id },
    data: { failedLoginCount: 0, lockedUntil: null },
  });

  const token = createToken();
  const now = Date.now();
  const session = await prisma.session.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(token),
      expiresAt: new Date(now + SESSION_TTL),
      renewableUntil: new Date(now + RENEW_LIMIT),
    },
  });

  return { token, expiresAt: session.expiresAt };
}

export async function logoutSession(sessionId) {
  await prisma.session.update({
    where: { id: sessionId },
    data: { endedAt: new Date() },
  });
}
export async function changePassword(userId, sessionId, { currentPassword, newPassword }) {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!(await verifyPassword(currentPassword, user.passwordHash))) {
    throw new AppError(400, "WRONG_PASSWORD", "Current password is incorrect", "currentPassword");
  }

  const passwordHash = await hashPassword(newPassword);

  // Both changes are saved together or not at all (NFR-04).
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { passwordHash } }),
    // Signs out every other session of this user.
    prisma.session.updateMany({
      where: { userId, id: { not: sessionId }, endedAt: null },
      data: { endedAt: new Date() },
    }),
  ]);
}