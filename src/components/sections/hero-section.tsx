import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://s3.amazonaws.com/crewchiefsteve.com/pics/nas/n1.jpg"
          alt="NASCAR racing action"
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Dramatic multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
        <div className="absolute inset-0 bg-background/20" />
        {/* Red glow from bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] animate-hero-glow" />
      </div>

      {/* Racing stripe accents */}
      <div className="absolute top-0 left-0 w-1.5 h-full racing-stripe opacity-60 z-10" />
      <div className="absolute top-0 right-0 w-1.5 h-full racing-stripe opacity-60 z-10" />

      {/* Speed lines */}
      <div className="absolute inset-0 z-[5] speed-lines pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <p className="animate-slide-up text-sm md:text-base font-bold uppercase tracking-[0.4em] text-primary mb-6 drop-shadow-[0_0_20px_oklch(0.58_0.22_25_/_40%)]">
          BucketListMotorsports.com
        </p>
        <h1 className="animate-slide-up-delay-1 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tight leading-[0.85] mb-8">
          Your Bucket List.
          <br />
          <span className="text-primary drop-shadow-[0_0_40px_oklch(0.58_0.22_25_/_50%)]">
            Our Racetrack.
          </span>
        </h1>
        <p className="animate-slide-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Drive or crew at the world&apos;s greatest motorsports events. From the
          Baja 1000 to Le Mans, NASCAR to Land Speed — we make it happen.
          Training and trackside support included.
        </p>
        <div className="animate-slide-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            render={<Link href="/events" />}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider text-base px-10 py-6 shadow-[0_0_30px_oklch(0.58_0.22_25_/_30%)] hover:shadow-[0_0_50px_oklch(0.58_0.22_25_/_50%)] transition-all duration-300"
          >
            Browse Experiences
          </Button>
          <Button
            render={<Link href="/signup" />}
            variant="outline"
            size="lg"
            className="border-primary/50 text-foreground hover:bg-primary/10 font-bold uppercase tracking-wider text-base px-10 py-6 animate-pulse-border"
          >
            Sign Up Now
          </Button>
        </div>
      </div>

      {/* Bottom checkered strip */}
      <div className="absolute bottom-0 left-0 right-0 h-2 checkered-strip z-10" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="h-6 w-6 text-primary" />
      </div>
    </section>
  );
}
