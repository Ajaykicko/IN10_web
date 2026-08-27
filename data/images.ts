export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
};

/** Default fallback for failed image loads */
export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80";

export const heroSlides: HeroSlide[] = [
  {
    src: "https://images.unsplash.com/photo-1507699622101-4be3adac7d3c?w=1400&q=80",
    alt: "International hospitality internship in New Zealand",
    label: "New Zealand",
  },
  {
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1400&q=80",
    alt: "Hospitality career opportunity in France",
    label: "France",
  },
  {
    src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1400&q=80",
    alt: "International hospitality internship in Malaysia",
    label: "Malaysia",
  },
  {
    src: "https://images.unsplash.com/photo-1586500036706-1744b53a336b?w=1400&q=80",
    alt: "Hospitality internship in Mauritius",
    label: "Mauritius",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80",
    alt: "Luxury hotel hospitality environment",
    label: "Luxury Hotels",
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&q=80",
    alt: "Hotel management students preparing for international internship",
    label: "Students",
  },
  {
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe0fa?w=1400&q=80",
    alt: "International hospitality professional in hotel setting",
    label: "Professionals",
  },
];

export const destinationImages = {
  "new-zealand":
    "https://images.unsplash.com/photo-1507699622101-4be3adac7d3c?w=900&q=80",
  france:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80",
  malaysia:
    "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=900&q=80",
  mauritius:
    "https://images.unsplash.com/photo-1586500036706-1744b53a336b?w=900&q=80",
} as const;

export const sectionImages = {
  cta: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80",
  whyMain:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80",
  whySecondary1:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
  whySecondary2:
    "https://images.unsplash.com/photo-1551882547-ff40c63fe0fa?w=600&q=80",
  aboutHero:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80",
  aboutTeam:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80",
  aboutTraining:
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&q=80",
  collegeCampus:
    "https://images.unsplash.com/photo-1523240790315-4501ba5edc1?w=1200&q=80",
  collegeClassroom:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80",
  collegePlacement:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80",
  promoStudent:
    "https://images.unsplash.com/photo-1523240790315-4501ba5edc1?w=900&q=80",
} as const;

export const journeyImages: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80",
  2: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  3: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80",
  4: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
  5: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  6: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  7: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=80",
  8: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
  9: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80",
  10: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
  11: "https://images.unsplash.com/photo-1556767542-81f7a7558ef7?w=400&q=80",
};

export const testimonialAvatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
];

export const heroStudentAvatars = [
  ...testimonialAvatars,
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
  "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200&q=80",
] as const;
