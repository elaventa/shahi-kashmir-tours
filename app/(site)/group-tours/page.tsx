import type { Metadata } from "next";
import { Arrow } from "@/components/Decor";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import { getGroupTours, getSettings } from "@/lib/content";
import { inr, waLink } from "@/lib/format";
import { photo, PH } from "@/lib/photos";
import { imageUrl } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Kashmir Group Tours — Fixed Departures",
  description: "Join a small group with a trip leader from our Srinagar team. Fixed departure dates for snow season and tulip season.",
  alternates: { canonical: "/group-tours" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

export default async function GroupToursPage() {
  const [tours, s] = await Promise.all([getGroupTours(), getSettings()]);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Group tours" }]} img={photo(PH.winter, 2000)} title="Group tours with fixed dates"
        text="Travel with a small group and a trip leader from our team. Same comfortable stays and private-tour care — at a shared price." />
      <section className="sec">
        <div className="wrap grp-list">
          {tours.map((t) => (
            <article key={t.slug} className="grp reveal">
              <div className="ph"><Img src={imageUrl(t.image, 900) || photo(t.photo, 900)} alt={t.title} speed={-0.05} /></div>
              <div className="body">
                <div className="caps xs gold">Group tour · {t.nights} nights / {t.nights + 1} days{t.groupSize ? ` · up to ${t.groupSize} travellers` : ""}</div>
                <h2>{t.title}</h2>
                <p className="lead">{t.summary}</p>
                <div className="route" style={{ margin: "1rem 0" }}>{t.route.map((r, i) => <span key={r} style={{ display: "contents" }}>{i > 0 && <i>→</i>}<span className="st">{r}</span></span>)}</div>
                <ul className="grp-incl">{t.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="grp-price">from <b>{inr(t.price)}</b> per person, twin sharing</div>
              </div>
              <div className="deps">
                <div className="caps xs">Departures</div>
                {t.departures.length ? t.departures.map((d) => {
                  const few = d.seatsLeft != null && d.seatsLeft > 0 && d.seatsLeft <= 6;
                  const full = d.seatsLeft === 0;
                  return (
                    <div key={d.date} className={`dep${full ? " full" : ""}`}>
                      <div><b>{fmt(d.date)}</b>{d.seatsLeft != null && <small className={few ? "few" : ""}>{full ? "Fully booked" : `${d.seatsLeft} seats left`}</small>}</div>
                      {!full && <a className="pill pill-teal" href={waLink(s.whatsapp, `Hello Shahi Kashmir Tours! I'd like to reserve seats on the ${t.title}, departing ${fmt(d.date)}.\nNumber of travellers: `)} target="_blank" rel="noopener">Reserve <Arrow /></a>}
                    </div>
                  );
                }) : <p className="lead">New dates coming soon — ask us on WhatsApp.</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
