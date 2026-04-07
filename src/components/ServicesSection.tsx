import { useScrollAnimation } from "./useScrollAnimation";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="section-padding py-20">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-4">
            Productized Services
          </h2>
          <p className="text-sm font-mono text-muted-foreground max-w-xl mx-auto leading-relaxed">
            I solve specific problems in specific timeframes. Tightly scoped, outcome-driven, and repeatable solutions for your business.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="bg-card rounded-xl border border-border/50 p-6 group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              style={{
                animation: isVisible ? `stagger-in 0.5s ease-out ${i * 0.1}s forwards` : "none",
                opacity: isVisible ? undefined : 0,
              }}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-base font-bold font-mono text-foreground">
                  {service.title}
                </h3>
                <span className="text-xs font-mono font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full whitespace-nowrap">
                  {service.price}
                </span>
              </div>
              <p className="text-sm font-mono text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-mono text-primary hover:text-primary/80 transition-colors group/link"
              >
                View Details
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;