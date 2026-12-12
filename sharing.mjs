import { plan2027 } from "./plan-2027.mjs";

export const pagePhotos = {
  "/": "home",
  "/about/": "about",
  "/pillars/": "pillars",
  "/programmes/": "directory",
  "/programmes/digital-skills-workshop/": "workshop",
  "/partner/": "partner",
  "/contact/": "contact",
  "/privacy/": "privacy",
  "/pillars/women-empowerment/": "women",
  "/pillars/children-technology/": "children",
  "/pillars/youth-career-development/": "youth",
  "/pillars/community-research-solutions/": "research",
  "/pillars/community-innovation-development/": "innovation",
};
const programmePhotos = new Map(plan2027.map(p => [p.id, p.slug]));
export function sharingPhoto(path, programme) {
  return programmePhotos.get(programme?.id) || pagePhotos[path] ||
    pagePhotos["/pillars/" + programme?.pillar + "/"] || "home";
}
