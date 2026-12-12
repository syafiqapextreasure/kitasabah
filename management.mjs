import { esc, pillars, audiences, json } from "./common.mjs";
export const statusOf = (p) =>
  p.status === "Open" && p.deadline && Date.parse(p.deadline) <= Date.now()
    ? "Closed"
    : p.status;
export const isOpen = (p) => ["Upcoming", "Open"].includes(statusOf(p));
const displayDate = (p) =>
  [
    p.calendarDate &&
      new Intl.DateTimeFormat("en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(p.calendarDate)),
    p.dates,
  ]
    .filter(Boolean)
    .join(" · ");
const url = (p) => "/programmes/" + p.slug + "/";
export function listing(items, q) {
  const selected = items
    .filter(
      (p) =>
        (!q.get("pillar") || q.get("pillar") === p.pillar) &&
        (!q.get("audience") || q.get("audience") === p.audience),
    )
    .sort(
      (a, b) =>
        Number(isOpen(b)) - Number(isOpen(a)) ||
        Number(b.status === "Proposed") - Number(a.status === "Proposed") ||
        (a.calendarDate || "9999").localeCompare(b.calendarDate || "9999") ||
        a.title.localeCompare(b.title),
    );
  return (
    '<div class="office-results">' +
    (selected.length
      ? selected
          .map(
            (p) =>
              `<article><p class="listing-date">${esc(displayDate(p))} · ${esc(statusOf(p))}</p><h3><a href="${url(p)}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p><p>${esc(pillars[p.pillar])} · ${esc(p.audience)} · ${esc(p.location)}</p></article>`,
          )
          .join("")
      : '<p>No programmes match these filters. <a href="/programmes/">Clear filters</a></p>') +
    "</div>"
  );
}
export function programmePage(p) {
  const link =
    "/contact/?" +
    new URLSearchParams({ topic: "Programme enquiry", programme: p.title });
  const facts = {
    Pillar: pillars[p.pillar],
    Audience: p.audience,
    Location: p.location,
    Dates: displayDate(p),
    Language: p.language,
    Cost: p.cost,
    Availability: statusOf(p),
  };
  return `<article class="office public-programme"><nav aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/programmes/">Programmes</a></nav><h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><div class="office-grid"><section><h2>Programme overview</h2><p>${esc(p.description)}</p><h2>Who can take part</h2><p>${esc(p.eligibility)}</p>${p.results ? "<h2>Programme outcomes</h2><p>" + esc(p.results) + "</p>" : ""}</section><section><h2>Programme details</h2><dl>${Object.entries(
    facts,
  )
    .map(
      ([k, v]) =>
        "<dt>" + k + "</dt><dd>" + esc(v || "To be confirmed") + "</dd>",
    )
    .join(
      "",
    )}</dl>${p.deadline ? "<p>Registration deadline (Sabah time): " + esc(new Date(p.deadline).toLocaleString("en-GB", { timeZone: "Asia/Kuala_Lumpur" })) + "</p>" : ""}${statusOf(p) === "Open" && p.registration ? '<a class="action" href="' + esc(p.registration) + '">Register</a> ' : ""}<a class="action" href="${esc(link)}">Ask about this programme</a></section></div></article>`;
}
export { manage } from "./staff.mjs";
