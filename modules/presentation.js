import { safe } from "./utils.js";
export const projectCard = (
  p,
) => `<button type="button" class="project-card" data-case="${safe(p.id)}">
 <div class="project-card__art technical-card"><img src="${safe(p.thumbnail)}" alt="" width="600" height="230" loading="lazy"></div>
 <div class="project-card__body"><small>${safe(p.lifecycle)}</small><h3>${safe(p.name)}</h3><p>${safe(p.description)}</p></div></button>`;
export const modalBar = (name, crumb) =>
  `<div class="modal__bar"><span>${safe(crumb || "Frank Ndlovu")}</span><span>${safe(name)}</span><button type="button" class="close" data-close aria-label="Close">×</button></div>`;
