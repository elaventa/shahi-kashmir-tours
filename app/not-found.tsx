import "./globals.css";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nf">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-emblem.png" alt="Shahi Kashmir Tour & Travels" width={72} height={72} style={{ margin: "0 auto 1.4rem" }} />
        <div className="caps sm" style={{ color: "#b8915a" }}>Page not found</div>
        <h1 className="display">Lost in the snow?</h1>
        <p className="lead" style={{ margin: "0 auto 2rem" }}>This page doesn&apos;t exist. Let&apos;s get you back on the trail.</p>
        <Link href="/" className="pill pill-teal">Back to home</Link>{" "}
        <Link href="/packages" className="pill pill-line">See journeys</Link>
      </div>
    </div>
  );
}
