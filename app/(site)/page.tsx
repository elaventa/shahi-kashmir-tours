import Link from "next/link";
import Media from "@/components/Media";
import ParallaxBand from "@/components/ParallaxBand";
import PackageGrid from "@/components/PackageGrid";
import { FaqSection, HowItWorks, Reviews, Seasons } from "@/components/Sections";
import Snow from "@/components/Snow";
import TripFinder from "@/components/TripFinder";
import ContactForm from "@/components/ContactForm";
import { HERO_MOUNTAINS } from "@/lib/art";
import { toCard } from "@/lib/cards";
import { getDestinations, getFaqs, getPackages, getReviews, getSettings } from "@/lib/content";
import { inr, telLink, waLink } from "@/lib/format";
import { imageUrl } from "@/sanity/image";

export default async function Home() {
  const [s, pkgs, dests, faqs, reviews] = await Promise.all([getSettings(), getPackages(), getDestinations(), getFaqs(), getReviews()]);
  const cards = pkgs.map(toCard);
  const from = Math.min(...pkgs.map((p) => p.price));
  const wa = waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'm planning a Kashmir trip.");
  const jsonLd = {
    "@context": "https://schema.org", "@type": "TravelAgency", name: s.companyName, telephone: s.phone, email: s.email,
    address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: "Srinagar", addressRegion: "Jammu and Kashmir", addressCountry: "IN" },
    areaServed: "Kashmir", priceRange: `${inr(from)}+`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="hero" id="top">
        <div className="moon" data-depth="0.62" />
        <div dangerouslySetInnerHTML={{ __html: HERO_MOUNTAINS }} />
        <Snow count={200} />
        <div className="wrap">
          <div className="hero-in" data-depth="0.3" data-fade="">
            <span className="tag"><i />Local tour operator · Srinagar, Kashmir</span>
            <h1>Your Kashmir holiday, <em>fully planned</em></h1>
            <p>Choose a package and tell us your dates. We take care of <b>hotels, houseboat, private cab, meals and sightseeing</b>. Trips from <b>{inr(from)} per person</b>.</p>
            <div className="ctas">
              <Link href="#packages" className="btn btn-gold">See packages &amp; prices</Link>
              <a href={wa} target="_blank" rel="noopener" className="btn btn-glass">💬 Ask us on WhatsApp</a>
            </div>
            <div className="ticks"><span>All-inclusive prices</span><span>Private cab, no sharing</span><span>No payment to enquire</span></div>
          </div>
        </div>
      </header>
      <svg className="drift" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 L0 26 Q180 0 360 22 T720 20 T1080 24 T1440 18 L1440 60Z" fill="#eef4f9" /></svg>

      <HowItWorks s={s} />

      <section id="packages" style={{ paddingTop: "2rem" }}>
        <div className="wrap">
          <div className="head reveal">
            <span className="eyebrow">Packages</span>
            <h2>Choose your Kashmir trip</h2>
            <p className="sub">Prices are per person when two people share a room. Tap any package to see the day-by-day plan and book.</p>
          </div>
          <PackageGrid packages={cards} />
          <div className="helper reveal">
            <p>Want something different?<span>We can change any trip: add days, swap places or upgrade hotels.</span></p>
            <a href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'd like a custom Kashmir trip.")} target="_blank" rel="noopener" className="btn btn-line">Plan a custom trip</a>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: "1rem" }} id="finder">
        <div className="wrap">
          <div className="finder reveal">
            <div>
              <span className="eyebrow">Can&apos;t decide?</span>
              <h2>Find your trip in 3 taps</h2>
              <p className="sub">Answer three quick questions and we&apos;ll suggest the best package for you.</p>
            </div>
            <TripFinder packages={cards} />
          </div>
        </div>
      </section>

      <section className="places">
        <div className="wrap">
          <div className="head reveal">
            <span className="eyebrow">Where you&apos;ll go</span>
            <h2>The places in our trips</h2>
            <p className="sub">A quick guide to each stop, so you know what to expect.</p>
          </div>
          <div className="pgrid">
            {dests.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="place reveal">
                <div className="pclip"><Media className="media pmedia" src={imageUrl(d.image, 700)} art={d.art} alt={d.name} speed={-0.07} style={{ height: "100%" }} /></div>
                <div><h3>{d.name} <small>{d.altitude}</small></h3><p>{d.tagline}</p></div>
              </Link>
            ))}
          </div>
          <Link href="/destinations" className="more">All destinations →</Link>
        </div>
      </section>

      <ParallaxBand href={`/packages/${(pkgs.find((p) => p.tags.includes("snow")) || pkgs[0]).slug}`} cta="See our winter trip" />

      <Seasons />
      <Reviews reviews={reviews} />
      <FaqSection faqs={faqs} limit={6} />

      <section className="contact" id="contact">
        <Snow count={60} />
        <div className="wrap cgrid">
          <div className="reveal">
            <span className="eyebrow">Talk to us</span>
            <h2>Planning a trip? We&apos;re happy to help.</h2>
            <p className="sub">Our team is in Srinagar and usually replies within an hour.</p>
            <div className="cways">
              <a href={wa} target="_blank" rel="noopener" className="btn btn-wa"><span>💬 WhatsApp<small>{s.phone}</small></span></a>
              <a href={telLink(s.phone)} className="btn btn-glass"><span>📞 Call us<small>{s.hours}</small></span></a>
              <a href={`mailto:${s.email}`} className="btn btn-glass"><span>✉️ Email<small>{s.email}</small></span></a>
            </div>
          </div>
          <ContactForm whatsapp={s.whatsapp} />
        </div>
      </section>
    </>
  );
}
