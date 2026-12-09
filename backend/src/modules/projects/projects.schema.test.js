import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateProject,
  validateReason,
  parseProjectId,
} from "./projects.schema.js";
const validProject = {
  title: "Student Project Showcase",
  summary: "A platform for sharing student projects.",
  description: "Students can publish their projects after moderator review.",
  courseOrClub: "Information Systems",
  tags: ["javascript", "backend"],
  links: ["https://github.com/example/project"],
};
test("accepts valid project data", () => {
  const result = validateProject(validProject);
  assert.equal(result.title, validProject.title);
  assert.deepEqual(result.tags, ["javascript", "backend"]);
  assert.equal(result.links.length, 1);
});
test("trims whitespace from project text", () => {
  const result = validateProject({
    ...validProject,
    title: "  My Project  ",
  });
  assert.equal(result.title, "My Project");
});
test("rejects missing required fields", () => {
  const requiredFields = ["title", "summary", "description"];
  for (const field of requiredFields) {
    const body = { ...validProject };
    delete body[field];
    assert.throws(
      () => validateProject(body),
      { field, status: 422 }
    );
  }
});
test("rejects project text that exceeds maximum lengths", () => {
  const cases = [
    ["title", 121],
    ["summary", 301],
    ["description", 5001],
    ["courseOrClub", 101],
  ];
  for (const [field, length] of cases) {
    assert.throws(
      () => validateProject({
        ...validProject,
        [field]: "a".repeat(length),
      }),
      { field, status: 422 }
    );
  }
});
test("allows an empty course or club", () => {
  const result = validateProject({
    ...validProject,
    courseOrClub: "",
  });
  assert.equal(result.courseOrClub, null);
});
test("rejects more than five tags", () => {
  assert.throws(
    () => validateProject({
      ...validProject,
      tags: ["one", "two", "three", "four", "five", "six"],
    }),
    { field: "tags" }
  );
});
test("rejects uppercase and invalid tags", () => {
  const invalidTags = [
    ["JavaScript"],
    ["a"],
    ["tag with spaces"],
    ["tag_name"],
  ];
  for (const tags of invalidTags) {
    assert.throws(
      () => validateProject({ ...validProject, tags }),
      { field: "tags" }
    );
  }
});
test("rejects duplicate tags", () => {
  assert.throws(
    () => validateProject({
      ...validProject,
      tags: ["backend", "backend"],
    }),
    { field: "tags" }
  );
});
test("accepts an empty tags array", () => {
  const result = validateProject({
    ...validProject,
    tags: [],
  });
  assert.deepEqual(result.tags, []);
});
test("rejects invalid links", () => {
  const invalidLinks = [
    "not-a-url",
    "ftp://example.com",
    "javascript:alert(1)",
  ];
  for (const link of invalidLinks) {
    assert.throws(
      () => validateProject({
        ...validProject,
        links: [link],
      }),
      { field: "links" }
    );
  }
});
test("rejects more than five links", () => {
  assert.throws(
    () => validateProject({
      ...validProject,
      links: Array(6).fill("https://example.com"),
    }),
    { field: "links" }
  );
});
test("requires rejection reasons to contain at least ten characters", () => {
  assert.throws(
    () => validateReason("Too short"),
    { field: "reason" }
  );
  assert.equal(
    validateReason("  Project needs improvement  "),
    "Project needs improvement"
  );
});
test("accepts valid positive project IDs", () => {
  assert.equal(parseProjectId("12"), 12);
  assert.equal(parseProjectId(5), 5);
});
test("rejects invalid project IDs", () => {
  const invalidIds = ["abc", "0", "-1", "1.5", "", "12abc"];
  for (const id of invalidIds) {
    assert.throws(
      () => parseProjectId(id),
      { field: "id", status: 422 }
    );
  }
});
test("supports partial project updates", () => {
  const result = validateProject(
    { title: "Updated Project Title" },
    { partial: true }
  );
  assert.deepEqual(result, {
    title: "Updated Project Title",
  });
});
test("rejects an empty partial update", () => {
  const result = validateProject({}, { partial: true });
  assert.deepEqual(result, {});
});
