/* eslint-disable @typescript-eslint/no-explicit-any */
export type Stop = { place: string; nights: number; destination?: string | null };
export type Day = { title: string; text: string };
export type TourPackage = {
  slug: string; title: string; nights: number; price: number;
  deluxePrice?: number | null; premiumPrice?: number | null;
  tags: string[]; flag?: string | null; art?: string | null; image?: any; photo?: string | null;
  bestFor: string; bestTime: string; summary: string;
  stops: Stop[]; extras: string[]; itinerary: Day[]; order?: number;
};
export type Destination = {
  slug: string; name: string; altitude: string; tagline: string;
  description: string[]; highlights: string[]; bestTime: string; howToReach: string;
  art?: string | null; image?: any; photo?: string | null;
};
export type Tier = { name: string; description: string; multiplier: number };
export type Settings = {
  companyName: string; tagline: string; phone: string; whatsapp: string; email: string;
  address: string; hours: string; registration?: string;
  includes: string[]; excludes: string[]; tiers: Tier[]; bookingNote: string;
};
export type Faq = { question: string; answer: string };
export type Review = { name: string; city?: string; text: string; rating?: number; source?: string };
export type Policy = { slug: string; title: string; body?: any[]; paragraphs?: string[] };
