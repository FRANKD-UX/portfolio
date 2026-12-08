# Frank Ndlovu — Interactive Portfolio Box

A static software, cloud and DevOps portfolio built around the original illustrated desk, portrait, unboxing animation and camera-shaped website viewer. Vanilla ES modules; no framework migration, runtime API, production credentials or server rewrite requirement.

## Develop and verify

Node 22.12+ and npm. Dependencies are development tools only.

```sh
npm ci
npm run dev
```

Open the printed local URL. The server also supports `/portfolio/` so project-path behaviour can be reviewed locally.

```sh
npm run lint
npm run format:check
npm run check
npm run test:sync
npm run build
npm run validate:output
npm test
```

Playwright uses local `/usr/bin/google-chrome` unless `CHROME_BIN` overrides it. CI installs the matching Playwright Chromium and uses it automatically. For another machine, install Chromium with `npx playwright install chromium` and set `CI=true` or configure `CHROME_BIN`. Linux pixel baselines are under `tests/visual.spec.js-snapshots`; inspect differences before accepting `npm run test:update-visuals`. Baseline browser/platform differences may require reviewed regeneration, never automatic acceptance.

`npm run build` generates tracked `projects/<stable-id>/index.html`, sitemap, robots and 404 recovery, then copies an explicit public-file allowlist into `dist/`. Documentation, research, tests, dependencies, `.env` and Git metadata are excluded. Original source artwork remains bundled alongside optimized delivery copies. Inspect the output under `STATIC_ROOT=dist PORT=4375 node server.mjs`; visit `/portfolio/`.

## Content and evidence

- `portfolio-data.js`: approved profile and original project records.
- `technical-case-studies.js`: retained detailed narratives, including sanitized enterprise accounts.
- `evolution-data.js`: new studies, reviewed corrections and selected-work IDs.
- `archive-data.js`: deliberately curated secondary repositories; public visibility is not publication consent.
- `github-pages-data.js`: website descriptions, source URLs, dated availability and real screenshot captions.
- `data/publication-allowlist.json`: explicit repository publication decisions and stable IDs.
- `data/github-project-metadata.json`: source revisions and dated metadata observations; never a replacement for curated narratives.

Every project distinguishes lifecycle, problem, contribution, result and evidence. README claims are repository documentation, not independent runtime acceptance. Enterprise code/customer data is excluded. The approved CV stays at `assets/docs/Frank-Ndlovu-CV.pdf`. Credential completion and ongoing study remain separate.

SHE.AI's inspected source and deployed branch revisions are recorded separately. Light House operational incident handling remains planned. The Azure lab uses local agents and hosted inference; configured model capacity is not sustained throughput. All engineering demonstrations use synthetic local fixtures and do not call live providers.

## Modules and artwork

`modules/scene.js` retains original coordinate scaling and lid timing. `artwork.js` prepares optional image layers after essential navigation is initialized. Failures leave category/project access available. Other modules cover dialog focus, motion, dropdown keyboard handling, profile, project presentation, gallery, URLs and demonstrations.

Original scene frame: 1672 × 941; portrait frame: 1080 × 2160. Artwork masks/manifests and original images are unchanged. Existing coordinate stylesheets remain intact; `evolution.css` contains the new reading/accessibility layer. `scripts/optimize-assets.py` optionally regenerates delivery copies using Pillow, fonttools and Brotli; it never overwrites originals. Inspect regenerated assets before committing.

## Shareable URLs

- `/portfolio/projects/light-house/`: real static project summary, progressively opened as an overlay.
- `/portfolio/?view=camera`: Cloud & DevOps category.
- `/portfolio/?view=selected`, `?view=archive`, `?view=lab:agents`: direct discovery.

Direct entry, refresh, Back/Forward and invalid-ID recovery are tested. Unknown paths use a genuine 404 document with recovery; no unsupported rewrite is required. Project canonicals identify the static page; category views canonicalize to the homepage. Summaries remain readable without JavaScript.

## Owner project synchronization

```sh
npm run sync:projects
# Optional local GitHub CLI / proxy-compatible transport:
node scripts/sync-projects.mjs --via-gh
```

The command discovers all public owner repositories with pagination, ignores forks/private/archived records, then refreshes only approved IDs. It records source revision and deployment observations. It does not copy source, overwrite descriptions, add projects automatically, capture new screenshots, push commits or publish a site. Private repositories are excluded by default. Sensitive public repositories also require explicit curation.

New candidates go to ignored `.sync-review/`. An incomplete API/rate-limit run exits unsuccessfully and preserves the last valid inventory; unreachable deployment observations retain the last successful timestamp. Tokens, when used, stay in the process and are sent only to GitHub API hosts. Never add a token to site data or browser JavaScript. Use minimal read access.

The inactive template is `docs/github-actions/project-sync.yml`. After owner activation with workflow permission, review its output via the owner-only Actions artifact. The weekly/manual job has `contents: read`, uploads metadata for review and does not commit. To publish a new project: investigate attribution, confidentiality, source and deployment; add a stable allowlist ID; write a bounded case/archive entry; capture and label actual screens; regenerate pages; run checks; review and commit. Keep manually reviewed narratives separate from freshly discovered revisions.

The older `sync:pages` command delegates to the same guarded owner workflow for compatibility. There are no maintainer commands in visitor copy.

## Deployment boundary

Existing GitHub Pages configuration remains **legacy branch publishing from main, repository root**, at `https://frankd-ux.github.io/portfolio/`. No deployment has been performed by this work.

The validation template at `docs/github-actions/validate.yml` has read-only repository permissions and no Pages/id-token write permissions. GitHub rejected activation because the connected OAuth credential lacks the workflow scope; no remote CI pass is claimed. Before any future release, protect main with the validation check and owner review. Legacy Pages can publish a main update independently of CI: owner branch protection is the release gate. Build and commit generated project files before an approved main merge. Do not upload docs/research/tooling as a new deployment artifact.

No automatic deployment command is supplied. After explicit release approval, use the existing branch publishing mechanism; do not silently switch Pages configuration. Rollback is a reviewed revert on main followed by the existing Pages build. Verify project URLs, assets, canonical metadata and mobile interactions after an authorised deployment.

## Audit and handover

[Audit](docs/portfolio-audit.md) · [Implementation plan](docs/implementation-plan.md) · [Evidence register](docs/project-evidence-register.md) · [Acceptance criteria](docs/acceptance-criteria.md) · [Engineering report](docs/engineering-report.md).

Fresh before/after captures and observed results are under `docs/evolution/`; earlier visual-stabilization and technical-portfolio evidence retains its original historical scope. Automated accessibility results supplement manual keyboard checks and are not a compliance certification.

This managed workspace exposes an empty read-only `.git`. Feature history is maintained separately at `.evolution-git`, using this directory as work tree. Use `scripts/git-workspace.sh status` and `scripts/git-workspace.sh log`. `feature/portfolio-evolution` starts with an exact supplied-workspace preservation commit; original local branch/HEAD/uncommitted status could not be recovered. No reset, push, merge or production publication occurred. The final handover provides local feature-history and commit references; the history directory is ignored and excluded from deployment.

A plain **Project index** link remains available even if the application module fails to load. It groups all 25 static case studies without JavaScript. `npm run capture:thumbnails` refreshes real desktop/mobile website JPEGs; it retains prior captures on failure. Review images, captions, availability and source/deployment differences before committing them.
