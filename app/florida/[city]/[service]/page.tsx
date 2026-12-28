import { batchFourCities, batchThreeCities, commercialCities, cityPhoto, priorityCity } from "../../../../components/city-landing";
import { batchFourDescriptions } from "../../../../lib/local-batch-four";
import { batchThreeDescriptions } from "../../../../lib/local-batch-three";
import { batchTwoDescriptions } from "../../../../lib/local-batch-two";
import { estimateCopy } from "../../../../lib/local-estimates";
import { guideImage } from "../../../../lib/guide-image";
import { pilotContent } from "../../../../lib/seo-pilot";
import { cityHub, CityHub } from "../../../../components/priority-city-hub";
import Showroom from "../../../../components/showroom";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areas, areaServices } from "../../../../lib/areas";
import { stones } from "../../../../lib/catalog";
import { meta, jsonLd, siteUrl } from "../../../../lib/seo";
import { Editorial, EstimateLink, Faq } from "../../../../components/editorial";
import Estimate from "../../../estimate";
import { seoInventory } from "../../../../lib/seo-engine";
import { DraftSeoPage, draftDescription } from "../../../../components/draft-seo";
import { isReleased, releasedPaths } from "../../../../lib/seo-release";
type Params = { params: Promise<{ city: string; service: string }> };
function get(city: string, service: string) {
  const a = areas.find((x) => x.slug === city);
  if (!a || !areaServices(a).includes(service)) notFound();
  const stone =
    service === "countertops"
      ? undefined
      : stones.find((x) => x.name === a.material);
  return {
    a,
    stone,
    path: "/florida/" + city + "/" + service,
    title:
      (stone ? stone.name + " Countertops" : "Custom Countertops") +
      " in " +
      a.name +
      ", FL",
  };
}
export const dynamicParams = true;
export const revalidate = 86400;
function draft(city: string, service: string) {
  if (!Object.prototype.hasOwnProperty.call(pilotContent, city + "/" + service)) return undefined;
  return seoInventory().find(p => p.city === city && p.service === service && p.status === "draft");
}
export function generateStaticParams() {
  return [...areas.flatMap((a) =>
    areaServices(a).map((service) => ({ city: a.slug, service })),
  ), ...["maitland","lake-mary"].filter(city => releasedPaths().includes("/florida/"+city+"/countertops")).map(city => ({ city, service: "countertops" }))];
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  const candidate = draft(p.city, p.service);
  const hub = cityHub(p.city, p.service);
  if (hub && (!candidate || isReleased(candidate))) {
    const path = "/florida/" + p.city + "/countertops";
    const headline = "Countertops in " + hub.name + ", FL | Free Estimate | EPIC";
    const tags = meta(headline, hub.description, path);
    return {...tags, title: {absolute: headline}, openGraph: {...tags.openGraph, images: ["/images/" + cityPhoto(p.service).image + ".webp"]}, robots: {index:true, follow:true}};
  }
  const copy = estimateCopy(p.city, p.service);
  function localMeta(title: string, description: string, path: string, published = true) {
    const commercial = published && commercialCities.has(p.city);
    const needsConciseCta = published && (batchThreeCities.has(p.city) || batchFourCities.has(p.city));
    const headline = copy?.title ?? (commercial ? title + " | Free Estimate" : title);
    const localKey = p.city + "/" + p.service;
    const specific = copy?.description ?? (commercial ? (batchFourDescriptions[localKey] ?? batchThreeDescriptions[localKey] ?? batchTwoDescriptions[localKey] ?? description) : description);
    // Keep distinct local guidance; add a concise call to action when space permits.
    const clean = specific.trimEnd();
    const summary = needsConciseCta && !copy && !/estimate|quote/i.test(clean) && clean.length <= 144 ? clean + (/[.!?]$/.test(clean) ? "" : ".") + " Request a free estimate." : specific;
    const tags = meta(headline, summary, path);
    const result = headline.includes(" | ") ? { ...tags, title: { absolute: headline } } : tags;
    return commercial ? { ...result, openGraph: { ...result.openGraph, images: ["/images/" + cityPhoto(p.service).image + ".webp"] } } : result;
  }
  if (candidate) {
    const pilot = pilotContent[p.city + "/" + p.service];
    const tags = localMeta(pilot.title, draftDescription(candidate), candidate.path, isReleased(candidate));
    return {
      ...tags,
      openGraph: { ...tags.openGraph, images: ["/images/" + (commercialCities.has(p.city) && isReleased(candidate) ? cityPhoto(candidate.service).image : guideImage(candidate.service)) + ".webp"] },
      robots: { index: isReleased(candidate), follow: true },
    };
  }
  const { title, path, a, stone } = get(p.city, p.service);
  return localMeta(title, stone ? a.brief : a.note, path);
}
export default async function Page({ params }: Params) {
  const p = await params;
  const candidate = draft(p.city, p.service);
  const hub = cityHub(p.city, p.service);
  if (hub && (!candidate || isReleased(candidate))) return <CityHub city={p.city} hub={hub} />;
  if (candidate) return <DraftSeoPage candidate={candidate} />;
  const { a, stone, path, title } = get(p.city, p.service);
  const copy = estimateCopy(p.city, p.service);
  const related = stone ? [] : releasedPaths().filter(url => url.startsWith("/florida/" + a.slug + "/"));
  const cityIntro = priorityCity(path) ? (stone ? a.brief : a.note) : undefined;
  return (
    <Editorial
      cityIntro={cityIntro}
      path={path}
      title={title}
      parents={[{ label: "Service areas", path: "/service-areas" }]}
    >
      {!cityIntro && <><p className="sub">{stone ? a.brief : a.note}</p><EstimateLink /></>}
      {copy && <><h2>Planning your {a.name} estimate</h2><p>{copy.tip}</p></>}
      <h2>
        {stone
          ? "Planning your " + stone.name.toLowerCase() + " layout"
          : "Measurement, fabrication, and installation"}
      </h2>
      <p>
        {stone
          ? stone.detail
          : "We measure the finished cabinets, review the slab layout with you, and coordinate installation. Your ZIP code helps us plan the visit."}
      </p>
      <Showroom local />
      <Faq
        items={[
          ...(stone
            ? [
                { q: stone.faq, a: stone.answer },
                {
                  q: "What should I prepare for my " + a.name + " estimate?",
                  a: a.brief,
                },
              ]
            : [
                { q: a.question, a: a.answer },
                {
                  q:
                    "Which ZIP code should I use for my " +
                    a.name +
                    " project?",
                  a:
                    "Enter the ZIP code where the stone will be installed. " +
                    a.zip +
                    " is one ZIP served here. We check the project location during the estimate.",
                },
              ]),
          ...(copy?.question && copy.answer ? [{ q: copy.question, a: copy.answer }] : []),
        ]}
      />
      <p className="links">
        {stone ? (
          <>
            <Link href={"/florida/" + a.slug + "/countertops"}>
              All countertops in {a.name}
            </Link>
            <Link href={"/services/" + p.service}>
              {stone.name} material guide
            </Link>
          </>
        ) : (
          <Link
            href={
              "/florida/" +
              a.slug +
              "/" +
              a.material.toLowerCase() +
              "-countertops"
            }
          >
            {a.material} countertops in {a.name}
          </Link>
        )}
        {related.map(url => (
          <Link key={url} href={url}>{pilotContent[url.slice("/florida/".length)].title}</Link>
        ))}
        <Link href="/for-contractors">Contractor projects</Link>
      </p>
      <Estimate city={a.name} material={stone?.name} />
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "Service",
        name: title,
        ...(copy?.question ? { description: copy.description, url: siteUrl() + path } : {}),
        serviceType: stone
          ? stone.name + " countertop installation"
          : "Countertop templating, fabrication, and installation",
        areaServed: { "@type": "Place", name: a.name + ", Florida" },
        provider: { "@type": "Organization", name: "EPIC Countertop" },
      })}
    </Editorial>
  );
}
