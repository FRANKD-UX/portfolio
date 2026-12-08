import { initScene } from "./modules/scene.js";
import { projectCard, modalBar } from "./modules/presentation.js";
import { renderProfile } from "./modules/profile.js";
import { renderCameraDevice, renderLivePage } from "./modules/gallery.js";
import { renderCase } from "./modules/project.js";
import { createRouter } from "./modules/router.js";
import { renderLab, handleLab } from "./modules/lab.js";
import { ARCHIVE_REPOSITORIES } from "./archive-data.js";
import { SELECTED_IDS } from "./evolution-data.js";
import { createDialog } from "./modules/dialog.js";
import { loadArtwork, artworkFallback } from "./modules/artwork.js";
import {
  reducedMotion,
  motionQuery,
  setMotion,
  motionChoice,
} from "./modules/motion.js";
import { enhanceMenu } from "./modules/menu.js";
import { PROFILE, CATEGORIES, PROJECTS } from "./portfolio-data.js";
import { LIVE_PAGES } from "./github-pages-data.js";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const stage = $("#stage");
const overlay = $("#overlay");
const host = $("#modalHost");
const dialog = createDialog(host, overlay, [
  stage,
  ...document.querySelectorAll("[data-dialog-background]"),
]);
const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const safe = escapeHtml;
let currentView = null;
const viewFocus = new Map();
let toastTimer;

const scene = initScene({ hideModal, isModalOpen: () => !!currentView });
const { objects, portraitActions } = scene;

const navWrap = $(".nav__projects");
const toggle = $("#projectsToggle");
function closeDropdown() {
  navWrap.classList.remove("is-active");
  toggle.setAttribute("aria-expanded", "false");
}
toggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const now = navWrap.classList.toggle("is-active");
  toggle.setAttribute("aria-expanded", String(now));
});
document.addEventListener("click", (e) => {
  if (!navWrap.contains(e.target)) closeDropdown();
});

enhanceMenu(navWrap, toggle, closeDropdown);

const itemById = new Map(PROJECTS.map((p) => [p.id, p]));
const livePageById = new Map(LIVE_PAGES.map((p) => [p.id, p]));
const categoryIds = Object.keys(CATEGORIES);
function renderCatalog(key) {
  if (key === "apps") return renderCameraDevice();
  const category = CATEGORIES[key];
  const projects = PROJECTS.filter(
    (p) =>
      p.category === key &&
      ![
        "hr-portal",
        "smartolt",
        "compliance",
        "game",
        "lmsfuture",
        "taskboard",
      ].includes(p.id),
  );
  return `<section class="modal" aria-label="${safe(category.title)}">${modalBar(category.title, "Selected work")}
 <div class="modal__body"><div class="catalog-head"><div><div class="eyebrow">Open the folder / explore</div><h2 class="hand-head">${safe(category.title)}.</h2></div><p>${safe(category.subtitle)}</p></div>
 <div class="catalog-grid">${projects.map(projectCard).join("")}</div><p class="catalog-note">${safe(category.hint)}</p></div></section>`;
}

