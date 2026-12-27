import { useId } from "react";
import Link from "next/link";
import { ContactLinks } from "./visual4-contact";
export function Logo() {
  const filterId = "epic-matte-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const filter = "url(#" + filterId + ")";
  return (
    <span className="logo" role="img" aria-label="EPIC Countertop">
      <svg viewBox="184 90 887 670" aria-hidden="true">
        <defs>
          {/* Key out the ivory matte, retaining the original teal and copper. */}
          <filter id={filterId} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -2.55 0 2.32 0" />
          </filter>
        </defs>
        <image filter={filter} href="/images/epic-original.webp" width="1254" height="1254" />
      </svg>
      <svg viewBox="158 770 945 349" aria-hidden="true">
        <image filter={filter} href="/images/epic-original.webp" width="1254" height="1254" />
      </svg>
    </span>
  );
}
export function Header({ form = false }: { form?: boolean }) {
  return (
    <header className="mast">
      <Link href="/" aria-label="EPIC Countertop home">
        <Logo />
      </Link>
      {form ? (
        <Link
          className="menu-toggle exit"
          href="/"
          aria-label="Close estimate form"
        >
          ×
        </Link>
      ) : (
        <details className="menu">
          <summary className="menu-toggle" aria-label="Open site menu">
            <i />
            <i />
          </summary>
          <nav aria-label="Main navigation">
            <Link href="/free-estimate">Free estimate</Link>
            <Link href="/services">Our services</Link>
            <Link href="/service-areas">Service areas</Link>
            <Link href="/for-contractors">For contractors</Link>
          </nav>
        </details>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <span>EPIC Countertop • epiccountertopfl.com</span>
      <ContactLinks location="footer" />
      <nav aria-label="Footer">
        <Link href="/about-us">About us</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-of-service">Terms of Service</Link>
      </nav>
    </footer>
  );
}
export function Arrow() {
  return (
    <span aria-hidden="true" className="arrow">
      →
    </span>
  );
}
export function ProcessIcon({
  kind,
}: {
  kind: "Measure" | "Fabricate" | "Install";
}) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "Measure" ? (
        <>
          <path d="m3 7 4-4 14 14-4 4z" />
          <path d="m8 6-2 2m5 1-2 2m5 1-2 2m5 1-2 2" />
        </>
      ) : kind === "Fabricate" ? (
        <>
          <path d="m3 8 9-5 9 5-9 5z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>
      ) : (
        <>
          <path d="m2 11 10-8 10 8M5 10v11h14V10" />
          <path d="M10 21v-7h4v7" />
        </>
      )}
    </svg>
  );
}

export function PremiumHeader() {
  return (
    <>
      <div className="epic-topline">Custom countertops across Florida <span>Measurement · Fabrication · Installation</span><ContactLinks location="header" /></div>
      <div className="epic-mobile-nav"><Header /></div>
      <header className="epic-desktop-nav"><Link href="/" aria-label="Epic Countertop home"><Logo /></Link><nav aria-label="Main navigation"><Link href="/services">Services</Link><a href="/#materials">Materials</a><Link href="/gallery">Gallery</Link><Link href="/service-areas">Service areas</Link><Link href="/for-contractors">Contractors</Link></nav><Link className="cta" href="/free-estimate">Free Estimate <Arrow /></Link></header>
    </>
  );
}
