"use client";
import { useEffect, useRef, useState } from "react";
import { questions } from "../lib/catalog";
import { adsAllowed, attribution, track } from "../components/tracking";
import { Arrow } from "../components/brand";
type Preset = { project?: string; material?: string; city?: string; experiment?: "A" | "B" };
const phoneFormat = (v: string) => {
  let d = v.replace(/\D/g, "");
  if (d.length === 11 && d[0] === "1") d = d.slice(1);
  d = d.slice(0, 10);
  return d.length > 6
    ? "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6)
    : d.length > 3
      ? "(" + d.slice(0, 3) + ") " + d.slice(3)
      : d;
};
const choiceHints = [
  [],
  [
    "Engineered, nonporous surface",
    "Natural mineral patterns",
    "Classic soft veining",
    "Natural stone with flowing movement",
    "Help me compare my options",
  ],
  [
    "A vanity, bar top, or compact kitchen",
    "A standard kitchen or island",
    "A larger kitchen or multiple rooms",
    "We can measure it together",
  ],
  [],
];
export default function Estimate({ project, material, city, experiment }: Preset) {
  const compact = experiment === "B";
  const experimentData = experiment ? { experiment: "visual4_form", variant: experiment } : {};
  const preset = questions[0].options.includes(project || "")
    ? project || ""
    : "";
  const [step, go] = useState(compact ? 0 : preset ? 1 : 0),
    [answers, setAnswers] = useState([
      preset,
      questions[1].options.includes(material || "") ? material || "" : compact ? "Not sure yet" : "",
      compact ? "Not sure yet" : "",
      "",
    ]);
  const [zip, setZip] = useState(""),
    [geo, setGeo] = useState({ zip: "", city: "" }),
    [zipError, setZipError] = useState(""),
    [checking, check] = useState(false),
    [recheck, retryZip] = useState(0);
  const [name, N] = useState(""),
    [phone, P] = useState(""),
    [email, E] = useState(""),
    [consent, C] = useState(false),
    [promo, M] = useState(false);
  const [err, error] = useState(""),
    [busy, B] = useState(false),
    [receipt, done] = useState("");
  const lock = useRef(false),
    started = useRef(false),
    sent = useRef(false),
    completed = useRef(new Set<number>()),
    requestId = useRef(""),
    trap = useRef<HTMLInputElement>(null),
    heading = useRef<HTMLHeadingElement>(null),
    initial = useRef(true),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function begin() {
    if (!started.current) {
      track("FormStart", experimentData);
      started.current = true;
    }
  }
  function complete(i: number) {
    if (!completed.current.has(i)) {
      track("FormStepCompleted", { step: i + 1, ...experimentData });
      completed.current.add(i);
    }
  }
  useEffect(() => {
    if (experiment) track("Visual4FormExposure", { variant: experiment });
  }, [experiment]);
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [preset]);
  useEffect(() => {
    if (initial.current) {
      initial.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [step, receipt]);
  useEffect(() => {
    if (step !== 4 || zip.length !== 5) {
      check(false);
      return;
    }
    const abort = new AbortController();
    check(true);
    setZipError("");
    fetch("/api/zip?zip=" + zip, { signal: abort.signal })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw Error(d.error);
        if (!abort.signal.aborted) setGeo({ zip, city: d.city });
      })
      .catch((e) => {
        if (!abort.signal.aborted)
          setZipError(e.message || "ZIP lookup failed. Please try again.");
      })
      .finally(() => {
        if (!abort.signal.aborted) check(false);
      });
    return () => abort.abort();
  }, [step, zip, recheck]);
  function choose(v: string) {
    if (lock.current) return;
    lock.current = true;
    begin();
    if (step === 1 && preset) complete(0);
    setAnswers((prev) => prev.map((a, i) => (i === step ? v : a)));
    complete(step);
    error("");
    timer.current = setTimeout(() => {
      lock.current = false;
      go(step + 1);
    }, 110);
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sent.current) return;
    error("");
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2 || digits.length !== 10 || !consent) {
      error("Enter your name, ten-digit phone number, and contact permission.");
      return;
    }
    sent.current = true;
    B(true);
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: digits,
          email,
          answers,
          zip,
          consent,
          promo,
          request_id: requestId.current,
          website: trap.current?.value,
          attribution: attribution(),
          allowAds: adsAllowed(),
        }),
        signal: AbortSignal.timeout(20000),
      });
      const r = await response.json();
      if (!response.ok || !r.lead_code || !r.event_id)
        throw Error(
          r.error || "We could not save this request. Please try again.",
        );
      done(r.lead_code);
      if (compact) complete(2);
      track("Lead", { event_id: r.event_id, ...experimentData });
      track("EstimateRequested", { event_id: r.event_id, ...experimentData });
      if (experiment) track("Visual4FormConversion", { variant: experiment, event_id: r.event_id });
      try {
        const hv = sessionStorage.getItem("epic_v4_headline_seen");
        if (hv === "A" || hv === "B") track("Visual4HeadlineConversion", { variant: hv, event_id: r.event_id });
      } catch {}
    } catch (e) {
      error(
        e instanceof Error && e.name !== "TimeoutError"
          ? e.message
          : "The connection timed out. Your answers are here. Try again.",
      );
    } finally {
      B(false);
      sent.current = false;
    }
  }
  const visibleStep = compact ? step === 0 ? 1 : step === 4 ? 2 : 3 : step + 1;
  const totalSteps = compact ? 3 : 6;
  const title =
    (compact && step === 0 ? "Tell us about your project" : compact && step === 4 ? "Location & timeline" : undefined) || questions[step]?.title ||
    (step === 4
      ? "Where is your project located?"
      : "You’re one step away from your free estimate!");
  if (receipt)
    return (
      <section className="form-card receipt" role="status">
        <div className="checkmark">✓</div>
        <h2 ref={heading} tabIndex={-1}>
          Thank you! Your request has been received.
        </h2>
        <p>
          Our team will contact you to discuss your countertop project and
          provide your free estimate.
        </p>
        <strong className="protocol">{receipt}</strong>
        <dl>
          {[
            ["Project", answers[0]],
            ["Material", answers[1]],
            ["Size", answers[2]],
            ["Timeline", answers[3]],
            ["Location", geo.city + ", FL " + zip],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="epic-v5-receipt-actions">
          <a className="cta" href={"sms:+14076947743?body=" + encodeURIComponent(["Hi EPIC Countertop, I have submitted estimate request " + receipt + ".", "Project: " + answers[0], "Material: " + answers[1], "Size: " + answers[2], "Timeline: " + answers[3], "ZIP: " + zip].join("\n"))} onClick={() => track("ClickSMS", { location: "estimate_receipt" })}>Text My Request <Arrow /></a>
          <p className="micro">Your request is already saved. Texting is optional and opens your messaging app.</p>
        </div>
        <a href="/" className="text-link">
          Return home
        </a>
      </section>
    );
  return (
    <section id="estimate" className="form-card" aria-label="Free estimate">
      <div className="progress-head">
        <strong>Step {visibleStep} of {totalSteps}</strong>
        <span>{Math.round((visibleStep * 100) / totalSteps)}% complete</span>
      </div>
      <progress aria-label="Estimate progress" max={totalSteps} value={visibleStep} />
      <div className="form-inner">
        {step > 0 && (
          <button
            type="button"
            className="back"
            disabled={busy}
            onClick={() => {
              if (lock.current) return;
              error("");
              go(compact ? step === 5 ? 4 : 0 : step - 1);
            }}
          >
            ← {compact ? "Back" : step === 1 && preset ? "Change project" : "Previous question"}
          </button>
        )}
        <h2 ref={heading} tabIndex={-1}>
          {title}
        </h2>
        {compact && step === 0 ? (
          <form onSubmit={(event) => {
            event.preventDefault();
            if (!questions[0].options.includes(answers[0]) || !questions[1].options.includes(answers[1])) return;
            begin(); complete(0); go(4);
          }}>
            <label>What are you remodeling?
              <select required value={answers[0]} onChange={event => { begin(); setAnswers(a => a.map((v, i) => i === 0 ? event.target.value : v)); }}>
                <option value="" disabled>Choose your project</option>
                {questions[0].options.map(v => <option key={v}>{v}</option>)}
              </select>
            </label>
            <label>Preferred material
              <select required value={answers[1]} onChange={event => { begin(); setAnswers(a => a.map((v, i) => i === 1 ? event.target.value : v)); }}>
                {questions[1].options.map(v => <option key={v}>{v}</option>)}
              </select>
            </label>
            <button className="cta">Continue <Arrow /></button>
          </form>
        ) : step < 4 ? (
          <>
            <p className="muted">
              {step === 0
                ? "Select one project to get started."
                : step === 1
                  ? "For your " + answers[0].toLowerCase() + "."
                  : step === 2
                    ? "An approximate size is all we need."
                    : "Choose the timing that works for you."}
            </p>
            <div className="choices">
              {questions[step].options.map((v, i) => (
                <button
                  type="button"
                  key={v}
                  aria-pressed={answers[step] === v}
                  onClick={() => choose(v)}
                >
                  <span>
                    <strong>{v}</strong>
                    {choiceHints[step]?.[i] && (
                      <small>{choiceHints[step][i]}</small>
                    )}
                  </span>
                  <span aria-hidden="true">
                    {answers[step] === v ? "✓" : "›"}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : step === 4 ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (geo.zip === zip && geo.city && !checking && (!compact || questions[3].options.includes(answers[3]))) {
                complete(compact ? 1 : 4);
                go(5);
              }
            }}
          >
            <p className="muted">
              {city
                ? "Planning a project in " + city + "? Enter its ZIP code."
                : "Enter your Florida project ZIP code to check service availability."}
            </p>
            <label>
              Project ZIP code
              <input
                required
                inputMode="numeric"
                pattern="[0-9]{5}"
                maxLength={5}
                autoComplete="postal-code"
                value={zip}
                onChange={(e) => {
                  setZip(e.target.value.replace(/\D/g, ""));
                  setZipError("");
                  setGeo({ zip: "", city: "" });
                }}
                placeholder="e.g. 32801"
              />
            </label>
            <div aria-live="polite">
              {checking ? (
                <p>Checking ZIP code…</p>
              ) : zipError ? (
                <p className="form-error">
                  {zipError}{" "}
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => retryZip(recheck + 1)}
                  >
                    Check again
                  </button>
                </p>
              ) : geo.zip === zip && geo.city ? (
                <p className="geo-ok">✓ Service available in {geo.city}, FL</p>
              ) : null}
            </div>
            {compact && <>
              <label>Approximate project size
                <select value={answers[2]} onChange={event => setAnswers(a => a.map((v, i) => i === 2 ? event.target.value : v))}>
                  {questions[2].options.map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
              <label>When would you like to start?
                <select required value={answers[3]} onChange={event => setAnswers(a => a.map((v, i) => i === 3 ? event.target.value : v))}>
                  <option value="" disabled>Choose your timing</option>
                  {questions[3].options.map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
            </>}
            <button
              className="cta"
              disabled={checking || !geo.city || geo.zip !== zip || (compact && !answers[3])}
            >
              Continue <Arrow />
            </button>
          </form>
        ) : (
          <form onSubmit={submit}>
            <p className="muted">
              {geo.city}, FL {zip} · {answers[1]}
            </p>
            <label>
              Full name
              <input
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                value={name}
                onChange={(e) => N(e.target.value)}
              />
            </label>
            <label>
              Phone number
              <input
                required
                type="tel"
                autoComplete="tel"
                placeholder="(407) 555-0123"
                value={phone}
                onChange={(e) => P(phoneFormat(e.target.value))}
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                maxLength={254}
                autoComplete="email"
                value={email}
                onChange={(e) => E(e.target.value)}
              />
            </label>
            <div className="trap" aria-hidden="true">
              <label>
                Leave blank
                <input tabIndex={-1} ref={trap} autoComplete="off" />
              </label>
            </div>
            <label className="check">
              <input
                required
                type="checkbox"
                checked={consent}
                onChange={(e) => C(e.target.checked)}
              />
              <span>
                I authorize EPIC Countertop to contact me by phone, text, or
                email about this estimate.{" "}
                <a target="_blank" rel="noopener" href="/privacy-policy">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a target="_blank" rel="noopener" href="/terms-of-service">
                  Terms of Service
                </a>
                .
              </span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={promo}
                onChange={(e) => M(e.target.checked)}
              />
              <span>
                Optional: Email me design ideas and promotional offers. I can
                unsubscribe at any time.
              </span>
            </label>
            {err && (
              <p className="form-error" role="alert">
                {err}
              </p>
            )}
            <button className="cta" disabled={busy}>
              {busy
                ? "Sending your request…"
                : err
                  ? "Try again"
                  : "Get My Free Estimate"}{" "}
              <Arrow />
            </button>
            <p className="micro">Free estimate. No obligation.</p>
          </form>
        )}
      </div>
    </section>
  );
}
