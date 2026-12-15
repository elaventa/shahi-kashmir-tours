import type { Metadata } from "next";
import Link from "next/link";
import { PortableText } from "next-sanity";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Decor";
import PageHero from "@/components/PageHero";
import PackageCard from "@/components/PackageCard";
import { Guides } from "@/components/Sections";
import { toCard } from "@/lib/cards";
import { getArticle, getArticles, getPackages, getSettings } from "@/lib/content";
import { photo } from "@/lib/photos";
import { siteUrl } from "@/sanity/env";
import { imageUrl } from "@/sanity/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  const img = imageUrl(a.image, 1200) || photo(a.photo, 1200);
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/travel-guide/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, images: img ? [img] : undefined, publishedTime: a.date } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [a, all, pkgs, s] = await Promise.all([getArticle(slug), getArticles(), getPackages(), getSettings()]);
  if (!a) notFound();
  const img = imageUrl(a.image, 2000) || photo(a.photo, 2000);
  const date = new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const more = all.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => ({ slug: x.slug, title: x.title, category: x.category, excerpt: x.excerpt, readMinutes: x.readMinutes, img: imageUrl(x.image, 800) || photo(x.photo, 800) }));
  // suggest trips that mention words from the article title (e.g. Gulmarg, winter, tulip)
  const words = a.title.toLowerCase().split(/\W+/).filter((w) => w.length > 4);
  const related = pkgs.map((p) => ({ p, score: words.filter((w) => (p.title + " " + p.summary + " " + p.stops.map((x) => x.place).join(" ")).toLowerCase().includes(w)).length }))
    .sort((x, y) => y.score - x.score).slice(0, 2).map((x) => x.p);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, image: img || undefined,
    author: { "@type": "Organization", name: s.companyName }, publisher: { "@type": "Organization", name: s.companyName }, mainEntityOfPage: `${siteUrl}/travel-guide/${a.slug}` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/travel-guide", label: "Travel guide" }, { label: a.category }]} img={img} title={a.title} text={a.excerpt}>
        <div className="tagrow"><span className="chip">{a.category}</span><span className="chip">{date}</span>{a.readMinutes ? <span className="chip">{a.readMinutes} min read</span> : null}</div>
      </PageHero>
      <div className="wrap article-layout">
        <article className="article reveal">
          {a.body ? <PortableText value={a.body} /> : a.sections?.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.length > 2 && sec.paragraphs.every((p) => p.length < 200)
                ? <ul>{sec.paragraphs.map((p) => <li key={p}>{p}</li>)}</ul>
                : sec.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <p className="byline">By the {s.companyName} team, Srinagar · {date}</p>
        </article>
        <aside className="article-side">
          <div className="side-cta">
            <div className="script">Plan this trip</div>
            <p>Our Srinagar team can turn this into a day-by-day plan with stays, cab and prices.</p>
            <Link href="/packages" className="pill pill-light">See journeys <Arrow /></Link>
          </div>
          {related.map((p) => <PackageCard key={p.slug} p={toCard(p)} />)}
        </aside>
      </div>
      <Guides articles={more} title="Keep reading" />
    </>
  );
}
