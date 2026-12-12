import { adminRest, adminToken } from "../../../../lib/admin-server";
import { rpc, sameOrigin, smallBody } from "../../../../lib/server";
import { statuses } from "../../../../lib/catalog";
const reply = (obj: unknown, status = 200) =>
  Response.json(obj, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
export async function GET() {
  try {
    const token = await adminToken();
    if (!token) return reply({ error: "Sign in to open the dashboard." }, 401);
    const [settings, metrics] = await Promise.all([
      adminRest(token, "admin_settings?select=ad_spend&id=eq.true"),
      rpc("epic_metrics", {}, token),
    ]);
    if (!settings.ok || !metrics.ok) throw Error();
    const leads = [];
    let cursor = "";
    do {
      const r = await adminRest(
        token,
        "leads?select=*&order=id.asc&limit=500" +
          (cursor ? "&id=gt." + cursor : ""),
      );
      if (!r.ok) throw Error();
      const rows = await r.json();
      leads.push(...rows);
      cursor = rows.length === 500 ? rows[rows.length - 1].id : "";
    } while (cursor);
    const settingsData = await settings.json();
    return reply({
      leads,
      ad_spend: Number(settingsData[0]?.ad_spend || 0),
      ...(await metrics.json()),
    });
  } catch {
    return reply({ error: "Could not load the dashboard. Try again." }, 503);
  }
}
export async function PATCH(req: Request) {
  if (!sameOrigin(req)) return reply({ error: "Request refused." }, 403);
  try {
    const token = await adminToken();
    if (!token) return reply({ error: "Sign in to continue." }, 401);
    const b = await smallBody(req);
    const positive = (v: unknown) =>
      typeof v === "number" &&
      Number.isFinite(v) &&
      v >= 0 &&
      v <= 999999999999.99;
    let path: string, update: Record<string, unknown>;
    if (b.kind === "spend" && positive(b.ad_spend)) {
      path = "admin_settings?id=eq.true";
      update = { ad_spend: b.ad_spend };
    } else if (typeof b.id === "string" && /^[0-9a-f-]{36}$/.test(b.id)) {
      path = "leads?id=eq." + b.id;
      update = {};
      for (const k of ["estimated_value", "final_sale_value"])
        if (k in b) {
          if (!positive(b[k]))
            return reply({ error: "Enter a valid dollar amount." }, 400);
          update[k] = b[k];
        }
      if ("status" in b) {
        if (!statuses.includes(b.status))
          return reply({ error: "Invalid status." }, 400);
        update.status = b.status;
      }
      if ("internal_notes" in b) {
        if (
          typeof b.internal_notes !== "string" ||
          b.internal_notes.length > 4000
        )
          return reply({ error: "Keep notes under 4,000 characters." }, 400);
        update.internal_notes = b.internal_notes;
      }
      if (!Object.keys(update).length)
        return reply({ error: "No changes supplied." }, 400);
    } else
      return reply({ error: "Check the selected record and values." }, 400);
    const r = await adminRest(token, path, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(update),
    });
    if (!r.ok) return reply({ error: "Changes could not be saved." }, 503);
    const saved = await r.json();
    return saved.length
      ? reply({ ok: true })
      : reply({ error: "Record no longer available." }, 404);
  } catch {
    return reply({ error: "Could not complete the update." }, 503);
  }
}
