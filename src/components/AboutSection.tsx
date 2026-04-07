import { useScrollAnimation } from "./useScrollAnimation";
import { Code2, Zap, GraduationCap, Trophy } from "lucide-react";

const stats = [
  { icon: Code2, value: "250+", label: "Problems Solved", color: "primary" },
  { icon: Trophy, value: "7th", label: "Hackathon Rank", color: "accent" },
  { icon: GraduationCap, value: "8.10", label: "CGPA", color: "primary" },
  { icon: Zap, value: "MERN", label: "Primary Stack", color: "accent" },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-3 mb-8">
          <span className="text-primary text-sm font-semibold">01.</span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">About</h2>
          <div className="h-px flex-1 bg-border max-w-[200px]" style={{ animation: isVisible ? "draw-line 0.8s ease-out 0.3s forwards" : "none", width: isVisible ? undefined : 0 }} />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Hey, I'm <span className="text-foreground font-semibold">Amit Kumar</span> — a 
              final-year Computer Science student at IIST, Indore. I like building things 
              that live on the web, from interactive frontends to reliable backend services.
            </p>
            <p>
              I work primarily with <span className="text-primary font-semibold">JavaScript</span>,{" "}
              <span className="text-primary font-semibold">TypeScript</span>, and{" "}
              <span className="text-primary font-semibold">C++</span>. My go-to stack is{" "}
              <span className="text-foreground font-semibold">React, Node.js, Express, and MongoDB</span> — 
              but I'm always picking up new tools when the project calls for it.
            </p>
            <p>
              Outside of coding, I sharpen my problem-solving on{" "}
              <span className="text-accent font-semibold">LeetCode</span> and stay curious about 
              system design, cloud infrastructure, and developer tooling.
            </p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`bg-card rounded-xl p-4 text-center border hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default group ${
                  stat.color === "accent"
                    ? "border-accent/15 hover:border-accent/30 hover:shadow-accent/10"
                    : "border-primary/15 hover:border-primary/30 hover:shadow-primary/10"
                }`}
                style={{
                  animation: isVisible ? `stagger-in 0.4s ease-out ${0.2 + i * 0.1}s forwards` : "none",
                  opacity: isVisible ? undefined : 0,
                }}
              >
                <stat.icon className={`h-5 w-5 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300 ${
                  stat.color === "accent" ? "text-accent" : "text-primary"
                }`} />
                <div className="text-xl font-bold text-foreground">{stat.value}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
