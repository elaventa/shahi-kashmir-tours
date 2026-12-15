import Link from "next/link";
import { inr } from "@/lib/format";
import type { TourPackage } from "@/lib/types";
import { Arrow } from "./Decor";
import Img from "./Img";
import SaveButton from "./SaveButton";

export type CardPkg = Pick<TourPackage, "slug" | "title" | "nights" | "price" | "flag" | "tags" | "bestFor" | "bestTime" | "extras" | "stops" | "art" | "category" | "wasPrice" | "months"> & { img?: string | null; order?: number };

const INCL = [
  ["Meals", <svg key="m" viewBox="0 0 24 24"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9" /></svg>],
  ["Hotel", <svg key="h" viewBox="0 0 24 24"><path d="M3 20V8l9-5 9 5v12M9 20v-6h6v6" /></svg>],
  ["Cab", <svg key="c" viewBox="0 0 24 24"><path d="M5 16V11l2-5h10l2 5v5M3 16h18M7 19a1 1 0 1 0 0-2M17 19a1 1 0 1 0 0-2" /></svg>],
  ["Sightseeing", <svg key="s" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /></svg>],
] as const;

export default function PackageCard({ p, hidden, delay = 0 }: { p: CardPkg; hidden?: boolean; delay?: number }) {
  const off = p.wasPrice && p.wasPrice > p.price ? Math.round((1 - p.price / p.wasPrice) * 100) : 0;
  const route = p.stops.map((s) => (s.nights ? `${s.place} ${s.nights}N` : s.place)).join(" · ");
  return (
    <Link href={`/packages/${p.slug}`} className={`jcard reveal d${delay}${hidden ? " hide" : ""}`} aria-label={`${p.title}, ${p.nights} nights, from ${inr(p.price)} per person`}>
      <div className="ph">
        <Img src={p.img} art={p.art} alt={p.title} speed={-0.06} />
        {p.flag && <span className="flag">{p.flag}</span>}
        <SaveButton slug={p.slug} title={p.title} />
        <span className="dur">{p.nights} nights · {p.nights + 1} days</span>
      </div>
      <div className="meta">
        {p.category && <span className="cat">{p.category}</span>}
        <h3>{p.title}</h3>
        <div className="route">{route}</div>
        <ul className="incl-icons" aria-label="Included">
          {INCL.map(([label, icon]) => <li key={label}>{icon}<span>{label}</span></li>)}
        </ul>
        <div className="foot">
          <span className="price">
            {off > 0 && <s>{inr(p.wasPrice!)}</s>}
            from <b>{inr(p.price)}</b> pp
            {off > 0 && <em className="off">{off}% off</em>}
          </span>
          <span className="go" aria-hidden="true"><Arrow /></span>
        </div>
      </div>
    </Link>
  );
}
