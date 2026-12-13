import type { Settings, TourPackage } from "./types";

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const daysOf = (p: Pick<TourPackage, "nights">) => p.nights + 1;
export const durationLabel = (p: Pick<TourPackage, "nights">) => `${p.nights} nights · ${p.nights + 1} days`;

/** Price per person for a hotel type: fixed price if set, otherwise multiplier rounded to ...499/...999 */
export function tierPrice(p: TourPackage, tierName: string, tiers: Settings["tiers"]): number {
  const fixed = tierName === "Deluxe" ? p.deluxePrice : tierName === "Premium" ? p.premiumPrice : null;
  if (fixed) return fixed;
  const t = tiers.find((x) => x.name === tierName);
  if (!t || t.multiplier === 1) return p.price;
  return Math.ceil((p.price * t.multiplier) / 500) * 500 - 1;
}

export const waLink = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
