import Navbar from "@/components/Navbar";
import BlogsSection from "@/components/BlogsSection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import GeometricShapes from "@/components/GeometricShapes";

const Blogs = () => {
  return (
    <div className="min-h-screen relative">
      <GeometricShapes variant="sparse" />
      <Navbar />
      <div className="pt-10">
        <BlogsSection />
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Blogs;
