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
      <Showroom local />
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
