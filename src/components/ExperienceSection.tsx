import { useScrollAnimation } from "./useScrollAnimation";
import { Briefcase, GraduationCap } from "lucide-react";

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-3 mb-10">
          <span className="text-primary text-sm font-semibold">04.</span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Experience & Education</h2>
          <div className="h-px flex-1 bg-border max-w-[200px]" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Experience */}
          <div
            style={{ animation: isVisible ? "slide-in-left 0.6s ease-out 0.1s forwards" : "none", opacity: isVisible ? undefined : 0 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Work</h3>
            </div>

            <div className="relative border-l-2 border-primary/20 pl-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-primary bg-background shadow-sm" />
                <span className="text-xs text-primary font-semibold">Jul 2024</span>
                <h4 className="text-base font-semibold text-foreground mt-1">Frontend Developer Intern</h4>
                <p className="text-sm text-accent font-medium mb-3">Coincent</p>
                <ul className="space-y-2">
                  {[
                    "Collaborated with senior engineers to integrate frontend components with REST APIs",
                    "Built responsive, pixel-perfect web pages using React.js and vanilla JavaScript",
                  ].map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-primary mt-0.5 shrink-0">▹</span> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div
            style={{ animation: isVisible ? "slide-in-right 0.6s ease-out 0.2s forwards" : "none", opacity: isVisible ? undefined : 0 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-accent/10">
                <GraduationCap className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Education</h3>
            </div>

            <div className="relative border-l-2 border-accent/20 pl-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-accent bg-background shadow-sm" />
                <span className="text-xs text-accent font-semibold">2022 – 2026</span>
                <h4 className="text-base font-semibold text-foreground mt-1">B.Tech in Computer Science</h4>
                <p className="text-sm text-muted-foreground mb-3">Indore Institute of Science & Technology</p>
                <span className="inline-block px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
                  CGPA: 8.10 / 10
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
