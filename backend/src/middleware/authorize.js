import { AppError } from "../lib/errors.js";

// Use after authenticate: requireRole("MODERATOR")
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) throw new AppError(401, "UNAUTHORIZED", "Please sign in");
    if (!roles.includes(req.user.role)) {
      throw new AppError(403, "FORBIDDEN", "You are not allowed to do this");
    }
    next();
  };
}