import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, MaskDefs, Mark, PeaksLine } from "@/components/Decor";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import Story from "@/components/Story";
import { getReviews, getSettings } from "@/lib/content";
import { photo, PH } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About Us",
  description: "Shahi Kashmir Tour & Travels is a local tour operator in Srinagar planning private, all-inclusive Kashmir holidays.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [s, reviews] = await Promise.all([getSettings(), getReviews()]);
  return (
    <>
      <MaskDefs />
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "About us" }]} img={photo(PH.team, 2000)} title="Kashmir, shown by Kashmiris"
        text="We're a local travel company based in Srinagar, planning private, all-inclusive journeys across the valley." />
      <section className="sec">
        {/* PLACEHOLDER story — replace with the client's real story */}
        <div className="wrap crafted">
          <div className="reveal">
            <div className="caps sm gold">Our story</div>
            <h2 className="display md" style={{ margin: ".8rem 0 0" }}>From the lake, for our guests</h2>
            <div className="script">A local team, from airport to airport</div>
            <p>{s.companyName} began with a simple idea: visitors should see Kashmir the way locals do — the quiet gardens at sunrise, the best houseboats on the lake, and drivers who know every mountain bend.</p>
            <p>Today we plan honeymoons, family holidays, snow trips and offbeat journeys. Every trip is private, with your own cab and driver, and we stay in touch on WhatsApp from the day you book until you fly home.</p>
            <p>We visit every hotel and houseboat we recommend, and we tell you upfront what is and isn&apos;t included — so there are no surprises.</p>
            <div className="links"><Link href="/packages" className="pill pill-teal">Our journeys <Arrow /></Link></div>
          </div>
          <div className="masked reveal d1">
            <div className="clip"><Img src={photo(PH.introR, 1400)} alt="Carved houseboat on Dal Lake" speed={-0.08} /></div>
            <div className="seal"><Mark /></div>
          </div>
        </div>
        <div className="wrap vals">
          <div className="reveal"><h3>Truly local</h3><p>Our team lives in Srinagar. We know the roads, the weather and the best places to stay in every season.</p></div>
          <div className="reveal d1"><h3>Clear prices</h3><p>Every journey lists exactly what&apos;s included and what isn&apos;t. No hidden charges, ever.</p></div>
          <div className="reveal d2"><h3>Always reachable</h3><p>A real person answers on WhatsApp — before, during and after your trip.</p></div>
        </div>
      </section>
      <section style={{ paddingBottom: "clamp(80px,10vw,140px)" }}>
        <Story img={photo(PH.review, 1600)!} reviews={reviews} />
      </section>
      <div className="center" style={{ position: "relative", paddingBottom: "2rem" }}>
        <PeaksLine className="gold" />
      </div>
    </>
  );
}
