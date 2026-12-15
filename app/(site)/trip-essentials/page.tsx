import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Decor";
import PageHero from "@/components/PageHero";
import { getEssentials, getSettings } from "@/lib/content";
import { waLink } from "@/lib/format";
import { photo, PH } from "@/lib/photos";

export const metadata: Metadata = {
  title: "My Trip Essentials — Documents, SIM Cards, Money & Packing for Kashmir",
  description: "What to sort out before you fly to Srinagar: ID and permits, phone and internet, cash, packing by season, altitude and local etiquette.",
  alternates: { canonical: "/trip-essentials" },
};

const ICONS: Record<string, string> = {
  id: "M4 5h16v14H4zM8 10a2 2 0 1 0 0 .01M6 16c.6-1.5 3.4-1.5 4 0M13 9h5M13 13h4",
  phone: "M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
  money: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v4M18 10v4",
  bag: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2",
  health: "M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11zM12 9v5M9.5 11.5h5",
  heart: "M3 12h4l3-8 4 16 3-8h4",
};

export default async function EssentialsPage() {
  const e = getEssentials();
  const s = await getSettings();
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "My trip essentials" }]} img={photo(PH.snowPines, 2000)} title="My trip essentials" text={e.intro} />
      <div className="wrap ess">
        <nav className="ess-toc" aria-label="On this page">
          <div className="caps xs gold">On this page</div>
          {e.sections.map((sec, i) => <a key={sec.heading} href={`#ess-${i}`}>{sec.heading}</a>)}
        </nav>
        <div className="ess-body">
          {e.sections.map((sec, i) => (
            <section key={sec.heading} id={`ess-${i}`} className="ess-sec reveal">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[sec.icon || "bag"]} /></svg>
              <h2>{sec.heading}</h2>
              <ul>{sec.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </section>
          ))}
          <div className="help-card reveal">
            <div><div className="script">Still unsure?</div><p>Ask us anything before you travel — permits, weather, what to wear. We reply on WhatsApp.</p></div>
            <div className="acts">
              <a className="pill pill-wa" href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I have a question before my trip.")} target="_blank" rel="noopener">Ask on WhatsApp</a>
              <Link className="pill pill-line" href="/travel-guide">Read the travel guide <Arrow /></Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
