import { outdoorServices } from "./phase-two";
import { areas, areaServices } from "./areas";
export const SEO_TARGET = 3000;
export const materials = ["quartz", "granite", "marble", "quartzite"] as const;
export const intents = ["countertops", "kitchen-countertops", "bathroom-countertops", "countertop-replacement", "countertop-installation"] as const;
const additionalLocalities = ["Miami Beach","Hialeah","Coral Gables","Doral","Homestead","Aventura","North Miami","North Miami Beach","Miami Gardens","Cutler Bay","Palmetto Bay","Pinecrest","Key Biscayne","South Miami","Sweetwater","Miami Lakes","Hollywood","Pembroke Pines","Miramar","Davie","Plantation","Sunrise","Weston","Coral Springs","Parkland","Pompano Beach","Deerfield Beach","Coconut Creek","Margate","Tamarac","Lauderhill","Oakland Park","Boca Raton","Delray Beach","Boynton Beach","Lake Worth Beach","Wellington","Royal Palm Beach","Palm Beach Gardens","Jupiter","Riviera Beach","Greenacres","Palm Springs","Palm Beach","Port St. Lucie","Stuart","Fort Pierce","Vero Beach","Sebastian","Palm Bay","Melbourne","West Melbourne","Rockledge","Cocoa","Cocoa Beach","Titusville","Cape Canaveral","Satellite Beach","Indian Harbour Beach","Daytona Beach","Port Orange","Ormond Beach","New Smyrna Beach","DeLand","Deltona","Orange City","DeBary","Palm Coast","St. Augustine","Jacksonville Beach","Atlantic Beach","Neptune Beach","Fernandina Beach","Gainesville","Ocala","Belleview","Leesburg","Mount Dora","Eustis","Tavares","Groveland","Minneola","Mascotte","St. Cloud","Oviedo","Winter Springs","Casselberry","Longwood","Maitland","Lake Mary","St. Petersburg","Clearwater","Largo","Dunedin","Palm Harbor","Tarpon Springs","Safety Harbor","Bradenton"];
const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export type SeoCandidate = { city: string; cityName: string; service: string; path: string; title: string; status: "existing" | "draft" };
export function seoInventory(): SeoCandidate[] {
  const localities = [...areas.map(a => ({slug:a.slug,name:a.name,existing:areaServices(a)})), ...additionalLocalities.map(name => ({slug:slugify(name),name,existing:[] as string[]}))];
  const services = [...intents, ...outdoorServices, ...materials.flatMap(material => intents.map(intent => material + "-" + intent)).filter(s=>!["marble-countertop-installation","quartzite-countertop-replacement","quartzite-countertop-installation"].includes(s))];
  const inventory = localities.flatMap(a => services.map(service => ({
    city:a.slug, cityName:a.name, service,
    path:"/florida/" + a.slug + "/" + service,
    title:service.split("-").map(w=>w==="bbq"?"BBQ":w.charAt(0).toUpperCase()+w.slice(1)).join(" ") + " in " + a.name + ", FL",
    status:a.existing.includes(service) ? "existing" as const : "draft" as const
  })));
  if (inventory.length !== SEO_TARGET || new Set(inventory.map(p=>p.path)).size !== SEO_TARGET) throw new Error("Invalid SEO inventory size or duplicate path");
  return inventory;
}
export function seoSummary() {
  const inventory = seoInventory();
  const existing = inventory.filter(page => page.status === "existing").length;
  return {target:SEO_TARGET,cities:new Set(inventory.map(p=>p.city)).size,candidates:inventory.length,existing,drafts:inventory.length-existing};
}
// Draft inventory is not a coverage claim, sitemap entry, or published page.
