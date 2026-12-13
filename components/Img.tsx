/* eslint-disable @next/next/no-img-element */
import { ART } from "@/lib/art";

/** Photo with lazy loading. Falls back to the illustration if no photo is available. */
export default function Img({ src, alt, art, speed, className, eager }: {
  src?: string | null; alt: string; art?: string | null; speed?: number; className?: string; eager?: boolean;
}) {
  if (!src) return <div className={className} data-speed={speed} role="img" aria-label={alt} style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: ART[art || "winter"] || ART.winter }} />;
  return <img src={src} alt={alt} className={className} data-speed={speed} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
