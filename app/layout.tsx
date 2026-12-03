import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { locations, photos, services, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Royal Sam Interior | Interior Designer in Delhi & Delhi NCR",
    template: "%s | Royal Sam Interior",
  },
  description: site.description,
  keywords: [
    "Interior Designer in Delhi",
    "Interior Design Company in Delhi NCR",
    "Home Interior Designer Delhi",
    "Modular Kitchen Designer Delhi",
    "Luxury Home Interiors Delhi",
    "Residential Interior Design Delhi NCR",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Royal Sam Interior | Interior Designer in Delhi & Delhi NCR",
    description: site.description,
    url: "/",
    images: [{ url: photos.livingWarm.src, width: photos.livingWarm.width, height: photos.livingWarm.height, alt: photos.livingWarm.alt }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#211C18", width: "device-width", initialScale: 1 };

// LocalBusiness structured data — only client-verified details (no address, email or ratings).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  additionalType: "https://schema.org/LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phoneE164,
  image: `${site.url}${photos.livingWarm.src}`,
  areaServed: [...locations.map((name) => ({ "@type": "City", name })), { "@type": "AdministrativeArea", name: "Delhi NCR" }],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior Design Services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.short } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
