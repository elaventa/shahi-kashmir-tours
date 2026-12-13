import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "companyName", type: "string" }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "phone", title: "Phone (as shown)", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp number", type: "string", description: "Country code + number, digits only. e.g. 919876543210" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "address", type: "string" }),
    defineField({ name: "hours", title: "Office hours", type: "string" }),
    defineField({ name: "registration", title: "Registration number", type: "string" }),
    defineField({ name: "includes", title: "Included in every package", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "excludes", title: "Not included", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "tiers", title: "Hotel types", type: "array",
      of: [defineArrayMember({ type: "object", fields: [
        defineField({ name: "name", type: "string" }),
        defineField({ name: "description", type: "string" }),
        defineField({ name: "multiplier", type: "number", description: "Price × this number when a package has no fixed price for this type. Standard = 1" }),
      ] })],
    }),
    defineField({ name: "bookingNote", title: "Note under booking button", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
