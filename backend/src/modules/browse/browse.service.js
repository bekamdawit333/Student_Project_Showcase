import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";
import { visibleProjects } from "./browse.visibility.js";

export async function getProject(id, user) {
  const project = await prisma.project.findFirst({
    where: { AND: [{ id }, visibleProjects(user)] },
    select: {
      id: true,
      title: true,
      summary: true,
      description: true,
      links: true,
      status: true,
      publishedAt: true,
      // Never the email or password hash.
      author: { select: { id: true, fullName: true, department: true, yearOfStudy: true } },
      tags: { select: { tag: { select: { name: true } } } },
      _count: { select: { likes: true, comments: { where: { removedAt: null } } } },
    },
  });

  // Hidden and missing look the same, so a hidden project is not revealed (NFR-02).
  if (!project) throw new AppError(404, "NOT_FOUND", "Project not found");

  const { tags, _count, ...rest } = project;
  return {
    ...rest,
    tags: tags.map((item) => item.tag.name),
    likeCount: _count.likes,
    commentCount: _count.comments,
  };
}
export async function listProjects({ search, tag, department, year, sort, page, limit }) {
  // FR-BS-01: the list shows Published projects only, whoever asks.
  const where = {
    status: "PUBLISHED",
    deletedAt: null,
    ...(search && { title: { contains: search, mode: "insensitive" } }),
    ...(tag && { tags: { some: { tag: { name: tag } } } }),
    ...((department || year) && {
      author: {
        ...(department && { department: { equals: department, mode: "insensitive" } }),
        ...(year && { yearOfStudy: year }),
      },
    }),
  };

  const newest = [{ publishedAt: "desc" }, { id: "desc" }];
  const orderBy = sort === "most-liked" ? [{ likes: { _count: "desc" } }, ...newest] : newest;

  const [projects, total] = await prisma.$transaction([
    prisma.project.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        title: true,
        summary: true,
        publishedAt: true,
        author: { select: { id: true, fullName: true, department: true, yearOfStudy: true } },
        tags: { select: { tag: { select: { name: true } } } },
        _count: { select: { likes: true } },
      },
    }),
    prisma.project.count({ where }),
  ]);

  return {
    projects: projects.map(({ tags, _count, ...rest }) => ({
      ...rest,
      tags: tags.map((item) => item.tag.name),
      likeCount: _count.likes,
    })),
    total,
    page,
    limit,
  };
}