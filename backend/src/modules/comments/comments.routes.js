import { Router } from "express";
import {
  authenticate,
  optionalAuthenticate,
} from "../../middleware/authenticate.js";

import {
  showComments,
  addComment,
  editComment,
  removeOwnComment,
  moderateRemoveComment,
} from "./comments.controller.js";

export const commentsRoutes = Router();

// Anyone who can view a project can view its comments.
commentsRoutes.get("/:id/comments", optionalAuthenticate, showComments);

// Signed-in users can create comments.
commentsRoutes.post("/:id/comments", authenticate, addComment);

// Only the comment author can edit or delete their own comment.
commentsRoutes.patch("/comments/:commentId", authenticate, editComment);

commentsRoutes.delete("/comments/:commentId", authenticate, removeOwnComment);

// Moderators can remove comments and record a reason.
commentsRoutes.delete(
  "/comments/:commentId/moderate",
  authenticate,
  moderateRemoveComment,
);
