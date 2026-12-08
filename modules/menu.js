export function enhanceMenu(wrap, toggle, close) {
  const items = () => [...wrap.querySelectorAll('[role="menuitem"]')];
  toggle.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      wrap.classList.add("is-active");
      toggle.setAttribute("aria-expanded", "true");
      (event.key === "ArrowDown" ? items()[0] : items().at(-1)).focus();
    }
  });
  wrap.addEventListener("keydown", (event) => {
    if (event.target === toggle) return;
    const list = items(),
      index = list.indexOf(document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
      toggle.focus();
    }
    if (event.key === "Tab") close();
    if (index < 0) return;
    const next = {
      ArrowDown: (index + 1) % list.length,
      ArrowUp: (index - 1 + list.length) % list.length,
      Home: 0,
      End: list.length - 1,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      list[next].focus();
    }
  });
}
