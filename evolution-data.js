/** Curated narratives: source inspection and repository accounts are distinct. */
const part = (title, ...paragraphs) => ({ title, paragraphs });
const github = "https://github.com/FRANKD-UX/";
function study(
  id,
  name,
  category,
  lifecycle,
  description,
  stack,
  problem,
  contribution,
  result,
  sections,
  repo = id,
) {
  return {
    id,
    name,
    category,
    lifecycle,
    description,
    stack,
    challenge: problem,
    solution: contribution,
    contribution,
    result,
    role: "Independent engineering / repository contribution",
    year: "2026",
    eyebrow: lifecycle,
    status: lifecycle + " · source and runtime evidence distinguished",
    summary: description,
    evidence:
      "Public source and documentation inspected 8 December 2026. Repository-reported cloud and test outcomes have not been independently reproduced by this portfolio audit.",
    source: github + repo,
    sections,
    diagram: `assets/technical/${id}.svg`,
    thumbnail: `assets/technical/${id}-card.svg`,
    diagramCaption:
      "Logical architecture. Solid components are implemented or documented experiment boundaries; dashed components are planned. Read the evidence limitations below.",
  };
}
export const EVOLUTION_PROJECTS = [
  study(
    "azure-foundry-lab",
    "Azure Foundry Lab",
    "camera",
    "Proof of concept",
    "Local specialist agents on Ubuntu, with managed inference in Azure and explicit rate-limit, security and cost boundaries.",
    [
      "Azure CLI",
      "Microsoft Foundry",
      "OpenCode",
      "Ubuntu",
      "OpenAI-compatible API",
    ],
    "Establish a usable coding-agent workflow after portal provisioning failed, while separating model availability, quota and local orchestration.",
    "Documented resource recovery through Azure CLI, model deployment and OpenCode provider setup, then exercised architecture, security and QA specialist roles against a separate target repository.",
    "The repository documents successful inference and specialist reports after throttled retries. This audit inspected those records; it did not recreate the cloud lab.",
    [
      part(
        "Context and problem",
        "The portal provisioning path failed; CLI discovery distinguished an absent deployment record from a custom-domain collision. Choosing a new unique resource name resolved the documented creation failure. Catalog entries and usable deployment quota were assessed separately.",
      ),
      part(
        "My contribution and decisions",
        "The work connects Ubuntu-based local OpenCode sessions to a managed Azure inference endpoint. Architecture, security and QA specialists are child sessions of the local client. They are not agents hosted by Foundry Agent Service. The provider-compatible API boundary keeps the engineering workflow replaceable across model providers.",
      ),
      part(
        "Implementation evidence",
        "The source contains setup/recovery runbooks, a sanitized OpenCode provider example, acceptance prompts and security/FinOps analysis. These are inspectable artifacts. Successful provisioning, playground responses and local model requests are documented experiment outcomes, not independently rerun runtime observations.",
      ),
      part(
        "Throttling and capacity",
        "Concurrent specialists received HTTP 429. The documented response preserved completed findings and retried failed scopes sequentially. Raising configured capacity from 250,000 to one million tokens per minute did not eliminate throttling. The configured limit is not demonstrated sustained throughput or a performance gain.",
      ),
      part(
        "Testing and validation",
        "Acceptance prompts cover repository discovery, branch-state reasoning and native specialist delegation. Test results reported by the agent belong to the separate target application; they do not test this documentation lab. Conflicting report details and lack of archived raw results limit confidence.",
      ),
      part(
        "Security and FinOps",
        "Local source/tool execution does not mean local inference: selected context may be transmitted to Azure. The lab uses authenticated public HTTPS and environment-variable credentials; no key or endpoint identifier is published here. Credits, quota and actual billed usage are distinct. Budget alerts are not hard spending caps.",
      ),
      part(
        "Results, limitations and future work",
        "This is an AI engineering proof of concept. Production isolation, identity hardening, repeatable rate/latency measurements and actual inference-cost reconciliation remain future validation. No autonomous feature implementation or production certification is claimed.",
      ),
    ],
    "Azure-Foundry-Agentic-Engineering-Lab",
  ),
  study(
    "ai-cloud-automation",
    "AI Cloud Automation",
    "camera",
    "Technical reference",
    "AI-assisted discovery and controlled infrastructure changes, with a concrete GitHub Pages asset-path troubleshooting case.",
    [
      "Cloudflare DNS",
      "GitHub Pages",
      "GitHub Actions",
      "Static export",
      "AI-assisted operations",
    ],
    "A deployed static website could return its HTML while images failed because the generated build retained a repository prefix on a root-hosted custom domain.",
    "Recorded read-only infrastructure discovery, hosting/routing analysis and explicit build environment correction, then documented reusable validation and rollback steps.",
    "The documented incident distinguishes working root assets from failing prefixed assets. The repository is a technical reference, with implementation accounts rather than a deployed automation platform.",
    [
      part(
        "Context and problem",
        "Cloudflare DNS, Worker hostname ownership and GitHub Pages publishing participate in the delivery path. A successful deployment job does not prove that all browser assets resolve. DNS configuration cannot rewrite incorrect paths already embedded in generated HTML.",
      ),
      part(
        "My contribution and engineering decisions",
        "The case study traces current routing through read-only discovery before proposing controlled changes. It separates an existing Worker deployment from its ownership of the production hostname and preserves unrelated DNS dependencies. Build variables are treated as infrastructure configuration.",
      ),
      part(
        "Concrete troubleshooting story",
        "The production-deployment account compares a valid root image path with a failing repository-prefixed path. The documented repair explicitly sets the build base and canonical site URL rather than changing DNS to compensate. HTML inspection, HTTP content types and browser Network checks validate different layers.",
      ),
      part(
        "Implementation evidence and validation",
        "The repository contains provider-independent reference architecture, provider/platform guidance, workflow documents and deployment case studies. Recorded HTTP outcomes are repository-documented evidence; this portfolio did not access the infrastructure account or repeat its changes. There is no general-purpose deployed agent service or automated cloud controller.",
      ),
      part(
        "Security considerations",
        "Discovery should be read-only. Mutation requires bounded scope, an approved desired state, least-privilege credentials and a rollback record. Tokens belong in a local secret manager or appropriately scoped CI secret, never public assets or prompts.",
      ),
      part(
        "Results, limitations and future improvements",
        "The reusable outcome is a troubleshooting method across provider APIs, CI configuration, generated assets and production routing. A provider name alone does not establish portability tests. Future work could add executable fixture checks and sanitized machine-readable change evidence.",
      ),
    ],
    "ai-cloud-infrastructure-automation",
  ),
  study(
    "light-house",
    "Light House",
    "projects",
    "In development",
    "An Atlassian Forge foundation for ISP incident orchestration, with a working status boundary and an explicitly planned incident engine.",
    [
      "TypeScript",
      "React Custom UI",
      "Atlassian Forge",
      "Forge Bridge",
      "Vitest",
    ],
    "Network alerts need accountable incident ownership, customer-impact context and restoration validation inside Jira Service Management.",
    "Implemented the React Custom UI foundation, typed status invocation/resolver, contract diagnostics and allowlisted logging; recorded ADRs for future tenancy, monitoring and incident processing.",
    "The source implements a read-only foundation. Repository acceptance records describe development installation/runtime checks; incident processing and external integrations are not operational.",
    [
      part(
        "Context and problem",
        "ISP teams need to correlate monitoring alerts with affected services and accountable departmental work. The proposed orchestration should complement Jira Service Management rather than create a separate customer support system.",
      ),
      part(
        "My contribution and implemented foundation",
        "React Custom UI invokes a Forge Bridge getStatus resolver. TypeScript separates domain contracts, application ports/use cases, infrastructure and trusted Forge wiring. The source includes bounded manual health diagnostics, metadata validation, internally generated correlation identifiers and structured log allowlisting.",
      ),
      part(
        "Planned architecture and tenant isolation",
        "Zabbix intake, inventory, incident persistence, SLA processing, JSM incident creation and identity-directory adapters remain planned. Installation membership and ISP tenant authorization require explicit backend validation and negative tests before tenant operations. Merely generating UUIDs does not provide isolation.",
      ),
      part(
        "Operational workflow and architecture decisions",
        "ADRs describe authenticated/deduplicated intake, asynchronous processing, native JSM notifications and restoration validation before guarded closure. Proposed Forge SQL/KVS persistence and SLA calculations are design decisions, not working services. Dashed components in the diagram distinguish these plans from the status path.",
      ),
      part(
        "Testing and acceptance evidence",
        "Unit suites cover shell failure/loading, foundation contracts and resolver behaviour with mocked Forge SDKs. The acceptance report records owner-observed development diagnostics matched with backend log correlation and a deferred installed theme comparison. These are repository-documented observations, not a fresh Forge installation by this audit.",
      ),
      part(
        "Security and operational limits",
        "The minimal manifest has no external integration scopes. The foundation emits allowlisted events rather than customer payloads. The documented dependency assessment retains production-blocking issues under isolated development acceptance. A development exception does not authorize production distribution.",
      ),
      part(
        "Results and future improvements",
        "The foundation is implemented; operational incident orchestration remains roadmap work. Future gates include tenancy/persistence design, synthetic inventory, intake contracts, SLA semantics, JSM integration, negative authorization tests and installed runtime acceptance. The portfolio incident demonstration is conceptual and synthetic.",
      ),
    ],
  ),
  study(
    "sheai-global-academy",
    "SHE.AI Global Academy",
    "apps",
    "Live website",
    "An editorial education frontend with searchable learning content, interactive discovery and a deterministic guided assistant.",
    [
      "React",
      "TypeScript",
      "Vite",
      "Static prerendering",
      "Playwright",
      "Vitest",
    ],
    "Make a broad educational catalogue and learning pathways understandable without implying that proposed courses, memberships or learning services are already operational.",
    "Implemented frontend route/content models, responsive discovery experiences, local recommendations and guided assistance, with static deployment and production asset checks.",
    "A reachable public frontend with genuine desktop/mobile captures. Current source and deployment are separate artifacts; complete parity is not established. Frontend-only boundaries remain explicit.",
    [
      part(
        "Context and information architecture",
        "The experience organizes book, pathway, workshop, passport, membership and community journeys. Search/filter models and reusable page metadata support discovery without requiring a visitor account. Availability labels distinguish editorial and forthcoming content from delivered learning services.",
      ),
      part(
        "My contribution and engineering decisions",
        "The React/TypeScript frontend separates route components, content data, availability/contact models and reusable interface elements. Lazy route modules limit initial loading. Local rules power the Future Map and Kitso guide; neither is an inference API or an autonomous AI agent.",
      ),
      part(
        "Current source and deployed revision",
        "The source reviewed on 8 December 2026 is main revision 871d3a45f43a08c7f34f268d5e7ec205d49aa495. The Pages API points to gh-pages, observed at 0e88500893c07c8ce0672b8e6ea45a2981af2fec. Screenshots show the public deployment. Current source features must not all be inferred from those images.",
      ),
      part(
        "Implementation evidence and SEO",
        "Typed content, catalogue/search pages, deterministic guide service, local saved-interest identifiers, SEO metadata and deployment scripts are inspectable. Prerendering writes static route HTML. Production guards reject incorrect base paths and development URLs before publication. Pages base and router basename share the project subpath.",
      ),
      part(
        "Testing and validation",
        "The repository contains Vitest content/metadata/recommendation tests, Playwright journeys and production-HTML/deployment tests. These suites were inspected, not rerun against the application here. This audit independently confirmed HTTP availability and captured the deployed desktop/mobile frontend; it does not certify every remote interaction.",
      ),
      part(
        "Security and frontend boundaries",
        "There is no demonstrated production account service, payment backend or persisted learner progress API. LocalStorage contains interest identifiers, not authoritative enrolment. Guided responses are deterministic; no model credential is required. Membership and contact interactions must follow availability labels and approval gates.",
      ),
      part(
        "Results, limitations and future work",
        "The digital experience is implemented and publicly reachable. Source/deployment parity, approved content and organisational launch decisions remain distinct. Backend integrations, operational learning delivery and commercial outcomes are not claimed. Future work depends on approved service contracts and real acceptance evidence.",
      ),
    ],
  ),
  {
    ...study(
      "skycakes",
      "Skycakes",
      "apps",
      "Live website",
      "A responsive bakery website for Skycakes in Cosmo City, Johannesburg, with a cake gallery and a WhatsApp enquiry flow.",
      [
        "React",
        "TypeScript",
        "Vite",
        "GSAP ScrollTrigger",
        "Playwright",
        "GitHub Pages",
      ],
      "Help visitors browse cake designs, find ideas for an occasion and tell the bakery what they would like to order.",
      "Built a single-page site with an expandable photo gallery, a keyboard-accessible lightbox and an enquiry form that prefills a WhatsApp message from the visitor’s selections.",
      "Visitors can browse the site and prepare an enquiry on desktop or mobile. They review and send the message in WhatsApp; the site does not take payments or confirm orders.",
      [
        part(
          "Gallery and motion",
          "The gallery showcases celebration cakes and distinguishes bakery photographs from concept artwork. The lightbox supports keyboard navigation, and scroll animations respect the visitor’s reduced-motion preference.",
        ),
        part(
          "WhatsApp enquiry flow",
          "Occasion links preselect the relevant form field. The browser turns the form values into a prefilled WhatsApp message that the visitor can review before sending. The static site has no enquiry database or payment backend.",
        ),
        part(
          "Delivery and testing",
          "GitHub Actions builds the React site with Vite and publishes the static output to GitHub Pages. The repository includes Playwright coverage for the enquiry handoff, responsive imagery, gallery expansion and lightbox controls.",
        ),
      ],
    ),
    role: "Website developer / frontend implementation",
    status: "Live website · GitHub Pages",
    link: "https://frankd-ux.github.io/skycakes/",
    evidence:
      "Source and test coverage reviewed on 14 December 2026. The public deployment loaded in desktop and mobile Chrome for the gallery captures; no WhatsApp message was sent.",
    diagramCaption:
      "GitHub Actions publishes the Vite build to Pages. On the hosted site, visitors use the enquiry form to prepare a message for WhatsApp.",
  },
];
EVOLUTION_PROJECTS.find((p) => p.id === "sheai-global-academy").link =
  "https://frankd-ux.github.io/sheai-global-academy/";

