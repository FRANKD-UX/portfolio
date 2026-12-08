export const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
let choice = "system";
try {
  choice = localStorage.getItem("portfolio-motion") || "system";
} catch {
  /* storage is optional */
}
export const reducedMotion = () => motionQuery.matches || choice === "reduce";
function apply() {
  document.documentElement.classList.toggle("reduce-motion", reducedMotion());
  document.dispatchEvent(new Event("portfolio:motion"));
}
export function setMotion(value) {
  choice = value === "reduce" ? "reduce" : "system";
  try {
    localStorage.setItem("portfolio-motion", choice);
  } catch {
    /* private mode */
  }
  apply();
}
export const motionChoice = () => choice;
motionQuery.addEventListener("change", apply);
apply();
