import type { Metadata, Viewport } from "next";
import { Geist, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://avinya-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Avinya — AI, Software & Digital Services Studio in Bangalore",
    template: "%s · Avinya",
  },
  description:
    "Avinya is a Bangalore-based IT services studio offering AI solutions, software development, product engineering, website building, UI/UX design, SEO & GEO, DevOps, automation and IT consultancy. Based in Bangalore, India — serving clients worldwide.",
  keywords: [
    "IT services Bangalore",
    "AI solutions Bangalore",
    "software development company Bangalore",
    "web development agency India",
    "SEO and GEO services",
    "generative engine optimization",
    "UI UX design studio",
    "DevOps services India",
    "automation agency",
    "product engineering",
    "IT consultancy Bangalore",
    "Avinya",
  ],
  authors: [{ name: "Avinya" }],
  creator: "Avinya",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Avinya — AI, Software & Digital Services Studio",
    description:
      "AI solutions, software, websites, design, SEO & GEO, DevOps, automation and consultancy. Based in Bangalore, India — serving the world.",
    siteName: "Avinya",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avinya — AI, Software & Digital Services Studio",
    description:
      "AI, software, websites, design, SEO & GEO, DevOps and automation. Bangalore-based, serving worldwide.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#04070a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Avinya",
  description:
    "IT services studio offering AI solutions, software development, product engineering, website building, UI/UX design, SEO & GEO, DevOps, automation and IT consultancy.",
  url: SITE_URL,
  areaServed: { "@type": "Place", name: "Worldwide" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  founder: [{ "@type": "Person", name: "Kaushik" }, { "@type": "Person", name: "Amala Roy" }],
  telephone: ["+91-78299-63553", "+91-91089-38004"],
  knowsAbout: [
    "Artificial Intelligence",
    "Software Development",
    "Product Engineering",
    "SEO",
    "Generative Engine Optimization",
    "UI/UX Design",
    "DevOps",
    "Automation",
    "IT Consultancy",
  ],
  makesOffer: [
    "AI Solutions",
    "SEO and GEO",
    "Website Building",
    "UI/UX Design",
    "Dev Ops",
    "IT Consultancy",
    "Automation",
    "Product Engineering",
    "Software Development",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="noise" aria-hidden />
        {children}
      </body>
    </html>
  );
}
