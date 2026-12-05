import { AppError } from "../../lib/errors.js";

export function parseProjectId(value) {
  const id = Number(value);
  if (!/^\d+$/.test(value) || id < 1 || id > 2147483647) {
    throw new AppError(400, "VALIDATION_ERROR", "id must be a positive whole number", "id");
  }
  return id;
}