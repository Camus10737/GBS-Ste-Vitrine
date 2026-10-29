import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Sécurité et gardiennage en Guinée`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "GBS",
    "G B-Sécurité",
    "GB Sécurité",
    "GBS Sécurité",
    "société de sécurité",
    "sécurité privée",
    "gardiennage",
    "agent de sécurité",
    "Guinée",
    "Conakry",
  ],
  authors: [{ name: "Faso Digital Solutions" }],
  creator: "Faso Digital Solutions",
  publisher: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { telephone: true, email: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "G B-Sécurité Sarl",
  alternateName: "GBS",
  url: siteUrl,
  logo: `${siteUrl}/logo.jpg`,
  email: "contact@gbssecurite.com",
  telephone: "+224622308431",
  identifier: [
    { "@type": "PropertyValue", propertyID: "RCCM", value: "GC-KAL/040.699A/2012" },
    { "@type": "PropertyValue", propertyID: "NIF", value: "337675003" },
  ],
  address: { "@type": "PostalAddress", addressCountry: "GN" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+224622308431",
    email: "contact@gbssecurite.com",
    contactType: "customer service",
    availableLanguage: "French",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
