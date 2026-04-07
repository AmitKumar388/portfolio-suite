import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, FileText } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-[100px] pointer-events-none animate-float" />
      <div className="absolute bottom-20 left-10 w-60 h-60 rounded-full bg-accent/10 blur-[80px] pointer-events-none" style={{ animation: "float 5s ease-in-out infinite 1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-[60px] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }} />

      {/* 3D Geometric texture - right side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[500px] pointer-events-none hidden lg:block">
        <div className="absolute top-10 right-20 w-32 h-32" style={{ perspective: "600px" }}>
          <div className="w-full h-full" style={{ transformStyle: "preserve-3d", animation: "spin3d 12s linear infinite" }}>
            <div className="absolute inset-0 border-2 border-primary/20 rounded-lg" style={{ transform: "translateZ(60px)" }} />
            <div className="absolute inset-0 border-2 border-primary/10 rounded-lg" style={{ transform: "translateZ(-60px)" }} />
            <div className="absolute inset-0 border-2 border-accent/15 rounded-lg" style={{ transform: "rotateY(90deg) translateZ(60px)" }} />
            <div className="absolute inset-0 border-2 border-accent/10 rounded-lg" style={{ transform: "rotateY(90deg) translateZ(-60px)" }} />
          </div>
        </div>

        <div className="absolute top-40 right-10 w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 shadow-[inset_-4px_-4px_8px_rgba(0,0,0,0.1),inset_4px_4px_8px_rgba(255,255,255,0.3)]"
          style={{ animation: "float 4s ease-in-out infinite" }} />
        <div className="absolute top-64 right-40 w-10 h-10 rounded-full bg-gradient-to-br from-accent/25 to-accent/5 shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.1),inset_3px_3px_6px_rgba(255,255,255,0.3)]"
          style={{ animation: "float 5s ease-in-out infinite 0.5s" }} />
        <div className="absolute bottom-20 right-16 w-20 h-20 rounded-full bg-gradient-to-br from-primary/15 to-transparent shadow-[inset_-5px_-5px_10px_rgba(0,0,0,0.08),inset_5px_5px_10px_rgba(255,255,255,0.25)]"
          style={{ animation: "float 6s ease-in-out infinite 1s" }} />

        <div className="absolute bottom-40 right-24 w-24 h-24" style={{ perspective: "500px" }}>
          <div className="w-full h-full rounded-full border-2 border-primary/15" style={{ transform: "rotateX(60deg)", animation: "spin3d 15s linear infinite reverse" }} />
        </div>

        <div className="absolute top-20 right-52 w-8 h-8 border-2 border-accent/20 rotate-45"
          style={{ animation: "float 3.5s ease-in-out infinite 0.3s" }} />
        <div className="absolute bottom-32 right-52 w-6 h-6 border border-primary/15 rotate-45"
          style={{ animation: "float 4.5s ease-in-out infinite 0.8s" }} />

        <svg className="absolute top-0 right-0 w-full h-full opacity-10" viewBox="0 0 400 500">
          <circle cx="200" cy="250" r="180" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 8" style={{ animation: "spin3d 30s linear infinite" }} />
          <circle cx="200" cy="250" r="120" fill="none" stroke="hsl(var(--accent))" strokeWidth="1" strokeDasharray="3 10" style={{ animation: "spin3d 25s linear infinite reverse" }} />
        </svg>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-2xl">
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0s" }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border border-primary/20 text-primary bg-primary/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" />
              Open to opportunities
            </span>
          </div>

          <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <p className="text-sm text-muted-foreground mb-3">
              <span className="text-primary">~/amit</span>{" "}
              <span className="text-accent">$</span> cat intro.txt
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span className="text-foreground">Hey, I'm </span>
            <span className="text-gradient">Amit Kumar</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-light text-muted-foreground mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            Full Stack Developer{" "}
            <span className="text-accent">·</span>{" "}
            <span className="text-sm text-primary/70">MERN Stack</span>
          </h2>

          <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-xl opacity-0 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            I build clean, scalable web applications with modern tools. 
            Currently finishing my CS degree and looking for my next challenge.
          </p>

          <div className="flex flex-wrap gap-3 mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <Button variant="hero" size="lg" asChild>
              <a href="#projects">
                See my work <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <a href="mailto:amitkumarhzb75@gmail.com">Get in touch</a>
            </Button>
          </div>

          <div className="flex items-center gap-5 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            {[
              { icon: Github, href: "https://github.com/AmitKumar388", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/amitkumar-developer/", label: "LinkedIn" },
              { icon: Mail, href: "mailto:amitkumarhzb75@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300" aria-label={label}>
                <Icon size={20} />
              </a>
            ))}
            <div className="w-px h-5 bg-border" />
            <a href="/Amit_Kumar_Resume.pdf" download className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-all duration-300 group">
              <FileText size={16} className="group-hover:animate-bounce-subtle" />
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
