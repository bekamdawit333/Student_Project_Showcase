import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";

import { likeProject, unlikeProject } from "./likes.controller.js";

export const likesRoutes = Router();

// Every like operation requires a signed-in user.
likesRoutes.use(authenticate);

// Like a project.
likesRoutes.post("/:id/likes", likeProject);

// Remove your like.
likesRoutes.delete("/:id/likes", unlikeProject);
