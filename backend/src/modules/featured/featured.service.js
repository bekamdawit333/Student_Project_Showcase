import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";

// Get Monday at 00:00 UTC for the current week.
function getWeekStart(date = new Date()) {
  const monday = new Date(date);
  monday.setUTCHours(0, 0, 0, 0);

  const day = monday.getUTCDay();
  const daysSinceMonday = (day + 6) % 7;

  monday.setUTCDate(monday.getUTCDate() - daysSinceMonday);

  return monday;
}

// Select a project as the featured project for this week.

export async function selectFeaturedProject(projectId, moderatorId) {
  const currentWeekStart = getWeekStart();

  const previousWeekStart = new Date(currentWeekStart);
  previousWeekStart.setUTCDate(previousWeekStart.getUTCDate() - 7);

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.findFirst({
      where: {
        id: projectId,
        status: "PUBLISHED",
        deletedAt: null,
      },
      select: { id: true },
    });

    if (!project) {
      throw new AppError(404, "NOT_FOUND", "Published project not found");
    }

    const existingFeature = await tx.featuredProject.findUnique({
      where: { weekStart: currentWeekStart },
    });

    if (existingFeature) {
      throw new AppError(
        409,
        "FEATURE_ALREADY_SELECTED",
        "A featured project has already been selected this week",
      );
    }

    const previousFeature = await tx.featuredProject.findUnique({
      where: { weekStart: previousWeekStart },
    });

    if (previousFeature?.projectId === projectId) {
      throw new AppError(
        409,
        "CONSECUTIVE_FEATURE",
        "This project was featured last week",
      );
    }

    // End the previous week's feature period.
    if (previousFeature && !previousFeature.endedAt) {
      await tx.featuredProject.update({
        where: { id: previousFeature.id },
        data: { endedAt: currentWeekStart },
      });
    }

    return tx.featuredProject.create({
      data: {
        weekStart: currentWeekStart,
        projectId,
        chosenById: moderatorId,
      },
    });
  });
}

// Get the featured project for the current week.
export async function getCurrentFeaturedProject() {
  const weekStart = getWeekStart();

  const feature = await prisma.featuredProject.findUnique({
    where: {
      weekStart,
    },
  });

  if (!feature) {
    return null;
  }

  const project = await prisma.project.findFirst({
    where: {
      id: feature.projectId,
      status: "PUBLISHED",
      deletedAt: null,
    },
  });

  if (!project) {
    return null;
  }

  return {
    ...feature,
    project,
  };
}

// Get previous featured selections.
export async function getFeaturedHistory() {
  return prisma.featuredProject.findMany({
    orderBy: {
      weekStart: "desc",
    },
  });
}
