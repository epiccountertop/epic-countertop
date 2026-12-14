import MetaFallback from "../../components/meta-fallback";
import Estimate from "../estimate";
import { Header, Footer } from "../../components/brand";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "Free Countertop Estimate",
  "Tell us about your Florida countertop project and receive a free estimate for templating, fabrication, and installation.",
  "/free-estimate",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const data = await searchParams;
  const val = (k: string) =>
    typeof data[k] === "string" ? (data[k] as string) : undefined;
  return (
    <div className="shell premium-home epic-quote">
      <MetaFallback />
      <Header form />
      <main id="main" className="form-wrap">
        <h1 className="form-heading">
          Get your FREE countertop estimate today!
        </h1>
        <Estimate project={val("project")} material={val("material")} />
      </main>
      <Footer />
    </div>
  );
}
