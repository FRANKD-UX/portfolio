import { PROJECTS, CATEGORIES } from "../portfolio-data.js";
import { safe } from "./utils.js";
import { projectCard } from "./presentation.js";
function sectionBlock(id, number, title, body) {
  return `<section class="case-section" id="${safe(id)}"><h2>${safe(title)}</h2>${body}</section>`;
}
function technicalFigure(path, caption) {
  return `<figure class="technical-figure"><div class="technical-figure__viewport" tabindex="0" role="region" aria-label="${safe(caption)}"><img src="${safe(path)}" alt="${safe(caption)}" width="1000" height="600" loading="lazy"></div><figcaption>${safe(caption)} <a href="${safe(path)}" target="_blank" rel="noopener noreferrer">Open full-size SVG</a></figcaption></figure>`;
}
export function renderCase(project, router) {
  const paragraphs = (values) =>
    values.map((value) => `<p>${safe(value)}</p>`).join("");
  const link = `${project.link ? `<a class="ink-btn" href="${safe(project.link)}" target="_blank" rel="noopener noreferrer">View live website</a>` : ""}${project.source ? `<a class="ink-btn ink-btn--light" href="${safe(project.source)}" target="_blank" rel="noopener noreferrer">View public repository</a>` : ""}`;
  const related = PROJECTS.filter(
    (p) => p.category === project.category && p.id !== project.id,
  ).slice(0, 2);
  const narrative = project.sections
    .map((part, i) => {
      const id =
        i === 0 ? "case-problem" : i === 1 ? "case-build" : "case-detail-" + i;
      const body = paragraphs(part.paragraphs);
      return i < 3
        ? sectionBlock(id, "", part.title, body)
        : `<section class="case-section case-expandable" id="${id}"><details><summary><h2>${safe(part.title)}</h2><span class="case-expand-label">Read section</span></summary><div>${body}</div></details></section>`;
    })
    .join("");
  const additionalDiagrams = (project.diagrams || [])
    .map((id) =>
      technicalFigure(
        "assets/technical/" + id + ".svg",
        {
          "boomerang-workflow":
            "Representative backend-governed workflow: departmental completion returns to Support for final validation.",
          reconciliation:
            "Reconciliation controls from the implementation account: bounded reads, dry-run review and guarded administrative repair.",
          "zoho-lifecycle":
            "External ticket updates and internal incident transitions are different state models.",
          "course-revisions":
            "Source-backed revision model: new content IDs preserve the original enrolment, progress and attempt linkage.",
        }[id],
      ),
    )
    .join("");
  return `<div class="case-shell" role="document">
  <div class="case-scroll" id="caseScroll">
   <header class="case-hero"><div><div class="eyebrow">${safe(project.eyebrow)} / ${safe(project.year)}</div><h1>${safe(project.name)}</h1><p class="case-status">${safe(project.lifecycle)}</p><p>${safe(project.description)}</p><dl class="case-meta"><div><dt>Problem</dt><dd>${safe(project.challenge)}</dd></div><div><dt>My contribution</dt><dd>${safe(project.contribution)}</dd></div><div><dt>Result and limitations</dt><dd>${safe(project.result)}</dd></div></dl></div>
   <img class="case-technical-preview" src="${safe(project.thumbnail)}" alt="Component summary for ${safe(project.name)}" width="600" height="230"></header>
   ${sectionBlock("case-overview", "", "Overview", paragraphs(project.summary === project.description ? [] : [project.summary]) + '<div class="skill-tags">' + project.stack.map((t) => `<span>${safe(t)}</span>`).join("") + "</div>")}
   ${sectionBlock("case-approach", "", "Architecture", technicalFigure(project.diagram, project.diagramCaption))}
   ${narrative}
   ${additionalDiagrams ? sectionBlock("case-diagrams", "", "Technical detail diagrams", additionalDiagrams) : ""}
   ${sectionBlock("case-outcome", "", "Evidence and implementation status", paragraphs([project.evidence, project.status]))}
   ${sectionBlock("case-limits", "", "Validation, security and next steps", `<p>${safe(project.sections.find((s) => /test|validat/i.test(s.title))?.paragraphs.join(" ") || "No independently reproduced project-specific acceptance run is available for this audit. Source and prior implementation accounts remain separate evidence.")}</p><p>${safe(project.sections.find((s) => /security/i.test(s.title))?.paragraphs[0] || "No confidential source, real customer payload, production identifier or credential is published. No independent security certification is claimed.")}</p><p>Future work: validate the documented limitations against the current implementation and retain revision-specific acceptance evidence before broader release claims.</p>`)}
   <footer class="case-footer"><a class="project-permalink" href="${safe(router.urlFor("case:" + project.id).pathname)}">Permanent project link</a><h2>Explore the engineering work</h2>${link}<button class="ink-btn ink-btn--light" type="button" data-view="${safe(project.category)}">Back to ${safe(CATEGORIES[project.category].title)}</button>
   ${related.length ? `<div class="catalog-grid" style="margin-top:36px">${related.map(projectCard).join("")}</div>` : ""}</footer>
  </div>
  <aside class="case-side"><button type="button" class="close" data-close aria-label="Close case study">×</button><h4>On this page</h4><button type="button" data-scroll="case-overview">Summary</button><button type="button" data-scroll="case-approach">Architecture</button><button type="button" data-scroll="case-problem">Context</button><button type="button" data-scroll="case-build">Contribution</button>${additionalDiagrams ? '<button type="button" data-scroll="case-diagrams">Detail diagrams</button>' : ""}<button type="button" data-scroll="case-outcome">Evidence & status</button></aside>
 </div>`;
}
