# Portfolio discovery audit

Audit started 2026-12-08. The supplied workspace is authoritative. All 1,023 supplied files were preserved before editing at `/tmp/portfolio-original`; source paths, sizes and checksums are in `evolution/source-inventory.json`. Historical QA snapshots remain historical evidence, not fresh acceptance.

## Repository and deployment

The supplied `.git` directory is empty and mounted read-only. Original local branch, HEAD and uncommitted status cannot be established. No existing files were reset. Remote history was fetched read-only into `/tmp/portfolio-evolution-history`; `feature/portfolio-evolution` preserves a full supplied-workspace snapshot before implementation. Git operations use that separate Git directory and this workspace as work tree. No push, merge or deployment is authorised.

GitHub Pages API: built, legacy publishing, `main` branch, `/` source, HTTPS enforced, no custom domain. Preserve this mechanism. Production base is `/portfolio/`.

## Implementation

Vanilla ES modules, static HTML, eight additive stylesheets. No framework migration needed. `app.js` combines scene geometry, animation, data rendering, dialogs and navigation. `portfolio-data.js` merges original records with `technical-case-studies.js`. `github-pages-data.js` is curated gallery data.

Desk logical frame is 1672 × 941. Portrait frame is 1080 × 2160 at upright widths through 860px. `fit()` applies one contain scale; artwork, overlays, masks and photographs share the same coordinate system. Phase 3A manifest supplies extracted bounds and polygon clips for six objects. Phase 3B decorates existing peripheral objects without adding navigation. Lid motion is Web Animations API with run identity, cancellation and watchdog. Preserve these coordinates and originals.

## Confirmed source defects

- Top-level manifest fetch and all-image decode precede modal, dropdown and mobile event registration. Rejection aborts core navigation.
- Contact dialog has no focus trap or background inertness; focus can reach background buttons.
- Generic dialog label does not track current content; list/detail navigation replaces focused descendants.
- Menu declares ARIA menu semantics but lacks arrow/Home/End behaviour.
- No accessible homepage H1, shareable view state or crawlable individual project pages.
- Mobile profile tabs horizontally scroll, hiding Education.
- Gallery requests missing PNG screenshots and falls back to illustrations, while captions imply live previews.
- Visitor copy exposes a maintainer sync command. Existing sync can publish discovered websites automatically and drops unreachable sites.
- Existing technical checks hard-code project/asset counts; earlier browser tests contain stale four-site assumptions.

## Evidence and profile

Existing profile and approved bundled CV support Software Developer & DevOps Engineer. Nine completed credentials and four study goals are separate. No new credential verification URL is inferred. Existing employment end date differs from the historical CV; retained for owner reconciliation.

Enterprise narratives remain sanitized owner accounts; no current employer runtime tests are claimed. Public visibility of a repository does not authorise republishing enterprise source. Sensitive enterprise candidates will be withheld from the public archive.

Fresh six-viewport baseline, console/network, keyboard, axe and local navigation timing records are under `evolution/before/`. No Lighthouse score is inferred from these measurements. External source and current/deployed revisions are recorded separately in the evidence register.

Fresh baseline result: six viewport captures completed; no baseline page errors or failed asset requests in the Contact traversal. Keyboard focus escaped Contact on 8 of 12 Tab steps at each viewport. Desktop axe also identified label-content-name-mismatch. Mobile axe did not detect the focus escape. See baseline.json for exact observations.

Authenticated owner inventory additionally found two private repositories. Their source and identifiers are excluded from the public inventory and publication allowlist by default. No new private contribution claim is inferred.

At handover the separate Git metadata was moved into ignored `.evolution-git` for persistence. Use scripts/git-workspace.sh; the original empty read-only .git remains untouched.
