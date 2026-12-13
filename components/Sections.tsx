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

export function FaqSection({ faqs, limit }: { faqs: Faq[]; limit?: number }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <section className="sec" id="faq" style={{ paddingTop: 0 }}>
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
