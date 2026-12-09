import { AppError } from "../../lib/errors.js";

function fail(field, message) {
  throw new AppError(422, "VALIDATION_ERROR", message, field);
}

export function validateReason(value) {
  if (typeof value !== "string" || value.trim().length < 10) {
    fail("reason", "Reason must be at least 10 characters.");
  }

  if (value.trim().length > 1000) {
    fail("reason", "Reason must not exceed 1000 characters.");
  }

  return value.trim();
}

export function parseProjectId(value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    fail("id", "Invalid project ID.");
  }

  return id;
}