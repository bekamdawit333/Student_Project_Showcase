import { AppError } from "../lib/errors.js";

function send(res, status, code, message, field) {
  res.status(status).json({ error: { code, message, ...(field && { field }) } });
}

export function notFound(req, res) {
  send(res, 404, "NOT_FOUND", "Resource not found");
}

// Express recognises an error handler by its four arguments, so keep `next`.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof AppError) {
    return send(res, err.status, err.code, err.message, err.field);
  }
  if (err.type === "entity.parse.failed") {
    return send(res, 400, "INVALID_JSON", "Request body is not valid JSON");
  }
  // Other request errors raised by Express itself, such as a body that is too large.
  if (err.expose && err.status >= 400 && err.status < 500) {
    return send(res, err.status, "BAD_REQUEST", "The request could not be processed");
  }

  console.error(err);
  send(res, 500, "INTERNAL_ERROR", "Something went wrong");
}
