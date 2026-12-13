"use client";
import { useState } from "react";
import type { Review } from "@/lib/types";
import { Mark } from "./Decor";
import Img from "./Img";

const ArrowSvg = ({ flip }: { flip?: boolean }) => <svg viewBox="0 0 64 16" width="64" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ transform: flip ? "scaleX(-1)" : undefined }}><path d="M0 8h62M54 1l8 7-8 7" /></svg>;

/** Photo + white card. Shows real guest reviews when there are any, otherwise how booking works. */
export default function Story({ img, reviews }: { img: string; reviews: Review[] }) {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <div className="story">
      <div className="ph"><Img src={img} alt="Houseboat on Dal Lake" speed={-0.08} /></div>
      <div className="card reveal">
        <Mark />
        {r ? (
          <>
            <div className="caps sm">Love from our guests</div>
            <div className="script">{r.text.split(/[.!]/)[0].slice(0, 90)}</div>
            <p>{r.text}</p>
            <div className="by">{r.name}{r.city ? ` · ${r.city}` : ""}</div>
            {reviews.length > 1 && (
              <div className="nav gold">
                <button className="arrbtn prev" aria-label="Previous review" onClick={() => setI((i - 1 + reviews.length) % reviews.length)}><ArrowSvg /></button>
                <button className="arrbtn" aria-label="Next review" onClick={() => setI((i + 1) % reviews.length)}><ArrowSvg /></button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="caps sm">How it works</div>
            <div className="script">Three easy steps, no payment upfront</div>
            <div className="steps">
              <div><em>1</em><span><b>Choose a journey</b><p>Each one shows the places, days and the full price per person.</p></span></div>
              <div><em>2</em><span><b>Send your dates</b><p>Pick a date, travellers and hotel type — it reaches us on WhatsApp in one tap.</p></span></div>
              <div><em>3</em><span><b>Confirm &amp; travel</b><p>We confirm hotels and availability. Pay an advance and you&apos;re set.</p></span></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
