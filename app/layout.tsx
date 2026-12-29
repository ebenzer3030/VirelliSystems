import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";
import UtmCapture from "@/components/UtmCapture";

// Kept in the repo so builds never depend on Google Fonts being reachable.
const grotesk = localFont({
  src: "./fonts/schibsted-grotesk.woff2",
  weight: "400 900",
  variable: "--font-grotesk",
  display: "swap",
});

const siteUrl = "https://www.virellisystems.com";

const title = "Virelli Systems | AI Engineering & Business Systems, Melbourne";
const description =
  "Virelli Systems designs and builds custom AI agents, workflow automation, software and integrations for Australian businesses. Book a free systems audit or try our AI receptionist free for 7 days.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Virelli Systems | AI Engineering & Business Systems",
    description:
      "Custom AI · Automation · Software · Integrations. We engineer smarter ways to work.",
    url: siteUrl,
    siteName: "Virelli Systems",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virelli Systems | AI Engineering & Business Systems",
    description:
      "Custom AI · Automation · Software · Integrations. We engineer smarter ways to work.",
  },
  icons: {
    // Placeholder favicon — replace public/favicon.ico with your Virelli mark.
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Virelli Systems",
  url: siteUrl,
  description,
  telephone: "+61 411 272 805",
  email: "berihun@virelli.com.au",
  areaServed: "AU",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Melbourne",
    addressRegion: "VIC",
    addressCountry: "AU",
  },
  sameAs: ["https://www.instagram.com/virellisystems"],
  knowsAbout: [
    "AI agents",
    "AI receptionist",
    "Workflow automation",
    "Custom software",
    "System integrations",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={grotesk.variable}>
      <body>
        {/* Fires PageView + carries the pixel base code. See components/MetaPixel.tsx */}
        <MetaPixel />
        {/* Captures utm_source/medium/campaign/content/term + fbclid into sessionStorage
            so they can be attached to the lead form on submit. See lib/utm.ts */}
        <UtmCapture />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
