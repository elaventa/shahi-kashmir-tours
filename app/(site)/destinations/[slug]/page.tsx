import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Decor";
import Img from "@/components/Img";
import PackageCard from "@/components/PackageCard";
import PageHero from "@/components/PageHero";
import { toCard } from "@/lib/cards";
import { getDestination, getDestinations, getPackages } from "@/lib/content";
import { photo } from "@/lib/photos";
import { imageUrl } from "@/sanity/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getDestinations()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await getDestination((await params).slug);
  if (!d) return {};
  return {
    title: `${d.name} — Travel Guide & Tour Packages`,
    description: `${d.tagline}. ${d.description[0]?.slice(0, 120) || ""} Best time: ${d.bestTime}`,
    alternates: { canonical: `/destinations/${d.slug}` },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const [d, pkgs, all] = await Promise.all([getDestination(slug), getPackages(), getDestinations()]);
  if (!d) notFound();
  const img = imageUrl(d.image, 2000) || photo(d.photo, 2000);
  const visiting = pkgs.filter((p) => p.stops.some((s) => s.destination === d.slug));
  
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/destinations", label: "Destinations" }, { label: d.name }]}
        title={d.name} text={d.tagline} img={img} art={d.art}>
        <div className="tagrow"><span className="chip">Altitude {d.altitude}</span></div>
      </PageHero>
      <div className="wrap dest">
        <div className="reveal">
          <div className="caps sm gold" style={{ marginBottom: "1.4rem" }}>About {d.name}</div>
          <div className="prose">{d.description.map((t, i) => <p key={i}>{t}</p>)}</div>
          <div className="blk">
            <h2>Things to do</h2>
            <ul className="hl">{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>
        <aside className="side reveal d1">
          <div className="ph"><Img src={img} art={d.art} alt={d.name} speed={-0.06} /></div>
          <dl>
            <div><dt>Best time to visit</dt><dd>{d.bestTime}</dd></div>
            <div><dt>How to reach</dt><dd>{d.howToReach}</dd></div>
          </dl>
        </aside>
      </div>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="caps sm gold reveal">{visiting.length ? "Journeys that include it" : "Our journeys"}</div>
          <h2 className="display md reveal" style={{ margin: ".8rem 0 2.4rem" }}>{visiting.length ? `Visit ${d.name} with us` : `Add ${d.name} to any trip`}</h2>
          <div className="jgrid">{(visiting.length ? visiting : pkgs.slice(0, 3)).map((p, i) => <PackageCard key={p.slug} p={toCard(p)} delay={i % 3} />)}</div>
          <div className="best-links"><Link href="/packages" className="pill pill-line">All journeys <Arrow /></Link></div>
        </div>
      </section>
    </>
  );
}
