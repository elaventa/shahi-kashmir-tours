import { imageUrl } from "@/sanity/image";
import type { TourPackage } from "./types";
import type { CardPkg } from "@/components/PackageCard";

/** Strips a package down to what cards need (keeps client bundles small). */
export const toCard = (p: TourPackage): CardPkg => ({
  slug: p.slug, title: p.title, nights: p.nights, price: p.price, flag: p.flag || null, tags: p.tags,
  bestFor: p.bestFor, bestTime: p.bestTime, extras: p.extras, stops: p.stops, art: p.art || null,
  img: imageUrl(p.image, 800),
});
