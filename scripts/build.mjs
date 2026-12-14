import { readFile, writeFile, mkdir, cp, rm, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { PROJECTS, PROFILE } from "../portfolio-data.js";
import { safe } from "../modules/utils.js";
const origin = "https://frankd-ux.github.io/portfolio/";
let index = await readFile("index.html", "utf8");
// Map every browser import to the same content-versioned data modules, including
// imports from cached app modules and direct project pages.
const imports = {};
for (const file of [
  "portfolio-data.js",
  "github-pages-data.js",
  "evolution-data.js",
]) {
  const version = createHash("sha256")
    .update(await readFile(file))
    .digest("hex")
    .slice(0, 12);
  imports["./" + file] = "./" + file + "?v=" + version;
  index = index.replace(
    new RegExp(
      'href="' + file.replaceAll(".", "\\.") + '(?:\\?v=[^"]*)?"',
      "g",
    ),
    'href="' + file + "?v=" + version + '"',
  );
}
const dataImports = `<script type="importmap" id="portfolioDataImports">${JSON.stringify({ imports })}</script>`;
if (index.includes('id="portfolioDataImports"'))
  index = index.replace(
    /<script type="importmap" id="portfolioDataImports">.*?<\/script>/,
    dataImports,
  );
else
  index = index.replace(
    '  <link rel="modulepreload"',
    "  " + dataImports + '\n  <link rel="modulepreload"',
  );
await writeFile("index.html", index);
await mkdir("projects", { recursive: true });
const summary = (p) =>
  `<article role="main" id="staticSummary" class="static-summary"><a href="./">Frank Ndlovu — portfolio</a><h1>${safe(p.name)}</h1><p>${safe(p.lifecycle)}</p><p>${safe(p.description)}</p><h2>Problem</h2><p>${safe(p.challenge)}</p><h2>My contribution</h2><p>${safe(p.contribution)}</p><h2>Result and limitations</h2><p>${safe(p.result)}</p><h2>Evidence</h2><p>${safe(p.evidence)}</p><h2>Technology</h2><p>${p.stack.map(safe).join(" · ")}</p><img src="${safe(p.diagram)}" alt="${safe(p.diagramCaption)}" width="1000" height="600">${p.sections.map((s) => `<section><h2>${safe(s.title)}</h2>${s.paragraphs.map((t) => `<p>${safe(t)}</p>`).join("")}</section>`).join("")}${p.source ? `<p><a href="${safe(p.source)}">Public source repository</a></p>` : ""}${p.link ? `<p><a href="${safe(p.link)}">Website</a></p>` : ""}<nav><a href="?view=selected">Selected work</a> · <a href="?view=${safe(p.category)}">Category</a></nav></article>`;
for (const p of PROJECTS) {
  const canonical = origin + `projects/${p.id}/`;
  let html = index
    .replace("<head>", '<head>\n  <base href="../../">')
    .replace(
      /<title>.*?<\/title>/,
      `<title>${safe(p.name)} — Frank Ndlovu</title>`,
    )
    .replace(
      /<meta name="description"[^>]+>/,
      `<meta name="description" content="${safe(p.description)}">`,
    )
    .replace(/(<link rel="canonical" href=")[^"]+/, `$1${canonical}`)
    .replace(/(<meta property="og:url" content=")[^"]+/, `$1${canonical}`)
    .replace(
      /(<meta property="og:title" content=")[^"]+/,
      `$1${safe(p.name)} — Frank Ndlovu`,
    )
    .replace(
      /(<meta property="og:description" content=")[^"]+/,
      `$1${safe(p.description)}`,
    );
  html = html.replace(
    '<body class="artwork-pending scene-pending">',
    `<body class="artwork-pending scene-pending project-entry">${summary(p)}`,
  );
  html = html.replace(
    "</head>",
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "CreativeWork", name: p.name, description: p.description, url: canonical, creator: { "@type": "Person", name: PROFILE.name }, creativeWorkStatus: p.lifecycle }).replaceAll("<", "\\u003c")}</script><noscript><style>.project-entry .stage,.project-entry .discovery-nav{display:none}.project-entry{overflow:auto;height:auto}.static-summary{position:relative;z-index:2}</style></noscript></head>`,
  );
  await mkdir(`projects/${p.id}`, { recursive: true });
  await writeFile(`projects/${p.id}/index.html`, html);
}
await writeFile(
  "projects/index.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="../"><title>Project index — Frank Ndlovu</title><link rel="canonical" href="${origin}projects/"><link rel="stylesheet" href="evolution.css"><style>body{background:#17161c;color:#f1e9e4;font-family:Arial,sans-serif}a{color:#ffc096}article{max-width:900px;margin:auto;padding:24px;line-height:1.7}nav{display:flex;gap:20px;flex-wrap:wrap}</style></head><body><article role="main"><a href="./">Return to portfolio</a><h1>Project index</h1><p>Frank Ndlovu · Software Developer &amp; DevOps Engineer</p><p>Static access to every portfolio case study. Evidence and lifecycle labels distinguish implementation, concepts and private contributions.</p>${[
    ...new Set(PROJECTS.map((p) => p.category)),
  ]
    .map(
      (category) =>
        `<section><h2>${safe(category === "camera" ? "Cloud & DevOps" : category === "apps" ? "Websites" : category === "swatch" ? "Security & Integrations" : category === "brand" ? "Ideas & Ventures" : "Apps & Platforms")}</h2><ul>${PROJECTS.filter(
          (p) => p.category === category,
        )
          .map(
            (p) =>
              `<li><a href="projects/${safe(p.id)}/">${safe(p.name)}</a> · ${safe(p.lifecycle)}<p>${safe(p.description)}</p></li>`,
          )
          .join("")}</ul></section>`,
    )
    .join("")}</article></body></html>`,
);
await writeFile(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[origin, origin + "projects/", ...PROJECTS.map((p) => origin + `projects/${p.id}/`)].map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>\n`,
);
await writeFile(
  "robots.txt",
  `User-agent: *\nAllow: /portfolio/\nSitemap: ${origin}sitemap.xml\n`,
);
await writeFile(".nojekyll", "");
await writeFile(
  "404.html",
  index
    .replace("<head>", '<head><base href="/portfolio/">')
    .replace("<title>", "<title>Project unavailable — "),
);
// Explicit deployment files: no docs, research, tests, token-bearing environment or dependencies.
const output = "dist";
await rm(output, { recursive: true, force: true });
await mkdir(output);
const files = (await readdir(".")).filter(
  (f) =>
    /\.(html|css|js)$/.test(f) &&
    !["playwright.config.js", "eslint.config.js"].includes(f),
);
for (const file of [
  ...files,
  "assets",
  "modules",
  "projects",
  "sitemap.xml",
  "robots.txt",
  ".nojekyll",
])
  await cp(file, `${output}/${file}`, { recursive: true });
console.log(
  `Built ${PROJECTS.length} crawlable project pages and static deployment at ${origin}. No publication performed.`,
);
