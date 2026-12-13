import Showroom from "../components/showroom";
import Link from "next/link";
import { headers } from "next/headers";
import { Arrow, Footer, Header, Logo } from "../components/brand";
import Estimate from "./estimate";
import { projects } from "../lib/catalog";
import { jsonLd, siteUrl } from "../lib/seo";
import "./premium-home.css";
export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const visual = (await headers()).get("x-epic-variant") !== "B";
  return (
    <div className="shell home-showroom premium-home">
      <div className="epic-topline">Custom countertops across Florida <span>Measurement · Fabrication · Installation</span></div>
      <div className="epic-mobile-nav"><Header /></div>
      <header className="epic-desktop-nav"><Link href="/" aria-label="Epic Countertop home"><Logo /></Link><nav aria-label="Main navigation"><Link href="/services">Services</Link><a href="#materials">Materials</a><Link href="/gallery">Gallery</Link><Link href="/service-areas">Service areas</Link><Link href="/for-contractors">Contractors</Link></nav><Link className="cta" href="/free-estimate">Free Estimate <Arrow /></Link></header>
      <main id="main">
        <section className="epic-hero">
          <div className="epic-hero-copy"><p className="eyebrow">Florida countertop specialists</p><h1>Beautiful stone.<br/>Built for your home.</h1><p className="sub">Custom quartz, granite and natural stone countertops. From measurement to installation, we bring your vision to life.</p>{visual ? <><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link><p className="micro">Free estimate · No obligation</p><a className="epic-text-link" href="#projects">Explore your options ↓</a></> : <Estimate />}</div>
          <picture className="epic-hero-image"><img src="/images/epic-island-1440.webp" srcSet="/images/epic-island-720.webp 720w, /images/epic-island-1440.webp 1440w" sizes="(max-width: 800px) 100vw, 60vw" width="1440" height="810" fetchPriority="high" alt="Kitchen design inspiration featuring a white quartz waterfall island and brass pendant lighting" /></picture>
        </section>
        <div className="epic-service-strip"><span>Custom stone surfaces</span><span>Precise measurement</span><span>Professional installation</span></div>
        <div className="inset">
          <section className="division epic-projects" id="projects"><p className="eyebrow">Designed around your life</p><h2>What are you remodeling?</h2><div className="project-grid">{projects.map((p) => <Link aria-label={p.label} className="project" key={p.value} href={"/free-estimate?project=" + encodeURIComponent(p.value)}><img src={"/images/project-" + p.image + ".webp"} width="270" height="203" alt={p.alt} loading="lazy"/><span>{p.image === "outdoor" ? "Outdoor & BBQ" : p.label} <Arrow /></span></Link>)}</div></section>
          <section className="epic-outdoor"><img src="/images/epic-grill-1280.webp" width="1280" height="720" loading="lazy" alt="Design inspiration for an outdoor stone island with built-in grill"/><div><p className="eyebrow">Made for Florida living</p><h2>Bring the kitchen outdoors.</h2><p>Plan a custom stone countertop for your outdoor kitchen, grill island or lanai.</p><Link href="/services/outdoor-kitchens" className="cta">Explore Outdoor Countertops <Arrow /></Link></div></section>
          <div id="materials"><Showroom /></div>
          <section className="epic-final"><div><p className="eyebrow">Your next project starts here</p><h2>Let's create a space you love.</h2><p>Tell us about your project and request a free estimate.</p></div><Link href="/free-estimate" className="cta">Get My Free Estimate <Arrow /></Link></section>
        </div>
      </main><Footer />
      {jsonLd({"@context":"https://schema.org","@type":"Organization",name:"EPIC Countertop",url:siteUrl(),logo:siteUrl()+"/images/epic-original.webp",areaServed:{"@type":"State",name:"Florida"}})}
    </div>
  );
}
