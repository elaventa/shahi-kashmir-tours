import { defineArrayMember, defineField, defineType } from "sanity";
import { ART_KEYS } from "../../lib/art";

export const tourPackage = defineType({
  name: "tourPackage",
  title: "Tour package",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "plan", title: "Day-by-day plan" },
    { name: "price", title: "Prices" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", group: "main", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "summary", type: "text", rows: 2, group: "main", description: "One or two sentences shown at the top of the package page." }),
    defineField({ name: "nights", type: "number", group: "main", validation: (r) => r.required().min(1) }),
    defineField({
      name: "image", title: "Photo", type: "image", group: "main", options: { hotspot: true },
      description: "Optional. If empty, the illustration below is used.",
    }),
    defineField({ name: "photo", title: "Demo photo ID (Unsplash)", type: "string", group: "main", description: "Used only when no Photo is uploaded." }),
    defineField({ name: "art", title: "Illustration (fallback)", type: "string", group: "main", options: { list: ART_KEYS } }),
    defineField({ name: "flag", title: "Label on card", type: "string", group: "main", description: "e.g. MOST POPULAR. Leave empty for none." }),
    defineField({
      name: "tags", title: "Filters", type: "array", group: "main", of: [{ type: "string" }],
      options: { list: [
        { title: "Couples", value: "couple" }, { title: "Families", value: "family" }, { title: "Snow", value: "snow" },
        { title: "Short trips", value: "short" }, { title: "Offbeat", value: "offbeat" },
      ] },
    }),
    defineField({ name: "category", title: "Hotel category label", type: "string", group: "main", options: { list: ["Standard", "Superior", "Luxury"] } }),
    defineField({ name: "months", title: "Months this trip runs", type: "array", group: "main", of: [{ type: "number" }],
      options: { list: [1,2,3,4,5,6,7,8,9,10,11,12].map((m) => ({ title: new Date(2000, m - 1, 1).toLocaleString("en", { month: "long" }), value: m })) },
      description: "Used by the month filter. Leave empty for all year." }),
    defineField({ name: "bestFor", title: "Best for", type: "string", group: "main" }),
    defineField({ name: "bestTime", title: "Best time", type: "string", group: "main" }),
    defineField({
      name: "stops", title: "Route", type: "array", group: "plan",
      of: [defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "place", type: "string", validation: (r) => r.required() }),
          defineField({ name: "nights", type: "number", initialValue: 1, description: "0 for a day trip" }),
          defineField({ name: "destination", title: "Link to destination page", type: "reference", to: [{ type: "destination" }] }),
        ],
        preview: { select: { title: "place", n: "nights" }, prepare: ({ title, n }) => ({ title, subtitle: n ? `${n} night(s)` : "Day trip" }) },
      })],
    }),
    defineField({
      name: "itinerary", title: "Day-by-day plan", type: "array", group: "plan",
      of: [defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "title", type: "string" }), defineField({ name: "text", type: "text", rows: 3 }),
          defineField({ name: "km", title: "Driving distance (km)", type: "number" }),
          defineField({ name: "stay", title: "Overnight at", type: "string", description: "e.g. Houseboat, Srinagar. Leave empty on the last day." }),
        ],
      })],
    }),
    defineField({ name: "extras", title: "Extra inclusions for this package", type: "array", group: "plan", of: [{ type: "string" }] }),
    defineField({
      name: "stays", title: "Where you stay", type: "array", group: "plan",
      of: [defineArrayMember({ type: "object", fields: [
        defineField({ name: "place", type: "string" }), defineField({ name: "nights", type: "number" }),
        defineField({ name: "stay", title: "Hotel / houseboat (name or type)", type: "string" }),
        defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
        defineField({ name: "photo", title: "Demo photo ID (Unsplash)", type: "string" }),
      ], preview: { select: { title: "stay", subtitle: "place", media: "image" } } })],
    }),
    defineField({ name: "takeaways", title: "Key takeaways", type: "array", group: "plan", of: [{ type: "string" }] }),
    defineField({ name: "faqs", title: "Questions about this package", type: "array", group: "plan",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "question", type: "string" }), defineField({ name: "answer", type: "text", rows: 3 })] })] }),
    defineField({ name: "price", title: "Standard price (₹ per person, twin sharing)", type: "number", group: "price", validation: (r) => r.required() }),
    defineField({ name: "deluxePrice", title: "Deluxe price (optional)", type: "number", group: "price", description: "Leave empty to calculate from the multiplier in Site settings." }),
    defineField({ name: "premiumPrice", title: "Premium price (optional)", type: "number", group: "price" }),
    defineField({ name: "wasPrice", title: "Was price (optional)", type: "number", group: "price", description: "Only fill this for a genuine reduction: the price this trip was actually sold at before. Shows as a struck-through price." }),
    defineField({ name: "validUntil", title: "Price valid until", type: "date", group: "price" }),
    defineField({ name: "order", title: "Sort order", type: "number", group: "main" }),
  ],
  orderings: [{ title: "Sort order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", price: "price", nights: "nights", media: "image" },
    prepare: ({ title, price, nights, media }) => ({ title, subtitle: `${nights}N · ₹${price?.toLocaleString("en-IN")}`, media }) },
});
