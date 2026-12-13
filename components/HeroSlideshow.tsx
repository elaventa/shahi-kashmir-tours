"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_CLIPS, type Clip } from "@/lib/photos";

const SLIDE_MS = 7000;

/**
 * Crossfading video slideshow for the home hero.
 * - Landscape clips on wide screens, portrait clips on phones.
 * - Only the current and next clip are loaded, so the page stays light.
 * - Pauses when the tab is hidden; has a pause button (moving content > 5s must be pausable).
 * - "Reduce motion" and data-saver users get still posters instead of video.
 */
export default function HeroSlideshow() {
  const [clips, setClips] = useState<Clip[]>(HERO_CLIPS.landscape);
  const [hd, setHd] = useState(false);
  const [still, setStill] = useState(false);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState<Record<number, boolean>>({});
  const vids = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const portrait = window.innerHeight > window.innerWidth * 1.1;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const saveData = Boolean((navigator as any).connection?.saveData);
    setClips(portrait ? HERO_CLIPS.portrait : HERO_CLIPS.landscape);
    setHd(!portrait && window.innerWidth * (window.devicePixelRatio || 1) > 1700);
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches || saveData);
  }, []);

  const n = clips.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  // advance on a timer
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(i + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  // play the active clip from the start, pause the rest
  useEffect(() => {
    vids.current.forEach((v, k) => {
      if (!v) return;
      if (k === i && !paused) { try { v.currentTime = 0; } catch {} v.play().catch(() => {}); }
      else if (k !== i) v.pause();
    });
  }, [i, paused, clips]);

  useEffect(() => {
    const v = vids.current[i];
    if (!v) return;
    if (paused) v.pause(); else v.play().catch(() => {});
  }, [paused, i]);

  // pause when the tab is hidden
  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const c = clips[i];
  return (
    <>
      <div className="hero-media" data-depth="0.35">
        {clips.map((clip, k) => {
          const near = k === i || k === (i + 1) % n || ready[k];
          return (
            <div key={clip.sd} className={`slide-v${k === i ? " on" : ""}`} aria-hidden={k !== i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={clip.poster} alt={k === i ? `${clip.title}, ${clip.place}` : ""} loading={k === 0 ? "eager" : "lazy"} />
              {!still && near && (
                <video ref={(el) => { vids.current[k] = el; }} className={ready[k] ? "ready" : ""}
                  src={hd ? clip.hd : clip.sd} muted loop playsInline preload={k === i ? "auto" : "metadata"}
                  onCanPlay={() => setReady((r) => (r[k] ? r : { ...r, [k]: true }))} />
              )}
            </div>
          );
        })}
      </div>

      <div className="hero-ui">
        <div className="hero-cap" aria-live="polite">
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <span><b>{c.title}</b><small>{c.place}</small></span>
        </div>
        <div className="hero-prog">
          {clips.map((clip, k) => (
            <button key={clip.sd} className={k === i ? "on" : k < i ? "done" : ""} onClick={() => go(k)} aria-label={`Show ${clip.title}`}>
              <i key={k === i ? `on-${i}` : `k-${k}`} style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />
            </button>
          ))}
          <button className="pp" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
            {paused
              ? <svg viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
              : <svg viewBox="0 0 12 12"><path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" /></svg>}
          </button>
        </div>
      </div>
    </>
  );
}
