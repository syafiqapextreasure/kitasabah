import { audiences, esc } from "./common.mjs";
const navigation = [
  ["Home", "/"],
  ["About Us", "/about/"],
  ["Our Pillars", "/pillars/"],
  ["Programmes", "/programmes/"],
  ["Partner with Us", "/partner/"],
  ["Contact", "/contact/"],
];

const pillars = [
  [
    "Women Empowerment",
    "Skills, enterprise and financial independence.",
    "women-empowerment",
  ],
  [
    "Children & Technology",
    "Digital literacy, AI awareness and creative learning.",
    "children-technology",
  ],
  [
    "Youth & Career Development",
    "Career guidance, vocational skills and work readiness.",
    "youth-career-development",
  ],
  [
    "Sabah Community Research & Solutions",
    "Listen to local needs and develop practical responses.",
    "community-research-solutions",
  ],
  [
    "Community Innovation & Social Development",
    "Build sustainable solutions together.",
    "community-innovation-development",
  ],
];

const approach = [
  ["Knowledge", "Education and lifelong learning.", "knowledge"],
  ["Technology", "Digital skills for everyday life.", "technology"],
  ["Aspiration", "Confidence to shape a better future.", "aspiration"],
];

const arrow =
  '<svg class="arrow-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const amp = (value) => value.replaceAll("&", "&amp;");

