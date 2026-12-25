import ProjectGuides from "../../../components/project-guides";
import Showroom from "../../../components/showroom";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../../lib/services";
import { areas } from "../../../lib/areas";
import { meta, jsonLd } from "../../../lib/seo";
import { Editorial, EstimateLink, Faq } from "../../../components/editorial";
import Estimate from "../../estimate";
type Props = { params: Promise<{ slug: string }> };
const get = (slug: string) =>
  services.find((s) => s.slug === slug) || notFound();
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = get(slug);
  return meta(s.title, s.text, "/services/" + slug);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = get(slug);
  return (
    <Editorial
      title={s.title}
      path={"/services/" + slug}
      parents={[{ label: "Services", path: "/services" }]}
    >
      <p className="sub">{s.text}</p>
      <EstimateLink />
      {slug === "outdoor-kitchens" ? (
        <section className="division">
          <h2>Plan your grill island</h2>
          <p>Sketch the grill, sink and refrigerator on the same plan. Mark where you want to set down a tray, prepare food and serve guests. For a bar, show the seating side and the desired overhang.</p>
          <h2>Covered lanai or open patio?</h2>
          <p>Tell us which surfaces get direct sun or rain. We can compare granite and other stone options for your setting and check the specific product’s outdoor rating before you commit.</p>
          <h2>What to have ready</h2>
          <p>Start with your ZIP code and approximate counter size. For the follow-up, gather photos of the base and model numbers for built-in appliances so we can review the cutouts.</p>
          <a className="cta" href="#estimate">Get My Outdoor Estimate</a>
        </section>
      ) : <Showroom local />}
      <Faq items={[{ q: s.q, a: s.a }]} />
      <p className="links">
        {areas
          .filter((a) => a.material === s.material)
          .slice(0, 3)
          .map((a) => (
            <Link key={a.slug} href={"/florida/" + a.slug + "/" + s.slug}>
              {s.title} in {a.name}
            </Link>
          ))}
        <Link href="/service-areas">Florida service areas</Link>
      </p>
      <Estimate material={s.material} project={s.project} />
      <ProjectGuides section={s.slug} />
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "Service",
        name: s.title,
        provider: { "@type": "Organization", name: "EPIC Countertop" },
        areaServed: "Florida",
      })}
    </Editorial>
  );
}
