"use client";
import { useStore } from "@/lib/store";
import PackageCard, { type CardPkg } from "./PackageCard";

/** Packages this visitor looked at recently (stored on their device only). */
export default function RecentlyViewed({ all, exclude }: { all: CardPkg[]; exclude?: string }) {
  const [recent] = useStore<string[]>("recent", []);
  const list = recent.filter((s) => s !== exclude).map((s) => all.find((p) => p.slug === s)).filter(Boolean).slice(0, 3) as CardPkg[];
  if (!list.length) return null;
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="caps sm gold">Recently viewed</div>
        <h2 className="display md" style={{ margin: ".8rem 0 2.4rem" }}>Pick up where you left off</h2>
        <div className="jgrid">{list.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
      </div>
    </section>
  );
}
