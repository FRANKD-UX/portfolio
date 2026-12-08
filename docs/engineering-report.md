# Portfolio evolution — engineering handover

8 December 2026 · Local feature branch `feature/portfolio-evolution` · Implementation checkpoint `09e157b`.

## Executive summary

The existing Portfolio Box has been evolved without replacing the illustrated desk, original portrait, physical objects, camera viewer, warm accents or unboxing concept. All original asset checksums remain unchanged. The original 1672 × 941 / 1080 × 2160 coordinate systems and six object destinations are retained.

The portfolio now contains **25 case studies**, **nine selected studies**, a **44-entry searchable archive**, six website galleries with **12 genuine desktop/mobile screenshots**, three clearly identified synthetic demonstrations, and shareable static project pages. Essential access survives artwork failures; a plain static project index also survives a blocked application module.

**48 Playwright tests and four synchronization tests pass.** Formatting, lint, data/asset validation, production build and internal path checks pass. No push, merge, GitHub Pages publication, cloud mutation or unrelated repository modification occurred.

## Before and after

| Experience | Baseline | Updated production artifact |
| --- | --- | --- |
| Desktop desk, 1440 × 900 | [Before](evolution/before/1440-open.png) | [After](evolution/after/1440-production-open.png) |
| Mobile desk, 390 × 844 | [Before](evolution/before/390-open.png) | [After](evolution/after/390-production-open.png) |
| Closed desktop box | [Before](evolution/before/1440-closed.png) | [After](evolution/after/1440-production-closed.png) |
| Closed mobile box | [Before](evolution/before/390-closed.png) | [After](evolution/after/390-production-closed.png) |
| Camera website details | Existing illustration-based presentation | [Desktop](evolution/after/1440-production-website.png) · [Mobile](evolution/after/390-production-website.png) |

All six required viewport baselines and updated captures remain in `evolution/before/`, `evolution/after/` and the Playwright snapshot directory. Labels, introduction and navigation are intentional interface additions; delivery image compression is intentional. Source-image identity and object registration have separate checksum/geometry tests.

## Repository inventory and curation

Paginated discovery reviewed **79 public repositories**. Authenticated owner discovery additionally found two private repositories; their identities and source were excluded from public publication. The inventory distinguishes source structure, README documentation, tests present, workflows, architectural paths, attribution and runtime limits. Stars and commit counts were not ranking criteria.

See [inventory decisions](evolution/repository-inventory.md), [structured review](evolution/repository-review.json), [publication allowlist](../data/publication-allowlist.json) and [evidence register](project-evidence-register.md).

Nine selected studies balance independent digital experiences, AI/cloud experiments and sanitized enterprise contributions. Nineteen additional public repositories form the secondary archive alongside all 25 historical/current studies. Six potentially sensitive enterprise candidates were withheld from publication even where publicly visible. Irrelevant forks, empty/unavailable trees, starter portfolios and insufficiently attributed experiments remain outside selected work.

Bowhle stays secondary: its README credits Frank with backend work and a collaborator with frontend/design; checked Django source conflicts with the opening Node/MongoDB overview. Litigation SPFx was not found under that name in the public inventory. Incident-related enterprise candidates remain withheld pending permission and contribution review.

## Added and updated projects

- **Azure Foundry Lab:** AI engineering proof of concept; CLI recovery, managed inference, local Ubuntu/OpenCode specialists, throttling, capacity, governance and FinOps. Local orchestration is distinct from Azure-hosted inference. Configured capacity is not sustained throughput, and target-application tests are not lab test results.
- **AI Cloud Automation:** technical reference with a concrete deployment-path incident. It distinguishes provider/API discovery, routing, generated assets, explicit build variables, controlled changes and rollback from a deployed automation platform.
- **Light House:** implemented React/TypeScript/Forge status foundation and documented development acceptance. Monitoring intake, persistence, tenant operations, SLA processing and JSM orchestration are planned. Solid and dashed diagram components distinguish these boundaries. The incident walkthrough is conceptual.
- **SHE.AI Global Academy:** flagship educational frontend with content discovery, deterministic assistance, responsive routes and build/prerender evidence. Source `871d3a45…` and deployed `gh-pages` `0e885008…` are recorded separately; parity is not inferred merely from different branch commits. Screenshots show the actual public frontend.
- **Botha Copo Attorneys:** corrected the older generic router claim to the inspected hash-router implementation; React/TypeScript/Vite/Tailwind, reusable routes and Pages workflow are described. No client contract, commercial result, enquiry delivery or calculator accuracy is invented.

