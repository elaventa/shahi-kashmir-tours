/* eslint-disable @next/next/no-img-element */
import { ART } from "@/lib/art";

/** Shows an uploaded photo when there is one, otherwise the matching illustration. */
export default function Media({ src, art, alt, className = "media", style, depth, speed }: {
  src?: string | null; art?: string | null; alt: string; className?: string; style?: React.CSSProperties;
  depth?: number; speed?: number;
}) {
  const px = { "data-depth": depth, "data-speed": speed };
  if (src) return <div className={className} style={style} {...px}><img src={src} alt={alt} loading="lazy" /></div>;
  return <div className={className} style={style} {...px} role="img" aria-label={alt} dangerouslySetInnerHTML={{ __html: ART[art || "winter"] || ART.winter }} />;
}
