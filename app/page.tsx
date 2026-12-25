import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import ServicesSection from "@/components/ServicesSection";
import SelectedWorkSection from "@/components/SelectedWorkSection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import WhySection from "@/components/WhySection";
import PricingSection from "@/components/PricingSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import LandingPageBonus from "@/components/LandingPageBonus";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "AssembleBrand",
  url: "https://assemblebrand.com",
  description:
    "Social media management, content creation, content strategy, and custom landing page development for businesses.",
  areaServed: { "@type": "Country", name: "United States" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Social Media Management & Digital Growth Services",
    itemListElement: [
      "Social Media Management",
      "Content Creation",
      "Content Strategy",
      "Post Scheduling",
      "Performance Reporting",
      "Landing Page Development",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <SelectedWorkSection />
        <ProcessSection />
        <WhySection />
        <PricingSection />
        <AboutSection />
        <GuaranteeSection />
        <LandingPageBonus />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
