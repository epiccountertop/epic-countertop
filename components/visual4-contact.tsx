"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { track } from "./tracking";

const phone = "+14076947743";
function PhoneLink({ location, label }: { location: string; label: string }) {
  return <a href={"tel:" + phone} onClick={() => track("ClickPhone", { location })}>{label}</a>;
}
function TextLink({ location, label }: { location: string; label: string }) {
  return <a href={"sms:" + phone} onClick={() => track("ClickSMS", { location })}>{label}</a>;
}
export function HeroCall() {
  return <a className="epic-v5-call" href={"tel:" + phone} onClick={() => track("ClickPhone", { location: "home_hero" })}>Call (407) 694-7743</a>;
}
export function ContactLinks({ location }: { location: "header" | "footer" | "city_hero" }) {
  return <div className={"epic-v4-contact-links epic-v4-contact-" + location}><PhoneLink label="(407) 694-7743" location={location} /><TextLink label="Text Us" location={location} /></div>;
}
export function MobileContact() {
  const path = usePathname();
  if (path.startsWith("/admin") || path === "/free-estimate" || path === "/privacy-policy" || path === "/terms-of-service") return null;
  return <nav className="epic-v4-mobile" aria-label="Quick contact">
    <PhoneLink location="mobile_bar" label="Call Now" />
    <TextLink location="mobile_bar" label="Text Us" />
    <Link className="epic-v4-mobile-estimate" href="/free-estimate" onClick={() => track("ClickEstimate", { location: "mobile_bar" })}>Free Estimate</Link>
  </nav>;
}
export function HeadlineExposure({ variant }: { variant: "A" | "B" }) {
  useEffect(() => {
    try { sessionStorage.setItem("epic_v4_headline_seen", variant); } catch {}
    track("Visual4HeadlineExposure", { variant });
  }, [variant]);
  return null;
}
