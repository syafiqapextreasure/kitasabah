import { audiences } from "./common.mjs";
const pillars = [
  [
    "Women Empowerment",
    "women-empowerment",
    "women",
    "Supporting single mothers and women in Sabah to earn independently through skills and enterprise.",
    "Skills, enterprise and financial independence.",
    [
      [
        "Support for single mothers",
        "Practical support and opportunities to help single mothers build stable livelihoods.",
      ],
      [
        "Women’s entrepreneurship",
        "Guidance, tools and a supportive environment to start and grow small businesses.",
      ],
      [
        "Financial literacy",
        "Build confidence in managing money, planning for needs and growing income.",
      ],
      [
        "Skills and economic independence",
        "Relevant skills and enterprise support to improve income opportunities and independence.",
      ],
    ],
  ],
  [
    "Children & Technology",
    "children-technology",
    "children",
    "Supporting school students and children in creative, safe, practical digital learning.",
    "Digital literacy, AI awareness and creative learning.",
    [
      [
        "Digital literacy",
        "Build everyday digital skills for learning, creativity and life.",
      ],
      [
        "Technology education",
        "Explore and use technology in practical, hands-on ways.",
      ],
      [
        "AI awareness and learning",
        "Introduce AI in a simple, safe and age-appropriate way.",
      ],
      [
        "Children’s talent development",
        "Nurture curiosity, creativity and problem-solving through technology.",
      ],
    ],
  ],
  [
    "Youth & Career Development",
    "youth-career-development",
    "youth",
    "Supporting youth and people seeking employment with the skills, guidance and opportunities to build their future.",
    "Career guidance, vocational skills and work readiness.",
    [
      [
        "Career guidance",
        "Help people explore career options and make informed next steps.",
      ],
      [
        "Professional skills",
        "Build practical, workplace-ready skills for real opportunities.",
      ],
      [
        "Employment readiness",
        "Strengthen confidence, work habits and job search skills.",
      ],
      [
        "Technical and vocational education",
        "Grow hands-on skills and clearer paths for diverse career pathways.",
      ],
    ],
  ],
  [
    "Sabah Community Research & Solutions",
    "community-research-solutions",
    "research",
    "Listen to rural and underserved communities to understand the challenges they prioritise.",
    "Listen to local needs and develop practical responses.",
    [
      [
        "Identifying local challenges",
        "Understand the real issues and priorities from the community’s perspective.",
      ],
      [
        "Community needs assessment",
        "Gather local input to get a clearer picture of needs and opportunities.",
      ],
      [
        "Social development initiatives",
        "Explore practical, community-led responses to local challenges.",
      ],
      [
        "Inclusive community programmes",
        "Encourage participation from all groups so no one is left behind.",
      ],
    ],
  ],
  [
    "Community Innovation & Social Development",
    "community-innovation-development",
    "innovation",
    "We work with neighbours, small entrepreneurs and partners to develop sustainable ideas together.",
    "Build sustainable solutions together.",
    [
      [
        "Social entrepreneurship",
        "Support practical, community-led ideas that make local opportunities.",
      ],
      [
        "Technology-driven solutions",
        "Use appropriate technology to serve community needs.",
      ],
      [
        "Community collaboration",
        "Bring together people, skills and resources for shared impact.",
      ],
      [
        "Sustainable development",
        "Develop solutions that are practical, inclusive and long-lasting.",
      ],
    ],
  ],
];
const detailPath = "/programmes/digital-skills-workshop/";
const pillarPath = (p) => "/pillars/" + p[1] + "/";
export const routes = [
  "/about/",
  "/pillars/",
  ...pillars.map(pillarPath),
  "/programmes/",
  detailPath,
  "/partner/",
  "/contact/",
  "/privacy/",
  "/404/",
];
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const photoSizes = {
  about: [779, 315],
  children: [762, 424],
  contact: [836, 322],
  directory: [751, 254],
  innovation: [728, 311],
  partner: [832, 354],
  pillars: [888, 323],
  privacy: [378, 322],
  research: [774, 486],
  row0: [529, 165],
  row1: [529, 176],
  row2: [529, 170],
  row3: [529, 182],
  row4: [529, 188],
  sample0: [202, 80],
  sample1: [202, 80],
  sample2: [202, 78],
  serve: [698, 260],
  women: [774, 412],
  workshop: [779, 260],
  youth: [796, 412],
};
const extraWidePhotos = new Set(["about", "serve", "pillars", "workshop"]);