export const PROJECT_UPDATES = {
  boomerang: { name: "Boomerang" },
  "zoho-desk": { name: "Zoho Desk Integrations" },
  smartolt: { name: "SmartOLT Investigation" },
  "botha-copo-attorneys": {
    lifecycle: "Live website",
    description:
      "A React and TypeScript legal-services frontend with practice areas, attorney profiles and static Pages delivery.",
    contribution:
      "Frontend implementation in the owner repository: React routes, reusable layout and responsive practice-area/profile interfaces. This does not establish a commissioned client relationship or commercial outcome.",
    result:
      "Public deployment reached and captured on desktop/mobile. No enquiry delivery backend or legal/financial accuracy validation is established.",
    summary:
      "A React 19 / TypeScript / Vite / Tailwind frontend. Source uses React Router hash routing so static Pages navigation does not require server rewrites.",
    evidence:
      "Source inspected at dd5781dd04b397abda766e3bd205fbc6861765e0, including App.tsx, route pages, package.json and deployment workflow. Deployed site captured 8 December 2026; no external transaction was submitted.",
    sections: [
      part(
        "Context and problem",
        "The frontend organizes practice areas, attorney profiles, firm information, contact and a calculator. The portfolio describes engineering implementation, not independently verified professional credentials or the firm’s business claims.",
      ),
      part(
        "My specific contribution",
        "The existing owner account supports frontend implementation. The inspected repository contains reusable React layout, typed attorney data, responsive routes and Tailwind styling. No sole authorship of all assets, client contract or measured commercial result is inferred.",
      ),
      part(
        "Solution and architecture",
        "Vite builds the React/TypeScript SPA. React Router createHashRouter supplies static-host-compatible routes, including a not-found view. The workflow installs with a pnpm lockfile, builds dist and uses GitHub Pages deployment actions.",
      ),
      part(
        "Implementation evidence and testing",
        "Public source contains the route tree, practice-area and profile components, calculator and contact interfaces. No dedicated automated application test suite was found in the inspected tree. This audit verified deployment availability and captured screenshots, without validating all journeys or submitting the form.",
      ),
      part(
        "Security and accessibility",
        "This is a frontend. The contact handler displays local state; no successful enquiry delivery is established. Public input names and responsive navigation are inspectable, but full accessibility conformance is unverified. Calculator formulas require separate current professional review before being treated as authoritative.",
      ),
      part(
        "Results, limitations and future improvements",
        "A reachable legal-services digital experience, with no invented conversion or client-impact metric. Future improvements include route/form tests, manual keyboard review, explicit contact-delivery semantics and independent review of calculator assumptions.",
      ),
    ],
  },
};
export const SELECTED_IDS = [
  "sheai-global-academy",
  "azure-foundry-lab",
  "light-house",
  "ai-cloud-automation",
  "frankacademy",
  "boomerang",
  "workspace",
  "pipelines",
  "botha-copo-attorneys",
];
