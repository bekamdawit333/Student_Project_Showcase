import { AppError } from "../lib/errors.js";
import { prisma } from "../lib/prisma.js";
import { hashToken } from "../lib/tokens.js";

const SESSION_TTL = (Number(process.env.SESSION_TTL_MINUTES) || 30) * 60 * 1000;

function unauthorized() {
  return new AppError(401, "UNAUTHORIZED", "Please sign in");
}

async function loadUser(req) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  if (scheme !== "Bearer" || !token) throw unauthorized();

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  });
  const now = Date.now();
  if (!session || session.endedAt || session.expiresAt.getTime() <= now || !session.user.isActive) {
    throw unauthorized();
  }

  // Activity moves the expiry forward, but never past the 7-day limit.
  const expiresAt = new Date(Math.min(now + SESSION_TTL, session.renewableUntil.getTime()));
  await prisma.session.update({
    where: { id: session.id },
    data: { lastSeenAt: new Date(now), expiresAt },
  });

  req.user = { id: session.user.id, role: session.user.role };
  req.sessionId = session.id;
}

// For operations that need a signed-in user.
export async function authenticate(req, res, next) {
  await loadUser(req);
  next();
}

// For operations visitors may also use. A token that is sent must still be valid.
export async function optionalAuthenticate(req, res, next) {
  if (req.headers.authorization) await loadUser(req);
  next();
}