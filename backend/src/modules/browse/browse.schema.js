import { AppError } from "../../lib/errors.js";

export function parseProjectId(value) {
  const id = Number(value);
  if (!/^\d+$/.test(value) || id < 1 || id > 2147483647) {
    throw new AppError(400, "VALIDATION_ERROR", "id must be a positive whole number", "id");
  }
  return id;
}
function invalid(field, message) {
  return new AppError(400, "VALIDATION_ERROR", message, field);
}

// A missing or empty value means "not asked for".
function optionalText(value, field) {
  if (value === undefined || value === "") return undefined;
  if (typeof value !== "string" || value.length > 100) {
    throw invalid(field, `${field} must be one value of at most 100 characters`);
  }
  return value.trim() || undefined;
}

function optionalNumber(value, field, min, max) {
  const text = optionalText(value, field);
  if (text === undefined) return undefined;
  const number = Number(text);
  if (!/^\d+$/.test(text) || number < min || number > max) {
    throw invalid(field, `${field} must be a whole number from ${min} to ${max}`);
  }
  return number;
}

export function parseListQuery(query = {}) {
  const sort = optionalText(query.sort, "sort") ?? "newest";
  if (!["newest", "most-liked"].includes(sort)) {
    throw invalid("sort", "sort must be newest or most-liked");
  }
  return {
    search: optionalText(query.search, "search"),
    tag: optionalText(query.tag, "tag")?.toLowerCase(),
    department: optionalText(query.department, "department"),
    year: optionalNumber(query.year, "year", 1, 7),
    sort,
    page: optionalNumber(query.page, "page", 1, 100000) ?? 1,
    // NFR-06: never more than 50 entries at a time.
    limit: optionalNumber(query.limit, "limit", 1, 50) ?? 20,
  };
}