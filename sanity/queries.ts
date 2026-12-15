import { groq } from "next-sanity";

const pkgFields = `
  "slug": slug.current, title, nights, price, deluxePrice, premiumPrice, tags, flag, art, image, photo,
  bestFor, bestTime, summary, extras, order, category, months, takeaways, wasPrice, validUntil,
  "faqs": faqs[]{ question, answer },
  "stays": stays[]{ place, nights, stay, photo, image },
  "stops": stops[]{ place, nights, "destination": destination->slug.current },
  "itinerary": itinerary[]{ title, text, km, stay }
`;

export const packagesQuery = groq`*[_type == "tourPackage"] | order(order asc){ ${pkgFields} }`;
export const destinationsQuery = groq`*[_type == "destination"] | order(order asc){
  "slug": slug.current, name, altitude, tagline, description, highlights, bestTime, howToReach, art, image, photo
}`;
export const settingsQuery = groq`*[_type == "siteSettings"][0]`;
export const faqsQuery = groq`*[_type == "faq"] | order(order asc){ question, answer }`;
export const reviewsQuery = groq`*[_type == "review"] | order(_createdAt desc){ name, city, text, rating, source }`;
export const policiesQuery = groq`*[_type == "policyPage"]{ "slug": slug.current, title, body }`;
export const groupsQuery = groq`*[_type == "groupTour"] | order(order asc){
  "slug": slug.current, title, nights, price, photo, image, summary, route, groupSize, includes,
  "departures": departures[]{ date, seatsLeft }
}`;
export const articlesQuery = groq`*[_type == "article"]{
  "slug": slug.current, title, category, photo, image, excerpt, date, readMinutes, body
}`;
