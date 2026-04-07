import { useScrollAnimation } from "./useScrollAnimation";

const skillGroups = [
  { title: "Languages", skills: ["C++", "Python", "Core Java", "JavaScript", "TypeScript"], color: "primary" as const },
  { title: "Frontend", skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"], color: "accent" as const },
  { title: "Backend", skills: ["Node.js", "Express.js", "REST APIs"], color: "primary" as const },
  { title: "Databases & Cloud", skills: ["MySQL", "MongoDB", "AWS"], color: "accent" as const },
  { title: "Tools & Workflow", skills: ["Git", "Docker", "VS Code", "Postman"], color: "primary" as const },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-3 mb-10">
          <span className="text-primary text-sm font-semibold">02.</span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Tech Stack</h2>
          <div className="h-px flex-1 bg-border max-w-[200px]" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              className={`bg-card rounded-xl p-5 border hover:-translate-y-1 hover:shadow-lg transition-all duration-400 group ${
                group.color === "accent"
                  ? "border-accent/10 hover:border-accent/25 hover:shadow-accent/8"
                  : "border-primary/10 hover:border-primary/25 hover:shadow-primary/8"
              }`}
              style={{
                animation: isVisible ? `stagger-in 0.5s ease-out ${gi * 0.08}s forwards` : "none",
                opacity: isVisible ? undefined : 0,
              }}
            >
              <h3 className={`text-sm font-semibold mb-4 ${
                group.color === "accent" ? "text-accent" : "text-primary"
              }`}>
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs rounded-md bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
