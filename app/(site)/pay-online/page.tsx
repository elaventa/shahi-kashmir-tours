import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getSettings } from "@/lib/content";
import { waLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Pay Online",
  description: "Pay the advance for your confirmed Kashmir trip by bank transfer or UPI.",
  alternates: { canonical: "/pay-online" },
};

export default async function PayPage() {
  const s = await getSettings();
  const b = s.bank;
  return (
    <>
      <PageHero plain crumbs={[{ href: "/", label: "Home" }, { label: "Pay online" }]} title="Pay online" text="Pay the advance for your confirmed trip by bank transfer or UPI." />
      <div className="wrap pay">
        <div className="pay-warn reveal">
          <b>Please pay only after you receive a written confirmation from us.</b>
          Your confirmation on WhatsApp or email lists your trip, dates, hotels and the exact amount to pay. If anyone asks you to pay to a different account, contact us first.
        </div>
        <div className="pay-grid">
          {b && (
            <section className="pay-card reveal">
              <div className="caps sm gold">Bank transfer (NEFT / IMPS / RTGS)</div>
              <dl>
                <div><dt>Account name</dt><dd>{b.accountName}</dd></div>
                <div><dt>Bank</dt><dd>{b.bankName}</dd></div>
                <div><dt>Account type</dt><dd>{b.accountType}</dd></div>
                <div><dt>Account number</dt><dd className="mono">{b.accountNumber}</dd></div>
                <div><dt>IFSC</dt><dd className="mono">{b.ifsc}</dd></div>
                <div><dt>Branch</dt><dd>{b.branch}</dd></div>
              </dl>
            </section>
          )}
          {s.upi && (
            <section className="pay-card reveal d1">
              <div className="caps sm gold">UPI</div>
              <p className="upi">{s.upi}</p>
              <p className="lead">Pay from any UPI app (Google Pay, PhonePe, Paytm, BHIM). Add your name and travel date in the note.</p>
            </section>
          )}
          <section className="pay-card reveal d2">
            <div className="caps sm gold">After you pay</div>
            <ol className="pay-steps">
              <li>Send a screenshot of the payment to us on WhatsApp.</li>
              <li>We confirm receipt and send your booking voucher.</li>
              <li>The balance is paid as per your confirmation.</li>
            </ol>
            <a className="pill pill-wa pill-block" href={waLink(s.whatsapp, "Hello Shahi Kashmir Tours! I have made the advance payment for my trip. Sharing the screenshot.")} target="_blank" rel="noopener">Send payment screenshot</a>
            <p className="qnote" style={{ marginTop: ".8rem" }}>See our <Link href="/policies/cancellation" style={{ textDecoration: "underline" }}>cancellation policy</Link>.</p>
          </section>
        </div>
      </div>
    </>
  );
}
