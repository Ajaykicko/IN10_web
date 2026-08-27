import {
  UserPlus,
  GraduationCap,
  MessageSquare,
  FileCheck,
  Building2,
  Plane,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Register",
    description: "Sign up with IN10",
    icon: UserPlus,
  },
  {
    step: 2,
    title: "Training",
    description: "Skills & language training",
    icon: GraduationCap,
  },
  {
    step: 3,
    title: "Interview",
    description: "Interview with employer",
    icon: MessageSquare,
  },
  {
    step: 4,
    title: "Visa",
    description: "Complete visa guidance",
    icon: FileCheck,
  },
  {
    step: 5,
    title: "Placement",
    description: "We make it easy",
    icon: Building2,
  },
  {
    step: 6,
    title: "Experience",
    description: "Gain global experience",
    icon: Plane,
  },
  {
    step: 7,
    title: "Career Growth",
    description: "Build your future",
    icon: TrendingUp,
  },
];
