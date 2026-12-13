import { KASHMIR_ASPECT, KASHMIR_PATH, KASHMIR_PINS } from "@/lib/kashmirMap";

/* Decorative SVG pieces shared across the site. */

const TORN = "M0 60 L0 24.8 L0 24.8 L7.2 27.9 L14.1 26.1 L21.2 16.4 L40.4 19.3 L61.6 29.0 L83.2 15.2 L93.9 14.7 L112.9 18.7 L129.1 23.7 L136.1 18.4 L149.0 22.2 L162.2 21.8 L179.4 20.3 L193.8 36.8 L204.4 38.2 L222.5 18.0 L229.2 31.4 L244.3 36.8 L261.5 29.5 L274.8 35.8 L288.3 34.5 L304.7 39.8 L315.3 24.0 L321.6 19.9 L328.6 29.9 L340.8 35.8 L355.6 37.0 L375.4 21.2 L387.2 37.0 L395.6 14.3 L409.3 21.4 L422.0 23.6 L443.3 32.0 L459.2 38.0 L477.7 36.7 L489.9 26.5 L496.9 10.3 L508.4 9.8 L516.0 29.4 L531.8 15.4 L543.6 17.2 L565.5 26.1 L572.9 16.7 L583.1 27.9 L604.4 28.4 L610.8 27.7 L630.6 30.0 L639.3 34.1 L657.7 27.6 L679.5 36.2 L698.6 33.5 L710.3 11.2 L720.4 32.0 L733.6 38.4 L754.9 19.1 L764.0 19.3 L784.4 35.9 L800.9 37.4 L821.4 34.3 L835.1 18.6 L846.4 34.8 L858.7 24.4 L876.3 12.8 L896.8 40.2 L918.5 31.1 L933.3 24.9 L949.7 27.7 L962.6 36.7 L972.0 16.4 L987.4 20.7 L995.5 37.7 L1008.8 29.2 L1021.5 37.9 L1036.0 26.7 L1045.0 14.1 L1053.7 26.3 L1068.6 22.5 L1083.5 35.4 L1093.5 21.2 L1107.6 28.6 L1128.2 25.5 L1142.3 27.3 L1155.5 27.9 L1176.6 32.2 L1197.7 20.7 L1218.8 29.8 L1231.8 9.1 L1248.5 34.4 L1257.0 32.6 L1265.3 37.0 L1274.8 38.8 L1288.6 39.7 L1297.2 25.2 L1308.6 19.1 L1326.2 14.5 L1339.2 14.5 L1355.2 35.1 L1373.8 35.5 L1380.5 28.3 L1393.2 37.7 L1403.3 17.9 L1418.5 25.1 L1435.5 32.1 L1440 34.8 L1440 60Z";

/** Torn-paper edge. Place at the bottom of a photo (fill = colour of the section below) or flip for a top edge. */
export function Torn({ flip, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg className={`torn${flip ? " flip" : ""} ${className}`} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d={TORN} fill="currentColor" />
    </svg>
  );
}

/** Thin gold line drawing of Himalayan peaks, used as a faint watermark. */
export function PeaksLine({ className = "" }: { className?: string }) {
  return (
    <svg className={`peaks-line ${className}`} viewBox="0 0 600 260" fill="none" aria-hidden="true">
      <path d="M10 250 L120 120 L165 165 L250 40 L320 140 L360 105 L440 190 L500 130 L590 250" stroke="currentColor" strokeWidth="1.4" />
      <path d="M228 72 L250 40 L272 72 L258 66 L250 80 L241 66 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M150 150 L165 165 M120 120 L104 146 L128 140 M360 105 L346 126 L372 121" stroke="currentColor" strokeWidth="1.1" />
      <path d="M60 250 Q180 215 300 238 T560 232" stroke="currentColor" strokeWidth="1" opacity=".7" />
    </svg>
  );
}

/** Small brand mark: peaks + chinar leaf in a circle. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 32 L18 20 L22 25 L28 14 L39 32" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M25.6 18.2 L28 14 L30.4 18.2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M13 36 Q24 32 35 36" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

/** clipPath that cuts a photo into the outline of Jammu & Kashmir and Ladakh (official boundary). */
export function MaskDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <clipPath id="kashmirMask" clipPathUnits="objectBoundingBox"><path d={KASHMIR_PATH} /></clipPath>
      </defs>
    </svg>
  );
}

/** Photo inside the Kashmir map outline, with a gold border and destination pins. */
export function MapPhoto({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  return (
    <div className="mapframe" style={{ aspectRatio: String(KASHMIR_ASPECT) }}>
      <div className="clip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" data-speed="-0.06" />
      </div>
      <svg className="outline" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
        <path d={KASHMIR_PATH} vectorEffect="non-scaling-stroke" />
      </svg>
      {Object.entries(KASHMIR_PINS).map(([name, [x, y]]) => (
        <span key={name} className={`pin${name === "Srinagar" ? " home" : ""}`} style={{ left: `${x * 100}%`, top: `${y * 100}%` }} title={name}>
          {name === "Srinagar" && <em>Srinagar · our home</em>}
        </span>
      ))}
      {children}
    </div>
  );
}

export const IconInsta = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>;
export const IconFb = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V13h2.7v8h3.2z" /></svg>;
export const IconWa = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></svg>;
export const Arrow = () => <svg className="arr" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M0 6h22M17 1l5 5-5 5" /></svg>;

/** Client logo: emblem on a cream disc + name set in the site's lettering. */
export function Logo({ sub = "Tour & Travels", className = "" }: { sub?: string; className?: string }) {
  return (
    <span className={`logo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <span className="disc"><img src="/images/logo-emblem.png" alt="" width={56} height={56} /></span>
      <span className="words"><b>Shahi Kashmir</b><small>{sub}</small></span>
    </span>
  );
}
