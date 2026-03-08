import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/events/event-card";
import { getFeaturedEvents } from "@/data/events";

export function FeaturedEventsSection() {
  const featured = getFeaturedEvents().slice(0, 4);

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-2">
            World-Class Events
          </p>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Legendary <span className="text-primary">Experiences</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hand-picked motorsports events that belong on every racing fan&apos;s
            bucket list.
          </p>
          <div className="w-20 h-1 racing-stripe mx-auto rounded-full mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Button
            render={<Link href="/events" />}
            variant="outline"
            size="lg"
            className="border-primary/50 text-foreground hover:bg-primary/10 font-bold uppercase tracking-wider group"
          >
            View All Experiences
            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
