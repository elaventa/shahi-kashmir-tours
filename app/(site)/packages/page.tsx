import type { Metadata } from "next";
import { Arrow } from "@/components/Decor";
import PackageBrowser from "@/components/PackageBrowser";
import PageHero from "@/components/PageHero";
import Story from "@/components/Story";
import TripFinder from "@/components/TripFinder";
import { toCard } from "@/lib/cards";
import { getDestinations, getPackages, getReviews, getSettings } from "@/lib/content";
import { inr, waLink } from "@/lib/format";
import { photo, PH } from "@/lib/photos";

export async function generateMetadata(): Promise<Metadata> {
  const pkgs = await getPackages();
  const from = Math.min(...pkgs.map((p) => p.price));
  return {
    title: "Kashmir Tour Packages — Private Journeys",
    description: `${pkgs.length} private, all-inclusive Kashmir journeys from ${inr(from)} per person — honeymoon, family, snow and offbeat trips with hotels, cab and meals included.`,
    alternates: { canonical: "/packages" },
  };
}

export default async function PackagesPage() {
  const [pkgs, s, reviews, dests] = await Promise.all([getPackages(), getSettings(), getReviews(), getDestinations()]);
  const cards = pkgs.map(toCard);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Journeys" }]} img={photo(PH.lake, 2000)} title="Private journeys through Kashmir"
        text="Every journey is private and all-inclusive: handpicked hotels and houseboats, breakfast and dinner, your own cab and driver, airport transfers and sightseeing." />
      <section className="sec" style={{ paddingTop: "clamp(50px,6vw,80px)" }}>
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: "2rem" }}><div className="caps sm gold">{pkgs.length} journeys</div><h2 className="display md" style={{ marginTop: ".8rem" }}>Choose your Kashmir</h2></div>
          <PackageBrowser packages={cards} destinations={dests.map((d) => ({ slug: d.slug, name: d.name }))} />
          <div className="custom-note reveal">
            <span className="script">Something different in mind?</span>
            <a href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'd like a custom Kashmir trip.")} target="_blank" rel="noopener" className="tlink">Design a custom trip <Arrow /></a>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: "clamp(80px,10vw,140px)" }}>
        <Story img={photo(PH.review, 1600)!} reviews={reviews} />
      </section>
      <section className="sec" style={{ paddingTop: 0 }} id="finder">
        <div className="wrap finder">
          <div className="reveal">
            <div className="caps sm gold">Not sure where to start?</div>
            <h2 className="display md" style={{ margin: ".8rem 0 1rem" }}>Find your journey in three taps</h2>
            <p className="lead">Answer three quick questions and we&apos;ll suggest the trip that suits you best.</p>
          </div>
          <div className="reveal d1"><TripFinder packages={cards} /></div>
        </div>
      </section>
    </>
  );
}
