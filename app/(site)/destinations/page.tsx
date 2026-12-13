import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Decor";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import { Seasons } from "@/components/Sections";
import { getDestinations } from "@/lib/content";
import { photo, PH } from "@/lib/photos";
import { imageUrl } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Kashmir Destinations — Srinagar, Gulmarg, Pahalgam & more",
  description: "A guide to the places in our Kashmir journeys: what to see, when to go and how to get there.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage() {
  const dests = await getDestinations();
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Destinations" }]} img={photo(PH.snowPines, 2000)} title="The places we love"
        text="From the lakes of Srinagar to the snowfields of Gulmarg and the hidden valley of Gurez — a guide to every stop in our journeys." />
      <section className="sec">
        <div className="wrap jgrid">
          {dests.map((d, i) => (
            <Link key={d.slug} href={`/destinations/${d.slug}`} className={`jcard reveal d${i % 3}`}>
              <div className="ph"><Img src={imageUrl(d.image, 900) || photo(d.photo, 900)} art={d.art} alt={d.name} speed={-0.06} /><span className="dur">Altitude {d.altitude}</span></div>
              <div className="meta">
                <h3>{d.name}</h3>
                <div className="route">{d.tagline}</div>
                <div className="foot"><span className="price">{d.bestTime.split(".")[0]}</span><span className="go" aria-hidden="true"><Arrow /></span></div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Seasons />
    </>
  );
}
