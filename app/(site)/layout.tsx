import "../globals.css";
import { IconWa } from "@/components/Decor";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Nav from "@/components/Nav";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import { getSettings } from "@/lib/content";
import { SVG_DEFS } from "@/lib/art";
import { telLink, waLink } from "@/lib/format";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const wa = waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'm planning a Kashmir trip.");
  return (
    <>
      <div aria-hidden="true" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }} dangerouslySetInnerHTML={{ __html: SVG_DEFS }} />
      <Nav waHref={wa} />
      <main>{children}</main>
      <Footer s={s} />
      <a className="wa-fab" href={wa} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><IconWa /></a>
      <MobileBar waHref={wa} telHref={telLink(s.phone)} />
      <Reveal />
      <Parallax />
    </>
  );
}
