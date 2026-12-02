import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import Features from "@/components/Features";
import DemoSection from "@/components/DemoSection";
import TrialSection from "@/components/TrialSection";
import HowItWorks from "@/components/HowItWorks";
import Industries from "@/components/Industries";
import CaseStudy from "@/components/CaseStudy";
import MidCTA from "@/components/MidCTA";
import LeadFormSection from "@/components/LeadFormSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <Features />
        <DemoSection />
        <TrialSection />
        <HowItWorks />
        <Industries />
        <CaseStudy />
        <MidCTA />
        <LeadFormSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
