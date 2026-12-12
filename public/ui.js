const menu = document.querySelector("[data-menu]");
if (menu) {
  const nav = document.getElementById(menu.getAttribute("aria-controls"));
  const set = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("open", open);
  };
  menu.addEventListener("click", () =>
    set(menu.getAttribute("aria-expanded") !== "true"),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      set(false);
      menu.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!nav?.contains(e.target) && !menu.contains(e.target)) set(false);
  });
}
const form = document.querySelector("[data-enquiry]");
if (form) {
  let key = crypto.randomUUID();
  form.addEventListener("input", () => {
    key = crypto.randomUUID();
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("[type=submit]");
    if (button.disabled) return;
    const feedback =
      form.querySelector("[data-feedback]") ||
      document.querySelector("[data-feedback]");
    button.disabled = true;
    form.setAttribute("aria-busy", "true");
    try {
      const values = Object.fromEntries(new FormData(form));
      values.requestId = key;
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok)
        throw Error(
          result.message || "Please check your entries and try again.",
        );
      feedback.textContent = result.message;
      form.reset();
      key = crypto.randomUUID();
    } catch (error) {
      feedback.textContent =
        error instanceof TypeError
          ? "Your message could not be delivered. Check your connection and try again."
          : error.message;
    } finally {
      button.disabled = false;
      form.removeAttribute("aria-busy");
      feedback.setAttribute("tabindex", "-1");
      feedback.focus();
    }
  });
}
