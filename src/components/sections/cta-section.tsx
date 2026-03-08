import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Background racing image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://s3.amazonaws.com/crewchiefsteve.com/pics/landspeed1.jpg"
          alt="Land speed racing on the salt flats"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/70" />
        <div className="absolute inset-0 bg-primary/10" />
      </div>

      {/* Top checkered strip */}
      <div className="absolute top-0 left-0 right-0 h-1.5 checkered-strip z-10" />

      {/* Red glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/15 rounded-full blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
          Ready to Check One Off
          <br />
          <span className="text-primary drop-shadow-[0_0_30px_oklch(0.58_0.22_25_/_40%)]">
            the List?
          </span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg">
          Life&apos;s too short to just watch racing on TV. Sign up today and
          we&apos;ll help you live it.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            render={<Link href="/signup" />}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider text-lg px-12 py-7 shadow-[0_0_40px_oklch(0.58_0.22_25_/_30%)] hover:shadow-[0_0_60px_oklch(0.58_0.22_25_/_50%)] transition-all duration-300"
          >
            Get Started
          </Button>
          <Button
            render={<Link href="/events" />}
            variant="outline"
            size="lg"
            className="border-primary/50 text-foreground hover:bg-primary/10 font-bold uppercase tracking-wider text-base px-10 py-6"
          >
            Browse Events
          </Button>
        </div>
      </div>

      {/* Bottom checkered strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 checkered-strip z-10" />
    </section>
  );
}
