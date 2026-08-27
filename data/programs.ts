export type Program = {
  slug: string;
  title: string;
  category: string;
  image: string;
  duration: string;
  destinations: string[];
  eligibility: string;
  benefits: string[];
  description: string;
};

export const programs: Program[] = [
  {
    slug: "international-hospitality-internship",
    title: "International Hospitality Internship",
    category: "Internship",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    duration: "6 Months",
    destinations: ["New Zealand", "France", "Malaysia", "Mauritius"],
    eligibility: "Hotel Management & Hospitality students, 18+",
    benefits: [
      "Paid stipend",
      "Food & accommodation",
      "4 & 5 star placements",
      "Visa support",
    ],
    description:
      "Gain real-world international hospitality experience with top employers across premium destinations worldwide.",
  },
  {
    slug: "hotel-management-internship",
    title: "Hotel Management Internship",
    category: "Internship",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe0fa?w=800&q=80",
    duration: "6 Months",
    destinations: ["New Zealand", "France", "Malaysia", "Mauritius"],
    eligibility: "Hotel Management students in 2nd year or above",
    benefits: [
      "Front office training",
      "F&B operations",
      "Housekeeping exposure",
      "Career certificate",
    ],
    description:
      "Structured hotel management internship across departments in internationally recognized properties.",
  },
  {
    slug: "healthcare-internship",
    title: "Healthcare Internship",
    category: "Internship",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    duration: "3–6 Months",
    destinations: ["Malaysia", "New Zealand"],
    eligibility: "Healthcare & nursing students, 18+",
    benefits: [
      "Clinical exposure",
      "International healthcare systems",
      "Professional mentorship",
      "Career guidance",
    ],
    description:
      "International healthcare internship opportunities with structured training and professional supervision.",
  },
  {
    slug: "professional-training",
    title: "Professional Training",
    category: "Training",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    duration: "4–8 Weeks",
    destinations: ["India", "Online"],
    eligibility: "All IN10 registered students",
    benefits: [
      "Industry skills",
      "Certification",
      "Employer readiness",
      "Practical workshops",
    ],
    description:
      "Industry-focused professional training programs to prepare you for international employer interviews.",
  },
  {
    slug: "language-training",
    title: "Language Training",
    category: "Training",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80",
    duration: "4–12 Weeks",
    destinations: ["Online", "In-person"],
    eligibility: "All IN10 registered students",
    benefits: [
      "German language",
      "IELTS preparation",
      "PTE coaching",
      "Communication skills",
    ],
    description:
      "Language training programs including German, IELTS, PTE and professional communication skills.",
  },
  {
    slug: "career-development",
    title: "Career Development",
    category: "Career",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    duration: "Ongoing",
    destinations: ["Global"],
    eligibility: "All IN10 students and alumni",
    benefits: [
      "CV building",
      "Interview coaching",
      "Personality development",
      "Job placement support",
    ],
    description:
      "Comprehensive career development support from training through placement and beyond.",
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}
