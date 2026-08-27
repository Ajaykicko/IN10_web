export const siteConfig = {
  name: "IN10",
  fullName: "IN10 – International Internship | Training | Global Careers",
  tagline: "Your Global Career Starts Here",
  description:
    "Premium international internships for Hotel Management, Hospitality & Healthcare students in top global destinations.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://in10international.com",
  email: "in10.carreers@gmail.com",
  phone: "+91 89255 17562",
  whatsapp: "+91 89255 17562",
  location: "Chennai, Tamil Nadu",
  workingHours: "Mon – Sat, 10:00 AM – 6:00 PM IST",
  /** Replace by uploading your logo to public/images/logo.png */
  logo: {
    src: "/images/logo.png",
    alt: "IN10 – International Internship",
    width: 140,
    height: 40,
  },
  social: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
} as const;
