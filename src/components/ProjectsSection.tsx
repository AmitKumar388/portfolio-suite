import { useScrollAnimation } from "./useScrollAnimation";
import { ExternalLink } from "lucide-react";

interface Project {
  title: string;
  description: string;
  role: string;
  bullets: string[];
  tech: string[];
  live?: string;
  repo?: string;
}

const projects: Project[] = [
  {
    title: "SmartApply.AI",
    description: "AI-powered interview prep platform that generates practice questions and tracks progress.",
    role: "Full-Stack Developer",
    bullets: [
      "Developed AI-driven question generation using Gemini API",
      "Built RESTful backend with Node.js & Express.js for session management",
      "Crafted responsive, accessible UI with React.js and Tailwind CSS",
    ],
    tech: ["React.js", "TypeScript", "Gemini", "Node.js", "Tailwind CSS"],
    live: "https://smart-apply-ai-ten.vercel.app/",
    repo: "https://github.com/AmitKumar388/SmartApply.ai.git",
  },
  {
    title: "Education Hub",
    description: "Centralized resource platform for students to share notes, PYQs, and study materials.",
    role: "Full-Stack Developer",
    bullets: [
      "Implemented search, category filters, and file upload functionality",
      "Designed intuitive UI for seamless resource discovery",
      "Built REST APIs with Express.js connected to MongoDB",
    ],
    tech: ["TypeScript", "React.js", "MongoDB", "Express.js"],
    live: "https://learnscape-vault.vercel.app/",
    repo: "https://github.com/AmitKumar388/learnscape-vault.git",
  },
  {
    title: "MoodRx",
    description: "Mental health web app with mood tracking, journaling, and personalized insights dashboard.",
    role: "Frontend Developer",
    bullets: [
      "Built interactive mood-tracking dashboard with data visualizations",
      "Implemented JWT-based authentication with secure MongoDB storage",
      "Collaborated in a 4-member team following Agile methodology",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "JWT"],
    live: "https://mood-rx-zij5.vercel.app/",
    repo: "https://github.com/adi01dev/MoodRx.git",
  },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Projects</h2>
        <p className="text-sm text-muted-foreground mb-8">
          A few things I've built and shipped:
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="bg-card rounded-lg border border-border/60 p-5 group hover:border-primary/30 transition-all duration-300"
              style={{
                animation: isVisible ? `stagger-in 0.4s ease-out ${i * 0.12}s forwards` : "none",
                opacity: isVisible ? undefined : 0,
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex items-center gap-3 shrink-0">
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors">
                      <ExternalLink size={12} /> Repo
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors">
                      <ExternalLink size={12} /> Demo
                    </a>
                  )}
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{project.description}</p>
              <p className="text-xs text-primary font-medium mb-3">Role: {project.role}</p>

              <ul className="space-y-1.5 mb-4">
                {project.bullets.map((b, bi) => (
                  <li key={bi} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="text-primary mt-0.5 shrink-0">▹</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-[11px] rounded bg-primary/10 text-primary font-medium">
                    {t}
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

export default ProjectsSection;
