# Portfolio visual stabilization — Phase 0 and Phase 1

Audit date: 2026-11-24. Scope: VIS-001, VIS-002 and VIS-004 parent scaling only. Stop here for composition review before any subsequent visual fixes.

## Preservation and audit constraints

The supplied `.git` directory is empty. `git status --short` and `git diff` report “not a git repository.” No usable commit history, index, branch or original Git diff is available. No repository or ancestor `AGENTS.md` was found; `.agents` and `.codex` are empty. Committed versus uncommitted provenance cannot be determined. No Git metadata was created, and no commits, pushes or deployment were performed.

Before implementation edits, original files were hashed in [baseline-sha256.json](visual-stabilization/baseline-sha256.json), with source snapshots in [baseline-source](visual-stabilization/baseline-source/). These preserve the supplied state, including any pre-existing edits. All 14 original asset files remain byte-identical, as do all original files except `app.js`, `concept.css` and `README.md`. See [preservation-check.json](visual-stabilization/preservation-check.json). A source comparison against the snapshots is supplied as [phase-1.patch](visual-stabilization/phase-1.patch), rather than claiming an unavailable Git diff.

The requested attached screenshot was not exposed in this session. The supplied numerical targets were used alongside an actual browser capture of [the live reference](https://minhngo.space/). The reference browser fell back to its illustrated desk with the message “software WebGL: keeping the illustrated desk”; it is not evidence of the reference's accelerated 3D rendering. Its captured lid measures 858.1 × 529.4px at 1600 × 747, versus the user's approximately 876 × 539px target. See [reference capture](visual-stabilization/reference/1600x747-closed.png) and [reference measurements](visual-stabilization/reference/measurements.json).

## Existing structure and scaling inventory

This is a buildless HTML/CSS/JavaScript ES-module site, served by the dependency-free Node `server.mjs`. There is no React/Vue component tree or bundler.

- `index.html`: `body` → `main#stage.concept-stage` → `#sceneCanvas` → open/closed image layers, two portrait overlays, navigation, `#box` (lid skin, `.objects`, six hotspot buttons, `#lid`), and `#rebox`. Portrait UI is a sibling of the canvas. The modal overlay is outside the stage, so it retains viewport-based sizing.
- `styles.css`: inherited 1672 × 941 stage; global reset; original object coordinates, modal layouts, portrait stage (1080 × 2160), desktop box translation and object transforms. Its global `html,body` overflow is hidden. Its 900/820/640px media queries primarily affect overlays; hover and reduced-motion rules affect interactions.
- `concept.css`: loaded second, replacing most inherited scene visuals with the two complete 1672 × 941 WebP illustrations. Absolute pixel hitboxes register against the artwork. Desktop `#box` and `.objects` fill the entire canvas; they are **not** the visible tray's bounding rectangle. Portrait layout separately displays the illustration at 1080 × 608, top 290, and hides desktop hotspots/navigation. It retains percentage image sizing, `object-fit`, clipped hitbox polygons, portrait masks, and fixed logical coordinates. The final original desktop override imposed a 1440 × 900 stage and a canvas scale of 1440/1672 = 0.861244, leaving an artificial ~89.6 logical-pixel bottom band. Media queries at 760 and 680px concern modal layouts and the blurred body backdrop. Reduced motion is supported.
- `transitions.css`: loaded last, overriding entrance/hover transforms, independent `translate` float animation, lid departure, modal animation and stage vignette. Its `::after` overlaps earlier stage pseudo-element rules. These are animation/decorative mechanisms, not another viewport-fit calculation; preserved byte-for-byte.
- `app.js` `fit()`: the sole JavaScript resize controller. Originally it used `max(vw/1440, vh/900)`, horizontal centring and top alignment when too tall. It sets a stage transform with origin top left and records `window.__stageView`; `resize` and portrait media-query changes call it. Portrait selection is **640px and upright**, despite the old README's 860px claim.
- Modal `vw`/`vh`, min/max sizes, grid percentages, nested scrolling, hover scales, lid transforms and portrait rotations are local UI behavior. They do not need removal to correct the parent coordinate frame.

[The complete pre-change rule inventory](visual-stabilization/scaling-rule-inventory.txt) records matching fixed sizes, viewport units, transforms, min/max sizes, absolute positioning, overflow and media rules by file and line. There is no separate active scene `aspect-ratio` rule. Image proportions come from logical frame dimensions and image sizing. No other JavaScript resize handler changes scene geometry.

## Root cause and Phase 1 correction

The inherited artwork frame was incorrectly wrapped in the reference site's different coordinate frame. JavaScript cover-fit could grow the stage past one viewport edge, and the CSS canvas transform separately scaled every artwork-aligned element. At 1600 × 747 this yielded a 1600 × 1000 stage and a lid extending to y=842.1. Global hidden overflow prevented normal page access to the cut-off content; it did not solve the size mismatch. At 768 × 1024 the same cover rule pushed both sides of the box outside the viewport.

The reference's live source applies desktop scale caps. The local comment described caps, but its calculation omitted them. Copying the reference formula is insufficient because this site's artwork and visible box proportions differ.

The correction retains the original fixed artwork coordinate system:

```text
scale = min(viewportWidth / logicalWidth, viewportHeight / logicalHeight)
x = (viewportWidth - logicalWidth * scale) / 2
y = (viewportHeight - logicalHeight * scale) / 2
```

Desktop logical dimensions are 1672 × 941; portrait remains 1080 × 2160. Only the stage applies a responsive scale. The canvas transform is `none`. No object coordinates, hitbox polygons, image sizes, assets, portrait rules, icons, content, destinations or animation controllers changed. Both axes use the same scale. Existing background continuation and overflow rules are untouched.

**Reference limitation:** the local lid hitbox is 996 × 679, ratio 1.46686:1, approximately matching the existing painted outline. The requested reference ratio is about 1.63:1. At the primary viewport the correction produces 790.7 × 539.0px (49.4% × 72.2%), centre 50.2% × 57.4%. Matching 876 × 539 exactly would require different artwork geometry or nonuniform stretching, beyond the authorized scope. VIS-002 is therefore not marked fully resolved. Open and closed scenes also contain different painted object arrangements; parent scaling cannot make them identical.

## Issue tracker

| ID | Description | Root cause / current hypothesis | Affected files | Proposed correction | Acceptance criteria | Verification evidence | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VIS-001 | Incorrect overall scene scaling | Cover-fit overflows a 1440 × 900 wrapper around a separately scaled 1672 × 941 canvas. | `app.js`, `concept.css` | Fit the original logical frame once with uniform contain scaling. | Stage fits all six desktops; canvas has no second scale; original object coordinates preserved. | Before/after JSON and screenshots; DOM bounds and overflow diagnostic linked below. | Corrected and layout verified; composition review pending. |
| VIS-002 | Incorrect box dimensions/position | Parent frame mismatch plus the local artwork's different aspect ratio. `#box` itself is a full-frame container, not a tray outline. | `app.js`, `concept.css`; existing scene artwork is a constraint | Correct parent frame only; retain artwork and proportions. | Fully visible box, horizontal centre within 0.3% of viewport centre, stable original ratio; reference dimensions subject to artwork constraint. | Primary lid 953.1 × 649.8 at (327.3,192.3) → 790.7 × 539.0 at (407.8,159.6). Reference target remains wider. | Partially corrected; reference width/aspect mismatch remains for review. |
| VIS-003 | Internal positioning/relative sizes | Absolute hitboxes register against full painted scenes; inherited transforms and different closed/open images may create perceived misregistration. Exact object-level causes require separate investigation. | `concept.css`, `styles.css`, `transitions.css`, scene assets | Review normalized hitboxes/artwork only after composition approval. | Confirm each visible object's footprint and hit region; preserve intended relative sizes. | Per-object before/after rectangles captured. Source coordinates unchanged. | Deferred; no object fixes performed. |
| VIS-004 | Unnecessary page overflow | Cover-fit exceeds height/width; hidden global overflow makes parts unreachable. | `app.js`; existing overflow declarations in `styles.css` | Fit frame geometrically, without adding clipping. | Document equals viewport on all requested desktops; all interactive scene bounds fit. | Six desktop document sizes match exactly after correction, including with overflow temporarily visible in closed-state diagnostic. | Corrected and layout verified. |
| VIS-005 | Photograph/cartoon overlap or interchange | Avatar is embedded in scene artwork and moving lid crop; separate photo overlays and cleanup masks have independent geometry/timing. Moving lid crop includes artwork that the full-image masks do not affect. Hypothesis, not a completed animation audit. | `concept.css`, `transitions.css`, portrait and scene assets | Review layer/mask lifecycle after approval. | Correct intended portrait in closed, opening, open and closing states without overlap. | Existing layers identified; primary before/after captures retained. Assets and portrait rules unchanged. | Deferred; not resolved. |
| VIS-006 | Previously modified notebook icons | Notebook graphics are baked into the full-scene WebPs. Git history is unavailable, so prior modifications cannot be attributed or reverted reliably. | `assets/scenes/*` | Obtain approved icon baseline before any future correction. | Compare against approved source and preserve intended icons. | All 14 asset hashes match the pre-change baseline. | Deferred; no icon changes. |
| VIS-007 | Desktop responsiveness inconsistent | Same aspect-dependent cover-fit and artificial bottom band as VIS-001. | `app.js`, `concept.css` | Phase 1 parent fix; assess desktop composition before further changes. | Six viewport bounds, stable proportions, complete controls. | All six desktop captures and measurements available. | Parent scaling verified; broader visual review deferred. |
| VIS-008 | Tablet/mobile unverified | Breakpoint is 640px upright; tablet retains desktop layout. Cover previously cropped tablet and narrow phone edges. | `app.js`, existing portrait CSS/UI | Apply shared contain fit; retain breakpoint and existing UI. | Existing controls reachable; no frame overflow; assess touch/readability separately. | 390 × 844 and 768 × 1024 captures and geometry available. | Initial browser checks performed; comprehensive device/accessibility validation deferred. |
| VIS-009 | Potential animation/interaction regressions | Animation layer overrides include moving transparent hitboxes over static painted objects; continuous float complicates stable-target automation. | `transitions.css`, `app.js`, `concept.css` | Exercise existing flows; leave unrelated animation logic intact. | Open/close, destinations, menus, profile tabs, Escape, resize and reduced motion function. | See interaction verification results below; source animation rules/controllers unchanged. | Regression verification scoped to Phase 1; comprehensive animation review deferred. |

## Measured before/after results

All sizes are CSS browser content pixels at device scale factor 1. Rectangles below are the **closed lid DOM hitbox**, a useful proxy for the painted box, not an exact pixel segmentation of the shadow/rounded outline. Coordinates are `(x, y, width, height)`. Hidden portrait-mode desktop lid rectangles are zero and intentionally omitted.

| Viewport | Document before → after | Lid before | Lid after |
| --- | --- | --- | --- |
| 1280 × 720 | 1280 × 800 → 1280 × 720 | (261.8, 153.9, 762.5, 519.8) | (262.0, 153.8, 762.1, 519.5) |
| 1366 × 768 | 1366 × 854 → 1366 × 768 | (279.4, 164.2, 813.7, 554.7) | (279.8, 164.0, 812.9, 554.2) |
| 1440 × 900 | 1440 × 900 → 1440 × 900 | (294.5, 173.1, 857.8, 584.8) | (294.5, 217.9, 857.8, 584.8) |
| 1600 × 747 | 1600 × 1000 → 1600 × 747 | (327.3, 192.3, 953.1, 649.8) | (407.8, 159.6, 790.7, 539.0) |
| 1920 × 1080 | 1920 × 1200 → 1920 × 1080 | (392.7, 230.8, 1143.7, 779.7) | (393.0, 230.7, 1143.1, 779.3) |
| 2560 × 1440 | 2560 × 1600 → 2560 × 1440 | (523.6, 307.8, 1525.0, 1039.6) | (524.0, 307.6, 1524.2, 1039.1) |
| 390 × 844 | 406 × 844 → 390 × 844 | Hidden (portrait UI) | Hidden (portrait UI) |
| 768 × 1024 | 1203 × 1024 → 768 × 1024 | (-100.1, 197.0, 976.0, 665.4) | (157.1, 388.2, 457.5, 311.9) |

The desktop lid ratio stays 1.46686:1 at every size, before and after. Stage/frame ratio is now 1672/941 = 1.77683:1. At 1600 × 747 the stage changes from `(0,0,1600,1000)` to `(136.4,0,1327.3,747)`. At 1440 × 900 the box keeps its previous size and gains correct vertical centring through the removal of the artificial band.

[Before measurements](visual-stabilization/before/measurements.json) and [after measurements](visual-stabilization/after/measurements.json) include viewport/document/body sizes, stage, canvas, full-frame box container, lid, moving lid skin, nav, close button and all six internal hitboxes, for closed and open states. `paintedBox` and `laptopArt` are explicitly approximate footprints transformed from image coordinates: these painted elements have no separate DOM nodes. Laptop image estimate `(360,0,960,155)` becomes approximately `(422.1,0,762.1,123.0)` at the primary viewport; its top is already cropped within the source illustration. The exact image silhouette cannot be measured as a DOM rectangle.

No interactive scene control is intentionally cropped. The peripheral accessories retain their relative artwork positions and their existing image-edge cropping. The backdrop and side gutters remain as supplied. The decorative stage pseudo-element seam/vignette and closed/open artwork differences are retained for a later visual review.

## Screenshots and visual review

Every requested desktop size has both closed and open PNGs in [before](visual-stabilization/before/) and [after](visual-stabilization/after/); 390 × 844 and 768 × 1024 are also captured. Viewport-only captures intentionally show clipping in the baseline instead of expanding the browser capture to the overflowing document.

| Primary state | Before | After |
| --- | --- | --- |
| Closed, 1600 × 747 | [Before closed](visual-stabilization/before/1600x747-closed.png) | [After closed](visual-stabilization/after/1600x747-closed.png) |
| Open, 1600 × 747 | [Before open](visual-stabilization/before/1600x747-open.png) | [After open](visual-stabilization/after/1600x747-open.png) |

Primary screenshots and the mobile open capture were visually inspected: the central box is complete, the laptop remains top-cropped, the peripheral artwork remains intact, and the phone category menu remains visible. Other viewport captures have quantitative bounds verification; this does not claim a full manual visual review of every pixel or real-device testing.

## Changes and verification

Existing files modified:

1. `app.js`: desktop dimensions changed to the artwork's original 1672 × 941; `max` cover fit changed to `min` contain fit. The shared fit also prevents existing phone/tablet frame overflow. Resize subscriptions, centring, transform origin, portrait breakpoint and all interaction functions preserved.
2. `concept.css`: final desktop dimensions aligned with that frame; inner canvas scale removed. No other CSS rule changed.
3. `README.md`: responsive documentation corrected to describe actual implementation and the optional QA commands; obsolete historical QA assumptions identified.

New files: this tracker; `scripts/qa-visual-stabilization.mjs` (optional screenshot/measurement capture); `scripts/qa-visual-interactions.mjs` (optional browser regression checks); and `docs/visual-stabilization/` baseline snapshots, hashes, measurements, screenshots, inventory, patch and verification evidence. No application dependencies added. Playwright was installed only under `/tmp/portfolio-visual-tools`; the system Chrome executable was used.

Verification environment: Node v22.22.1, Google Chrome 158.0.8127.36, headless Chromium through Playwright. Screenshots load the actual local HTTP site including all three stylesheets and the real ES modules. The old Python QA script was not used: it omits the transition stylesheet when inlining, assumes tablet uses portrait, and asserts that the primary viewport should overflow.

- `npm run check`: PASS — 9 referenced assets, 5 categories, 16 case studies, 4 public websites, 9 completed credentials, 4 targets, CV and scene/hitbox checks.
- `node --check` for `app.js`, data modules, server and verification/capture scripts: PASS. No build, lint or TypeScript/type-check script is defined in `package.json`; this is a buildless JavaScript project, so these were not invented or claimed as run.
- Screenshot/geometry captures: PASS for all six desktops plus two smaller viewports; no captured application JavaScript errors.
- [Overflow diagnostic](visual-stabilization/overflow-diagnostic.json): PASS at all six desktop sizes with `html`, `body` and stage overflow temporarily set to visible. The closed frame still produces no document overflow; this test did not modify source. The lid's intentional departure outside the stage during animation is not treated as a layout defect.
- [Interaction regression results](visual-stabilization/interaction-results.json): PASS at all eight viewports. Real pointer clicks verified all six object/menu destinations, profile's five tabs, nine credential entries, four live-site entries, first project case study, Escape, open/close, desktop dropdown and contact. Resize through desktop/portrait/tablet frames and reduced-motion open/close passed. Scene bounds and absence of a canvas scale were asserted. No application JavaScript errors occurred. Continuous float caused Playwright stable-element waits to time out in initial test attempts; the final test checks the receiving element and uses actual pointer coordinates for moving targets (including the floating close button), without disabling animations. This verifies destination access, not every external site's availability or a complete aesthetic animation audit.
- Original source/asset preservation: PASS, using baseline SHA-256 comparisons. Only the three existing files listed above differ. `styles.css`, `transitions.css`, `index.html`, portfolio data, public URLs, all images/icons and the CV remain byte-identical.

Reproduction: start `npm run dev`, then run the two optional browser QA scripts using `PLAYWRIGHT_MODULE` to locate an external Playwright installation. Baseline snapshots can be served from a separate temporary copy with the original assets to reproduce before captures; do not overwrite the current source with them. The output mode argument on the capture script is a directory label, not an automatic source rollback. The closed-state overflow diagnostic was an additional temporary browser experiment; its recorded results are retained.

## Review boundary and next steps

Phase 1 implementation is finished. VIS-001 and VIS-004 have supporting geometry and browser evidence. VIS-002's visibility and parent positioning are corrected, but its reference proportion/width match remains open. Review the primary closed/open captures and decide whether preserving the current artwork's proportions is acceptable before any further visual changes.

After that review, investigate VIS-003 internal registration, VIS-005 portrait/lid masking, VIS-006 notebook source approval, broader VIS-007/008 responsive/readability and device checks, and VIS-009 aesthetic animation behavior. None of those fixes has been attempted here. The 768px tablet remains on the existing desktop layout with smaller controls; successful pointer testing does not establish comfortable touch targets or readable labels on physical devices. Existing blurred gutters and the decorative top band/seam also remain unchanged.

Git diff summary cannot be provided from absent Git metadata. The equivalent snapshot diff is [phase-1.patch](visual-stabilization/phase-1.patch), and the complete original-file preservation result is [preservation-check.json](visual-stabilization/preservation-check.json). No original files were deleted. No content, asset, navigation destination or interaction-controller changes are included. No commit, push or deployment occurred.

---

# Phase 2 — current status (supersedes Phase 1 review boundary)

2026-11-24. The new Phase 2 request authorizes the targeted fixes below. Phase 1's single artwork coordinate system and uniform contain-fit are retained. Its historical sections above remain as evidence, not current unresolved/deferred instructions.

The current implementation preserves the open desk at all times and moves only a registered closed lid crop. The supplied photo and its opaque mask belong to the lid; the open ID photo belongs to the stationary artwork. Invisible hotspots no longer animate away from painted objects. The accidental laptop overlay is removed. The existing portrait menu is reused on upright tablets; tested phone scene targets are at least 44px tall.

**Superseded by approved completion below:** VIS-010 now uses an exterior-only derived desk. VIS-002 retains the measured, undistorted full-frame composition after bounded enlargement evaluation. Original artwork files and decoded centre pixels remain unchanged.

The full [Phase 2 report](visual-stabilization/phase-2/report.md) indexes the source snapshot, exact patch, checksum report, asset/visual inventory, geometry/hotspot inventory, 264 screenshots and verification evidence. Original assets, content/data, destinations and the original three stylesheets remain byte-identical. Git metadata is still unavailable; no repository initialization, commit, push or deployment occurred.

| Issue | Root cause | Affected files | Correction | Acceptance criteria | Evidence | Remaining constraints | Current status |
|---|---|---|---|---|---|---|---|
| VIS-001 | Prior nested cover/frame scales (Phase 1). | `app.js`, original `concept.css` | Retain Phase 1 contain-fit and no canvas scale. | One uniform scene transform; stage within viewport. | Final 12-size measurements; overflow diagnostic. | No Phase 2 desktop scaling change. | Verified |
| VIS-002 | Tray ratio ~1.520 differs from reference ~1.621; full artwork/control height limits enlargement. | Artwork; `app.js` geometry | Register the closed lid to the canonical tray; retain safe Phase 1 scene composition. | Central box complete, uniformly scaled, corresponding states measured. | `geometry-and-hotspots.md`, before/after JSON, reference measurements. | Local tray ~779.6 × 512.8 vs reference fallback 858.1 × 529.4. User target 876 × 539 cannot be matched without changed composition/art. | Partially resolved |
| VIS-003 | Transition layer floats/scales transparent buttons over stationary painted objects. | `phase2.css`; inherited `transitions.css` remains unchanged | Disable only hotspot entrance/float/hover transforms; retain polygons, coordinates, stack, glow/focus. | Hit regions remain registered; all six destinations accessible. | `hotspot-inventory.json`, `geometry-and-hotspots.md`, 12-size interaction matrix, idle-cycle assertions. | Painted silhouettes are approximate manual bounds; intentional overlaps retained. | Resolved pending visual approval |
| VIS-004 | Prior cover-fit caused overflow. | `app.js` (Phase 1) | Retain geometric containment, no new overflow suppression. | Document equals viewport; central controls fit. | Final 12-size metrics; seven desktop overflow-visible diagnostic. | Modal/internal scrolling intentionally retained. | Verified |
| VIS-005 | Baked portraits plus separate DOM photo with different flight transform/timing; earlier masks excluded from moving crop. | `index.html`, `phase2.css` | Photo/mask inside lid; ID photo inside opaque open art; no independent photo fade. | No cartoon/photo interchange in settled or sampled transition states; supplied profile photo retained. | Portrait lifecycle assertions, before/after opening/closing/profile screenshots, touch profile checks. | Original cartoon and generated ID portrait remain in untouched rasters, covered in the UI. | Resolved pending visual approval |
| VIS-006 | Original closed notebook has different green NOTES cover; approved icons only exist in open raster. | `index.html`, `phase2.css` | Canonical open desk supplies notebook pixels in every state. | Exact original gray Azure-related, orange GitLab and blue Docker marks, order, texture and spacing identical. | Source inventory, zero-pixel persistent-desk comparison, preserved asset hashes. | Original closed scene remains bundled but is no longer used as the desk. | Resolved pending visual approval |
| VIS-007 | Extreme aspect ratios expose finite source boundaries. | `phase2.css`, `app.js`, derived exterior asset | Preserve safe uniform fit and use registered stationary desk margins. | Central scene and controls visible, sharp background coverage, no document overflow. | Final 12-size completion screenshots/metrics and interaction matrix. | Verified in Chrome/touch emulation; physical-device acceptance not claimed. | Verified; visual acceptance pending |
| VIS-008 | Desktop tablet labels/targets too small; phone category/close targets below 44px. | `app.js`, `phase2.css` | Existing portrait menu through 860px upright; increase scene target heights/type; landscape nav targets 44px minimum. | All requested tablets/phones reachable with touch, scrollable modals and stable portraits. | 12-size matrix, `final-layout-touch.json`, mobile/tablet screenshot sets. | Existing modal typography retained; tested headless Chrome with touch emulation, not physical devices. | Resolved pending visual approval |
| VIS-009 | Invisible hotspot animation plus controller unlock before the CSS lid completes. | `app.js`, `phase2.css`, QA scripts | Wait 1140ms in both directions; preserve reduced-motion wait bypass, modal/controller behavior and destinations. | Six destinations, tabs, credentials, all cases/live entries, dropdown, contact, Escape, resize, reduced motion. | `interaction-results.json`, `continuity-functional.json`, syntax/check logs. | External site uptime and physical-device behavior not claimed. | Verified |
| VIS-010 | Contained raster previously met a blurred cover backdrop. | `app.js`, `phase2.css`, new derived artwork | Approved exterior-only outpaint, deterministic margin registration, exact centre restoration and stationary registered backdrop. | Edge-to-edge canonical desk, no blurred gutters/seams, unchanged central source pixels. | Completion screenshots, asset hashes, extension-registration.json and zero-pixel continuity. | Exterior details are inferred; final visual acceptance pending. | Implemented and verified |
| VIS-011 | More-specific old stage pseudo-element has top=0 and height=100, creating an unintended full-width top fade; labels are baked, buttons transparent. | `phase2.css`; originals preserved | Remove accidental pseudo overlay; align live hit regions over canonical laptop labels; retain all labels/dropdown/focus. | Readable original lettering with no horizontal strip; all links and keyboard dropdown work. | Primary screenshots, CSS computed-style audit, dropdown/contact tests, target metrics. | Lettering remains raster-backed as in supplied design. | Resolved pending visual approval |
| VIS-012 | Two whole illustrations differ in props, texture, perspective, light and box bounds. | `index.html`, `phase2.css` | Persistent canonical open desk plus uniformly registered closed lid crop. | Persistent desk pixels remain identical; approved notebook and accessories retained. | Object inventory, source heatmap, final zero-pixel comparison. | Lid depth differs by ~6 source px; rounded crop edges need visual approval. | Resolved pending visual approval |
| VIS-013 | Full-scene crossfade swaps desk; lid crop/photo had independent flight transforms and timing. | `index.html`, `app.js`, `phase2.css` | Only lid/photo group moves; desk remains opaque and stationary; controller waits for lid flight. | Stable environment during opening and closing; correct controls and portrait lifecycle. | All-size transition captures, lifecycle assertions, final difference image. | Screenshot timing is sampled, not a continuous video or exhaustive pixel check of every frame. | Resolved pending visual approval |


---

# Phase 2 completion — approved margin extension and final composition

2026-11-24. Current preview: **http://localhost:4173/**, served from this workspace by `node server.mjs`, with no-cache responses. No commit, push or deployment. The earlier Phase 2 report describes the preceding approval boundary; this completion section supersedes that boundary.

[Completion report and deliverable index](visual-stabilization/phase-2-completion/report.md), [before/after](visual-stabilization/phase-2-completion/before-after.png), [closed/open side by side](visual-stabilization/phase-2-completion/closed-open.png), [all 12 viewport screenshots](visual-stabilization/phase-2-completion/after/), [exact source patch](visual-stabilization/phase-2-completion/completion.patch).

| Issue | Final implementation and evidence | Status |
|---|---|---|
| VIS-010 | New lossless `desk-canonical-margin-extended.webp`, 3000 × 1401. Original decoded 1672 × 941 pixels restored verbatim at (664,230), with only exterior outpaint/registration/lighting corrections. Registered stationary CSS backdrop, no blur or cover-fit. Obsolete opaque desktop frame fill removed. Original assets checksum-preserved. | Implemented; final visual acceptance pending |
| VIS-002 | Measured 1%, 2%, 3%, 5% and reference-width candidates. Even 1% exceeds the original full-frame bounds; 2% keeps central controls inside but loses the full-frame containment regression. Retain one contain-fit transform and complete original artwork. Open tray 779.55 × 512.82px, x401.49 y159.56 at 1600 × 747; 48.72% × 68.65% of viewport. | Investigated; constrained result retained |
| VIS-005/006/011/012/013 | Original photograph parentage, exact canonical notebook pixels, navigation registration, cropped lid, fixed hotspots, portrait layouts and stationary desk retained. Fresh closeups, keyboard and transition samples supplied. | Preserved and reverified |

Validation: `npm run check`, all JavaScript syntax checks, all four existing QA scripts (12-size matrix extended), and supplementary portrait/notebook/navigation checks. Six destinations, 16 cases, four live entries, five profile tabs, nine credentials, reduced motion, touch and bounds passed. Persistent desk differences remain zero in the final comparison using the existing exclusion envelope. Full logs, metrics, source/asset inventories and limitations are in the completion report. Existing QA assertions were not weakened.

---

# Phase 3A — interactive object elevation and labels

The user approved the Phase 2 composition and froze scene geometry. All six internal objects now have independent transparent artwork, integrated hover/focus labels, a gentle 10px lift at 1.035 scale, deeper shadows and synchronized polygon hit regions. Original rotations and all destinations remain intact. Touch keeps direct single-tap activation and the existing portrait menu; reduced motion reveals feedback without translation or scaling.

The phone pilot was verified before extending the architecture. The user subsequently authorized limited deterministic reconstruction of hidden ID/folder/backing surfaces needed for the overlapping layers. No complete scene regeneration was used. The original 15 assets, existing stylesheets, data, package manifest and viewport-fit/desk-registration code remain unchanged. The ID photo retains its source and resting geometry and moves with its card.

[Full Phase 3A report and file/asset inventory](visual-stabilization/phase-3a/report.md), [all-six hover overview](visual-stabilization/phase-3a/hover-contact-sheet.jpg), [screen recording](visual-stabilization/phase-3a/hover-interactions.mp4), [default/hover/focus screenshots](visual-stabilization/phase-3a/screenshots/), [preservation checks](visual-stabilization/phase-3a/preservation-check.json).

| Issue | Implementation and evidence | Status |
|---|---|---|
| VIS-014: Remove persistent internal object labels | Lossless derived raster cleans only phone/folder descriptive text and “About Me”; code/cloud icons, name, barcode, photo and all peripheral text remain. Original rasters checksum-preserved; scoped removal mask and pixel audit retained. | Implemented and verified |
| VIS-015: Dynamic hover label reveal | Existing category titles supply oriented on-object labels; invisible at rest, fade on hover/focus, pointer-transparent, accessible names preserved. | Verified for all six |
| VIS-016: Physical object elevation and dynamic shadows | Transparent surfaces lift/scale over 280ms with deeper soft shadows; exact resting transform returns; no continuous floating; reduced motion disables translation/scale. | Verified for all six |
| VIS-017: Object hover layering and hotspot synchronization | Each surface, label, photo where applicable, and clipped hit region shares its button transform; stationary bed removes baked duplicates; active objects rise above neighbours. | Verified for all six; hidden-surface approximations documented |

Verification covers 1600×747, 1366×768, 1920×1080 and 390×844, plus the existing eight-viewport interaction regression and continuity/data checks for all 16 cases/four live entries. `npm run check` and relevant JavaScript syntax checks pass. No complete Phase 2 screenshot audit was repeated. Browser resampling produces small silhouette-edge differences despite exact resting source reconstruction; touch was emulated rather than tested on physical devices. No commit, push or deployment; existing port 4173 server retained.

# Phase 3B — subtle peripheral desk interactions

Implemented five decorative source-pixel layers: pencil and pen pilots, USB drive, and two independent binder clips. The pencil/pen were inspected before expanding the technique. `scripts/extract-peripheral-objects.py` hand-traces their existing silhouettes, retains the baked shadow fringe, preserves negative space in the clip handles, and samples adjacent desk colours only beneath opaque footprints. Transparent local repair patches remove the stationary duplicates. No complete object or scene was generated, and no original or Phase 3A asset was rewritten. Combined source-space resting reconstruction changes **zero pixels**.

`peripheral-interactions.js` and `phase3b.css` add pointer-transparent, aria-hidden images with no focusable elements or click destinations. Proximity is measured against each accessory's resting long axis in existing logical coordinates: 95px radius for pencil/pen, 80px for USB/clips; maximum translation 2.6px for pencil and 2.2px for the others; rotation caps 0.65° for the long pencil and 1° for the others. Smooth time-based interpolation pushes away from the pointer and returns exactly to the original transform. Original soft shadows travel with their silhouettes; no exaggerated extra elevation is added.

Pointer events only retain the latest coordinates. A coalesced requestAnimationFrame loop performs no DOM geometry reads and stops at convergence, including while the pointer stays inside the radius. Touch-only devices and reduced motion disable proximity movement; runtime preference changes, blur, hidden documents, resize and modal opening reset offsets. Portrait phone/tablet layouts retain the flattened artwork and hide all new layers. Laptop, plants and coffee remain stationary.

Repairs stay inside the stationary desk artwork; silhouettes use a separate stationary decorative stack above the lid. This corrects the existing lid's slight occlusion of the pencil edge without changing the lid geometry, animation or controls. Accessories consequently retain identical opaque pixels between open and closed resting states. Phase 3A surfaces, labels, hits, photo overlays, hover/focus elevation, shadows and all portfolio/navigation destinations remain intact; `app.js` only adds an independent module initializer.

**Deferred:** left notebook crosses the canonical/extended artwork edge, including its rings; right notebook crosses the lower/right edge and is overlapped by earbuds/case. Moving either cleanly would require broader edge and overlapping artwork reconstruction. Both notebooks and the earbuds remain stationary, with all icons and text preserved.

Evidence is in [phase-3b](visual-stabilization/phase-3b/):

- [Extraction audit](visual-stabilization/phase-3b/extraction.json), [all 26 prior asset checksums](visual-stabilization/phase-3b/asset-hashes-before.json), [asset preservation result](visual-stabilization/phase-3b/asset-preservation.json), and [existing controller/markup preservation](visual-stabilization/phase-3b/source-preservation.json).
- [Resting comparison](visual-stabilization/phase-3b/resting-pixel-comparison.json): browser rasterization differs at extracted/resampled pixels inside accessory footprints (8,729 viewport pixels at 1600×747), with **zero differences outside those footprints**. Exact source-space recomposition is independently asserted by the extractor. This is not a claim of byte-identical browser resampling.
- [Resting open](visual-stabilization/phase-3b/screenshots/1600x747-open-rest.png), [resting closed](visual-stabilization/phase-3b/screenshots/1600x747-closed-rest.png), [pencil active](visual-stabilization/phase-3b/screenshots/1600x747-pencil-active.png), [pen active](visual-stabilization/phase-3b/screenshots/1600x747-pen-active.png), [USB active](visual-stabilization/phase-3b/screenshots/1600x747-usb-active.png), and both clip active captures in the same directory. Primary resting/active captures were visually inspected for duplicate objects, rectangular crop boundaries and exposed repair seams.
- [Peripheral checks](visual-stabilization/phase-3b/interaction-results.json): 1600×747, 1366×768 and 1920×1080; all five transforms, bounded displacement/rotation, exact return, opaque accessory open/closed pixel consistency, idle frame termination, no clickable targets, modal reset, reduced motion (including runtime changes), and emulated touch-only desktop/phone/tablet.
- [Phase 3A regression](visual-stabilization/phase-3b/phase3a-regression/interaction-results.json): all six internal objects' hover/focus labels, lift, shadow, clipped hit regions, original return transforms, keyboard activation and destinations, mobile menu, desktop direct touch and reduced motion. The [final stack confirmation](visual-stabilization/phase-3b/phase3a-final-regression/interaction-results.json) repeats primary desktop/mobile, direct touch and reduced motion after the lid occlusion correction; the final desktop runs also passed at 1366×768 and 1920×1080. [Existing interaction regression](visual-stabilization/phase-3b/existing-interaction-results.json): eight viewports, all category flows, profile tabs, credentials, live entries, case study, navigation, contact, open/close, resize and reduced motion.

Reproduce on the existing port 4173 using `PLAYWRIGHT_MODULE=/tmp/portfolio-visual-tools/node_modules/playwright/index.mjs node scripts/qa-phase3b.mjs`; `python3` with Pillow/NumPy supports the extraction and screenshot silhouette comparison. QA tooling adds no application dependency. `npm run check` now also validates the new module, stylesheet and ten peripheral assets. No complete Phase 2 screenshot audit, commit, push or deployment was performed; the pre-existing preview server is retained.

Phase 3B final status: all checks above passed on port 4173. The peripheral suite was split into one process per desktop viewport to stay within the execution runner’s time limit; the combined report includes all three desktop sizes and four touch/reduced-motion contexts. Requested desktop active captures were also visually inspected. Touch coverage is browser emulation, not physical-device testing.

## Phase 3C — professional content interface (24 November 2026)

Presentation-only refinement, awaiting visual approval. Reuses the existing server on port 4173. No commit, push, deployment, framework, component library, runtime dependency, generated artwork, scene geometry change, or project/qualification data edit.

| ID | Correction | Implementation | Evidence / status |
| --- | --- | --- | --- |
| VIS-021 | Certification badge and logo gallery | Nine completed qualifications become a 3/2/1-column gallery according to available panel width. Four exact official credential graphics are hosted locally; five use ordinary issuer text where a suitable badge/logo and usage basis could not be established. Original titles, issuers, dates and four separate study targets retained. Numbering and completion checkmarks removed. No individual verification links existed in the source data; no catalog links are substituted for personal verification. | Four decoded images; exact title/date/study-target comparisons; three desktop sizes, 900px two-column check, 390px one-column check. [Asset inventory](../assets/certifications/SOURCES.md). Implemented; visual approval pending. |
| VIS-022 | Professional typography refinement | Local IBM Plex Sans regular/semibold for content UI, headings and navigation; consistent heading sizes and readable 16px body text. Plex Mono reserved for code/preformatted text. Natural case, no decorative section indexes or orange name punctuation; quieter profile header/footer. Inter locally retained for approved dynamic scene labels. | Browser computed-font check and screenshots. Both font licences included. Embedded artwork typography untouched. Implemented; visual approval pending. |
| VIS-023 | Restrained site-wide colour system | Central `--ui-*` tokens in `phase3c.css`. Flat surfaces, understated separators, orange primary actions/active tab/focus only. Reduced modal radius, no content glass blur, panel gradients or button glow. Camera housing, project art, previews and canonical scene textures retained. | Focused screenshots; no horizontal overflow. Palette below. Implemented; visual approval pending. |
| VIS-024 | Removal of decorative directional icons | Removed 21 diagonal arrow literals, download arrow, two action arrows, two back arrows (case control now “Back to …”), close chevron, Projects SVG chevron and four camera D-pad triangles. Removed the obsolete arrow span from project cards. All original hrefs, download filename and button handlers preserved. | Rendered-text audit across seven content destinations; dropdown expanded-state and Escape checks in existing suite. Technical architecture flow arrows and arrows/chevrons baked into approved artwork intentionally retained under the preservation exception. Implemented; visual approval pending. |
| VIS-025 | Consistent content interface styling | Shared typography, actions, neutral surfaces and lighter separators across all profile tabs, projects, cases, live website listings, contact, menus and mobile controls. Profile identity column reduced to 270px; portrait presentation is upright with unchanged source image. Sidebar fits requested desktop viewports without independent scrolling. Main panel scrolls; smaller/shorter layouts retain necessary scrolling and horizontally scrollable tab controls. | Existing eight-viewport interactions plus focused four-viewport test. All five profile tabs, nine credentials, four live sites and all category destinations work. Implemented; visual approval pending. |

### Final interface colour tokens

```css
--ui-canvas: #15171A;
--ui-surface: #1D2025;
--ui-elevated: #292D33;
--ui-border: #383D45;
--ui-text: #F1F1EF;
--ui-secondary: #A3A8B0;
--ui-accent: #E87948;
```

Primary/secondary text have approximately 14.4:1 / 6.8:1 contrast on the primary surface. Accent primary buttons use dark canvas text (approximately 6.2:1). Focus outlines remain visible; links retain semantic anchors and original destinations. Brand colours are not mapped to UI tokens.

### Review captures

- [Profile before, 1600 × 747](visual-stabilization/phase-3c/profile-before.png).
- [Profile after, 1600 × 747](visual-stabilization/phase-3c/1600x747-profile-after.png).
- [Certification gallery, 1920 × 1080](visual-stabilization/phase-3c/1920x1080-certifications.png), [remaining entries / study targets](visual-stabilization/phase-3c/1920x1080-certifications-end.png).
- [Mobile certification gallery, 390 × 844](visual-stabilization/phase-3c/390x844-certification-gallery.png), [remaining entries / study targets](visual-stabilization/phase-3c/390x844-certifications-end.png).
- Matching profile/gallery captures for 1366 × 768, 1600 × 747 and 1920 × 1080 are in the same directory.

### Modified / added source files

- `index.html`: local presentation stylesheet; decorative arrow/SVG markup removal; natural-case mobile labels; remote font stylesheet removed.
- `app.js`: profile gallery renderer, simplified presentation labels and directional decoration removal. Controllers, scene setup, project and credential source data unchanged.
- `phase3c.css` (new): scoped interface layer, local font faces, colour tokens and responsive gallery/sidebar rules. Existing scene/object CSS files untouched.
- `scripts/verify.mjs`: validates the new stylesheet, fonts, licences and badge assets.
- `scripts/qa-phase3c.mjs` (new): focused presentation, credential, download, keyboard, hover, overflow and asset verification.
- `scripts/qa-phase3b.mjs`: wait for the browser media-query change event before testing newly enabled movement; removes a test timing race without changing production interactions.
- `assets/certifications/`: four unchanged publisher graphics and `SOURCES.md` inventory.
- `assets/fonts/`: Plex Sans Regular/SemiBold, Plex Mono Regular, Inter Variable (approved dynamic labels only), two OFL licence files.
- `docs/visual-stabilization.md` and `docs/visual-stabilization/phase-3c/`: review screenshots, focused/existing interaction reports, source-data hashes. Existing Phase 3B screenshots were also refreshed by its unmodified regression script.

### Focused regression

- `npm run check`: passed, 43 asset references; 16 cases, four public websites, nine completed credentials, four study targets.
- `qa-visual-interactions.mjs`: passed at all eight existing viewport sizes, including all four requested sizes; six destinations, tabs, case details, dropdown/contact, Escape, bounds, open/close, resize and reduced-motion box behaviour. [Report](visual-stabilization/phase-3c/interaction-results.json).
- `qa-phase3c.mjs`: passed at 1600 × 747, 1366 × 768, 1920 × 1080 and touch-emulated 390 × 844, plus 900px gallery check. CV download, preserved social hrefs and qualification strings, keyboard Enter activation of all five tabs, all four image decodes, no failed local requests/JS errors, no horizontal overflow, desktop identity content fits without sidebar scroll. [Report](visual-stabilization/phase-3c/focused-results.json).
- `qa-phase3b.mjs`: accessory movement, restoration, idle frame stopping and unchanged opaque accessory silhouettes passed at all three desktop sizes. The combined and first isolated runs exposed a media-event timing race: a late change handler reset the fresh pointer position. The test now waits for that event before pointer movement. The isolated 1600px run then passed, including reduced-motion re-enablement and all four touch/reduced-motion contexts. [Isolated report](visual-stabilization/phase-3c/peripheral-results.json). No production scene or interaction code was changed to accommodate a test.
- No complete Phase 2 visual audit repeated. Browser touch/keyboard emulation is recorded, not physical-device acceptance. Public site uptime and private credential ownership were not revalidated.

Final mobile UI touch check also passed all six category buttons and Close after the typography/menu refinements. Closed/open mobile navigation captures are included in `phase-3c/`. Final `npm run check` and source hash validation passed. All Phase 3C work is stopped for visual approval.

## Phase 5A — removable lid motion and rendering lifecycle (24 November 2026)

Local implementation on port 4173, awaiting the owner's visual approval before a separate version 1.0.1 release. No commit, push, deployment or Pages setting change. No runtime dependencies or artwork changes. See the [Phase 5A implementation report and evidence](visual-stabilization/phase-5a/README.md).

| ID | Confirmed cause | Correction |
| --- | --- | --- |
| VIS-026 | `closeBox()` removed `.is-open` immediately. Inherited `.box:not(.is-open) .objects` hid the group, `concept.css` removed object opacity, and Phase 3A's transform-only transition made that opacity change immediate. | Opening/closing explicitly retain group visibility and full object opacity. Extracted textures are decoded before the opening control becomes available. Only the fully closed, opaque lid permits hiding artwork. |
| VIS-027 | Fly-away transform deliberately used −1140px, −21° Z rotation, 0.80 scale and premature opacity loss with an overshooting ease. | Separate Web Animations API opening (2000ms) and closing (2100ms) keyframes: slow separation, modest tilt, controlled upward removal, deliberate alignment and settling. No scale, bounce, or opacity fade. |
| VIS-028 | Fixed 1140ms waits controlled completion independently of CSS; the objects' z-index:8 stacking context painted above lid z-index:6; descendant hit regions explicitly restored pointer events. | One lifecycle setter, animation completion promise, cancellation handling and a duration-derived watchdog. A minimal wrapper at z-index:9 carries lid/shadow above the entire objects context. Native disabled controls, inert groups, descendant hit gating and guarded handlers separate rendering from interaction. |

The four rendering states are `closed → opening → open → closing → closed`. `opened`, `animating`, the existing state classes and `body.is-open` are assigned together; body retains its prior opening/closing semantics for the peripheral and portrait code. Object activation is restored only after the wrapper departs and is hidden. Closing preserves all textures until the lid is exactly at rest. Hover lift resets over the existing 280ms; raised surfaces retain their existing settling transition; transient labels clear immediately. Focus moves out of disabled groups and returns to an appropriate visible opening/closing control. Navigation and modal handlers/destinations remain intact.

A wrapper is necessary because the artwork crop's clip-path clips an external shadow. It keeps the original skin, geometry, photo and crop untouched while applying a silhouette-following drop-shadow outside that crop. Its local stacking level does not change navigation, modal or peripheral stacking. Perspective is 2400px, maximum X tilt 8°, maximum in-plane rotation −3°. Shadow displacement/softness increases during lift, fades outside the scene, and tightens during return. Desktop travel is −1100 logical pixels; portrait uses −650 and the existing illustration clip, retaining the original contain-fit scaling. No desk pixels move with the lid.

Durations live in CSS custom properties and are read by JavaScript. `Animation.finished` is the normal completion mechanism; the bounded watchdog is the same duration plus 20% (minimum 250ms). Completion and cancellation clean up the timer and preference listener; a run token prevents stale completion changes, and `finally` releases the interaction lock. Reduced motion skips animation entirely; a preference change during motion finishes the current operation and settles its requested final state.

Evidence and verification are recorded in the linked report. Git metadata is unavailable in this supplied workspace, so uncommitted-change status cannot be reconstructed. Before editing, all nine relevant local source files were verified identical to the deployed versions and the three modified runtime files were snapshotted. All 97 asset hashes remain identical, and a final read-only comparison confirms those nine live source files remain unchanged. Development evidence and QA scripts stay out of the production release file inventory.

Phase 5A release update: after the local report, the owner requested a push to GitHub. The three reviewed runtime files were published on `main` as `a50d700d83429d4c7a50d4f3510a7f2a9bc85fb5` (v1.0.1). Development evidence and QA tooling were excluded; Pages settings were unchanged.
