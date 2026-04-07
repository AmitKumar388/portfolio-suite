const shapes = [
  // Large hexagon outline - top area
  {
    type: "hexagon",
    className: "absolute top-[8%] right-[15%] w-40 h-40 opacity-[0.07]",
    style: { animation: "float 8s ease-in-out infinite" },
  },
  // Small square outline - left
  {
    type: "square",
    className: "absolute top-[22%] left-[8%] w-6 h-6 opacity-[0.1]",
    style: { animation: "float 5s ease-in-out infinite 1.2s" },
  },
  // Soft filled circle - right
  {
    type: "circle-filled",
    className: "absolute top-[35%] right-[5%] w-28 h-28",
    gradient: "from-primary/[0.08] to-primary/[0.02]",
    style: { animation: "float 7s ease-in-out infinite 0.5s" },
  },
  // Small filled circle - accent
  {
    type: "circle-filled",
    className: "absolute top-[50%] left-[20%] w-12 h-12",
    gradient: "from-accent/[0.12] to-accent/[0.04]",
    style: { animation: "float 6s ease-in-out infinite 2s" },
  },
  // Circle outline - center
  {
    type: "circle-outline",
    className: "absolute top-[55%] left-[35%] w-32 h-32 opacity-[0.06]",
    style: { animation: "float 9s ease-in-out infinite 1s" },
  },
  // Large filled circle - bottom right
  {
    type: "circle-filled",
    className: "absolute bottom-[12%] right-[10%] w-36 h-36",
    gradient: "from-primary/[0.06] to-primary/[0.01]",
    style: { animation: "float 10s ease-in-out infinite 1.5s" },
  },
  // Tiny square - bottom left
  {
    type: "square",
    className: "absolute bottom-[25%] left-[5%] w-4 h-4 opacity-[0.08]",
    style: { animation: "float 4s ease-in-out infinite 0.8s" },
  },
  // Diamond - mid right
  {
    type: "diamond",
    className: "absolute top-[70%] right-[30%] w-8 h-8 opacity-[0.07]",
    style: { animation: "float 5.5s ease-in-out infinite 2.5s" },
  },
];

interface GeometricShapesProps {
  variant?: "full" | "sparse";
}

const GeometricShapes = ({ variant = "full" }: GeometricShapesProps) => {
  const displayShapes = variant === "sparse" ? shapes.filter((_, i) => i % 2 === 0) : shapes;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {displayShapes.map((shape, i) => {
        if (shape.type === "hexagon") {
          return (
            <div key={i} className={shape.className} style={shape.style}>
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon
                  points="50,2 95,25 95,75 50,98 5,75 5,25"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1"
                />
                {/* Inner hexagon */}
                <polygon
                  points="50,15 82,32 82,68 50,85 18,68 18,32"
                  fill="none"
                  stroke="hsl(var(--accent))"
                  strokeWidth="0.8"
                />
                {/* Cross lines inside */}
                <line x1="50" y1="15" x2="50" y2="85" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.5" />
                <line x1="18" y1="32" x2="82" y2="68" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.5" />
                <line x1="18" y1="68" x2="82" y2="32" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.5" />
              </svg>
            </div>
          );
        }

        if (shape.type === "square") {
          return (
            <div key={i} className={shape.className} style={shape.style}>
              <div className="w-full h-full border border-accent/30 rounded-[2px]" />
            </div>
          );
        }

        if (shape.type === "circle-filled") {
          return (
            <div
              key={i}
              className={`${shape.className} rounded-full bg-gradient-to-br ${shape.gradient} shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.05),inset_4px_4px_10px_rgba(255,255,255,0.15)]`}
              style={shape.style}
            />
          );
        }

        if (shape.type === "circle-outline") {
          return (
            <div key={i} className={shape.className} style={shape.style}>
              <div className="w-full h-full rounded-full border border-primary/30" />
            </div>
          );
        }

        if (shape.type === "diamond") {
          return (
            <div key={i} className={shape.className} style={shape.style}>
              <div className="w-full h-full border border-primary/30 rotate-45 rounded-[2px]" />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};

export default GeometricShapes;
