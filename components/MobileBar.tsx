"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileBar({ waHref, telHref }: { waHref: string; telHref: string }) {
  const path = usePathname();
  if (/^\/packages\/.+/.test(path)) return null; // package pages have their own booking bar
  return (
    <div className="mbar">
      <a className="c" href={telHref}>📞 Call</a>
      <a className="w" href={waHref} target="_blank" rel="noopener">💬 WhatsApp</a>
      <Link className="p" href="/packages">See packages</Link>
    </div>
  );
}
