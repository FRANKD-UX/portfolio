# Production publication preparation

Owner authorization: 8 December 2026 — push the evolved portfolio to main and GitHub Pages.

This release is prepared from validated local feature checkpoint `49245d5`. It preserves the original desk artwork and publishes the maintained app, source assets, current tests/tooling, curated metadata and current engineering evidence. The deployment configuration remains legacy GitHub Pages from main at the repository root.

The full development preservation history remains in the owner's local `.evolution-git` on `feature/portfolio-evolution`. Historical visual-stabilization archives and duplicate source snapshots (over 500 MB) are retained there and are not introduced into the public repository by this release. No private research clone, private repository metadata or confidential enterprise source is published.

The engineering handover documents the pre-publication checkpoint; its statements that no deployment had occurred describe that earlier phase. Actual remote commit, CI and live-deployment verification are recorded in the publication handover after GitHub completes them.

## Actions activation boundary

GitHub rejected active workflow publication because the connected OAuth app lacks the `workflow` scope. The two reviewed workflows are preserved as inactive templates in `docs/github-actions/`. Local validation, including 48 browser tests and four synchronization tests, passed. No remote Actions validation pass is claimed.

GitHub Pages continues using its existing legacy main/root publishing configuration. To activate CI and scheduled metadata review later, an owner credential with workflow permission must copy the templates into `.github/workflows/`. No permission grant or publishing-configuration change was made automatically.
