export const malayProgrammeFields = [
  "title", "summary", "description", "activities", "takeaways", "eligibility",
  "location", "dates", "language", "cost", "results",
];

// Filtering, dates used for scheduling, URLs and record identity stay canonical.
export function localizedProgramme(record) {
  if (!record?.ms) return record;
  const display = { ...record };
  for (const field of malayProgrammeFields) {
    const value = record.ms[field];
    if (typeof value === "string" && value.trim()) display[field] = value.trim();
  }
  return display;
}
