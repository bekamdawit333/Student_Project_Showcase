import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";

// Like a published project.
export async function likeProject(projectId, userId) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      status: "PUBLISHED",
      deletedAt: null,
    },
    select: {
      id: true,
      authorId: true,
    },
  });

  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }

  // A user cannot like their own project.
  if (project.authorId === userId) {
    throw new AppError(403, "FORBIDDEN", "You cannot like your own project");
  }

  try {
    await prisma.like.create({
      data: {
        projectId,
        userId,
      },
    });
  } catch (error) {
    // P2002 means a unique constraint was violated.
    // The composite primary key prevents duplicate likes.
    if (error.code === "P2002") {
      throw new AppError(
        409,
        "ALREADY_LIKED",
        "You have already liked this project",
      );
    }

    throw error;
  }

  return {
    message: "Project liked successfully",
  };
}

// Remove the authenticated user's like.
export async function unlikeProject(projectId, userId) {
  const result = await prisma.like.deleteMany({
    where: {
      projectId,
      userId,
    },
  });

  if (result.count === 0) {
    throw new AppError(
      404,
      "LIKE_NOT_FOUND",
      "You have not liked this project",
    );
  }

  return {
    message: "Project unliked successfully",
  };
}
