import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";

const SAFE_FIELDS = { id: true, fullName: true, email: true, role: true, isActive: true };

// P2025 means there is no record with that id.
function notFoundIfMissing(error) {
  if (error.code === "P2025") throw new AppError(404, "NOT_FOUND", "User not found");
  throw error;
}

export async function grantModerator(userId) {
  return prisma.user
    .update({ where: { id: userId }, data: { role: "MODERATOR" }, select: SAFE_FIELDS })
    .catch(notFoundIfMissing);
}

export async function setAccountStatus(actorId, userId, isActive) {
  if (!isActive && actorId === userId) {
    throw new AppError(409, "CANNOT_DEACTIVATE_SELF", "You cannot deactivate your own account");
  }

  const changes = [
    prisma.user.update({ where: { id: userId }, data: { isActive }, select: SAFE_FIELDS }),
  ];
  if (!isActive) {
    changes.push(
      prisma.session.updateMany({
        where: { userId, endedAt: null },
        data: { endedAt: new Date() },
      }),
    );
  }

  const [user] = await prisma.$transaction(changes).catch(notFoundIfMissing);
  return user;
}