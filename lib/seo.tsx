import "server-only";
import type { Metadata } from "next";
export const siteUrl = () =>
  (process.env.SITE_URL || "https://epiccountertopfl.com").replace(
    /\/$/,
    "",
  );
export function meta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      images: ["/images/kitchen-1440.webp"],
    },
  };
}
export function jsonLd(data: unknown) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function breadcrumb(items: { label: string; path: string }[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.label,
      item: siteUrl() + x.path,
    })),
  });
}
