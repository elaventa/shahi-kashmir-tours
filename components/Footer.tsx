import Link from "next/link";
import type { Settings } from "@/lib/types";
import Logo from "./Logo";

export default function Footer({ s }: { s: Settings }) {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <div style={{ marginBottom: "1rem" }}><Logo /></div>
            <p>{s.tagline}</p>
            <p style={{ marginTop: ".6rem" }}>{s.address}</p>
            <p style={{ marginTop: ".3rem" }}>{s.phone} · {s.email}</p>
            {s.registration && <p style={{ marginTop: ".3rem" }}>{s.registration}</p>}
          </div>
          <div><h5>Trips</h5><ul>
            <li><Link href="/packages">All packages</Link></li>
            <li><Link href="/destinations">Destinations</Link></li>
            <li><Link href="/#when">Best time to visit</Link></li>
            <li><Link href="/#finder">Trip finder</Link></li>
          </ul></div>
          <div><h5>Company</h5><ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/policies/terms">Terms</Link></li>
            <li><Link href="/policies/cancellation">Cancellation policy</Link></li>
            <li><Link href="/policies/privacy">Privacy</Link></li>
          </ul></div>
        </div>
        <div className="fb"><span>© {new Date().getFullYear()} {s.companyName}</span><span>Srinagar, Jammu &amp; Kashmir</span></div>
      </div>
    </footer>
  );
}
