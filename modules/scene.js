import { reducedMotion, motionQuery } from "./motion.js";
import { CATEGORIES } from "../portfolio-data.js";
export function initScene({ hideModal, isModalOpen }) {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const stage = $("#stage"),
    box = $("#box"),
    lid = $("#lid"),
    rebox = $("#rebox"),
    overlay = $("#overlay"),
    root = document.documentElement;
  const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, reducedMotion() ? 0 : ms));
  let opened = false,
    animating = false;
  // Scale each existing logical frame once. Desktop artwork, navigation,
  // portraits and hitboxes all share the original 1672×941 coordinates.
  const portrait = matchMedia("(max-width: 860px) and (orientation: portrait)");
  const DESIGN_DESKTOP = { width: 1672, height: 941 };
  const DESIGN_PORTRAIT = { width: 1080, height: 2160 };
  function fit() {
    const mobile = portrait.matches;
    stage.classList.toggle("is-portrait", mobile);
    root.classList.toggle("portrait-layout", mobile);
    const { width, height } = mobile ? DESIGN_PORTRAIT : DESIGN_DESKTOP;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;

    // Contain the complete frame, including its interactive controls, rather
    // than enlarging it past one viewport edge. Never stretch either axis.
    const scale = Math.min(vw / width, vh / height);

    const x = (vw - width * scale) / 2;
    const y = height * scale < vh ? (vh - height * scale) / 2 : 0;
    stage.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    // Register only the added margins to the same stationary artwork origin.
    root.style.setProperty("--desk-width", `${3000 * scale}px`);
    root.style.setProperty("--desk-height", `${1401 * scale}px`);
    root.style.setProperty("--desk-x", `${x - 664 * scale}px`);
    root.style.setProperty("--desk-y", `${y - 230 * scale}px`);
    window.__stageView = { scale, x, y, vw, vh, width, height, mobile };
    document.body.classList.remove("scene-pending");
    root.classList.toggle("stage-gaps-x", x > 0.5);
    root.classList.toggle("stage-gaps-y", y > 0.5);
  }
  stage.style.transformOrigin = "top left";
  fit();
  addEventListener("resize", fit, { passive: true });
  portrait.addEventListener?.("change", fit);
  async function intro() {
    await wait(240);
    box.classList.add("is-landed");
  }
  intro();

  // Phase 5A: classes describe rendering; only the settled open state is interactive.
  const lidMotion = $(".lid-motion");
  const objects = $("#objects");
  const portraitActions = $(".portrait-ui__actions");
  const motionPreference = motionQuery;
  let artworkReady = true;
  let lidRun = 0;
  let activeLidAnimation = null;
  function gateObjects(enabled) {
    objects.inert = !enabled;
    portraitActions.inert = !enabled;
    for (const button of $$(".objects button, .portrait-ui__actions button"))
      button.disabled = !enabled;
  }
  gateObjects(false);
  function setLidState(state) {
    box.dataset.lidState = state;
    for (const name of ["opening", "open", "closing"])
      box.classList.toggle("is-" + name, state === name);
    opened = state !== "closed";
    animating = state === "opening" || state === "closing";
    document.body.classList.toggle(
      "is-open",
      state === "opening" || state === "open",
    );
    gateObjects(state === "open");
    lid.disabled = state !== "closed" || !artworkReady;
    $("#portraitOpen").disabled = state !== "closed" || !artworkReady;
    rebox.disabled = state !== "open";
    $("#portraitClose").disabled = state !== "open";
  }
  setLidState("closed");
  const lidPose = (travel, tilt = 0, roll = 0) =>
    `translate3d(0, calc(var(--lid-travel) * ${travel}), 0) perspective(2400px) rotateX(${tilt}deg) rotateZ(${roll}deg)`;
  const lidFrame = (offset, travel, tilt, roll, shadow, easing) => ({
    offset,
    transform: lidPose(travel, tilt, roll),
    filter: `drop-shadow(${shadow})`,
    easing,
  });
  const lidRest = lidFrame(
    0,
    0,
    0,
    0,
    "0px 0px 0px #0000",
    "cubic-bezier(.4,0,.7,.5)",
  );
  const lidAway = lidFrame(1, 1, 8, -3, "0px 36px 30px #0000", "linear");
  const lidOpening = [
    lidRest,
    lidFrame(
      0.1,
      0.008,
      1,
      0,
      "0px 5px 4px #0003",
      "cubic-bezier(.3,.15,.6,.7)",
    ),
    lidFrame(
      0.25,
      0.065,
      8,
      -2,
      "0px 18px 16px #0004",
      "cubic-bezier(.35,.2,.55,.8)",
    ),
    lidFrame(
      0.8,
      0.82,
      8,
      -3,
      "0px 36px 30px #0001",
      "cubic-bezier(.2,.5,.4,1)",
    ),
    lidAway,
  ];
  const lidClosing = [
    { ...lidAway, offset: 0, easing: "cubic-bezier(.4,0,.6,.8)" },
    lidFrame(
      0.48,
      0.13,
      8,
      -3,
      "0px 24px 22px #0004",
      "cubic-bezier(.25,.3,.45,.8)",
    ),
    lidFrame(
      0.76,
      0.023,
      3,
      -1,
      "0px 10px 9px #0003",
      "cubic-bezier(.25,.4,.5,.85)",
    ),
    lidFrame(
      0.93,
      0.002,
      0.4,
      -0.1,
      "0px 2px 2px #0001",
      "cubic-bezier(.2,.5,.4,1)",
    ),
    { ...lidRest, offset: 1 },
  ];
  function moveLid(opening) {
    // One timing source, also used for the bounded watchdog. No child events or
    // unrelated object/portrait transitions can finish this run.
    const duration = reducedMotion()
      ? 0
      : Number(
          getComputedStyle(box).getPropertyValue(
            opening ? "--lid-open-ms" : "--lid-close-ms",
          ),
        );
    if (!duration) return Promise.resolve();
    return new Promise((resolve) => {
      let timer;
      const animation = lidMotion.animate(opening ? lidOpening : lidClosing, {
        duration,
        fill: "both",
      });
      activeLidAnimation = animation;
      const finish = () => {
        clearTimeout(timer);
        motionPreference.removeEventListener("change", preferenceChanged);
        document.removeEventListener("portfolio:motion", preferenceChanged);
        if (activeLidAnimation === animation) activeLidAnimation = null;
        resolve();
      };
      const preferenceChanged = () => {
        if (reducedMotion()) animation.finish();
      };
      motionPreference.addEventListener("change", preferenceChanged);
      document.addEventListener("portfolio:motion", preferenceChanged);
      // Cancellation also settles to the requested state; cleanup happens below.
      animation.finished.then(finish, finish);
      timer = setTimeout(
        () => {
          animation.cancel();
        },
        duration + Math.max(250, duration * 0.2),
      );
    });
  }
  async function runLid(opening, immediate = false) {
    const run = ++lidRun;
    const focused = document.activeElement;
    const moveFocus =
      objects.contains(focused) ||
      portraitActions.contains(focused) ||
      [
        lid,
        rebox,
        $("#portraitOpen"),
        $("#portraitClose"),
        $("#projectsToggle"),
      ].includes(focused);
    if (moveFocus) $("#homeBtn").focus({ preventScroll: true });
    setLidState(opening ? "opening" : "closing");
    // The wrapper is hidden only while open, never flashed at its resting pose:
    // animate() installs the first closing keyframe in this same rendering task.
    lidMotion.hidden = false;
    try {
      if (!immediate) await moveLid(opening);
    } finally {
      if (run === lidRun) {
        lidMotion.hidden = opening;
        // First establish the final render, then release the filled animation.
        lid.hidden = opening;
        setLidState(opening ? "open" : "closed");
        for (const animation of lidMotion.getAnimations()) animation.cancel();
        if (moveFocus && !isModalOpen())
          (opening
            ? portrait.matches
              ? $(".portrait-ui__actions button")
              : $(".objects .object")
            : portrait.matches
              ? $("#portraitOpen")
              : lid
          ).focus({ preventScroll: true });
      }
    }
  }
  async function openBox({ immediate = false } = {}) {
    if (!artworkReady || box.classList.contains("is-open")) return;
    if (animating && !immediate) return;
    await runLid(true, immediate);
  }
  async function closeBox() {
    if (!opened || animating) return;
    hideModal();
    await runLid(false);
  }
  lid.addEventListener("click", openBox);
  rebox.addEventListener("click", closeBox);
  $("#homeBtn").addEventListener("click", async () => {
    hideModal();
    if (opened) await closeBox();
  });

  // Canonical category titles supply the integrated labels; destinations stay intact.
  for (const object of $$(".objects .object")) {
    const hint = $(".object__hint", object);
    if (CATEGORIES[object.dataset.open])
      hint.textContent = CATEGORIES[object.dataset.open].title;
    hint.setAttribute("aria-hidden", "true");
    object.setAttribute("aria-label", hint.textContent);
  }
  // Peripheral setup is independent of all Phase 3A controls.
  import("../peripheral-interactions.js")
    .then(({ initPeripheralDesk }) => initPeripheralDesk(stage, overlay))
    .catch(() => {
      /* Optional desk decoration cannot disable navigation. */
    });
  $("#portraitOpen").addEventListener("click", openBox);
  $("#portraitClose").addEventListener("click", closeBox);

  return {
    objects,
    portraitActions,
    get opened() {
      return opened;
    },
    get animating() {
      return animating;
    },
    openBox,
    closeBox,
  };
}
