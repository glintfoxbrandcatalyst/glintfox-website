import type { Metadata } from "next";
import { Bricolage_Grotesque, Oswald } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE, absoluteUrl } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Digital Marketing Agency in Karachi, Pakistan`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "GlintFox is one team for SEO, paid ads, web, branding and cinematic video in Karachi. Get a free growth audit and see where to start.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Digital Marketing Agency in Karachi, Pakistan`,
    description:
      "GlintFox is one team for SEO, paid ads, web, branding and cinematic video in Karachi. Get a free growth audit and see where to start.",
    images: [
      {
        url: absoluteUrl(SITE.logo),
        alt: `${SITE.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Digital Marketing Agency in Karachi, Pakistan`,
    description:
      "GlintFox is one team for SEO, paid ads, web, branding and cinematic video in Karachi. Get a free growth audit and see where to start.",
    images: [absoluteUrl(SITE.logo)],
  },
};

const organizationId = `${SITE.url}/#organization`;
const websiteId = `${SITE.url}/#website`;

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": organizationId,
      name: SITE.name,
      alternateName: SITE.shortName,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(SITE.logo),
      },
      image: absoluteUrl(SITE.logo),
      description: SITE.description,
      foundingDate: SITE.foundingDate,
      email: SITE.email,
      telephone: SITE.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.streetAddress,
        addressLocality: SITE.address.addressLocality,
        addressRegion: SITE.address.addressRegion,
        addressCountry: SITE.address.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      sameAs: [...SITE.sameAs],
      founder: SITE.founders.map((founder) => ({
        "@type": "Person",
        name: founder.name,
        jobTitle: founder.jobTitle,
        image: absoluteUrl(founder.image),
        worksFor: { "@id": organizationId },
      })),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: {
        "@id": organizationId,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${oswald.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-brand-accent/30 selection:text-foreground">
        <JsonLd id="sitewide-schema" data={siteJsonLd} />
        <SmoothScroll />
        
        <Header/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
