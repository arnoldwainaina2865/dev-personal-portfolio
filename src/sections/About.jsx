import { Code2, ShieldCheck, Users, Lightbulb } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, well-structured code across the stack.",
  },
  {
    icon: ShieldCheck,
    title: "Security-Minded",
    description:
      "Applying cybersecurity fundamentals to build safer, more resilient systems.",
  },
  {
    icon: Users,
    title: "Mentorship",
    description: "Passionate about guiding others through their tech journey.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description: "Always expanding skills across engineering and finance.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="section-alt py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-base font-semibold tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Solving problems,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one system at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm an IT graduate from Zetech University with additional
                Software Engineering training from Moringa School. My path
                started in hands-on IT support, and has grown into full-stack
                software engineering and a strong interest in cybersecurity.
              </p>
              <p>
                I've supported staff at the Ministry of ICT and worked in IT
                support at Computer Revolution Africa Group (CRA), which gave
                me a practical, ground-level understanding of how systems fail
                and how to keep them running. I now build with React,
                Node.js, and TypeScript, backed by certifications including
                Microsoft SC-900, Cyber Shujaa, IBM Full Stack, and Meta Full
                Stack.
              </p>
              <p>
                Outside of coding, I'm active in mentorship and web design,
                and I'm continuously building skills across financial
                literacy and cybersecurity.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I want to build systems that are secure, dependable, and
                genuinely useful — and help others grow into the field along
                the way."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <TiltCard
                key={idx}
                className="glass shine-card p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};