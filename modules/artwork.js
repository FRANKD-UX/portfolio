async function boundedDecode(images) {
  let timer;
  try {
    await Promise.race([
      Promise.all(images.map((image) => image.decode())),
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error("Artwork image timeout")),
          8000,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
/** Artwork is an optional enhancement. Do not block core handlers on I/O. */
export async function loadArtwork() {
  const response = await fetch("assets/scenes/phase3a/layers.json", {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Artwork manifest unavailable");
  const layers = await response.json();
  const names = ["phone", "camera", "id", "folder", "swatch", "idea"];
  const prepared = await Promise.all(
    names.map(async (name) => {
      const layer = layers[name];
      if (
        !layer ||
        !Array.isArray(layer.bounds) ||
        layer.bounds.length !== 4 ||
        !layer.bounds.every(Number.isFinite) ||
        !/^polygon\([\d.% ,]+\)$/.test(layer.clip)
      )
        throw new Error("Invalid artwork manifest");
      const object = document.querySelector(".object--" + name);
      const surface = document.createElement("span");
      surface.className = "object__surface";
      surface.setAttribute("aria-hidden", "true");
      const art = new Image();
      art.src = `assets/scenes/phase3a/${name}.webp`;
      art.alt = "";
      art.draggable = false;
      surface.append(art);
      if (name === "id" || name === "folder") {
        const raised = art.cloneNode();
        raised.src = `assets/scenes/phase3a/${name}-raised.webp`;
        raised.className = "object__raised";
        surface.append(raised);
      }
      if (name === "id") {
        const cover = document.createElement("span");
        cover.className = "object__photo-cover";
        surface.append(
          cover,
          document
            .querySelector(".concept-art--open > .concept-portrait--open")
            .cloneNode(true),
        );
      }
      await boundedDecode([...surface.querySelectorAll("img")]);
      return { object, surface, layer };
    }),
  );
  for (const { object, surface, layer } of prepared) {
    const [x, y, right, bottom] = layer.bounds;
    for (const [property, value] of Object.entries({
      left: x,
      top: y,
      width: right - x,
      height: bottom - y,
    }))
      object.style.setProperty(property, value + "px", "important");
    object.style.setProperty("--object-clip", layer.clip);
    object.style.setProperty("--object-x", x + "px");
    object.style.setProperty("--object-y", y + "px");
    object.classList.add("object--layered");
    const hit = document.createElement("span");
    hit.className = "object__hit";
    hit.setAttribute("aria-hidden", "true");
    object.prepend(surface, hit);
  }
  document.body.classList.remove("artwork-pending");
}
export function artworkFallback() {
  document.body.classList.remove("artwork-pending");
  document.body.classList.add("artwork-fallback");
  document.querySelector(".concept-art--open > img").src =
    "assets/scenes/open-concept.webp";
  const notice = document.getElementById("artworkNotice");
  notice.hidden = false;
  notice.textContent =
    "Some desk artwork could not load. Profile, projects and contact remain available from the navigation.";
}
