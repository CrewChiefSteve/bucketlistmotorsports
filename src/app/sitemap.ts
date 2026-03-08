import { MetadataRoute } from "next";
import { EVENTS } from "@/data/events";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const eventPages = EVENTS.filter((e) => e.isActive).map((event) => ({
    url: `${SITE_URL}/events/${event.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, lastModified: new Date(), priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/events`, lastModified: new Date(), priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/about`, lastModified: new Date(), priority: 0.5, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/signup`, lastModified: new Date(), priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), priority: 0.5, changeFrequency: "monthly" as const },
    ...eventPages,
  ];
}
