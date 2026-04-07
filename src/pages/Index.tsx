import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificationsSection from "@/components/CertificationsSection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import GeometricShapes from "@/components/GeometricShapes";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <GeometricShapes />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificationsSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
