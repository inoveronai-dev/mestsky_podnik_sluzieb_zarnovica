import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileDock } from "@/components/MobileDock";
import { company, hqLocation } from "@/lib/site";
import "./globals.css";

const display = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const description =
  "Zvoz odpadu, zberný dvor, triedenie, cenník a kontakty Mestského podniku služieb Žarnovica.";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: {
    default: `${company.name} | Čistejšia Žarnovica`,
    template: `%s | ${company.name}`,
  },
  description,
  applicationName: company.name,
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
  robots: { index: true, follow: true },
  openGraph: {
    title: company.name,
    description,
    locale: "sk_SK",
    type: "website",
    images: [{ url: "/images/sluzba-zvoz.jpg", alt: "Zberové vozidlo Mestského podniku služieb Žarnovica" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GovernmentOrganization"],
    name: company.legalName,
    telephone: company.phoneTel,
    email: company.email,
    image: "/images/sluzba-zvoz.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postalCode,
      addressLocality: company.city,
      addressCountry: "SK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hqLocation.lat,
      longitude: hqLocation.lon,
    },
    taxID: company.ico,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "06:00",
        closes: "16:30",
        description: "Zberný dvor",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "12:00",
        description: "Zberný dvor",
      },
    ],
  };

  return (
    <html lang="sk" className={display.variable}>
      <body className="antialiased">
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-gold focus:px-4 focus:py-3 focus:font-bold"
        >
          Preskočiť na obsah
        </a>
        <Header />
        <div>
          <main id="obsah">{children}</main>
          <Footer />
        </div>
        <MobileDock />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
