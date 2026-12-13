"use client";
import { useState } from "react";
import PackageCard, { type CardPkg } from "./PackageCard";

const FILTERS = [
  { f: "all", label: "All journeys" }, { f: "snow", label: "Snow" }, { f: "couple", label: "Honeymoon" },
  { f: "family", label: "Family" }, { f: "short", label: "Short breaks" }, { f: "offbeat", label: "Offbeat" },
];

export default function PackageGrid({ packages, heading }: { packages: CardPkg[]; heading?: React.ReactNode }) {
  const [f, setF] = useState("all");
  const avail = FILTERS.filter((x) => x.f === "all" || packages.some((p) => p.tags.includes(x.f)));
  return (
    <>
      <div className="jhead">
        {heading}
        <div className="tabs" role="tablist" aria-label="Filter journeys">
          {avail.map((x) => <button key={x.f} role="tab" aria-selected={f === x.f} className={f === x.f ? "on" : ""} onClick={() => setF(x.f)}>{x.label}</button>)}
        </div>
      </div>
      <div className="jgrid">
        {packages.map((p, i) => <PackageCard key={p.slug} p={p} delay={i % 3} hidden={f !== "all" && !p.tags.includes(f)} />)}
      </div>
    </>
  );
}
