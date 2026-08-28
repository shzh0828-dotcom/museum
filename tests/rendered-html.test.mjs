import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the public museum guide", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>馆见｜值得专程的博物馆指南<\/title>/);
  assert.match(html, /下一座博物馆/);
  assert.match(html, /查看全部 38 家/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("museum detail exposes public info and the review sign-in surface", async () => {
  const response = await render("/museums/shanghai-museum-east");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /上海博物馆东馆/);
  assert.match(html, /参观信息/);
  assert.match(html, /评分与评论/);
  assert.match(html, /手机号将作为用户名/);
  assert.match(html, /任何人都能阅读评价/);
});

test("community accounts and reviews use durable, protected storage", async () => {
  const [schema, auth, reviewRoute, reviewComponent] = await Promise.all([
    readFile(new URL("../db/schema.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/community-auth.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/community/reviews/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/MuseumReviews.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(schema, /community_users/);
  assert.match(schema, /museum_reviews/);
  assert.match(schema, /idx_museum_reviews_user_museum/);
  assert.match(auth, /PBKDF2/);
  assert.match(auth, /HttpOnly; SameSite=Lax/);
  assert.match(reviewRoute, /if \(!user\).*status: 401/s);
  assert.match(reviewRoute, /ON CONFLICT\(user_id, museum_slug\) DO UPDATE/);
  assert.match(reviewComponent, /const formElement = event\.currentTarget/);
  assert.doesNotMatch(reviewComponent, /event\.currentTarget\.reset\(\)/);
});
