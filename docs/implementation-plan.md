# Portfolio implementation plan

Execute sequentially; each phase has its own reviewable commit. Preserve all existing artwork and original records.

1. **Discovery** — snapshot, tree and source review, six-viewport baseline, paginated repository inventory, evidence register and criteria.
2. **Reliability** — independent artwork loading; inert background, focus containment and restoration; menu keys; motion preference; tests for failure paths before additional features.
3. **Introduction** — verified positioning, direct selected work, persistent object cues, mobile profile navigation.
4. **Curation** — public allowlist, five mandatory studies, unified evidence/status sections, searchable archive, real deployed screenshots with revision boundaries.
5. **Engineering lab** — polished synthetic agent and pipeline simulations, optional conceptual incident walkthrough.
6. **URLs and SEO** — generated static summaries, progressive overlay routing, history, canonical metadata and sitemap without server rewrites.
7. **Owner synchronization** — public-only discovery, manual publication allowlist, stable IDs, atomic last-valid metadata, no browser tokens, read-only Actions artifacts.
8. **Quality and handover** — Playwright, axe, visual geometry checks, production asset/link checks, formatting/linting and CI; measured before/after; report and portable feature history. Stop before production publication.

No prerequisite gate may be represented as passing until executed. Missing external runtime evidence becomes an explicit limitation, not an inferred success.

Reliability implementation: optional artwork now loads after navigation registration; assets are prepared/decoded before applying extracted layers. Core controls no longer depend on artwork readiness. Dialog background inertness, Tab/focus containment, view-aware focus memory, menu keys and system/manual reduced-motion support are separate modules. The first keyboard menu test caught bubbling through both handlers; corrected before proceeding. Fourteen targeted tests cover all six viewports and failure paths.

Introduction: selectable positioning added to the existing laptop footer and existing portrait introduction; direct selected-work access is available before unboxing. Existing six objects keep their destinations and gain persistent text cues. Mobile profile sections wrap. The original portrait and all artwork coordinates are retained. Manual motion choice is available in the discovery navigation. Baseline screenshots were visually reviewed before these additions.

Curation and demonstrations: 25 studies and six genuine website galleries are integrated; selected work uses an explicit list, and secondary projects are searchable. Three local synthetic demonstrations cover agent throttling/retry, CI test/security gates and planned incident restoration review. Four focused scenario tests pass. No model, cloud, CI deployment or incident API is invoked.

Routing: generated project documents retain readable summaries without JavaScript and progressively restore the original overlay. History uses real project files under `/portfolio/projects/<id>/` and query-based categories. The existing branch publishing mechanism remains unchanged; build output is an additional review artifact, not a deployment.

Owner sync: public metadata only, approved stable identifiers, revision references, dated deployment observations and atomic last-valid writes. Scheduled/manual Actions produces a review artifact; it has no write/deploy scope and does not auto-commit. Failure and token-host-boundary tests pass. Live local sync encountered network failures using both native fetch and the optional GitHub CLI path; the existing curated metadata remained intact. This is a real failure-recovery observation, not a successful live synchronization claim.

Maintainability/performance: scene/animation, dialog, motion, menu, profile, case reading, gallery, routing and demonstrations now have separate modules. Existing coordinate stylesheets remain untouched; new accessibility/reading changes are in evolution.css. Full-size scene delivery copies, WOFF2 and credential derivatives retain original sources.

Final reliability review added a JavaScript-independent project index and recovery link so a missing application module still leaves every study reachable. Homepage object accessible names now match their persistent labels exactly. The first fitted scene is revealed independently of artwork loading, preventing the portrait coordinate-switch layout shift; module preloads reduce graph-discovery delay.

The optional CLI synchronization run subsequently succeeded for all 28 approved records. It retrieved 48 unapproved discovery candidates for owner review without publishing them. Earlier failures retained the previous inventory as designed. Default-branch revision lookup now uses the repository's current default HEAD rather than a potentially stale branch name from discovery metadata.

Handover checkpoint: all 48 Playwright tests and four synchronization tests pass. Actual dist smoke passes on desktop/mobile under /portfolio/. The final six-viewport reading audit has zero reported axe findings, page errors or failed healthy local requests. Original assets remain unchanged. The implementation, report and evidence are committed locally. No merge, push or production deployment occurred. See engineering-report.md for measured mixed latency results, substantially smaller resource transfer, owner decisions and existing Pages release instructions.
