import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import GeometricShapes from "@/components/GeometricShapes";

const Services = () => {
  return (
    <div className="min-h-screen relative">
      <GeometricShapes variant="sparse" />
      <Navbar />
      <div className="pt-10">
        <ServicesSection />
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Services;
