// ─── Navbar Component ─────────────────────────────────────────────────────────
// Sticky top navigation with logo, nav links, mobile hamburger, and CTA button.

import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { GraduationCap, LayoutDashboard, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/projects" },
  { label: "Internships", href: "/internships" },
  { label: "Workshops", href: "/workshops" },
  { label: "Placement", href: "/placement" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, login } = useAuth();

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-card border-b border-border transition-smooth",
        scrolled && "shadow-subtle",
      )}
    >
      <Container>
        <nav
          className="flex items-center justify-between h-16"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl font-display focus-ring rounded-lg"
            aria-label="HITL PVT LTD - Home"
            data-ocid="nav.logo.link"
          >
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="gradient-text hidden sm:inline">HITL</span>
            <span className="text-foreground hidden sm:inline font-medium">
              PVT LTD
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-smooth focus-ring"
                  activeProps={{ className: "!text-primary !bg-primary/10" }}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button
                  variant="primary"
                  size="md"
                  className="gap-2"
                  data-ocid="nav.dashboard.button"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => login()}
                data-ocid="nav.login.button"
              >
                Log In / Sign Up
              </Button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth focus-ring"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            data-ocid="nav.hamburger.toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-card border-t border-border animate-slide-up">
          <Container>
            <ul className="py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="block px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-smooth"
                    activeProps={{ className: "!text-primary !bg-primary/10" }}
                    onClick={() => setIsOpen(false)}
                    data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3 border-t border-border">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="block">
                    <Button
                      variant="primary"
                      size="md"
                      className="w-full gap-2"
                      data-ocid="nav.mobile.dashboard.button"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => login()}
                    data-ocid="nav.mobile.login.button"
                  >
                    Log In / Sign Up
                  </Button>
                )}
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
