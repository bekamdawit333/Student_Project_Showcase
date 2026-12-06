import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRegistration } from "./auth.schema.js";

const valid = {
  fullName: "Test Student",
  email: "  Test@Example.com ",
  password: "abcdefg1",
  department: "IT",
  yearOfStudy: 3,
};

test("cleans the email and ignores extra fields", () => {
  const result = parseRegistration({ ...valid, role: "MODERATOR" });
  assert.equal(result.email, "test@example.com");
  assert.equal(result.role, undefined);
});

test("refuses bad input and names the field", () => {
  const cases = [
    ["fullName", "   "],
    ["email", "not-an-email"],
    ["password", "abc1"],
    ["password", "abcdefgh"],
    ["password", "12345678"],
    ["yearOfStudy", "3"],
  ];
  for (const [field, value] of cases) {
    assert.throws(() => parseRegistration({ ...valid, [field]: value }), { field });
  }
});