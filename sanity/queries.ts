import { groq } from "next-sanity";

const pkgFields = `
  "slug": slug.current, title, nights, price, deluxePrice, premiumPrice, tags, flag, art, image, photo,
  bestFor, bestTime, summary, extras, order,
  "stops": stops[]{ place, nights, "destination": destination->slug.current },
  "itinerary": itinerary[]{ title, text }
`;

export const packagesQuery = groq`*[_type == "tourPackage"] | order(order asc){ ${pkgFields} }`;
export const destinationsQuery = groq`*[_type == "destination"] | order(order asc){
  "slug": slug.current, name, altitude, tagline, description, highlights, bestTime, howToReach, art, image, photo
}`;
export const settingsQuery = groq`*[_type == "siteSettings"][0]`;
export const faqsQuery = groq`*[_type == "faq"] | order(order asc){ question, answer }`;
export const reviewsQuery = groq`*[_type == "review"] | order(_createdAt desc){ name, city, text, rating, source }`;
export const policiesQuery = groq`*[_type == "policyPage"]{ "slug": slug.current, title, body }`;
