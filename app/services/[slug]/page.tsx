import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../../lib/services";
import { areas } from "../../../lib/areas";
import { serviceProfiles } from "../../../lib/service-profiles";
import { meta, jsonLd, breadcrumb, siteUrl } from "../../../lib/seo";
import { Faq } from "../../../components/editorial";
import { Arrow, Footer, PremiumHeader, ProcessIcon } from "../../../components/brand";
import ProjectGuides from "../../../components/project-guides";
import Estimate from "../../estimate";
import "./service.css";

type Props = { params: Promise<{ slug: string }> };
const get = (slug: string) => services.find(s => s.slug === slug) || notFound();
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = get(slug);
  const p = serviceProfiles[slug];
  const path = "/services/" + slug;
  const data = meta(p?.title ?? s.title, p?.description ?? s.text, path);
  return { ...data, openGraph: { ...data.openGraph, images: ["/images/" + p.image + ".webp"] } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = get(slug);
  const p = serviceProfiles[slug] || notFound();
  const path = "/services/" + slug;
  const crumbs = [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: s.title, path }];
  const localAreas = (s.material ? areas.filter(a => a.material === s.material) : areas).slice(0, 4);
  const related = p.related.map(key => services.find(item => item.slug === key)).filter((item): item is (typeof services)[number] => !!item);
  return (
    <div className="shell premium-home epic-service-page">
      <PremiumHeader />
      <main id="main">
        <nav className="service-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{s.title}</span></nav>
        <section className="service-hero">
          <div className="service-hero-copy">
            <p className="eyebrow">Florida countertop specialists</p>
            <h1>{s.title}</h1>
            <p className="sub">{p.intro}</p>
            <a className="cta" href="#estimate">Get My Free Estimate <Arrow /></a>
            <p className="service-micro">Free estimate · No obligation</p>
          </div>
          <div className="service-hero-media"><img src={"/images/" + p.image + ".webp"} alt={p.alt} width={p.imageWidth ?? 896} height={p.imageHeight ?? 1152} fetchPriority="high" /><small>Design inspiration</small></div>
        </section>
        <div className="service-benefits">{p.benefits.map(benefit => <span key={benefit}>{benefit}</span>)}</div>
        <div className="service-body">
          <section className="service-section">
            <h2>Plan your {s.project ? "space" : s.material?.toLowerCase() + " project"}</h2>
            <div className="service-details">{p.details.map(detail => <article key={detail.title}><h3>{detail.title}</h3><p>{detail.text}</p></article>)}</div>
          </section>
          <section className="service-process">
            <h2>From measurement to installation</h2>
            <div className="service-details">
              <article><ProcessIcon kind="Measure" /><h3>Measure</h3><p>Share your ZIP code, approximate dimensions and photos or cabinet plans. Final dimensions are confirmed before fabrication.</p></article>
              <article><ProcessIcon kind="Fabricate" /><h3>Fabricate</h3><p>Review the slab, edge details, seam layout and fixture specifications before the countertop is cut.</p></article>
              <article><ProcessIcon kind="Install" /><h3>Install</h3><p>Coordinate jobsite access and cabinet readiness so the finished surface can be installed according to the agreed scope.</p></article>
            </div>
          </section>
          <section className="service-estimate-section" aria-labelledby="service-estimate-title">
            <div><h2 id="service-estimate-title">Get a free estimate</h2><p>Tell us what you’re planning. We’ll use your project details to discuss materials, scope and availability.</p><ul><li>Project ZIP code</li><li>Preferred material or style</li><li>Approximate countertop size</li></ul></div>
            <Estimate material={s.material} project={s.project} />
          </section>
          <Faq items={[{ q: s.q, a: s.a }, ...p.faq]} />
          <section className="service-section">
            <h2>Explore related options</h2>
            <div className="service-related">{related.map(item => {
              const profile = serviceProfiles[item.slug];
              return <Link key={item.slug} href={"/services/" + item.slug}><img src={"/images/" + profile.image + ".webp"} loading="lazy" width={profile.imageWidth ?? 896} height={profile.imageHeight ?? 1152} alt={profile.alt}/><span>{item.title} <Arrow /></span></Link>;
            })}</div>
          </section>
          <section className="service-section service-locations">
            <h2>Countertop service areas in Florida</h2>
            <p>Explore our local countertop guides or check availability for your project ZIP code.</p>
            <div className="service-local-links">{localAreas.map(a => <Link key={a.slug} href={"/florida/" + a.slug + "/" + (s.material ? slug : "countertops")}>{s.material ? s.material + " countertops" : "Countertops"} in {a.name} <Arrow /></Link>)}<Link href="/service-areas">See all Florida service areas <Arrow /></Link></div>
          </section>
          <ProjectGuides section={s.slug} />
          <section className="epic-final"><div><h2>Ready to plan your countertop?</h2><p>Start with a free estimate for your Florida home.</p></div><a className="cta" href="#estimate">Get My Free Estimate <Arrow /></a></section>
        </div>
      </main>
      <Footer />
      {breadcrumb(crumbs)}
      {jsonLd({ "@context": "https://schema.org", "@type": "Service", name: s.title, description: p.description, url: siteUrl() + path, provider: { "@type": "Organization", name: "EPIC Countertop", url: siteUrl() }, areaServed: { "@type": "State", name: "Florida" } })}
    </div>
  );
}
