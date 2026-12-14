import { LIVE_PAGES } from "../github-pages-data.js";
import { PROJECTS } from "../portfolio-data.js";
import { safe } from "./utils.js";
import { modalBar } from "./presentation.js";
const itemById = new Map(PROJECTS.map((p) => [p.id, p]));
function thumbnailFor(page) {
  return (
    page.screenshots?.find((s) => s.device === "desktop")?.path ||
    itemById.get(page.caseId)?.thumbnail ||
    page.preview
  );
}
export function renderCameraDevice() {
  const pages = LIVE_PAGES;
  return `<section class="camera-device" aria-label="Public websites viewer">
   <div class="camera-device__flash" aria-hidden="true"><span></span></div>
   <div class="camera-device__body">
     <div class="camera-device__lens" aria-hidden="true"></div>
     <div class="camera-device__screen">
       <div class="device-topline"><span class="device-light">●</span> Live websites <span>${pages.length} public website${pages.length === 1 ? "" : "s"}</span></div>
       <div class="device-scroll">
         ${
           pages.length
             ? pages
                 .map(
                   (
                     p,
                     i,
                   ) => `<button type="button" class="device-row" data-live="${safe(p.id)}">
           <div class="device-preview device-preview--illustrated" style="--pv:${safe(p.accent || "#6695a8")}"><img src="${safe(thumbnailFor(p))}" alt="${p.screenshots?.length ? "Deployed desktop screenshot" : "Architecture illustration; screenshot unavailable"} for ${safe(p.name)}" width="1440" height="900" loading="lazy" onerror="this.style.display='none';var fb=this.parentElement.querySelector('.device-preview__fallback');if(fb)fb.style.display=''" /><img class="device-preview__fallback" src="${safe(itemById.get(p.caseId)?.thumbnail || p.preview)}" alt="Illustration for ${safe(p.name)}" loading="lazy" style="display:none" /></div>
           <div class="device-row__info"><span class="device-row__num">${safe(p.platform || "GitHub Pages")}</span><h3>${safe(p.name)}</h3><p>${safe(p.description || "A public web project published through GitHub Pages.")}</p><span class="live-status ${p.verified ? "live-status--verified" : ""}">${p.verified ? "URL checked" : "Owner-provided public URL"}</span><span class="device-row__link">Open details and website</span></div>
         </button>`,
                 )
                 .join("")
             : `<div class="device-empty"><h3>Website previews are being reviewed</h3><p>Please explore the engineering case studies in Selected work.</p></div>`
         }
       </div>
     </div>
     <div class="camera-device__controls" aria-hidden="true"><span class="control-round"></span><span class="control-round"></span><span class="control-dpad"><em>●</em></span><span class="control-round"></span></div>
   </div>
   <button type="button" class="camera-device__close" data-close aria-label="Close camera viewer">×</button>
  </section>`;
}
export function renderLivePage(page) {
  const detail = page.caseId && itemById.get(page.caseId);
  const checked =
    page.verified && page.checkedAt
      ? `Checked ${new Date(page.checkedAt).toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}`
      : page.statusLabel ||
        "Owner-provided website link; not independently checked";
  return `<section class="modal live-detail" aria-label="${safe(page.name)} live website details">${modalBar("Live websites")}
 <div class="modal__body"><div class="eyebrow">${safe(page.platform || "GitHub Pages")} / ${safe(page.repo)}</div><h2 class="hand-head">${safe(page.name)}.</h2>
 <p class="lead">${safe(page.description || "A website published from one of my public GitHub repositories.")}</p>
 <div class="live-meta"><span class="live-status ${page.verified ? "live-status--verified" : ""}">${safe(checked)}</span>${page.language ? `<span>${safe(page.language)}</span>` : ""}</div>
 ${
   page.screenshots?.length
     ? `<div class="website-screenshots">${page.screenshots
         .map((shot) => {
           const image = `<img src="${safe(shot.path)}" alt="${safe(page.name)} deployed ${safe(shot.device)} homepage" width="${shot.width}" height="${shot.height}" loading="lazy">`;
           const preview =
             shot.device === "mobile"
               ? `<div class="website-screenshots__phone">${image}</div>`
               : image;
           return `<figure>${preview}<figcaption>${safe(shot.caption)}</figcaption></figure>`;
         })
         .join("")}</div>`
     : `<figure class="live-detail__preview"><img src="${safe(detail?.diagram || page.preview)}" alt="Architecture illustration for ${safe(page.name)}" loading="lazy"><figcaption>Illustration · Deployed screenshot unavailable</figcaption></figure>`
 }
 <div class="live-links"><a href="${safe(page.url)}" target="_blank" rel="noopener noreferrer" class="ink-btn">View website</a><a href="${safe(page.source)}" target="_blank" rel="noopener noreferrer" class="ink-btn ink-btn--light">View source repository</a>${detail ? `<button type="button" class="ink-btn ink-btn--light" data-view="case:${safe(detail.id)}">Read case study</button>` : ""}</div>
 <p class="catalog-note">Availability records show an HTTP observation at capture time. Screenshots show the deployed frontend; current source and complete functional acceptance are separate evidence.</p>
 </div></section>`;
}
