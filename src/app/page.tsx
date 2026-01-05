import { CTASection } from "@/components/landing/CTASection";
import { DraftSafetyShowcase } from "@/components/landing/draftSafety";
import { FeaturesGrid } from "@/components/landing/featureGrid";
import { Footer } from "@/components/landing/Footer";
import { HeroSection } from "@/components/landing/heroSection";
import { Navbar } from "@/components/landing/navbar";
import { ProblemSolutionSection } from "@/components/landing/problemSolution";
import Image from "next/image";

export default function Home() {
  return (
      <div className="min-h-screen bg-white">
        {/* <Navbar /> */}
        <HeroSection />
        <DraftSafetyShowcase />
        <ProblemSolutionSection />
        <FeaturesGrid />
        <CTASection />
        {/* <Footer /> */}
      </div>
  );
}
