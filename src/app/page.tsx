import { HeroSection } from "@/components/sections/hero-section";
import { ValuePropsSection } from "@/components/sections/value-props";
import { FeaturedEventsSection } from "@/components/sections/featured-events";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { CrewChiefSection } from "@/components/sections/crew-chief-section";
import { DriverVsCrewSection } from "@/components/sections/driver-vs-crew";
import { PhotoStrip } from "@/components/sections/photo-strip";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ValuePropsSection />
      <FeaturedEventsSection />
      <PhotoStrip />
      <HowItWorksSection />
      <CrewChiefSection />
      <DriverVsCrewSection />
      <CTASection />
    </>
  );
}