function img(file, alt = "", cls = "") {
  const attrs = `class="${cls}" alt="${esc(alt)}" decoding="async"`;
  if (/^(?:i\d\d|(?:approach|audience|detail|mission|partner|tell)\d|leaves|sprout)$/.test(file)) {
    return `<img ${attrs} src="/art/${file}.svg">`;
  }

  const dimensions = photoSizes[file];
  if (!dimensions) return `<img ${attrs} src="/art/${file}.webp">`;

  const [width, height] = dimensions;
  const sample = /^sample\d$/.test(file);
  const row = /^row\d$/.test(file);
  const supporting = file === "privacy" || sample || row;
  const widths = supporting ? [360, 720, 1200] : [480, 960, 1600];
  if (extraWidePhotos.has(file)) widths.push(1920);
  const sizes = sample
    ? "(max-width: 600px) 92vw, 22vw"
    : supporting
      ? "(max-width: 800px) 92vw, 34vw"
      : "(max-width: 800px) 92vw, 57vw";
  const srcset = widths
    .map((candidate) => `/art/${file}-${candidate}.webp ${candidate}w`)
    .join(", ");
  const loading = supporting || file === "serve" ? ' loading="lazy"' : "";
  return `<img ${attrs} src="/art/${file}-${widths[1]}.webp" srcset="${srcset}" sizes="${sizes}" width="${width}" height="${height}"${loading}>`;
}
const button = (label, url, outline = false) =>
  `<a class="btn${outline ? " outline" : ""}" href="${esc(url)}">${esc(label)} <span aria-hidden="true">→</span></a>`;
const enquiry = (topic = "General enquiry", data = {}) =>
  "/contact/?" + new URLSearchParams({ topic, ...data });
const crumb = (name, parent) =>
  `<nav class="icrumb" aria-label="Breadcrumb"><a href="/">Home</a> › ${parent ? '<a href="' + parent[1] + '">' + parent[0] + "</a> › " : ""}<span aria-current="page">${esc(name)}</span></nav>`;
const hero = (name, desc, photo, tag = "") =>
  `<section class="ihero"><div>${tag ? '<span class="itag">' + tag + "</span>" : ""}<h1>${esc(name)}</h1><p>${esc(desc)}</p></div>${img(photo, "", "iphoto")}</section>`;
const panel = (title, desc, buttons, light = false) =>
  `<section class="icall ${light ? "ilight" : ""}"><div><h2>${title}</h2><p>${desc}</p></div><div class="iactions">${buttons}</div></section>`;
