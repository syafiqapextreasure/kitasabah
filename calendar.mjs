import { audiences, esc, pillars } from "./common.mjs";

const months = Array.from({ length: 12 }, (_, i) =>
  new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(
    Date.UTC(2027, i, 1),
  ),
);
const shortPillars = [
  "Women",
  "Children & tech",
  "Youth & careers",
  "Community research",
  "Social innovation",
];
const pillarKeys = Object.keys(pillars);
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function calendar(programmes, q, now = new Date(), { path = "/", programmeDate = "" } = {}) {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const defaultMonth = today.startsWith("2027-")
    ? Number(today.slice(5, 7))
    : today < "2027-"
      ? 1
      : 12;
  const programmeMonth = /^2027-(0[1-9]|1[0-2])-\d{2}$/.test(programmeDate)
    ? Number(programmeDate.slice(5, 7)) : defaultMonth;
  const month = /^(?:[1-9]|1[0-2])$/.test(q.get("month") || "")
    ? Number(q.get("month"))
    : programmeMonth;
  const pillar = pillarKeys.includes(q.get("cal-pillar"))
    ? q.get("cal-pillar")
    : "";
  const audience = audiences.includes(q.get("cal-audience"))
    ? q.get("cal-audience")
    : "";
  // Retain directory/sample state independently of the calendar's controls.
  const base = new URLSearchParams(q);
  for (const key of ["month", "cal-pillar", "cal-audience"]) base.delete(key);
  const href = (m, includeFilters = true) => {
    const params = new URLSearchParams(base);
    params.set("month", m);
    if (includeFilters && pillar) params.set("cal-pillar", pillar);
    if (includeFilters && audience) params.set("cal-audience", audience);
    return path + "?" + params + "#programme-calendar";
  };
  const hiddenState = [...base].map(([key, value]) =>
    `<input type="hidden" name="${esc(key)}" value="${esc(value)}">`).join("");
  const name = months[month - 1],
    prefix = "2027-" + String(month).padStart(2, "0") + "-";
  const events = programmes
    .filter(
      (p) =>
        p.calendarDate?.startsWith(prefix) &&
        (!pillar || p.pillar === pillar) &&
        (!audience || p.audience === audience),
    )
    .sort(
      (a, b) =>
        a.calendarDate.localeCompare(b.calendarDate) ||
        a.title.localeCompare(b.title),
    );
  const first = (new Date(Date.UTC(2027, month - 1, 1)).getUTCDay() + 6) % 7,
    last = new Date(Date.UTC(2027, month, 0)).getUTCDate();
  const days = Array.from(
    { length: Math.ceil((first + last) / 7) * 7 },
    (_, i) => {
      const n = i - first + 1;
      if (n < 1 || n > last)
        return '<span class="cal-blank" aria-hidden="true"></span>';
      const date = prefix + String(n).padStart(2, "0"),
        entries = events.filter((p) => p.calendarDate === date);
      return entries.length
        ? '<a class="cal-day scheduled" href="#event-' +
            esc(entries[0].slug) +
            '" aria-label="' +
            n +
            " " +
            name +
            ", " +
            esc(entries.map((e) => e.title).join(", ")) +
            '">' +
            n +
            '<span class="cal-dots" aria-hidden="true">' +
            entries
              .slice(0, 3)
              .map(
                (e) =>
                  '<i class="tone-' + pillarKeys.indexOf(e.pillar) + '"></i>',
              )
              .join("") +
            "</span></a>"
        : '<span class="cal-day">' + n + "</span>";
    },
  ).join("");
  const choices = (values, selected) =>
    values
      .map(
        ([key, label]) =>
          '<option value="' +
          esc(key) +
          '"' +
          (key === selected ? " selected" : "") +
          ">" +
          esc(label) +
          "</option>",
      )
      .join("");
  const arrows = (m, label, content) =>
    m < 1 || m > 12
      ? '<span class="cal-arrow muted" aria-hidden="true">' +
        content +
        "</span>"
      : '<a data-cal-nav class="cal-arrow" href="' +
        esc(href(m)) +
        '" aria-label="' +
        label +
        '">' +
        content +
        "</a>";
  return `<section class="year-calendar" id="programme-calendar" aria-labelledby="calendar-title">
 <div class="cal-heading"><div><h2 id="calendar-title">2027 programme calendar</h2><p>Explore the year’s planned workshops and community sessions in Sabah. Proposed dates, venues and participation details are subject to confirmation.</p></div></div>
 <div class="cal-body"><nav class="cal-months" aria-label="Months of 2027">${months.map((m, i) => '<a data-cal-nav href="' + esc(href(i + 1)) + '" aria-label="' + m + ' 2027" ' + (i === month - 1 ? 'aria-current="date"' : "") + ">" + m.slice(0, 3) + "</a>").join("")}</nav>
 <form class="cal-filters" method="get" action="${esc(path)}#programme-calendar">${hiddenState}<input type="hidden" name="month" value="${month}"><label>Pillar<select name="cal-pillar"><option value="">All pillars</option>${choices(Object.entries(pillars), pillar)}</select></label><label>Audience<select name="cal-audience"><option value="">All audiences</option>${choices(
   audiences.map((a) => [a, a]),
   audience,
 )}</select></label><button type="submit">Apply filters</button></form>
 <div class="cal-layout"><div class="cal-sheet"><div class="cal-month-head"><h3 tabindex="-1">${name} <span>2027</span></h3><div>${arrows(month - 1, "Previous month", "‹")}${arrows(month + 1, "Next month", "›")}</div></div>
 <div class="cal-grid" aria-label="${name} calendar">${weekdays.map((d) => "<b>" + d + "</b>").join("")}${days}</div></div>
 <div class="cal-agenda"><h3>In ${name}</h3>${events.length ? events.map((e) => `<article id="event-${esc(e.slug)}"><time datetime="${e.calendarDate}"><small>${name.slice(0, 3)}</small><strong>${Number(e.calendarDate.slice(-2))}</strong></time><div><p class="cal-tag"><i class="tone-${pillarKeys.indexOf(e.pillar)}"></i>${esc(shortPillars[pillarKeys.indexOf(e.pillar)])} · ${esc(e.status)}</p><h4><a href="/programmes/${esc(e.slug)}/">${esc(e.title)} <span aria-hidden="true">↗</span></a></h4><p>${esc(e.audience)}</p></div></article>`).join("") : '<p>No programmes match this month and selection.</p><a data-cal-nav href="' + esc(href(month, false)) + '">Show all pillars and audiences</a>'}</div></div></div></section>`;
}
