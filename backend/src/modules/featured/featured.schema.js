import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";

// Calculate Monday at 00:00 UTC for a given week.
function getWeekStart(date = new Date()) {
  const monday = new Date(date);

  monday.setUTCHours(0, 0, 0, 0);

  const day = monday.getUTCDay();
  const daysSinceMonday = (day + 6) % 7;

  monday.setUTCDate(monday.getUTCDate() - daysSinceMonday);

  return monday;
}

// Select or replace the featured project for the current week.
export async function selectFeaturedProject(projectId, moderatorId) {
  const currentWeekStart = getWeekStart();

  // Calculate the previous week's Monday.
  const previousWeekStart = new Date(currentWeekStart);

  previousWeekStart.setUTCDate(previousWeekStart.getUTCDate() - 7);

  return prisma.$transaction(async (tx) => {
    // 1. Check whether the project exists and is published.
    const project = await tx.project.findFirst({
      where: {
        id: projectId,
        status: "PUBLISHED",
        deletedAt: null,
      },
      select: {
        id: true,
      },
    });

    if (!project) {
      throw new AppError(404, "NOT_FOUND", "Published project not found");
    }

    // 2. Find last week's featured project.
    const previousFeature = await tx.featuredProject.findUnique({
      where: {
        weekStart: previousWeekStart,
      },
    });

    // 3. Prevent the same project from being featured
    // in two consecutive weeks.
    if (previousFeature?.projectId === projectId) {
      throw new AppError(
        409,
        "CONSECUTIVE_FEATURE",
        "This project was featured last week and cannot be selected again",
      );
    }

    // 4. Create this week's selection if it doesn't exist.
    // If it exists, replace the selected project.
    return tx.featuredProject.upsert({
      where: {
        weekStart: currentWeekStart,
      },

      create: {
        weekStart: currentWeekStart,
        projectId,
        chosenById: moderatorId,
      },

      update: {
        projectId,
        chosenById: moderatorId,
        endedAt: null,
      },
    });
  });
}

// Retrieve the current week's featured project.
export async function getCurrentFeaturedProject() {
  const weekStart = getWeekStart();

  return prisma.featuredProject.findFirst({
    where: {
      weekStart,
      endedAt: null,
      project: {
        status: "PUBLISHED",
        deletedAt: null,
      },
    },

    select: {
      id: true,
      weekStart: true,
      createdAt: true,

      project: {
        select: {
          id: true,
          title: true,
          summary: true,
          description: true,
          courseOrClub: true,
          links: true,
          publishedAt: true,

          author: {
            select: {
              id: true,
              fullName: true,
              department: true,
              yearOfStudy: true,
            },
          },

          tags: {
            select: {
              tag: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },
      },
    },
  });
}

// Retrieve previous and current featured-project history.
export async function getFeaturedHistory() {
  return prisma.featuredProject.findMany({
    orderBy: {
      weekStart: "desc",
    },

    select: {
      id: true,
      weekStart: true,
      endedAt: true,
      createdAt: true,

      project: {
        select: {
          id: true,
          title: true,
          summary: true,
          status: true,
          deletedAt: true,
        },
      },

      chosenBy: {
        select: {
          id: true,
          fullName: true,
        },
      },
    },
  });
}
