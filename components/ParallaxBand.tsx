import Link from "next/link";
import Snow from "./Snow";

/** Full-width layered winter scene. Each layer moves at its own speed while scrolling. */
export default function ParallaxBand({ href, title = "Winter in Kashmir", text, cta = "See snow trips" }: {
  href: string; title?: string; text?: string; cta?: string;
}) {
  return (
    <section className="pband" aria-label={title}>
      <div className="pl pl-sky" />
      <div className="pl pl-stars" data-speed="0.32" />
      <div className="pl pl-moon" data-speed="0.28"><span /></div>
      <svg className="pl" data-speed="0.24" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 380 L150 250 L260 320 L420 160 L560 300 L700 120 L860 290 L1000 190 L1140 300 L1290 170 L1440 260 L1440 600 L0 600Z" fill="#3d5a7e" />
        <path d="M392 192 L420 160 L452 200 L430 194 L420 208Z M668 158 L700 120 L736 166 L712 158 L700 174Z M1262 204 L1290 170 L1320 210 L1298 202Z M975 220 L1000 190 L1028 226 L1006 220Z" fill="#e9f2fa" />
      </svg>
      <svg className="pl" data-speed="0.14" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 450 L180 330 L320 410 L500 290 L660 400 L820 310 L980 420 L1140 320 L1300 400 L1440 340 L1440 600 L0 600Z" fill="#243e60" />
        <path d="M472 318 L500 290 L532 326 L510 320 L500 334Z M792 338 L820 310 L850 346 L828 340Z M1112 348 L1140 320 L1170 356 L1148 350Z" fill="#d6e5f2" />
      </svg>
      <svg className="pl" data-speed="0.06" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="#132640">
          <path d="M30 560 L58 430 L86 560Z" /><path d="M90 560 L126 400 L162 560Z" /><path d="M170 560 L192 460 L214 560Z" /><path d="M240 560 L262 470 L284 560Z" />
          <path d="M1140 560 L1166 450 L1192 560Z" /><path d="M1200 560 L1236 390 L1272 560Z" /><path d="M1280 560 L1304 440 L1328 560Z" /><path d="M1340 560 L1376 410 L1412 560Z" />
        </g>
        <g fill="#fff" opacity=".85"><path d="M118 436 L126 400 L134 436 L126 431Z" /><path d="M1228 426 L1236 390 L1244 426 L1236 421Z" /><path d="M1368 446 L1376 410 L1384 446 L1376 441Z" /></g>
        <path d="M0 600 L0 540 Q360 500 720 535 T1440 525 L1440 600Z" fill="#eef4f9" />
      </svg>
      <Snow count={110} />
      <div className="pband-in wrap" data-speed="-0.1">
        <span className="eyebrow">December – March · Snow season</span>
        <h2>{title}</h2>
        <p>{text || "Fresh powder in Gulmarg, frozen streams in Pahalgam and cosy evenings on a heated houseboat. Plan early to get the best hotels and houseboats."}</p>
        <Link href={href} className="btn btn-gold">{cta} →</Link>
      </div>
    </section>
  );
}
