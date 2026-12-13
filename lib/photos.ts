/**
 * Demo photography from Unsplash (free to use under the Unsplash License).
 * Replace with the client's own photos — upload them in Sanity, or change the IDs here.
 */
export const PH = {
  hero: "1705908059970-c4ff5b356315",
  introL: "1616190419596-e2839e7380d7",
  introR: "1780036782018-2d49f377d8b2",
  band: "1600845747913-e33543f94892",
  pol1: "1674987713181-a45990ad82db",
  pol2: "1728060362537-200ec1e96837",
  pol3: "1731083704547-024b82e8bfef",
  pol4: "1706353222367-d0b0fb602f07",
  mask: "1642746502666-3f037d768625",
  team: "1616190423660-abdf5cc5a66b",
  review: "1595815771614-ade9d652a65d",
  cta: "1646203028626-b5a3b2b54055",
  contact: "1564327287902-0ccf559d839e",
  winter: "1620293967466-36d1a62e353d",
  spring: "1715933787517-6082995e0d07",
  summer: "1701957494338-95527b753a7f",
  autumn: "1680831720140-ba649a86c9b7",
  gondola: "1649794759593-ad80231b7b7c",
  shikara: "1614056965546-42fbe24eb36c",
  lake: "1567601169793-64703dc5324a",
  snowPines: "1609115771496-96c2189bcc98",
} as const;

/** Unsplash photo id → sized URL. Full URLs (e.g. from Sanity) pass through unchanged. */
export function photo(id: string | null | undefined, w = 1200): string | null {
  if (!id) return null;
  if (id.startsWith("http")) return id;
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop`;
}
