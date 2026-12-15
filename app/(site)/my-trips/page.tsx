import type { Metadata } from "next";
import MyTrips from "@/components/MyTrips";
import PageHero from "@/components/PageHero";
import { toCard } from "@/lib/cards";
import { getPackages, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "My trips", robots: { index: false } };

export default async function MyTripsPage() {
  const [pkgs, s] = await Promise.all([getPackages(), getSettings()]);
  return (
    <>
      <PageHero plain crumbs={[{ href: "/", label: "Home" }, { label: "My trips" }]} title="My trips" text="Your saved journeys, the quotes you've requested and what you looked at recently — kept on this device." />
      <MyTrips all={pkgs.map(toCard)} whatsapp={s.whatsapp} />
    </>
  );
}
