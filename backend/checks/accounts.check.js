// Acceptance checks, SRS 8.1. Uses the real database named in .env.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

const prefix = `check-${Date.now()}`;
const password = "abcdefg1";
let server;
let base;

before(() => {
  server = app.listen(0);
  base = `http://localhost:${server.address().port}`;
});

after(async () => {
  // Removes only the accounts this run created.
  await prisma.user.deleteMany({ where: { email: { startsWith: prefix } } });
  await prisma.$disconnect();
  server.close();
});

async function call(method, path, body, token) {
  const response = await fetch(base + path, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token && { authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

const person = (name) => ({
  fullName: "Check Student",
  email: `${prefix}-${name}@example.com`,
  password,
  department: "IT",
  yearOfStudy: 3,
});

const signIn = (name, secret = password) =>
  call("POST", "/auth/login", { email: person(name).email, password: secret });

test("a student registers once only", async () => {
  assert.equal((await call("POST", "/auth/register", person("a"))).status, 201);
  const again = { ...person("a"), email: person("a").email.toUpperCase() };
  assert.equal((await call("POST", "/auth/register", again)).status, 409);
});

test("a weak password is refused", async () => {
  const result = await call("POST", "/auth/register", { ...person("b"), password: "short1" });
  assert.equal(result.status, 400);
  assert.equal(result.body.error.field, "password");
});

test("five failed sign-ins lock the account", async () => {
  await call("POST", "/auth/register", person("c"));
  for (let i = 0; i < 5; i += 1) {
    assert.equal((await signIn("c", "wrongpass1")).status, 401);
  }
  // Even the right password is refused while locked.
  assert.equal((await signIn("c")).status, 429);
});

test("a session stops working after sign-out", async () => {
  await call("POST", "/auth/register", person("d"));
  const { token } = (await signIn("d")).body;
  assert.equal((await call("POST", "/auth/logout", undefined, token)).status, 204);
  assert.equal((await call("POST", "/auth/logout", undefined, token)).status, 401);
});

test("a student is refused the moderator account actions", async () => {
  const created = await call("POST", "/auth/register", person("e"));
  const { id } = created.body.user;
  const { token } = (await signIn("e")).body;
  const role = await call("PATCH", `/users/${id}/role`, { role: "MODERATOR" }, token);
  const status = await call("PATCH", `/users/${id}/status`, { isActive: false }, token);
  assert.equal(role.status, 403);
  assert.equal(status.status, 403);
});