import type { Metadata } from "next";
import "./globals.css";
import "./premium-home.css";
import { MobileContact } from "../components/visual4-contact";
import { Tracking } from "../components/tracking";
import { siteUrl } from "../lib/seo";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "EPIC Countertop | Custom Countertops in Florida",
    template: "%s | EPIC Countertop",
  },
  description:
    "Custom countertop measurement, fabrication, and installation in Florida. Request your free estimate for quartz, granite, marble, or quartzite.",
  icons: { icon: "/icon.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <MobileContact />
        <Tracking />
      </body>
    </html>
  );
}
