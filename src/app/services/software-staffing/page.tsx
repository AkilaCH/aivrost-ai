import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SoftwareStaffingHero from "@/components/software-staff/SoftwareStaffingHero";
import NearshoreStaffingInfo from "@/components/software-staff/NearshoreStaffingInfo";
import StaffingRolesSection from "@/components/software-staff/StaffingRolesSection";
import StaffingServiceModelsSection from "@/components/software-staff/StaffingServiceModelsSection";
import StaffingBenefitsSection from "@/components/software-staff/StaffingBenefitsSection";
import StaffingOnboardingSection from "@/components/software-staff/StaffingOnboardingSection";
import StaffingProcessSection from "@/components/software-staff/StaffingProcessSection";
import FullstackExpertiseSection from "@/components/software-staff/FullstackExpertiseSection";
import TrustedPartnerSection from "@/components/software-staff/TrustedPartnerSection";
import RelatedServicesSection from "@/components/software-staff/RelatedServicesSection";
import StaffingFaqSection from "@/components/software-staff/StaffingFaqSection";

export default function SoftwareStaffingPage() {
  return (
    <>
      <Navbar />
      <SoftwareStaffingHero />
      <NearshoreStaffingInfo />
      <StaffingRolesSection />
      <StaffingServiceModelsSection />
      <StaffingBenefitsSection />
      <StaffingOnboardingSection />
      <StaffingProcessSection />
      <FullstackExpertiseSection />
      <TrustedPartnerSection />
      <RelatedServicesSection />
      <StaffingFaqSection />
      <Footer />
    </>
  );
}