export function header(pathname, language = "en", query = "") {
  const address = esc(pathname + query);
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="header-inner">
    <a class="brand-link" href="/" aria-label="KITA SABAH home"><img src="/brand/logo.svg" width="229" height="66" alt="KITA SABAH, Persatuan Kesatuan Ilmu, Teknologi &amp; Aspirasi Sabah"></a>
    <button class="menu-button" type="button" data-menu aria-controls="site-nav" aria-expanded="false"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Main navigation">${navigation
      .map(([name, href]) => {
        const current = pathname === href;
        const section = href !== "/" && pathname.startsWith(href);
        return `<a href="${href}"${current ? ' aria-current="page"' : section ? ' class="current-section"' : ""}>${name}</a>`;
      })
      .join("")}</nav>
    <div class="language-switch" role="group" aria-label="${language === "ms" ? "Pilihan bahasa" : "Language selection"}">
      <a href="${address}" lang="en" hreflang="en-MY" title="English" aria-label="English"${language === "en" ? ' aria-current="true"' : ""}>EN</a>
      <a href="/ms${address}" lang="ms" hreflang="ms-MY" title="Bahasa Melayu" aria-label="Bahasa Melayu"${language === "ms" ? ' aria-current="true"' : ""}>BM</a>
    </div>
  </div></header>`;
}

export function footer() {
  const links = [
    navigation[1],
    ...navigation.slice(3),
    ["Privacy Notice", "/privacy/"],
  ];
  return `<footer class="site-footer"><div class="footer-inner">
    <a class="footer-brand" href="/" aria-label="KITA SABAH home"><img src="/brand/footer-mark.svg" width="44" height="44" alt=""><span>KITA SABAH</span></a>
    <div class="footer-motto"><p lang="ms">Memperkasa Ilmu, Mencipta Peluang, Membina Masa Depan.</p><p>An Aspiration for All Sabahans.</p></div>
    <nav class="footer-nav" aria-label="Footer navigation">${links.map(([name, href]) => `<a href="${href}">${name}</a>`).join("")}</nav>
  </div></footer>`;
}

export function home() {
  return `<div class="home">
    <section class="home-hero" aria-labelledby="home-title">
      <picture class="home-hero-art">
        <source media="(max-width: 580px)" srcset="/brand/hero-phone-640.webp 640w, /brand/hero-phone-1040.webp 1040w" sizes="100vw">
        <img src="/brand/hero.webp" srcset="/brand/hero-1200.webp 1200w, /brand/hero.webp 2030w, /brand/hero-2560.webp 2560w" sizes="100vw" width="2030" height="775" alt="" fetchpriority="high">
      </picture>
      <div class="home-hero-content"><h1 id="home-title">An Aspiration for All Sabahans.</h1>
        <p>Knowledge, technology and opportunity for Sabah communities.</p>
        <a class="home-button hero-button" href="#programme-finder">Find a programme</a>
      </div>
    </section>
    <section id="programme-finder" class="programme-finder" aria-labelledby="finder-title" tabindex="-1">
      <div class="finder-intro"><h2 id="finder-title">Find a programme</h2><p>Explore opportunities across our pillars for individuals, communities and organisations.</p></div>
      <div class="finder-controls"><form class="finder-form" action="/programmes/" method="get">
        <div><label for="finder-pillar">Pillar</label><select id="finder-pillar" name="pillar"><option value="">All pillars</option>${pillars.map(([name, , slug]) => `<option value="${slug}">${amp(name)}</option>`).join("")}</select></div>
        <div><label for="finder-audience">Audience</label><select id="finder-audience" name="audience"><option value="">All audiences</option>${audiences.map(a=>'<option value="'+esc(a)+'">'+esc(a)+'</option>').join('')}</select></div>
        <button type="submit" class="home-button">Browse programmes</button>
      </form>
      <div class="finder-enquiry"><p>Ask us about opportunities in your district.</p><a class="home-button home-button-outline" href="/contact/?topic=Programme+enquiry">Make an enquiry</a></div></div>
    </section>
    <section class="home-pillars" aria-labelledby="pillars-title"><div class="home-pillars-inner">
      <div class="pillars-summary"><h2 id="pillars-title">Our five pillars</h2><span class="home-rule"></span><p>Community-led focus areas to strengthen people, knowledge, opportunity and innovation for Sabah.</p></div>
      <ul class="home-pillar-list">${pillars.map(([name, description, slug]) => `<li><a href="/pillars/${slug}/"><span><strong>${amp(name)}</strong><span>${description}</span></span>${arrow}</a></li>`).join("")}</ul>
    </div></section>
    <section class="home-approach" aria-labelledby="approach-title"><div class="home-approach-inner">
      <div class="approach-summary"><h2 id="approach-title">Our approach</h2><span class="home-rule"></span></div>
      ${approach.map(([name, description, art]) => `<div class="approach-item"><img src="/brand/${art}.svg" width="100" height="59" alt=""><h3>${name}</h3><p>${description}</p></div>`).join("")}
    </div></section>
    <section class="home-about" aria-labelledby="home-about-title">
      <img class="home-about-photo" src="/brand/community-960.webp" srcset="/brand/community-480.webp 480w, /brand/community-960.webp 960w, /brand/community-1600.webp 1600w, /brand/community-1920.webp 1920w" sizes="(max-width: 820px) 92vw, 55vw" width="564" height="194" alt="A facilitator speaks with residents at an open-air community workshop." loading="lazy" decoding="async">
      <div class="home-about-copy"><h2 id="home-about-title">About KITA SABAH</h2><span class="home-rule"></span><p>We connect Sabah communities with knowledge, technology and opportunities to build a more resilient future.</p><a class="home-button home-button-outline" href="/about/">About Us ${arrow}</a></div>
    </section>
    <div class="home-action-cards">
      <section class="home-action-card action-partner" aria-labelledby="home-partner-title"><p class="action-audience">For organisations</p><h2 id="home-partner-title">Partner with us</h2><p>Collaborate to expand opportunities and create greater impact for Sabah communities.</p><a class="home-button" href="/partner/">Propose a partnership ${arrow}</a></section>
      <section class="home-action-card action-resident" aria-labelledby="home-contact-title"><p class="action-audience">For residents</p><h2 id="home-contact-title">Share a community need</h2><p>Tell us about a local challenge or opportunity in your area. Your input helps shape our efforts.</p><a class="home-button home-button-outline" href="/contact/?topic=Community+need">Contact us ${arrow}</a></section>
    </div>
  </div>`;
}
