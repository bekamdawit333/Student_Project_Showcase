import { test } from "node:test";
import assert from "node:assert/strict";
import { visibleProjects } from "./browse.visibility.js";

test("a visitor sees only published, undeleted projects", () => {
  assert.deepEqual(visibleProjects(undefined), { status: "PUBLISHED", deletedAt: null });
});

test("a student also sees their own projects", () => {
  assert.deepEqual(visibleProjects({ id: 7, role: "STUDENT" }), {
    deletedAt: null,
    OR: [{ status: "PUBLISHED" }, { authorId: 7 }],
  });
});

test("a moderator sees everything", () => {
  assert.deepEqual(visibleProjects({ id: 1, role: "MODERATOR" }), {});
});