import Link from "next/link";
import { Arrow, Footer, PremiumHeader } from "./brand";
import { ContactLinks } from "./visual4-contact";
import { breadcrumb } from "../lib/seo";
import { areas, areaServices } from "../lib/areas";
import { releasedPaths } from "../lib/seo-release";

export const batchTwoCities = new Set(["lake-nona","winter-park","celebration","ocoee","lake-mary","altamonte-springs","maitland","sanford"]);
export const batchThreeCities = new Set(["apopka","groveland","minneola","st-cloud","oviedo","winter-springs","casselberry","longwood","mount-dora","eustis","tavares","leesburg","lakeland","deltona"]);
export const batchFourCities = new Set(["tampa","jacksonville","miami","fort-lauderdale","west-palm-beach","sarasota","naples","fort-myers","melbourne","cocoa","cocoa-beach","titusville","daytona-beach","port-orange","new-smyrna-beach","ocala","clearwater","largo","palm-harbor","tarpon-springs","safety-harbor","bradenton"]);
export const commercialCities = new Set([...batchTwoCities,...batchThreeCities,...batchFourCities]);
export const priorityCities = new Set(["orlando","winter-garden","windermere","kissimmee","clermont","davenport",...commercialCities]);
// Same eligibility as the sitemap, including the two legacy pages in catalog cities.
const publishedLocalPaths = new Set([...releasedPaths(),...areas.flatMap(a=>areaServices(a).map(s=>"/florida/"+a.slug+"/"+s))]);
export function priorityCity(path: string) {
  const parts = path.split("/");
  return parts[1] === "florida" && priorityCities.has(parts[2]);
}
export function cityPhoto(service: string): { image: string; alt: string; w: number; h: number } {
  if (service === "poolside-countertops") return {image:"epic-pool-1280",alt:"Stone serving counter beside a pool",w:1280,h:720};
  if (service === "bbq-island-countertops") return {image:"epic-grill-1280",alt:"Stone outdoor kitchen island with a built-in grill",w:1280,h:720};
  if (service.includes("outdoor")) return {image:"visual3-outdoor-alt",alt:"Stone countertop and grill on a covered Florida-style patio",w:896,h:1152};
  if (service.includes("bathroom")) return {image:"visual3-bathroom-alt",alt:"Light stone double vanity with warm wooden cabinets and brass faucets",w:896,h:1152};
  if (service.startsWith("granite-")) return {image:"visual3-dark-stone",alt:"Polished dark stone countertop with white cabinetry",w:896,h:1152};
  if (service.startsWith("quartzite-")) return {image:"visual3-warm-stone",alt:"Cream-toned stone kitchen island with subtle golden veins",w:896,h:1152};
  if (service.startsWith("marble-")) return {image:"marble",alt:"Light marble pattern with natural veining",w:540,h:360};
  if (service.startsWith("quartz-")) return {image:"visual3-kitchen",alt:"White veined stone island with warm wood cabinetry",w:896,h:1152};
  return {image:"hero-classic-kitchen",alt:"White residential kitchen with light stone countertops and stainless steel appliances",w:896,h:1152};
}
export function CityLanding({title,path,intro,items,children}:{title:string;path:string;intro:string;items:{label:string;path:string}[];children:React.ReactNode}) {
  const [, , city, service] = path.split("/");
  const p=cityPhoto(service);
  const links=[["countertops","All countertops"],["kitchen-countertops","Kitchen"],["bathroom-countertops","Bathroom"],["outdoor-kitchen-countertops","Outdoor & BBQ"],["countertop-replacement","Replacement"],["countertop-installation","Installation"],["granite-countertops","Granite"],["quartz-countertops","Quartz"],["marble-countertops","Marble"],["quartzite-countertops","Quartzite"],["bbq-island-countertops","BBQ islands"],["poolside-countertops","Poolside"]].filter(([slug])=>slug!==service && publishedLocalPaths.has("/florida/"+city+"/"+slug)).slice(0,6);
  return <div className="shell home-showroom local-showroom premium-home epic-inner epic-city-page">
    <PremiumHeader />
    <main id="main">
      <nav className="crumb city-crumb" aria-label="Breadcrumb">{items.map((item,i)=><span key={item.path}>{i>0 && " / "}{i===items.length-1?<span aria-current="page">{item.label}</span>:<Link href={item.path}>{item.label}</Link>}</span>)}</nav>
      <section className="city-hero">
        <div className="city-hero-copy">
          <h1>{title}</h1>
          <p className="city-lead">{intro}</p>
          <p className="city-value">{service.includes("bathroom") ? "Compare vanity materials, sink openings and edge details for your bathroom remodel." : service.includes("outdoor") || service.includes("bbq") || service.includes("poolside") ? "Plan the serving space, stone selection and cutouts for your outdoor project." : service.includes("replacement") ? "Review your existing cabinets, removal scope and material options for your countertop replacement." : service.includes("installation") ? "Plan measurement, fabrication and fit around your cabinets and appliance layout." : "Compare countertop materials, edge profiles and layouts for your home."}</p>
          <a href="#estimate" className="cta">Get My Free Estimate <Arrow /></a>
          <p className="micro">No obligation. Service availability confirmed by ZIP code.</p>
          <ContactLinks location="city_hero" />
        </div>
        <figure className="city-hero-media"><img src={"/images/"+p.image+".webp"} alt={p.alt} width={p.w} height={p.h} fetchPriority="high" /><figcaption>Design inspiration</figcaption></figure>
      </section>
      <div className="epic-service-strip"><span>Measurement</span><span>Fabrication</span><span>Installation</span></div>
      <nav className="city-project-nav" aria-label="Explore countertop services">{links.length>0 ? links.map(([slug,label])=><Link key={slug} href={"/florida/"+city+"/"+slug}>{label} <Arrow /></Link>) : <><Link href="/services/outdoor-kitchens">Outdoor kitchens and BBQ <Arrow /></Link><Link href="/services">Explore materials and services <Arrow /></Link><Link href="/service-areas">Service areas <Arrow /></Link></>}</nav>
      <article className="editorial">{children}</article>
    </main>
    <Footer />
    {breadcrumb(items)}
  </div>;
}
