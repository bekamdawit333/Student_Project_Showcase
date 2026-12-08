import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";

import {
  getReviewQueue,
  approveProject,
  rejectProject,
  unpublishProject,
  getProjectDecisions,
} from "./reviews.controller.js";

const router = Router();

router.use(authenticate);

// Moderator review queue
router.get("/queue", getReviewQueue);

// Review decisions
router.post("/:id/approve", approveProject);
router.post("/:id/reject", rejectProject);
router.post("/:id/unpublish", unpublishProject);

// Decision history
router.get("/:id/decisions", getProjectDecisions);

export default router;