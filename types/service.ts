import { LucideIcon } from "lucide-react";
import {
  Hammer,
  HardHat,
  Wrench,
  Zap,
  Trees,
  Paintbrush,
  Ruler,
  Sparkles,
} from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  workerType: string;
}

export const SERVICES: Service[] = [
  {
    id: "mistri",
    title: "Mistri",
    description: "General handyman for repairs, fixes, and home maintenance tasks.",
    icon: Hammer,
    workerType: "Mistri",
  },
  {
    id: "labour",
    title: "Labour",
    description: "Skilled labour for loading, shifting, and construction support work.",
    icon: HardHat,
    workerType: "Labour",
  },
  {
    id: "plumber",
    title: "Plumber",
    description: "Expert plumbing for leaks, installations, and pipe repairs.",
    icon: Wrench,
    workerType: "Plumber",
  },
  {
    id: "electrician",
    title: "Electrician",
    description: "Certified electricians for wiring, fixtures, and electrical safety.",
    icon: Zap,
    workerType: "Electrician",
  },
  {
    id: "woodworker",
    title: "Woodworker",
    description: "Custom woodwork, furniture repair, and carpentry craftsmanship.",
    icon: Trees,
    workerType: "Woodworker",
  },
  {
    id: "painter",
    title: "Painter",
    description: "Interior and exterior painting with premium finishes.",
    icon: Paintbrush,
    workerType: "Painter",
  },
  {
    id: "carpenter",
    title: "Carpenter",
    description: "Furniture assembly, door fixes, and structural wood repairs.",
    icon: Ruler,
    workerType: "Carpenter",
  },
  {
    id: "cleaner",
    title: "Cleaner",
    description: "Deep cleaning, sanitization, and regular home maintenance.",
    icon: Sparkles,
    workerType: "Cleaner",
  },
];
