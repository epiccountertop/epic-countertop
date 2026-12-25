import { areas } from "./areas";
import { outdoorServices } from "./phase-two";
import { seoInventory, type SeoCandidate } from "./seo-engine";
import { isReleased } from "./seo-release";
import { pilotContent } from "./seo-pilot";

// Reuse the same publication check as the sitemap. Never expose planned URLs.
const published = seoInventory().filter(isReleased);
const mainAreas = new Set(areas.map(a => a.slug));
const localities = new Map<string, { name: string; pages: SeoCandidate[] }>();
for (const page of published) {
  if (mainAreas.has(page.city)) continue;
  const entry = localities.get(page.city) ?? { name: page.cityName, pages: [] as SeoCandidate[] };
  entry.pages.push(page);
  localities.set(page.city, entry);
}

export const additionalAreas = Array.from(localities.values())
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

export function serviceName(page: SeoCandidate) {
  return pilotContent[page.city + "/" + page.service].title.split(" in ")[0];
}

export function relatedGuides(page: SeoCandidate) {
  const outside = outdoorServices.includes(page.service);
  const rank = (service: string) => {
    if (outside) return outdoorServices.includes(service) ? 0 : 1;
    if (outdoorServices.includes(service)) return 2;
    if (service.includes("replacement") || service.includes("installation")) return 1;
    return 0;
  };
  return published
    .filter(p => p.city === page.city && p.path !== page.path)
    .sort((a, b) => rank(a.service) - rank(b.service))
    .slice(0, 3);
}
