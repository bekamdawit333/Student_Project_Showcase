import { test } from "node:test";
import assert from "node:assert/strict";
import { requireRole } from "./authorize.js";

const run = (user) => {
  let passed = false;
  requireRole("MODERATOR")({ user }, {}, () => { passed = true; });
  return passed;
};

test("lets the allowed role through", () => {
  assert.equal(run({ role: "MODERATOR" }), true);
});

test("refuses other roles and visitors", () => {
  assert.throws(() => run({ role: "STUDENT" }), { status: 403 });
  assert.throws(() => run(undefined), { status: 401 });
});