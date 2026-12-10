import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";

import {
  showCurrentFeatured,
  showFeaturedHistory,
  chooseFeaturedProject,
} from "./featured.controller.js";

export const featuredRoutes = Router();

// Anyone can view the current featured project.
featuredRoutes.get("/", showCurrentFeatured);

// Anyone can view previous featured projects.
featuredRoutes.get("/history", showFeaturedHistory);

// Only authenticated moderators can select a featured project.
featuredRoutes.post("/", authenticate, chooseFeaturedProject);
