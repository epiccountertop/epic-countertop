import MetaFallback from "../components/meta-fallback";
import Showroom from "../components/showroom";
import Link from "next/link";
import { headers } from "next/headers";
import { Arrow, Footer, PremiumHeader } from "../components/brand";
import GalleryFilters from "../components/gallery-filters";
import { HeadlineExposure } from "../components/visual4-contact";
import { Faq } from "../components/editorial";
import { projects } from "../lib/catalog";
import { jsonLd, siteUrl } from "../lib/seo";

export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const requestHeaders = await headers();
  const headline = requestHeaders.get("x-epic-v4-headline") === "B" ? "B" : "A";
  return (
    <div className="shell home-showroom premium-home">
      <MetaFallback />
      <HeadlineExposure variant={headline} />
      <PremiumHeader />
      <main id="main">
        <section className="epic-hero">
          <div className="epic-hero-copy"><p className="eyebrow">Florida countertop specialists</p><h1>{headline === "A" ? <>Beautiful stone.<br/>Built for your home.</> : <>Custom countertops.<br/>Made for Florida living.</>}</h1><p className="sub">Custom quartz, granite and natural stone countertops. From measurement to installation, we bring your vision to life.</p><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link><p className="micro">Free estimate · No obligation</p><a className="epic-text-link" href="#projects">Explore your options ↓</a></div>
          <div className="epic-hero-image epic-visual3-hero"><img src="/images/hero-classic-kitchen.webp" width="896" height="1152" fetchPriority="high" alt="White residential kitchen with light stone countertops, stainless steel appliances and natural daylight" /></div>
        </section>
        <div className="epic-service-strip"><span>Custom stone surfaces</span><span>Precise measurement</span><span>Professional installation</span></div>
        <div className="inset">
          <section className="division epic-projects" id="projects"><p className="eyebrow">Designed around your life</p><h2>What are you remodeling?</h2><div className="project-grid">{projects.map((p) => <Link aria-label={p.label} className="project" key={p.value} href={"/free-estimate?project=" + encodeURIComponent(p.value)}><img src={"/images/visual3-" + p.image + ".webp"} width="896" height="1152" alt={p.image === "other" ? "Wood cabinetry and a light stone counter with a sink in a home bar" : p.image === "kitchen" ? "Bright stone kitchen island with warm wood cabinets" : p.alt} loading="lazy"/><span>{p.image === "outdoor" ? "Outdoor & BBQ" : p.label} <Arrow /></span></Link>)}</div></section>
          <section className="epic-outdoor"><img src="/images/visual3-outdoor-alt.webp" width="896" height="1152" loading="lazy" alt="Design inspiration for an outdoor stone island with built-in grill"/><div><p className="eyebrow">Made for Florida living</p><h2>Bring the kitchen outdoors.</h2><p>Plan a custom stone countertop for your outdoor kitchen, grill island or lanai.</p><Link href="/services/outdoor-kitchens" className="cta">Explore Outdoor Countertops <Arrow /></Link></div></section>
          <div id="materials"><Showroom /></div>
          <section className="division epic-visual3-inspiration" aria-labelledby="inspiration-title">
            <h2 id="inspiration-title">Find a look you love.</h2>
            <p>Explore different colors, finishes and styles for your home. Final stone patterns and tones vary by slab.</p>
            <GalleryFilters />
            <p className="epic-visual3-note">Images are illustrative design examples.</p>
            <Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link>
          </section>
          <section className="division epic-v4-benefits" aria-labelledby="why-epic"><h2 id="why-epic">A countertop designed around your home.</h2><div className="epic-v4-benefit-grid">
            <article><h3>Personalized material guidance</h3><p>Compare natural stone and quartz with your cabinetry, lifestyle and preferred finish.</p></article>
            <article><h3>A clear project scope</h3><p>Discuss your layout, material, edges and cutouts before you commit to your estimate.</p></article>
            <article><h3>Made to fit your space</h3><p>Coordinate measurement, custom fabrication and installation around your project.</p></article>
          </div></section>
          <Faq items={[
            {q:"How much do new countertops cost in Florida?",a:"Cost depends on stone selection, dimensions, edges, cutouts, fabrication and installation. Request a free estimate for your specific project."},
            {q:"Can I replace countertops without replacing my cabinets?",a:"Often yes, if the cabinets are in suitable condition and can support the new countertop. We review the existing layout before confirming the scope."},
            {q:"Which materials can I choose?",a:"We offer quartz, granite, marble and quartzite. Compare the appearance and care requirements of each material for your space."},
            {q:"Can I get an estimate if I haven't chosen a stone yet?",a:"Yes. Select Not sure yet in the estimate form and tell us about your project."},
            {q:"Do you install outdoor kitchen countertops?",a:"We can review your outdoor project and help you choose a suitable stone for the sun, moisture and appliance exposure."},
            {q:"How do I know whether you serve my location?",a:"Enter your Florida project ZIP code in the free estimate form to check availability."},
          ]} />
          <section className="epic-final"><div><p className="eyebrow">Your next project starts here</p><h2>Let's create a space you love.</h2><p>Tell us about your project and request a free estimate.</p></div><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link></section>
        </div>
      </main><Footer />
      {jsonLd({"@context":"https://schema.org","@type":"Organization",name:"EPIC Countertop",url:siteUrl(),logo:siteUrl()+"/images/epic-original.webp",telephone:"+1-407-694-7743",areaServed:{"@type":"State",name:"Florida"}})}
    </div>
  );
}
