/** Generated static project paths; query views preserve the scene on static hosting. */
export const baseURL = new URL("../", import.meta.url);
const base =
  document.querySelector("base") ||
  document.head.appendChild(document.createElement("base"));
base.href = baseURL.href;
export function createRouter({
  projects,
  categories,
  livePages = [],
  onChange,
  onInvalid,
}) {
  const ids = new Set(projects.map((p) => p.id));
  const views = new Set([
    ...categories,
    "selected",
    "archive",
    "lab",
    "lab:agents",
    "lab:pipeline",
    "lab:incident",
    "about",
    "experience",
    "credentials",
    "skills",
    "education",
    "contact",
  ]);
  let restoring = false;
  function read() {
    const url = new URL(location.href);
    let path;
    try {
      path = decodeURIComponent(url.pathname.slice(baseURL.pathname.length));
    } catch {
      onInvalid();
      return "selected";
    }
    const match = path.match(/^projects\/([^/]+)\/(?:index\.html)?$/);
    const project = url.searchParams.get("project") || match?.[1];
    const view = project ? "case:" + project : url.searchParams.get("view");
    const valid =
      !view || view.startsWith("case:")
        ? !view || ids.has(view.slice(5))
        : views.has(view) ||
          (view.startsWith("live:") &&
            livePages.some((p) => p.id === view.slice(5)));
    if (!valid || (path && path !== "index.html" && !match)) {
      onInvalid();
      return "selected";
    }
    return view;
  }
  function urlFor(view) {
    const url = new URL(baseURL);
    if (view?.startsWith("case:"))
      url.pathname += `projects/${encodeURIComponent(view.slice(5))}/`;
    else if (view) url.searchParams.set("view", view);
    return url;
  }
  function metadata(view) {
    const p =
      view?.startsWith("case:") && projects.find((p) => p.id === view.slice(5));
    document.title = p
      ? `${p.name} — Frank Ndlovu`
      : "Frank Ndlovu — Software Developer & DevOps Engineer";
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute(
        "href",
        p
          ? new URL(
              `projects/${p.id}/`,
              "https://frankd-ux.github.io/portfolio/",
            ).href
          : "https://frankd-ux.github.io/portfolio/",
      );
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        p?.description ||
          "Frank Ndlovu — software, cloud, DevOps and enterprise integration engineering. Explore an interactive portfolio of evidence-based case studies.",
      );
  }
  addEventListener("popstate", () => {
    restoring = true;
    const view = read();
    onChange(view);
    metadata(view);
    restoring = false;
  });
  return {
    push(view) {
      if (!restoring && location.href !== urlFor(view).href)
        history.pushState({ view }, "", urlFor(view));
      metadata(view);
    },
    start() {
      const view = read();
      restoring = true;
      onChange(view);
      metadata(view);
      restoring = false;
    },
    urlFor,
  };
}
