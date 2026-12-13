import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Shahi Kashmir Tour & Travels — home">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="#e0a458" strokeWidth="1.2" /><path d="M6 28 L15 15 L20 21 L26 11 L34 28Z" fill="#fff" /><path d="M23.5 15 L26 11 L28.5 15 L26 14Z" fill="#e0a458" /></svg>
      <span><b>Shahi Kashmir</b><small>Tour &amp; Travels</small></span>
    </Link>
  );
}
