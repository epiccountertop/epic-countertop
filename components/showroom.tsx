import Link from "next/link";
import { Arrow, ProcessIcon } from "./brand";
import { stones } from "../lib/catalog";

export default function Showroom({ local = false }: { local?: boolean }) {
  return (
    <>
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
                  {!local && <Link
                    className="stone-cta"
                    href={"/free-estimate?material=" + s.name}
                  >
                    Estimate {s.name} Project <Arrow />
                  </Link>}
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
            <Link href={local ? "#estimate" : "/free-estimate"} className="cta">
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
    </>
  );
}
