import Link from "next/link";
import { Header, Footer, Arrow } from "./brand";
import { breadcrumb, jsonLd } from "../lib/seo";
export function Editorial({
  title,
  path,
  parents = [],
  children,
}: {
  title: string;
  path: string;
  parents?: { label: string; path: string }[];
  children: React.ReactNode;
}) {
  const items = [
    { label: "Home", path: "/" },
    ...parents,
    { label: title, path },
  ];
  return (
    <div className="shell">
      <Header />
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
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
      {breadcrumb(items)}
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