FrankAcademy, Boomerang, Workspace, IntegrationGateway, Delivery Pipelines, Azure Environments, Enterprise Identity, monitoring, Zoho Desk, TaskBoard and telephony records remain. Enterprise source and current runtime acceptance are not newly verified. Titles such as Boomerang and Zoho Desk Integrations are shortened while deeper technical narratives remain available.

HR Portal and SmartOLT investigations, product concepts, TaskBoard and incomplete directions are retained in the archive and excluded from primary selected-work lists. No historical study or original artwork was deleted.

## Architecture and maintainability

Vanilla ES modules and static hosting remain. Responsibilities now live in scene/animation, artwork, dialog, motion, menu, profile, gallery, case presentation, routing, lab and utility modules. `app.js` coordinates views rather than containing the entire implementation. Existing coordinate stylesheets remain intact; `evolution.css` contains the new reading/accessibility layer. Full CSS consolidation remains incremental.

Optional artwork prepares and decodes layers after essential handlers are registered. Manifest/decoder failures and bounded timeouts recover to the flattened original scene with understandable feedback. The lid has one guarded lifecycle and respects system/manual reduced motion. The first scene fit occurs before its visual reveal, independent of artwork I/O.

Generated `projects/<id>/index.html` pages contain real summaries and progressively open the original overlay. They support direct entry, refresh, Back/Forward, category query URLs and genuine 404 recovery without server rewrites. `/portfolio/projects/` remains functional without application JavaScript.

## Accessibility

The baseline reproduced focus escape from Contact at every required viewport, including mobile states where axe found no issue. The updated dialog provides background inertness, Tab/Shift+Tab and programmatic focus containment, contextual titles, heading focus, Escape and origin restoration. Menu-originated dismissal returns to the Projects toggle; detail/list navigation restores the project card.

Menu arrows/Home/End, one visible homepage H1, persistent object labels with matching accessible names, focus indicators, wrapped profile sections and motion controls improve keyboard/screen-reader use. Education remains visible without a horizontally scrolling tab strip. Short-phone discovery navigation no longer covers Close the box.

Review found contrast loss during opacity animation and some hover states. Reading surfaces now stay opaque while their original entrance movement remains. Six-viewport audits and the final automated/keyboard tests pass; this is **not a WCAG conformance certification**. Dedicated assistive-technology and additional-browser acceptance remain future validation.

## Performance measurements

Original full-size artwork and credential sources are preserved. Three large scene derivatives reduce their combined bytes from approximately **4.12 MB to 0.68 MB**; credential delivery copies and WOFF2 reduce additional loading. Website captures use quality-reviewed JPEGs with dimensions and lazy loading.

| Viewport / metric | Before | After |
| --- | ---: | ---: |
| 390px · initial resource transfer | 3.93 MB | 2.24 MB |
| 390px · median DOMContentLoaded | 175 ms | 161 ms |
| 390px · median observed LCP | 256 ms | 284 ms |
| 390px · median observed CLS | 0.06783 | 0.00000 |
| 1440px · initial resource transfer | 6.46 MB | 2.58 MB |
| 1440px · median DOMContentLoaded | 161 ms | 160 ms |
| 1440px · median observed LCP | 320 ms | 372 ms |
| 1440px · median observed CLS | 0.00000 | 0.00004 |

Measurements are three alternating sequential new-context samples per variant/viewport, local Chrome and HTTP, with no network/CPU throttling. They are laboratory observations through network idle, not field Core Web Vitals or Lighthouse results. Mobile and desktop timings can move in different directions. Resource transfer improves substantially; no blanket latency improvement or fabricated score is claimed. [Raw repeated samples](evolution/performance-repeated.json) and [six-viewport resource observations](evolution/performance.json) record the scope.

## Quality results

- **48/48 Playwright tests:** six required viewports; landscape/effective reduced viewport; original scene objects; normal/reduced motion and repeated interactions; profile; Contact; menu; keyboard containment/restoration; all case studies and diagrams; gallery; search; simulations; direct/invalid links; Back/Forward; artwork/module failure; visual snapshots and original-asset checksums.
- **4/4 Node synchronization tests:** pagination, publication boundaries, last-valid preservation and token-host restriction. A real CLI synchronization run succeeded for 28 approved repositories; 48 candidates remained unpublished for owner review.
- **42 reading-state axe audits** over six viewports plus final homepage/reading-surface checks. Manual keyboard assertions supplement automation. Healthy captured portfolio states reported zero page errors and zero failed local requests.
- Production validation checked **192 public files and 1,248 local references**, plus all 25 canonical project summaries. No unintended localhost/loopback asset origin or missing local reference was found.
- Desktop/mobile smoke checks passed against the actual `dist/` artifact under `/portfolio/`, including direct refresh and camera details.
- `npm audit` reported zero listed advisories for the current lockfile on the audit date; this is dependency advisory evidence, not a security certification.

