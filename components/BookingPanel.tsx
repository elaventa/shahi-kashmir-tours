"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { durationLabel, inr, telLink, tierPrice, waLink } from "@/lib/format";
import { addQuote, pushRecent } from "@/lib/store";
import type { Settings, TourPackage } from "@/lib/types";
import SaveButton from "./SaveButton";

type Props = { p: TourPackage; tiers: Settings["tiers"]; whatsapp: string; phone: string; note: string;
  deposit?: number; confirmHours?: number; offer?: string; promise?: string };

export default function BookingPanel({ p, tiers, whatsapp, phone, note, deposit = 30, confirmHours = 24, offer, promise }: Props) {
  useEffect(() => { pushRecent(p.slug); }, [p.slug]);
  const [copied, setCopied] = useState(false);
  const [ad, setAd] = useState(2);
  const [ch, setCh] = useState(0);
  const [tier, setTier] = useState(tiers[0]?.name || "Standard");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [err, setErr] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  const minDate = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 2); return d.toISOString().slice(0, 10); }, []);
  const pp = tierPrice(p, tier, tiers);
  const total = pp * ad;
  const people = `${ad} adult${ad > 1 ? "s" : ""}${ch ? ` + ${ch} child${ch > 1 ? "ren" : ""}` : ""}`;

  function send() {
    const e = { date: !date, name: name.trim().length < 2, tel: tel.replace(/\D/g, "").length < 10 };
    setErr(e);
    if (e.date || e.name || e.tel) {
      panel.current?.querySelector(".fld.err")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const nice = new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    const msg = `Hello Shahi Kashmir Tours! I'd like to book:\n\n🏔️ ${p.title} (${durationLabel(p)})\n📅 Travel date: ${nice}\n👥 ${people}\n🏨 Hotel type: ${tier}\n💰 Website price: ${inr(pp)} per person (${inr(total)} for ${ad} adult${ad > 1 ? "s" : ""})\n\nName: ${name.trim()}\nPhone: ${tel.trim()}`;
    window.open(waLink(whatsapp, msg), "_blank");
    addQuote(p.title, [`Travel date: ${nice}`, people, `Hotel type: ${tier}`, `${inr(pp)} per person · ${inr(total)} total`]);
    setSent(true);
    panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const Step = ({ label, sub, v, set, min }: { label: string; sub: string; v: number; set: (n: number) => void; min: number }) => (
    <div className="step">
      <em>{label}<small>{sub}</small></em>
      <div>
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={v <= min} onClick={() => set(Math.max(min, v - 1))}>−</button>
        <b aria-live="polite">{v}</b>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={v >= 12} onClick={() => set(Math.min(12, v + 1))}>+</button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="bk" id="book" ref={panel} aria-label="Book this trip">
        {sent ? (
          <div className="done">
            <div className="ok">✓</div>
            <h2>Request ready!</h2>
            <p>WhatsApp has opened with your trip details. Just press <b>send</b> and our team will reply with hotel names and confirmation.</p>
            <a className="pill pill-line pill-block" href={telLink(phone)}>WhatsApp didn&apos;t open? Call {phone}</a>
            <button className="linkbtn" style={{ marginTop: "1rem" }} onClick={() => setSent(false)}>Edit my request</button>
          </div>
        ) : (
          <>
            <h2>Reserve your journey</h2>
            <p className="s">No payment now — we confirm everything on WhatsApp.</p>
            <div className="from">
              {p.wasPrice && p.wasPrice > p.price && tier === (tiers[0]?.name || "Standard") && <s>{inr(p.wasPrice)}</s>}
              <b>{inr(pp)}</b><small>per person · {tier}</small>
            </div>
            <ul className="bk-facts">
              <li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Confirmation within {confirmHours} hours</li>
              <li><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></svg>Pay {deposit}% to confirm · {inr(total * deposit / 100)} for {ad} adult{ad > 1 ? "s" : ""}</li>
              {p.validUntil && <li><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Price valid for travel until {new Date(p.validUntil).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</li>}
            </ul>
            {offer && <div className="offer"><b>Complimentary</b>{offer}</div>}
            <label className={`fld${err.date ? " err" : ""}`}>
              <span>Travel date</span>
              <input type="date" min={minDate} value={date} onChange={(e) => { setDate(e.target.value); setErr({ ...err, date: false }); }} />
              <em className="msg">Please pick a travel date</em>
            </label>
            <div className="fld">
              <span>Travellers</span>
              <Step label="Adults" sub="12+ years" v={ad} set={setAd} min={1} />
              <Step label="Children" sub="Under 12 · priced in your quote" v={ch} set={setCh} min={0} />
            </div>
            <div className="fld">
              <span>Hotel type</span>
              <div className="tiers" role="radiogroup">
                {tiers.map((t) => (
                  <label key={t.name} className={tier === t.name ? "on" : ""}>
                    <input type="radio" name="tier" checked={tier === t.name} onChange={() => setTier(t.name)} />
                    <span>{t.name}<small>{t.description}</small></span>
                    <em>{inr(tierPrice(p, t.name, tiers))}</em>
                  </label>
                ))}
              </div>
            </div>
            <div className="sum" aria-live="polite">
              <div><span>{tier} · {inr(pp)} × {ad} adult{ad > 1 ? "s" : ""}</span><span>{inr(total)}</span></div>
              {ch > 0 && <div><span>{ch} child{ch > 1 ? "ren" : ""}</span><span>In your quote</span></div>}
              {ad === 1 && <div><span>Single room supplement</span><span>In your quote</span></div>}
              <div className="tot"><span>Estimated total</span><b>{inr(total)}</b></div>
            </div>
            <label className={`fld${err.name ? " err" : ""}`}>
              <span>Your name</span>
              <input autoComplete="name" placeholder="Full name" value={name} onChange={(e) => { setName(e.target.value); setErr({ ...err, name: false }); }} />
              <em className="msg">Please enter your name</em>
            </label>
            <label className={`fld${err.tel ? " err" : ""}`}>
              <span>WhatsApp number</span>
              <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={tel} onChange={(e) => { setTel(e.target.value); setErr({ ...err, tel: false }); }} />
              <em className="msg">Please enter a valid mobile number</em>
            </label>
            <button className="pill pill-teal pill-block" onClick={send}>Send booking request on WhatsApp</button>
            {promise && <div className="promise"><b>Our price promise</b>{promise}</div>}
            <div className="bk-share">
              <SaveButton slug={p.slug} title={p.title} variant="inline" />
              <button type="button" className="save-btn inline" onClick={async () => {
                const url = window.location.href;
                try { if (navigator.share) { await navigator.share({ title: p.title, url }); return; } await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
              }}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" /></svg><span>{copied ? "Link copied" : "Share"}</span></button>
            </div>
            <div className="assure">
              <span>{note}</span>
              <span>Free changes before you confirm</span>
              <span>Reply from our Srinagar team, usually within an hour</span>
            </div>
          </>
        )}
      </aside>
      {!sent && (
        <div className="pbar">
          <div><small>{inr(pp)} × {ad} · {tier}</small><b>{inr(total)}</b></div>
          <a className="pill pill-teal" href="#book">Book this journey</a>
        </div>
      )}
    </>
  );
}
