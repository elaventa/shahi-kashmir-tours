import Link from "next/link";
import Carousel from "@/components/Carousel";
import ContactForm from "@/components/ContactForm";
import { Arrow, MapPhoto, MaskDefs, Mark, PeaksLine, Torn } from "@/components/Decor";
import HeroFilm from "@/components/HeroFilm";
import Img from "@/components/Img";
import PackageCard from "@/components/PackageCard";
import QuotePlanner from "@/components/QuotePlanner";
import { FaqSection, Guides, Seasons, WhyUs } from "@/components/Sections";
import Snow from "@/components/Snow";
import Story from "@/components/Story";
import TripFinder from "@/components/TripFinder";
import { toCard } from "@/lib/cards";
import { getArticles, getDestinations, getFaqs, getPackages, getReviews, getSettings } from "@/lib/content";
import { inr, waLink } from "@/lib/format";
import { photo, PH, VALLEY } from "@/lib/photos";
import { imageUrl } from "@/sanity/image";

export default async function Home() {
  const [s, pkgs, dests, faqs, reviews, articles] = await Promise.all([getSettings(), getPackages(), getDestinations(), getFaqs(), getReviews(), getArticles()]);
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
      <MaskDefs />

      {/* HERO */}
      <section className="hero">
        <div className="hero-frame">
          <HeroFilm />
          <Snow count={45} />
          <div className="hero-in" data-depth="0.18" data-fade="">
            <h1>Private Kashmir<br />Journeys, Locally Crafted</h1>
            <div className="sub">Houseboats · Snow · Himalayan valleys</div>
            <Link href="/packages" className="pill pill-teal">Explore our journeys <Arrow /></Link>
          </div>
          <span className="scroll-cue" aria-hidden="true" />
        </div>
      </section>

      <QuotePlanner whatsapp={s.whatsapp} destinations={dests.map((d) => ({ slug: d.slug, name: d.name }))} cities={s.leavingFrom || []} />

      {/* INTRO */}
      <section className="sec">
        <div className="wrap intro">
          <div className="ph reveal"><Img src={photo(PH.introL, 800)} alt="A flower seller paddling a shikara on Dal Lake" speed={-0.08} /></div>
          <div className="txt reveal d1">
            <PeaksLine />
            <h2 className="caps">Travel Kashmir like a local<br />with Shahi Kashmir</h2>
            <p>Kashmir is more than a postcard. Skip the rushed bus tours and discover the valley the way we know it — sunrise on Dal Lake, fresh snow in Gulmarg, kahwa with a shepherd family in Pahalgam. Every journey is private, planned by our team in Srinagar, with your own cab and driver from the airport and back.</p>
            <Link href="/about" className="pill pill-line">About our style <Arrow /></Link>
          </div>
          <div className="ph r reveal d2"><Img src={photo(PH.introR, 800)} alt="Carved wooden houseboat reflected in the lake" speed={-0.12} /></div>
        </div>
      </section>

      {/* BAND + quote + polaroids */}
      <section>
        <div className="band"><Img src={photo(PH.band, 2000)} alt="Houseboats on a lake below the mountains" speed={-0.12} /><Torn /></div>
        <div className="after-band">
          <div className="giant" aria-hidden="true">Travel with us</div>
          <div className="wrap quote-row">
            <div className="reveal">
              <div className="script">Snow on the peaks, kahwa in your hands, and the lake all to yourself.</div>
              <div className="by">— Winter in the valley</div>
            </div>
            <div className="polaroids">
              <div className="pola a" data-speed="-0.12"><Img src={photo(PH.pol1, 500)} alt="Snowy mountain cabin" /><Img src={photo(PH.pol2, 500)} alt="Tulips below the mountains" /></div>
              <div className="pola b tall" data-speed="0.06"><Img src={photo(PH.pol4, 500)} alt="Pony ride in the snow" /></div>
              <div className="seal" style={{ left: "38%", top: "58%" }}><Mark /></div>
            </div>
          </div>
        </div>
      </section>

      {/* CRAFTED */}
      <section className="sec" style={{ paddingTop: "clamp(20px,4vw,60px)" }}>
        <div className="wrap crafted">
          <div className="reveal">
            <h2 className="display"><span>Locally crafted,</span><span>private journeys</span></h2>
            <div className="script">There&apos;s no holiday like one planned by people who live here</div>
            <p>Each trip is a conversation. Tell us how you like to travel — slow mornings or early starts, houseboats or heritage hotels, snow or meadows — and we shape the days around you.</p>
            <p>We handle every detail: airport pickup, inspected stays, permits, the right driver for the mountain roads, and the small surprises that make a trip unforgettable. You simply enjoy Kashmir.</p>
            <div className="links">
              <Link href="/packages" className="pill pill-line">Our journeys <Arrow /></Link>
              <a href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'd like a custom Kashmir trip.")} target="_blank" rel="noopener" className="pill pill-line">Plan a custom trip <Arrow /></a>
            </div>
          </div>
          <div className="reveal d1">
            <MapPhoto src={VALLEY} alt="Green meadows below snow-capped peaks in Kashmir"><span className="maplabel">Paradise on earth</span></MapPhoto>
          </div>
        </div>
      </section>

      {/* JOURNEYS */}
      <section className="sec" id="journeys" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="jhead">
            <div className="reveal">
              <div className="caps sm gold">Our journeys</div>
              <h2 className="display md" style={{ marginTop: ".8rem" }}>Choose your Kashmir</h2>
            </div>
            <Link href="/packages" className="tlink reveal">See all {pkgs.length} journeys <Arrow /></Link>
          </div>
          <div className="jgrid">{cards.slice(0, 6).map((p, i) => <PackageCard key={p.slug} p={p} delay={i % 3} />)}</div>
          <div className="best-links"><Link href="/packages" className="pill pill-teal">Browse &amp; filter all journeys <Arrow /></Link></div>
          <div className="custom-note reveal">
            <span className="script">Something different in mind?</span>
            <a href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'd like a custom Kashmir trip.")} target="_blank" rel="noopener" className="tlink">Design a custom trip <Arrow /></a>
          </div>
        </div>
      </section>

      {/* HOSTS */}
      <section className="hosts">
        <div className="panel" />
        <div className="wrap in">
          <div className="ph reveal"><Img src={photo(PH.team, 1000)} alt="Sunset on Dal Lake from a shikara" speed={-0.1} /></div>
          <div className="txt reveal d1">
            <Mark />
            <h2 className="caps">Your hosts<br />in Srinagar</h2>
            <p>We grew up between the lake and the mountains, and we believe the real Kashmir can&apos;t be seen from a tour bus. So we plan every trip personally — the houseboats we trust, the drivers we know, the quiet corners most visitors miss — and stay with you on WhatsApp until you fly home.</p>
            <div className="loving">
              <div><small>This season we&apos;re loving</small><span className="script">fresh powder in Gulmarg</span></div>
              <div><small>We&apos;re looking forward to</small><span className="script">tulip season</span></div>
            </div>
            <Link href="/about" className="pill pill-light">Meet the team <Arrow /></Link>
          </div>
        </div>
      </section>

      <WhyUs trust={s.trust} />

      {/* BEST OF KASHMIR */}
      <section className="sec">
        <Carousel
          title={<h2 className="display md reveal">The best of<br />Kashmir</h2>}
          slides={dests.map((d) => ({ href: `/destinations/${d.slug}`, img: imageUrl(d.image, 800) || photo(d.photo, 800), art: d.art, title: d.name, sub: d.tagline }))}
        />
        <div className="best-links">
          <Link href="/destinations" className="pill pill-line">All destinations <Arrow /></Link>
          <Link href="/packages" className="pill pill-teal">See journeys <Arrow /></Link>
        </div>
      </section>

      <Seasons />

      {/* STORY / HOW IT WORKS */}
      <section style={{ paddingBottom: "clamp(80px,10vw,140px)" }} id="how">
        <Story img={photo(PH.review, 1600)!} reviews={reviews} />
      </section>

      {/* FINDER */}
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

      <Guides articles={articles.slice(0, 3).map((a) => ({ slug: a.slug, title: a.title, category: a.category, excerpt: a.excerpt, readMinutes: a.readMinutes, img: imageUrl(a.image, 800) || photo(a.photo, 800) }))} />

      {/* CTA */}
      <section className="cta">
        <Img src={photo(PH.cta, 2000)} alt="Snowy road through pine forest" speed={-0.14} />
        <Snow count={70} />
        <div className="in reveal">
          <Mark />
          <h2 className="display">Let&apos;s plan your Kashmir<br />trip of a lifetime</h2>
          <Link href="#plan" className="pill pill-light">Get in touch <Arrow /></Link>
        </div>
      </section>

      {/* PLAN */}
      <section className="sec" id="plan">
        <div className="giant" style={{ bottom: "4%" }} aria-hidden="true">Say hello</div>
        <div className="wrap plan">
          <div className="photo reveal">
            <div className="main"><Img src={photo(PH.contact, 1200)} alt="Boat seller on Dal Lake" speed={-0.08} /></div>
            <div className="pola" data-speed="-0.15"><Img src={photo(PH.pol3, 500)} alt="Autumn by the lake" /><Img src={photo(PH.gondola, 500)} alt="Gulmarg Gondola" /></div>
          </div>
          <ContactForm whatsapp={s.whatsapp} />
        </div>
      </section>

      <FaqSection faqs={faqs} limit={8} schema />
    </>
  );
}
