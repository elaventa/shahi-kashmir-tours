import Link from "next/link";
import Media from "./Media";
import Snow from "./Snow";

export default function PageHero({ crumbs, title, text, art, img, children }: {
  crumbs?: { href?: string; label: string }[]; title: string; text?: string;
  art?: string | null; img?: string | null; children?: React.ReactNode;
}) {
  const hasImg = Boolean(art || img);
  return (
    <header className={`phero${hasImg ? " has-img" : ""}`}>
      {hasImg && <Media className="phero-img" src={img} art={art} alt="" depth={0.4} />}
      <Snow count={70} />
      <div className="wrap" data-depth="0.18" data-fade="">
        {crumbs && (
          <div className="crumbs">
            {crumbs.map((c, i) => (
              <span key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}{i < crumbs.length - 1 && " ›"}</span>
            ))}
          </div>
        )}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </header>
  );
}
