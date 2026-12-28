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

// Offer project-specific reading from the service pages, only for live guides.
const topics: Record<string, [string, string, string[]][]> = {
  "outdoor-kitchens": [
    ["Outdoor kitchens and patios", "outdoor-kitchen-countertops",
      ["altamonte-springs", "bradenton", "clearwater", "clermont", "cocoa", "cocoa-beach", "deltona", "lake-mary", "largo", "palm-harbor", "safety-harbor", "sarasota", "tarpon-springs", "titusville"]],
    ["Grill cutouts and island layouts", "bbq-island-countertops",
      ["apopka", "celebration", "davenport", "deltona", "lake-nona", "ocoee", "winter-park", "winter-springs"]],
    ["Pool bars and beverage stations", "poolside-countertops",
      ["altamonte-springs", "davenport", "lake-nona"]],
  ],
  "quartz-countertops": [
    ["Quartz layouts for kitchens and bars", "quartz-countertops",
      ["fort-lauderdale", "fort-myers", "kissimmee"]],
  ],
  "granite-countertops": [
    ["Granite colors, islands and backsplashes", "granite-countertops",
      ["celebration", "deltona", "lake-mary", "naples", "winter-garden"]],
  ],
  services: [
    ["Getting ready for installation", "countertop-installation", ["apopka", "clermont", "davenport", "kissimmee", "lake-nona", "orlando", "windermere", "winter-garden"]],
    ["Replacing an existing surface", "countertop-replacement", ["deltona", "lake-mary", "maitland", "mount-dora", "orlando", "winter-garden"]],
    ["Replacing a surface with quartz", "quartz-countertop-replacement", ["kissimmee"]],
  ],
};

export function projectTopics(section: string) {
  return (topics[section] ?? []).map(([name, service, cities]) => {
    const links = published
      .filter(p => p.service === service && cities.includes(p.city))
      .map(p => ({
        path: p.path, city: p.cityName,
        question: pilotContent[p.city + "/" + service].question,
      }))
      .sort((a, b) => a.city.localeCompare(b.city, "en"));
    return { name, links };
  }).filter(topic => topic.links.length > 0);
}
