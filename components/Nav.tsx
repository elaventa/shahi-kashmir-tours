"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const LINKS = [
  { href: "/packages", label: "Packages" },
  { href: "/destinations", label: "Destinations" },
  { href: "/#how", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav({ waHref }: { waHref: string }) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`${solid || open ? "solid" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <Logo />
        <div className="links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={l.href !== "/#how" && path.startsWith(l.href) ? "on" : ""}>{l.label}</Link>
          ))}
          <a href={waHref} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp us</a>
          <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        </div>
        <div className="mmenu" hidden={!open}>
          {LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <Link href="/policies/cancellation" onClick={() => setOpen(false)}>Cancellation policy</Link>
        </div>
      </div>
    </nav>
  );
}
