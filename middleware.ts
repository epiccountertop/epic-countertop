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
