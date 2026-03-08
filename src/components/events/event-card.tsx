import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Users, Car } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MotorsportEvent } from "@/types/events";

const levelColors: Record<string, string> = {
  beginner: "bg-green-600/20 text-green-400 border-green-600/30",
  intermediate: "bg-yellow-600/20 text-yellow-400 border-yellow-600/30",
  advanced: "bg-orange-600/20 text-orange-400 border-orange-600/30",
  expert: "bg-red-600/20 text-red-400 border-red-600/30",
};

export function EventCard({ event }: { event: MotorsportEvent }) {
  const hasDriver = event.opportunities.some((o) => o.type === "driver" || o.type === "both");
  const hasCrew = event.opportunities.some((o) => o.type === "crew" || o.type === "both");

  return (
    <Link href={`/events/${event.slug}`} className="group block">
      <Card className="overflow-hidden border-border bg-card hover:border-primary/50 hover:shadow-[0_0_30px_oklch(0.58_0.22_25_/_10%)] transition-all duration-300 h-full">
        {/* Image Area */}
        <div className="relative aspect-video bg-muted overflow-hidden">
          <Image
            src={event.image}
            alt={event.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs font-medium">
              {event.category.replace("-", " ")}
            </Badge>
          </div>
          <div className="absolute top-3 right-3">
            <Badge className={`text-xs font-medium border ${levelColors[event.experienceLevel]}`}>
              {event.experienceLevel}
            </Badge>
          </div>
        </div>

        <CardContent className="p-5 space-y-3">
          {/* Title */}
          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
            {event.name}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>
              {event.location.city}
              {event.location.state ? `, ${event.location.state}` : ""},{" "}
              {event.location.country}
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.shortDescription}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {event.duration}
            </span>
            <span>{event.seasonalAvailability}</span>
          </div>

          {/* Participant Types */}
          <div className="flex items-center gap-2 pt-1">
            {hasDriver && (
              <span className="flex items-center gap-1 text-xs font-medium text-primary">
                <Car className="h-3.5 w-3.5" />
                Driver
              </span>
            )}
            {hasCrew && (
              <span className="flex items-center gap-1 text-xs font-medium text-racing-orange">
                <Users className="h-3.5 w-3.5" />
                Crew
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
