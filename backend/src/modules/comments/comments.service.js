import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";
import { getProject } from "../browse/browse.service.js";

const commentAuthorSelect = {
  id: true,
  fullName: true,
  department: true,
  yearOfStudy: true,
};

export async function listComments(projectId, user) {
  // Check that this user is allowed to see the project.
  await getProject(projectId, user);

  return prisma.comment.findMany({
    where: {
      projectId,
      removedAt: null,
    },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    select: {
      id: true,
      projectId: true,
      body: true,
      createdAt: true,
      updatedAt: true,
      author: {
        select: commentAuthorSelect,
      },
    },
  });
}

export async function createComment(projectId, userId, body) {
  // Check project visibility before allowing a comment.
  await getProject(projectId, { id: userId, role: "STUDENT" });

  return prisma.comment.create({
    data: {
      projectId,
      authorId: userId,
      body,
    },
    select: {
      id: true,
      projectId: true,
      body: true,
      createdAt: true,
      updatedAt: true,
      author: {
        select: commentAuthorSelect,
      },
    },
  });
}

export async function updateComment(commentId, userId, body) {
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!comment || comment.removedAt) {
    throw new AppError(404, "NOT_FOUND", "Comment not found");
  }

  if (comment.authorId !== userId) {
    throw new AppError(403, "FORBIDDEN", "You can only edit your own comments");
  }

  return prisma.comment.update({
    where: { id: commentId },
    data: { body },
    select: {
      id: true,
      projectId: true,
      body: true,
      createdAt: true,
      updatedAt: true,
      author: {
        select: commentAuthorSelect,
      },
    },
  });
}

export async function deleteComment(commentId, userId) {
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!comment || comment.removedAt) {
    throw new AppError(404, "NOT_FOUND", "Comment not found");
  }

  if (comment.authorId !== userId) {
    throw new AppError(
      403,
      "FORBIDDEN",
      "You can only delete your own comments",
    );
  }

  await prisma.comment.delete({
    where: { id: commentId },
  });

  return { message: "Comment deleted successfully" };
}

export async function moderateRemoveComment(commentId, moderatorId, reason) {
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!comment || comment.removedAt) {
    throw new AppError(404, "NOT_FOUND", "Comment not found");
  }

  return prisma.comment.update({
    where: { id: commentId },
    data: {
      removedAt: new Date(),
      removedById: moderatorId,
      removalReason: reason,
    },
    select: {
      id: true,
      projectId: true,
      body: true,
      removedAt: true,
      removedById: true,
      removalReason: true,
    },
  });
}
