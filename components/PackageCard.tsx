import Link from "next/link";
import { durationLabel, inr } from "@/lib/format";
import type { TourPackage } from "@/lib/types";
import Media from "./Media";

export type CardPkg = Pick<TourPackage, "slug" | "title" | "nights" | "price" | "flag" | "tags" | "bestFor" | "bestTime" | "extras" | "stops" | "art"> & { img?: string | null };

export default function PackageCard({ p, hidden }: { p: CardPkg; hidden?: boolean }) {
  return (
    <Link href={`/packages/${p.slug}`} className={`card reveal${hidden ? " hide" : ""}`} aria-label={`${p.title}, ${durationLabel(p)}, from ${inr(p.price)} per person`}>
      <div className="pic">
        <Media className="media pmedia" src={p.img} art={p.art} alt={p.title} style={{ height: "100%" }} speed={-0.07} />
        <span className="badge">{durationLabel(p)}</span>
        {p.flag && <span className="flag">{p.flag}</span>}
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <div className="stops">{p.stops.map((s, i) => <span key={i}>{s.place}{s.nights ? ` · ${s.nights}N` : ""}</span>)}</div>
        <div className="meta">
          <span>👍 <b>Best for:</b> {p.bestFor}</span>
          <span>📅 <b>Best time:</b> {p.bestTime}</span>
          {p.extras.length > 0 && <span>➕ <b>Also included:</b> {p.extras.join(", ")}</span>}
        </div>
        <div className="price-row">
          <div className="price"><small>From, per person</small><b>{inr(p.price)}</b></div>
          <div className="price-note">{inr(p.price * 2)}<br />for 2 people</div>
        </div>
        <span className="btn btn-gold btn-block">View plan &amp; book</span>
      </div>
    </Link>
  );
}
