// Route wiring check: who answers each path, and who is let in.
// Needs no accounts, only the database named in .env.
// Run: npx tsx --env-file=.env --test checks/routing.check.js
//
// It exists because /projects has three owners (browse, comments and likes,
// own projects). Some of those routers require sign-in for every request that
// reaches them, so the ORDER in src/app.js decides who can get in. If someone
// moves a line in app.js and breaks that, one of these fails.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

let server;
let base;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await prisma.$disconnect();
});

async function status(method, path) {
  const response = await fetch(base + path, {
    method,
    headers: { "content-type": "application/json" },
    body: method === "GET" ? undefined : "{}",
  });
  return response.status;
}

// A visitor (no token) must get through to these.
test("visitor can list projects (FR-BS-01)", async () => {
  assert.equal(await status("GET", "/projects"), 200);
});

test("visitor can open one project; a missing one is 404, not 401", async () => {
  assert.equal(await status("GET", "/projects/2147483647"), 404);
});

test("visitor can read comments on a project", async () => {
  assert.notEqual(await status("GET", "/projects/2147483647/comments"), 401);
});

test("visitor can see the featured project and its history", async () => {
  assert.equal(await status("GET", "/featured"), 200);
  assert.equal(await status("GET", "/featured/history"), 200);
});

// A visitor must be stopped at these.
test("'mine' is not read as a project id: sign-in is asked for", async () => {
  assert.equal(await status("GET", "/projects/mine"), 401);
});

test("writing needs sign-in", async () => {
  assert.equal(await status("POST", "/projects"), 401);
  assert.equal(await status("POST", "/projects/1/submit"), 401);
  assert.equal(await status("PATCH", "/projects/1"), 401);
  assert.equal(await status("DELETE", "/projects/1"), 401);
  assert.equal(await status("POST", "/projects/1/comments"), 401);
  assert.equal(await status("POST", "/projects/1/likes"), 401);
  assert.equal(await status("POST", "/featured"), 401);
});

test("moderator tools need sign-in", async () => {
  assert.equal(await status("PATCH", "/users/1/role"), 401);
  assert.equal(await status("PATCH", "/users/1/status"), 401);
  assert.equal(await status("GET", "/reviews/queue"), 401);
});

test("an unknown path is 404", async () => {
  assert.equal(await status("GET", "/nope"), 404);
});
