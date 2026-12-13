import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/Media";
import PageHero from "@/components/PageHero";
import { Seasons } from "@/components/Sections";
import { getDestinations } from "@/lib/content";
import { imageUrl } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Kashmir Destinations — Srinagar, Gulmarg, Pahalgam & more",
  description: "A simple guide to the places in our Kashmir trips: what to see, best time to visit and how to get there.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage() {
  const dests = await getDestinations();
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Destinations" }]} title="Places to visit in Kashmir"
        text="A quick, simple guide to every stop in our trips — what to see, when to go and how far it is from Srinagar." />
      <section className="places" style={{ paddingTop: "3rem" }}>
        <div className="wrap">
          <div className="pgrid" style={{ display: "grid" }}>
            {dests.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="place reveal">
                <div className="pclip"><Media className="media pmedia" src={imageUrl(d.image, 700)} art={d.art} alt={d.name} speed={-0.07} style={{ height: "100%" }} /></div>
                <div><h3>{d.name} <small>{d.altitude}</small></h3><p>{d.tagline}</p><span className="more" style={{ marginTop: ".6rem", fontSize: ".88rem" }}>Read guide →</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Seasons />
    </>
  );
}
