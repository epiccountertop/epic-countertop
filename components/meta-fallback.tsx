import { headers } from "next/headers";

// Only use this on request-rendered pages, not in the static SEO layout.
export default async function MetaFallback() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!pixelId) return null;
  if ((await headers()).get("sec-gpc") === "1")
    return <span hidden data-epic-gpc="1" />;

  return (
    <noscript>
      <img
        width="1"
        height="1"
        style={{ display: "none" }}
        alt=""
        src={`https://www.facebook.com/tr?id=${encodeURIComponent(pixelId)}&ev=PageView&noscript=1`}
      />
    </noscript>
  );
}
