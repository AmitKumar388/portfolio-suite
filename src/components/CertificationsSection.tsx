import { useScrollAnimation } from "./useScrollAnimation";
import { Award } from "lucide-react";

const certifications = [
  { title: "Python Essentials 1 & 2", issuer: "Cisco Networking Academy", color: "primary" },
  { title: "Networking Basics", issuer: "Cisco Networking Academy", color: "accent" },
  { title: "AWS Cloud Foundations", issuer: "Amazon Web Services", color: "primary" },
  { title: "Intro to Cybersecurity", issuer: "Cisco Networking Academy", color: "accent" },
  { title: "Node.js Essential Training", issuer: "LinkedIn Learning", color: "primary" },
];

const CertificationsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="certifications" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-3 mb-10">
          <span className="text-primary text-sm font-semibold">05.</span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Certifications</h2>
          <div className="h-px flex-1 bg-border max-w-[200px]" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className={`bg-card rounded-xl p-5 border group hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default ${
                cert.color === "accent"
                  ? "border-accent/10 hover:border-accent/25 hover:shadow-accent/8"
                  : "border-primary/10 hover:border-primary/25 hover:shadow-primary/8"
              }`}
              style={{
                animation: isVisible ? `stagger-in 0.4s ease-out ${i * 0.08}s forwards` : "none",
                opacity: isVisible ? undefined : 0,
              }}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg shrink-0 ${
                  cert.color === "accent" ? "bg-accent/10" : "bg-primary/10"
                }`}>
                  <Award className={`h-4 w-4 ${cert.color === "accent" ? "text-accent" : "text-primary"}`} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-foreground leading-tight mb-1 group-hover:text-primary transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
