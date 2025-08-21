import HeroSection from "../components/sections/HeroSection";
import BrandsSection from "../components/sections/BrandsSection";
import GrowthSection from "../components/sections/GrowthSection";
import StatsSection from "../components/sections/StatsSection";
import FAQSection from "../components/sections/FAQSection";

export default function Index() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <BrandsSection />
      <GrowthSection />
      <StatsSection />
      <FAQSection />
    </div>
  );
}
