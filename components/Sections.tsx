import Link from "next/link";
import type { Faq, Review, Settings } from "@/lib/types";

const ICONS = ["🏨", "🍽️", "🚙", "✈️", "🛶", "🗺️", "🅿️", "📞", "✨", "✨"];

export function HowItWorks({ s }: { s: Settings }) {
  const inc = [...s.includes, "24×7 help during your trip"];
  return (
    <section id="how" style={{ paddingTop: "3.5rem" }}>
      <div className="wrap">
        <div className="head center reveal">
          <span className="eyebrow">How it works</span>
          <h2>Book your trip in 3 easy steps</h2>
          <p className="sub">No long forms, no payment upfront. Just a quick chat with our team in Srinagar.</p>
        </div>
        <div className="how">
          <div className="reveal"><h3>Pick a package</h3><p>Every package shows the places, days and full price per person.</p></div>
          <div className="reveal"><h3>Send your dates</h3><p>Choose your date, travellers and hotel type, then send it to us on WhatsApp in one tap.</p></div>
          <div className="reveal"><h3>Confirm &amp; travel</h3><p>We check availability and send hotel names. Pay an advance to confirm, and you&apos;re set.</p></div>
        </div>
        <div className="included reveal">
          <h3>Every package includes</h3>
          <div className="inc-list">{inc.map((x, i) => <span key={x}><i>{ICONS[i]}</i>{x}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

export function Seasons() {
  const S = [
    ["❄️", "Winter", "December – February", "−8°C to 8°C", "Snow everywhere. Skiing and Gondola rides in Gulmarg. Pack heavy woollens.", true],
    ["🌷", "Spring", "March – May", "3°C to 22°C", "Tulip Garden and fruit blossom in Srinagar. Some snow still on the peaks.", false],
    ["☀️", "Summer", "June – August", "12°C to 32°C", "Green meadows and pleasant days. Gurez and other remote valleys open.", false],
    ["🍁", "Autumn", "September – November", "2°C to 24°C", "Golden chinar trees, clear skies and fewer crowds. Great for photos.", false],
  ] as const;
  return (
    <section id="when">
      <div className="wrap">
        <div className="head center reveal">
          <span className="eyebrow">Best time to visit</span>
          <h2>Kashmir looks different every season</h2>
          <p className="sub">There&apos;s no bad time to go. Pick the season that matches what you want to see.</p>
        </div>
        <div className="sgrid">
          {S.map(([e, n, m, t, d, best]) => (
            <div key={n} className={`season reveal${best ? " best" : ""}`}>
              {best && <span className="pill">FOR SNOW</span>}
              <div className="em">{e}</div><h3>{n}</h3><div className="mo">{m}</div><div className="t">{t}</div><p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head reveal"><span className="eyebrow">Reviews</span><h2>What our guests say</h2></div>
        <div className="rgrid">
          {reviews.slice(0, 6).map((r, i) => (
            <div key={i} className="review reveal" style={{ borderStyle: "solid" }}>
              <div className="stars" aria-label={`${r.rating || 5} out of 5`}>{"★".repeat(r.rating || 5)}</div>
              <p>{r.text}</p>
              <small>{r.name}{r.city ? ` · ${r.city}` : ""}{r.source ? ` · via ${r.source}` : ""}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faqs, limit }: { faqs: Faq[]; limit?: number }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <section id="faq" style={{ paddingTop: "1rem" }}>
      <div className="wrap faq">
        <div className="reveal">
          <span className="eyebrow">FAQ</span>
          <h2>Common questions</h2>
          <p className="sub">Still have a question? Message us on WhatsApp and we&apos;ll answer quickly.</p>
          <Link href="/contact" className="more">Contact us →</Link>
        </div>
        <div className="reveal">
          {list.map((f, i) => <details key={i} open={i === 0}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}
