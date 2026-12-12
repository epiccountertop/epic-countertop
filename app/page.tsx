import Showroom from "../components/showroom";
import ProjectHero from "../components/project-hero";
import Link from "next/link";
import { headers } from "next/headers";
import { Arrow, Footer, Header } from "../components/brand";
import Estimate from "./estimate";
import { projects } from "../lib/catalog";
import { jsonLd, siteUrl } from "../lib/seo";
export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const visual = (await headers()).get("x-epic-variant") !== "B";
  return (
    <div className="shell home-showroom">
      <Header />
      <main id="main">
        {visual && (
          <ProjectHero path="/" />
        )}
        <div className="inset">
          <section className="intro">
            <p className="eyebrow">Florida countertop specialists</p>
            <h1>
              Your Dream Kitchen
              <br className="mobile-break" /> Starts Here.
            </h1>
            <p className="sub">
              Custom quartz, granite and natural stone countertops. From measurement to installation.
            </p>
            {visual ? (
              <>
                <Link href="/free-estimate" className="cta">
                  Get My Free Estimate <Arrow />
                </Link>
                <p className="micro">Free Estimate • No Obligation</p>
              </>
            ) : (
              <Estimate />
            )}
          </section>
          <section className="division">
            <h2>What are you remodeling?</h2>
            <div className="project-grid">
              {projects.map((p) => (
                <Link
                  aria-label={p.label}
                  className="project"
                  key={p.value}
                  href={"/free-estimate?project=" + encodeURIComponent(p.value)}
                >
                  <img
                    src={"/images/project-" + p.image + ".webp"}
                    width="270"
                    height="203"
                    alt={p.alt}
                    loading="lazy"
                  />
                  <span>{p.label}</span>
                </Link>
              ))}
            </div>
          </section>
          <Showroom />
        </div>
      </main>
      <Footer />
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "EPIC Countertop",
        url: siteUrl(),
        logo: siteUrl() + "/images/epic-original.webp",
        areaServed: { "@type": "State", name: "Florida" },
      })}
    </div>
  );
}
