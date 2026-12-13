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
  if (id.startsWith("http") || id.startsWith("/")) return id;
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop`;
}

/**
 * Hero slideshow clips from Pexels (free under the Pexels License).
 * For production, download the files into /public/video (or a CDN) and point the URLs there,
 * or swap in the client's own footage. Landscape clips play on wide screens, portrait clips on phones.
 */
const PX = "https://videos.pexels.com/video-files/";
const PP = (path: string, w = 1600) => `https://images.pexels.com/videos/${path}?auto=compress&cs=tinysrgb&w=${w}`;
export type Clip = { title: string; place: string; sd: string; hd: string; poster: string; credit: string };

export const HERO_CLIPS: { landscape: Clip[]; portrait: Clip[] } = {
  landscape: [
    { title: "Winter on Dal Lake", place: "Srinagar", sd: PX + "35887174/15220921_1280_720_30fps.mp4", hd: PX + "35887174/15220922_1920_1080_30fps.mp4", poster: PP("35887174/pexels-photo-35887174.jpeg", 1920), credit: "pexels.com/video/35887174" },
    { title: "Houseboats of Nigeen Lake", place: "Srinagar", sd: PX + "19175372/19175372-hd_1280_720_24fps.mp4", hd: PX + "19175372/19175372-hd_1920_1080_24fps.mp4", poster: PP("19175372/background-image-imad-clicks-jammu-and-kashmir-19175372.jpeg"), credit: "pexels.com/video/19175372" },
    { title: "Chinar season", place: "Kashmir Valley", sd: PX + "34738616/14726243_1280_720_30fps.mp4", hd: PX + "34738616/14726244_1920_1080_30fps.mp4", poster: PP("34738616/pexels-photo-34738616.jpeg"), credit: "pexels.com/video/34738616" },
    { title: "A shikara ride on Dal Lake", place: "Srinagar", sd: PX + "39173712/16668932_1280_720_30fps.mp4", hd: PX + "39173712/16668933_1920_1080_30fps.mp4", poster: PP("39173712/pexels-photo-39173712.jpeg"), credit: "pexels.com/video/39173712" },
    { title: "Villages of the Himalaya", place: "Kashmir Valley", sd: PX + "19674205/19674205-hd_1280_720_30fps.mp4", hd: PX + "19674205/19674205-hd_1920_1080_30fps.mp4", poster: PP("19674205/colors-in-india-forest-himalaya-huts-19674205.jpeg"), credit: "pexels.com/video/19674205" },
  ],
  portrait: [
    { title: "The Gondola in snow", place: "Gulmarg", sd: PX + "30172966/12938442_720_1280_30fps.mp4", hd: PX + "30172966/12938443_1080_1920_30fps.mp4", poster: PP("30172966/4k-photo-adventure-photography-forest-trek-gondola-30172966.jpeg", 1080), credit: "pexels.com/video/30172966" },
    { title: "A shikara on Dal Lake", place: "Srinagar", sd: PX + "28427353/12379460_720_1280_30fps.mp4", hd: PX + "28427353/12379461_1080_1920_30fps.mp4", poster: PP("28427353/kashmir-28427353.jpeg", 1080), credit: "pexels.com/video/28427353" },
    { title: "Winter mist on Dal Lake", place: "Srinagar", sd: PX + "30263360/12974295_720_1280_30fps.mp4", hd: PX + "30263360/12974296_1080_1920_30fps.mp4", poster: PP("30263360/4k-video-beautiful-lake-boat-lake-dal-30263360.jpeg", 1080), credit: "pexels.com/video/30263360" },
  ],
};

/**
 * Optional single-file hero film (stitched from the clips above with scripts/make-hero-film.sh).
 * When these are set, the hero plays one looping file instead of chaining the clips.
 */
export type Film = { src: string; hd?: string; poster: string };
export const HERO_FILM: { landscape: Film | null; portrait: Film | null } = {
  // 25s seamless loop: Dal Lake in snow → Nigeen Lake → chinar autumn → shikara on Dal → Himalayan villages
  landscape: { src: "/video/hero-film-720p.mp4", hd: "/video/hero-film-1080p.mp4", poster: "/video/hero-film-1080p-poster.jpg" },
  // 15s seamless loop for phones: Gulmarg Gondola → shikara on Dal → winter mist on Dal
  portrait: { src: "/video/hero-film-vertical.mp4", poster: "/video/hero-film-vertical-poster.jpg" },
};

/** The client-supplied valley photo (public/images). */
export const VALLEY = "/images/kashmir-valley.webp";
