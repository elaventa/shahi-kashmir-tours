import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Media from "@/components/Media";
import PackageCard from "@/components/PackageCard";
import PageHero from "@/components/PageHero";
import { toCard } from "@/lib/cards";
import { getDestination, getDestinations, getPackages } from "@/lib/content";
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
  const [d, pkgs] = await Promise.all([getDestination(slug), getPackages()]);
  if (!d) notFound();
  const visiting = pkgs.filter((p) => p.stops.some((s) => s.destination === d.slug));
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/destinations", label: "Destinations" }, { label: d.name }]}
        title={d.name} text={d.tagline} art={d.art} img={imageUrl(d.image, 1600)}>
        <span className="tag" style={{ marginTop: "1rem", display: "inline-flex" }}>Altitude {d.altitude}</span>
      </PageHero>
      <div className="wrap dest-layout">
        <div>
          <div className="prose">{d.description.map((t, i) => <p key={i}>{t}</p>)}</div>
          <div className="block">
            <h2>Top things to do</h2>
            <ul className="hl">{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>
        <div className="side">
          <div className="media" style={{ borderRadius: 20, height: 240 }}><Media className="media pmedia" src={imageUrl(d.image, 800)} art={d.art} alt={d.name} speed={-0.08} style={{ height: "100%" }} /></div>
          <div className="block"><h2>📅 Best time to visit</h2><p>{d.bestTime}</p></div>
          <div className="block"><h2>🚗 How to reach</h2><p>{d.howToReach}</p></div>
        </div>
      </div>
      <section style={{ paddingTop: "2rem" }}>
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">Packages</span>
            <h2>{visiting.length ? `Trips that include ${d.name}` : "Our Kashmir packages"}</h2>
            {!visiting.length && <p className="sub">We can add {d.name} to any trip. Ask us on WhatsApp.</p>}
          </div>
          <div className="grid">{(visiting.length ? visiting : pkgs.slice(0, 3)).map((p) => <PackageCard key={p.slug} p={toCard(p)} />)}</div>
          <Link href="/packages" className="more">See all packages →</Link>
        </div>
      </section>
    </>
  );
}
