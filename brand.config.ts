export const brandConfig = {
  legalName: "YugDrishti Innovations",
  shortName: "YugDrishti",
  tagline: "Solutions Built for What’s Next.",
  description:
    "YugDrishti Innovations is a Pune-based software, mobile app, web engineering, custom CRM, and workflow automation studio building scalable digital systems for modern enterprises.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://innovations.yugdrishti.online",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info.innovations@yugdrishti.online",
    phone: "+91 89994 12872",
    phoneHref: "tel:+918999412872",
    whatsappHref: "https://wa.me/918999412872",
  },
  address: {
    line1: "Flat No. 301, Sai Mangal, Near SB Patil School",
    line2: "Ravet, Pimpri-Chinchwad",
    city: "Pune",
    state: "Maharashtra",
    postalCode: "412101",
    country: "India",
    countryCode: "IN",
    full: "Flat No. 301, Sai Mangal, Near SB Patil School, Ravet, Pimpri-Chinchwad, Pune, Maharashtra – 412101, India",
  },
  colors: {
    primary: "#EE4900",
    primaryHover: "#D64000",
    accentOrange: "#F55500",
    warmAmber: "#FA8A10",
    gold: "#F7B522",
    ink: "#232526",
    inkSecondary: "#2A2D2F",
    surface: "#FFFFFF",
    surfaceMuted: "#F8FAFC",
    border: "#E2E8F0",
  },
  assets: {
    headerSvg: "/brand/YugDrishti_Website_Header_Vector.svg",
    headerPng: "/brand/YugDrishti_Website_Header_1200x300_Transparent.png",
    headerWhitePng: "/brand/YugDrishti_Website_Header_1200x300_White.png",
    faviconSvg: "/brand/YugDrishti_Favicon_Vector.svg",
    faviconPng: "/brand/YugDrishti_Favicon_512x512_Transparent.png",
    ogImage: "/brand/YugDrishti_OG_Share_Card_1200x630.png",
    masterLogoSvg: "/brand/YugDrishti_Master_Logo_Vector.svg",
    iconOnlyPng: "/brand/YugDrishti_Social_DP_Icon_Only_1080x1080.png",
  },
  copyright: "© 2026 YugDrishti Innovations. All rights reserved.",
} as const;

export type BrandConfig = typeof brandConfig;
