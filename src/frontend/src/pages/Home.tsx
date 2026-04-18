// ─── Home Page ────────────────────────────────────────────────────────────────
// Full landing page: Hero → Services → Animated Stats → Testimonials Slider
// → Placement Partners → Newsletter → Brochure CTA
// Uses IntersectionObserver for scroll-based animations and counter animation.

import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardDescription, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Input } from "@/components/ui/input";
import { useSubscribeNewsletter } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  GraduationCap,
  Star,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Static data ──────────────────────────────────────────────────────────────

const STAT_TARGETS = [
  { target: 500, suffix: "+", label: "Students Trained", icon: Users },
  { target: 200, suffix: "+", label: "Projects Completed", icon: Code2 },
  { target: 150, suffix: "+", label: "Internships Offered", icon: Briefcase },
  { target: 100, suffix: "+", label: "Placements Achieved", icon: Award },
];

const SERVICES = [
  {
    icon: BookOpen,
    title: "Courses",
    description:
      "Industry-aligned online courses in Full Stack, Cloud, Data Science, DevOps, and more — designed for engineering students.",
    href: "/courses",
  },
  {
    icon: Code2,
    title: "B.Tech Projects",
    description:
      "Mini and major project support across all domains — from ideation to final submission with mentorship.",
    href: "/projects",
  },
  {
    icon: Briefcase,
    title: "Internships",
    description:
      "Paid and unpaid internship programs with leading companies in Hyderabad and remote opportunities.",
    href: "/internships",
  },
  {
    icon: Wrench,
    title: "Workshops",
    description:
      "Corporate and college workshop programs on cutting-edge technologies delivered by industry experts.",
    href: "/workshops",
  },
  {
    icon: Award,
    title: "Placement Assistance",
    description:
      "Resume building, mock interviews, aptitude training, and direct company referrals to top IT firms.",
    href: "/placement",
  },
];

const POPULAR_COURSES = [
  {
    title: "Full Stack Java Development",
    level: "Intermediate" as const,
    duration: "4 months",
    rating: 4.8,
    enrolled: 120,
    price: 8999,
  },
  {
    title: "Azure Cloud Architect",
    level: "Advanced" as const,
    duration: "3 months",
    rating: 4.7,
    enrolled: 85,
    price: 11999,
  },
  {
    title: "Data Analytics Bootcamp",
    level: "Beginner" as const,
    duration: "2 months",
    rating: 4.9,
    enrolled: 200,
    price: 5999,
  },
  {
    title: "DevOps Engineering",
    level: "Intermediate" as const,
    duration: "3 months",
    rating: 4.6,
    enrolled: 95,
    price: 9499,
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Software Engineer, TCS",
    course: "Full Stack Java Development",
    quote:
      "HITL's training completely transformed my career. The hands-on projects gave me the confidence to crack my first job interview at TCS.",
    rating: 5,
  },
  {
    name: "Ravi Kumar",
    role: "Cloud Architect, Infosys",
    course: "Azure Cloud Architect",
    quote:
      "The Azure certification course at HITL is incredibly well-structured. I landed a role with 40% higher salary within two months of completing it.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    role: "Data Analyst, Deloitte",
    course: "Data Analytics Bootcamp",
    quote:
      "From placement guidance to real project experience — HITL supported me at every step. I secured my dream job at Deloitte right after college.",
    rating: 5,
  },
];

const COMPANIES = ["TCS", "Infosys", "Wipro", "HCL", "Cognizant"];

// ─── Hooks ────────────────────────────────────────────────────────────────────

