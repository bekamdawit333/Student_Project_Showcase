import { test } from "node:test";
import assert from "node:assert/strict";
import { parseListQuery } from "./browse.schema.js";

test("uses defaults when nothing is asked for", () => {
  const result = parseListQuery({});
  assert.equal(result.sort, "newest");
  assert.equal(result.page, 1);
  assert.equal(result.limit, 20);
});

test("refuses bad values and names the field", () => {
  const cases = [
    ["limit", "51"],
    ["page", "0"],
    ["year", "abc"],
    ["sort", "random"],
    ["tag", ["a", "b"]],
  ];
  for (const [field, value] of cases) {
    assert.throws(() => parseListQuery({ [field]: value }), { field });
  }
});