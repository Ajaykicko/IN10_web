import { testimonialAvatars } from "@/data/images";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  course: string;
  destination: string;
  image: string;
  rating: number;
  isPlaceholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "I got international exposure and confidence to work in the hospitality industry.",
    name: "Sample Student",
    course: "Hotel Management",
    destination: "New Zealand",
    image: testimonialAvatars[0],
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "2",
    quote:
      "The training and visa support made my dream of working abroad a reality.",
    name: "Sample Student",
    course: "Hospitality",
    destination: "France",
    image: testimonialAvatars[1],
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "3",
    quote:
      "IN10 helped me secure a paid internship at a 5-star resort. Life-changing experience.",
    name: "Sample Student",
    course: "Hotel Management",
    destination: "Mauritius",
    image: testimonialAvatars[2],
    rating: 5,
    isPlaceholder: true,
  },
];
