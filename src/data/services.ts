export interface ServiceDetail {
  slug: string;
  title: string;
  description: string;
  price: string;
  timeline: string;
  accentColor: string;
  deliverables: string[];
  bestFor: string[];
  boundaries: string[];
  addOns?: { label: string; price: string }[];
}

export const services: ServiceDetail[] = [
  {
    slug: "ui-ux",
    title: "Design UI/UX for Your Website or App",
    description: "Get a clean, modern, and user-friendly design for your product — built in Figma with a proper design system.",
    price: "₹5,000",
    timeline: "3–5 Days",
    accentColor: "purple",
    deliverables: [
      "Wireframes (optional)",
      "Complete Figma UI design",
      "Fully responsive layout",
      "Design system (colors + typography)",
    ],
    bestFor: ["Startups building MVPs", "Product redesigns", "Landing pages"],
    boundaries: [
      "No frontend code included",
      "No animation implementation",
      "Max 2 design revisions",
    ],
    addOns: [
      { label: "Extra revision round", price: "+₹1,000" },
      { label: "Prototype with interactions", price: "+₹2,000" },
    ],
  },
  {
    slug: "frontend",
    title: "Develop Frontend in 1 Week",
    description: "Pixel-perfect, responsive frontend built with React or Next.js — clean code, fast performance, ready for integration.",
    price: "₹10,000",
    timeline: "1 Week",
    accentColor: "blue",
    deliverables: [
      "Responsive UI implementation",
      "React / Next.js components",
      "API integration",
      "Clean, maintainable code",
    ],
    bestFor: ["Landing pages", "Dashboards", "Admin panels"],
    boundaries: [
      "No backend development",
      "No database setup",
      "Frontend & UI only",
    ],
    addOns: [
      { label: "Animation & micro-interactions", price: "+₹3,000" },
      { label: "SEO optimization", price: "+₹2,000" },
    ],
  },
  {
    slug: "deployment",
    title: "Deploy Your Website in 1 Day",
    description: "Go live in 24 hours — deployment on Vercel, AWS, or VPS with domain setup, SSL, and environment configuration.",
    price: "₹5,000",
    timeline: "24 Hours",
    accentColor: "green",
    deliverables: [
      "Deployment (Vercel / AWS / VPS)",
      "Domain + SSL configuration",
      "Environment variable setup",
      "Basic monitoring & logs",
    ],
    bestFor: ["Quick go-live needs", "Staging environments", "MVP launches"],
    boundaries: [
      "No major code changes",
      "No redesign included",
      "Single service deployment only",
    ],
    addOns: [
      { label: "CI/CD pipeline setup", price: "+₹3,000" },
      { label: "Kubernetes deployment", price: "+₹8,000" },
    ],
  },
  {
    slug: "fullstack",
    title: "Fullstack Website in 2 Weeks",
    description: "Complete web application — frontend, backend, database, authentication, and API development. Everything you need to launch.",
    price: "₹20,000",
    timeline: "2 Weeks",
    accentColor: "orange",
    deliverables: [
      "Frontend + Backend development",
      "Database design & setup",
      "Authentication system",
      "RESTful API development",
    ],
    bestFor: ["SaaS products", "Startup MVPs", "Web applications"],
    boundaries: [
      "No enterprise-level features",
      "Limited to 2 revision rounds",
      "Basic scalability only",
    ],
    addOns: [
      { label: "Payment integration (Stripe)", price: "+₹5,000" },
      { label: "Admin dashboard", price: "+₹7,000" },
    ],
  },
];
