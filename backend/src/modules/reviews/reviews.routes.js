import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { requireRole } from "../../middleware/authorize.js";

import {
  getReviewQueue,
  approveProject,
  rejectProject,
  unpublishProject,
  getProjectDecisions,
} from "./reviews.controller.js";

const router = Router();

// All review routes require authentication and moderator privileges.
router.use(authenticate, requireRole("MODERATOR"));

// Moderator review queue
router.get("/queue", getReviewQueue);

// Review decisions
router.post("/:id/approve", approveProject);
router.post("/:id/reject", rejectProject);
router.post("/:id/unpublish", unpublishProject);

// Decision history
router.get("/:id/decisions", getProjectDecisions);

export default router;