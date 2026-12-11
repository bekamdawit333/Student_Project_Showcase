import { AppError } from "../../lib/errors.js";
import * as commentsService from "./comments.service.js";
import {
  parseProjectId,
  parseCommentId,
  validateCommentBody,
  validateRemovalReason,
} from "./comments.schema.js";

export async function showComments(req, res) {
  const projectId = parseProjectId(req.params.id);

  const comments = await commentsService.listComments(projectId, req.user);

  res.json({ comments });
}

export async function addComment(req, res) {
  const projectId = parseProjectId(req.params.id);
  const body = validateCommentBody(req.body?.body);

  const comment = await commentsService.createComment(
    projectId,
    req.user.id,
    body,
  );

  res.status(201).json({ comment });
}

export async function editComment(req, res) {
  const commentId = parseCommentId(req.params.commentId);
  const body = validateCommentBody(req.body?.body);

  const comment = await commentsService.updateComment(
    commentId,
    req.user.id,
    body,
  );

  res.json({ comment });
}

export async function removeOwnComment(req, res) {
  const commentId = parseCommentId(req.params.commentId);

  const result = await commentsService.deleteComment(commentId, req.user.id);

  res.json(result);
}

export async function moderateRemoveComment(req, res) {
  if (req.user.role !== "MODERATOR") {
    throw new AppError(403, "FORBIDDEN", "Only moderators can remove comments");
  }

  const commentId = parseCommentId(req.params.commentId);
  const reason = validateRemovalReason(req.body?.reason);

  const comment = await commentsService.moderateRemoveComment(
    commentId,
    req.user.id,
    reason,
  );

  res.json({ comment });
}
