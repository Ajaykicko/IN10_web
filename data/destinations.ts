import { destinationImages } from "./images";

export type Destination = {
  slug: string;
  name: string;
  flag: string;
  image: string;
  duration: string;
  benefits: string[];
  overview: string;
  eligibility: string[];
  stipend: string;
  visaSupport: string;
  hotels: string[];
  foodAccommodation: string;
  applicationProcess: string[];
  faqs: { q: string; a: string }[];
};

export const destinations: Destination[] = [
  {
    slug: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    image: destinationImages["new-zealand"],
    duration: "6 Months Internship",
    benefits: [
      "4 & 5 Star Hotels",
      "Paid Internship",
      "Food & Accommodation",
    ],
    overview:
      "Experience world-class hospitality in New Zealand's stunning landscapes. Work with premium hotel brands while gaining international exposure and professional skills in a safe, English-speaking environment.",
    eligibility: [
      "Hotel Management or Hospitality students",
      "Minimum 18 years of age",
      "Good communication skills in English",
      "Valid passport",
      "Completed at least 1 year of study",
    ],
    stipend:
      "Competitive paid stipend provided by employer during the 6-month internship period.",
    visaSupport:
      "Complete visa documentation guidance and support throughout the application process.",
    hotels: [
      "Luxury resort properties",
      "5-star city hotels",
      "Boutique hospitality brands",
      "International hotel chains",
    ],
    foodAccommodation:
      "Food and accommodation provided by the employer as part of the internship package.",
    applicationProcess: [
      "Register with IN10",
      "Complete skills training",
      "Employer interview",
      "Documentation & visa processing",
      "Travel and begin internship",
    ],
    faqs: [
      {
        q: "What type of hotels will I work in?",
        a: "Placements are in 4 and 5-star hotels and resorts across New Zealand.",
      },
      {
        q: "Is the internship paid?",
        a: "Yes, you receive a paid stipend from your employer during the internship.",
      },
    ],
  },
  {
    slug: "france",
    name: "France",
    flag: "🇫🇷",
    image: destinationImages.france,
    duration: "6 Months Internship",
    benefits: [
      "4 & 5 Star Hotels",
      "Paid Internship",
      "Food & Accommodation",
    ],
    overview:
      "Train in the heart of European luxury hospitality. France offers unparalleled exposure to fine dining, premium hotel service, and international career opportunities in one of the world's top tourism destinations.",
    eligibility: [
      "Hotel Management or Hospitality students",
      "Minimum 18 years of age",
      "Basic French language skills preferred",
      "Valid passport",
      "Completed at least 1 year of study",
    ],
    stipend:
      "Monthly stipend as per French internship regulations, provided by the employer.",
    visaSupport:
      "Full visa assistance including document preparation and embassy guidance.",
    hotels: [
      "Palace hotels",
      "Luxury Parisian properties",
      "Premium resort destinations",
      "Michelin-star affiliated hotels",
    ],
    foodAccommodation:
      "Employer-provided accommodation and meals during the internship period.",
    applicationProcess: [
      "Register with IN10",
      "Language and skills training",
      "Employer interview",
      "Visa documentation",
      "Travel and placement",
    ],
    faqs: [
      {
        q: "Do I need to speak French?",
        a: "Basic French is helpful. IN10 provides language training support before placement.",
      },
      {
        q: "Where in France are placements?",
        a: "Placements are available in major cities and premium resort destinations.",
      },
    ],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    flag: "🇲🇾",
    image: destinationImages.malaysia,
    duration: "6 Months Internship",
    benefits: [
      "4 & 5 Star Hotels",
      "Paid Internship",
      "Food & Accommodation",
    ],
    overview:
      "Malaysia combines vibrant culture with a booming hospitality industry. Gain hands-on experience in internationally recognized hotels while enjoying affordable living and diverse cultural exposure.",
    eligibility: [
      "Hotel Management, Hospitality or Healthcare students",
      "Minimum 18 years of age",
      "Good English communication",
      "Valid passport",
      "Completed at least 1 year of study",
    ],
    stipend:
      "Competitive monthly stipend provided by the employer throughout the internship.",
    visaSupport:
      "Complete visa processing support including work permit documentation.",
    hotels: [
      "Kuala Lumpur luxury hotels",
      "Beach resort properties",
      "International chain hotels",
      "Premium serviced apartments",
    ],
    foodAccommodation:
      "Food and shared accommodation provided by the employer.",
    applicationProcess: [
      "Register with IN10",
      "Skills assessment and training",
      "Employer interview",
      "Visa and work permit",
      "Travel and onboarding",
    ],
    faqs: [
      {
        q: "Is Malaysia a good first international destination?",
        a: "Yes, Malaysia is popular for first-time international interns due to English-friendly environments and strong hospitality training.",
      },
      {
        q: "What departments can I work in?",
        a: "Front office, F&B, housekeeping, and kitchen departments based on your profile.",
      },
    ],
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    flag: "🇲🇺",
    image: destinationImages.mauritius,
    duration: "6 Months Internship",
    benefits: [
      "4 & 5 Star Hotels",
      "Paid Internship",
      "Food & Accommodation",
    ],
    overview:
      "Work in paradise at world-renowned beach resorts. Mauritius offers a unique blend of luxury hospitality training, tropical lifestyle, and international career development in premium resort settings.",
    eligibility: [
      "Hotel Management or Hospitality students",
      "Minimum 18 years of age",
      "Good communication skills",
      "Valid passport",
      "Completed at least 1 year of study",
    ],
    stipend:
      "Paid stipend provided by the resort employer during the full internship period.",
    visaSupport:
      "Comprehensive visa and work authorization support from IN10 team.",
    hotels: [
      "Beachfront luxury resorts",
      "5-star all-inclusive properties",
      "Boutique island hotels",
      "International resort chains",
    ],
    foodAccommodation:
      "Resort-provided meals and staff accommodation included in the package.",
    applicationProcess: [
      "Register with IN10",
      "Pre-departure training",
      "Resort employer interview",
      "Visa processing",
      "Travel to Mauritius",
    ],
    faqs: [
      {
        q: "What makes Mauritius unique for internships?",
        a: "Mauritius offers premium resort hospitality training in a safe, English and French-speaking island nation.",
      },
      {
        q: "Are flights included?",
        a: "Flight arrangements are coordinated by IN10. Details are shared during counselling.",
      },
    ],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
