export const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const pillars = {
  "women-empowerment": "Women Empowerment",
  "children-technology": "Children & Technology",
  "youth-career-development": "Youth & Career Development",
  "community-research-solutions": "Sabah Community Research & Solutions",
  "community-innovation-development":
    "Community Innovation & Social Development",
};
export const audiences = [
  "Adult learners",
  "Single mothers and women",
  "School students",
  "Youth and jobseekers",
  "Community members",
  "Small entrepreneurs",
  "Low-income families",
  "Rural and underserved communities",
];
export const topics = [
  "General enquiry",
  "Programme enquiry",
  "Partnership",
  "Community need",
];
export const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export const retention = (env) => {
  const n = Number(env.ENQUIRY_RETENTION_DAYS);
  return Number.isInteger(n) && n > 0 && n <= 3650 ? n : null;
};
export const inboxOpen = (env) =>
  Boolean(
    retention(env) &&
      env.PUBLISHER_PASSWORD &&
      env.PUBLIC_CONTACT_EMAIL &&
      env.PRIVACY_APPROVED === "true",
  );
