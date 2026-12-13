"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { photo, PH } from "@/lib/photos";
import { Arrow, IconFb, IconInsta, IconWa, Logo } from "./Decor";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Journeys" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export default function Nav({ waHref, insta, fb }: { waHref: string; insta?: string; fb?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className="hdr">
        <div className="social">
          <a href={insta || "#"} aria-label="Instagram" target="_blank" rel="noopener"><IconInsta /></a>
          <a href={fb || "#"} aria-label="Facebook" target="_blank" rel="noopener"><IconFb /></a>
          <a href={waHref} aria-label="WhatsApp" target="_blank" rel="noopener"><IconWa /></a>
        </div>
        <Link href="/" className="brand" aria-label="Shahi Kashmir Tour & Travels — home">
          <Logo />
        </Link>
        <div className="right" style={{ paddingRight: 80 }}>
          <Link href="/contact" className="pill pill-light">Plan your trip</Link>
        </div>
      </header>

      <button className={`menu-btn${open ? " x" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>

      <div className={`overlay${open ? " open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Main">
          <Link href="/" className="brand ov-brand" tabIndex={open ? 0 : -1}><Logo /></Link>
          {LINKS.map((l) => <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1}>{l.label}</Link>)}
          <div className="ov-foot">
            <a href={waHref} target="_blank" rel="noopener" className="pill pill-gold" tabIndex={open ? 0 : -1}>WhatsApp us <Arrow /></a>
            <Link href="/policies/cancellation" className="pill pill-light" tabIndex={open ? 0 : -1}>Booking policy</Link>
          </div>
        </nav>
        <div className="ov-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo(PH.shikara, 1100)!} alt="Shikara on Dal Lake" loading="lazy" />
          <span className="script">Welcome to Kashmir</span>
        </div>
      </div>
    </>
  );
}
