# Acceptance criteria

- Original artwork files and coordinate manifests unchanged; original desk geometry matches baseline at 320×568, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080.
- Closed/open box, six original object destinations, camera, dropdown, profile and Contact remain operable.
- Manifest 404, corrupt manifests and image failures leave every category/project reachable; no unhandled startup rejection.
- Dialog contains Tab/Shift+Tab and programmatic focus; background inert, dynamic title, Escape and original-control restoration. Detail-to-list focus returns to its card.
- Reduced motion removes optional movement; user preference persists safely; rapid open/close cannot leave a stuck state. Navigation works during artwork loading and lid motion.
- Selectable professional H1 and direct work links; all profile sections discoverable at 320px without tab-strip scrolling.
- Five mandatory studies include lifecycle, context/problem/contribution/result, decisions, stack, diagram, validation, security, limits and future work. Source and runtime evidence stay distinct.
- Public inventory pagination completed; private/sensitive records excluded; archive entries require publication allowlist. Unverified concepts retain their records outside selected work.
- Gallery screenshots come from reachable websites and identify capture date/viewport; unavailable sites use labelled illustrations. Source revision differs from deployed revision where applicable.
- Demonstrations use synthetic local data, clear simulation labels, keyboard controls and no credentials/API calls.
- Direct project/category URLs refresh, restore overlays and support Back/Forward under `/portfolio/`; invalid IDs recover visibly. Generated summaries work without JavaScript.
- Synchronization never automatically publishes new repositories, preserves curated content and last-valid inventory on API/rate-limit failure, uses least privilege and no public tokens.
- Local asset/link validation, build, formatting/lint, Playwright, axe and controlled visual checks pass. Manual keyboard checks supplement automated results; no compliance certification claim.
- Existing Pages branch mechanism unchanged; validation workflow has no deployment permission. Feature branch commits available; no remote writes or deployment performed.

## Final verification record — 2026-12-08

All locally executable gates passed: 48 Playwright tests, four synchronization tests, data/assets, lint, formatting, generated output and production-path smoke. All six required viewport snapshots were captured and reviewed; original assets remain checksum-identical. Forty-two reading-state axe observations have no reported violations, with additional homepage and keyboard checks in the suite. Native application-module failure still permits the plain static index.

Live metadata synchronization succeeded for 28 approved repositories; candidates remained unpublished. Private repositories and potentially sensitive public candidates stay excluded. No production release, remote CI execution, external-application acceptance or accessibility certification is inferred. Remaining owner/release decisions and browser/performance limits are recorded in engineering-report.md.
