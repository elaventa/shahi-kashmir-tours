import Link from "next/link";
import { inr } from "@/lib/format";
import type { TourPackage } from "@/lib/types";
import { Arrow } from "./Decor";
import Img from "./Img";

export type CardPkg = Pick<TourPackage, "slug" | "title" | "nights" | "price" | "flag" | "tags" | "bestFor" | "bestTime" | "extras" | "stops" | "art"> & { img?: string | null };

export default function PackageCard({ p, hidden, delay = 0 }: { p: CardPkg; hidden?: boolean; delay?: number }) {
  return (
    <Link href={`/packages/${p.slug}`} className={`jcard reveal d${delay}${hidden ? " hide" : ""}`} aria-label={`${p.title}, ${p.nights} nights, from ${inr(p.price)} per person`}>
      <div className="ph">
        <Img src={p.img} art={p.art} alt={p.title} speed={-0.06} />
        {p.flag && <span className="flag">{p.flag}</span>}
        <span className="dur">{p.nights} nights · {p.nights + 1} days</span>
      </div>
      <div className="meta">
        <h3>{p.title}</h3>
        <div className="route">{p.stops.map((s) => s.place).join("  ·  ")}</div>
        <div className="foot">
          <span className="price">from <b>{inr(p.price)}</b> pp</span>
          <span className="go" aria-hidden="true"><Arrow /></span>
        </div>
      </div>
    </Link>
  );
}
