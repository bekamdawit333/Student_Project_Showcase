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
export async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  const matches = await verifyPassword(password, user?.passwordHash ?? dummyHash);

  // One message for every failure, so nobody learns which emails exist.
  if (!user || !matches || !user.isActive) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect");
  }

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