import Link from "next/link";
import { photo, PH } from "@/lib/photos";
import type { Faq } from "@/lib/types";
import Img from "./Img";

const SEASONS = [
  { n: "Winter", m: "December – February", t: "−8° to 8°C", d: "Snow everywhere. Skiing and Gondola rides in Gulmarg, frozen streams in Pahalgam.", img: PH.winter },
  { n: "Spring", m: "March – May", t: "3° to 22°C", d: "The Tulip Garden in bloom, fruit blossom across the valley, snow still on the peaks.", img: PH.spring },
  { n: "Summer", m: "June – August", t: "12° to 32°C", d: "Green meadows and long days. Remote valleys like Gurez open up.", img: PH.summer },
  { n: "Autumn", m: "September – November", t: "2° to 24°C", d: "Chinar trees turn gold and crimson. Clear skies and fewer crowds.", img: PH.autumn },
];

export function Seasons() {
  return (
    <section className="sec" id="when" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="center reveal" style={{ marginBottom: "clamp(30px,4vw,56px)" }}>
          <div className="caps sm gold">When to go</div>
          <h2 className="display md" style={{ marginTop: ".8rem" }}>Four seasons, four Kashmirs</h2>
        </div>
        <div className="seasons">
          {SEASONS.map((s, i) => (
            <div key={s.n} className={`season reveal d${i}`}>
              <div className="ph"><Img src={photo(s.img, 700)} alt={`Kashmir in ${s.n.toLowerCase()}`} speed={-0.05} /><span>{s.n}</span></div>
              <h4>{s.m} · {s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faqs, limit, schema }: { faqs: Faq[]; limit?: number; schema?: boolean }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
  return (
    <section className="sec" id="faq" style={{ paddingTop: 0 }}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <div className="wrap faq">
        <div className="reveal">
          <div className="caps sm gold">Good to know</div>
          <h2 className="display md" style={{ margin: ".8rem 0 1.2rem" }}>Questions, answered</h2>
          <p className="lead">Anything else on your mind? Message us on WhatsApp — a real person from our Srinagar team will reply.</p>
          <Link href="/contact" className="tlink" style={{ marginTop: "1.6rem" }}>Contact us</Link>
        </div>
        <div className="reveal d1">
          {list.map((f, i) => <details key={i} open={i === 0}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  { t: "Made around you", icon: "M4 20h16M6 16l4-9 4 6 3-4 3 7", pts: ["We listen first, then design the trip around your dates, pace and budget.", "Only the hotels and houseboats you are happy with.", "See the places you care about — skip the ones you don't."] },
  { t: "One trip manager", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0", pts: ["The same person looks after you from first message to airport drop.", "Reachable on WhatsApp throughout your trip, day or night.", "Booking updates and changes handled in one conversation."] },
  { t: "The local edge", icon: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", pts: ["Our team lives in Srinagar — we know the roads, the weather and the seasons.", "Quick to fix the unexpected, because we are already here.", "Long-standing ties with hotels and drivers mean better stays and fair prices."] },
];

export function WhyUs({ trust }: { trust?: { title: string; text: string }[] }) {
  return (
    <section className="sec why" id="why">
      <div className="wrap">
        <div className="center reveal" style={{ marginBottom: "clamp(30px,4vw,56px)" }}>
          <div className="caps sm gold">Why travel with us</div>
          <h2 className="display md" style={{ marginTop: ".8rem" }}>Planned by people who live here</h2>
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <div key={w.t} className={`why-col reveal d${i}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={w.icon} /></svg>
              <h3>{w.t}</h3>
              <ul>{w.pts.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
        {trust && trust.length > 0 && (
          <ul className="trust reveal" aria-label="Why you can trust us">
            {trust.map((t) => <li key={t.title}><b>{t.title}</b><span>{t.text}</span></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Guides({ articles, title = "From our travel guide" }: { articles: { slug: string; title: string; category: string; excerpt: string; img: string | null; readMinutes?: number }[]; title?: string }) {
  if (!articles.length) return null;
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="jhead">
          <div className="reveal"><div className="caps sm gold">Travel guide</div><h2 className="display md" style={{ marginTop: ".8rem" }}>{title}</h2></div>
          <Link href="/travel-guide" className="tlink reveal">All articles</Link>
        </div>
        <div className="guide-grid">
          {articles.map((a, i) => (
            <Link key={a.slug} href={`/travel-guide/${a.slug}`} className={`gcard reveal d${i % 3}`}>
              <div className="ph"><Img src={a.img} alt={a.title} speed={-0.05} /></div>
              <small>{a.category}{a.readMinutes ? ` · ${a.readMinutes} min read` : ""}</small>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
