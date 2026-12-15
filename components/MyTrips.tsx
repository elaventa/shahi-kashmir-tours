"use client";
import Link from "next/link";
import { waLink } from "@/lib/format";
import { removeQuote, useStore, type QuoteRecord } from "@/lib/store";
import { Arrow } from "./Decor";
import PackageCard, { type CardPkg } from "./PackageCard";

export default function MyTrips({ all, whatsapp }: { all: CardPkg[]; whatsapp: string }) {
  const [saved] = useStore<string[]>("saved", []);
  const [quotes] = useStore<QuoteRecord[]>("quotes", []);
  const [recent] = useStore<string[]>("recent", []);
  const pick = (slugs: string[]) => slugs.map((s) => all.find((p) => p.slug === s)).filter(Boolean) as CardPkg[];
  const savedList = pick(saved), recentList = pick(recent.filter((r) => !saved.includes(r))).slice(0, 3);
  const empty = !savedList.length && !quotes.length && !recentList.length;

  return (
    <div className="wrap mytrips">
      {empty && (
        <div className="empty">
          <div className="script">Nothing here yet</div>
          <p>Tap the ♥ on any journey to save it, or request a free quote — it will appear here.</p>
          <Link href="/packages" className="pill pill-teal">Browse journeys <Arrow /></Link>
        </div>
      )}

      {savedList.length > 0 && (
        <section className="mt-sec">
          <div className="mt-head"><h2 className="caps">Saved journeys <em>{savedList.length}</em></h2>
            <a className="tlink" href={waLink(whatsapp, `Hello Shahi Kashmir Tours! I'm comparing these trips:\n${savedList.map((p) => `• ${p.title} (${p.nights}N)`).join("\n")}\nCan you help me choose?`)} target="_blank" rel="noopener">Ask us to compare them</a></div>
          <div className="jgrid">{savedList.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="mt-sec">
          <div className="mt-head"><h2 className="caps">My quote requests <em>{quotes.length}</em></h2></div>
          <ul className="qlist">
            {quotes.map((q) => (
              <li key={q.id}>
                <div>
                  <small>{new Date(q.at).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</small>
                  <b>{q.title}</b>
                  <span>{q.details.join(" · ")}</span>
                </div>
                <div className="qacts">
                  <a className="pill pill-line" href={waLink(whatsapp, `Hello Shahi Kashmir Tours! Following up on my request (${q.title}):\n${q.details.join("\n")}`)} target="_blank" rel="noopener">Follow up</a>
                  <button className="linkbtn" onClick={() => removeQuote(q.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="qnote" style={{ textAlign: "left" }}>Booking status and updates come from your trip manager on WhatsApp.</p>
        </section>
      )}

      {recentList.length > 0 && (
        <section className="mt-sec">
          <div className="mt-head"><h2 className="caps">Recently viewed</h2></div>
          <div className="jgrid">{recentList.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        </section>
      )}
    </div>
  );
}
