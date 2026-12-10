import { AppError } from "../../lib/errors.js";

export function parseProjectId(value) {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id < 1) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Project ID must be a positive integer",
      "id",
    );
  }

  return id;
}

export function parseCommentId(value) {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id < 1) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Comment ID must be a positive integer",
      "commentId",
    );
  }

  return id;
}

export function validateCommentBody(body) {
  if (typeof body !== "string" && typeof body !== "number") {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Comment must be text or a number",
      "body",
    );
  }

  const trimmedBody = String(body).trim();

  if (!trimmedBody) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Comment cannot be empty",
      "body",
    );
  }

  if (trimmedBody.length > 500) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Comment cannot exceed 500 characters",
      "body",
    );
  }

  return trimmedBody;
}

export function validateRemovalReason(reason) {
  if (typeof reason !== "string" || !reason.trim()) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "A removal reason is required",
      "reason",
    );
  }

  return reason.trim();
}
