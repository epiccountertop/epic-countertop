import Link from "next/link";
import { headers } from "next/headers";
import { Arrow, Footer, Header, ProcessIcon } from "../components/brand";
import Estimate from "./estimate";
import { projects, stones } from "../lib/catalog";
import { jsonLd, siteUrl } from "../lib/seo";
export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const visual = (await headers()).get("x-epic-variant") !== "B";
  return (
    <div className="shell">
      <Header />
      <main id="main">
        {visual && (
          <picture className="hero">
            <img
              src="https://images.pexels.com/photos/12119395/pexels-photo-12119395.jpeg?auto=compress&fit=crop&w=1440"
              srcSet="https://images.pexels.com/photos/12119395/pexels-photo-12119395.jpeg?auto=compress&fit=crop&w=720 720w, https://images.pexels.com/photos/12119395/pexels-photo-12119395.jpeg?auto=compress&fit=crop&w=1440 1440w"
              sizes="(max-width: 760px) 100vw, 760px"
              width="1440"
              height="810"
              fetchPriority="high"
              loading="eager"
              alt="Kitchen design inspiration with white cabinets, blue accents and a granite island with bar seating"
            />
          </picture>
        )}
        <div className="inset">
          <section className="intro">
            <p className="eyebrow">Florida countertop specialists</p>
            <h1>
              Your Dream Kitchen
              <br className="mobile-break" /> Starts Here.
            </h1>
            <p className="sub">
              Beautiful countertops. Expert craftsmanship. Made for your home.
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
          <section className="division materials">
            <p className="eyebrow">Custom stone surfaces</p>
            <h2>Explore Countertop Materials</h2>
            <div className="stone-grid">
              {stones.map((s) => (
                <article className="stone" key={s.name}>
                  <Link
                    href={"/services/" + s.name.toLowerCase() + "-countertops"}
                  >
                    <img
                      src={"/images/" + s.name.toLowerCase() + ".webp"}
                      alt={s.name + " pattern inspiration"}
                      width="540"
                      height="360"
                      loading="lazy"
                    />
                    <h3>{s.name}</h3>
                  </Link>
                  <p>{s.summary}</p>
                  <Link
                    className="stone-cta"
                    href={"/free-estimate?material=" + s.name}
                  >
                    Estimate {s.name} Project <Arrow />
                  </Link>
                </article>
              ))}
            </div>
          </section>
          <section className="division process">
            <h2>From Measurement to Installation</h2>
            <div className="process-list">
              {(["Measure", "Fabricate", "Install"] as const).map((p) => (
                <div key={p}>
                  <ProcessIcon kind={p} />
                  <span>{p}</span>
                </div>
              ))}
            </div>
            <Link href="/free-estimate" className="cta">
              Start Your Free Estimate <Arrow />
            </Link>
            <p className="micro">Custom Quartz · Granite · Quartzite</p>
            <p className="signoff">EPIC Countertop · Florida</p>
          </section>
          <ul className="trust-list" aria-label="Our services">
            {[
              "Free Estimates",
              "Precise Measurement",
              "Custom Fabrication",
              "Professional Installation",
              "Quality Materials",
              "Florida Service",
            ].map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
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
