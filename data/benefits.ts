import {
  Briefcase,
  Globe,
  TrendingUp,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export type FeatureHighlight = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const featureHighlights: FeatureHighlight[] = [
  {
    icon: Briefcase,
    title: "Paid Internships",
    description: "Earn while you learn",
  },
  {
    icon: Utensils,
    title: "Food & Stay",
    description: "Provided by employer",
  },
  {
    icon: Globe,
    title: "Global Exposure",
    description: "Work in international destinations",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Build your global career",
  },
];

export const benefitStrip = [
  { title: "Industry Training", icon: "training" },
  { title: "International Exposure", icon: "exposure" },
  { title: "Career Development", icon: "career" },
  { title: "Food Provided", icon: "food" },
  { title: "Accommodation Provided", icon: "accommodation" },
  { title: "Paid Stipend", icon: "stipend" },
] as const;

export const whyIn10Checklist = [
  "International Experience",
  "Paid Internships",
  "Food & Accommodation",
  "4 & 5 Star Hotel Placements",
  "Career Development Programs",
  "Visa & Documentation Support",
  "Safe & Secure Process",
  "Global Professional Network",
] as const;
