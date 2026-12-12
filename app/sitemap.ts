import type { MetadataRoute } from "next";
import { areas, areaServices } from "../lib/areas";
import { services } from "../lib/services";
import { pages } from "../lib/pages";
import { siteUrl } from "../lib/seo";
import { releasedPaths } from "../lib/seo-release";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/free-estimate",
    ...releasedPaths(),
    ...Object.keys(pages).map((k) => "/" + k),
    ...services.map((s) => "/services/" + s.slug),
    ...areas.flatMap((a) =>
      areaServices(a).map((s) => "/florida/" + a.slug + "/" + s),
    ),
  ];
  return paths.map((path) => ({ url: siteUrl() + path }));
}
