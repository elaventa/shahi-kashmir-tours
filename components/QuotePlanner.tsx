"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { waLink } from "@/lib/format";
import { addQuote } from "@/lib/store";
import { Arrow } from "./Decor";

type Props = { whatsapp: string; destinations: { slug: string; name: string }[]; cities: string[] };

/**
 * "Get a free quote" planner (sits under the hero). Step 1: trip details in one bar.
 * Step 2: a small dialog for name and WhatsApp number, then the request opens in WhatsApp
 * and is saved to "My trips" on this device.
 */
export default function QuotePlanner({ whatsapp, destinations, cities }: Props) {
  const [dest, setDest] = useState<string[]>([]);
  const [from, setFrom] = useState("");
  const [mode, setMode] = useState<"fixed" | "flexible">("fixed");
  const [date, setDate] = useState("");
  const [month, setMonth] = useState("");
  const [days, setDays] = useState("5");
  const [pax, setPax] = useState("2 adults");
  const [openDest, setOpenDest] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [name, setName] = useState(""), [tel, setTel] = useState(""), [email, setEmail] = useState("");
  const [err, setErr] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const destRef = useRef<HTMLDivElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) => new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" }));
  }, []);
  const minDate = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 2); return d.toISOString().slice(0, 10); }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (destRef.current && !destRef.current.contains(e.target as Node)) setOpenDest(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  useEffect(() => {
    document.body.style.overflow = dialog ? "hidden" : "";
    if (dialog) setTimeout(() => firstField.current?.focus(), 50);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setDialog(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [dialog]);

  const destLabel = dest.length === 0 ? "All of Kashmir" : dest.length <= 2 ? dest.map((d) => destinations.find((x) => x.slug === d)?.name).join(", ") : `${dest.length} places`;
  const when = mode === "fixed" ? (date ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "") : month;

  function next(e: React.FormEvent) {
    e.preventDefault();
    const er = { when: !when };
    setErr(er);
    if (er.when) return;
    setSent(false);
    setDialog(true);
  }
  function send(e: React.FormEvent) {
    e.preventDefault();
    const er = { name: name.trim().length < 2, tel: tel.replace(/\D/g, "").length < 10, email: !!email && !/^\S+@\S+\.\S+$/.test(email) };
    setErr(er);
    if (er.name || er.tel || er.email) return;
    const details = [
      `Going to: ${destLabel}`, `Leaving from: ${from || "Not decided"}`,
      `Departure: ${when}${mode === "flexible" ? " (flexible)" : ""}`, `Duration: ${days} days`, `Travellers: ${pax}`,
    ];
    const msg = `Hello Shahi Kashmir Tours! Please send me a free quote.\n\n${details.join("\n")}\n\nName: ${name.trim()}\nPhone: ${tel.trim()}${email ? `\nEmail: ${email.trim()}` : ""}`;
    window.open(waLink(whatsapp, msg), "_blank");
    addQuote(`Free quote · ${destLabel}`, details);
    setSent(true);
  }

  return (
    <section className="planner-wrap" aria-label="Get a free quote">
      <form className="planner wrap" onSubmit={next} noValidate>
        <div className="pl-title"><span className="script">Plan your trip</span><small>Free quote in under a minute</small></div>

        <div className="pl-field" ref={destRef}>
          <span>Going to</span>
          <button type="button" className="pl-select" aria-expanded={openDest} onClick={() => setOpenDest(!openDest)}>{destLabel}</button>
          {openDest && (
            <div className="pl-pop" role="group" aria-label="Destinations">
              {destinations.map((d) => (
                <label key={d.slug}><input type="checkbox" checked={dest.includes(d.slug)} onChange={() => setDest(dest.includes(d.slug) ? dest.filter((x) => x !== d.slug) : [...dest, d.slug])} />{d.name}</label>
              ))}
              <button type="button" className="linkbtn" onClick={() => { setDest([]); setOpenDest(false); }}>All of Kashmir</button>
            </div>
          )}
        </div>

        <label className="pl-field">
          <span>Leaving from</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="">Select city</option>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>

        <div className={`pl-field when${err.when ? " err" : ""}`}>
          <span>
            Departure
            <span className="seg" role="radiogroup" aria-label="Date type">
              <button type="button" role="radio" aria-checked={mode === "fixed"} className={mode === "fixed" ? "on" : ""} onClick={() => setMode("fixed")}>Fixed</button>
              <button type="button" role="radio" aria-checked={mode === "flexible"} className={mode === "flexible" ? "on" : ""} onClick={() => setMode("flexible")}>Flexible</button>
            </span>
          </span>
          {mode === "fixed"
            ? <input type="date" min={minDate} value={date} onChange={(e) => { setDate(e.target.value); setErr({}); }} aria-label="Departure date" />
            : <select value={month} onChange={(e) => { setMonth(e.target.value); setErr({}); }} aria-label="Travel month"><option value="">Select month</option>{months.map((m) => <option key={m}>{m}</option>)}</select>}
        </div>

        <label className="pl-field sm">
          <span>Days</span>
          <select value={days} onChange={(e) => setDays(e.target.value)}>{Array.from({ length: 14 }, (_, i) => i + 2).map((d) => <option key={d}>{d}</option>)}</select>
        </label>

        <label className="pl-field">
          <span>Travellers</span>
          <select value={pax} onChange={(e) => setPax(e.target.value)}>
            {["1 adult", "2 adults", "2 adults + 1 child", "2 adults + 2 children", "3 adults", "4 adults", "Family (5–8)", "Group (9+)"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>

        <button className="pill pill-teal pl-go" type="submit">Get free quote <Arrow /></button>
        {err.when && <p className="pl-err" role="alert">Please choose a departure {mode === "fixed" ? "date" : "month"}.</p>}
      </form>

      {dialog && createPortal(
        <div className="qdim" onClick={() => setDialog(false)}>
          <div className="qdialog" role="dialog" aria-modal="true" aria-labelledby="qd-title" onClick={(e) => e.stopPropagation()}>
            <button className="qclose" onClick={() => setDialog(false)} aria-label="Close">✕</button>
            {sent ? (
              <div className="done">
                <div className="ok">✓</div>
                <h3 id="qd-title" className="caps">Request ready</h3>
                <p>WhatsApp has opened with your trip details — just press <b>send</b>. A trip planner from Srinagar will reply with options and prices.</p>
                <a href="/my-trips" className="pill pill-line">See it in My trips</a>
              </div>
            ) : (
              <form onSubmit={send} noValidate>
                <div className="script">Almost there</div>
                <h3 id="qd-title" className="caps">Where should we send your quote?</h3>
                <ul className="qsum">
                  <li><b>Going to</b>{destLabel}</li><li><b>From</b>{from || "Not decided"}</li>
                  <li><b>Departure</b>{when}</li><li><b>Duration</b>{days} days</li><li><b>Travellers</b>{pax}</li>
                </ul>
                <label className={`fld${err.name ? " err" : ""}`}><span>Your name</span><input ref={firstField} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /><em className="msg">Please enter your name</em></label>
                <label className={`fld${err.tel ? " err" : ""}`}><span>WhatsApp number</span><input type="tel" inputMode="tel" autoComplete="tel" value={tel} onChange={(e) => setTel(e.target.value)} placeholder="10-digit mobile number" /><em className="msg">Please enter a valid number</em></label>
                <label className={`fld${err.email ? " err" : ""}`}><span>Email (optional)</span><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /><em className="msg">Please check your email address</em></label>
                <button className="pill pill-teal pill-block" type="submit">Send my request on WhatsApp</button>
                <p className="qnote">Your details are only used to plan your trip. No payment needed.</p>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
