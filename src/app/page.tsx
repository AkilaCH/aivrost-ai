import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Logoslider from "@/components/Logoslider";
import ServicesTabs from "@/components/ServicesTabs";
import EngagementModels from "@/components/EngagementModels";
import ClientsGrid from "@/components/ClientsGrid";
import FullStackSection from "@/components/FullStackSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProcessSection from "@/components/ProcessSection";
import BenefitsSection from "@/components/BenefitsSection";
import BlogInsightsSection from "@/components/BlogInsightsSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Logoslider />
      <ServicesTabs />
      <EngagementModels />
      <ClientsGrid />
      <FullStackSection />
      <TestimonialsSection />
      <ProcessSection />
      <BenefitsSection />
      {/* <BlogInsightsSection /> */}
      <FaqSection />
      <Footer />
    </main>
  );
}
