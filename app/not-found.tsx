import "./globals.css";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nf wrap">
      <span className="eyebrow">Page not found</span>
      <h1>Lost in the snow?</h1>
      <p className="sub" style={{ margin: "1rem auto 2rem" }}>This page doesn&apos;t exist. Let&apos;s get you back on the trail.</p>
      <Link href="/" className="btn btn-gold">Go to home page</Link>{" "}
      <Link href="/packages" className="btn btn-line">See packages</Link>
    </div>
  );
}
