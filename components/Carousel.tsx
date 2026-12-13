"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Img from "./Img";

export type Slide = { href: string; img?: string | null; art?: string | null; title: string; sub?: string };

/** Centered scroll-snap carousel; the centred slide grows. Arrows live in the heading row. */
export default function Carousel({ slides, title }: { slides: Slide[]; title: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = track.current!;
    const mark = () => {
      const mid = t.scrollLeft + t.clientWidth / 2;
      let best: Element | null = null, bd = 1e9;
      for (const el of Array.from(t.children) as HTMLElement[]) {
        const c = el.offsetLeft + el.offsetWidth / 2, d = Math.abs(c - mid);
        if (d < bd) { bd = d; best = el; }
      }
      Array.from(t.children).forEach((el) => el.classList.toggle("active", el === best));
    };
    // start on the second slide so there is something on both sides
    const second = t.children[1] as HTMLElement | undefined;
    if (second) t.scrollLeft = second.offsetLeft + second.offsetWidth / 2 - t.clientWidth / 2;
    mark();
    t.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => { t.removeEventListener("scroll", mark); window.removeEventListener("resize", mark); };
  }, []);
  const go = (d: number) => {
    const t = track.current!; const w = (t.children[0] as HTMLElement)?.offsetWidth || 300;
    t.scrollBy({ left: d * (w + 20), behavior: "smooth" });
  };
  const ArrowSvg = () => <svg viewBox="0 0 64 16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M0 8h62M54 1l8 7-8 7" /></svg>;
  return (
    <>
      <div className="best-head wrap">
        <button className="arrbtn prev" aria-label="Previous" onClick={() => go(-1)}><ArrowSvg /></button>
        {title}
        <button className="arrbtn" aria-label="Next" onClick={() => go(1)}><ArrowSvg /></button>
      </div>
      <div className="track" ref={track}>
        {slides.map((s) => (
          <Link key={s.href} href={s.href} className="slide">
            <div className="ph"><Img src={s.img} art={s.art} alt={s.title} /></div>
            <div className="cap"><b>{s.title}</b>{s.sub && <span>{s.sub}</span>}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
