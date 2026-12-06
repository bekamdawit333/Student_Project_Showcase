// BR-01: who may see which project. Returns a Prisma `where` filter.
// `user` is req.user, or undefined for a visitor.
export function visibleProjects(user) {
  // Moderators see everything, including deleted projects.
  if (user?.role === "MODERATOR") return {};

  const published = { status: "PUBLISHED" };
  if (!user) return { ...published, deletedAt: null };

  // A student also sees their own projects at any status, unless deleted.
  return { deletedAt: null, OR: [published, { authorId: user.id }] };
}