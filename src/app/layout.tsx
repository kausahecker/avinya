import type { Metadata, Viewport } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
    default: "Avinya — Technology & Digital Consultancy in Bangalore",
    template: "%s · Avinya",
  },
  description:
    "Avinya is a Bangalore-based technology and digital consultancy engineering AI solutions, SEO & GEO, custom websites, UI/UX, DevOps, automation and IT advisory. Based in Bangalore — working with ambitious teams worldwide.",
  keywords: [
    "technology consultancy Bangalore",
    "AI solutions Bangalore",
    "software development company Bangalore",
    "generative engine optimization",
    "SEO and GEO services",
    "DevOps consultancy India",
    "UI UX design studio",
    "IT advisory Bangalore",
    "Avinya",
  ],
  authors: [{ name: "Avinya" }],
  creator: "Avinya",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Avinya — Technology & Digital Consultancy",
    description:
      "AI solutions, SEO & GEO, custom software and design. Bangalore-based, engineering for ambitious teams worldwide.",
    siteName: "Avinya",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avinya — Technology & Digital Consultancy",
    description: "Engineering excellence across AI, software, search and design. Bangalore, serving worldwide.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#e9e7e1",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Avinya",
  description:
    "Technology and digital consultancy offering AI solutions, SEO & GEO, website development, UI/UX design, DevOps, automation, product engineering and IT advisory.",
  url: SITE_URL,
  areaServed: { "@type": "Place", name: "Worldwide" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lavelle Road",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  founder: [{ "@type": "Person", name: "Kaushik" }, { "@type": "Person", name: "Amala Roy" }],
  telephone: ["+91-78299-63553", "+91-91089-38004"],
  makesOffer: [
    "AI Solutions", "SEO and GEO", "Website Development", "UI/UX Design", "Dev Ops",
    "IT Consultancy", "Automation", "Product Engineering", "Software Development",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
