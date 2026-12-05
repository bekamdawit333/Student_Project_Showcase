import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";

import {
  createProject,
  listMyProjects,
  getProject,
  updateProject,
  deleteProject,
  submitProject,
  withdrawProject,
} from "./projects.controller.js";

const router = Router();

// All project routes require authentication
router.use(authenticate);

// Create a new project
router.post("/", createProject);

// Get the logged-in user's projects
router.get("/mine", listMyProjects);

// Submit a project for review
router.post("/:id/submit", submitProject);

// Withdraw a project from review
router.post("/:id/withdraw", withdrawProject);

// Get one project
router.get("/:id", getProject);

// Update a project
router.patch("/:id", updateProject);

// Soft-delete a project
router.delete("/:id", deleteProject);

export default router;