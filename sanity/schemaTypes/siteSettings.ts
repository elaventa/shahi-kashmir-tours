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
    defineField({ name: "depositPercent", title: "Advance to confirm (%)", type: "number" }),
    defineField({ name: "confirmHours", title: "Confirmation time (hours)", type: "number" }),
    defineField({ name: "welcomeOffer", title: "Complimentary offer shown on packages", type: "string" }),
    defineField({ name: "priceGuarantee", title: "Price promise text", type: "text", rows: 2 }),
    defineField({ name: "trust", title: "Trust badges", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "title", type: "string" }), defineField({ name: "text", type: "string" })] })] }),
    defineField({ name: "bank", title: "Bank details (Pay Online page)", type: "object", fields: [
      defineField({ name: "accountName", type: "string" }), defineField({ name: "bankName", type: "string" }), defineField({ name: "accountType", type: "string" }),
      defineField({ name: "accountNumber", type: "string" }), defineField({ name: "ifsc", title: "IFSC", type: "string" }), defineField({ name: "branch", type: "string" }),
    ] }),
    defineField({ name: "upi", title: "UPI ID", type: "string" }),
    defineField({ name: "leavingFrom", title: "Cities in the 'Leaving from' list", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
