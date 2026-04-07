import { useParams, Link } from "react-router-dom";
import { Check, X, Plus, Clock, Users, ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import GeometricShapes from "@/components/GeometricShapes";
import { services } from "@/data/services";
import { useScrollAnimation } from "@/components/useScrollAnimation";
import { Button } from "@/components/ui/button";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: deliverablesRef, isVisible: deliverablesVisible } = useScrollAnimation();
  const { ref: boundariesRef, isVisible: boundariesVisible } = useScrollAnimation();
  const { ref: addOnsRef, isVisible: addOnsVisible } = useScrollAnimation();

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center font-mono">
            <h1 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h1>
            <Link to="/services" className="text-primary hover:text-primary/80 transition-colors">
              ← Back to Services
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const currentIndex = services.findIndex((s) => s.slug === slug);
  const nextService = services[(currentIndex + 1) % services.length];

  return (
    <div className="min-h-screen relative">
      <GeometricShapes variant="sparse" />
      <Navbar />
      <ScrollToTop />

      <div className="pt-20 pb-8">
        {/* Back link */}
        <div className="container mx-auto px-6 mb-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            <ArrowLeft size={14} />
            All Services
          </Link>
        </div>

        {/* Hero */}
        <div
          ref={heroRef}
          className={`container mx-auto px-6 mb-16 transition-all duration-700 ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-mono text-foreground leading-tight mb-4">
                  {service.title}
                </h1>
                <p className="text-base font-mono text-muted-foreground leading-relaxed max-w-2xl">
                  {service.description}
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="bg-primary/10 border border-primary/20 rounded-2xl px-6 py-4 text-center">
                  <p className="text-xs font-mono text-muted-foreground mb-1">Starting at</p>
                  <p className="text-2xl md:text-3xl font-bold font-mono text-primary">{service.price}</p>
                </div>
              </div>
            </div>

            {/* Quick info cards */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-card border border-border/50 rounded-xl px-4 py-2.5">
                <Clock size={15} className="text-primary" />
                <span className="text-sm font-mono text-foreground">{service.timeline}</span>
              </div>
              <div className="flex items-center gap-2 bg-card border border-border/50 rounded-xl px-4 py-2.5">
                <Users size={15} className="text-primary" />
                <span className="text-sm font-mono text-foreground">{service.bestFor[0]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-6">
            {/* Left: Deliverables */}
            <div
              ref={deliverablesRef}
              className={`md:col-span-3 transition-all duration-700 ${
                deliverablesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-card border border-border/50 rounded-2xl p-6">
                <h2 className="text-lg font-bold font-mono text-foreground mb-5">What You Get</h2>
                <div className="space-y-3.5">
                  {service.deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 group"
                      style={{
                        animation: deliverablesVisible
                          ? `stagger-in 0.4s ease-out ${i * 0.08}s forwards`
                          : "none",
                        opacity: deliverablesVisible ? undefined : 0,
                      }}
                    >
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span className="text-sm font-mono text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Info cards */}
            <div className="md:col-span-2 space-y-4">
              <div
                className={`bg-card border border-border/50 rounded-2xl p-5 transition-all duration-700 delay-100 ${
                  deliverablesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <h3 className="text-sm font-bold font-mono text-foreground mb-3 flex items-center gap-2">
                  <Clock size={14} className="text-primary" /> Timeline
                </h3>
                <p className="text-xl font-bold font-mono text-primary">{service.timeline}</p>
              </div>

              <div
                className={`bg-card border border-border/50 rounded-2xl p-5 transition-all duration-700 delay-200 ${
                  deliverablesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <h3 className="text-sm font-bold font-mono text-foreground mb-3 flex items-center gap-2">
                  <Users size={14} className="text-primary" /> Best For
                </h3>
                <ul className="space-y-2">
                  {service.bestFor.map((item, i) => (
                    <li key={i} className="text-sm font-mono text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Boundaries */}
          <div
            ref={boundariesRef}
            className={`max-w-4xl mx-auto mt-6 transition-all duration-700 ${
              boundariesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-destructive/5 border border-destructive/15 rounded-2xl p-6">
              <h2 className="text-lg font-bold font-mono text-foreground mb-5">Strict Boundaries</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.boundaries.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                      <X size={12} className="text-destructive" />
                    </div>
                    <span className="text-sm font-mono text-foreground/70">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Add-ons */}
          {service.addOns && (
            <div
              ref={addOnsRef}
              className={`max-w-4xl mx-auto mt-6 transition-all duration-700 ${
                addOnsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-card border border-border/50 rounded-2xl p-6">
                <h2 className="text-lg font-bold font-mono text-foreground mb-5">Optional Add-Ons</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.addOns.map((addon, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between gap-4 bg-background border border-border/50 rounded-xl px-4 py-3 hover:border-primary/30 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <Plus size={14} className="text-primary" />
                        <span className="text-sm font-mono text-foreground/80">{addon.label}</span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-primary whitespace-nowrap">
                        {addon.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CTA + Next service */}
          <div className="max-w-4xl mx-auto mt-10 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Button variant="hero" size="lg" className="font-mono" asChild>
              <a href="mailto:amitkumar94384@gmail.com?subject=Inquiry: {service.title}">
                Get Started →
              </a>
            </Button>

            <Link
              to={`/services/${nextService.slug}`}
              className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors duration-200 group"
            >
              Next: {nextService.title.split(" ").slice(0, 3).join(" ")}...
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
