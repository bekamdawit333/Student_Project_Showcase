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