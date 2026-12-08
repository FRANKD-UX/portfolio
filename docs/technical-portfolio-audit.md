# Phase 4 technical portfolio audit

Audit date: 2026-11-24. Scope: content, evidence, architecture illustrations and focused case-study regression. No commit, push, cloud provisioning or deployment. Existing desk artwork, geometry, responsive scaling, object animations, peripheral controller, profile photos, certification art, typography, colour variables and navigation destinations were preserved.

## Positioning and attribution

Frank is presented as a **Software Developer & DevOps Engineer** across application engineering, integration, persistence, identity, delivery and operations. Employment dates, qualifications, nine completed certifications and four study targets are unchanged. The existing experience timeline ends Vukela Connect in November 2026 while the supplied CV says Present; no unrequested factual change was made. This is a reconciliation item, not evidence of a different employment history.

Employer systems are team-developed. “My engineering contribution” identifies Frank's responsibilities; platform architecture supplies context rather than assigning sole authorship. The user explicitly confirmed that Boomerang/IntegrationGateway and Workspace source remains in company GitLab, and asked to describe his implementation experience without the repositories. The implementation account is therefore an authorized first-person source. It is not independent source-code or production verification.

The portfolio does not label every company connector “production.” Implementation, test execution, deployment and product acceptance are separate dimensions. It does not infer a completed product from a planned feature, a deployed system from a source file, or a released service from a green CI record.

## Evidence inventory

