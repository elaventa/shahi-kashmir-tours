import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingPanel from "@/components/BookingPanel";
import PackageCard from "@/components/PackageCard";
import PageHero from "@/components/PageHero";
import { toCard } from "@/lib/cards";
import { getDestinations, getPackage, getPackages, getSettings } from "@/lib/content";
import { durationLabel, inr } from "@/lib/format";
import { siteUrl } from "@/sanity/env";
import { imageUrl } from "@/sanity/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPackages()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPackage((await params).slug);
  if (!p) return {};
  const img = imageUrl(p.image, 1200);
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
  const destSlugs = new Set(dests.map((d) => d.slug));
  const related = all.filter((x) => x.slug !== p.slug).sort((a, b) =>
    b.tags.filter((t) => p.tags.includes(t)).length - a.tags.filter((t) => p.tags.includes(t)).length).slice(0, 3);
  const firstStop = dests.find((d) => d.slug === p.stops[0]?.destination);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "TouristTrip", name: p.title, description: p.summary,
    url: `${siteUrl}/packages/${p.slug}`, touristType: p.bestFor,
    itinerary: { "@type": "ItemList", itemListElement: p.stops.map((st, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: st.place } })) },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${siteUrl}/packages/${p.slug}` },
    provider: { "@type": "TravelAgency", name: s.companyName, telephone: s.phone },
  };

  return (
    <div className="has-pbar">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/packages", label: "Packages" }, { label: p.title }]}
        title={p.title} text={p.summary} art={p.art} img={imageUrl(p.image, 1600)}>
        {p.flag && <span className="tag" style={{ marginTop: "1rem", display: "inline-flex" }}>{p.flag}</span>}
      </PageHero>
      <div className="wrap pkg">
        <div>
          <div className="facts">
            <div><small>Duration</small><b>{p.nights} nights<br />{p.nights + 1} days</b></div>
            <div><small>From</small><b>{inr(p.price)}<br /><span style={{ fontWeight: 500, fontSize: ".78rem" }}>per person</span></b></div>
            <div><small>Best time</small><b>{p.bestTime}</b></div>
            <div><small>Best for</small><b>{p.bestFor}</b></div>
          </div>

          <div className="block">
            <h2>Your route</h2>
            <div className="route">
              {p.stops.map((st, i) => (
                <span key={i} style={{ display: "contents" }}>
                  {i > 0 && <i>→</i>}
                  {st.destination && destSlugs.has(st.destination)
                    ? <Link href={`/destinations/${st.destination}`}>{st.place}{st.nights ? ` · ${st.nights} night${st.nights > 1 ? "s" : ""}` : " · day trip"}</Link>
                    : <span className="st">{st.place}{st.nights ? ` · ${st.nights} night${st.nights > 1 ? "s" : ""}` : " · day trip"}</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="block">
            <h2>Day-by-day plan</h2>
            <ol className="days">
              {p.itinerary.map((d, i) => <li key={i}><em>DAY {i + 1}</em><div><b>{d.title}</b><p>{d.text}</p></div></li>)}
            </ol>
          </div>

          <div className="block">
            <h2>What&apos;s in the price</h2>
            <div className="incl">
              <div className="y"><b>Included</b><ul>{[...s.includes, ...p.extras].map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div className="n"><b>Not included</b><ul>{s.excludes.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </div>

          <div className="block">
            <h2>Good to know</h2>
            <div className="know">
              <div><b>Getting there</b>{firstStop?.howToReach || "Fly into Srinagar airport (SXR). Our driver meets you at arrivals."}</div>
              <div><b>Prices</b>Per person when two people share a room. Children and solo travellers are priced in your quote.</div>
              <div><b>Changes</b>Every trip is private. Add days, skip places or change hotels — just tell us.</div>
              <div><b>Local rules</b>Some valleys in Pahalgam, Sonamarg and Gulmarg are served only by local union taxis or ponies, paid on the spot.</div>
            </div>
          </div>
        </div>

        <BookingPanel p={p} tiers={s.tiers} whatsapp={s.whatsapp} phone={s.phone} note={s.bookingNote} />
      </div>

      {related.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap related">
            <h2>You might also like</h2>
            <div className="grid">{related.map((r) => <PackageCard key={r.slug} p={toCard(r)} />)}</div>
          </div>
        </section>
      )}
    </div>
  );
}
