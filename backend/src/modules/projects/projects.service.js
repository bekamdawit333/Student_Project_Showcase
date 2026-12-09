import { prisma } from "../../lib/prisma.js";
import { validateProject, parseProjectId } from "./projects.schema.js";
import { AppError } from "../../lib/errors.js";

const DRAFT_LIMIT = 10;

function error(status, code, message) {
  throw new AppError(status, code, message);
}



function present(project) {
  if (!project) return null;

  const { reviews, ...projectData } = project;

  return {
    ...projectData,
    tags: project.tags?.map(item => item.tag.name) ?? [],
    rejectionReason: reviews?.[0]?.reason ?? null,
  };
}

async function saveTags(tx, projectId, tags) {
  await tx.projectTag.deleteMany({ where: { projectId } });

  for (const name of tags) {
    const tag = await tx.tag.upsert({
      where: { name },
      update: {},
      create: { name },
    });

    await tx.projectTag.create({
      data: { projectId, tagId: tag.id },
    });
  }
}

const projectInclude = {
  tags: {
    include: {
      tag: true,
    },
  },
  reviews: {
    where: {
      decision: "REJECTED",
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 1,
    select: {
      reason: true,
    },
  },
};

export async function createProject(userId, body) {
  const data = validateProject(body);

  const count = await prisma.project.count({
    where: {
      authorId: userId,
      deletedAt: null,
      status: { in: ["DRAFT", "PENDING_REVIEW"] },
    },
  });

  if (count >= DRAFT_LIMIT) {
    throw error(
      409,
      "DRAFT_LIMIT_REACHED",
      "You can have at most 10 Draft or Pending Review projects."
    );
  }

  const project = await prisma.$transaction(async tx => {
    const created = await tx.project.create({
      data: {
        authorId: userId,
        title: data.title,
        summary: data.summary,
        description: data.description,
        courseOrClub: data.courseOrClub,
        links: data.links,
      },
    });

    await saveTags(tx, created.id, data.tags);

    return tx.project.findUnique({
      where: { id: created.id },
      include: projectInclude,
    });
  });

  return present(project);
}

export async function listMyProjects(userId, query = {}) {
  const limit = Math.min(Math.max(Number(query.limit) || 20, 1), 100);
  const offset = Math.max(Number(query.offset) || 0, 0);

  const where = {
    authorId: userId,
    deletedAt: null,
  };

  if (query.status) {
    const statuses = ["DRAFT", "PENDING_REVIEW", "PUBLISHED", "REJECTED"];

    if (!statuses.includes(query.status)) {
      throw error(422, "VALIDATION_ERROR", "Unknown project status.");
    }

    where.status = query.status;
  }

  const [total, projects] = await Promise.all([
    prisma.project.count({ where }),
    prisma.project.findMany({
      where,
      include: projectInclude,
      orderBy: [{ updatedAt: "desc" }, { id: "desc" }],
      take: limit,
      skip: offset,
    }),
  ]);

  return {
    total,
    limit,
    offset,
    items: projects.map(present),
  };
}

export async function getProject(userId, role, value) {
  const id = parseProjectId(value);

  const project = await prisma.project.findFirst({
    where: {
      id,
      deletedAt: null,
      OR: [
        { authorId: userId },
        ...(role === "MODERATOR" ? [{}] : []),
      ],
    },
    include: projectInclude,
  });

  if (!project) {
    throw error(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  return present(project);
}

export async function updateProject(userId, value, body) {
  const id = parseProjectId(value);

  const project = await prisma.project.findFirst({
    where: { id, deletedAt: null },
  });

  if (!project) {
    throw error(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  if (project.authorId !== userId) {
    throw error(403, "FORBIDDEN", "You cannot edit this project.");
  }

  if (project.status === "PENDING_REVIEW") {
    throw error(
      409,
      "PROJECT_NOT_EDITABLE",
      "Withdraw the project from review before editing."
    );
  }

  const data = validateProject(body, { partial: true });

  if (Object.keys(data).length === 0) {
    throw error(422, "VALIDATION_ERROR", "Send at least one field to change.");
  }

  const contentChanged = ["title", "summary", "description"].some(
    key => data[key] !== undefined && data[key] !== project[key]
  );

  let newStatus = project.status;

  if (project.status === "PUBLISHED" && contentChanged) {
    newStatus = "PENDING_REVIEW";
  }

  const updated = await prisma.$transaction(async tx => {
    const changes = {
      status: newStatus,
    };

    for (const key of ["title", "summary", "description", "courseOrClub", "links"]) {
      if (data[key] !== undefined) changes[key] = data[key];
    }

    if (newStatus !== project.status) {
  changes.submittedAt = new Date();

  if (newStatus === "PENDING_REVIEW") {
    changes.publishedAt = null;
  }
}

    await tx.project.update({
      where: { id },
      data: changes,
    });

    if (data.tags !== undefined) {
      await saveTags(tx, id, data.tags);
    }

    return tx.project.findUnique({
      where: { id },
      include: projectInclude,
    });
  });

  return present(updated);
}

export async function deleteProject(userId, value) {
  const id = parseProjectId(value);

  const project = await prisma.project.findFirst({
    where: { id, deletedAt: null },
  });

  if (!project) {
    throw error(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  if (project.authorId !== userId) {
    throw error(403, "FORBIDDEN", "You cannot delete this project.");
  }

  await prisma.project.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}

export async function submitProject(userId, value) {
  const id = parseProjectId(value);

  const project = await prisma.project.findFirst({
    where: { id, authorId: userId, deletedAt: null },
  });

  if (!project) {
    throw error(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  if (!["DRAFT", "REJECTED"].includes(project.status)) {
    throw error(409, "INVALID_STATUS_CHANGE", "This project cannot be submitted.");
  }

  const updated = await prisma.project.update({
    where: { id },
    data: {
      status: "PENDING_REVIEW",
      submittedAt: new Date(),
    },
    include: projectInclude,
  });

  return present(updated);
}

export async function withdrawProject(userId, value) {
  const id = parseProjectId(value);

  const project = await prisma.project.findFirst({
    where: { id, authorId: userId, deletedAt: null },
  });

  if (!project) {
    throw error(404, "PROJECT_NOT_FOUND", "Project not found.");
  }

  if (project.status !== "PENDING_REVIEW") {
    throw error(409, "INVALID_STATUS_CHANGE", "Only pending projects can be withdrawn.");
  }

  const updated = await prisma.project.update({
    where: { id },
    data: { status: "DRAFT" },
    include: projectInclude,
  });

  return present(updated);
}