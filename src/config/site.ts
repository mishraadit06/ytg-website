export const siteConfig = {
  name: "Your Tax Guide",
  tagline: "TAX & FINANCE MADE SIMPLE",
  domain: "yourtaxguide.co.in",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://yourtaxguide.co.in").replace(/\/$/, ""),
  description:
    "Private tax, finance, accounting, and business-compliance consultancy serving clients across India (Pan-India), registered in Agra, Uttar Pradesh.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "connect@yourtaxguide.co.in",
  // Keep phone and WhatsApp blank until the owner confirms the public contact number
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
  googleBusinessProfileUrl:
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim() || "",
  serviceArea: {
    city: "Agra",
    state: "Uttar Pradesh",
    country: "India",
    label: "Registered in Agra, Uttar Pradesh, India",
    coverageNote:
      "Serving clients across India (Pan-India) online. Registered location: Agra, Uttar Pradesh, India.",
  },
  privateConsultancyNotice:
    "Your Tax Guide is a private tax, accounting, and business-compliance consultancy. It is not a government department, statutory authority, or official government portal.",
  brandColors: {
    navy: "#082F66",
    green: "#159447",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Blog", href: "/blog/" },
    { label: "Contact", href: "/contact/" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Disclaimer", href: "/disclaimer/" },
    { label: "Terms of Use", href: "/terms/" },
  ],
} as const;

export function isProductionIndexingEnabled(): boolean {
  const siteEnv = process.env.NEXT_PUBLIC_SITE_ENV || process.env.VERCEL_ENV || "production";
  return siteEnv === "production";
}
