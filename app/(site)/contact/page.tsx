import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Arrow } from "@/components/Decor";
import PageHero from "@/components/PageHero";
import { FaqSection } from "@/components/Sections";
import { getFaqs, getSettings } from "@/lib/content";
import { telLink, waLink } from "@/lib/format";
import { photo, PH } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Plan your Kashmir trip with our team in Srinagar. WhatsApp, call or email us — we usually reply within an hour.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [s, faqs] = await Promise.all([getSettings(), getFaqs()]);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]} img={photo(PH.contact, 2000)} title="Let's plan your trip"
        text="Our team is in Srinagar and usually replies within an hour. WhatsApp is the quickest way to reach us." />
      <div className="wrap contact">
        <div className="reveal">
          <div className="caps sm gold" style={{ marginBottom: "1.4rem" }}>Reach us</div>
          <div className="ways">
            <a className="way" href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'm planning a Kashmir trip.")} target="_blank" rel="noopener"><span><small>WhatsApp · fastest</small><b>{s.phone}</b></span><Arrow /></a>
            <a className="way" href={telLink(s.phone)}><span><small>Call · {s.hours}</small><b>{s.phone}</b></span><Arrow /></a>
            <a className="way" href={`mailto:${s.email}`}><span><small>Email</small><b>{s.email}</b></span><Arrow /></a>
            <div className="way"><span><small>Office</small><b>{s.address}</b></span></div>
          </div>
          <div className="map"><iframe title="Office location" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`} /></div>
        </div>
        <ContactForm whatsapp={s.whatsapp} title="Get a free trip plan" />
      </div>
      <FaqSection faqs={faqs} />
    </>
  );
}