function focus(items, icons, title = "Areas of focus") {
  return `<section class="ifocus"><h2>${title}</h2><div class="ifocus-grid">${items.map(([name, desc], i) => `<article>${img(icons + i)}<div><h3>${name}</h3><p>${desc}</p></div></article>`).join("")}</div></section>`;
}
function pillar(p, i, live) {
  const [name, , photo, desc, , items] = p,
    ask = button(
      "Ask about this pillar",
      enquiry("Programme enquiry", { pillar: name }),
    );
  const ctas =
    i === 3
      ? button(
          "Share a community need",
          enquiry("Community need", { pillar: name }),
        ) + ask
      : i === 4
        ? button(
            "Propose a collaboration",
            enquiry("Partnership", { pillar: name }),
          ) + ask
        : ask;
  return (
    crumb(name, ["Our Pillars", "/pillars/"]) +
    hero(name, live.pillarIntro || desc, photo, "Our pillars") +
    focus(items, "i" + i) +
    `<section class="irelated"><div><h2>Related programmes</h2>${live.relatedHtml || "<p>No current programmes listed for this pillar.</p>"}</div>${button("Browse programmes", "/programmes/?pillar=" + p[1])}</section>` +
    panel(
      [
        "Have a question or an idea?",
        "Have a question about this pillar?",
        "Have a question or idea?",
        "Share a community need",
        "Make an enquiry",
      ][i],
      [
        "Ask us about this pillar and how you can be involved.",
        "A parent, guardian or teacher can ask on behalf of a child. Tell us what you would like to know or explore.",
        "Tell us about a need or opportunity related to Youth & Career Development.",
        "Tell us about a local challenge or opportunity in your area. Your input helps shape our efforts.",
        "Interested in working together on a community innovation or social development idea? Let’s explore it together.",
      ][i],
      ctas,
    )
  );
}
function overview() {
  return (
    crumb("Our Pillars") +
    hero(
      "Our five pillars",
      "We connect Sabah communities to opportunities across our five pillars, from skills and learning to research, innovation and community development.",
      "pillars",
    ) +
    `<div class="irows">${pillars.map((p, i) => `<a class="irow" href="${pillarPath(p)}">${img("row" + i)}<div><h2>${p[0]}</h2><p>${p[4]}</p></div><span aria-hidden="true">→</span></a>`).join("")}</div>` +
    panel(
      "Find a programme",
      "Explore opportunities across our five pillars for individuals, communities and organisations.",
      button("Browse programmes", "/programmes/"),
    )
  );
}
function about() {
  const missions = [
    "Empower women and single mothers through skills and enterprise.",
    "Teach children and young people digital skills.",
    "Prepare youth for work.",
    "Research local challenges and develop practical solutions.",
    "Build partnerships across government, business, education and international organisations.",
  ];
  const audiences = [
    "Women and single mothers",
    "Low-income families",
    "Children and students",
    "Rural and underserved communities",
    "Youth and unemployed people",
    "Small and aspiring entrepreneurs",
  ];
  return (
    crumb("About Us") +
    `<h1>About KITA SABAH</h1><div class="iabout-intro">${img("about", "Community members in conversation", "iphoto")}<p>A community-driven NGO connecting Sabahans to knowledge, technology, education and economic opportunity.</p></div><div class="itwo"><article class="icall"><div><h2>Our purpose</h2><p>Strengthen people, knowledge, opportunity and innovation for Sabah communities.</p></div></article><article class="ifocus"><h2>Our vision</h2><p>To build an inclusive, knowledgeable, technologically capable and economically resilient Sabah society.</p></article></div><section class="about-mission" aria-labelledby="mission-heading">
      <div class="about-mission-photo">${img("serve", "Participants working together", "iphoto")}<h2 id="mission-heading">Our mission</h2></div>
      <ul>${missions.map((m, i) => `<li>${img("mission" + i)}<span>${esc(m)}</span></li>`).join("")}</ul>
    </section>
    <section class="about-audiences" aria-labelledby="audiences-heading">
      <h2 id="audiences-heading">Who we serve</h2>
      <ul>${audiences.map((a, i) => `<li>${img("audience" + i)}<span>${esc(a)}</span></li>`).join("")}</ul>
    </section><section class="icall iapproach"><h2>Our approach</h2>${["Knowledge", "Technology", "Aspiration"].map((a, i) => `<a href="${pillarPath(pillars[[0, 1, 2][i]])}">${img("approach" + i)}<strong>${a}</strong><span>${["Education and lifelong learning", "Digital skills for everyday life", "Confidence to shape a better future"][i]}</span></a>`).join("")}</section>` +
    `<section class="about-commitment" aria-labelledby="commitment-heading">
      <div><h2 id="commitment-heading">A commitment to collaboration and measurable community impact.</h2>
      ${button("Explore our pillars", "/pillars/")}</div>
      <div class="about-panorama" aria-hidden="true"></div>
    </section>`
  );
}

