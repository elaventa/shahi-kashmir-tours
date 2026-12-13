import Link from "next/link";
import Img from "./Img";
import Snow from "./Snow";

export default function PageHero({ crumbs, title, text, img, art, plain, children }: {
  crumbs?: { href?: string; label: string }[]; title: string; text?: string;
  img?: string | null; art?: string | null; plain?: boolean; children?: React.ReactNode;
}) {
  return (
    <header className={`phero${plain ? " plain" : ""}`}>
      <div className="frame">
        {!plain && <Img className="bg" src={img} art={art} alt="" eager />}
        {plain && <Snow count={60} />}
        <div className="in" data-depth="0.12" data-fade="">
          {crumbs && (
            <div className="crumbs">
              {crumbs.map((c, i) => <span key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}{i < crumbs.length - 1 && "  /"}</span>)}
            </div>
          )}
          <h1>{title}</h1>
          {text && <p>{text}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}
