import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { brandConfig } from "@/brand.config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${brandConfig.legalName} — Software, Mobile Apps, Custom CRM & Automation Studio`,
    template: `%s | ${brandConfig.legalName}`,
  },
  description: brandConfig.description,
  keywords: [
    "YugDrishti Innovations",
    "Software Development Pune",
    "Web Application Development",
    "Mobile App Development India",
    "Custom CRM Solutions",
    "Business Workflow Automation",
    "Enterprise Software Engineering",
    "Next.js Development Studio",
    "IT Consulting Pune",
  ],
  authors: [{ name: brandConfig.legalName }],
  creator: brandConfig.legalName,
  publisher: brandConfig.legalName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: brandConfig.siteUrl,
    siteName: brandConfig.legalName,
    title: `${brandConfig.legalName} — ${brandConfig.tagline}`,
    description: brandConfig.description,
    images: [
      {
        url: brandConfig.assets.ogImage,
        width: 1200,
        height: 630,
        alt: `${brandConfig.legalName} — ${brandConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.legalName} — ${brandConfig.tagline}`,
    description: brandConfig.description,
    images: [brandConfig.assets.ogImage],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "512x512", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "9-3ZqijXr6eEcq7LCfYgzPlpZ-xtoRsa0hwP1CBGwzM",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brandConfig.legalName,
  url: brandConfig.siteUrl,
  logo: `${brandConfig.siteUrl}${brandConfig.assets.faviconPng}`,
  email: brandConfig.contact.email,
  telephone: brandConfig.contact.phone,
  slogan: brandConfig.tagline,
  description: brandConfig.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${brandConfig.address.line1}, ${brandConfig.address.line2}`,
    addressLocality: brandConfig.address.city,
    addressRegion: brandConfig.address.state,
    postalCode: brandConfig.address.postalCode,
    addressCountry: brandConfig.address.countryCode,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: brandConfig.contact.phone,
      email: brandConfig.contact.email,
      contactType: "sales",
      areaServed: ["IN", "GLOBAL"],
      availableLanguage: ["English", "Hindi", "Marathi"],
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
      className={`${inter.variable} ${plusJakartaSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#232526]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
