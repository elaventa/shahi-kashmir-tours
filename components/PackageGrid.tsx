"use client";
import { useState } from "react";
import PackageCard, { type CardPkg } from "./PackageCard";

const FILTERS = [
  { f: "all", label: "All trips" }, { f: "couple", label: "💑 Couples" }, { f: "family", label: "👨‍👩‍👧 Families" },
  { f: "snow", label: "❄️ Snow" }, { f: "short", label: "⏱️ Short trips" }, { f: "offbeat", label: "🧭 Offbeat" },
];

export default function PackageGrid({ packages }: { packages: CardPkg[] }) {
  const [f, setF] = useState("all");
  const shown = (p: CardPkg) => f === "all" || p.tags.includes(f);
  const available = FILTERS.filter((x) => x.f === "all" || packages.some((p) => p.tags.includes(x.f)));
  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter packages">
        {available.map((x) => (
          <button key={x.f} role="tab" aria-selected={f === x.f} className={f === x.f ? "on" : ""} onClick={() => setF(x.f)}>{x.label}</button>
        ))}
      </div>
      <div className="grid">
        {packages.map((p) => <PackageCard key={p.slug} p={p} hidden={!shown(p)} />)}
      </div>
    </>
  );
}
