import { defineField, defineType } from "sanity";
import { ART_KEYS } from "../../lib/art";

export const destination = defineType({
  name: "destination",
  title: "Destination",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "altitude", type: "string" }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "photo", title: "Demo photo ID (Unsplash)", type: "string", description: "Used only when no Photo is uploaded." }),
    defineField({ name: "art", title: "Illustration (fallback)", type: "string", options: { list: ART_KEYS } }),
    defineField({ name: "description", type: "array", of: [{ type: "text" }], description: "One paragraph per item." }),
    defineField({ name: "highlights", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "bestTime", title: "Best time to visit", type: "string" }),
    defineField({ name: "howToReach", title: "How to reach", type: "string" }),
    defineField({ name: "order", title: "Sort order", type: "number" }),
  ],
  preview: { select: { title: "name", subtitle: "tagline", media: "image" } },
});
