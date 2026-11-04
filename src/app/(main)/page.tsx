import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import FeaturesBentoSection from "./components/FeaturesBentoSection";
import HowItWorksSection from "./components/HowItWorksSection";
import RolesSection from "./components/RolesSection";
import FaqSection from "./components/FaqSection";

export default function Page() {
  return (
    <div className="w-full flex flex-col overflow-x-hidden light-theme-page bg-white text-slate-900 scroll-smooth">
      <HeroSection />
      <FeaturesBentoSection />
      <HowItWorksSection />
      <RolesSection />
      <FaqSection />
      <Footer />
    </div>
  );
}
