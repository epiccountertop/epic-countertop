import "server-only";
import { createHash, createHmac } from "node:crypto";
export const projectUrl = () =>
  (process.env.SUPABASE_URL || "").replace(/\/$/, "");
export const publicKey = () =>
  process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_SERVER_KEY || "";
export function intakeSecret() {
  const key = process.env.EPIC_INTAKE_SECRET;
  if (!key || key.length < 32) throw new Error("intake_configuration");
  return key;
}
export const hash = (text: string) =>
  createHash("sha256").update(text).digest("hex");
export function networkKey(request: Request) {
  const ip =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "local";
  return createHmac("sha256", intakeSecret()).update(ip.trim()).digest("hex");
}
export async function rpc(
  name: string,
  payload: Record<string, unknown>,
  role?: string,
) {
  const headers: Record<string, string> = {
    apikey: publicKey(),
    "Content-Type": "application/json",
  };
  if (role) headers.Authorization = "Bearer " + role;
  else headers["x-epic-token"] = intakeSecret();
  return fetch(projectUrl() + "/rest/v1/rpc/" + name, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
}
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  return !origin || origin === new URL(req.url).origin;
}
export async function smallBody(req: Request, max = 8192) {
  if (!req.body || Number(req.headers.get("content-length") || 0) > max)
    throw new Error("body");
  const chunks: Uint8Array[] = [];
  let length = 0;
  const reader = req.body.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > max) {
        await reader.cancel();
        throw new Error("body");
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } finally {
    reader.releaseLock();
  }
}
