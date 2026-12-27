import MetaFallback from "../components/meta-fallback";
import Showroom from "../components/showroom";
import Link from "next/link";
import { headers } from "next/headers";
import { Arrow, Footer, PremiumHeader } from "../components/brand";
import GalleryFilters from "../components/gallery-filters";
import { MaterialComparison, StoneDetailGallery } from "../components/visual5-materials";
import { HeadlineExposure, HeroCall } from "../components/visual4-contact";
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
        <section className="epic-hero epic-v5-hero">
          <div className="epic-hero-copy"><p className="eyebrow">Florida countertop specialists</p><h1>{headline === "A" ? <>Beautiful stone.<br/>Built for your home.</> : <>Custom countertops.<br/>Made for Florida living.</>}</h1><p className="sub">Choose the stone that fits your life. We help you plan the slab layout, edges and sink cutouts, then coordinate measurement, fabrication and installation.</p><div className="epic-v5-hero-actions"><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link><HeroCall /></div><p className="micro">Free estimate · No obligation</p><a className="epic-text-link" href="#projects">Explore your options ↓</a></div>
          <figure className="epic-v5-hero-media"><img src="/images/v5-kitchen-quartz.webp" srcSet="/images/v5-kitchen-quartz-720.webp 720w, /images/v5-kitchen-quartz.webp 1440w" sizes="(max-width: 800px) 100vw, 55vw" width="1440" height="810" fetchPriority="high" alt="Bright kitchen with a white veined stone waterfall island and natural wood cabinetry" /><figcaption>Design example · Created with Grok</figcaption></figure>
        </section>
        <div className="epic-service-strip"><span>Custom stone surfaces</span><span>Precise measurement</span><span>Professional installation</span></div>
        <div className="inset">
          <section className="division epic-projects" id="projects"><p className="eyebrow">Designed around your life</p><h2>What are you remodeling?</h2><div className="project-grid">{projects.map((p) => <Link aria-label={p.label} className="project" key={p.value} href={"/free-estimate?project=" + encodeURIComponent(p.value)}><img src={"/images/visual3-" + p.image + ".webp"} width="896" height="1152" alt={p.image === "other" ? "Wood cabinetry and a light stone counter with a sink in a home bar" : p.image === "kitchen" ? "Bright stone kitchen island with warm wood cabinets" : p.alt} loading="lazy"/><span>{p.image === "outdoor" ? "Outdoor & BBQ" : p.label} <Arrow /></span></Link>)}</div></section>
          <section className="epic-outdoor"><figure className="epic-v5-outdoor-media"><img src="/images/v5-outdoor-lanai.webp" width="1000" height="563" loading="lazy" alt="Granite-look outdoor grill island with raised counter and poolside seating area"/><figcaption>Design example · Created with Grok</figcaption></figure><div><p className="eyebrow">Made for Florida living</p><h2>Bring the kitchen outdoors.</h2><p>Plan a custom stone countertop for your outdoor kitchen, grill island or lanai.</p><Link href="/services/outdoor-kitchens" className="cta">Explore Outdoor Countertops <Arrow /></Link></div></section>
          <div id="materials"><MaterialComparison /><Showroom /></div>
          <StoneDetailGallery />
          <section className="division epic-visual3-inspiration" aria-labelledby="inspiration-title">
            <h2 id="inspiration-title">Find a look you love.</h2>
            <p>Explore different colors, finishes and styles for your home. Final stone patterns and tones vary by slab.</p>
            <GalleryFilters />
            <p className="epic-visual3-note">Images are illustrative design examples.</p>
            <Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link>
          </section>
          <section className="division epic-v4-benefits" aria-labelledby="why-epic"><h2 id="why-epic">A countertop designed around your home.</h2><div className="epic-v4-benefit-grid">
            <article><h3>Personalized material guidance</h3><p>See how different stone patterns, finishes and care requirements fit your routine before choosing a material.</p></article>
            <article><h3>A clear project scope</h3><p>Know what is included in your project estimate, including the selected material, edge profile, cutouts and removal scope when applicable.</p></article>
            <article><h3>Made to fit your space</h3><p>Plan measurement around cabinet readiness, then coordinate fabrication and installation for the approved scope.</p></article>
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
