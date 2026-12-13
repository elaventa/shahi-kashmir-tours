"use client";
import Link from "next/link";
import { useState } from "react";
import { durationLabel, inr } from "@/lib/format";
import type { CardPkg } from "./PackageCard";
import Img from "./Img";
import { Arrow } from "./Decor";

const Q = [
  { q: "Who's travelling?", k: "who", o: [["💑", "Couple", "couple"], ["👨‍👩‍👧", "Family", "family"], ["🧑‍🤝‍🧑", "Friends", "friends"], ["🎒", "Solo", "solo"]] },
  { q: "What do you want most?", k: "want", o: [["❄️", "Snow", "snow"], ["🛶", "Relax & romance", "relax"], ["🌲", "See everything", "all"], ["🧭", "Quiet, offbeat places", "offbeat"]] },
  { q: "How many days?", k: "len", o: [["⏱️", "3–4 days", "short"], ["📅", "5–6 days", "mid"], ["🗓️", "7+ days", "long"]] },
] as const;

/** Scores every package against the answers, so it keeps working when packages change in the CMS. */
function suggest(a: Record<string, string>, list: CardPkg[]): CardPkg {
  const want: Record<string, number> = { short: 4, mid: 5.5, long: 7.5 };
  let best = list[0], bestScore = -1e9;
  for (const p of list) {
    let s = 0;
    const t = p.tags;
    if (a.want === "snow" && t.includes("snow")) s += 6;
    if (a.want === "offbeat") s += t.includes("offbeat") ? 10 : -4;
    if (a.want === "relax" && t.includes("couple")) s += 4;
    if (a.want === "all") s += p.stops.length * 1.5;
    if (a.who === "couple" && t.includes("couple")) s += 3;
    if (a.who === "family" && t.includes("family")) s += 3;
    if ((a.who === "friends" || a.who === "solo") && (t.includes("snow") || t.includes("offbeat"))) s += 2;
    if (a.who !== "couple" && p.flag?.toUpperCase().includes("COUPLE")) s -= 5;
    if (t.includes("short") && a.len === "short") s += 5;
    s -= Math.abs(p.nights - (want[a.len] ?? 5)) * 1.5;
    if (s > bestScore) { bestScore = s; best = p; }
  }
  return best;
}

export default function TripFinder({ packages }: { packages: CardPkg[] }) {
  const [a, setA] = useState<Record<string, string>>({});
  const [i, setI] = useState(0);
  if (!packages.length) return null;
  if (i >= Q.length) {
    const p = suggest(a, packages);
    return (
      <div>
        <div className="qbar"><span style={{ width: "100%" }} /></div>
        <small className="caps xs gold">We suggest</small>
        <div className="match" style={{ marginTop: ".6rem" }}>
          <div className="pic"><Img src={p.img} art={p.art} alt={p.title} /></div>
          <div>
            <h4>{p.title}</h4>
            <p>{durationLabel(p)} · from {inr(p.price)} per person<br />Best for {p.bestFor.toLowerCase()}</p>
            <div className="acts">
              <Link className="pill pill-teal" href={`/packages/${p.slug}`}>View the journey <Arrow /></Link>
              <button className="linkbtn" onClick={() => { setA({}); setI(0); }}>Start again</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  const s = Q[i];
  return (
    <div>
      <div className="qbar"><span style={{ width: `${((i + 1) / Q.length) * 100}%` }} /></div>
      <small className="caps xs gold">Step {i + 1} of {Q.length}</small>
      <div className="qt">{s.q}</div>
      <div className="opts">
        {s.o.map((o) => (
          <button key={o[2]} onClick={() => { setA({ ...a, [s.k]: o[2] }); setI(i + 1); }}><span>{o[0]}</span>{o[1]}</button>
        ))}
      </div>
      {i > 0 && <button className="linkbtn" style={{ marginTop: "1rem" }} onClick={() => setI(i - 1)}>← Back</button>}
    </div>
  );
}
