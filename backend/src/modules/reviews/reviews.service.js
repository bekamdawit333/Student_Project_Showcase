import { prisma } from "../../lib/prisma.js";
import { validateReason, parseProjectId } from "./reviews.schema.js";

function fail(status, code, message) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  throw error;
}

function projectDetails() {
  return {
    author: {
      select: {
        id: true,
        fullName: true,
        email: true,
      },
    },
    tags: {
      include: {
        tag: true,
      },
    },
  };
}

async function getPendingProject(tx, projectId, moderatorId) {
  const project = await tx.project.findFirst({
    where: {
      id: projectId,
      deletedAt: null,
    },
  });

  if (!project) {
    fail(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  if (project.authorId === moderatorId) {
    fail(403, "CANNOT_REVIEW_OWN_PROJECT", "You cannot review your own project.");
  }

  if (project.status !== "PENDING_REVIEW") {
    fail(409, "INVALID_PROJECT_STATUS", "Project is not awaiting review.");
  }

  return project;
}

export async function getReviewQueue() {
  return prisma.project.findMany({
    where: {
      status: "PENDING_REVIEW",
      deletedAt: null,
    },
    include: projectDetails(),
    orderBy: {
      submittedAt: "asc",
    },
  });
}

async function makeDecision(
  moderatorId,
  rawProjectId,
  decision,
  status,
  reason = null
) {
  const projectId = parseProjectId(rawProjectId);

  return prisma.$transaction(async (tx) => {
    await getPendingProject(tx, projectId, moderatorId);

    const project = await tx.project.update({
      where: { id: projectId },
      data: {
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
      },
      include: projectDetails(),
    });

    await tx.reviewDecision.create({
      data: {
        projectId,
        moderatorId,
        decision,
        reason,
      },
    });

    return project;
  });
}

export async function approveProject(moderatorId, rawProjectId) {
  return makeDecision(
    moderatorId,
    rawProjectId,
    "APPROVED",
    "PUBLISHED"
  );
}

export async function rejectProject(moderatorId, rawProjectId, rawReason) {
  const reason = validateReason(rawReason);

  return makeDecision(
    moderatorId,
    rawProjectId,
    "REJECTED",
    "REJECTED",
    reason
  );
}

export async function unpublishProject(moderatorId, rawProjectId, rawReason) {
  const reason = validateReason(rawReason);

  const projectId = parseProjectId(rawProjectId);

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.findFirst({
      where: {
        id: projectId,
        deletedAt: null,
      },
    });

    if (!project) {
      fail(404, "PROJECT_NOT_FOUND", "Project not found.");
    }

    if (project.authorId === moderatorId) {
      fail(403, "CANNOT_REVIEW_OWN_PROJECT", "You cannot review your own project.");
    }

    if (project.status !== "PUBLISHED") {
      fail(409, "INVALID_PROJECT_STATUS", "Only published projects can be unpublished.");
    }

    const updated = await tx.project.update({
      where: { id: projectId },
      data: {
        status: "REJECTED",
        publishedAt: null,
      },
      include: projectDetails(),
    });

    await tx.reviewDecision.create({
      data: {
        projectId,
        moderatorId,
        decision: "UNPUBLISHED",
        reason,
      },
    });

    return updated;
  });
}

export async function getProjectDecisions(rawProjectId) {
  const projectId = parseProjectId(rawProjectId);

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      deletedAt: null,
    },
  });

  if (!project) {
    fail(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  return prisma.reviewDecision.findMany({
    where: { projectId },
    include: {
      moderator: {
        select: {
          id: true,
          fullName: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}