/** Fires callback when element enters viewport. Tracks only once. */
function useInView(ref: React.RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

/** Animates a number from 0 to target when triggered. */
function useCounter(target: number, trigger: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

// ─── AnimatedStat ─────────────────────────────────────────────────────────────

function AnimatedStat({
  target,
  suffix,
  label,
  icon: Icon,
  trigger,
}: {
  target: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
  trigger: boolean;
}) {
  const count = useCounter(target, trigger);
  return (
    <div className="flex flex-col items-center text-center text-primary-foreground">
      <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <p className="text-4xl font-bold font-display mb-1">
        {count}
        {suffix}
      </p>
      <p className="text-sm opacity-80">{label}</p>
    </div>
  );
}

// ─── TestimonialsSlider ────────────────────────────────────────────────────────

function TestimonialsSlider() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  const prev = useCallback(
    () => setActive((a) => (a - 1 + total) % total),
    [total],
  );
  const next = useCallback(() => setActive((a) => (a + 1) % total), [total]);

  // Auto-rotate every 4 seconds
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const t = TESTIMONIALS[active];

  return (
    <div className="relative" data-ocid="home.testimonials_slider.section">
      {/* Slide */}
      <div
        key={active}
        className="bg-card border border-border rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-center shadow-md animate-fade-slide-in"
      >
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star
              // biome-ignore lint/suspicious/noArrayIndexKey: static stars
              key={i}
              className="w-5 h-5 text-yellow-400 fill-yellow-400"
            />
          ))}
        </div>
        {/* Quote */}
        <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
          "{t.quote}"
        </blockquote>
        {/* Author */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
            {t.name.charAt(0)}
          </div>
          <p className="font-semibold text-foreground">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.role}</p>
          <Badge variant="primary" className="text-xs">
            {t.course}
          </Badge>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous testimonial"
        data-ocid="home.testimonial.prev"
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 bg-card border border-border rounded-full shadow-md flex items-center justify-center hover-lift"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next testimonial"
        data-ocid="home.testimonial.next"
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 bg-card border border-border rounded-full shadow-md flex items-center justify-center hover-lift"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {TESTIMONIALS.map((_, i) => (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: static dots
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            data-ocid={`home.testimonial.dot.${i + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-smooth ${
              i === active
                ? "bg-primary w-6"
                : "bg-border hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── NewsletterSection ─────────────────────────────────────────────────────────

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const subscribe = useSubscribeNewsletter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    subscribe.mutate(email, {
      onSuccess: () => {
        toast.success(
          "🎉 Subscribed! You'll receive updates from HITL PVT LTD.",
        );
        setEmail("");
      },
      onError: () => {
        toast.error("Failed to subscribe. Please try again later.");
      },
    });
  };

  return (
    <section
      className="py-20 relative overflow-hidden"
      data-ocid="home.newsletter.section"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.42 0.24 265) 0%, oklch(0.55 0.2 280) 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/4 translate-y-1/4 pointer-events-none" />

      <Container narrow>
        <div className="relative text-center text-white">
          <Badge
            className="mb-4 bg-white/20 text-white border-white/30"
            variant="default"
          >
            📬 Newsletter
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-3">
            Stay Updated
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-lg mx-auto">
            Get the latest course launches, internship opportunities, and career
            tips delivered to your inbox — no spam, ever.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={subscribe.isPending}
              className="flex-1 bg-white/15 border-white/30 text-white placeholder:text-white/60 focus:bg-white/20 focus:border-white/60"
              data-ocid="home.newsletter.input"
              aria-label="Email address"
            />
            <Button
              type="submit"
              disabled={subscribe.isPending}
              className="bg-white text-primary font-semibold hover:bg-white/90 px-6 py-2 rounded-lg transition-smooth"
              data-ocid="home.newsletter.submit_button"
            >
              {subscribe.isPending ? "Subscribing…" : "Subscribe"}
            </Button>
          </form>
          {subscribe.isSuccess && (
            <p
              className="mt-4 text-sm text-white/80"
              data-ocid="home.newsletter.success_state"
            >
              ✅ You're subscribed!
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}

// ─── FadeIn wrapper ───────────────────────────────────────────────────────────
// CSS-only approach: adds class when element enters viewport via IntersectionObserver.

function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const translateMap = {
    up: "translateY(24px)",
    left: "translateX(-24px)",
    right: "translateX(24px)",
    none: "none",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : translateMap[direction],
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function Home() {
  // Stats section ref for counter animation
  const statsRef = useRef<HTMLElement>(null);
  const statsInView = useInView(statsRef as React.RefObject<Element | null>);

  return (
    <div className="flex flex-col">
      {/* ─── HERO ─────────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-card border-b border-border"
        data-ocid="home.hero.section"
      >
        {/* Subtle gradient wash */}
        <div className="absolute inset-0 gradient-bg-subtle pointer-events-none" />
        {/* Decorative blob top-right */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

        <Container>
          <div className="relative py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
            {/* ─ Left: copy ─ */}
            <div className="max-w-xl">
              <FadeIn direction="left">
                <Badge variant="primary" className="mb-5">
                  🎓 Trusted by 500+ Engineering Students
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground leading-[1.1] mb-6">
                  Empowering Students with{" "}
                  <span className="gradient-text">
                    Real-Time Skills &amp; Projects
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  B.Tech projects, certification courses, internships,
                  workshops, and placement assistance — HITL PVT LTD is your
                  career launchpad in Hyderabad.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/courses" data-ocid="home.enroll_now.link">
                    <Button
                      variant="hero"
                      size="xl"
                      data-ocid="home.enroll_now.primary_button"
                    >
                      Enroll Now
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/courses" data-ocid="home.explore_courses.link">
                    <Button
                      variant="outline"
                      size="lg"
                      data-ocid="home.explore_courses.secondary_button"
                    >
                      Explore Courses
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-chart-5 flex-shrink-0" />
                  <span>No prior experience needed for beginner courses</span>
                </div>
              </FadeIn>
            </div>

            {/* ─ Right: hero image ─ */}
            <FadeIn direction="right" className="hidden lg:flex justify-center">
              <div className="relative w-full max-w-lg">
                {/* Hero image */}
                <img
                  src="/assets/generated/hero-education.dim_800x600.png"
                  alt="HITL PVT LTD – Engineering student learning IT skills"
                  className="w-full rounded-3xl shadow-elevated"
                  loading="eager"
                />
                {/* Floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-4 py-3 shadow-elevated flex items-center gap-3">
                  <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Achievements
                    </p>
                    <p className="font-bold text-sm text-foreground">
                      100+ Placements
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ─── SERVICES GRID ────────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="home.services.section"
      >
        <Container>
          <FadeIn>
            <SectionTitle
              eyebrow="What We Offer"
              title="Our"
              titleHighlight="Services"
              description="Five core services built around the needs of B.Tech students — from skill-building to career placement."
            />
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ icon: Icon, title, description, href }, i) => (
              <FadeIn key={title} delay={i * 0.08}>
                <Link to={href} data-ocid={`home.service.item.${i + 1}`}>
                  <Card hoverable className="h-full group">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="mb-2">{title}</CardTitle>
                    <CardDescription className="mb-4">
                      {description}
                    </CardDescription>
                    <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-smooth">
                      Learn More <ChevronRight className="w-4 h-4" />
                    </span>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── ANIMATED STATS ───────────────────────────────────────────────────── */}
      <section
        ref={statsRef}
        className="py-20"
        data-ocid="home.stats.section"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.16 265) 0%, oklch(0.32 0.18 265) 100%)",
        }}
      >
        <Container>
          <FadeIn className="text-center mb-12">
            <p className="text-primary-foreground/70 text-sm font-medium uppercase tracking-widest mb-2">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
              Numbers That Speak for Themselves
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STAT_TARGETS.map(({ target, suffix, label, icon: Icon }, i) => (
              <FadeIn key={label} delay={i * 0.1}>
                <AnimatedStat
                  target={target}
                  suffix={suffix}
                  label={label}
                  icon={Icon}
                  trigger={statsInView}
                />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── POPULAR COURSES ──────────────────────────────────────────────────── */}
      <section className="py-20 section-alt" data-ocid="home.courses.section">
        <Container>
          <div className="flex items-end justify-between mb-12">
            <FadeIn>
              <SectionTitle
                eyebrow="Trending Now"
                title="Popular"
                titleHighlight="Courses"
                align="left"
                className="mb-0"
              />
            </FadeIn>
            <Link to="/courses">
              <Button
                variant="outline"
                size="md"
                data-ocid="home.all_courses.button"
              >
                Learn More Courses →
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {POPULAR_COURSES.map((course, i) => (
              <FadeIn key={course.title} delay={i * 0.08}>
                <Card
                  hoverable
                  padding="sm"
                  data-ocid={`home.course.item.${i + 1}`}
                >
                  <div className="w-full h-32 gradient-hero rounded-lg mb-4 flex items-center justify-center">
                    <BookOpen className="w-10 h-10 text-white/80" />
                  </div>
                  <Badge
                    variant={
                      course.level === "Beginner"
                        ? "success"
                        : course.level === "Intermediate"
                          ? "primary"
                          : "warning"
                    }
                    className="mb-2"
                  >
                    {course.level}
                  </Badge>
                  <CardTitle className="text-base mb-1 line-clamp-2">
                    {course.title}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2 mb-3">
                    <span>{course.duration}</span>
                    <span>·</span>
                    <span>{course.enrolled} enrolled</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          // biome-ignore lint/suspicious/noArrayIndexKey: static stars
                          key={j}
                          className={`w-3 h-3 ${j < Math.floor(course.rating) ? "text-yellow-400 fill-yellow-400" : "text-border"}`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">
                        {course.rating}
                      </span>
                    </div>
                    <span className="font-bold text-primary text-sm">
                      ₹{course.price.toLocaleString()}
                    </span>
                  </div>
                  <Link to="/courses">
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      data-ocid={`home.enroll.button.${i + 1}`}
                    >
                      Learn More
                    </Button>
                  </Link>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── TESTIMONIALS SLIDER ──────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="home.testimonials.section"
      >
        <Container>
          <FadeIn>
            <SectionTitle
              eyebrow="Success Stories"
              title="What Our"
              titleHighlight="Students Say"
              description="Real stories from students who transformed their careers with HITL's programs."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <TestimonialsSlider />
          </FadeIn>
        </Container>
      </section>

      {/* ─── PLACEMENT PARTNERS ───────────────────────────────────────────────── */}
      <section
        className="py-16 section-alt"
        data-ocid="home.placement_partners.section"
      >
        <Container>
          <FadeIn>
            <p className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              Our Placement Partners
            </p>
            <p className="text-center text-2xl font-bold font-display text-foreground mb-10">
              Trusted by Top IT Companies
            </p>
          </FadeIn>
          <div className="flex flex-wrap items-center justify-center gap-5 md:gap-8">
            {COMPANIES.map((company, i) => (
              <FadeIn key={company} delay={i * 0.07}>
                <div
                  className="px-8 py-4 bg-card rounded-xl border border-border text-foreground font-bold text-sm md:text-base hover-lift shadow-sm cursor-default"
                  data-ocid={`home.partner.item.${i + 1}`}
                >
                  {company}
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── NEWSLETTER ───────────────────────────────────────────────────────── */}
      <NewsletterSection />

      {/* ─── BROCHURE + FINAL CTA ─────────────────────────────────────────────── */}
      <section className="py-20 bg-background" data-ocid="home.cta.section">
        <Container narrow>
          <FadeIn>
            <div className="text-center gradient-hero rounded-3xl p-12 md:p-16 text-white">
              <GraduationCap className="w-14 h-14 mx-auto mb-4 text-white/80" />
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                Ready to Launch Your IT Career?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Join 500+ students who chose HITL PVT LTD for their career
                transformation. Enroll today and get started!
              </p>
              <div className="flex flex-wrap gap-4 justify-center mb-6">
                <Link to="/courses">
                  <Button
                    variant="hero-outline"
                    size="xl"
                    data-ocid="home.cta_courses.button"
                  >
                    Browse Courses
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="hero-outline"
                    size="xl"
                    data-ocid="home.cta_contact.button"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
              {/* Brochure Download */}
              <a
                href="https://hitlpvtltd.com/brochure.pdf"
                download="HITL_PVT_LTD_Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="home.brochure.download_button"
              >
                <Button variant="hero-outline" size="lg" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Brochure (PDF)
                </Button>
              </a>
            </div>
          </FadeIn>
        </Container>
      </section>
    </div>
  );
}
