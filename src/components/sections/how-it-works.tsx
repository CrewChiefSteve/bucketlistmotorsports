import Image from "next/image";
import { Search, GraduationCap, Flag } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose Your Experience",
    description:
      "Browse our catalog of motorsports events across every discipline. From NASCAR to the Baja 1000, find the race that belongs on your bucket list.",
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "We Train You",
    description:
      "Every experience includes comprehensive training from professional drivers and crew chiefs. We prepare you for race day — no prior experience needed for many events.",
  },
  {
    number: "03",
    icon: Flag,
    title: "You Race",
    description:
      "Get behind the wheel or go over the wall. With full safety support and trackside guidance, you'll experience real motorsport like never before.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://s3.amazonaws.com/crewchiefsteve.com/pics/p935/po24.jpg"
          alt="Porsche 935 racing"
          fill
          className="object-cover opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <div className="w-20 h-1 racing-stripe mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative text-center space-y-4 p-8 rounded-lg border border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 group"
            >
              <span className="text-7xl font-black text-primary/10 group-hover:text-primary/20 transition-colors">
                {step.number}
              </span>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 -mt-6 relative z-10 group-hover:border-primary/60 group-hover:shadow-[0_0_20px_oklch(0.58_0.22_25_/_20%)] transition-all duration-300">
                <step.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
