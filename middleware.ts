import { NextRequest, NextResponse } from "next/server";
export function middleware(req: NextRequest) {
  const value = req.cookies.get("epic_variant")?.value;
  const share = Math.max(
    0,
    Math.min(100, Number(process.env.EPIC_VARIANT_B_PERCENT || 0)),
  );
  const variant =
    value === "B" || value === "A"
      ? value
      : Math.random() * 100 < share
        ? "B"
        : "A";
  const visitor = req.cookies.get("epic_visitor")?.value || crypto.randomUUID();
  const headers = new Headers(req.headers);
  headers.set("x-epic-variant", variant);
  // Independent Visual 4.0 experiments. Existing CRM variant remains untouched.
  const visual4 = req.nextUrl.pathname === "/" || req.nextUrl.pathname === "/free-estimate";
  const chooseV4 = (key: string, query: string) => {
    const forced = process.env.VERCEL_ENV === "preview" ? req.nextUrl.searchParams.get(query) : null;
    const saved = req.cookies.get(key)?.value;
    return forced === "A" || forced === "B" ? forced : saved === "A" || saved === "B" ? saved : Math.random() < 0.5 ? "A" : "B";
  };
  const formV4 = visual4 ? chooseV4("epic_v4_form", "v4form") : "A";
  const headlineV4 = visual4 ? chooseV4("epic_v4_headline", "v4headline") : "A";
  headers.set("x-epic-v4-form", formV4);
  headers.set("x-epic-v4-headline", headlineV4);
  const res = NextResponse.next({ request: { headers } });
  const options = {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    secure: req.nextUrl.protocol === "https:",
  };
  if (value !== variant) res.cookies.set("epic_variant", variant, options);
  if (!req.cookies.has("epic_visitor"))
    res.cookies.set("epic_visitor", visitor, options);
  if (visual4 && req.cookies.get("epic_v4_form")?.value !== formV4) res.cookies.set("epic_v4_form", formV4, options);
  if (visual4 && req.cookies.get("epic_v4_headline")?.value !== headlineV4) res.cookies.set("epic_v4_headline", headlineV4, options);
  return res;
}
export const config = {
  matcher: [
    "/",
    "/free-estimate",
    "/florida/:path*",
    "/services/:path*",
    "/service-areas",
    "/contact",
    "/gallery",
    "/about-us",
    "/for-contractors",
  ],
};
