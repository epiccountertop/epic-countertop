"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "../../components/brand";
import Dashboard, { type Data } from "./dashboard";
import SeoManager from "./seo-manager";
type Mode = "login" | "signup" | "recover" | "password";
export default function Admin() {
  const [mode, setMode] = useState<Mode>("login"),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [msg, message] = useState(""),
    [busy, setBusy] = useState(false),
    [data, setData] = useState<Data | null>(null),
    [loading, setLoading] = useState(true);
  const [tab,setTab] = useState<"leads"|"seo">("leads");
  const seq = useRef(0);
  const load = useCallback(async () => {
    const id = ++seq.current;
    try {
      const r = await fetch("/api/admin/crm", { cache: "no-store" });
      if (id !== seq.current) return;
      if (r.status === 401) {
        setData(null);
        return;
      }
      const d = await r.json();
      if (id !== seq.current) return;
      if (!r.ok) throw Error(d.error);
      setData(d);
      message("");
    } catch {
      if (id === seq.current)
        message("Could not refresh your dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);
  async function session(body: Record<string, unknown>) {
    const r = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const d = await r.json();
    if (!r.ok) throw Error(d.message);
    return d;
  }
  useEffect(() => {
    const p = new URLSearchParams(location.hash.slice(1)),
      access = p.get("access_token"),
      refresh = p.get("refresh_token");
    if (access && refresh) {
      history.replaceState({}, "", location.pathname);
      session({ action: "callback", access, refresh })
        .then(() => {
          if (p.get("type") === "recovery") {
            setMode("password");
            setLoading(false);
          } else void load();
        })
        .catch((e) => {
          message(e.message);
          setLoading(false);
        });
    } else void load();
  }, [load]);
  const logged = Boolean(data);
  useEffect(() => {
    if (!logged) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, 10000);
    return () => clearInterval(timer);
  }, [logged, load]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    message("");
    try {
      const d = await session({ action: mode, email, password });
      if (d.ok || mode === "password") {
        setPassword("");
        await load();
      } else {
        message(d.message);
        if (mode === "signup") setMode("login");
      }
    } catch (e) {
      message(e instanceof Error ? e.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    try {
      await session({ action: "logout" });
      seq.current++;
      setData(null);
      setTab("leads");
      setPassword("");
      setMode("login");
      message("Signed out.");
    } catch {
      message("Could not end the session. Please try again.");
    }
  }
  if (data)
    return (
      <><nav className="admin tool-row" aria-label="Admin sections"><button type="button" aria-pressed={tab==="leads"} onClick={()=>setTab("leads")}>Lead Dashboard</button><button type="button" aria-pressed={tab==="seo"} onClick={()=>setTab("seo")}>SEO Manager</button><button type="button" onClick={logout}>Sign out</button></nav>{tab==="seo"?<SeoManager/>:<Dashboard data={data} refresh={load} logout={logout} connection={msg} />}</>
    );
  return (
    <main id="main" className="admin admin-shell">
      <a href="/" aria-label="EPIC Countertop home">
        <Logo />
      </a>
      <h1>Private Lead Dashboard</h1>
      {loading ? (
        <p>Checking your session…</p>
      ) : (
        <section className="panel">
          <h2>
            {
              {
                login: "Administrator sign in",
                signup: "Create your admin access",
                recover: "Recover your account",
                password: "Set a new password",
              }[mode]
            }
          </h2>
          <form onSubmit={submit}>
            {mode !== "password" && (
              <label>
                Email address
                <input
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            )}
            {mode !== "recover" && (
              <label>
                Password
                <input
                  type="password"
                  required
                  minLength={mode === "login" ? 1 : 12}
                  maxLength={128}
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
            )}
            {mode === "signup" && (
              <p className="help">
                Use the owner email approved for this business. Choose at least
                12 characters, then confirm your email.
              </p>
            )}
            <button className="primary" disabled={busy}>
              {busy
                ? "Please wait…"
                : {
                    login: "Sign in",
                    signup: "Create access",
                    recover: "Send recovery link",
                    password: "Save password",
                  }[mode]}
            </button>
          </form>
          {msg && (
            <p role="status" className="help">
              {msg}
            </p>
          )}
          <div className="tool-row">
            {(mode === "login" ? ["signup", "recover"] : ["login"]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m as Mode);
                  message("");
                  setPassword("");
                }}
              >
                {m === "signup"
                  ? "First-time access"
                  : m === "recover"
                    ? "Forgot password?"
                    : "Back to sign in"}
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
