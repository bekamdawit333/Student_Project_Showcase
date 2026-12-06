import { AppError } from "../../lib/errors.js";

function invalid(field, message) {
  return new AppError(400, "VALIDATION_ERROR", message, field);
}

function text(value, field, max) {
  if (typeof value !== "string" || value.trim() === "") {
    throw invalid(field, `${field} is required`);
  }
  if (value.trim().length > max) {
    throw invalid(field, `${field} must be at most ${max} characters`);
  }
  return value.trim();
}

// FR-AC-02, used for registration and for password change.
function checkNewPassword(value, field) {
  if (typeof value !== "string" || value.length < 8 || value.length > 128) {
    throw invalid(field, `${field} must be 8 to 128 characters`);
  }
  if (!/\p{L}/u.test(value) || !/\d/.test(value)) {
    throw invalid(field, `${field} must include a letter and a number`);
  }
}

export function parseRegistration(body = {}) {
  const fullName = text(body.fullName, "fullName", 100);
  const department = text(body.department, "department", 100);

  const email = text(body.email, "email", 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw invalid("email", "email is not a valid address");
  }

  // The password is not trimmed: spaces are part of it.
  const { password, yearOfStudy } = body;
  checkNewPassword(password, "password");

  if (!Number.isInteger(yearOfStudy) || yearOfStudy < 1 || yearOfStudy > 7) {
    throw invalid("yearOfStudy", "yearOfStudy must be a whole number from 1 to 7");
  }

  // Only these fields are returned, so a request cannot set its own role.
  return { fullName, email, password, department, yearOfStudy };
}

export function parseLogin(body = {}) {
  const { email, password } = body;
  if (typeof email !== "string" || email.trim() === "") {
    throw invalid("email", "email is required");
  }
  if (typeof password !== "string" || password === "" || password.length > 128) {
    throw invalid("password", "password is required");
  }
  return { email: email.trim().toLowerCase(), password };
}

export function parsePasswordChange(body = {}) {
  const { currentPassword, newPassword } = body;
  if (typeof currentPassword !== "string" || currentPassword === "" || currentPassword.length > 128) {
    throw invalid("currentPassword", "currentPassword is required");
  }
  checkNewPassword(newPassword, "newPassword");
  return { currentPassword, newPassword };
}