import { execFile } from "node:child_process";
import { promisify } from "node:util";
const exec = promisify(execFile);
async function cliRequest(url) {
  const parsed = new URL(url);
  if (parsed.hostname === "api.github.com") {
    try {
      const { stdout } = await exec(
        "gh",
        ["api", parsed.pathname + parsed.search],
        { maxBuffer: 8 * 1024 * 1024, timeout: 30000 },
      );
      return new Response(stdout, {
        headers: { "content-type": "application/json" },
      });
    } catch (error) {
      const status = Number(error.stderr?.match(/HTTP (\d+)/)?.[1]);
      if (status >= 400 && status <= 599) return new Response(null, { status });
      throw Error("GitHub CLI metadata transport failed");
    }
  }
  const { stdout } = await exec(
    "curl",
    [
      "--location",
      "--max-time",
      "20",
      "--silent",
      "--show-error",
      "--output",
      "/dev/null",
      "--write-out",
      "%{http_code}\n%{content_type}",
      url,
    ],
    { timeout: 25000 },
  );
  const [status, type] = stdout.trim().split("\n");
  return new Response(null, {
    status: Number(status) || 502,
    headers: { "content-type": type || "" },
  });
}
import { readFile } from "node:fs/promises";
import {
  collectMetadata,
  atomicJSON,
  createRequest,
} from "./project-sync-lib.mjs";
const path = "data/github-project-metadata.json";
try {
  const allowlist = JSON.parse(
    await readFile("data/publication-allowlist.json", "utf8"),
  );
  let previous = [];
  try {
    previous = JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const { records, candidates } = await collectMetadata({
    request: process.argv.includes("--via-gh") ? cliRequest : createRequest(),
    allowlist,
    previous,
  });
  // Publication metadata is written only after complete API success.
  await atomicJSON(path, records);
  await atomicJSON(".sync-review/discovery-candidates.json", candidates);
  console.log(
    `Updated ${records.length} approved records. ${candidates.length} candidates require owner curation; none published automatically.`,
  );
} catch (error) {
  console.error(
    `Sync failed: ${error.message}. Existing publication inventory retained.`,
  );
  process.exitCode = 1;
}
