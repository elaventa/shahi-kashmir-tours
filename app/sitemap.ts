import type { MetadataRoute } from "next";
import { getDestinations, getPackages, getPolicies } from "@/lib/content";
import { siteUrl } from "@/sanity/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pkgs, dests, pols] = await Promise.all([getPackages(), getDestinations(), getPolicies()]);
  const u = (path: string, priority = 0.7) => ({ url: `${siteUrl}${path}`, lastModified: new Date(), priority });
  return [
    u("/", 1), u("/packages", 0.9), u("/destinations", 0.8), u("/about", 0.5), u("/contact", 0.6),
    ...pkgs.map((p) => u(`/packages/${p.slug}`, 0.9)),
    ...dests.map((d) => u(`/destinations/${d.slug}`, 0.7)),
    ...pols.map((p) => u(`/policies/${p.slug}`, 0.2)),
  ];
}
