/* eslint-disable @typescript-eslint/no-explicit-any */
export type Stop = { place: string; nights: number; destination?: string | null };
export type Day = { title: string; text: string; km?: number | null; stay?: string | null };
export type Stay = { place: string; nights: number; stay: string; photo?: string | null; image?: any };
export type TourPackage = {
  slug: string; title: string; nights: number; price: number;
  deluxePrice?: number | null; premiumPrice?: number | null;
  tags: string[]; flag?: string | null; art?: string | null; image?: any; photo?: string | null;
  bestFor: string; bestTime: string; summary: string;
  stops: Stop[]; extras: string[]; itinerary: Day[]; order?: number;
  category?: string | null; months?: number[]; stays?: Stay[]; takeaways?: string[]; faqs?: Faq[];
  wasPrice?: number | null; validUntil?: string | null;
};
export type Departure = { date: string; seatsLeft?: number | null };
export type GroupTour = {
  slug: string; title: string; nights: number; price: number; photo?: string | null; image?: any;
  summary: string; route: string[]; groupSize?: number; includes: string[]; departures: Departure[];
};
export type Section = { heading: string; paragraphs: string[] };
export type Article = {
  slug: string; title: string; category: string; photo?: string | null; image?: any; excerpt: string;
  date: string; readMinutes?: number; sections?: Section[]; body?: any[];
};
export type Essentials = { intro: string; sections: { heading: string; icon?: string; items: string[] }[] };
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
  depositPercent?: number; confirmHours?: number; welcomeOffer?: string; priceGuarantee?: string;
  trust?: { title: string; text: string }[];
  bank?: { accountName: string; bankName: string; accountType: string; accountNumber: string; ifsc: string; branch: string };
  upi?: string; leavingFrom?: string[];
};
export type Faq = { question: string; answer: string };
export type Review = { name: string; city?: string; text: string; rating?: number; source?: string };
export type Policy = { slug: string; title: string; body?: any[]; paragraphs?: string[] };