| ID | Source inspected | What it establishes | Limits |
| --- | --- | --- | --- |
| E1 | Bundled assets/docs/Frank-Ndlovu-CV.pdf, text extracted with pdftotext | Employment/qualification facts, .NET/Angular, database engineering, enterprise integrations, GitLab pipelines/runners/bundles/staging, Azure/identity, IIS/Linux, Zabbix/SNMP/iDRAC | Self-reported CV, no project-by-project production matrix |
| E2 | Original portfolio-data.js, github-pages-data.js, README.md, earlier local case-study renderer | Original 16 IDs, category destinations, public links, prior source-review records and concept labels | Existing prose is secondary evidence; does not verify every implementation detail |
| E3 | User's Phase 4 account and follow-up on employer-held GitLab source | Authorized sanitized Boomerang/Zoho/Workspace/Gateway implementation narratives and contribution areas | No employer source or runtime inspected; precise lifecycle suite counts and current deployment unverified |
| E4 | /home/frankd/RiderProjects/FrankAcademy: AGENTS.md, docs/project/tracking.md, audit.md, governance-resolution.md, post-merge-verification.md, changelog.md, docs/architecture.md; Sprint 2.3 YAML/E2E paths | Original ASP.NET Core 8 architecture, persistence/auth boundaries, historical CI and merge evidence, release/acceptance caveats | Older checkout and dated snapshots; latest status must not be inferred from an early report |
| E5 | /home/frankd/RiderProjects/FrankAcademy-local: AGENTS.md, tracking.md, audit.md, course-versioning.md, sprint-7.md, instructor-authoring.md, sprint-8.md, sprint-10.md, sprint-12.md, release-readiness.md, release-acceptance.md | Course revision design and historical acceptance, roster/admin slices, later .NET migration, ongoing public-launch NO-GO | Documentation sometimes retains pre-merge “In review” text; reconciled with local history. No fresh remote/CI or LMS test execution in this task |
| E6 | FrankAcademy-local application source: CreateCourseRevisionCommand.cs, GetInstructorRosterQuery.cs, AddCourseRevisions migration paths, API csproj; local merge history | Clone-with-independent-content-IDs, retain learner evidence, existing family draft reuse, server ownership/pagination, revision schema artifact, current net10.0 | Inspected source and local history; production behaviour not exercised |
| E7 | FrankAcademy-local recorded main at 836ed24; merge commits aeba1e8 (#40), ccbaef0 (#41), 1d9c8ec (#42), af26ae8 (#44), 809067c (#45), 836ed24 (#46) | Course revisions, rosters, instructor administration, .NET 10 and readiness work are merged in inspected local history | No remote freshness claim; merge does not imply release approval |
| E8 | /home/frankd/azure-labs/arm-template/azuredeploy.json | ARM template declares StorageV2 / Standard_LRS | No resource provisioning/deployment evidence; wider topology is proposed |
| E9 | Local maximo-security-website AGENTS.md and app.js | Static multipage structure; native dialogs; validated enquiry-option prefill; text review and Blob download rather than submission API | No business enquiry delivery or live backend |
| E10 | Local fatu-ed package.json and Next configuration | Next.js/TypeScript static export, Pages base path, image export configuration | No current remote functional acceptance |
| E11 | Prior source-reviewed public project records for Ubuntu Quest and Nomanova | Consultancy route/static-export scope; Nomanova template-origin customization; existing public destinations | Prior inspection, not a new full source audit. No contact success/conversion claims |
| E12 | Phase 4 local checks, browser results and URL probe artifacts in docs/technical-portfolio/ | Current portfolio routing/rendering/asset/interaction regression; external HTTP response where obtainable | Portfolio tests do not validate employer apps or rerun FrankAcademy acceptance |

No private source excerpts, identifiers, environment URLs, operational payloads, employee/customer records or employer screenshots were copied into the portfolio. Repository source was inspected read-only.

## Reconciliation of 16 original studies

All original IDs remain, preserving category and public-site case destinations. Four dedicated entries were added: Boomerang, Zoho Desk, HR Portal and SmartOLT. The latter two are explicit evidence gaps and do not count as delivered capabilities.

| Project / ID | Engineering scope | Classification and evidence |
| --- | --- | --- |
| Boomerang / boomerang | Angular → existing IntegrationGateway.Api → EF Core/SQL Server; separate Zoho/internal state; server-validated handoffs/checklists; recall/correction/resubmission; Support validation; SLA/audit/attachments; reconciliation | Implemented, owner-described E3; tests/current deployment unverified |
| Zoho Desk / zoho-desk | Multi-department administration; ownership/status diagnosis; native webhooks; duplicate protection; OAuth Self Client/scopes/refresh/connectivity/rotation; private extension manifest/package/publication/installation/IIS | Implementation account E3 with CV integration context E1; embedded authentication unresolved/unverified |
| IntegrationGateway / gateway | ASP.NET Core 8 REST/application-service/client boundary, DI, DTO normalization, identity/OAuth, persistence, config/diagnostics, GitLab/IIS | Implemented contribution E1/E3; per-connector production/PoC coverage unverified. Not commercial API management or a proven microservices gateway |
| Workspace / workspace | Angular/.NET/Entra, department/group/resource boundaries, PMO/work/approval/ownership contracts, reference data, migration/staging contribution | Implemented contribution E1/E3; team platform; exact tests/current production unverified |
| FrankAcademy / frankacademy | Next.js typed HTTP, ASP.NET/EF persistence, JWT, learning state, immutable revisions, revision rosters, assessment/authoring/admin, contract/relational/browser gates | Implemented/merged E4–E7; historical tested evidence, private WIP product; launch blocked. Original .NET 8, later net10.0 |
| Delivery Pipelines / pipelines | GitLab YAML, Linux Docker + Windows runners, build/test/publish, migration bundles, PowerShell/IIS staging; FrankAcademy Azure gates | Implemented staging automation E1/E3; Azure source/historical checks E4–E7; production manual, no fully automated production claim |
| Azure / azure | Azure resource/identity responsibilities; small ARM storage lab; environment topology design | CV-backed responsibility + source artifact E1/E8; deploy unverified; broader architecture proposed |
| Support TaskBoard / taskboard | SharePoint/SPFx department queues, triage/ownership/SLA design | Concept, original record E2; CV supports broader M365/SPFx E1; project completion unverified |
| Enterprise Identity / identity | Entra/MSAL/OAuth/OIDC, backend roles/groups and department/business ownership distinctions | Implemented account/CV E1/E3; no tenant policy or security certification claim |
| Telephony + CRM / telephony | 3CX/Yealink/Zoho contact/phonebook API/XML mapping and diagnostics | Implementation account/prior record E2/E3; connector deployment and synchronization direction unverified |
| Monitoring / monitoring | Zabbix/SNMP/iDRAC, Linux/IIS diagnostic boundaries, Grafana/Prometheus exposure | Implemented monitoring responsibility E1; no uptime/MTTR result; exact current coverage unverified |
| Maximo / maximo-security | Static HTML/CSS/JS pages, shared UI, native dialog and local enquiry export | Implemented static site E9; public destination retained; no contact submission backend |
| FATU.E.D / fatu | Next/TypeScript/SCSS route reuse, Pages static export/subpath | Implemented website/source artifact E2/E10; no runtime API or academy LMS implied |
| Ubuntu Quest / ubuntu-quest | Next/React/typed content, static export and prior Actions record | Implemented public frontend E2/E11; renamed Northbound, not duplicate project; enquiry delivery unverified |
| Nomanova / nomanova | Bootstrap/static website customization, training/brochure/contact content | Implemented customization E2/E11; template origin disclosed; no LMS backend |
| SA Compliance Hub / compliance | Business-profile/rules/guidance direction and provider-access constraints | Concept/proposed architecture E2/E3; no official API access, submission service or certified compliance |
| Code Quest / game | Godot/C# challenge-feedback-progression concept | Concept E2/E3; no playable release, code-execution or assessment trust claim |
| Education direction / lmsfuture | Proposed configurable programmes, traceability and reporting | Roadmap E2/E3; distinct from implemented FrankAcademy; no accreditation |
| HR Portal / hr-portal | Named experience area; contribution scope absent | Not established, E3 name only; requirements-only diagram |
| SmartOLT / smartolt | Possible connector boundary | Proposed/unverified E3; omitted from implemented connector inventory |

No project has been newly labelled “deployed” by this audit based on implementation alone. The public destination inventory retains its prior verification flags; a one-time HTTP response is availability evidence only. No unsubstantiated connector has been labelled “proof of concept”: the source does not establish which company connectors were PoCs.

## Engineering claims and safe boundaries

The machine-readable [claims inventory](technical-portfolio/claims-inventory.json) records every study summary, section narrative, evidence provenance, status and assets.

Boomerang separates customer ticket state from internal workflow state. Accounts/Operations acceptance/completion is not Zoho closure; backend validation and Return-to-Support are necessary context. Persistent external identifiers support incident linkage, duplicate detection and synchronization. The account covers SLA/audit/attachments/dashboard consistency, without invented SQL table names or transaction guarantees.

Reconciliation is explained as a current-queue comparison complementing webhooks. Bounded scans, normalization, missing/inconsistent linkage, guarded repair, dry-run defaults, administrative authorization, repeat-safe handling/audit, incomplete-scan protection, staging read-only policy and isolated test-ticket writes come from E3. They are not presented as inspected code or a test run by this audit. Rate-limit handling, exactly-once delivery and a distributed transaction guarantee are omitted. Bounded retrieval cannot prove global completeness; absent observations must not justify destructive closure/deletion.

FrankAcademy details are stronger because code and history exist: content clones receive independent IDs, old enrolments/progress/attempts remain on original revisions, current-publication resolution differs from learner historical resolution, publication/draft indexes back constraints, and a conservative advisory lock has throughput trade-offs. Historical documentation records real PostgreSQL, HTTP and browser validation and API restart persistence. No historical count is relabelled as a fresh result. The .NET 10 upgrade is a source-backed correction to an otherwise outdated “current .NET 8” claim.

Production readiness remains separate: hosting/email/curriculum/privacy/operational governance and final approval remain open in the latest readiness document. CI success and local merges do not resolve those gates.

## Competency mapping

| Competency | Demonstrated contexts | Evidence limits |
| --- | --- | --- |
| Application engineering | Boomerang, Workspace, FrankAcademy, public Next/static sites | Enterprise contribution vs entire platform distinguished |
| Enterprise integration | Zoho/IntegrationGateway, Acumatica, Graph/M365/SharePoint, telephony | CV/account; per-connector deployed/PoC state not established; SmartOLT excluded |
| Cloud and infrastructure | Azure responsibilities, ARM lab, IIS/Linux/Nginx/TLS/DNS | ARM source is not deployment; broader Azure estate proposed |
| DevOps and platform engineering | GitLab staging/runners/PowerShell/bundles, FrankAcademy Azure gates | Manual production controls; no unattended production claim |
| Databases and persistence | SQL Server/EF enterprise account; PostgreSQL migrations/revisions in FrankAcademy | No invented enterprise schema; relational vs InMemory evidence distinguished |
| Identity and security | Workspace Entra/groups/departments; Zoho OAuth; FrankAcademy JWT/ownership | User and service credentials are separate; no security audit/certification implied |
| Enterprise administration | Zoho departments/extensions, M365/SPFx, GitLab/Vault/SonarQube CV work | Embedded auth unverified; TaskBoard remains concept |
| Monitoring and operational reliability | Zabbix/SNMP/iDRAC, Linux/IIS diagnostics, Boomerang consistency account | Grafana/Prometheus exposure labelled; no invented SLO or MTTR |

## Unverified claims omitted or bounded

- Historical reconciliation “12 files / 929 inserted lines” and “785 tests passed”: no employer record available; neither published as a portfolio metric.
- Rate-limit/retry/backoff implementation, exact reconciliation guard code and employer lifecycle suite pass results.
- Per-connector production status, bidirectional/exactly-once synchronization, commercial API management, microservice topology and any complete SmartOLT implementation.
- Fully resolved Zoho iframe authentication, current extension installation health, and specific token/scopes/secret values.
- Sole authorship of enterprise platforms; seniority, staffing, team-level outcomes or responsibility beyond the user/CV account.
- HR feature inventory, technology stack, employee self-service, leave/payroll/recruitment integrations and shipped contribution.
- Fully deployed isolated Azure dev/test/UAT/production estate, production Terraform automation, cloud availability or capacity.
- Unattended production deployment; staged automation is kept distinct from manual production approval.
- Business savings, licensing seat counts, throughput, latency gains, uptime, incident reductions, conversion/customer counts and financial outcomes.
- Live contact submission for Maximo, configured message delivery for Ubuntu Quest, LMS/backend capabilities for Nomanova, and agency integrations for SA Compliance Hub.
- FrankAcademy public launch, enforced branch governance, production email/curriculum/operations acceptance, QCTO accreditation and compliance certification.
- New test results for employer products or FrankAcademy; only the portfolio regression is executed here.

## Illustration and UI implementation

Twenty project-specific card SVGs and 24 full diagrams live in assets/technical/. The deterministic generator scripts/generate-technical-diagrams.mjs builds original code-native assets with title/description text and logical directional edges. No new runtime framework, remote asset library, stock image, icon licensing dependency or fake application screenshot was added.

Required subjects include Boomerang integration, Zoho lifecycle, departmental workflow, Gateway boundaries, guarded reconciliation, Workspace authorization, delivery stages, proposed Azure topology, FrankAcademy architecture/revisions, SharePoint request flow and Zabbix investigation. Each full diagram labels implementation-account, source-backed or concept/proposed context. Diagram edges represent logical control/data relationships; they do not assert separate services, SIP call signalling or unverified production synchronization.

Full diagrams have a readable minimum width inside keyboard-focusable horizontal viewports and a standalone SVG link. Mobile captions explain scrolling/opening. Long technical sections use native details/summary disclosure; core context, contribution, architecture and evidence remain directly visible. Existing modal dispatch, category routes and close/keyboard behaviour are retained.

The website viewer now uses these architecture assets instead of earlier simulated-interface concept art. Old previews remain as unused historical files. No confidential application screenshots are displayed.

## Verification and deliverables

Final result: **PASS**. npm run check passes; desktop/mobile regression renders all 20 studies at both sizes (40 study reviews), with zero page errors or failed local requests and no case/document overflow. Standalone bounds checks pass all 44 SVGs. All four public website URLs returned HTTP 200 on the recorded availability probe.

Representative captures: [Boomerang architecture](technical-portfolio/1600-boomerang-architecture.png), [Boomerang mobile diagram](technical-portfolio/390-boomerang-architecture.png), [FrankAcademy mobile](technical-portfolio/390-frankacademy-summary.png), [Workspace architecture](technical-portfolio/1600-workspace-architecture.png), [Delivery Pipelines](technical-portfolio/1600-pipelines-architecture.png).

- npm run check: existing preservation/data/asset checks plus focused technical-content checks.
- npm run test:case-studies with the already installed external Playwright module: 20 studies on 1600×900 and 390×844; disclosures; diagram image decoding; no content/document overflow; 16px body text; four original public routes; all six object destinations; five profile tabs/nine credentials; desktop peripheral proximity/reset; box open/close.
- All 44 SVGs parsed with Python's XML parser. The focused standalone diagram check also verifies that text remains within each SVG viewport (diagram-bounds-results.json). No script, foreignObject, external resource link or embedded data payload in generated SVGs.
- Browser results: [regression-results.json](technical-portfolio/regression-results.json). Representative portfolio screenshots are in the same folder. These show the portfolio, not employer application interfaces.
- External URL results: [public-url-results.json](technical-portfolio/public-url-results.json). Link routing and HTTP availability are separate from external website functional acceptance.
- No broad visual stabilization rerun or enterprise/LMS suite rerun. The initial QA run stopped at the animated close button’s stability wait; it was corrected to use the existing hit-point click method. Screenshot review corrected crowded edge labels, and SVG bounds checking caught and corrected a long card label. Final results supersede those exploratory failures.

Modified source files: portfolio-data.js, app.js, index.html, package.json, scripts/verify.mjs, README.md.
New source files: technical-case-studies.js, technical-content.css, scripts/generate-technical-diagrams.mjs, scripts/check-technical-content.mjs, scripts/qa-technical-case-studies.mjs, scripts/qa-technical-diagrams.mjs.
New assets: 44 SVGs under assets/technical/.
New documentation/evidence: this audit and docs/technical-portfolio/ (claims inventory, URL results, regression results, representative screenshots and modified-file manifest).
