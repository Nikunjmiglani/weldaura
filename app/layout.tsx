import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { IMAGES, SITE } from "@/lib/data";
import { img } from "@/lib/img";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Weldaura – Designer metal gates, staircases & pergolas in Delhi NCR",
    template: "%s – Weldaura",
  },
  description:
    "Weldaura designs and fabricates premium metal gates, railings, staircases, partitions, gazebos and pergolas in Delhi NCR. 15 years of craftsmanship, turnkey delivery, on-time projects.",
  alternates: { canonical: "/" },
  icons: {
  icon: [
    {
      url: img("weldaura.jpeg"),
      type: "image/jpeg",
    },
  ],
},
  openGraph: {
    type: "website",
    siteName: "Weldaura",
    locale: "en_IN",
    title: "Weldaura – Designer metal gates, staircases & pergolas in Delhi NCR",
    description: "Premium metal fabrication in Delhi NCR: gates, railings, staircases, partitions, gazebos and pergolas.",
    images: [{ url: IMAGES.heroGate }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0e1216",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE.name,
  url: SITE.url,
  image: IMAGES.heroGate,
  logo: IMAGES.logo,
  description: SITE.tagline,
  email: SITE.email,
  telephone: SITE.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postal,
    addressCountry: SITE.address.country,
  },
  areaServed: "Delhi NCR",
  sameAs: SITE.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only z-[70] bg-ink px-4 py-3 text-arc focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <div id="top">
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
