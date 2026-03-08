import Link from "next/link";
import Image from "next/image";
import { Car, Users, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DriverVsCrewSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
            Choose Your <span className="text-primary">Path</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you want to be behind the wheel or behind the wall, we have
            a spot for you.
          </p>
          <div className="w-20 h-1 racing-stripe mx-auto rounded-full mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Driver Path */}
          <div className="relative rounded-lg border border-primary/30 overflow-hidden group hover:border-primary/60 transition-all duration-500">
            {/* Background image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://s3.amazonaws.com/crewchiefsteve.com/pics/indy1.jpg"
                alt="IndyCar racing"
                fill
                className="object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/95 to-card/80" />
            </div>

            <div className="relative z-10 p-8 md:p-10 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 border-2 border-primary/30 group-hover:shadow-[0_0_25px_oklch(0.58_0.22_25_/_25%)] transition-all duration-300">
                <Car className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tight">
                Driver
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  Get behind the wheel of real race cars
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  Professional driving instruction and coaching
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  Experience iconic tracks and courses worldwide
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  All safety equipment provided
                </li>
              </ul>
              <Button
                render={<Link href="/signup?type=driver" />}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider shadow-[0_0_20px_oklch(0.58_0.22_25_/_20%)] hover:shadow-[0_0_35px_oklch(0.58_0.22_25_/_40%)] transition-all duration-300"
              >
                Sign Up as Driver
              </Button>
            </div>
          </div>

          {/* Crew Path */}
          <div className="relative rounded-lg border border-racing-orange/30 overflow-hidden group hover:border-racing-orange/60 transition-all duration-500">
            {/* Background image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://s3.amazonaws.com/crewchiefsteve.com/pics/nas/n1.jpg"
                alt="NASCAR pit crew action"
                fill
                className="object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/95 to-card/80" />
            </div>

            <div className="relative z-10 p-8 md:p-10 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-racing-orange/10 border-2 border-racing-orange/30 group-hover:shadow-[0_0_25px_oklch(0.75_0.18_55_/_25%)] transition-all duration-300">
                <Users className="h-8 w-8 text-racing-orange" />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tight">
                Crew
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-racing-orange shrink-0 mt-0.5" />
                  Work alongside professional racing teams
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-racing-orange shrink-0 mt-0.5" />
                  Learn pit crew skills — tires, fuel, repairs
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-racing-orange shrink-0 mt-0.5" />
                  Race-day pit access and team integration
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-racing-orange shrink-0 mt-0.5" />
                  Experience the intensity of real race operations
                </li>
              </ul>
              <Button
                render={<Link href="/signup?type=crew" />}
                variant="outline"
                className="border-racing-orange/50 text-foreground hover:bg-racing-orange/10 font-bold uppercase tracking-wider"
              >
                Sign Up as Crew
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
