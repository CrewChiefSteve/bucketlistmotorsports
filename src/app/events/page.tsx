import type { Metadata } from "next";
import { Suspense } from "react";
import { EventFilter } from "@/components/events/event-filter";
import { EventCard } from "@/components/events/event-card";
import { EVENTS } from "@/data/events";

export const metadata: Metadata = {
  title: "All Racing Experiences",
  description:
    "Browse our complete catalog of motorsports experiences — from NASCAR and IndyCar to the Baja 1000, Le Mans, and land speed racing.",
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const filteredEvents = category
    ? EVENTS.filter((e) => e.isActive && e.category === category)
    : EVENTS.filter((e) => e.isActive);

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Racing <span className="text-primary">Experiences</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From desert endurance to oval thunder, road course precision to land
            speed records — find your experience.
          </p>
        </div>

        {/* Filter */}
        <div className="mb-10">
          <Suspense>
            <EventFilter />
          </Suspense>
        </div>

        {/* Event Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              No events found in this category. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
