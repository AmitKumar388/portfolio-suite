import { useScrollAnimation } from "./useScrollAnimation";
import { useState } from "react";
import { Search } from "lucide-react";

const blogPosts = [
  {
    title: "Why I Chose the MERN Stack for Full Stack Development",
    excerpt: "A deep dive into my journey with MongoDB, Express.js, React.js, and Node.js — and why this stack works perfectly for modern web apps.",
    date: "Mar 2026",
    readTime: "5 min read",
    tags: ["MERN", "Web Dev"],
    featured: true,
  },
  {
    title: "Building SmartApply.AI: Lessons from My First AI Project",
    excerpt: "How I integrated Google's Gemini API to generate real-time interview questions, and what I learned about prompt engineering along the way.",
    date: "Feb 2026",
    readTime: "7 min read",
    tags: ["AI", "React", "Project"],
    featured: true,
  },
  {
    title: "My DSA Journey: From Zero to 250+ Problems",
    excerpt: "Tips, strategies, and the mindset shift that helped me solve over 250 problems on LeetCode — and how it improved my coding interviews.",
    date: "Jan 2026",
    readTime: "6 min read",
    tags: ["DSA", "LeetCode", "C++"],
    featured: false,
  },
  {
    title: "Docker for Beginners: What I Wish I Knew Earlier",
    excerpt: "A practical beginner's guide to containerization — from writing your first Dockerfile to deploying multi-container apps.",
    date: "Dec 2025",
    readTime: "8 min read",
    tags: ["Docker", "DevOps"],
    featured: false,
  },
];

const BlogsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [filter, setFilter] = useState<"all" | "featured">("all");
  const [search, setSearch] = useState("");

  const filtered = blogPosts.filter((p) => {
    const matchesFilter = filter === "all" || p.featured;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="blogs" className="section-padding py-20">
      <div
        ref={ref}
        className={`container mx-auto max-w-3xl transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-3">
            Blog
          </h2>
          <p className="text-sm font-mono text-muted-foreground">
            Thoughts, tutorials, and insights about web development and technology.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card border border-border/50 rounded-lg py-3 pl-10 pr-4 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 transition-colors"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-10">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 text-sm font-mono rounded-md transition-colors ${
              filter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            All Posts
          </button>
          <button
            onClick={() => setFilter("featured")}
            className={`px-4 py-1.5 text-sm font-mono rounded-md transition-colors ${
              filter === "featured"
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            Featured
          </button>
        </div>

        {/* Posts */}
        {filtered.length === 0 ? (
          <p className="text-center text-sm font-mono text-muted-foreground py-16">
            No blogs found. Try a different search.
          </p>
        ) : (
          <div className="space-y-4">
            {filtered.map((post, i) => (
              <article
                key={post.title}
                className="bg-card rounded-xl border border-border/50 p-6 group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer"
                style={{
                  animation: isVisible ? `stagger-in 0.5s ease-out ${i * 0.1}s forwards` : "none",
                  opacity: isVisible ? undefined : 0,
                }}
              >
                <div className="flex items-center gap-3 mb-2 text-xs font-mono text-muted-foreground">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                  {post.featured && (
                    <span className="text-primary bg-primary/10 px-2 py-0.5 rounded text-[10px] font-semibold">Featured</span>
                  )}
                </div>
                <h3 className="text-base font-bold font-mono text-foreground mb-1.5 group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-sm font-mono text-muted-foreground leading-relaxed mb-3">
                  {post.excerpt}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] font-mono rounded bg-secondary text-muted-foreground font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogsSection;