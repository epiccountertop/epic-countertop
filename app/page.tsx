import MetaFallback from "../components/meta-fallback";
import Showroom from "../components/showroom";
import Link from "next/link";
import { headers } from "next/headers";
import { Arrow, Footer, PremiumHeader } from "../components/brand";
import Estimate from "./estimate";
import { projects } from "../lib/catalog";
import { jsonLd, siteUrl } from "../lib/seo";

export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const requestHeaders = await headers();
  const visual = requestHeaders.get("x-epic-variant") !== "B";
  return (
    <div className="shell home-showroom premium-home">
      <MetaFallback />
      <PremiumHeader />
      <main id="main">
        <section className="epic-hero">
          <div className="epic-hero-copy"><p className="eyebrow">Florida countertop specialists</p><h1>Beautiful stone.<br/>Built for your home.</h1><p className="sub">Custom quartz, granite and natural stone countertops. From measurement to installation, we bring your vision to life.</p>{visual ? <><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link><p className="micro">Free estimate · No obligation</p><a className="epic-text-link" href="#projects">Explore your options ↓</a></> : <Estimate />}</div>
          <div className="epic-hero-image epic-visual3-hero"><img src="/images/visual3-hero.webp" width="896" height="1152" fetchPriority="high" alt="Bright kitchen design inspiration with a white waterfall stone island, warm wood cabinetry and pendant lighting" /><span className="epic-visual3-label">AI-generated design inspiration</span></div>
        </section>
        <div className="epic-service-strip"><span>Custom stone surfaces</span><span>Precise measurement</span><span>Professional installation</span></div>
        <div className="inset">
          <section className="division epic-projects" id="projects"><p className="eyebrow">Designed around your life</p><h2>What are you remodeling?</h2><div className="project-grid">{projects.map((p) => <Link aria-label={p.label} className="project" key={p.value} href={"/free-estimate?project=" + encodeURIComponent(p.value)}><img src={"/images/visual3-" + p.image + ".webp"} width="896" height="1152" alt={p.image === "other" ? "Wood cabinetry and a light stone counter with a sink in a home bar" : p.image === "kitchen" ? "Bright stone kitchen island with warm wood cabinets" : p.alt} loading="lazy"/><span>{p.image === "outdoor" ? "Outdoor & BBQ" : p.label} <Arrow /></span></Link>)}</div></section>
          <section className="epic-outdoor"><img src="/images/visual3-outdoor-alt.webp" width="896" height="1152" loading="lazy" alt="Design inspiration for an outdoor stone island with built-in grill"/><div><p className="eyebrow">Made for Florida living</p><h2>Bring the kitchen outdoors.</h2><p>Plan a custom stone countertop for your outdoor kitchen, grill island or lanai.</p><Link href="/services/outdoor-kitchens" className="cta">Explore Outdoor Countertops <Arrow /></Link></div></section>
          <div id="materials"><Showroom /></div>
          <section className="division epic-visual3-inspiration" aria-labelledby="inspiration-title">
            <h2 id="inspiration-title">Find a look you love.</h2>
            <p>Explore different colors, finishes and styles for your home. Final stone patterns and tones vary by slab.</p>
            <div className="epic-visual3-grid">
              {[
                ["kitchen-classic", "Bright and classic", "White cabinetry and a bright stone countertop in a family kitchen"],
                ["dark-stone", "Rich and dramatic", "Polished dark countertop in a white American kitchen"],
                ["warm-stone", "Warm and natural", "Cream-toned waterfall island with subtle golden veining"],
                ["bathroom-alt", "Relaxed and refined", "Double bathroom vanity with light countertop and warm cabinetry"],
              ].map(([image, label, alt]) => <figure key={image}><img src={"/images/visual3-" + image + ".webp"} width="896" height="1152" loading="lazy" alt={alt}/><figcaption>{label}</figcaption></figure>)}
            </div>
            <p className="epic-visual3-note">AI-generated design inspiration. Images do not depict completed Epic Countertop projects.</p>
            <Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link>
          </section>
          <section className="epic-final"><div><p className="eyebrow">Your next project starts here</p><h2>Let's create a space you love.</h2><p>Tell us about your project and request a free estimate.</p></div><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link></section>
        </div>
      </main><Footer />
      {jsonLd({"@context":"https://schema.org","@type":"Organization",name:"EPIC Countertop",url:siteUrl(),logo:siteUrl()+"/images/epic-original.webp",areaServed:{"@type":"State",name:"Florida"}})}
    </div>
  );
}
