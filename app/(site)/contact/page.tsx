import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { FaqSection } from "@/components/Sections";
import { getFaqs, getSettings } from "@/lib/content";
import { telLink, waLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Plan your Kashmir trip with our team in Srinagar. WhatsApp, call or email us — we usually reply within an hour.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [s, faqs] = await Promise.all([getSettings(), getFaqs()]);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]} title="Talk to our team"
        text="We're in Srinagar and usually reply within an hour. WhatsApp is the fastest way to reach us." />
      <div className="wrap contact-page">
        <div className="ways">
          <a className="way" href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I'm planning a Kashmir trip.")} target="_blank" rel="noopener"><i>💬</i><span><small>WhatsApp (fastest)</small><b>{s.phone}</b></span></a>
          <a className="way" href={telLink(s.phone)}><i>📞</i><span><small>Call · {s.hours}</small><b>{s.phone}</b></span></a>
          <a className="way" href={`mailto:${s.email}`}><i>✉️</i><span><small>Email</small><b>{s.email}</b></span></a>
          <div className="way"><i>📍</i><span><small>Office</small><b>{s.address}</b></span></div>
          <div className="map"><iframe title="Office location" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`} /></div>
        </div>
        <ContactForm whatsapp={s.whatsapp} light />
      </div>
      <FaqSection faqs={faqs} />
    </>
  );
}
