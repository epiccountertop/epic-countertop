import ProjectHero from "./project-hero";
import { CityLanding } from "./city-landing";
import Link from "next/link";
import { PremiumHeader, Footer, Arrow } from "./brand";
import { breadcrumb, jsonLd } from "../lib/seo";
export function Editorial({
  title,
  path,
  parents = [],
  children,
  cityIntro,
}: {
  title: string;
  path: string;
  parents?: { label: string; path: string }[];
  children: React.ReactNode;
  cityIntro?: string;
}) {
  const landing = path.startsWith("/florida/") || path.startsWith("/services/");
  const items = [
    { label: "Home", path: "/" },
    ...parents,
    { label: title, path },
  ];
  if (cityIntro) return <CityLanding title={title} path={path} intro={cityIntro} items={items}>{children}</CityLanding>;
  return (
    <div className={landing ? "shell home-showroom local-showroom premium-home epic-inner" : "shell premium-home epic-inner epic-info"}>
      <PremiumHeader />
      {landing && <ProjectHero path={path} />}
      <main id="main" className="editorial">
        <nav className="crumb" aria-label="Breadcrumb">
          {items.map((p, i) => (
            <span key={p.path}>
              {i > 0 && " / "}
              {i === items.length - 1 ? (
                <span aria-current="page">{p.label}</span>
              ) : (
                <Link href={p.path}>{p.label}</Link>
              )}
            </span>
          ))}
        </nav>
        {landing && <p className="eyebrow">Florida countertop specialists</p>}
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
      {breadcrumb(items)}
    </div>
  );
}
export function EstimateLink() {
  return (
    <div className="local-estimate">
      <a className="cta" href="#estimate">Get My Free Estimate <Arrow /></a>
      <p className="micro">No obligation. Check availability with your project ZIP code.</p>
    </div>
  );
}
export function CallToAction() {
  return (
    <Link className="cta" href="/free-estimate">
      Get My Free Estimate <Arrow />
    </Link>
  );
}
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="faq">
      <h2>Project questions</h2>
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      })}
    </section>
  );
}
