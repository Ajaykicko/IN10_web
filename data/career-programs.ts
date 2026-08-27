export type CareerProgram = {
  slug: string;
  title: string;
  description: string;
  image: string;
  icon: string;
};

export const careerPrograms: CareerProgram[] = [
  {
    slug: "language-training",
    title: "Language Training",
    description: "German, IELTS, PTE & more",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80",
    icon: "languages",
  },
  {
    slug: "interview-training",
    title: "Interview Training",
    description: "HR, Technical & Behavioural",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
    icon: "message-square",
  },
  {
    slug: "personality-development",
    title: "Personality Development",
    description: "Confidence & Soft Skills",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    icon: "sparkles",
  },
  {
    slug: "cv-building",
    title: "CV Building",
    description: "ATS Optimized Resume",
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80",
    icon: "file-text",
  },
];
