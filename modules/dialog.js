/** One dialog boundary; inner views replace content without nesting dialogs. */
export function createDialog(host, overlay, background) {
  let origin;
  const focusable = () =>
    [
      ...host.querySelectorAll(
        'button:not(:disabled),a[href],input,select,textarea,summary,[tabindex="0"]',
      ),
    ].filter(
      (el) =>
        el.getClientRects().length &&
        !el.closest("[inert]") &&
        !el.closest("details:not([open]) :not(summary)"),
    );
  function focusInitial(selector) {
    const target = selector && host.querySelector(selector);
    const heading = host.querySelector("h1,h2");
    const label =
      heading?.textContent ||
      host.querySelector("section[aria-label]")?.getAttribute("aria-label") ||
      "Portfolio details";
    host.setAttribute("aria-label", label);
    if (heading) heading.tabIndex = -1;
    (target || heading || host).focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (event) => {
    if (!overlay.classList.contains("is-visible") || event.key !== "Tab")
      return;
    const items = focusable();
    const first = items[0],
      last = items.at(-1);
    const active = document.activeElement;
    if (!items.length) {
      event.preventDefault();
      host.focus();
    } else if (
      event.shiftKey &&
      (active === first || !items.includes(active))
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (active === last || !items.includes(active))
    ) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener("focusin", (event) => {
    if (
      overlay.classList.contains("is-visible") &&
      !host.contains(event.target)
    )
      host.focus({ preventScroll: true });
  });
  return {
    open(selector, fallbackOrigin) {
      if (!overlay.classList.contains("is-visible")) {
        const active = document.activeElement;
        origin = active?.closest("#navDropdown")
          ? document.querySelector("#projectsToggle")
          : active;
        if ((!active || active === document.body) && fallbackOrigin)
          origin = fallbackOrigin;
      }
      for (const el of background) el.inert = true;
      overlay.classList.add("is-visible");
      overlay.setAttribute("aria-hidden", "false");
      focusInitial(selector);
    },
    close() {
      overlay.classList.remove("is-visible");
      overlay.setAttribute("aria-hidden", "true");
      for (const el of background) el.inert = false;
      if (
        origin?.isConnected &&
        !origin.disabled &&
        origin.getClientRects().length
      )
        origin.focus({ preventScroll: true });
      else
        background[0]
          ?.querySelector("button:not(:disabled),a[href]")
          ?.focus({ preventScroll: true });
    },
  };
}
