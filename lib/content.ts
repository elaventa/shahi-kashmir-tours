import "server-only";
import { client } from "@/sanity/client";
import { articlesQuery, destinationsQuery, faqsQuery, groupsQuery, packagesQuery, policiesQuery, reviewsQuery, settingsQuery } from "@/sanity/queries";
import packagesJson from "@/content/packages.json";
import destinationsJson from "@/content/destinations.json";
import settingsJson from "@/content/settings.json";
import faqsJson from "@/content/faqs.json";
import policiesJson from "@/content/policies.json";
import groupsJson from "@/content/groups.json";
import articlesJson from "@/content/articles.json";
import essentialsJson from "@/content/essentials.json";
import type { Article, Destination, Essentials, Faq, GroupTour, Policy, Review, Settings, TourPackage } from "./types";

/**
 * Every page reads content through these functions.
 * If Sanity is connected (NEXT_PUBLIC_SANITY_PROJECT_ID set) content comes from Sanity,
 * otherwise from the JSON files in /content.
 */
const REVALIDATE = 60; // seconds — edits in Sanity appear on the site within a minute

async function fromSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: REVALIDATE } });
  } catch (e) {
    console.error("Sanity fetch failed, using built-in content:", e);
    return null;
  }
}

export async function getSettings(): Promise<Settings> {
  const s = await fromSanity<Partial<Settings>>(settingsQuery);
  return { ...(settingsJson as Settings), ...(s ? Object.fromEntries(Object.entries(s).filter(([, v]) => v != null && v !== "")) : {}) };
}

export async function getPackages(): Promise<TourPackage[]> {
  const s = await fromSanity<TourPackage[]>(packagesQuery);
  const list = s && s.length ? s : (packagesJson as TourPackage[]);
  return list.map((p) => ({ ...p, tags: p.tags || [], extras: p.extras || [], stops: p.stops || [], itinerary: p.itinerary || [],
    months: p.months?.length ? p.months : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], stays: p.stays || [], takeaways: p.takeaways || [], faqs: p.faqs || [] }));
}

export async function getPackage(slug: string) {
  return (await getPackages()).find((p) => p.slug === slug) || null;
}

export async function getDestinations(): Promise<Destination[]> {
  const s = await fromSanity<Destination[]>(destinationsQuery);
  const list = s && s.length ? s : (destinationsJson as Destination[]);
  return list.map((d) => ({ ...d, description: d.description || [], highlights: d.highlights || [] }));
}

export async function getDestination(slug: string) {
  return (await getDestinations()).find((d) => d.slug === slug) || null;
}

export async function getFaqs(): Promise<Faq[]> {
  const s = await fromSanity<Faq[]>(faqsQuery);
  return s && s.length ? s : (faqsJson as Faq[]);
}

/** Reviews come only from Sanity — we never show made-up reviews. */
export async function getReviews(): Promise<Review[]> {
  return (await fromSanity<Review[]>(reviewsQuery)) || [];
}

export async function getPolicies(): Promise<Policy[]> {
  const s = await fromSanity<Policy[]>(policiesQuery);
  return s && s.length ? s : (policiesJson as Policy[]);
}

export async function getPolicy(slug: string) {
  return (await getPolicies()).find((p) => p.slug === slug) || null;
}

export async function getGroupTours(): Promise<GroupTour[]> {
  const s = await fromSanity<GroupTour[]>(groupsQuery);
  const list = s && s.length ? s : (groupsJson as GroupTour[]);
  const today = new Date().toISOString().slice(0, 10);
  // hide departures that have already left
  return list.map((g) => ({ ...g, departures: (g.departures || []).filter((d) => d.date >= today).sort((a, b) => a.date.localeCompare(b.date)) }));
}

export async function getArticles(): Promise<Article[]> {
  const s = await fromSanity<Article[]>(articlesQuery);
  const list = s && s.length ? s : (articlesJson as Article[]);
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug) || null;
}

export function getEssentials(): Essentials {
  return essentialsJson as Essentials;
}
