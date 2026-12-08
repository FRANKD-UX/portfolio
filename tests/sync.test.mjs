import { test } from "node:test";
import assert from "node:assert/strict";
import {
  collectMetadata,
  createRequest,
} from "../scripts/project-sync-lib.mjs";
const sha = "a".repeat(40),
  entry = { id: "approved", repo: "approved", category: "Reference" };
const response = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
test("discovery paginates, excludes private and never publishes new repos", async () => {
  let calls = [];
  const request = async (url) => {
    calls.push(url);
    if (url.includes("/commits")) return response({ sha });
    if (url.includes("page=2"))
      return response([
        { name: "private", private: true, fork: false },
        { name: "new", private: false, fork: false },
      ]);
    return response(
      Array.from({ length: 100 }, (_, i) => ({
        name: i ? "repo-" + i : "approved",
        private: false,
        fork: false,
        default_branch: "main",
      })),
    );
  };
  const result = await collectMetadata({ request, allowlist: [entry] });
  assert.equal(result.records.length, 1);
  assert.equal(result.records[0].revision, sha);
  assert.ok(calls.some((c) => c.includes("page=2")));
  assert.ok(!result.candidates.some((c) => c.repo === "private"));
  assert.ok(result.candidates.some((c) => c.repo === "new"));
});
test("API failure rejects without replacing last-known records", async () => {
  const previous = [{ id: "approved", revision: sha }];
  await assert.rejects(
    collectMetadata({
      request: async () => response({}, 403),
      allowlist: [entry],
      previous,
    }),
    /retained/,
  );
  assert.equal(previous[0].revision, sha);
});
test("missing approved repository is a failure rather than inventory deletion", async () => {
  await assert.rejects(
    collectMetadata({ request: async () => response([]), allowlist: [entry] }),
    /retained/,
  );
});
test("tokens are sent only to GitHub API", async () => {
  let headers = [];
  const req = createRequest(async (url, options) => {
    headers.push(options.headers);
    return response({});
  }, "synthetic-token");
  await req("https://api.github.com/user");
  await req("https://frankd-ux.github.io/portfolio/");
  assert.equal(headers[0].Authorization, "Bearer synthetic-token");
  assert.equal(headers[1].Authorization, undefined);
});
