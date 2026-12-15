/**
 * Copies the built-in content (/content/*.json) into your Sanity project, so the
 * admin panel starts with every package, destination, FAQ and policy filled in.
 *
 *   node --env-file=.env.local scripts/seed.mjs
 *
 * Safe to run more than once: it overwrites the seeded documents by ID.
 */
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production", SANITY_API_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local first.");
  process.exit(1);
}
const client = createClient({ projectId, dataset, token, apiVersion: "2024-10-01", useCdn: false });
const load = (f) => JSON.parse(readFileSync(new URL(`../content/${f}.json`, import.meta.url), "utf8"));
const key = () => Math.random().toString(36).slice(2, 10);
const block = (text) => ({ _type: "block", _key: key(), style: "normal", markDefs: [], children: [{ _type: "span", _key: key(), text, marks: [] }] });

const docs = [];
const settings = load("settings");
docs.push({ _id: "siteSettings", _type: "siteSettings", ...settings, tiers: settings.tiers.map((t) => ({ _key: key(), ...t })), trust: (settings.trust || []).map((t) => ({ _key: key(), ...t })) });

load("destinations").forEach((d, i) => docs.push({
  _id: `destination-${d.slug}`, _type: "destination", ...d, slug: { _type: "slug", current: d.slug }, order: i + 1,
}));

load("packages").forEach((p) => docs.push({
  _id: `package-${p.slug}`, _type: "tourPackage", ...p, slug: { _type: "slug", current: p.slug },
  stops: p.stops.map((s) => ({
    _key: key(), place: s.place, nights: s.nights,
    ...(s.destination ? { destination: { _type: "reference", _ref: `destination-${s.destination}` } } : {}),
  })),
  itinerary: p.itinerary.map((d) => ({ _key: key(), ...d })),
  stays: (p.stays || []).map((x) => ({ _key: key(), ...x })),
  faqs: (p.faqs || []).map((x) => ({ _key: key(), ...x })),
}));

load("groups").forEach((g, i) => docs.push({
  _id: `group-${g.slug}`, _type: "groupTour", ...g, slug: { _type: "slug", current: g.slug }, order: i + 1,
  departures: g.departures.map((d) => ({ _key: key(), ...d })),
}));

load("articles").forEach((a) => docs.push({
  _id: `article-${a.slug}`, _type: "article", title: a.title, slug: { _type: "slug", current: a.slug }, category: a.category,
  excerpt: a.excerpt, date: a.date, readMinutes: a.readMinutes, photo: a.photo,
  body: a.sections.flatMap((sec) => [{ ...block(sec.heading), style: "h2" }, ...sec.paragraphs.map(block)]),
}));

load("faqs").forEach((f, i) => docs.push({ _id: `faq-${i + 1}`, _type: "faq", ...f }));
load("policies").forEach((p) => docs.push({
  _id: `policy-${p.slug}`, _type: "policyPage", title: p.title, slug: { _type: "slug", current: p.slug }, body: p.paragraphs.map(block),
}));

const tx = client.transaction();
docs.forEach((d) => tx.createOrReplace(d));
await tx.commit();
console.log(`Seeded ${docs.length} documents into ${projectId}/${dataset}.`);
