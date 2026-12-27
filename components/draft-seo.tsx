import { priorityCity } from "./city-landing";
import {phaseTwo} from "../lib/phase-two";
import {jsonLd,siteUrl} from "../lib/seo";
import {guideImage} from "../lib/guide-image";
import { relatedGuides, serviceName } from "../lib/local-links";
import { estimateCopy } from "../lib/local-estimates";
import AreaPlanner from "./area-planner";
import { outdoorServices } from "../lib/phase-two";
import Showroom from "./showroom";
import Link from "next/link";
import { Editorial, EstimateLink, Faq } from "./editorial";
import Estimate from "../app/estimate";
import { materials, type SeoCandidate } from "../lib/seo-engine";
import { pilotContent } from "../lib/seo-pilot";
import { isReleased } from "../lib/seo-release";
import { areas, areaServices } from "../lib/areas";
const guidance: Record<string,string> = {
 quartz: "Compare full slab patterns and avoid direct contact with hot cookware. Confirm the manufacturer's care instructions.",
 granite: "Inspect natural mineral variation and discuss sealing requirements for the selected slab.",
 marble: "Consider acid etching and staining before selecting a finish for a frequently used surface.",
 quartzite: "Confirm the stone identification, inspect natural veining, and discuss sealing and seam placement."
};
function materialOf(p: SeoCandidate) { return materials.find(m => p.service.startsWith(m + "-")); }
export function draftDescription(p: SeoCandidate) { return pilotContent[p.city + "/" + p.service]?.description ?? ("Plan your " + p.title.toLowerCase() + ". Compare materials, prepare project dimensions and request a free estimate. Service availability is confirmed by ZIP code."); }
export function DraftSeoPage({candidate:p}:{candidate:SeoCandidate}) {
 const outdoor = outdoorServices.includes(p.service);
 const material = materialOf(p);
 const area = areas.find(a => a.slug === p.city);
 const related = area ? areaServices(area).filter(service => "/florida/" + area.slug + "/" + service !== p.path) : [];
 const pilot = pilotContent[p.city + "/" + p.service];
 const guide=phaseTwo[p.city+"/"+p.service];
 const siblings = relatedGuides(p);
 const copy = estimateCopy(p.city, p.service);
 const advice = p.service.includes("bathroom") ? "Measure vanity depth and confirm sink and faucet specifications." : p.service.includes("kitchen") ? "Bring cabinet plans, appliance specifications and island dimensions." : p.service.includes("replacement") ? "Photograph existing cabinets, backsplash and plumbing before discussing removal." : p.service.includes("installation") ? "Confirm cabinet readiness, access and sink specifications before scheduling measurement." : "Prepare approximate dimensions, preferred colors and photos of the project.";
 const cityIntro = priorityCity(p.path) && isReleased(p) ? (copy?.tip ?? pilot?.intro ?? draftDescription(p)) : undefined;
 return <Editorial cityIntro={cityIntro} title={pilot?.title ?? p.title} path={p.path} parents={[{label:"Service areas",path:"/service-areas"}]}>
 {!cityIntro && <><p className="sub">{copy?.tip ?? pilot?.intro ?? draftDescription(p)}</p><EstimateLink /></>}
 {guide ? <>
 <h2>{guide.advice}</h2>
 {copy && <p>{guide.intro}</p>}
 <h3>{guide.question}</h3><p>{guide.answer}</p>
 <AreaPlanner />
 {jsonLd({"@context":"https://schema.org","@type":"Service",name:guide.title,serviceType:guide.title.split(" in ")[0],description:copy?.description ?? guide.intro,url:siteUrl()+p.path,image:siteUrl()+"/images/"+guideImage(p.service)+".webp",provider:{"@type":"Organization",name:"EPIC Countertop",url:siteUrl()},areaServed:{"@type":"Place",name:p.cityName+", Florida"}})}
 </>:<><h2>Plan your project</h2>{copy && pilot && <p>{pilot.intro}</p>}<p>{pilot?.advice ?? advice}</p></>}
 {pilot && <><h2>Before requesting your estimate</h2><p>{pilot.checklist}</p></>}
 <h2>Choose your countertop material</h2><p>{outdoor ? "Describe sun, rain and splash exposure. Check that the exact slab, finish and care products are rated for outdoor use with the supplier. A roof alone does not establish suitability." : material ? guidance[material] : "Compare quartz, granite, marble and quartzite based on maintenance, appearance and intended use."}</p>
 <h2>What affects your estimate?</h2><p>Slab selection, dimensions, edge details, cutouts, access and installation requirements affect the final quote.</p>
 {outdoor ? <p><a className="cta" href="#estimate">Get My Outdoor Estimate</a></p> : <Showroom local />}
      {!guide&&<Faq items={[{q:"Can I request an estimate in "+p.cityName+"?",a:"Submit the project ZIP code so our team can confirm service availability."},{q:pilot?.question ?? "What should I prepare?",a:pilot?.answer ?? advice},...(copy?.question && copy.answer ? [{q:copy.question,a:copy.answer}] : [])]}/>}
 {guide && copy?.question && copy.answer && <Faq items={[{q:copy.question,a:copy.answer}]}/>}
 {!guide && copy?.question && isReleased(p) && jsonLd({"@context":"https://schema.org","@type":"Service",name:pilot?.title ?? p.title,description:copy.description,url:siteUrl()+p.path,provider:{"@type":"Organization",name:"EPIC Countertop",url:siteUrl()},areaServed:{"@type":"Place",name:p.cityName+", Florida"}})}
 <h2>More countertop options in {p.cityName}</h2>
 <p className="links">{p.service.endsWith("kitchen-countertops") && !outdoor && <Link href="/services/kitchen-countertops">Kitchen countertop services</Link>}{p.service.endsWith("bathroom-countertops") && <Link href="/services/bathroom-countertops">Bathroom countertop services</Link>}{outdoor && <Link href="/services/outdoor-kitchens">Outdoor kitchens and BBQ islands</Link>}{(guide || copy?.question) && material && <Link href={"/services/"+material+"-countertops"}>{material[0].toUpperCase()+material.slice(1)} material guide</Link>}
 {siblings.map(sibling => (
   <Link key={sibling.path} href={sibling.path}>{serviceName(sibling)} in {sibling.cityName}</Link>
 ))}
 {related.map(service => <Link key={service} href={"/florida/" + p.city + "/" + service}>{service === "countertops" ? "Countertops in " + p.cityName : area!.material + " countertops in " + p.cityName}</Link>)}<Link href="/services">Explore materials and services</Link><Link href="/service-areas">Browse service areas</Link><Link href="/for-contractors">Contractor projects</Link></p>
 <Estimate key={p.path} project={outdoor ? "Outdoor kitchen" : p.service.endsWith("kitchen-countertops") ? "Kitchen countertops" : p.service.endsWith("bathroom-countertops") ? "Bathroom countertops" : undefined} city={p.cityName} material={material ? material[0].toUpperCase()+material.slice(1) : undefined}/>
 </Editorial>;
}
