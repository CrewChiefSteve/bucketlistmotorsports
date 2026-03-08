import Link from "next/link";
import Image from "next/image";
import { Trophy, Flag, Gauge, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Trophy, value: "1,000", label: "Races" },
  { icon: Flag, value: "13+", label: "Racing Series" },
  { icon: Gauge, value: "32", label: "Sanctioning Bodies" },
  { icon: Globe, value: "3", label: "Countries" },
];

export function CrewChiefSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://s3.amazonaws.com/crewchiefsteve.com/pics/ta1.jpg"
          alt="Trans-Am racing"
          fill
          className="object-cover opacity-10"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
          {/* Image with dramatic frame */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_oklch(0.58_0.22_25_/_15%)]">
              <Image
                src="https://s3.amazonaws.com/crewchiefsteve.com/pics/jen1.jpg"
                alt="Crew Chief Steve"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
            {/* Accent corner */}
            <div className="absolute -bottom-2 -right-2 w-20 h-20 border-b-2 border-r-2 border-primary/40 rounded-br-lg" />
            <div className="absolute -top-2 -left-2 w-20 h-20 border-t-2 border-l-2 border-primary/40 rounded-tl-lg" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-2">
                Your Guide to the Grid
              </p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                Meet <span className="text-primary drop-shadow-[0_0_20px_oklch(0.58_0.22_25_/_30%)]">Crew Chief Steve</span>
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              With nearly 1,000 races under his belt, Crew Chief Steve brings
              decades of hands-on experience across NASCAR, IndyCar, IMSA, SCCA,
              Trans-Am, land speed, and everything in between.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              He handles everything — training, equipment, logistics, and
              safety — so you can focus on the experience of a lifetime.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 p-3 rounded-md border border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/40 transition-colors group"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xl font-black text-primary leading-none">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              render={<Link href="/about" />}
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 font-bold uppercase tracking-wider"
            >
              Full Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
