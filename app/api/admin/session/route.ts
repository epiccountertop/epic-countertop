import {
  adminToken,
  auth,
  clearSession,
  isAdmin,
  setSession,
} from "../../../../lib/admin-server";
import { rpc, sameOrigin, smallBody } from "../../../../lib/server";
import { siteUrl } from "../../../../lib/seo";
const say = (s: string, status = 200) =>
  Response.json(
    { message: s },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function POST(req: Request) {
  if (!sameOrigin(req)) return say("Request refused.", 403);
  try {
    const b = await smallBody(req);
    const mode = b?.action;
    if (mode === "logout") {
      const token = await adminToken();
      if (token) await auth("logout?scope=local", undefined, token);
      await clearSession();
      return say("Signed out.");
    }
    if (mode === "callback") {
      if (
        typeof b.access !== "string" ||
        typeof b.refresh !== "string" ||
        !(await isAdmin(b.access))
      )
        return say("This link is invalid or expired.", 401);
      await setSession(b.access, b.refresh);
      return say("Email verified.");
    }
    if (mode === "password") {
      const token = await adminToken();
      if (!token) return say("Open a valid recovery link first.", 401);
      if (
        typeof b.password !== "string" ||
        b.password.length < 12 ||
        b.password.length > 128
      )
        return say("Choose a password with 12 to 128 characters.", 400);
      const result = await auth("user", { password: b.password }, token, "PUT");
      return result.ok
        ? say("Password saved.")
        : say("Unable to change your password.", 400);
    }
    const email = String(b.email || "")
      .toLowerCase()
      .trim();
    if (email.length > 254 || !email.includes("@"))
      return say("Enter your email address.", 400);
    const allowed = await rpc("epic_allowed_owner", { candidate: email });
    if (!allowed.ok) return say("Sign-in is temporarily unavailable.", 503);
    if ((await allowed.json()) !== true)
      return say("This account cannot access the dashboard.", 403);
    if (mode === "recover") {
      const r = await auth(
        "recover?redirect_to=" + encodeURIComponent(siteUrl() + "/admin"),
        { email },
      );
      return r.ok
        ? say("Check your inbox for the recovery link.")
        : say(
            "The recovery email could not be sent. Please try again later.",
            r.status === 429 ? 429 : 503,
          );
    }
    if (
      !["signup", "login"].includes(mode) ||
      typeof b.password !== "string" ||
      b.password.length > 128
    )
      return say("Check your sign-in details.", 400);
    if (mode === "signup" && b.password.length < 12)
      return say("Choose a password with at least 12 characters.", 400);
    const path =
      mode === "signup"
        ? "signup?redirect_to=" + encodeURIComponent(siteUrl() + "/admin")
        : "token?grant_type=password";
    const response = await auth(path, { email, password: b.password });
    const data = await response.json();
    if (!response.ok)
      return say(
        response.status === 429
          ? "Please wait before trying again."
          : mode === "signup"
            ? "Unable to create access. If you already registered, sign in or request a recovery link."
            : "Check your password and confirm your email before signing in.",
        response.status === 429 ? 429 : 400,
      );
    if (mode === "signup" && !data.access_token)
      return say(
        "Check your inbox to confirm your email. Then come back here and sign in.",
      );
    if (!data.access_token || !(await isAdmin(data.access_token)))
      return say("This account cannot access the dashboard.", 403);
    await setSession(data.access_token, data.refresh_token);
    return Response.json({ ok: true });
  } catch {
    return say("The sign-in service is unavailable. Please try again.", 503);
  }
}
