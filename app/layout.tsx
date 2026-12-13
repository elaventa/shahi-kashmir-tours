import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/sanity/env";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Shahi Kashmir Tour & Travels — Kashmir Holiday Packages", template: "%s | Shahi Kashmir Tour & Travels" },
  description: "All-inclusive Kashmir holiday packages from ₹14,999 per person. Hotels, houseboat, private cab, meals and sightseeing included. Local team in Srinagar.",
  openGraph: { type: "website", siteName: "Shahi Kashmir Tour & Travels", locale: "en_IN" },
};
export const viewport: Viewport = { themeColor: "#0b3a46", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Allison&family=Bricolage+Grotesque:opsz,wght@12..96,200;12..96,300;12..96,400&family=Marcellus&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
