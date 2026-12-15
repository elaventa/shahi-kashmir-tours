import Link from "next/link";
import { telLink, waLink } from "@/lib/format";
import type { Settings } from "@/lib/types";
import { IconFb, IconInsta, IconWa, Logo, Torn } from "./Decor";

export default function Footer({ s }: { s: Settings }) {
  const wa = waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'm planning a Kashmir trip.");
  return (
    <footer className="ftr">
      <Torn />
      <div className="wrap">
        <div className="brand"><Logo sub="Tour & Travels · Srinagar" /></div>
        <div className="row">
          <div className="social">
            <a href="#" aria-label="Instagram"><IconInsta /></a>
            <a href="#" aria-label="Facebook"><IconFb /></a>
            <a href={wa} aria-label="WhatsApp" target="_blank" rel="noopener"><IconWa /></a>
          </div>
          <nav className="links" aria-label="Footer">
            <Link href="/packages">Journeys</Link>
            <Link href="/group-tours">Group tours</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/travel-guide">Travel guide</Link>
            <Link href="/trip-essentials">Trip essentials</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/pay-online">Pay online</Link>
            <Link href="/my-trips">My trips</Link>
          </nav>
          <div className="contact-s">
            <a href={wa} target="_blank" rel="noopener" className="script">Say hello</a>
            <small><a href={telLink(s.phone)}>{s.phone}</a> · <a href={`mailto:${s.email}`}>{s.email}</a></small>
            <small>{s.address}</small>
          </div>
        </div>
      </div>
      <div className="bar">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {s.companyName}{s.registration ? ` · ${s.registration}` : ""}</span>
          <span><Link href="/policies/privacy">Privacy</Link> · <Link href="/policies/terms">Terms</Link> · <Link href="/policies/cancellation">Cancellation</Link></span>
        </div>
      </div>
    </footer>
  );
}
