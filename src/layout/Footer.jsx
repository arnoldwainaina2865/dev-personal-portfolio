import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/arnoldwainaina2865", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/arnoldwainaina/", label: "LinkedIn" },
];

const footerColumns = [
  {
    title: "Explore",
    links: [
      { href: "#about", label: "About" },
      { href: "#projects", label: "Projects" },
      { href: "#experience", label: "Experience" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "#testimonials", label: "Testimonials" },
      { href: "#contact", label: "Contact" },
      { href: "mailto:arnoldwainaina766@gmail.com", label: "Email" },
    ],
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="text-xl font-bold tracking-tight">
              AW<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground mt-4 max-w-xs">
              Software engineer and IT support specialist building reliable,
              security-minded systems.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold mb-4">{column.title}</h3>
              <nav className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Arnold Wainaina. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            Nairobi, Kenya
          </p>
        </div>
      </div>
    </footer>
  );
};
