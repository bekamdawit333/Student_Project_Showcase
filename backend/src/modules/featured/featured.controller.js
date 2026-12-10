import { AppError } from "../../lib/errors.js";
import * as featuredService from "./featured.service.js";
// featured.schema.js holds a copy of service code and has no parseProjectId,
// so the app could not start. Use the shared id check from browse instead.
import { parseProjectId } from "../browse/browse.schema.js";

export async function showCurrentFeatured(req, res, next) {
  try {
    const featuredProject = await featuredService.getCurrentFeaturedProject();

    res.json({ featuredProject });
  } catch (error) {
    next(error);
  }
}

export async function showFeaturedHistory(req, res, next) {
  try {
    const history = await featuredService.getFeaturedHistory();

    res.json({ history });
  } catch (error) {
    next(error);
  }
}

export async function chooseFeaturedProject(req, res, next) {
  try {
    if (req.user.role !== "MODERATOR") {
      throw new AppError(
        403,
        "FORBIDDEN",
        "Only moderators can select featured projects",
      );
    }

    const projectId = parseProjectId(req.body?.projectId);

    const featuredProject = await featuredService.selectFeaturedProject(
      projectId,
      req.user.id,
    );

    res.status(201).json({
      message: "Featured project selected successfully",
      featuredProject,
    });
  } catch (error) {
    next(error);
  }
}
