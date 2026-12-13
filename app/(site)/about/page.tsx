import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/Media";
import PageHero from "@/components/PageHero";
import { HowItWorks } from "@/components/Sections";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Shahi Kashmir Tour & Travels is a local tour operator in Srinagar planning private, all-inclusive Kashmir holidays.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const s = await getSettings();
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "About" }]} title="Kashmir, shown by Kashmiris"
        text="We're a local travel company based in Srinagar. We plan private, all-inclusive trips across the valley." />
      <section>
        <div className="wrap about-grid">
          <div className="prose reveal">
            {/* PLACEHOLDER copy — replace with the client's real story */}
            <span className="eyebrow">Our story</span>
            <h2 style={{ marginBottom: "1rem" }}>A local team, from airport to airport</h2>
            <p>{s.companyName} was started by a family from Srinagar who wanted visitors to see Kashmir the way locals do — the quiet gardens at sunrise, the best houseboats on the lake and the drivers who know every mountain road.</p>
            <p>Today we plan honeymoons, family holidays, snow trips and offbeat journeys. Every trip is private, with your own cab and driver. We stay in touch on WhatsApp from the day you book until you fly home.</p>
            <p>We visit every hotel and houseboat we recommend, and we tell you upfront what is and isn&apos;t included — so there are no surprises on your trip.</p>
            <Link href="/packages" className="btn btn-gold" style={{ marginTop: ".6rem" }}>See our packages</Link>
          </div>
          <Media className="art-frame reveal" art="honeymoon" alt="Houseboat on Dal Lake" />
        </div>
        <div className="wrap vals">
          <div className="reveal"><i>🏔️</i><h3>Truly local</h3><p>Our team lives in Srinagar. We know the roads, the weather and the best places to stay.</p></div>
          <div className="reveal"><i>🧾</i><h3>Clear prices</h3><p>Every package lists exactly what&apos;s included and what isn&apos;t. No hidden charges.</p></div>
          <div className="reveal"><i>🤝</i><h3>Always reachable</h3><p>A real person answers on WhatsApp — before, during and after your trip.</p></div>
        </div>
      </section>
      <HowItWorks s={s} />
    </>
  );
}
