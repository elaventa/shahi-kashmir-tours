"use client";
import { useEffect, useRef } from "react";

export default function Snow({ count = 120 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, host = c.parentElement!, ctx = c.getContext("2d")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, raf = 0;
    const n = window.innerWidth < 700 ? Math.round(count * 0.45) : count;
    const resize = () => { w = c.width = host.offsetWidth; h = c.height = host.offsetHeight; };
    resize(); window.addEventListener("resize", resize);
    const f = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.4 + 0.6, s: Math.random() * 0.7 + 0.3, d: Math.random() * 6, o: Math.random() * 0.6 + 0.3 }));
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of f) {
        p.d += 0.01; p.y += p.s * p.r * 0.6; p.x += Math.sin(p.d) * 0.4;
        if (p.y > h) { p.y = -4; p.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = `rgba(255,255,255,${p.o})`; ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [count]);
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
