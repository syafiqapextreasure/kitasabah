// Links and filters work as ordinary GETs. Enhance month changes in place
// while retaining a shareable URL and the reader's scroll position.
let pending;
async function changeMonth(url, focusType) {
  pending?.abort();
  const current = document.getElementById("programme-calendar");
  const controller = new AbortController();
  pending = controller;
  current.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "text/html" },
    });
    if (!response.ok) throw Error();
    const next = new DOMParser()
      .parseFromString(await response.text(), "text/html")
      .getElementById("programme-calendar");
    if (!next) throw Error();
    if (controller.signal.aborted) return;
    current.replaceWith(next);
    next.classList.add("cal-swap");
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event("calendar:navigate"));
    const focus =
      focusType === "filters"
        ? next.querySelector("button[type=submit]")
        : next.querySelector(".cal-month-head h3");
    focus?.focus({ preventScroll: true });
  } catch (error) {
    if (!controller.signal.aborted) location.assign(url);
  } finally {
    current.removeAttribute("aria-busy");
  }
}
document.addEventListener("click", (e) => {
  const a = e.target.closest?.("[data-cal-nav]");
  if (!a || e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey)
    return;
  e.preventDefault();
  changeMonth(a.href, "month");
});
document.addEventListener("submit", (e) => {
  if (!e.target.matches(".cal-filters")) return;
  e.preventDefault();
  const url = new URL(e.target.action);
  url.search = new URLSearchParams(new FormData(e.target));
  changeMonth(url.href, "filters");
});
