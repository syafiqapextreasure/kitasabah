import { esc, pillars, audiences } from "./common.mjs";
import { localizedProgramme, malayProgrammeFields } from "./programme-locales.mjs";
import { malay } from "./language.mjs";
import { programmePage } from "./management.mjs";

async function roleOf(request, env) {
  const h = request.headers.get("Authorization") || "";
  if (!h.startsWith("Basic ")) return null;
  let cred;
  try {
    cred = atob(h.slice(6));
  } catch {
    return null;
  }
  const i = cred.indexOf(":");
  if (i < 0) return null;
  const name = cred.slice(0, i),
    secret =
      name === "publisher"
        ? env.PUBLISHER_PASSWORD
        : name === "editor"
          ? env.EDITOR_PASSWORD
          : null;
  if (!secret) return null;
  const hash = (value) =>
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  const [a, b] = await Promise.all([hash(secret), hash(cred.slice(i + 1))]);
  return crypto.subtle.timingSafeEqual(a, b) ? name : null;
}
const safety = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy":
    "default-src 'self'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
function page(body, status = 200) {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KITA SABAH staff office</title><link rel="stylesheet" href="/base.css"></head><body><main class="office"><nav><a href="/">KITA SABAH</a> · <a href="/manage/">Staff office</a></nav>' +
      body +
      "</main></body></html>",
    {
      status,
      headers: { ...safety, "Content-Type": "text/html; charset=utf-8" },
    },
  );
}
const labels = {
  slug: "URL slug",
  title: "Programme name",
  summary: "Short summary",
  pillar: "Pillar",
  audience: "Audience",
  description: "Programme overview",
  activities: "Learning activities (one per line)",
  takeaways: "Takeaways (one per line)",
  eligibility: "Who can take part",
  status: "Availability",
  location: "District, venue or online format",
  dates: "Dates",
  calendarDate: "Calendar date (Sabah local date)",
  language: "Language",
  cost: "Cost",
  deadline: "Registration deadline in Sabah time",
  registration: "Registration link (HTTPS)",
  results: "Verified outcomes and reporting period",
};
const required = [
  "slug",
  "title",
  "summary",
  "pillar",
  "audience",
  "description",
  "eligibility",
  "status",
];
const options = {
  pillar: Object.keys(pillars),
  audience: audiences,
  status: ["Upcoming", "Open", "Proposed", "Closed", "Completed"],
};
const longFields = ["description", "activities", "takeaways", "results", "eligibility"];
function field(key, p, id, malay = false) {
  const value = (malay ? p.ms?.[key] : p[key]) ?? "";
  const name = malay ? "ms." + key : key;
  let control;
  const attrs =
    ' name="' + name + '" ' + (malay ? 'lang="ms-MY" ' : required.includes(key) ? "required " : "");
  if (options[key])
    control =
      "<select" +
      attrs +
      ">" +
      options[key]
        .map(
          (v) =>
            '<option value="' +
            esc(v) +
            '"' +
            (v === value ? " selected" : "") +
            ">" +
            esc(key === "pillar" ? pillars[v] : v) +
            "</option>",
        )
        .join("") +
      "</select>";
  else if (longFields.includes(key))
    control =
      "<textarea" +
      attrs +
      ' maxlength="4000" rows="3">' +
      esc(value) +
      "</textarea>";
  else {
    let val = value;
    if (key === "deadline" && value)
      val = new Date(Date.parse(value) + 8 * 3600000)
        .toISOString()
        .slice(0, 16);
    control =
      "<input" +
      attrs +
      ' type="' +
      (key === "deadline"
        ? "datetime-local"
        : key === "calendarDate"
          ? "date"
          : key === "registration"
            ? "url"
            : "text") +
      '" value="' +
      esc(val) +
      '" maxlength="500" ' +
      (key === "slug" && id ? "readonly" : "") +
      ">";
  }
  return "<label>" + labels[key] + control + "</label>";
}
function actions(role) {
  return (
    '<p><button name="action" value="draft">Save draft</button> ' +
    (role === "publisher"
      ? '<button name="action" value="publish">Publish</button> <button name="action" value="withdraw">Withdraw</button>'
      : "") +
    "</p>"
  );
}
export async function manage(request, env, office) {
  const role = await roleOf(request, env);
  if (!role)
    return new Response("Staff sign-in required.", {
      status: 401,
      headers: {
        ...safety,
        "WWW-Authenticate": 'Basic realm="KITA SABAH staff", charset="UTF-8"',
      },
    });
  const u = new URL(request.url);
  if (request.method === "POST") {
    if (request.headers.get("Origin") !== u.origin)
      return page("Open the staff form on this site.", 403);
    if (
      !(request.headers.get("Content-Type") || "").startsWith(
        "application/x-www-form-urlencoded",
      )
    )
      return page("Submit the staff form.", 415);
    const text = await request.text();
    if (text.length > 100000) return page("Shorten this record.", 413);
    const data = Object.fromEntries(new URLSearchParams(text));
    const englishLength = text.split("&").filter(pair => !pair.startsWith("ms.") && !pair.startsWith("introMs=")).join("&").length;
    if (englishLength > 50000) return page("Shorten this record.", 413);
    const action = data.action;
    if (
      !["draft", "publish", "withdraw"].includes(action) ||
      (role !== "publisher" && action !== "draft")
    )
      return page("Publisher access is required.", 403);
    let record;
    if (data.type === "pillar") {
      if (
        !Object.hasOwn(pillars, data.slug) ||
        !data.intro?.trim() ||
        data.intro.length > 700 || (data.introMs?.length || 0) > 700
      )
        return page("Choose a pillar and enter a short introduction.", 422);
      record = {
        id: "pillar:" + data.slug,
        type: "pillar",
        intro: data.intro.trim(),
        ...(Object.hasOwn(data, "introMs") ? { introMs: data.introMs.trim() } : {}),
      };
    } else {
      record = { type: "programme" };
      for (const key of Object.keys(labels))
        record[key] = (data[key] || "").trim();
      for (const key of malayProgrammeFields) {
        const name = "ms." + key;
        if (!Object.hasOwn(data, name)) continue;
        const value = data[name].trim();
        if (value.length > (longFields.includes(key) ? 4000 : 500))
          return page("Shorten the Malay text for " + esc(labels[key]) + ".", 422);
        (record.ms ??= {})[key] = value;
      }
      if (
        record.calendarDate &&
        (!/^\d{4}-\d{2}-\d{2}$/.test(record.calendarDate) ||
          !Number.isFinite(Date.parse(record.calendarDate)) ||
          new Date(record.calendarDate).toISOString().slice(0, 10) !==
            record.calendarDate)
      )
        return page("Choose a valid calendar date.", 422);
      if (
        required.some((k) => !record[k]) ||
        !/^([a-z0-9]+-)*[a-z0-9]+$/.test(record.slug) ||
        record.slug.length > 80 ||
        record.slug === "digital-skills-workshop" ||
        Object.keys(options).some((k) => !options[k].includes(record[k]))
      )
        return page("Check the URL slug and required programme fields.", 422);
      if (record.registration) {
        try {
          if (new URL(record.registration).protocol !== "https:") throw Error();
        } catch {
          return page("Enter an HTTPS registration URL.", 422);
        }
      }
      if (record.deadline) {
        const ms = Date.parse(record.deadline + ":00+08:00");
        if (!Number.isFinite(ms)) return page("Check the deadline.", 422);
        record.deadline = new Date(ms).toISOString();
      }
      record.id = "programme:" + record.slug;
    }
    if (!(await office.save(record, Number(data.version), action)))
      return page(
        "Another edit was saved first. Reopen the latest version before saving.",
        409,
      );
    return Response.redirect(
      u.origin + "/manage/?edit=" + encodeURIComponent(record.id),
      303,
    );
  }
  if (request.method !== "GET") return page("Method not allowed.", 405);
  const drafts = await office.drafts(),
    id = u.searchParams.get("edit"),
    existing = drafts.find((d) => d.id === id);
  if (u.searchParams.has("inbox")) {
    if (role !== "publisher") return page("Publisher access is required.", 403);
    const mail = await office.inbox();
    return page(
      "<h1>Enquiry inbox</h1>" +
        (!mail.length
          ? "<p>No enquiries received.</p>"
          : mail
              .map((row) => {
                const m = JSON.parse(row.payload);
                return (
                  "<article><h2>" +
                  esc(m.topic) +
                  "</h2><p>" +
                  esc(new Date(row.received).toISOString()) +
                  " · " +
                  esc(m.email) +
                  "</p><p>" +
                  esc(
                    [m.name, m.organisation, m.context]
                      .filter(Boolean)
                      .join(" · "),
                  ) +
                  "</p><pre>" +
                  esc(m.message) +
                  "</pre></article>"
                );
              })
              .join("")),
    );
  }
  if (id) {
    const v =
      '<input type="hidden" name="version" value="' +
      (existing?.version || 0) +
      '">';
    if (id.startsWith("pillar:")) {
      const slug = id.slice(7);
      if (!Object.hasOwn(pillars, slug)) return page("Unknown pillar", 404);
      return page(
        "<h1>" +
          esc(pillars[slug]) +
          '</h1><form method="post">' +
          v +
          '<input type="hidden" name="type" value="pillar"><input type="hidden" name="slug" value="' +
          slug +
          '"><label>Introduction<textarea name="intro" maxlength="700" required>' +
          esc(existing?.draft.intro) +
          '</textarea></label><label>Malay introduction (optional)<textarea lang="ms-MY" name="introMs" maxlength="700">' +
          esc(existing?.draft.introMs) +
          "</textarea></label>" +
          actions(role) +
          "</form>",
      );
    }
    if (id !== "new" && !existing) return page("Record not found.", 404);
    if (existing && u.searchParams.has("preview")) {
      let display = existing.draft;
      if (u.searchParams.get("preview") === "ms") {
        display = { ...localizedProgramme(existing.draft) };
        for (const key of malayProgrammeFields) {
          if (display[key] && !existing.draft.ms?.[key]) display[key] = malay(display[key]);
        }
      }
      return page("<p>Private draft preview</p>" + programmePage(display));
    }
    return page(
      "<h1>" +
        esc(existing?.draft.title || "New programme") +
        "</h1>" +
        (existing
          ? '<p><a href="?edit=' +
            encodeURIComponent(id) +
            '&amp;preview=1">Preview saved draft</a> · <a href="?edit=' +
            encodeURIComponent(id) +
            '&amp;preview=ms">Preview Malay copy</a></p>'
          : "") +
        '<form method="post">' +
        v +
        '<div class="office-grid">' +
        Object.keys(labels)
          .map((k) => field(k, existing?.draft || {}, existing?.id))
          .join("") +
        '</div><details><summary>Malay programme copy (optional)</summary><p>Fill in the fields you want to override on the Malay site. Leave a field blank to use the existing site translation or English copy.</p><div class="office-grid">' +
        malayProgrammeFields.map(key => field(key, existing?.draft || {}, existing?.id, true)).join("") +
        "</div></details>" +
        actions(role) +
        "</form>",
    );
  }
  return page(
    "<h1>Staff office</h1><p>Signed in as " +
      esc(role) +
      '</p><p><a href="?edit=new">Create programme</a> ' +
      (role === "publisher"
        ? ' · <a href="?inbox=1">Open enquiry inbox</a>'
        : "") +
      "</p><h2>Programmes</h2><ul>" +
      drafts
        .filter((d) => d.draft.type === "programme")
        .map(
          (d) =>
            '<li><a href="?edit=' +
            encodeURIComponent(d.id) +
            '">' +
            esc(d.draft.title) +
            "</a> · " +
            (d.visible ? "Published" : "Draft") +
            "</li>",
        )
        .join("") +
      "</ul><h2>Pillar introductions</h2><ul>" +
      Object.entries(pillars)
        .map(
          ([k, v]) =>
            '<li><a href="?edit=pillar:' + k + '">' + esc(v) + "</a></li>",
        )
        .join("") +
      "</ul>",
  );
}
