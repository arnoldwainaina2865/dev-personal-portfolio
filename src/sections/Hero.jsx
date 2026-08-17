import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { TiltCard } from "@/components/TiltCard";

const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Tailwind CSS",
  "Vite",
  "Git",
  "Linux",
  "REST APIs",
  "Cybersecurity Fundamentals",
];

const driftDots = Array.from({ length: 30 }, () => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 15 + Math.random() * 20,
  delay: Math.random() * 5,
}));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/85 to-background" />
        <div className="aurora-bg">
          <div
            className="aurora-blob"
            style={{
              width: "480px",
              height: "480px",
              top: "-140px",
              left: "-80px",
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 55%, transparent), transparent 70%)",
            }}
          />
          <div
            className="aurora-blob"
            style={{
              width: "420px",
              height: "420px",
              bottom: "-160px",
              right: "-60px",
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--color-aurora-violet) 45%, transparent), transparent 70%)",
              animationDelay: "-6s",
              animationDuration: "18s",
            }}
          />
          <div
            className="aurora-blob"
            style={{
              width: "340px",
              height: "340px",
              top: "38%",
              left: "58%",
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--color-aurora-teal) 35%, transparent), transparent 70%)",
              animationDelay: "-3s",
              animationDuration: "14s",
            }}
          />
        </div>
      </div>

      {/* Drifting dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {driftDots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "var(--color-primary)",
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20 pt-16 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Fullstack Developer
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in animation-delay-100">
              Building <span className="text-primary glow-text">reliable</span>
              <br />
              systems with{" "}
              <span className="font-serif italic font-normal text-white">
                purpose.
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
              Hi, I'm Arnold Wainaina — a Software engineer and IT Graduate
              based in Kenya, working across Frontend / Backend Applications,
              and cybersecurity fundamentals to build practical, dependable
              digital solutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton
                href="/Arnold-Wainaina-CV.pdf"
                download="Arnold-Wainaina-CV.pdf"
              >
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                {
                  icon: Github,
                  href: "https://github.com/arnoldwainaina2865",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/arnoldwainaina/",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Photo */}
          <div className="relative animate-fade-in animation-delay-300">
            <TiltCard
              maxTilt={4}
              className="relative max-w-md mx-auto"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-3xl animate-pulse" />
              <img
                src="/profile-photo.jpg"
                alt="Arnold Wainaina"
                className="relative w-full aspect-[4/5] object-cover rounded-full glow-border"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-4 right-0 glass rounded-xl px-4 py-3 animate-float space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-medium whitespace-nowrap">
                    Available for work
                  </span>
                </div>
                <div className="flex items-center gap-1.5 pt-1.5 border-t border-border/50">
                  <span className="text-base font-bold text-primary">6+</span>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                    Certifications
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800 z-20">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
