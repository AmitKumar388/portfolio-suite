import { useState } from "react";
import { useScrollAnimation } from "./useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mail, ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast({ title: "Message sent!", description: "Thanks! I'll respond soon." });
      setFormData({ name: "", email: "", message: "" });
      setSending(false);
    }, 1000);
  };

  return (
    <section id="contact" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-3 mb-10">
          <span className="text-primary text-sm font-semibold">08.</span>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">Get In Touch</h2>
          <div className="h-px flex-1 bg-border max-w-[200px]" />
        </div>

        <div className="grid md:grid-cols-5 gap-12 max-w-4xl">
          <div className="md:col-span-2">
            <p className="text-muted-foreground font-heading text-[15px] leading-relaxed mb-8">
              Got a project idea or just want to connect? I'd love to hear from you.
            </p>

            <a
              href="mailto:amitkumarhzb75@gmail.com"
              className="flex items-center gap-3 text-sm font-heading text-muted-foreground hover:text-primary transition-colors group"
            >
              <Mail size={16} className="text-primary" />
              amitkumarhzb75@gmail.com
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <div className="mt-8 flex flex-wrap gap-2">
              {["GitHub", "LinkedIn", "LeetCode"].map((label) => (
                <a key={label} href="#" target="_blank" rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200 font-heading">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input placeholder="Name" value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required className="bg-card border-border focus:border-primary/50 text-sm font-heading" />
              <Input type="email" placeholder="Email" value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required className="bg-card border-border focus:border-primary/50 text-sm font-heading" />
            </div>
            <Textarea placeholder="Your message..." rows={5} value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required className="bg-card border-border focus:border-primary/50 resize-none text-sm font-heading" />
            <Button variant="hero" type="submit" disabled={sending} className="w-full sm:w-auto">
              {sending ? "Sending..." : "Send Message"}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
