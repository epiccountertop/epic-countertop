import { areas, areaServices } from "./areas";

export const SEO_TARGET = 3000;
export const materials = ["quartz", "granite", "marble", "quartzite"] as const;
export const intents = ["countertops", "kitchen-countertops", "bathroom-countertops", "countertop-replacement", "countertop-installation"] as const;

export type SeoCandidate = {
  city: string;
  service: string;
  path: string;
  status: "existing" | "draft";
};

// Only existing editorially selected pages are eligible for the current sitemap.
// Candidate combinations are inventory, not published routes.
export function seoInventory(): SeoCandidate[] {
  return areas.flatMap(area => {
    const existing = areaServices(area);
    const candidates = new Set([...existing, ...intents, ...materials.flatMap(material => intents.map(intent => material + "-" + intent))]);
    return Array.from(candidates, service => ({
      city: area.slug,
      service,
      path: "/florida/" + area.slug + "/" + service,
      status: existing.includes(service) ? "existing" as const : "draft" as const,
    }));
  });
}

export function seoSummary() {
  const inventory = seoInventory();
  const existing = inventory.filter(page => page.status === "existing").length;
  return { target: SEO_TARGET, cities: areas.length, candidates: inventory.length, existing, drafts: inventory.length - existing };
}
