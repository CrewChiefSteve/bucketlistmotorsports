export type EventCategory =
  | "endurance"
  | "oval"
  | "road-course"
  | "off-road"
  | "land-speed"
  | "vintage"
  | "short-track";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced" | "expert";

export type ParticipantType = "driver" | "crew" | "both";

export interface EventInclusion {
  title: string;
  description: string;
  icon: string;
}

export interface EventOpportunity {
  type: ParticipantType;
  title: string;
  description: string;
  requirements: string[];
}

export interface EventLocation {
  venue: string;
  city: string;
  state?: string;
  country: string;
}

export interface MotorsportEvent {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  shortDescription: string;
  category: EventCategory;
  location: EventLocation;
  image: string;
  experienceLevel: ExperienceLevel;
  duration: string;
  seasonalAvailability: string;
  opportunities: EventOpportunity[];
  inclusions: EventInclusion[];
  highlights: string[];
  isFeatured: boolean;
  isActive: boolean;
}
