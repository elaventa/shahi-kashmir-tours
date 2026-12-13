"use client";
import { useEffect, useRef, useState } from "react";
import { HERO_CLIPS, HERO_FILM, type Clip, type Film } from "@/lib/photos";

const SEG_MS = 6500; // how long each clip shows before dissolving into the next

/**
 * Hero background film.
 * - If a single stitched file is configured (HERO_FILM), it simply loops that file.
 * - Otherwise it plays the clips back-to-back with soft dissolves, so it reads as one continuous film
 *   (no captions or controls). Only the current and next clip are loaded.
 * - Landscape clips on wide screens, vertical clips on phones.
 * - Pauses when the tab is hidden; a small pause button is kept for accessibility.
 * - "Reduce motion" and data-saver users see a still image.
 */
export default function HeroFilm() {
  const [clips, setClips] = useState<Clip[]>(HERO_CLIPS.landscape);
  const [film, setFilm] = useState<Film | null>(HERO_FILM.landscape);
  const [mounted, setMounted] = useState(false);
  const [hd, setHd] = useState(false);
  const [still, setStill] = useState(false);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [ready, setReady] = useState<Record<number, boolean>>({});
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const filmRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const portrait = window.innerHeight > window.innerWidth * 1.1;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const saveData = Boolean((navigator as any).connection?.saveData);
    setClips(portrait ? HERO_CLIPS.portrait : HERO_CLIPS.landscape);
    setFilm(portrait ? HERO_FILM.portrait : HERO_FILM.landscape);
    setHd(!portrait && window.innerWidth * (window.devicePixelRatio || 1) > 1700);
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches || saveData);
    setMounted(true);
  }, []);

  const n = clips.length;
  const stopped = paused || userPaused;

  // chain clips
  useEffect(() => {
    if (film || still || stopped) return;
    const t = setTimeout(() => setI((k) => (k + 1) % n), SEG_MS);
    return () => clearTimeout(t);
  }, [i, n, film, still, stopped]);

  useEffect(() => {
    if (film) return;
    vids.current.forEach((v, k) => {
      if (!v) return;
      if (k === i) { if (!stopped) { try { v.currentTime = 0; } catch {} v.play().catch(() => {}); } }
      else window.setTimeout(() => v.pause(), 1800); // let the outgoing clip keep moving during the dissolve
    });
  }, [i, film, clips]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const v = film ? filmRef.current : vids.current[i];
    if (!v) return;
    if (stopped) v.pause(); else v.play().catch(() => {});
  }, [stopped, i, film]);

  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const poster = film?.poster || clips[0].poster;
  const filmSrc = film ? (hd && film.hd ? film.hd : film.src) : null;

  return (
    <>
      <div className="hero-media" data-depth="0.35">
        {!mounted ? (
          <div className="slide-v on">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="Snow-covered shikaras on Dal Lake, Srinagar" fetchPriority="high" />
          </div>
        ) : film && !still && filmSrc ? (
          <div className="slide-v on">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="Snow-covered shikaras on Dal Lake, Srinagar" fetchPriority="high" />
            <video ref={filmRef} className={ready[0] ? "ready" : ""} src={filmSrc!} muted loop playsInline autoPlay preload="auto"
              onCanPlay={() => setReady({ 0: true })} />
          </div>
        ) : film && still ? (
          <div className="slide-v on">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="Snow-covered shikaras on Dal Lake, Srinagar" />
          </div>
        ) : (
          clips.map((clip, k) => {
            const near = k === i || k === (i + 1) % n || ready[k];
            return (
              <div key={clip.sd} className={`slide-v${k === i ? " on" : ""}`} aria-hidden={k !== i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={clip.poster} alt={k === 0 ? "Winter on Dal Lake, Srinagar" : ""} loading={k === 0 ? "eager" : "lazy"} />
                {!still && near && (
                  <video ref={(el) => { vids.current[k] = el; }} className={ready[k] ? "ready" : ""}
                    src={hd ? clip.hd : clip.sd} muted loop playsInline preload={k === i ? "auto" : "metadata"}
                    onCanPlay={() => setReady((r) => (r[k] ? r : { ...r, [k]: true }))} />
                )}
              </div>
            );
          })
        )}
      </div>
      {mounted && !still && (
        <button className="film-pp" onClick={() => setUserPaused(!userPaused)} aria-label={userPaused ? "Play background video" : "Pause background video"}>
          {userPaused
            ? <svg viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 12 12"><path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" /></svg>}
        </button>
      )}
    </>
  );
}
