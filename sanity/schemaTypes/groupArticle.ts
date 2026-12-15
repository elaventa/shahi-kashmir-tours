import { defineArrayMember, defineField, defineType } from "sanity";

export const groupTour = defineType({
  name: "groupTour", title: "Group tour", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "nights", type: "number" }),
    defineField({ name: "price", title: "Price per person (₹, twin sharing)", type: "number" }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "photo", title: "Demo photo ID (Unsplash)", type: "string" }),
    defineField({ name: "route", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "groupSize", title: "Maximum group size", type: "number" }),
    defineField({ name: "includes", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "departures", type: "array", description: "Past dates are hidden automatically.",
      of: [defineArrayMember({ type: "object", fields: [
        defineField({ name: "date", type: "date" }),
        defineField({ name: "seatsLeft", title: "Seats left", type: "number", description: "Keep this up to date — it is shown to customers." }),
      ], preview: { select: { title: "date", s: "seatsLeft" }, prepare: ({ title, s }) => ({ title, subtitle: s != null ? `${s} seats left` : "" }) } })] }),
    defineField({ name: "order", type: "number" }),
  ],
  preview: { select: { title: "title", media: "image" } },
});

export const article = defineType({
  name: "article", title: "Travel guide article", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "category", type: "string", options: { list: ["Places", "Seasons", "Food", "Travel tips"] } }),
    defineField({ name: "excerpt", type: "text", rows: 2 }),
    defineField({ name: "date", type: "date" }),
    defineField({ name: "readMinutes", title: "Reading time (minutes)", type: "number" }),
    defineField({ name: "image", title: "Cover photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "photo", title: "Demo photo ID (Unsplash)", type: "string" }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }] }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});
