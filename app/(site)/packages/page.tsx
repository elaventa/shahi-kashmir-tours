import type { Metadata } from "next";
import PackageGrid from "@/components/PackageGrid";
import PageHero from "@/components/PageHero";
import ParallaxBand from "@/components/ParallaxBand";
import TripFinder from "@/components/TripFinder";
import { HowItWorks } from "@/components/Sections";
import { toCard } from "@/lib/cards";
import { getPackages, getSettings } from "@/lib/content";
import { inr, waLink } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const pkgs = await getPackages();
  const from = Math.min(...pkgs.map((p) => p.price));
  return {
    title: "Kashmir Tour Packages",
    description: `${pkgs.length} all-inclusive Kashmir tour packages from ${inr(from)} per person — honeymoon, family, snow and offbeat trips with hotels, cab and meals included.`,
    alternates: { canonical: "/packages" },
  };
}

export default async function PackagesPage() {
  const [pkgs, s] = await Promise.all([getPackages(), getSettings()]);
  const cards = pkgs.map(toCard);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Packages" }]} title="Kashmir tour packages"
        text="Every trip is private and all-inclusive: hotels or houseboat, breakfast and dinner, a private cab with driver, airport transfers and sightseeing." />
      <section style={{ paddingTop: "2.5rem" }}>
        <div className="wrap">
          <PackageGrid packages={cards} />
          <div className="helper reveal">
            <p>Want something different?<span>We can change any trip: add days, swap places or upgrade hotels.</span></p>
            <a href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'd like a custom Kashmir trip.")} target="_blank" rel="noopener" className="btn btn-line">Plan a custom trip</a>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="finder reveal" id="finder">
            <div>
              <span className="eyebrow">Can&apos;t decide?</span>
              <h2>Find your trip in 3 taps</h2>
              <p className="sub">Answer three quick questions and we&apos;ll suggest the best package for you.</p>
            </div>
            <TripFinder packages={cards} />
          </div>
        </div>
      </section>
      <ParallaxBand href={`/packages/${(pkgs.find((p) => p.tags.includes("snow")) || pkgs[0]).slug}`} cta="See our winter trip" />
      <HowItWorks s={s} />
    </>
  );
}
