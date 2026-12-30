import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { DiscountFormSection } from "@/components/sections/DiscountFormSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";

export default function HomePage() {
  return (
    <main id="top" className="flex-1 overflow-x-clip">
      <HeroSection />
      <BenefitsSection />
      <PricingSection />
      <DiscountFormSection />
    </main>
  );
}
