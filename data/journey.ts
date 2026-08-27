import { journeyImages } from "@/data/images";

export type JourneyStep = {
  step: number;
  title: string;
  description: string;
  image: string;
};

export const journeySteps: JourneyStep[] = [
  {
    step: 1,
    title: "Registration",
    description: "Sign up and create your IN10 profile",
    image: journeyImages[1],
  },
  {
    step: 2,
    title: "Counselling",
    description: "Personalized guidance from our experts",
    image: journeyImages[2],
  },
  {
    step: 3,
    title: "Destination Selection",
    description: "Choose your dream international destination",
    image: journeyImages[3],
  },
  {
    step: 4,
    title: "Training",
    description: "Skills, language and interview preparation",
    image: journeyImages[4],
  },
  {
    step: 5,
    title: "Employer Interview",
    description: "Interview with international employers",
    image: journeyImages[5],
  },
  {
    step: 6,
    title: "Selection",
    description: "Receive your internship offer",
    image: journeyImages[6],
  },
  {
    step: 7,
    title: "Documentation",
    description: "Complete all required paperwork",
    image: journeyImages[7],
  },
  {
    step: 8,
    title: "Visa Processing",
    description: "Visa application and approval support",
    image: journeyImages[8],
  },
  {
    step: 9,
    title: "Travel",
    description: "Pre-departure briefing and travel arrangements",
    image: journeyImages[9],
  },
  {
    step: 10,
    title: "International Internship",
    description: "Begin your global work experience",
    image: journeyImages[10],
  },
  {
    step: 11,
    title: "Career Growth",
    description: "Build your international career path",
    image: journeyImages[11],
  },
];
