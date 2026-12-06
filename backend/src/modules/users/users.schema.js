import { AppError } from "../../lib/errors.js";

function invalid(field, message) {
  return new AppError(400, "VALIDATION_ERROR", message, field);
}

export function parseUserId(value) {
  const id = Number(value);
  if (!/^\d+$/.test(value) || id < 1 || id > 2147483647) {
    throw invalid("id", "id must be a positive whole number");
  }
  return id;
}

// FR-AC-08 only allows granting the Moderator role.
export function parseRoleChange(body = {}) {
  if (body.role !== "MODERATOR") throw invalid("role", "role must be MODERATOR");
}

export function parseStatusChange(body = {}) {
  if (typeof body.isActive !== "boolean") {
    throw invalid("isActive", "isActive must be true or false");
  }
  return body.isActive;
}