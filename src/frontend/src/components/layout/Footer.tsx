// ─── Footer Component ─────────────────────────────────────────────────────────
// Company footer with links, contact info, social icons, and newsletter teaser.

import { Container } from "@/components/shared/Container";
import { Link } from "@tanstack/react-router";
import { ExternalLink, GraduationCap, Mail, MapPin, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/projects" },
  { label: "Internships", href: "/internships" },
  { label: "Workshops", href: "/workshops" },
  { label: "Placement Assistance", href: "/placement" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICES = [
  "B.Tech Mini Projects",
  "B.Tech Major Projects",
  "Online Programming Courses",
  "Internship Programs",
  "Placement Assistance",
  "Workshop Programs",
  "Corporate Training",
];

export function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-card border-t border-border">
      {/* Main footer grid */}
      <Container>
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-105 transition-smooth">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="gradient-text font-bold font-display text-lg block leading-none">
                  HITL
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  PVT LTD
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Empowering Students with Real-Time Skills — bridging the gap
              between academics and industry through quality education and
              hands-on projects.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <a
                href="tel:9553650061"
                className="flex items-center gap-2 hover:text-primary transition-smooth group"
              >
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span>+91 9553650061</span>
              </a>
              <a
                href="mailto:info@hitlpvtltd.com"
                className="flex items-center gap-2 hover:text-primary transition-smooth group"
              >
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span>info@hitlpvtltd.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>
                  BN Reddy, Hyderabad,
                  <br />
                  Ranga Reddy, Telangana
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold font-display text-foreground mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1 group"
                    data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                  >
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-smooth flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold font-display text-foreground mb-5 text-sm uppercase tracking-wider">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="text-sm text-muted-foreground flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Founded / Info */}
          <div>
            <h3 className="font-semibold font-display text-foreground mb-5 text-sm uppercase tracking-wider">
              About HITL
            </h3>
            <div className="space-y-4">
              <div className="bg-muted/40 rounded-xl p-4">
                <p className="text-xs text-muted-foreground mb-1">Founded by</p>
                <p className="font-semibold text-foreground">Abdul Khaiser</p>
              </div>
              <div className="bg-muted/40 rounded-xl p-4">
                <p className="text-xs text-muted-foreground mb-1">
                  Established
                </p>
                <p className="font-semibold text-foreground">2023</p>
              </div>
              <div className="bg-muted/40 rounded-xl p-4">
                <p className="text-xs text-muted-foreground mb-1">Focus</p>
                <p className="text-sm text-foreground leading-snug">
                  Engineering students & colleges across Telangana
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-border bg-muted/30">
        <Container>
          <div className="py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>© {year} HITL PVT LTD. All rights reserved.</p>
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-primary transition-smooth"
            >
              Built with love using caffeine.ai
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
