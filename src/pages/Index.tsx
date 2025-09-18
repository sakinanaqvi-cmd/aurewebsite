import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorks } from "@/components/sections/how-it-works";
import { WhyAure } from "@/components/sections/why-aure";
import { VisualMockups } from "@/components/sections/visual-mockups";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <HowItWorks />
      <WhyAure />
      <VisualMockups />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
