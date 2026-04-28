import Hero from "@/components/homepage/Hero";
import TrustStrip from "@/components/homepage/TrustStrip";
import ServicesGrid from "@/components/homepage/ServicesGrid";
import ExperienceSplit from "@/components/homepage/ExperienceSplit";
import LocationsPreview from "@/components/homepage/LocationsPreview";
import Founder from "@/components/homepage/Founder";
import HoursBanner from "@/components/homepage/HoursBanner";
import CtaSection from "@/components/homepage/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Founder />
      
      <ExperienceSplit />
      <LocationsPreview />
      <ServicesGrid />
      <HoursBanner />
      <CtaSection />
    </>
  );
}