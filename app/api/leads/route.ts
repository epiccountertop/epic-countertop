import { after } from "next/server";
import { questions } from "../../../lib/catalog";
import { locate, ZipError } from "../../../lib/zip";
import { networkKey, projectUrl, rpc, sameOrigin, smallBody } from "../../../lib/server";
import {
  flushDeliveries,
  smsReady,
  metaReady,
} from "../../../lib/notifications";
import { cookies } from "next/headers";
const fail = (error: string, status: number) =>
  Response.json({ error }, { status });
const trim = (v: unknown, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return fail("Open the estimate form on our website.", 403);
  if (process.env.LEADS_ENABLED !== "true" ||
    (process.env.VERCEL_ENV !== "production" && projectUrl() !== "https://czovnoyhrctngepvumhn.supabase.co") ||
    (process.env.VERCEL_ENV === "production" && projectUrl() !== "https://glhntiaiapohdwlytujf.supabase.co"))
    return fail(
      "Online estimates are temporarily unavailable. Please try again shortly.",
      503,
    );
  let b;
  try {
    b = await smallBody(req);
  } catch {
    return fail("Please check the request and try again.", 400);
  }
  if (
    !b ||
    b.website ||
    !Array.isArray(b.answers) ||
    b.answers.length !== 4 ||
    !questions.every((q, i) => q.options.includes(b.answers[i]))
  )
    return fail("Please complete the project questions.", 400);
  const name = trim(b.name, 121),
    email = trim(b.email, 255).toLowerCase(),
    phone = trim(b.phone, 20);
  if (
    name.length < 2 ||
    name.length > 120 ||
    email.length > 254 ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^\d{10}$/.test(phone) ||
    b.consent !== true ||
    !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(b.request_id || "")
  )
    return fail(
      "Check your contact details and confirm permission to contact you.",
      400,
    );
  try {
    const location = await locate(trim(b.zip, 10));
    const track: Record<string, string> = {};
    for (const key of [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "gclid",
      "fbclid",
      "traffic_source",
    ])
      track[key] = trim(b.attribution?.[key], 250);
    const path = trim(b.attribution?.landing_page, 250);
    track.landing_page =
      path.startsWith("/") && !path.startsWith("//")
        ? path.split(/[?#]/)[0]
        : "/";
    const variant =
      (await cookies()).get("epic_variant")?.value === "B" ? "B" : "A";
    const response = await rpc("epic_submit", {
      ip_key: networkKey(req),
      p: {
        ...track,
        full_name: name,
        email,
        phone,
        zip_code: location.zip,
        city: location.city,
        state: location.state,
        project_type: b.answers[0],
        material: b.answers[1],
        project_size: b.answers[2],
        timeline: b.answers[3],
        consent_estimate: true,
        consent_promo: b.promo === true,
        request_id: b.request_id,
        ab_variant: variant,
        enable_sms: smsReady(),
        enable_meta:
          metaReady() &&
          req.headers.get("sec-gpc") !== "1" &&
          b.allowAds === true,
      },
    });
    if (!response.ok) throw new Error("intake");
    const receipt = await response.json();
    if (receipt.error === "rate")
      return fail("Too many requests. Please try again in an hour.", 429);
    if (receipt.error === "duplicate")
      return fail(
        "A request using that email or phone was submitted in the last 24 hours.",
        409,
      );
    if (!receipt.lead_code || !receipt.event_id) throw new Error("receipt");
    after(async () => {
      try {
        await flushDeliveries(receipt.event_id, 1);
      } catch {
        console.error("EPIC delivery remains queued");
      }
    });
    return Response.json(receipt, { status: receipt.created ? 201 : 200 });
  } catch (e) {
    return fail(
      e instanceof ZipError
        ? e.message
        : "We could not save your request. Your answers are here so you can try again.",
      e instanceof ZipError ? e.status : 503,
    );
  }
}
