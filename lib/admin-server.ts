import "server-only";
import { cookies } from "next/headers";
import { projectUrl, publicKey, rpc } from "./server";
export async function auth(
  path: string,
  body?: unknown,
  token?: string,
  method?: string,
) {
  return fetch(projectUrl() + "/auth/v1/" + path, {
    method: method || "POST",
    headers: {
      apikey: publicKey(),
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
}
export async function isAdmin(token: string) {
  const r = await rpc("epic_is_admin", {}, token);
  return r.ok && (await r.json()) === true;
}
export async function setSession(access: string, refresh: string) {
  const jar = await cookies(),
    options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict" as const,
      path: "/api/admin",
      maxAge: 7 * 86400,
    };
  jar.set("epic_access", access, { ...options, maxAge: 3600 });
  jar.set("epic_refresh", refresh, options);
}
export async function clearSession() {
  const jar = await cookies();
  for (const key of ["epic_access", "epic_refresh"])
    jar.set(key, "", { path: "/api/admin", maxAge: 0 });
}
export async function adminToken() {
  const jar = await cookies(),
    access = jar.get("epic_access")?.value,
    refresh = jar.get("epic_refresh")?.value;
  if (access && (await isAdmin(access))) return access;
  if (!refresh) return null;
  const r = await auth("token?grant_type=refresh_token", {
    refresh_token: refresh,
  });
  if (!r.ok) return null;
  const s = await r.json();
  if (!s.access_token || !(await isAdmin(s.access_token))) return null;
  await setSession(s.access_token, s.refresh_token);
  return s.access_token as string;
}
export function adminRest(
  token: string,
  path: string,
  extra: RequestInit = {},
) {
  return fetch(projectUrl() + "/rest/v1/" + path, {
    ...extra,
    headers: {
      apikey: publicKey(),
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
      ...extra.headers,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
}
