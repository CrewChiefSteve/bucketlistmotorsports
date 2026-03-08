import { Flag, GraduationCap, Wrench } from "lucide-react";

const props = [
  {
    icon: Flag,
    title: "Real Racing, Not Simulations",
    description:
      "Get behind the wheel of real race cars at real events. No arcade games — this is the authentic motorsports experience.",
  },
  {
    icon: GraduationCap,
    title: "Training Included",
    description:
      "Every experience includes comprehensive training from professional drivers and crew chiefs. We prepare you for race day.",
  },
  {
    icon: Wrench,
    title: "One Stop Shop",
    description:
      "From oval tracks to desert races, road courses to land speed records — we cover every discipline of motorsport under one roof.",
  },
];

export function ValuePropsSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/80 via-card/40 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
            Why <span className="text-primary">BucketList</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We don&apos;t just watch racing — we put you in it.
          </p>
          <div className="w-20 h-1 racing-stripe mx-auto rounded-full mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {props.map((prop) => (
            <div
              key={prop.title}
              className="text-center space-y-4 p-8 rounded-lg border border-border/50 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:bg-card/80 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 border-2 border-primary/20 group-hover:border-primary/40 group-hover:shadow-[0_0_20px_oklch(0.58_0.22_25_/_15%)] transition-all duration-300">
                <prop.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight">
                {prop.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
