function setImageState(image) {
  image.dataset.imageState = image.complete
    ? image.naturalWidth > 0
      ? "loaded"
      : "error"
    : "loading";
}

for (const image of document.images) {
  image.addEventListener("load", () => setImageState(image));
  image.addEventListener("error", () => setImageState(image));
  setImageState(image);
}

function capitalizeOptions(root) {
  for (const option of root.querySelectorAll("select option")) {
    option.label = option.label.replace(
      /(^|[\s(/-])(\p{Ll})/gu,
      (_, lead, first) => lead + first.toLocaleUpperCase("en-MY"),
    );
  }
}

capitalizeOptions(document);

// The calendar can replace its own markup without navigating to a new page.
const calendarParent = document.getElementById("programme-calendar")?.parentElement;
if (calendarParent) {
  const observer = new MutationObserver((changes) => {
    for (const change of changes) {
      for (const node of change.addedNodes) {
        if (node.id === "programme-calendar") capitalizeOptions(node);
      }
    }
  });
  observer.observe(calendarParent, { childList: true });
}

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
