import { imageUrl } from "@/sanity/image";
import { photo } from "./photos";
import type { TourPackage } from "./types";
import type { CardPkg } from "@/components/PackageCard";

/** Strips a package down to what cards need (keeps client bundles small). */
export const toCard = (p: TourPackage): CardPkg => ({
  slug: p.slug, title: p.title, nights: p.nights, price: p.price, flag: p.flag || null, tags: p.tags,
  bestFor: p.bestFor, bestTime: p.bestTime, extras: p.extras, stops: p.stops, art: p.art || null,
  category: p.category || null, wasPrice: p.wasPrice || null, months: p.months || [], order: p.order,
  img: imageUrl(p.image, 900) || photo(p.photo, 900),
});
