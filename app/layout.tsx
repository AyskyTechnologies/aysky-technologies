import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aysky-technologies.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aysky Technologies | Equipment Rental, Event Production & Printing",
    template: "%s | Aysky Technologies",
  },
  description:
    "Aysky Technologies provides media equipment rental, sound engineering, printing, event production, video production and livestreaming services in Nigeria. Contact us for bookings and enquiries.",
  applicationName: "Aysky Technologies",
  category: "business",
  alternates: { canonical: "/" },
  icons: { icon: "/aysky-monogram.svg" },
  keywords: [
    "Aysky Technologies", "media equipment rental Nigeria", "projector rental Nigeria",
    "speaker rental", "audio mixer rental", "sound engineering", "event production Nigeria",
    "livestreaming services", "video production", "printing services Nigeria",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Aysky Technologies",
    title: "Aysky Technologies | Equipment Rental, Event Production & Printing",
    description:
      "Media equipment rental, sound engineering, printing, event production and livestreaming services in Nigeria.",
  },
  twitter: {
    card: "summary",
    title: "Aysky Technologies | Equipment Rental, Event Production & Printing",
    description:
      "Media equipment rental, sound engineering, printing, event production and livestreaming services in Nigeria.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aysky Technologies",
    url: siteUrl,
    email: "ayomideenochojo1@gmail.com",
    telephone: "+2348161811407",
    description:
      "Media equipment rental, sound engineering, printing, event production, video production and livestreaming services in Nigeria.",
  };

  return (
    <html lang="en-NG">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