function renderContact() {
  return `<section class="modal contact-modal" aria-label="Contact Frank">${modalBar("Contact")}
 <div class="contact-modal__body"><div class="eyebrow">Say hello / build something worthwhile</div><h2 class="hand-head">You've got mail.</h2>
 <p><b>To:</b> ${safe(PROFILE.email)}<br><b>Subject:</b> Let's build something.</p>
 <p>Interested in engineering work, technical collaboration or a product idea? I'm particularly interested in backend development, cloud platforms and DevOps engineering.</p>
 <div class="contact-modal__links"><a href="mailto:${encodeURIComponent(PROFILE.email)}?subject=Let%27s%20build%20something">Email me</a><a href="${safe(PROFILE.github)}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="${safe(PROFILE.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
 <p class="contact-sign">Best,<br>Frank</p></div></section>`;
}
function showToast(message) {
  const target = $("#toast");
  target.textContent = message;
  target.classList.add("is-active");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => target.classList.remove("is-active"), 2600);
}
function renderArchive() {
  return `<section class="modal">${modalBar("Project archive")}<div class="modal__body"><h2>Project archive</h2><p>Independent products, team contributions, experiments and learning foundations. Implementation and runtime evidence are distinct.</p><label class="archive-search">Search projects <input id="archiveSearch" type="search" placeholder="Name, technology or category" autocomplete="off"></label><p id="archiveCount" role="status"></p><div id="archiveResults">${[...PROJECTS, ...ARCHIVE_REPOSITORIES].map((p) => `<article class="archive-item" data-search="${safe([p.name, p.category, p.lifecycle, ...(p.stack || [])].join(" ").toLowerCase())}"><h3>${safe(p.name)}</h3><p class="case-status">${safe(p.lifecycle)} · ${safe(CATEGORIES[p.category]?.title || p.category)}</p><p>${safe(p.description)}</p>${itemById.has(p.id) ? `<button type="button" class="ink-btn" data-view="case:${safe(p.id)}">Read case study</button>` : `<a href="${safe(p.source)}" target="_blank" rel="noopener noreferrer">Public repository</a><p>${safe(p.evidence)}</p>`}</article>`).join("")}</div></div></section>`;
}
host.addEventListener("input", (e) => {
  if (e.target.id !== "archiveSearch") return;
  const query = e.target.value.trim().toLowerCase();
  let count = 0;
  for (const item of $$(".archive-item", host)) {
    item.hidden = !item.dataset.search.includes(query);
    if (!item.hidden) count++;
  }
  $("#archiveCount").textContent =
    `${count} project${count === 1 ? "" : "s"} found`;
});
function render(key) {
  if (
    ["about", "experience", "credentials", "skills", "education"].includes(key)
  )
    return renderProfile(key);
  if (key === "contact") return renderContact();
  if (key === "selected")
    return `<section class="modal">${modalBar("Selected work")}<div class="modal__body"><h2>Selected work</h2><p>Applications, infrastructure and independent digital experiences. Each study identifies its evidence and limits.</p><div class="catalog-grid">${SELECTED_IDS.map(
      (id) => itemById.get(id),
    )
      .filter(Boolean)
      .map(projectCard)
      .join(
        "",
      )}</div><button type="button" class="ink-btn" data-view="archive">Search the project archive</button></div></section>`;
  if (key === "archive") return renderArchive();
  if (key === "lab" || key.startsWith("lab:")) return renderLab(key);
  if (CATEGORIES[key]) return renderCatalog(key);
  if (key.startsWith("live:")) {
    const page = livePageById.get(key.slice(5));
    if (page) return renderLivePage(page);
  }
  if (key.startsWith("case:")) {
    const p = itemById.get(key.slice(5));
    if (p) return renderCase(p, router);
  }
  return renderCatalog("projects");
}
const router = createRouter({
  projects: PROJECTS,
  categories: Object.keys(CATEGORIES),
  livePages: LIVE_PAGES,
  onChange: (key) => (key ? showModal(key) : hideModal()),
  onInvalid: () =>
    showToast(
      "That project link is unavailable. Explore selected work instead.",
    ),
});
function showModal(key) {
  if (!key) return;
  closeDropdown();
  const active = document.activeElement;
  if (currentView && host.contains(active)) {
    const attr = ["data-view", "data-case", "data-live"].find((name) =>
      active.hasAttribute(name),
    );
    if (attr)
      viewFocus.set(
        currentView,
        `[${attr}="${CSS.escape(active.getAttribute(attr))}"]`,
      );
  }
  currentView = key;
  router.push(key);
  host.classList.toggle("modal-host--case", key.startsWith("case:"));
  host.innerHTML = render(key);
  dialog.open(viewFocus.get(key));
  const scroll = $("#caseScroll");
  if (scroll) scroll.scrollTop = 0;
}
function hideModal() {
  if (!currentView) return;
  router.push(null);
  dialog.close();
  host.innerHTML = "";
  currentView = null;
}
$$("[data-open]").forEach((el) =>
  el.addEventListener("click", () => {
    if (
      (objects.contains(el) || portraitActions.contains(el)) &&
      (scene.animating || !scene.opened)
    )
      return;
    showModal(el.dataset.open);
  }),
);
$("#scrim").addEventListener("click", hideModal);
host.addEventListener("change", (e) => {
  if (e.target.matches("[data-motion]")) {
    setMotion(e.target.value);
    $("#motionChoice").value = motionChoice();
  } else handleLab(e, host);
});
host.addEventListener("click", (e) => {
  if (e.target.closest("button[data-lab]")) {
    handleLab(e, host);
    return;
  }
  const button = e.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-close")) return hideModal();
  if (button.hasAttribute("data-view")) return showModal(button.dataset.view);
  if (button.hasAttribute("data-case"))
    return showModal("case:" + button.dataset.case);
  if (button.hasAttribute("data-live"))
    return showModal("live:" + button.dataset.live);
  if (button.hasAttribute("data-scroll"))
    return $("#" + button.dataset.scroll)?.scrollIntoView({
      behavior: reducedMotion() ? "instant" : "smooth",
      block: "start",
    });
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (currentView) hideModal();
    else closeDropdown();
  }
});
// Scene imagery is self-contained; no invisible 3D trinkets are rendered.

$("#motionChoice").value = motionChoice();
$("#motionChoice").addEventListener("change", (e) => setMotion(e.target.value));
document.querySelector("#staticSummary")?.remove();
router.start();
// Start optional artwork only after every essential handler is registered.
loadArtwork().catch(artworkFallback);
const sceneImage = document.querySelector(".concept-art--open > img");
sceneImage.addEventListener("error", () => {
  if (!document.body.classList.contains("artwork-fallback")) artworkFallback();
});

const discoveryToggle = $("#discoverToggle");
discoveryToggle.addEventListener("click", () => {
  const expanded = discoveryToggle.getAttribute("aria-expanded") !== "true";
  discoveryToggle.setAttribute("aria-expanded", String(expanded));
  discoveryToggle.closest("nav").classList.toggle("is-expanded", expanded);
});
discoveryToggle.closest("nav").addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !currentView) {
    discoveryToggle.setAttribute("aria-expanded", "false");
    discoveryToggle.closest("nav").classList.remove("is-expanded");
    discoveryToggle.focus();
  }
});
