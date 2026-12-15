import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Guides } from "@/components/Sections";
import { getArticles } from "@/lib/content";
import { photo, PH } from "@/lib/photos";
import { imageUrl } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Kashmir Travel Guide — Tips, Seasons, Food & Places",
  description: "Local advice for your Kashmir trip: the lakes of Srinagar, Gulmarg in every season, winter and tulip season, Kashmiri food, and do's and don'ts.",
  alternates: { canonical: "/travel-guide" },
};

export default async function GuidePage() {
  const articles = await getArticles();
  const cards = articles.map((a) => ({ slug: a.slug, title: a.title, category: a.category, excerpt: a.excerpt, readMinutes: a.readMinutes, img: imageUrl(a.image, 800) || photo(a.photo, 800) }));
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Travel guide" }]} img={photo(PH.lake, 2000)} title="The Kashmir travel guide"
        text="Local advice from our team in Srinagar — where to go, when to go, what to eat and how to travel well." />
      <div style={{ paddingTop: "clamp(50px,6vw,90px)" }}><Guides articles={cards} title="Latest articles" /></div>
    </>
  );
}
