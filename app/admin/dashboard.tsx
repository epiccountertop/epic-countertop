"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Logo } from "../../components/brand";
import { money, statuses } from "../../lib/catalog";
export type Lead = {
  id: string;
  lead_code: string;
  full_name: string;
  phone: string;
  email: string;
  created_at: string;
  zip_code: string;
  city: string;
  state: string;
  project_type: string;
  material: string;
  project_size: string;
  timeline: string;
  traffic_source: string;
  utm_campaign: string;
  ab_variant: string;
  status: string;
  estimated_value: number;
  final_sale_value: number;
  internal_notes: string;
  consent_estimate: boolean;
  consent_promo: boolean;
  consent_timestamp: string;
  [key: string]: string | number | boolean | null;
};
export type Data = {
  leads: Lead[];
  ad_spend: number;
  visits: Record<string, number>;
  pending_email: number;
};
const fmt = (v: string | number | Date) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(v));
const ratio = (a: number, b: number) =>
  b ? ((100 * a) / b).toFixed(1) + "%" : "—";
const uniq = (rows: Lead[], key: keyof Lead) =>
  Array.from(
    new Set(rows.map((l) => String(l[key] || "")).filter(Boolean)),
  ).sort();
const label = (s: string) => s.replaceAll("_", " ");
function rank(rows: Lead[], fn: (l: Lead) => string) {
  const m = new Map<string, number>();
  rows.forEach((l) => {
    const k = fn(l) || "Unattributed";
    m.set(k, (m.get(k) || 0) + 1);
  });
  return [...m.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5);
}
function download(rows: Lead[]) {
  const keys = [
    "lead_code",
    "created_at",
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
    "landing_page",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
    "ab_variant",
    "consent_estimate",
    "consent_promo",
    "consent_timestamp",
    "status",
    "estimated_value",
    "final_sale_value",
    "internal_notes",
  ];
  const field = (v: unknown) => {
    const s = String(v ?? "");
    return (
      '"' +
      (/^[\s]*[=+@-]|^[\t\r\n]/.test(s) ? "'" : "") +
      s.replaceAll('"', '""') +
      '"'
    );
  };
  const url = URL.createObjectURL(
    new Blob(
      [
        "\ufeff" +
          [
            keys.map(label).map(field).join(","),
            ...rows.map((r) => keys.map((k) => field(r[k])).join(",")),
          ].join("\r\n"),
      ],
      { type: "text/csv;charset=utf-8;" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "epic-leads-" + fmt(Date.now()) + ".csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function Dashboard({
  data,
  refresh,
  logout,
  connection,
}: {
  data: Data;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
  connection: string;
}) {
  const [q, Q] = useState(""),
    [filter, F] = useState<Record<string, string>>({}),
    [page, paginate] = useState(0),
    [edit, select] = useState<Lead | null>(null),
    [ad, spend] = useState(String(data.ad_spend)),
    [msg, note] = useState(""),
    [working, pending] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { leads } = data;
  useEffect(() => {
    spend(String(data.ad_spend));
  }, [data.ad_spend]);
  useEffect(() => {
    if (edit && !dialog.current?.open) dialog.current?.showModal();
  }, [edit]);
  const rows = useMemo(() => {
    const query = q.toLowerCase().trim(),
      digits = q.replace(/\D/g, "");
    return leads
      .filter((l) => {
        const search =
          !query ||
          [l.full_name, l.city, l.zip_code, l.lead_code, l.phone, l.email].some(
            (v) => String(v).toLowerCase().includes(query),
          ) ||
          (digits.length >= 3 && l.phone.includes(digits));
        const date = fmt(l.created_at);
        return (
          search &&
          ["material", "traffic_source", "utm_campaign", "status"].every(
            (k) => !filter[k] || l[k] === filter[k],
          ) &&
          (!filter.start || date >= filter.start) &&
          (!filter.end || date <= filter.end)
        );
      })
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  }, [leads, q, filter]);
  function setFilter(k: string, v: string) {
    F((f) => ({ ...f, [k]: v }));
    paginate(0);
  }
  const day = fmt(Date.now()),
    lastWeek = fmt(Date.now() - 6 * 86400000),
    wins = leads.filter((l) => l.status === "Closed Won"),
    n = leads.length;
  const box = [
    ["Total leads", n],
    ["Today", leads.filter((l) => fmt(l.created_at) === day).length],
    ["Last 7 days", leads.filter((l) => fmt(l.created_at) >= lastWeek).length],
    [
      "This month",
      leads.filter((l) => fmt(l.created_at).slice(0, 7) === day.slice(0, 7))
        .length,
    ],
    [
      "Estimates sent",
      leads.filter((l) =>
        ["Estimate Sent", "Negotiating", "Closed Won"].includes(l.status),
      ).length,
    ],
    ["Closed won", wins.length],
    ["Lead-to-sale rate", ratio(wins.length, n)],
    [
      "Closed revenue",
      money(wins.reduce((s, l) => s + Number(l.final_sale_value), 0)),
    ],
    ["Cost per lead", n ? money(data.ad_spend / n) : "—"],
    [
      "Acquisition cost",
      wins.length ? money(data.ad_spend / wins.length) : "—",
    ],
  ];
  async function save(payload: Record<string, unknown>, close = false) {
    if (working) return;
    pending(true);
    note("");
    try {
      const r = await fetch("/api/admin/crm", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        d = await r.json();
      if (!r.ok) throw Error(d.error);
      if (close) select(null);
      await refresh();
      note("Changes saved.");
    } catch (e) {
      note(e instanceof Error ? e.message : "Unable to save.");
    } finally {
      pending(false);
    }
  }
  return (
    <main className="admin" id="main">
      <div className="admin-bar">
        <Logo />
        <div className="tool-row">
          <a href="/" className="button">
            View site
          </a>
          <button onClick={logout}>Sign out</button>
        </div>
      </div>
      <h1>Lead &amp; Sales Dashboard</h1>
      <p className="compact">
        Florida reporting time · Refreshes every 10 seconds
      </p>
      {connection && (
        <p role="alert" className="form-error">
          {connection}
        </p>
      )}
      <div className="stats">
        {box.map(([k, v]) => (
          <div className="stat" key={k}>
            <small>{k}</small>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <div className="ranks">
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            void save({ kind: "spend", ad_spend: Number(ad) });
          }}
        >
          <label>
            Ad spend, all time ($)
            <input
              type="number"
              step=".01"
              min="0"
              required
              value={ad}
              onChange={(e) => spend(e.target.value)}
            />
          </label>
          <button disabled={working}>Save ad spend</button>
        </form>
        {(["Cities", "Campaigns"] as const).map((k) => (
          <section key={k} className="panel">
            <h2>{k === "Cities" ? "Top cities" : "Top campaigns by leads"}</h2>
            {rank(leads, (l) =>
              k === "Cities" ? l.city : l.utm_campaign || l.traffic_source,
            ).map(([name, count]) => (
              <div className="rank" key={name}>
                <span>{name}</span>
                <strong>{count}</strong>
              </div>
            ))}
            {!n && <p>No leads yet.</p>}
          </section>
        ))}
      </div>
      <section className="panel">
        <h2>Landing page performance</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Variant",
                  "Visitors",
                  "Leads",
                  "Visitor-to-lead",
                  "Won",
                  "Lead-to-sale",
                ].map((s) => (
                  <th key={s}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {["A", "B"].map((v) => {
                const matches = leads.filter((l) => l.ab_variant === v),
                  won = matches.filter((l) => l.status === "Closed Won").length;
                return (
                  <tr key={v}>
                    <th>{v}</th>
                    <td>{data.visits?.[v] || 0}</td>
                    <td>{matches.length}</td>
                    <td>{ratio(matches.length, data.visits?.[v] || 0)}</td>
                    <td>{won}</td>
                    <td>{ratio(won, matches.length)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="help">
          Email notifications awaiting delivery: {data.pending_email}
        </p>
      </section>
      <h2>Lead management</h2>
      <div className="filters">
        <label>
          Search
          <input
            type="search"
            value={q}
            placeholder="Name, phone, ZIP, city or ID"
            onChange={(e) => {
              Q(e.target.value);
              paginate(0);
            }}
          />
        </label>
        {[
          ["material", "Material"],
          ["traffic_source", "Traffic source"],
          ["utm_campaign", "Campaign"],
          ["status", "Status"],
        ].map(([k, v]) => (
          <label key={k}>
            {v}
            <select
              value={filter[k] || ""}
              onChange={(e) => setFilter(k, e.target.value)}
            >
              <option value="">All</option>
              {(k === "status" ? statuses : uniq(leads, k)).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        ))}
        {["start", "end"].map((k, i) => (
          <label key={k}>
            {i ? "Through" : "From"}
            <input
              type="date"
              value={filter[k] || ""}
              onChange={(e) => setFilter(k, e.target.value)}
            />
          </label>
        ))}
      </div>
      <div className="tool-row">
        <strong>{rows.length} matching leads</strong>
        <button disabled={!rows.length} onClick={() => download(rows)}>
          Export filtered CSV
        </button>
        <button
          onClick={() => {
            F({});
            Q("");
            paginate(0);
          }}
        >
          Clear filters
        </button>
      </div>
      {msg && (
        <p role="status" className="help">
          {msg}
        </p>
      )}
      <div className="table-scroll panel">
        <table>
          <thead>
            <tr>
              {[
                "Reference / date",
                "Contact",
                "Project",
                "Source",
                "Status",
                "Details",
              ].map((v) => (
                <th key={v}>{v}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(page * 30, (page + 1) * 30).map((l) => (
              <tr key={l.id}>
                <td>
                  {l.lead_code}
                  <br />
                  {fmt(l.created_at)}
                </td>
                <td>
                  <strong>{l.full_name}</strong>
                  <br />
                  {l.phone}
                  <br />
                  {l.email}
                </td>
                <td>
                  {l.project_type}
                  <br />
                  {l.material} · {l.city}, FL {l.zip_code}
                </td>
                <td>
                  {l.traffic_source}
                  <br />
                  {l.utm_campaign}
                </td>
                <td>
                  <select
                    aria-label={"Status for " + l.lead_code}
                    value={l.status}
                    disabled={working}
                    onChange={(e) => save({ id: l.id, status: e.target.value })}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <button
                    onClick={() => {
                      select({ ...l });
                      note("");
                    }}
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p>No leads match these filters.</p>}
      </div>
      {rows.length > 30 && (
        <div className="tool-row">
          <button disabled={page === 0} onClick={() => paginate(page - 1)}>
            Previous
          </button>
          <span>Page {page + 1}</span>
          <button
            disabled={(page + 1) * 30 >= rows.length}
            onClick={() => paginate(page + 1)}
          >
            Next
          </button>
        </div>
      )}
      {edit && (
        <dialog
          ref={dialog}
          onCancel={() => select(null)}
          aria-label="Manage lead"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void save(
                {
                  id: edit.id,
                  status: edit.status,
                  estimated_value: Number(edit.estimated_value),
                  final_sale_value: Number(edit.final_sale_value),
                  internal_notes: edit.internal_notes,
                },
                true,
              );
            }}
          >
            <p>{edit.lead_code}</p>
            <h2>{edit.full_name}</h2>
            <p>
              {edit.phone} · {edit.email}
            </p>
            <p>
              {edit.project_type} · {edit.material} · {edit.project_size} ·{" "}
              {edit.timeline}
            </p>
            <p>
              {edit.city}, FL {edit.zip_code}
            </p>
            <p className="compact">
              Estimate contact: {edit.consent_estimate ? "Yes" : "No"} · Promo
              email: {edit.consent_promo ? "Yes" : "No"} ·{" "}
              {edit.consent_timestamp}
            </p>
            <label>
              Status
              <select
                value={edit.status}
                onChange={(e) => select({ ...edit, status: e.target.value })}
              >
                {statuses.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            {(["estimated_value", "final_sale_value"] as const).map((k, i) => (
              <label key={k}>
                {i ? "Final sale value ($)" : "Estimated value ($)"}
                <input
                  type="number"
                  step=".01"
                  min="0"
                  value={edit[k]}
                  onChange={(e) => select({ ...edit, [k]: e.target.value })}
                />
              </label>
            ))}
            <label>
              Internal notes
              <textarea
                rows={4}
                maxLength={4000}
                value={edit.internal_notes || ""}
                onChange={(e) =>
                  select({ ...edit, internal_notes: e.target.value })
                }
              />
            </label>
            {msg && <p role="status">{msg}</p>}
            <div className="tool-row">
              <button className="primary" disabled={working}>
                Save changes
              </button>
              <button type="button" onClick={() => select(null)}>
                Close
              </button>
            </div>
          </form>
        </dialog>
      )}
    </main>
  );
}
