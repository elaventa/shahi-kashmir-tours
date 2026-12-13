import type { Metadata } from "next";
import { PortableText } from "next-sanity";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { getPolicies, getPolicy } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPolicies()).map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPolicy((await params).slug);
  return p ? { title: p.title, alternates: { canonical: `/policies/${p.slug}` } } : {};
}

export default async function PolicyPage({ params }: Props) {
  const p = await getPolicy((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero plain crumbs={[{ href: "/", label: "Home" }, { label: p.title }]} title={p.title} />
      <article className="policy narrow">
        {p.body ? <PortableText value={p.body} /> : p.paragraphs?.map((t, i) => <p key={i}>{t}</p>)}
      </article>
    </>
  );
}
