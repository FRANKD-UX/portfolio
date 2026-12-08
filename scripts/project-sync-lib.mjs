import { writeFile, rename, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
export async function collectMetadata({
  request,
  allowlist,
  previous = [],
  owner = "FRANKD-UX",
  now = new Date().toISOString(),
}) {
  const seen = new Set(),
    ids = new Set();
  for (const entry of allowlist) {
    if (seen.has(entry.repo.toLowerCase()) || ids.has(entry.id))
      throw Error("Duplicate publication entry");
    seen.add(entry.repo.toLowerCase());
    ids.add(entry.id);
  }
  const repos = [];
  for (let page = 1; ; page++) {
    if (page > 100) throw Error("Inventory exceeded safety bound");
    const response = await request(
      `https://api.github.com/users/${owner}/repos?type=owner&per_page=100&page=${page}`,
    );
    if (!response.ok)
      throw Error(
        `Discovery failed: HTTP ${response.status}; last inventory retained`,
      );
    const batch = await response.json();
    if (!Array.isArray(batch)) throw Error("Invalid inventory response");
    repos.push(
      ...batch.filter(
        (r) => r.private === false && r.fork === false && !r.archived,
      ),
    );
    if (batch.length < 100) break;
  }
  const records = [];
  for (const entry of allowlist) {
    const repo = repos.find(
      (r) => r.name.toLowerCase() === entry.repo.toLowerCase(),
    );
    if (!repo)
      throw Error(
        `Approved repository unavailable: ${entry.id}; last inventory retained`,
      );
    const result = await request(
      `https://api.github.com/repos/${owner}/${encodeURIComponent(repo.name)}/commits?per_page=1`,
    );
    if (!result.ok)
      throw Error(
        `Revision discovery failed for ${entry.id}; last inventory retained`,
      );
    const payload = await result.json();
    const commit = Array.isArray(payload) ? payload[0] : payload;
    if (!/^[a-f\d]{40}$/.test(commit?.sha || ""))
      throw Error("Invalid revision");
    const old = previous.find((p) => p.id === entry.id);
    const record = {
      ...old,
      id: entry.id,
      repo: entry.repo,
      source: `https://github.com/${owner}/${repo.name}`,
      revision: commit.sha,
      checkedAt: now,
      visibility: "public",
      category: entry.category,
    };
    if (entry.deploymentURL) {
      const url = new URL(entry.deploymentURL);
      if (
        url.protocol !== "https:" ||
        !["frankd-ux.github.io", "nomanova.vercel.app"].includes(url.hostname)
      )
        throw Error("Deployment URL outside publication hosts");
      try {
        const response = await request(url.href);
        record.deployment = {
          url: url.href,
          checkedAt: now,
          reachable:
            response.ok &&
            (response.headers.get("content-type") || "").includes("html"),
          lastSuccessfulAt: response.ok
            ? now
            : old?.deployment?.lastSuccessfulAt || null,
        };
      } catch {
        record.deployment = {
          ...old?.deployment,
          url: url.href,
          checkedAt: now,
          reachable: false,
        };
      }
    }
    records.push(record);
  }
  return {
    records,
    candidates: repos
      .filter((r) => !seen.has(r.name.toLowerCase()))
      .map((r) => ({ repo: r.name, publication: "Not approved" })),
  };
}
export async function atomicJSON(path, value) {
  await mkdir(dirname(path), { recursive: true });
  const temp = path + ".tmp";
  await writeFile(temp, JSON.stringify(value, null, 2) + "\n");
  await rename(temp, path);
}
export function createRequest(
  fetcher = fetch,
  token = process.env.GITHUB_TOKEN,
) {
  return async (url) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const api = new URL(url).hostname === "api.github.com";
      const headers = api
        ? {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          }
        : {};
      let response;
      try {
        response = await fetcher(url, {
          headers,
          signal: AbortSignal.timeout(15000),
        });
      } catch (error) {
        if (attempt === 2) throw error;
        continue;
      }
      if (![429, 502, 503, 504].includes(response.status) || attempt === 2)
        return response;
      // Bounded retry; long rate-limit resets remain an explicit failed run.
      const seconds = Number(
        response.headers.get("retry-after") || attempt + 1,
      );
      if (seconds > 10)
        throw Error(
          "Rate limit reset exceeds bounded retry; inventory retained",
        );
      await new Promise((resolve) =>
        setTimeout(resolve, Math.max(0, seconds) * 1000),
      );
    }
  };
}
