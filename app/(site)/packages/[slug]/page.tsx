import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingPanel from "@/components/BookingPanel";
import Img from "@/components/Img";
import PackageCard from "@/components/PackageCard";
import PageHero from "@/components/PageHero";
import RecentlyViewed from "@/components/RecentlyViewed";
import { IconWa } from "@/components/Decor";
import { toCard } from "@/lib/cards";
import { getDestinations, getPackage, getPackages, getSettings } from "@/lib/content";
import { durationLabel, inr, telLink, waLink } from "@/lib/format";
import { photo } from "@/lib/photos";
import { siteUrl } from "@/sanity/env";
import { imageUrl } from "@/sanity/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPackages()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPackage((await params).slug);
  if (!p) return {};
  const img = imageUrl(p.image, 1200) || photo(p.photo, 1200);
  return {
    title: `${p.title} — ${durationLabel(p)} from ${inr(p.price)}`,
    description: `${p.summary} Route: ${p.stops.map((s) => s.place).join(", ")}. From ${inr(p.price)} per person, all-inclusive.`,
    alternates: { canonical: `/packages/${p.slug}` },
    openGraph: { title: `${p.title} · ${durationLabel(p)}`, description: p.summary, images: img ? [img] : undefined },
  };
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const [p, s, all, dests] = await Promise.all([getPackage(slug), getSettings(), getPackages(), getDestinations()]);
  if (!p) notFound();
  const destMap = new Map(dests.map((d) => [d.slug, d]));
  const related = all.filter((x) => x.slug !== p.slug).sort((a, b) =>
    b.tags.filter((t) => p.tags.includes(t)).length - a.tags.filter((t) => p.tags.includes(t)).length).slice(0, 3);
  const firstStop = p.stops[0]?.destination ? destMap.get(p.stops[0].destination) : undefined;
  const stopPhotos = p.stops.map((st) => st.destination && destMap.get(st.destination)).filter(Boolean)
    .map((d) => d && (imageUrl(d.image, 900) || photo(d.photo, 900))).filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 2) as string[];
  const hero = imageUrl(p.image, 2000) || photo(p.photo, 2000);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "TouristTrip", name: p.title, description: p.summary,
    url: `${siteUrl}/packages/${p.slug}`, touristType: p.bestFor, image: hero || undefined,
    itinerary: { "@type": "ItemList", itemListElement: p.stops.map((st, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: st.place } })) },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${siteUrl}/packages/${p.slug}` },
    provider: { "@type": "TravelAgency", name: s.companyName, telephone: s.phone },
  };
  const faqLd = p.faqs?.length ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  } : null;
  const totalKm = p.itinerary.reduce((n, d) => n + (d.km || 0), 0);
  const allCards = all.map(toCard);
  const nightsTxt = (n: number) => (n ? `${n} night${n > 1 ? "s" : ""}` : "day trip");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/packages", label: "Journeys" }, { label: p.title }]}
        title={p.title} text={p.summary} img={hero} art={p.art}>
        <div className="tagrow">
          {p.flag && <span className="chip">{p.flag}</span>}
          <span className="chip">{durationLabel(p)}</span>
          <span className="chip">From {inr(p.price)} pp</span>
        </div>
      </PageHero>

      <div className="wrap pkg">
        <div>
          <div className="facts reveal">
            <div><small>Duration</small><b>{p.nights} nights<br />{p.nights + 1} days</b></div>
            <div><small>From</small><b>{inr(p.price)}<br />per person</b></div>
            <div><small>Best time</small><b>{p.bestTime}</b></div>
            <div><small>Best for</small><b>{p.bestFor}</b></div>
          </div>

          <div className="blk reveal">
            <h2>Your route</h2>
            <div className="route">
              {p.stops.map((st, i) => (
                <span key={i} style={{ display: "contents" }}>
                  {i > 0 && <i>→</i>}
                  {st.destination && destMap.has(st.destination)
                    ? <Link href={`/destinations/${st.destination}`}>{st.place} · {nightsTxt(st.nights)}</Link>
                    : <span className="st">{st.place} · {nightsTxt(st.nights)}</span>}
                </span>
              ))}
            </div>
          </div>

          {p.takeaways && p.takeaways.length > 0 && (
            <div className="blk reveal">
              <h2>Key takeaways</h2>
              <ul className="takeaways">{p.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}

          <div className="blk reveal">
            <h2>Itinerary at a glance</h2>
            <ol className="glance">
              {p.itinerary.map((d, i) => (
                <li key={i}><em>Day {i + 1}</em><b>{d.title}</b>{d.km ? <span>{d.km} km</span> : <span>Local</span>}</li>
              ))}
            </ol>
            {totalKm > 0 && <p className="glance-note">About {totalKm} km of driving in total, in your private cab.</p>}
          </div>

          {p.stays && p.stays.length > 0 && (
            <div className="blk reveal">
              <h2>Where you stay</h2>
              <div className="stays">
                {p.stays.map((st, i) => (
                  <div key={i} className="stay">
                    <div className="ph"><Img src={imageUrl(st.image, 700) || photo(st.photo, 700)} alt={`${st.stay}, ${st.place}`} /></div>
                    <div><small>{st.place} · {st.nights} night{st.nights > 1 ? "s" : ""}</small><b>{st.stay}</b><span>or similar, confirmed before you pay</span></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="blk">
            <div className="script reveal">Day by day</div>
            <ol className="days">
              {p.itinerary.map((d, i) => (
                <li key={i} className="reveal"><em><small>Day</small>{String(i + 1).padStart(2, "0")}</em>
                  <div><b>{d.title}</b><p>{d.text}</p>
                    <div className="day-meta">{d.km ? <span>🚗 {d.km} km</span> : null}{d.stay ? <span>🛏 Overnight: {d.stay}</span> : <span>✈ Departure</span>}</div>
                  </div></li>
              ))}
            </ol>
          </div>

          <div className="blk reveal">
            <h2>Day-by-day summary</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Day</th><th>Plan</th><th>Distance</th><th>Night stay</th></tr></thead>
                <tbody>{p.itinerary.map((d, i) => <tr key={i}><td>{i + 1}</td><td>{d.title}</td><td>{d.km ? `${d.km} km` : "—"}</td><td>{d.stay || "—"}</td></tr>)}</tbody>
              </table>
            </div>
          </div>

          {stopPhotos.length > 1 && (
            <div className="pkg-gallery reveal">{stopPhotos.map((src, i) => <div key={i}><Img src={src} alt={p.stops[i]?.place || p.title} /></div>)}</div>
          )}

          <div className="blk reveal">
            <h2>What&apos;s in the price</h2>
            <div className="incl">
              <div className="y"><b>Included</b><ul>{[...s.includes, ...p.extras].map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div className="n"><b>Not included</b><ul>{s.excludes.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </div>

          <div className="blk reveal">
            <h2>Good to know</h2>
            <div className="know">
              <div><b>Getting there</b>{firstStop?.howToReach || "Fly into Srinagar airport (SXR). Our driver meets you at arrivals."}</div>
              <div><b>Prices</b>Per person when two people share a room. Children and solo travellers are priced in your quote.</div>
              <div><b>Make it yours</b>Every journey is private. Add days, skip places or change hotels — just tell us.</div>
              <div><b>Local rules</b>Some valleys in Pahalgam, Sonamarg and Gulmarg are served only by local union taxis or ponies, paid on the spot.</div>
            </div>
          </div>

          {p.faqs && p.faqs.length > 0 && (
            <div className="blk reveal">
              <h2>Questions about this trip</h2>
              <div>{p.faqs.map((f, i) => <details key={i} open={i === 0}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
            </div>
          )}

          <div className="help-card reveal">
            <div><div className="script">Looking for help?</div><p>Talk to a trip planner in Srinagar — we can change dates, hotels or the whole route.</p></div>
            <div className="acts">
              <a className="pill pill-wa" href={waLink(s.whatsapp, `Hello Shahi Kashmir Tours! I have a question about ${p.title}.`)} target="_blank" rel="noopener"><IconWa /> WhatsApp</a>
              <a className="pill pill-line" href={telLink(s.phone)}>Call {s.phone}</a>
            </div>
          </div>
        </div>

        <BookingPanel p={p} tiers={s.tiers} whatsapp={s.whatsapp} phone={s.phone} note={s.bookingNote}
          deposit={s.depositPercent} confirmHours={s.confirmHours} offer={s.welcomeOffer} promise={s.priceGuarantee} />
      </div>

      {related.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="caps sm gold reveal">You may also like</div>
            <h2 className="display md reveal" style={{ margin: ".8rem 0 2.4rem" }}>More journeys</h2>
            <div className="jgrid">{related.map((r, i) => <PackageCard key={r.slug} p={toCard(r)} delay={i} />)}</div>
          </div>
        </section>
      )}
      <RecentlyViewed all={allCards} exclude={p.slug} />
    </>
  );
}
