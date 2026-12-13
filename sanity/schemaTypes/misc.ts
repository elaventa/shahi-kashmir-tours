import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq", title: "FAQ", type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "order", type: "number" }),
  ],
  preview: { select: { title: "question" } },
});

export const review = defineType({
  name: "review", title: "Guest review", type: "document",
  description: "Only add real reviews from real guests.",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "city", type: "string" }),
    defineField({ name: "text", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "rating", type: "number", initialValue: 5, validation: (r) => r.min(1).max(5) }),
    defineField({ name: "source", type: "string", description: "e.g. Google, TripAdvisor" }),
  ],
  preview: { select: { title: "name", subtitle: "text" } },
});

export const policyPage = defineType({
  name: "policyPage", title: "Policy page", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, description: "Use: terms, privacy or cancellation", validation: (r) => r.required() }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
  ],
});
