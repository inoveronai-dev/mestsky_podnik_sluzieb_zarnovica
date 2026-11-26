import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { company } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const description =
  "Mestský podnik služieb Žarnovica s.r.o. zabezpečuje zber odpadu, zberný dvor, údržbu zelene a zimnú údržbu komunikácií v Žarnovici.";

export const metadata: Metadata = {
  title: {
    default: `${company.name} | Čistejšia Žarnovica`,
    template: `%s | ${company.name}`,
  },
  description,
  applicationName: company.name,
  robots: { index: true, follow: true },
  openGraph: {
    title: company.name,
    description,
    locale: "sk_SK",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.legalName,
    telephone: company.phoneTel,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postalCode,
      addressLocality: company.city,
      addressCountry: "SK",
    },
    taxID: company.ico,
  };

  return (
    <html lang="sk">
      <body className={`${sans.className} antialiased`}>
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[9px] focus:bg-white focus:px-4 focus:py-2"
        >
          Preskočiť na obsah
        </a>
        <Header />
        <main id="obsah">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
