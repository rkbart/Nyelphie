import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteChrome } from "@/components/site-chrome";
import { business } from "@/lib/content";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nyelphie Pet Supplies — Good food, better walks",
    template: "%s · Nyelphie Pet Supplies",
  },
  description:
    "A small Quezon City pet shop with a carefully chosen pantry of dog and cat food, treats, toys and everyday essentials. Grooming, free nutrition advice, and local delivery.",
  keywords: [
    "pet supplies Quezon City",
    "dog food Philippines",
    "cat food Quezon City",
    "pet grooming QC",
    "Nyelphie Pet Supplies",
    "pet shop Maginhawa",
  ],
  authors: [{ name: "Nyelphie Pet Supplies" }],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "Nyelphie Pet Supplies",
    title: "Nyelphie Pet Supplies — Good food, better walks",
    description:
      "A small Quezon City pet shop with real advice, a curated pantry and gentle grooming.",
    images: [{ url: "/images/hero.webp", width: 1200, height: 1500, alt: "A golden retriever holding a flower" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyelphie Pet Supplies — Good food, better walks",
    description: "Dog and cat food, treats, toys and grooming in Quezon City.",
    images: ["/images/hero.webp"],
  },
  icons: { icon: "/favicon.svg" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#faf5eb",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: business.name,
  description:
    "A small Quezon City pet shop with dog and cat food, treats, toys, grooming and free nutrition advice.",
  url: siteUrl,
  email: business.email,
  telephone: business.phoneHref,
  priceRange: "₱₱",
  address: {
    "@type": "PostalAddress",
    streetAddress: "27 Maginhawa Street, Sikatuna Village",
    addressLocality: "Quezon City",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:00", closes: "17:00" },
  ],
  currenciesAccepted: "PHP",
  paymentAccepted: "Cash, Credit Card, GCash, Maya",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PH" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