const samples = [
  ["Digital skills workshop", 4, "Adult learners", "workshop"],
  ["Planning your next career step", 2, "Youth and jobseekers", "youth"],
  ["Small business essentials", 0, "Small entrepreneurs", "women"],
];
function select(name, title, list, value) {
  return `<label>${title}<select name="${name}"><option value="">All ${name === "pillar" ? "pillars" : "audiences"}</option>${list.map(([v, t]) => `<option value="${esc(v)}"${v === value ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
}
function sampleRow(sample) {
  const index = samples.indexOf(sample),
    [name, pillar, audience] = sample;
  const link =
    index === 0 ? detailPath : "/programmes/?preview=1&example=" + index;
  const fields = [
    ["Pillar", pillars[pillar][0]],
    ["Audience", audience],
    ["Format", index === 1 ? "Online" : "Community venue"],
    ["Date", "To be confirmed"],
    ["Availability", "Enquiries only"],
  ];
  return `<article class="isample">${img("sample" + index)}<h3><a href="${esc(link)}">${name}</a></h3><dl>${fields.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join("")}</dl>${button("View details", link, true)}</article>`;
}
function sampleDetail(index) {
  const [name, pillar, audience, photo] = samples[index];
  const career = index === 1;
  const overview = career
    ? "Use two fictional role descriptions to explore a realistic next move into work. Compare what each role asks you to do with experience you have gained at school, at home, in paid work or through community activities."
    : "Use a sample neighbourhood order to follow a small business from an initial customer question through pricing, delivery and payment. Practise keeping records that show what you promised, what the order costs and whether it has been paid.";
  const activities = career ? [
    "Highlight the tasks, working hours and entry requirements in each role. Separate details you know from questions for the employer.",
    "Match two tasks to examples from your own experience and identify one skill you would like to practise or develop through training.",
    "Compare the roles against your travel, time and learning preferences. Prepare a specific next action and a question for a careers adviser or employer.",
  ] : [
    "Turn a customer’s request into a simple order listing the item, quantity, delivery arrangement and agreed price.",
    "Calculate the material and packaging cost for the order, then check how a quantity change affects the amount left to cover time and other expenses.",
    "Record the order, payment and delivery in a small ledger. Reconcile the totals and draft a clear follow-up for an outstanding payment.",
  ];
  const takeaways = career ? [
    "A two-role comparison sheet showing the evidence you already have and the information you still need.",
    "A first-week action plan and a prepared enquiry about your preferred next step.",
  ] : [
    "An order form and a reusable income-and-expense record for a small trading activity.",
    "A worked pricing example and a check for completing or following up an order.",
  ];
  const learningList = (items) => "<ul>" + items.map((item) => "<li>" + esc(item) + "</li>").join("") + "</ul>";
  return (
    crumb(name, ["Programmes", "/programmes/?preview=1"]) +
    `<div class="idetail"><section><span class="itag">Illustrative programme · Example details only</span><h1>${name}</h1>${img(photo, "", "iphoto")}<h2>Programme overview</h2><p>${overview}</p><h2>What you’ll practise</h2>${learningList(activities)}<h2>What you’ll take away</h2>${learningList(takeaways)}<div class="ifocus"><h2>Who can take part</h2><p>${audience}. Specific eligibility is to be confirmed.</p></div></section><aside class="idetails"><h2>Programme details</h2><dl>${[
      ["Pillar", pillars[pillar][0]],
      ["Audience", audience],
      ["Format", index === 1 ? "Online" : "Community venue"],
      ["Dates", "To be confirmed"],
      ["Language", "To be confirmed"],
      ["Cost", "To be confirmed"],
      ["Availability", "Enquiries only"],
    ]
      .map(
        ([k, v], i) =>
          `<div><dt>${img("detail" + i)} ${k}</dt><dd>${v}</dd></div>`,
      )
      .join(
        "",
      )}</dl>${button("Ask about this programme", enquiry("Programme enquiry", { programme: name }))}${button("Back to programmes", "/programmes/?preview=1", true)}</aside></div>`
  );
}
function directory(q, live) {
  if (q.get("preview") === "1" && ["1", "2"].includes(q.get("example")))
    return sampleDetail(Number(q.get("example")));
  const pv = q.get("preview") === "1",
    pvLink = pv ? "?preview=1" : "",
    pil = q.get("pillar") || "",
    aud = q.get("audience") || "",
    filtered = Boolean(pil || aud);
  const matches = (pv ? samples : []).filter(
    ([, i, a]) => (!pil || pil === pillars[i][1]) && (!aud || aud === a),
  );
  return (
    crumb("Programmes") +
    hero(
      "Find a programme",
      "Explore learning, career and enterprise opportunities for individuals, communities and organisations.",
      "directory",
    ) +
    `<form class="ifilters" method="get" action="/programmes/">${pv ? '<input type="hidden" name="preview" value="1">' : ""}${select(
      "pillar",
      "Pillar",
      pillars.map((p) => [p[1], p[0]]),
      pil,
    )}${select(
      "audience",
      "Audience",
      audiences.map((a) => [a, a]),
      aud,
    )}<button class="btn" type="submit">Apply filters</button><a href="/programmes/${pvLink}">Clear filters</a></form>${pv ? "<h2>Illustrative listings <small>· Design examples only</small></h2>" : ""}${!pv && live.programmes?.length ? live.directoryHtml : matches.length ? matches.map(sampleRow).join("") : `<section class="iempty"><h2>${filtered ? "No programmes match your filters." : "No programmes are listed yet."}</h2><p>${filtered ? "Try another pillar or audience." : "Ask us about opportunities in your district."}</p>${filtered ? button("Clear filters", "/programmes/" + pvLink) : button("Make an enquiry", enquiry("Programme enquiry"))}</section>`}` +
    (pv
      ? `<div class="isample-enquiry"><p>Ask about opportunities in your district.</p>${button("Make an enquiry", enquiry("Programme enquiry"))}</div>`
      : panel(
          "Explore our five pillars",
          "Learn how our focus areas create opportunities for Sabah communities.",
          button("View all pillars", "/pillars/", true),
          true,
        ))
  );
}
function detail() {
  const name = "Digital skills workshop";
  return (
    crumb(name, ["Programmes", "/programmes/"]) +
    `<div class="idetail"><section><span class="itag">Illustrative programme · Example details only</span><h1>${name}</h1><p>A hands-on workshop to practise everyday digital skills for learning, work and community life.</p>${img("workshop", "", "iphoto")}<h2>Programme overview</h2><p>Follow a fictional community workshop notice from finding the announcement to sending a clear reply. Practise moving between a browser, downloaded files and email, using sample details so you can try each step at your own pace.</p><h2>What you’ll practise</h2><ul><li>Read two sample announcements and check the organiser, date and reply address before choosing the relevant one.</li><li>Save the workshop information in a named folder, rename the file so it is easy to find and open it again from the folder.</li><li>Compose a short reply with a clear subject, attach the correct sample file and check the recipient and attachment before sending.</li></ul><h2>What you’ll take away</h2><ul><li>A worked example of an organised folder and an enquiry email you can adapt for learning or work.</li><li>A personal checklist for finding a downloaded document, checking a source and reviewing a message before sharing it.</li></ul><div class="ifocus"><h2>Who can take part</h2><p>Adult learners looking to build confidence with everyday digital tools. Specific eligibility is to be confirmed.</p></div></section><aside class="idetails"><h2>Programme details</h2><dl>${[
      ["Pillar", pillars[4][0]],
      ["Audience", "Adult learners"],
      ["Location", "To be confirmed"],
      ["Dates", "To be confirmed"],
      ["Language", "To be confirmed"],
      ["Cost", "To be confirmed"],
      ["Availability", "Enquiry only"],
    ]
      .map(
        ([k, v], i) =>
          `<div><dt>${img("detail" + i)} ${k}</dt><dd>${v}</dd></div>`,
      )
      .join(
        "",
      )}</dl><p>Have questions about access or travel arrangements? Get in touch.</p>${button("Ask about this programme", enquiry("Programme enquiry", { programme: name }))}${button("Back to programmes", "/programmes/", true)}</aside></div>`
  );
}
function partner() {
  return (
    crumb("Partner with Us") +
    `<section class="ipartner"><div><h1>Partner with us</h1><p>Agencies, businesses, educational institutions and international organisations can bring knowledge, space or expertise.</p>${button("Propose a partnership", enquiry("Partnership"))}</div>${img("partner")}</section><h2>Ways to work together</h2><div class="ithree">${[
      [
        "Host a workshop",
        "Co-create and run a practical learning session for a community.",
      ],
      [
        "Share your expertise",
        "Contribute skills, knowledge or guidance to build local capacity.",
      ],
      [
        "Assess a community need",
        "Work with local people to identify and understand a challenge or opportunity in their area.",
      ],
    ]
      .map(
        ([n, d], i) =>
          `<article>${img("partner" + i)}<div><h3>${n}</h3><p>${d}</p></div></article>`,
      )
      .join(
        "",
      )}</div><h2>What to tell us</h2><p>To explore a potential collaboration, please share:</p><div class="ithree plain">${[
      ["The community", "Who you hope to work with and where they are."],
      [
        "The relevant pillar",
        "Which of our five focus areas the idea supports.",
      ],
      ["Your contribution", "The knowledge, space or expertise you can bring."],
    ]
      .map(
        ([n, d], i) =>
          `<article>${img("tell" + i)}<div><h3>${n}</h3><p>${d}</p></div></article>`,
      )
      .join("")}</div>` +
    panel(
      "Collaboration enquiry",
      "Share an idea or opportunity to explore together. Our team will review your proposal.",
      button("Propose a partnership", enquiry("Partnership")),
      true,
    )
  );
}
const topics = [
  "General enquiry",
  "Programme enquiry",
  "Partnership",
  "Community need",
];
function contact(q, live) {
  const requested = (q.get("topic") || "").toLowerCase(),
    topic = topics.find((t) => t.toLowerCase() === requested) || topics[0];
  const context = [q.get("pillar"), q.get("programme")]
    .filter(Boolean)
    .join(" · ")
    .slice(0, 200);
  return (
    crumb("Contact") +
    hero(
      "Contact KITA SABAH",
      "Get in touch to ask a question, explore a programme, discuss a partnership or share a community need.",
      "contact",
    ) +
    `<div class="icontact"><form data-enquiry action="/api/enquiry" method="post"><h2>Send an enquiry</h2><fieldset><legend>Topic (required)</legend><div class="itopics">${topics.map((t) => `<label><input required type="radio" name="topic" value="${t}"${topic === t ? " checked" : ""}> ${t}</label>`).join("")}</div></fieldset>${context ? `<label>Enquiry context <input name="context" maxlength="200" value="${esc(context)}"></label>` : '<input type="hidden" name="context" value="">'}<label>Name (optional)<input name="name" autocomplete="name" maxlength="120"></label><label>Organisation (optional)<input name="organisation" autocomplete="organization" maxlength="180"></label><label>Reply email (required)<input name="email" type="email" required autocomplete="email" maxlength="254"></label><label>Message (required)<textarea name="message" required maxlength="5000" rows="5"></textarea></label>${live.enquiriesOpen === false ? '<p class="iservice">The enquiry form is being prepared. Please check back soon.</p>' : ""}${live.contactEmail ? '<p>Email <a href="mailto:' + esc(live.contactEmail) + '">' + esc(live.contactEmail) + "</a></p>" : ""}<div class="isend"><p>Our team will use your email to reply. <a href="/privacy/">Privacy Notice</a></p><button class="btn" type="submit"${live.enquiriesOpen === false ? " disabled" : ""}>Send enquiry</button></div><p role="status" aria-live="polite" data-feedback></p></form><aside class="ifocus"><h2>Before you send</h2><h3>Tell us briefly about the relevant pillar, programme or community.</h3><p>A short description helps us understand your enquiry and direct it to the right team.</p><h3>A parent, guardian or teacher can enquire about a child.</h3><p>Please share the child’s situation or learning needs in general terms without providing the child’s personal details.</p>${img("mountain")}</aside></div>`
  );
}
const notices = [
  [
    "What the form collects",
    "When you use the contact form, we collect the topic, reply email and message. You can also share your name and organisation, and the relevant programme or pillar.",
  ],
  [
    "How we use your enquiry",
    "We use your information to reply to you and to provide context that helps us route your enquiry to the right team.",
  ],
  ["Who can access it", "Access is limited to staff handling enquiries."],
  [
    "How long we keep it",
    "The retention period will be confirmed before the enquiry service opens.",
  ],
  [
    "Privacy requests",
    "Use the contact form to ask about information you have shared.",
  ],
];
function privacy(live) {
  return (
    crumb("Privacy Notice") +
    `<h1>Privacy Notice</h1><p class="ilead">${live.retentionDays ? "General notice" : "Draft for review"}</p><div class="iprivacy"><aside><nav class="ifocus" aria-label="On this page"><h2>On this page</h2>${notices.map(([n], i) => `<a href="#notice-${i + 1}">${n} <span aria-hidden="true">→</span></a>`).join("")}</nav>${img("privacy", "", "iphoto")}</aside><div>${notices.map(([n, d], i) => `<section id="notice-${i + 1}"><h2>${n}</h2><p>${i === 3 && live.retentionDays ? "We retain enquiry information for " + esc(live.retentionDays) + " days." : d}</p>${i === 4 ? button("Contact KITA SABAH", "/contact/") : ""}</section>`).join("")}</div></div>`
  );
}
function missing() {
  return `<section class="imissing">${img("sprout")}<strong>404</strong><h1>Page not found</h1><p>This page may have moved, or the link may be out of date.</p><div class="iactions">${button("Go to homepage", "/")}${button("Browse programmes", "/programmes/", true)}</div><a href="/contact/">Contact KITA SABAH</a></section>`;
}
export function renderInterior(
  path,
  searchParams = new URLSearchParams(),
  live = {},
) {
  const q =
    searchParams instanceof URLSearchParams
      ? searchParams
      : new URLSearchParams(searchParams);
  const map = {
    "/about/": about,
    "/pillars/": overview,
    "/programmes/": () => directory(q, live),
    [detailPath]: detail,
    "/partner/": partner,
    "/contact/": () => contact(q, live),
    "/privacy/": () => privacy(live),
    "/404/": missing,
  };
  const idx = pillars.findIndex((p) => pillarPath(p) === path);
  const html =
    idx >= 0
      ? pillar(pillars[idx], idx, live)
      : Object.hasOwn(map, path)
        ? map[path]()
        : null;
  return html === null
    ? null
    : `<div class="interior ip-${path.split("/").filter(Boolean).at(-1)}">${html}</div>`;
}
