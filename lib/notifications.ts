import { hash, rpc } from "./server";
const env = process.env;
// Fail closed outside production, including previews with inherited credentials.
const deliveryAllowed = () => env.VERCEL_ENV === "production" && env.EPIC_TEST_MODE !== "true";
export const smsReady = () =>
  deliveryAllowed() && Boolean(
    env.TWILIO_ACCOUNT_SID &&
    env.TWILIO_AUTH_TOKEN &&
    env.TWILIO_PHONE_NUMBER &&
    env.EPIC_SMS_TO,
  );
export const metaReady = () =>
  deliveryAllowed() && Boolean(env.NEXT_PUBLIC_META_PIXEL_ID && env.META_CAPI_TOKEN);
const emailReady = () =>
  deliveryAllowed() && Boolean(env.RESEND_API_KEY && env.EPIC_EMAIL_FROM && env.EPIC_EMAIL_TO);
type Delivery = {
  id: string;
  lease: string;
  lead: Record<string, string>;
  attempts: number;
};
async function send(channel: string, job: Delivery) {
  const l = job.lead;
  let url: string;
  let body: BodyInit;
  let headers: Record<string, string> = { "Content-Type": "application/json" };
  if (channel === "email") {
    url = "https://api.resend.com/emails";
    headers.Authorization = "Bearer " + env.RESEND_API_KEY;
    headers["Idempotency-Key"] = "epic-" + job.id;
    const fields = [
      "lead_code",
      "full_name",
      "phone",
      "email",
      "zip_code",
      "city",
      "state",
      "project_type",
      "material",
      "project_size",
      "timeline",
      "traffic_source",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "landing_page",
      "gclid",
      "fbclid",
      "ab_variant",
      "consent_estimate",
      "consent_promo",
      "consent_timestamp",
    ];
    body = JSON.stringify({
      from: env.EPIC_EMAIL_FROM,
      to: [env.EPIC_EMAIL_TO],
      reply_to: l.email,
      subject: "New countertop estimate · " + l.lead_code + " · " + l.city,
      text: fields
        .map((k) => k.replaceAll("_", " ") + ": " + (l[k] ?? "—"))
        .join("\n"),
    });
  } else if (channel === "sms") {
    url =
      "https://api.twilio.com/2010-04-01/Accounts/" +
      encodeURIComponent(env.TWILIO_ACCOUNT_SID!) +
      "/Messages.json";
    headers = {
      Authorization:
        "Basic " +
        Buffer.from(
          env.TWILIO_ACCOUNT_SID + ":" + env.TWILIO_AUTH_TOKEN,
        ).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    };
    body = new URLSearchParams({
      From: env.TWILIO_PHONE_NUMBER!,
      To: env.EPIC_SMS_TO!,
      Body:
        "New EPIC estimate " +
        l.lead_code +
        " in " +
        l.city +
        ". Open the private lead dashboard for details.",
    });
  } else {
    url =
      "https://graph.facebook.com/" +
      (env.META_GRAPH_VERSION || "v23.0") +
      "/" +
      encodeURIComponent(env.NEXT_PUBLIC_META_PIXEL_ID!) +
      "/events";
    headers.Authorization = "Bearer " + env.META_CAPI_TOKEN;
    const t = Math.floor(new Date(l.created_at).getTime() / 1000);
    body = JSON.stringify({
      data: ["Lead", "EstimateRequested"].map((event_name) => ({
        event_name,
        event_time: t,
        event_id: l.id,
        action_source: "website",
        event_source_url: new URL(
          l.landing_page || "/",
          env.SITE_URL || "https://epiccountertopfl.com",
        ).href,
        user_data: {
          em: [hash(l.email.trim().toLowerCase())],
          ph: [hash("1" + l.phone)],
        },
      })),
    });
  }
  const response = await fetch(url, {
    method: "POST",
    headers,
    body,
    signal: AbortSignal.timeout(6000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Provider HTTP " + response.status);
}
export async function flushDeliveries(lead?: string, limit = 10) {
  if (!deliveryAllowed()) return [];
  const channels = [
    ...(emailReady() ? ["email"] : []),
    ...(smsReady() ? ["sms"] : []),
    ...(metaReady() ? ["meta"] : []),
  ];
  return Promise.all(
    channels.map(async (ch) => {
      let sent = 0;
      for (let i = 0; i < limit; i++) {
        const claim = await rpc("epic_claim_delivery", {
          ch,
          target_lead: lead || null,
        });
        if (!claim.ok) throw new Error("queue unavailable");
        const job: Delivery | null = await claim.json();
        if (!job) break;
        let failure = "";
        try {
          await send(ch, job);
        } catch (e) {
          failure = e instanceof Error ? e.message : "Provider unavailable";
        }
        const done = await rpc("epic_finish_delivery", {
          job: job.id,
          lease_id: job.lease,
          ok: !failure,
          failure,
        });
        if (!done.ok || failure) break;
        sent++;
      }
      return { channel: ch, sent };
    }),
  );
}
