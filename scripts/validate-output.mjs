import { readFile, readdir, access } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import assert from "node:assert/strict";
import { PROJECTS } from "../portfolio-data.js";
import { LIVE_PAGES } from "../github-pages-data.js";
async function walk(path) {
  return (
    await Promise.all(
      (await readdir(path, { withFileTypes: true })).map((e) =>
        e.isDirectory() ? walk(path + "/" + e.name) : [path + "/" + e.name],
      ),
    )
  ).flat();
}
const root = resolve("dist");
const files = await walk(root);
let references = 0;
for (const file of files.filter((p) => /\.(html|css|js)$/.test(p))) {
  const text = await readFile(file, "utf8");
  assert.ok(
    !/(?:localhost|127\.0\.0\.1|0\.0\.0\.0)(?=[:/"'])/.test(text),
    `Development origin: ${file}`,
  );
  if (!file.endsWith(".html") && !file.endsWith(".css")) continue;
  const pageURL = new URL(
    file.slice(root.length + 1),
    "https://frankd-ux.github.io/portfolio/",
  );
  const baseMatch = text.match(/<base[^>]+href="([^"]+)"/);
  const base = baseMatch ? new URL(baseMatch[1], pageURL) : pageURL;
  const matches = file.endsWith(".html")
    ? [
        ...text
          .replace(/<base[^>]+>/g, "")
          .matchAll(/(?:src|href)="([^"#]+)"/g),
      ].map((m) => m[1])
    : [...text.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)].map((m) => m[1]);
  for (const value of matches) {
    if (value.includes("${") || /^(mailto:|data:|tel:)/.test(value)) continue;
    const url = new URL(value, base);
    if (
      url.origin !== "https://frankd-ux.github.io" ||
      LIVE_PAGES.some((p) => p.url === url.href)
    )
      continue;
    assert.ok(
      url.pathname.startsWith("/portfolio/"),
      `Wrong base path ${value} in ${file}`,
    );
    let path = decodeURIComponent(url.pathname.slice("/portfolio/".length));
    if (!path || path.endsWith("/")) path += "index.html";
    await access(resolve(root, path));
    references++;
  }
}
for (const p of PROJECTS) {
  const text = await readFile(`dist/projects/${p.id}/index.html`, "utf8");
  assert.ok(text.includes(`<h1>${p.name.replaceAll("&", "&amp;")}</h1>`), p.id);
  assert.ok(
    text.includes(`https://frankd-ux.github.io/portfolio/projects/${p.id}/`),
    p.id,
  );
}
assert.ok(
  !files.some((f) =>
    /^(node_modules|docs|tests|\.git|\.env)(\/|$)/.test(
      f.slice(root.length + 1),
    ),
  ),
  "Private/build tooling excluded",
);
console.log(
  `Validated ${files.length} production files, ${references} local references and ${PROJECTS.length} static canonical project summaries.`,
);
