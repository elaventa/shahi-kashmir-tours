"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { photo, PH } from "@/lib/photos";
import { useStore } from "@/lib/store";
import { Arrow, IconFb, IconInsta, IconWa, Logo } from "./Decor";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Journeys" },
  { href: "/group-tours", label: "Group tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/travel-guide", label: "Travel guide" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];
const SMALL = [
  { href: "/my-trips", label: "My trips" },
  { href: "/trip-essentials", label: "Trip essentials" },
  { href: "/pay-online", label: "Pay online" },
  { href: "/policies/cancellation", label: "Cancellation policy" },
];

export default function Nav({ waHref, insta, fb }: { waHref: string; insta?: string; fb?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [saved] = useStore<string[]>("saved", []);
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
          <Link href="/my-trips" className="mytrips-link" aria-label={`My trips${saved.length ? ` (${saved.length} saved)` : ""}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.4-9.3-9.1C1.5 8.2 3.6 4.5 7.2 4.5c2 0 3.5 1.1 4.8 2.8 1.3-1.7 2.8-2.8 4.8-2.8 3.6 0 5.7 3.7 4.5 6.9-1.8 4.7-9.3 9.1-9.3 9.1z" /></svg>
            {saved.length > 0 && <em>{saved.length}</em>}
          </Link>
          <Link href="/contact" className="pill pill-light">Plan your trip</Link>
        </div>
      </header>

      <button className={`menu-btn${open ? " x" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>

      <div className={`overlay${open ? " open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Main">
          <Link href="/" className="brand ov-brand" tabIndex={open ? 0 : -1}><Logo /></Link>
          {LINKS.map((l) => <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1}>{l.label}</Link>)}
          <div className="ov-small">{SMALL.map((l) => <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1}>{l.label}{l.href === "/my-trips" && saved.length ? ` (${saved.length})` : ""}</Link>)}</div>
          <div className="ov-foot">
            <a href={waHref} target="_blank" rel="noopener" className="pill pill-gold" tabIndex={open ? 0 : -1}>WhatsApp us <Arrow /></a>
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
