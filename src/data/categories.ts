import { EventCategory } from "@/types/events";

export interface Category {
  id: EventCategory;
  name: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "endurance",
    name: "Endurance Racing",
    description: "24-hour races and grueling multi-day events",
    icon: "Clock",
  },
  {
    id: "oval",
    name: "Oval Racing",
    description: "NASCAR, IndyCar, and high-speed oval action",
    icon: "Circle",
  },
  {
    id: "off-road",
    name: "Off-Road",
    description: "Desert racing and off-road adventures",
    icon: "Mountain",
  },
  {
    id: "road-course",
    name: "Road Course",
    description: "Technical road racing on world-famous circuits",
    icon: "Route",
  },
  {
    id: "land-speed",
    name: "Land Speed",
    description: "Push the limits at 200mph+",
    icon: "Gauge",
  },
  {
    id: "vintage",
    name: "Vintage Racing",
    description: "Classic cars, legendary tracks",
    icon: "Trophy",
  },
  {
    id: "short-track",
    name: "Short Track",
    description: "Grassroots racing at its finest",
    icon: "Zap",
  },
];