[Final test result](evolution/test-results.json) · [Production smoke](evolution/production-smoke.json) · [Accessibility/screenshots](evolution/after/audit.json).

CI validation and owner-sync workflows are configured with read-only repository permissions. Remote GitHub Actions has not been executed by this local work. Browser pixel baselines were captured in local Linux Chrome; different CI/browser versions may require reviewed baseline alignment. Firefox, Safari, actual browser zoom and a dedicated screen-reader pass are not claimed; reduced effective viewport and landscape were exercised.

## Security and SEO

No production credential, private source, customer payload or newly discovered enterprise identifier is embedded. Visitor code makes no GitHub or model API requests. Simulations use synthetic fixtures. Synchronization is build/owner-side, public-only by default, publication-allowlisted, revision-aware and atomic. Long rate limits or incomplete API runs retain the existing inventory. Manually curated narrative and screenshot evidence remain separate from refreshed metadata.

Root/project titles, canonical URLs, Open Graph/social preview, Person/CreativeWork structured data, sitemap, robots, semantic headings, static summaries, local optimized assets and explicit image dimensions are present. The deployment artifact excludes documentation, research, tests, dependencies and Git metadata.

## Remaining limits and owner decisions

1. The supplied `.git` was empty/read-only. Original local branch/HEAD/uncommitted status could not be recovered. The exact supplied files were preserved before editing; remote main was used only as a history parent. Local feature history lives in ignored `.evolution-git`; use `scripts/git-workspace.sh`.
2. Existing CV and profile differ on the enterprise employment end date. That factual reconciliation remains for the owner; no new employment or credential detail was invented.
3. Additional enterprise candidates require explicit publication permission and contribution evidence. They remain withheld. Existing sanitized employer studies are owner accounts, not fresh employer runtime/source verification.
4. Source/deployment parity and full functional acceptance of external websites are not established by screenshots/HTTP availability. External backend/commercial outcomes are not inferred.
5. Current source limitations remain explicit: Light House incident services are planned; its documented production-security gate remains open; the Azure lab is a proof of concept; public frontend studies do not establish live backend delivery.
6. The large historical QA/source preservation snapshot remains local history. Review that supplied content and integration scope before any future branch publication. Runtime output intentionally excludes it.
7. Owner approval and branch protection are still required before production release. No production publication was attempted.

## Deployment and rollback instructions

1. Review this report, [acceptance criteria](acceptance-criteria.md), screenshots and evidence register.
2. Run `npm ci`, quality checks, `npm run build`, `npm run validate:output`, `npm run test:sync` and `npm test`. Review generated files and any visual differences.
3. Protect main with the validation check and owner review before an approved release. Legacy Pages can publish a main change independently of CI; the branch gate must prevent an unvalidated merge.
4. **Only after explicit owner release authorization**, integrate the approved changes and generated root project documents using the existing Pages mechanism: legacy `main` branch, repository root, HTTPS, `/portfolio/`. Do not silently switch publishing configuration.
5. Verify actual project URLs, asset paths, canonicals, camera, keyboard paths and mobile layouts after that separately authorized release. A rollback is a reviewed revert through the same publishing mechanism.

Local production preview is available at `http://127.0.0.1:4375/portfolio/`. No deployment action is included in the completed work.

## Feature history

The supplied snapshot is `3ffd007`; remote baseline is `a50d700`. Implementation checkpoint is `09e157b` on `feature/portfolio-evolution`. Subsequent handover commits contain evidence/report files only. Use `scripts/git-workspace.sh log --oneline` and `scripts/git-workspace.sh status`.

| Commit | Scope |
| --- | --- |
| 09e157b | fix: restore focus to menu trigger after dialog dismissal |
| b20416e | fix: preserve dialog contrast throughout entrance animation |
| b291a84 | fix: harden homepage recovery and verify current default revisions |
| 547e067 | build: validate static release and guard owner project synchronization |
| 309ffb6 | feat: generate shareable static studies and modularize portfolio controllers |
| 76838f8 | feat: integrate case reading, archive, gallery and synthetic engineering lab |
| 9dbf486 | feat: curate evidence-based studies and genuine website captures |
| adf37bb | feat: introduce professional positioning and direct work discovery |
| 8d36c56 | fix: make dropdown focusable synchronously when opened |
| 6210aa3 | fix: isolate artwork startup and contain accessible dialog focus |
| cecc2c4 | docs: establish portfolio discovery baseline and acceptance gates |
| 3ffd007 | chore: preserve supplied portfolio workspace before evolution |
