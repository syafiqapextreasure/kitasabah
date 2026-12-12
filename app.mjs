import { home, header, footer } from "./home.mjs";
import { calendar } from "./calendar.mjs";
import { malay, localiseBody } from "./language.mjs";
import { sharingPhoto } from "./sharing.mjs";
import { localizedProgramme } from "./programme-locales.mjs";
import { renderInterior, routes } from "./interiors.mjs";
import { esc, pillars, inboxOpen, retention, json, topics } from "./common.mjs";
import { manage, listing, programmePage, isOpen } from "./management.mjs";
export const meta = {
  "/": [
    "Sabah community NGO for skills, technology and opportunity",
    "KITA SABAH connects Sabahans with education, entrepreneurship, digital learning and community development programmes across Sabah, Malaysia.",
  ],
  "/about/": [
    "About KITA SABAH",
    "Learn about the purpose, vision and mission of this community-driven NGO serving Sabah.",
  ],
  "/pillars/": [
    "Our five community development pillars",
    "Explore women’s economic independence, children’s technology education, youth careers, community research and social innovation in Sabah.",
  ],
  "/programmes/": [
    "Community programmes in Sabah",
    "Browse Sabah community programmes by pillar and audience, or ask about opportunities in your district.",
  ],
  "/partner/": [
    "Partner with KITA SABAH",
    "Propose a collaboration in Sabah through workshops, skills training, community research or technology education.",
  ],
  "/contact/": [
    "Contact KITA SABAH",
    "Ask about a programme, propose a partnership or share a local community need in Sabah.",
  ],
  "/privacy/": [
    "Privacy Notice",
    "Find out what information the enquiry form collects, how it is used and how to contact KITA SABAH.",
  ],
  "/404/": [
    "Page not found",
    "Find the KITA SABAH homepage or browse community programmes.",
  ],
  "/programmes/digital-skills-workshop/": [
    "Digital skills workshop · Illustrative programme",
    "Preview the information a community programme will provide. This is an illustrative example.",
  ],
};
const summaries = [
  "Skills training, enterprise development and financial literacy for single mothers and women in Sabah.",
  "Digital literacy, AI awareness and technology education for school students in Sabah.",
  "Career guidance, vocational skills and employment readiness for young people in Sabah.",
  "Learn how community needs assessments can inform practical local programmes in Sabah.",
  "Explore social entrepreneurship, sustainable projects and technology-driven solutions in Sabah.",
];
Object.entries(pillars).forEach(
  ([id, title], i) =>
    (meta["/pillars/" + id + "/"] = [title + " in Sabah", summaries[i]]),
);
const example = "/programmes/digital-skills-workshop/";
const originFor = (env) =>
  new URL(env.SITE_ORIGIN || "https://www.kitasabah.com").origin;
