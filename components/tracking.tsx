"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
type Tags = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: any;
  _fbq?: any;
};
const keys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
];
const reportedLeads = new Set<string>();
let first: Record<string, string> | undefined;
export function attribution() {
  if (typeof window === "undefined") return {};
  if (first) return first;
  try {
    const saved = sessionStorage.getItem("epic_first_touch");
    if (saved) return (first = JSON.parse(saved));
  } catch {}
  const u = new URL(location.href);
  const a: Record<string, string> = { landing_page: u.pathname };
  keys.forEach((k) => (a[k] = (u.searchParams.get(k) || "").slice(0, 250)));
  let ref = "";
  try {
    ref = new URL(document.referrer).hostname;
  } catch {}
  a.traffic_source =
    a.utm_source ||
    (a.gclid
      ? "Google Ads"
      : a.fbclid
        ? "Meta Ads"
        : ref && ref !== location.hostname
          ? ref
          : "Direct");
  first = a;
  try {
    sessionStorage.setItem("epic_first_touch", JSON.stringify(a));
  } catch {}
  return a;
}
export const adsAllowed = () =>
  !(navigator as Navigator & { globalPrivacyControl?: boolean })
    .globalPrivacyControl && !document.querySelector("[data-epic-gpc]");
export function track(name: string, props: Record<string, unknown> = {}) {
  if (!adsAllowed()) return;
  initialize();
  const win = window as Tags;
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: name, ...props });
  if (!process.env.NEXT_PUBLIC_GTM_ID) {
    win.gtag?.("event", name === "PageView" ? "page_view" : name, props);
    if (name === "Lead" && process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION)
      win.gtag?.("event", "conversion", {
        send_to: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION,
        transaction_id: props.event_id,
      });
  }
  if (!process.env.NEXT_PUBLIC_META_PIXEL_ID || location.pathname.startsWith("/admin"))
    return;
  // Keep internal form steps and the secondary receipt event out of Meta.
  try {
    if (name === "PageView" || name === "ViewContent") {
      win.fbq?.("track", name);
    } else if (name === "FormStart") {
      win.fbq?.("trackCustom", "FormStart");
    } else if (name === "Lead" && typeof props.event_id === "string" && props.event_id) {
      const id = props.event_id;
      if (reportedLeads.has(id) || !win.fbq) return;
      win.fbq("track", "Lead", {}, { eventID: id });
      reportedLeads.add(id);
    }
  } catch {
    // A blocked or failing tag must never turn a saved request into an error.
  }
}
function script(url: string) {
  const el = document.createElement("script");
  el.async = true;
  el.src = url;
  document.head.appendChild(el);
}
let initialized = false;
function initialize() {
  if (initialized || !adsAllowed()) return;
  initialized = true;
  const w = window as Tags;
  w.dataLayer = w.dataLayer || [];
  const gtm = process.env.NEXT_PUBLIC_GTM_ID,
    ga = process.env.NEXT_PUBLIC_GA4_ID,
    ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION?.split("/")[0];
  if (gtm) {
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    script(
      "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gtm),
    );
  } else if (ga || ads) {
    w.gtag = function () {
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    for (const id of [ga, ads].filter(Boolean))
      w.gtag("config", id, { send_page_view: false });
    script(
      "https://www.googletagmanager.com/gtag/js?id=" +
        encodeURIComponent((ga || ads)!),
    );
  }
  if (process.env.NEXT_PUBLIC_META_PIXEL_ID)
    initMeta(process.env.NEXT_PUBLIC_META_PIXEL_ID);
}

function initMeta(pixelId: string) {
  const w = window as Tags;
  if (w.fbq) return;
  const f: any = function (...args: unknown[]) {
    f.callMethod ? f.callMethod(...args) : f.queue.push(args);
  };
  f.queue = [];
  f.loaded = true;
  f.version = "2.0";
  f.push = f;
  // Next.js handles page changes below. Do not auto-track navigation or form clicks.
  f.disablePushState = true;
  w.fbq = f;
  if (!w._fbq) w._fbq = f;
  script("https://connect.facebook.net/en_US/fbevents.js");
  f("set", "autoConfig", false, pixelId);
  f("init", pixelId);
}

export function Tracking() {
  const path = usePathname();
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    if (path.startsWith("/admin")) return;
    attribution();
    initialize();
    track("PageView", { page_path: path });
    if (path === "/free-estimate") track("ViewContent");
    if (
      path === "/" ||
      path === "/free-estimate" ||
      path.startsWith("/florida/")
    )
      void fetch("/api/visit", { method: "POST", keepalive: true }).catch(
        () => {},
      );
  }, [path]);
  return null;
}
