"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Lightweight scroll parallax (no library).
 *  data-depth="0.4"  → moves down by scrollY × 0.4 (for things at the top of the page, e.g. hero layers)
 *  data-speed="0.2"  → moves relative to its own position in the viewport (for anything further down)
 *  data-fade         → also fades out as the hero scrolls away
 * Only CSS transforms are used, so it stays smooth on phones. Disabled for "reduce motion" users.
 */
export default function Parallax() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mobile = () => (window.innerWidth < 680 ? 0.6 : 1);
    let depthEls: HTMLElement[] = [], speedEls: HTMLElement[] = [];
    const collect = () => {
      depthEls = Array.from(document.querySelectorAll<HTMLElement>("[data-depth]"));
      speedEls = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    };
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, vh = window.innerHeight, k = mobile();
      if (y < vh * 1.4) {
        for (const el of depthEls) {
          const d = parseFloat(el.dataset.depth || "0") * k;
          el.style.transform = `translate3d(0,${(y * d).toFixed(1)}px,0)`;
          if (el.hasAttribute("data-fade")) el.style.opacity = String(Math.max(0, 1 - y / (vh * 0.75)));
        }
      }
      for (const el of speedEls) {
        const host = (el.parentElement || el).getBoundingClientRect();
        if (host.bottom < -200 || host.top > vh + 200) continue;
        const offset = host.top + host.height / 2 - vh / 2;
        const s = parseFloat(el.dataset.speed || "0") * k;
        el.style.transform = `translate3d(0,${(offset * s).toFixed(1)}px,0)`;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    collect(); update();
    const mo = new MutationObserver(() => { collect(); onScroll(); });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { mo.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [path]);
  return null;
}
