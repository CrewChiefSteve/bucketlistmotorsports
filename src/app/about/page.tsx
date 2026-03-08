import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, GraduationCap, Globe, Heart, Trophy, Flag, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "BucketListMotorsports connects racing enthusiasts with once-in-a-lifetime motorsports experiences worldwide.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Every experience is backed by professional safety teams, comprehensive training, and industry-leading protocols. We never compromise on safety.",
  },
  {
    icon: GraduationCap,
    title: "Expert Training",
    description:
      "Our instructors are professional drivers and crew chiefs with decades of real racing experience. We prepare you thoroughly for every event.",
  },
  {
    icon: Globe,
    title: "World-Class Events",
    description:
      "From the Baja Peninsula to Le Mans, from Bonneville to Daytona — we partner with the most iconic motorsports events on the planet.",
  },
  {
    icon: Heart,
    title: "Passion Driven",
    description:
      "We're racers, crew members, and motorsports fanatics ourselves. This isn't a business — it's a calling. We live and breathe this stuff.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            About <span className="text-primary">BucketList</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We believe that everyone deserves to experience the thrill of real
            motorsport. Not from the grandstands — from the driver&apos;s seat
            and the pit wall.
          </p>
        </div>

        {/* Meet Steve */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-12">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://s3.amazonaws.com/crewchiefsteve.com/pics/jen1.jpg"
                alt="Crew Chief Steve"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-bold uppercase tracking-tight">
                Meet <span className="text-primary">Crew Chief Steve</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                With nearly 1,000 races under his belt, Steve brings decades of
                hands-on experience in making race cars fast and keeping them
                running at peak performance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From the high banks of NASCAR to the precision of sports car
                racing, from the raw speed of IndyCar to the innovation of land
                speed records — Steve has been there, done that, and has the
                stories to prove it. His journey has taken him across three
                countries and through 32 different sanctioning bodies.
              </p>
            </div>
          </div>

          {/* Career Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="text-center p-6 rounded-lg border border-border bg-card">
              <Trophy className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-3xl font-black text-primary">1,000</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Races</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border bg-card">
              <Flag className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-3xl font-black text-primary">13+</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Racing Series</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border bg-card">
              <Gauge className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-3xl font-black text-primary">32</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Sanctioning Bodies</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border bg-card">
              <Globe className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-3xl font-black text-primary">3</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Countries</p>
            </div>
          </div>

          {/* Story */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight">
              Our Story
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              BucketListMotorsports was born from a simple idea: the greatest
              racing experiences in the world shouldn&apos;t be reserved for
              professionals. Whether you&apos;ve dreamed of tackling the Baja
              1000, running laps at Le Mans, or going over the wall during a
              NASCAR pit stop — Steve and his team make it happen.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With nearly 1,000 races across NASCAR, IndyCar, IMSA, SCCA,
              Trans-Am, land speed, and everything in between, Steve has built
              relationships with racing organizations around the world. He
              handles everything — training, equipment, logistics, and safety —
              so you can focus on the experience of a lifetime.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We&apos;re not a spectator experience. We&apos;re not a ride-along
              company. We put you in the seat, hand you the wheel, and say go. Or
              we put a tire gun in your hands, point you at the wall, and count
              you down. This is real racing, led by a real crew chief.
            </p>
          </div>
        </div>

        {/* Racing Gallery */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-center mb-8">
            From the <span className="text-primary">Track</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/nas/n1.jpg", alt: "NASCAR" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/indy1.jpg", alt: "IndyCar" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/landspeed1.jpg", alt: "Land Speed" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/piccio1.jpg", alt: "Sports Car" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/vintage/v103.jpg", alt: "Vintage" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/p935/po24.jpg", alt: "Porsche 935" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ta1.jpg", alt: "Trans-Am" },
              { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ss1.jpg", alt: "Short Track" },
            ].map((img) => (
              <div key={img.alt} className="relative aspect-video rounded-md overflow-hidden">
                <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-center mb-10">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex items-start gap-4 p-6 rounded-lg border border-border bg-card"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-12 px-6 rounded-lg border border-primary/30 bg-primary/5">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Browse our experiences or sign up today. Your bucket list is
            waiting.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              render={<Link href="/events" />}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider"
            >
              Browse Experiences
            </Button>
            <Button
              render={<Link href="/signup" />}
              variant="outline"
              size="lg"
              className="border-primary/50 text-foreground hover:bg-primary/10 font-bold uppercase tracking-wider"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
