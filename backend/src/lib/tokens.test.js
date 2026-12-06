import { test } from "node:test";
import assert from "node:assert/strict";
import { createToken, hashToken } from "./tokens.js";

test("tokens are random and long", () => {
  assert.equal(createToken().length, 64);
  assert.notEqual(createToken(), createToken());
});

test("the same token always gives the same hash", () => {
  const token = createToken();
  assert.equal(hashToken(token), hashToken(token));
  assert.notEqual(hashToken(token), token);
});