const office = (env) => env.OFFICE.get(env.OFFICE.idFromName("kita-sabah"));
const publicPaths = () => [
  "/",
  ...routes.filter((p) => p !== "/404/" && p !== example),
];
function htmlPage(path, env, body, title, description, noindex, status, language, requestUrl, programme) {
  const isMalay = language === "ms";
  const translate = isMalay ? malay : value => value;
  title = translate(title);
  description = translate(description);
  const prefix = isMalay ? "/ms" : "";
  const locale = isMalay ? "ms-MY" : "en-MY";
  const origin = originFor(env),
    url = origin + prefix + path,
    t = title + " | KITA SABAH";
  const image = requestUrl.origin + "/share/" + sharingPhoto(path, programme) + ".jpg";
  const org = {
    "@type": "NGO",
    "@id": origin + "/#organisation",
    name: "KITA SABAH",
    url: origin + "/",
    logo: origin + "/brand/logo.svg",
    areaServed: { "@type": "AdministrativeArea", name: "Sabah, Malaysia" },
  };
  const page = {
    "@type":
      path === "/contact/"
        ? "ContactPage"
        : path === "/about/"
          ? "AboutPage"
          : "WebPage",
    "@id": url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": origin + "/#website" },
  };
  const graph = [
    org,
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      url: origin + "/",
      name: "KITA SABAH",
      publisher: { "@id": org["@id"] },
    },
    page,
  ];
  if (path !== "/" && status === 200) {
    let pieces = path.split("/").filter(Boolean);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: translate("Home"), item: origin + prefix + "/" },
        ...pieces.map((_, i) => {
          let href = "/" + pieces.slice(0, i + 1).join("/") + "/";
          return {
            "@type": "ListItem",
            position: i + 2,
            name:
              i === pieces.length - 1 ? title : translate(meta[href]?.[0] || pieces[i]),
            item: origin + prefix + href,
          };
        }),
      ],
    });
  }
  const response = new Response(
    `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-image-preview:large"}"><link rel="canonical" href="${esc(url)}"><link rel="alternate" hreflang="en-MY" href="${esc(origin + path)}"><link rel="alternate" hreflang="ms-MY" href="${esc(origin + "/ms" + path)}"><link rel="alternate" hreflang="x-default" href="${esc(origin + path)}"><meta property="og:type" content="website"><meta property="og:locale" content="${isMalay ? "ms_MY" : "en_MY"}"><meta property="og:site_name" content="KITA SABAH"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(requestUrl.origin + prefix + path)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:image" content="${esc(image)}"><meta name="twitter:image:alt" content="${esc(title)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.png"><link rel="preload" href="/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/base.css"><link rel="stylesheet" href="/site.css">${body.includes('id="programme-calendar"') ? '<link rel="stylesheet" href="/calendar.css"><script type="module" src="/calendar.js"></script>' : ""}${path !== "/" ? '<link rel="stylesheet" href="/interiors.css">' : ""}<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script><script type="module" src="/ui.js"></script></head><body>${header(path, language, requestUrl.search)}<main id="main" tabindex="-1">${body}</main>${footer()}</body></html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Language": locale,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Content-Security-Policy":
          "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      },
    },
  );
  return isMalay ? localiseBody(response) : response;
}
async function enquiry(request, env, isMalay = false) {
  const result = (data, status) => json({message: isMalay ? malay(data.message) : data.message}, status);
  if (request.method !== "POST")
    return result({ message: "Please use the enquiry form." }, 405);
  if (!inboxOpen(env))
    return result({ message: "The enquiry service has not opened yet." }, 503);
  if (request.headers.get("Origin") !== new URL(request.url).origin)
    return result(
      { message: "Please use the enquiry form on this website." },
      403,
    );
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  if (env.FORM_LIMIT && !(await env.FORM_LIMIT.limit({ key: ip })).success)
    return result({ message: "Please wait a minute before trying again." }, 429);
  const raw = await request.text();
  if (raw.length > 15000)
    return result({ message: "Please shorten your message." }, 413);
  const asJson = request.headers
    .get("Content-Type")
    ?.includes("application/json");
  let data;
  try {
    data = asJson
      ? JSON.parse(raw)
      : Object.fromEntries(new URLSearchParams(raw));
  } catch {
    return result({ message: "Invalid form data." }, 400);
  }
  if (!data || typeof data !== "object")
    return result({ message: "Invalid form data." }, 400);
  const fields = {};
  for (const [k, max] of Object.entries({
    topic: 40,
    email: 254,
    message: 5000,
    context: 200,
    name: 120,
    organisation: 180,
  })) {
    const val = data[k] ?? "";
    if (typeof val !== "string" || val.length > max)
      return result({ message: "Check the " + k + " field." }, 422);
    fields[k] = val.trim();
  }
  if (
    !topics.includes(fields.topic) ||
    !fields.message ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(fields.email)
  )
    return result(
      { message: "Enter a topic, a valid reply email and a message." },
      422,
    );
  const key = data.requestId || crypto.randomUUID();
  if (typeof key !== "string" || !/^[-a-f0-9]{36}$/i.test(key))
    return result({ message: "Reload the form and try again." }, 422);
  if (!(await office(env).receive(key, fields, retention(env))))
    return result(
      { message: "Please refresh and submit your edited message." },
      409,
    );
  return asJson
    ? result({
        message: "Thank you. Your enquiry has reached the KITA SABAH team.",
      })
    : Response.redirect(new URL((isMalay ? "/ms" : "") + "/contact/?received=1", request.url), 303);
}
export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.pathname === "/ms") { u.pathname = "/ms/"; return Response.redirect(u,308); }
    const isMalay = u.pathname.startsWith("/ms/");
    let path = isMalay ? u.pathname.slice(3) : u.pathname;
    if (path === "/api/enquiry") return enquiry(request, env, isMalay);
    if (!isMalay && path.startsWith("/manage/")) return manage(request, env, office(env));
    if (!["GET", "HEAD"].includes(request.method))
      return new Response("Method not allowed", { status: 405 });
    if (
      path.endsWith(".html") ||
      (!path.endsWith("/") && !path.split("/").at(-1).includes("."))
    ) {
      u.pathname =
        (isMalay ? "/ms" : "") + path.replace(/(?:\/index)?\.html$/, "").replace(/\/$/, "") + "/";
      return Response.redirect(u, 308);
    }
    if (path === "/robots.txt")
      return new Response(
        "User-agent: *\nAllow: /\nDisallow: /manage/\nDisallow: /api/\nSitemap: " +
          originFor(env) +
          "/sitemap.xml\n",
        { headers: { "Content-Type": "text/plain" } },
      );
    const docs = await office(env).live();
    const published = docs.filter((d) => d.type === "programme");
    const programmes = isMalay ? published.map(localizedProgramme) : published;
    if (path === "/sitemap.xml") {
      const urls = [
        ...publicPaths(),
        ...programmes.map((p) => "/programmes/" + p.slug + "/"),
      ];
      return new Response(
        '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          urls
            .flatMap((p) => ["", "/ms"].map(prefix => "<url><loc>" + esc(originFor(env) + prefix + p) + "</loc></url>"))
            .join("") +
          "</urlset>",
        { headers: { "Content-Type": "application/xml" } },
      );
    }
    const live = {
      programmes,
      retentionDays: retention(env),
      contactEmail: env.PUBLIC_CONTACT_EMAIL,
      enquiriesOpen: inboxOpen(env),
    };
    const pillar = path.split("/")[2];
    const detail = programmes.find(
      (p) => path === "/programmes/" + p.slug + "/",
    );
    const pillarRecord = docs.find((d) => d.id === "pillar:" + pillar);
    live.pillarIntro = (isMalay && pillarRecord?.introMs) || pillarRecord?.intro;
    if (programmes.length)
      live.directoryHtml = listing(programmes, u.searchParams);
    const related = programmes.filter(
      (d) => d.pillar === pillar && (isOpen(d) || d.status === "Proposed"),
    );
    if (related.length)
      live.relatedHtml = listing(related, new URLSearchParams());
    let body =
      path === "/"
        ? home() + calendar(programmes, u.searchParams, new Date(), { path })
        : detail
          ? programmePage(detail)
          : renderInterior(path, u.searchParams, live);
    // Sample detail variants live at /programmes/?preview=1&example=…;
    // add the calendar only after a valid directory or detail body exists.
    if (body && (path === "/programmes/" || detail || path === example))
      body += calendar(programmes, u.searchParams, new Date(), {
        path,
        programmeDate: detail?.calendarDate || "",
      });
    const missing = !body || path === "/404/";
    if (missing) {
      path = "/404/";
      body = renderInterior(path, u.searchParams, live);
    }
    if (path === "/contact/" && u.searchParams.has("received"))
      body =
        '<p class="office" role="status">Thank you. Your enquiry has reached our team.</p>' +
        body;
    const [title, desc] = detail ? [detail.title, detail.summary] : meta[path];
    const response = htmlPage(
      path,
      env,
      body,
      title,
      desc,
      missing || path === example || !!u.search,
      missing ? 404 : 200,
      isMalay ? "ms" : "en",
      u,
      detail,
    );
    return request.method === "HEAD" ? new Response(null, response) : response;
  },
};
