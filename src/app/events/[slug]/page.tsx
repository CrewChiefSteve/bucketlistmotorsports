import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, Calendar, Car, Users, ChevronRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getEventBySlug, getAllActiveSlugs } from "@/data/events";

function getIcon(name: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const icons = LucideIcons as any;
  return icons[name] || LucideIcons.Star;
}

export async function generateStaticParams() {
  return getAllActiveSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.name,
    description: event.shortDescription,
    openGraph: {
      title: event.name,
      description: event.shortDescription,
    },
  };
}

const levelColors: Record<string, string> = {
  beginner: "bg-green-600/20 text-green-400 border-green-600/30",
  intermediate: "bg-yellow-600/20 text-yellow-400 border-yellow-600/30",
  advanced: "bg-orange-600/20 text-orange-400 border-orange-600/30",
  expert: "bg-red-600/20 text-red-400 border-red-600/30",
};

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const driverOpps = event.opportunities.filter(
    (o) => o.type === "driver" || o.type === "both"
  );
  const crewOpps = event.opportunities.filter(
    (o) => o.type === "crew" || o.type === "both"
  );

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="relative container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary" className="text-xs font-medium uppercase">
                {event.category.replace("-", " ")}
              </Badge>
              <Badge className={`text-xs font-medium border ${levelColors[event.experienceLevel]}`}>
                {event.experienceLevel}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-3">
              {event.name}
            </h1>
            <p className="text-xl md:text-2xl text-primary font-bold mb-6">
              {event.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {event.location.city}
                {event.location.state ? `, ${event.location.state}` : ""},{" "}
                {event.location.country}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {event.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {event.seasonalAvailability}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 pb-20">
        <div className="max-w-4xl space-y-16">
          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-4">
              About This Experience
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {event.description}
            </p>
          </section>

          {/* Highlights */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">
              Highlights
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {event.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-muted-foreground"
                >
                  <ChevronRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  {highlight}
                </li>
              ))}
            </ul>
          </section>

          {/* What's Included */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">
              What&apos;s Included
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {event.inclusions.map((inclusion) => {
                const Icon = getIcon(inclusion.icon);
                return (
                  <div
                    key={inclusion.title}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border bg-card"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{inclusion.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {inclusion.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <Separator />

          {/* Opportunities */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">
              Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {driverOpps.map((opp) => (
                <Card key={opp.title} className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Car className="h-5 w-5 text-primary" />
                      <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                        Driver
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{opp.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {opp.description}
                    </p>
                    {opp.requirements.length > 0 && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                          Requirements
                        </p>
                        <ul className="space-y-1">
                          {opp.requirements.map((req) => (
                            <li
                              key={req}
                              className="text-sm text-muted-foreground flex items-start gap-1.5"
                            >
                              <span className="text-primary">•</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              {crewOpps.map((opp) => (
                <Card key={opp.title} className="border-racing-orange/30 bg-racing-orange/5">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-5 w-5 text-racing-orange" />
                      <Badge className="bg-racing-orange/20 text-racing-orange border-racing-orange/30 text-xs">
                        Crew
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{opp.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {opp.description}
                    </p>
                    {opp.requirements.length > 0 && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                          Requirements
                        </p>
                        <ul className="space-y-1">
                          {opp.requirements.map((req) => (
                            <li
                              key={req}
                              className="text-sm text-muted-foreground flex items-start gap-1.5"
                            >
                              <span className="text-racing-orange">•</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-10 px-6 rounded-lg border border-primary/30 bg-primary/5">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3">
              Ready for the {event.name}?
            </h2>
            <p className="text-muted-foreground mb-6">
              Sign up today and we&apos;ll start planning your experience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                render={<Link href={`/signup?event=${event.slug}&type=driver`} />}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider"
              >
                Sign Up as Driver
              </Button>
              <Button
                render={<Link href={`/signup?event=${event.slug}&type=crew`} />}
                variant="outline"
                size="lg"
                className="border-racing-orange/50 text-foreground hover:bg-racing-orange/10 font-bold uppercase tracking-wider"
              >
                Sign Up as Crew
              </Button>
            </div>
          </section>
        </div>
      </div>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: event.name,
            description: event.shortDescription,
            location: {
              "@type": "Place",
              name: event.location.venue,
              address: {
                "@type": "PostalAddress",
                addressLocality: event.location.city,
                addressCountry: event.location.country,
              },
            },
            organizer: {
              "@type": "Organization",
              name: "BucketListMotorsports",
              url: "https://bucketlistmotorsports.com",
            },
          }),
        }}
      />
    </div>
  );
}
