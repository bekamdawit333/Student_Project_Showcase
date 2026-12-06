// Acceptance checks, SRS 8.3. Uses the real database named in .env.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

const run = Date.now();
const prefix = `browse-${run}`;
const tagName = `t${run % 1000000000}`;
const password = "abcdefg1";
const ids = {};
const tokens = {};
let server;
let base;

async function call(method, path, body, token) {
  const response = await fetch(base + path, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token && { authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}

async function makeUser(name, department, yearOfStudy) {
  const email = `${prefix}-${name}@example.com`;
  const created = await call("POST", "/auth/register", {
    fullName: "Check User", email, password, department, yearOfStudy,
  });
  const signedIn = await call("POST", "/auth/login", { email, password });
  tokens[name] = signedIn.body.token;
  return created.body.user.id;
}

async function makeProject(key, authorId, extra) {
  const project = await prisma.project.create({
    data: {
      authorId,
      title: `${prefix} ${key}`,
      summary: "Check",
      description: "Check project",
      links: [],
      ...extra,
    },
  });
  ids[key] = project.id;
}

// The titles found by a list request limited to this run's projects.
async function listed(query = "", token) {
  const result = await call("GET", `/projects?search=${prefix}${query}`, undefined, token);
  assert.equal(result.status, 200);
  return result.body.projects.map((p) => p.title.replace(`${prefix} `, ""));
}

before(async () => {
  server = app.listen(0);
  base = `http://localhost:${server.address().port}`;

  const author = await makeUser("author", "IT", 3);
  const other = await makeUser("other", `${prefix}-dept`, 5);
  const moderator = await makeUser("moderator", "IT", 4);
  await prisma.user.update({ where: { id: moderator }, data: { role: "MODERATOR" } });

  const day = 24 * 60 * 60 * 1000;
  await makeProject("older", other, { status: "PUBLISHED", publishedAt: new Date(run - day) });
  await makeProject("newer", author, { status: "PUBLISHED", publishedAt: new Date(run) });
  await makeProject("draft", author, { status: "DRAFT" });
  await makeProject("deleted", author, {
    status: "PUBLISHED", publishedAt: new Date(run), deletedAt: new Date(run),
  });

  await prisma.tag.create({
    data: { name: tagName, projects: { create: { projectId: ids.older } } },
  });
  await prisma.like.create({ data: { projectId: ids.older, userId: author } });
});

after(async () => {
  // Removes only what this run created.
  const mine = { email: { startsWith: prefix } };
  await prisma.project.deleteMany({ where: { author: mine } });
  await prisma.tag.deleteMany({ where: { name: tagName } });
  await prisma.user.deleteMany({ where: mine });
  await prisma.$disconnect();
  server.close();
});

test("the list shows Published projects only, to everyone", async () => {
  assert.deepEqual(await listed(), ["newer", "older"]);
  assert.deepEqual(await listed("", tokens.moderator), ["newer", "older"]);
});

test("projects can be filtered by tag, department and year", async () => {
  assert.deepEqual(await listed(`&tag=${tagName}`), ["older"]);
  assert.deepEqual(await listed(`&department=${prefix}-dept`), ["older"]);
  assert.deepEqual(await listed("&year=5"), ["older"]);
});

test("projects can be searched by title", async () => {
  const result = await call("GET", `/projects?search=${prefix.toUpperCase()}%20NEWER`);
  assert.equal(result.body.total, 1);
});

test("projects can be sorted by newest and most liked", async () => {
  assert.deepEqual(await listed("&sort=newest"), ["newer", "older"]);
  assert.deepEqual(await listed("&sort=most-liked"), ["older", "newer"]);
});

test("a draft is visible to its author and moderators only", async () => {
  const path = `/projects/${ids.draft}`;
  assert.equal((await call("GET", path)).status, 404);
  assert.equal((await call("GET", path, undefined, tokens.other)).status, 404);
  assert.equal((await call("GET", path, undefined, tokens.author)).status, 200);
  assert.equal((await call("GET", path, undefined, tokens.moderator)).status, 200);
});

test("a deleted project is visible to moderators only", async () => {
  const path = `/projects/${ids.deleted}`;
  assert.equal((await call("GET", path)).status, 404);
  assert.equal((await call("GET", path, undefined, tokens.author)).status, 404);
  assert.equal((await call("GET", path, undefined, tokens.moderator)).status, 200);
});

test("sorting by trending", { todo: "needs the trending score from Member 3" });