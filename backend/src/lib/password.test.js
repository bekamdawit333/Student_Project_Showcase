import { test } from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword } from "./password.js";

test("stores a hash and checks the password against it", async () => {
  const stored = await hashPassword("abcdefg1");
  assert.ok(!stored.includes("abcdefg1"));
  assert.equal(await verifyPassword("abcdefg1", stored), true);
  assert.equal(await verifyPassword("abcdefg2", stored), false);
});

test("the same password gives a different hash each time", async () => {
  assert.notEqual(await hashPassword("abcdefg1"), await hashPassword("abcdefg1"));
});