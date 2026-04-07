const Footer = () => {
  return (
    <footer className="py-16 px-6 mt-8">
      <div className="container mx-auto flex flex-col items-center text-center gap-4">
        <h3 className="text-lg md:text-xl font-bold font-mono text-foreground">
          Want to work together or just say hi?
        </h3>
        <p className="text-sm text-muted-foreground font-mono">
          I'm always happy to connect —{" "}
          <a
            href="mailto:amitkumarhzb75@gmail.com"
            className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors font-mono"
          >
            amitkumarhzb75@gmail.com
          </a>
        </p>
        <div className="flex items-center gap-6 mt-2">
          {[
            { label: "GitHub", href: "https://github.com" },
            { label: "LinkedIn", href: "https://linkedin.com" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono text-primary hover:text-primary/80 transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground font-mono mt-4">
          © {new Date().getFullYear()} Amit Kumar
        </p>
      </div>
    </footer>
  );
};

export default Footer;
