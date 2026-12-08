import { motionChoice } from "./motion.js";
import { PROFILE } from "../portfolio-data.js";
import { safe } from "./utils.js";
export function renderProfile(view = "about") {
  const views = [
    ["about", "Overview"],
    ["experience", "Experience"],
    ["credentials", "Certifications"],
    ["skills", "Skills"],
    ["education", "Education"],
  ];
  const count = PROFILE.certifications.completed.length;
  const tabs = views
    .map(
      ([id, title]) =>
        `<button type="button" data-view="${id}" class="dossier-tab ${view === id ? "is-active" : ""}" ${view === id ? 'aria-current="page"' : ""}>${title}</button>`,
    )
    .join("");
  const overview = `<div class="dossier-overview">
  <h3>From code to production.</h3><p>${safe(PROFILE.intro)}</p>
  <div class="dossier-metrics"><div><strong>${count}</strong><span>Completed credentials</span></div><div><strong>2023</strong><span>Freelancing since</span></div><div><strong>2027</strong><span>Expected BSc completion</span></div></div>
  <div class="dossier-focus"><h4>What I work on</h4><p>Cloud and DevOps engineering · Backend APIs and enterprise integrations · Identity and access controls · Infrastructure and observability · Full-stack product delivery.</p></div>
  <div class="dossier-inline-actions"><button data-view="credentials" type="button" class="dossier-primary">View all ${count} certifications</button><button data-view="experience" type="button" class="dossier-secondary">Experience</button></div>
  </div>`;
  const experience = `<div class="dossier-section"><h3>Work that ships.</h3>
 ${PROFILE.experience.map((e, i) => `<article class="dossier-job"><span>${safe(e.date)}</span><div><h4>${safe(e.role)}</h4><strong>${safe(e.organization)}</strong><p>${safe(e.description)}</p></div></article>`).join("")}
 <div class="dossier-note"><b>Delivery experience</b><p>CI/CD and release automation, .NET 8/Angular applications, EF Core migrations, SQL Server and PostgreSQL, Microsoft 365 integrations, Entra ID and RBAC, Windows/IIS and Linux hosting, Zabbix monitoring, Docker-based services, and operational troubleshooting.</p></div></div>`;
  const credentialAssets = {
    "CompTIA Security+": {
      file: "comptia-security-plus.png",
      alt: "CompTIA Security+ certification badge",
    },
    "Microsoft SC-900: Security, Compliance, and Identity Fundamentals": {
      file: "microsoft-fundamentals.svg",
      alt: "Microsoft Certified Fundamentals badge",
    },
    "Oracle Cloud Infrastructure Foundations Associate": {
      file: "Oracle .png",
      alt: "Oracle Cloud Infrastructure Foundations Associate supplied graphic",
    },
    "Google Cybersecurity Professional Certificate": {
      file: "google-cybersecurity.png",
      alt: "Google Cybersecurity course completion badge",
    },
    "Microsoft Cybersecurity Analyst Professional Certificate": {
      file: "microsoft-cybersecurity.png",
      alt: "Microsoft Cybersecurity Analyst course completion badge",
    },
    "GitHub Foundations": {
      file: "github-foundations.png",
      alt: "GitHub Foundations certification badge",
    },
    "FNB App Academy — Full Stack Development": {
      file: "FNB.png",
      alt: "FNB App Academy Full Stack Development supplied graphic",
    },
    "ALX Software Engineering — Back-End Specialization": {
      file: "ALX.png",
      alt: "ALX Software Engineering Back-End Specialization supplied graphic",
    },
    "Python Developer Certificate": {
      file: "Rita africa .png",
      alt: "RITA Africa Python Developer Certificate supplied graphic",
    },
  };
  const credentialCards = PROFILE.certifications.completed
    .map((c) => {
      const asset = credentialAssets[c.name];
      return `<article class="credential"><div class="credential__visual">${asset ? `<img src="assets/certifications/${asset.file.endsWith(".png") ? "delivery/" + asset.file.slice(0, -4).trim().replaceAll(" ", "-").toLowerCase() + ".webp" : asset.file}" alt="${asset.alt}" width="112" height="96" loading="lazy" />` : `<span class="credential__issuer-text">${safe(c.issuer)}</span>`}</div><div><h4>${safe(c.name)}</h4><p>${safe(c.issuer)}</p></div><time>${safe(c.date)}</time>${c.verificationUrl ? `<a href="${safe(c.verificationUrl)}" target="_blank" rel="noopener noreferrer">Verify credential</a>` : ""}</article>`;
    })
    .join("");
  const credentials = `<div class="dossier-section"><h3>${count} completed credentials.</h3><p class="dossier-subtitle">Completed qualifications listed on my CV, separated from the certifications I am currently studying toward.</p><div class="credential-list">${credentialCards}</div>
 <h4 class="dossier-subhead">In progress / current focus</h4><div class="studying-grid">${PROFILE.certifications.studying.map((t) => `<div class="studying-item">${safe(t)}</div>`).join("")}</div></div>`;
  const skills = `<div class="dossier-section"><h3>My engineering toolkit.</h3><p class="dossier-subtitle">Competencies connected to demonstrated projects, with source-backed work, implementation accounts and exposure distinguished.</p><div class="dossier-skills">${PROFILE.skillGroups.map((g) => `<section><h4>${safe(g.title)}</h4><div class="dossier-pills">${g.items.map((x) => `<span>${safe(x)}</span>`).join("")}</div></section>`).join("")}</div></div>`;
  const education = `<div class="dossier-section"><h3>Formal learning &amp; development.</h3><div class="dossier-school-list">${PROFILE.educationItems.map((e, i) => `<article class="dossier-school"><h4>${safe(e.title)}</h4><p>${safe(e.institution)}</p><time>${safe(e.date)}</time><small>${safe(e.detail)}</small></article>`).join("")}</div><div class="dossier-note"><b>Continuing professional development</b><p>Azure administration and DevOps, infrastructure as code, and HashiCorp tooling remain active study areas. Current-focus credentials are not presented as completed certifications.</p></div></div>`;
  const content =
    { about: overview, experience, credentials, skills, education }[view] ||
    overview;
  return `<section class="modal dossier" aria-label="Frank Ndlovu — profile and credentials">
  <div class="dossier-bar"><span>Profile &amp; credentials</span><button type="button" class="dossier-close" data-close aria-label="Close profile">×</button></div>
  <div class="dossier-layout"><aside class="dossier-identity"><div class="dossier-photo"><img src="assets/profile/frank-portrait.jpg" alt="Frank Ndlovu" /></div>
     <h2>Frank<br>Ndlovu</h2><p class="dossier-identity__role">Software Developer<br>&amp; DevOps Engineer</p><p class="dossier-identity__location">Benoni · Johannesburg, South Africa</p>
     <div class="dossier-contact"><a href="${safe(PROFILE.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="${safe(PROFILE.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
     <a class="dossier-cv" href="${safe(PROFILE.cvFile)}" download="Frank-Ndlovu-CV.pdf">Download CV</a>
    </aside>
    <div class="dossier-main"><nav class="dossier-tabs" aria-label="Profile sections">${tabs}</nav><div class="dossier-panel" id="dossierPanel" tabindex="0" role="region" aria-label="Profile section content">${content}</div><div class="dossier-footer"><span>Software engineering · Cloud · Security</span><label>Motion <select data-motion><option value="system" ${motionChoice() === "system" ? "selected" : ""}>System</option><option value="reduce" ${motionChoice() === "reduce" ? "selected" : ""}>Reduced</option></select></label><button type="button" data-view="contact">Get in touch</button></div></div>
  </div></section>`;
}
