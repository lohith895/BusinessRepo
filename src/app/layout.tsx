import type { Metadata, Viewport } from "next";
import { Unbounded, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { SiteBackdrop } from "@/components/ui/SiteBackdrop";
import { Navbar } from "@/components/ui/Navbar";
import { ContactModal } from "@/components/ui/ContactModal";
import { CONTACTS, OFFICIAL_EMAIL, SITE_URL } from "@/lib/contact";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#03060E",
  colorScheme: "dark",
};

const SITE_DESCRIPTION =
  "Custom POS, ERP, websites, mobile apps, digital marketing & SEO services built for growing businesses — plus end-to-end IT & engineering development.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BusinessRepo | Custom Software, Web, SEO & IT Solutions",
    template: "%s | BusinessRepo",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "BusinessRepo",
    "Custom business software India",
    "POS and ERP software",
    "Website and mobile app development",
    "Digital marketing and SEO services",
    "IT development agency",
    "AI ML and IoT engineering projects",
  ],
  openGraph: {
    title: "BusinessRepo | Custom Software, Web, SEO & IT Solutions",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "BusinessRepo",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BusinessRepo | Custom Software, Web, SEO & IT Solutions",
    description: SITE_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BusinessRepo",
  slogan: "Your Business, Powered Up.",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  email: OFFICIAL_EMAIL,
  contactPoint: CONTACTS.map((person) => ({
    "@type": "ContactPoint",
    name: person.name,
    telephone: person.phoneE164,
    email: person.email,
    contactType: "customer service",
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${unbounded.variable} ${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <SiteBackdrop />
          <Navbar />
          <ContactModal />
          <main id="main-content">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
