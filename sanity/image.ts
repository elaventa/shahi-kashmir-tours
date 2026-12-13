import imageUrlBuilder from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = projectId ? imageUrlBuilder({ projectId, dataset }) : null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function imageUrl(source: any, width = 1200): string | null {
  if (!builder || !source?.asset) return null;
  return builder.image(source).width(width).auto("format").quality(80).url();
}
