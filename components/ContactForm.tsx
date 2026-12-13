"use client";
import { useMemo, useState } from "react";
import { waLink } from "@/lib/format";

export default function ContactForm({ whatsapp, light }: { whatsapp: string; light?: boolean }) {
  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) =>
      new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" }));
  }, []);
  const [name, setName] = useState(""), [tel, setTel] = useState(""), [month, setMonth] = useState("Not sure yet");
  const [err, setErr] = useState({ name: false, tel: false });
  return (
    <form className={`qform reveal${light ? " light" : ""}`} noValidate onSubmit={(e) => {
      e.preventDefault();
      const er = { name: name.trim().length < 2, tel: tel.replace(/\D/g, "").length < 10 };
      setErr(er); if (er.name || er.tel) return;
      window.open(waLink(whatsapp, `Hello Shahi Kashmir Tours! Please send me a trip plan.\nName: ${name.trim()}\nPhone: ${tel.trim()}\nTravelling: ${month}`), "_blank");
    }}>
      <h3>Get a free trip plan</h3>
      <p className="s">Tell us 3 things. We&apos;ll send a plan and price on WhatsApp.</p>
      <label className={`field${err.name ? " err" : ""}`}><span>Your name</span>
        <input autoComplete="name" placeholder="e.g. Priya Sharma" value={name} onChange={(e) => { setName(e.target.value); setErr({ ...err, name: false }); }} />
        <em className="msg">Please enter your name</em></label>
      <label className={`field${err.tel ? " err" : ""}`}><span>WhatsApp number</span>
        <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={tel} onChange={(e) => { setTel(e.target.value); setErr({ ...err, tel: false }); }} />
        <em className="msg">Please enter a valid number</em></label>
      <label className="field"><span>When are you travelling?</span>
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option>Not sure yet</option>{months.map((m) => <option key={m}>{m}</option>)}
        </select></label>
      <button className="btn btn-gold btn-block" type="submit">Send on WhatsApp</button>
    </form>
  );
}
