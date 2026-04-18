// ─── About Page ───────────────────────────────────────────────────────────────
// Comprehensive company overview: hero, intro, mission/vision, timeline,
// founder, core values — all with smooth scroll-triggered animations.

import { Card, CardDescription, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import {
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle,
  Eye,
  GraduationCap,
  Heart,
  Lightbulb,
  MapPin,
  Star,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Animation hook: fade-in on scroll ───────────────────────────────────────
function useFadeIn(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const TIMELINE = [
  {
    year: "2023",
    label: "Founded",
    description:
      "Company established by Abdul Khaiser with a vision to bridge the gap between academics and the IT industry.",
  },
  {
    year: "2023 Q3",
    label: "First Batch",
    description:
      "Launched the first programming batch with 50 students, offering Full Stack Java and Python courses.",
  },
  {
    year: "2024 Q1",
    label: "Expansion",
    description:
      "Added internship programs and B.Tech mini/major project guidance, partnering with engineering colleges.",
  },
  {
    year: "2024 Q3",
    label: "Milestones",
    description:
      "Reached 500+ students trained and 100+ successful placements in top IT companies across Hyderabad.",
  },
];

const CORE_VALUES = [
  {
    icon: Star,
    title: "Quality Education",
    description:
      "Every course is crafted by industry professionals to ensure relevance, depth, and practical applicability.",
  },
  {
    icon: Briefcase,
    title: "Industry Focus",
    description:
      "Curriculum aligned with real company requirements — we teach what employers actually need on day one.",
  },
  {
    icon: Lightbulb,
    title: "Practical Learning",
    description:
      "Hands-on projects, live coding sessions, and real-world case studies replace dry, textbook-only theory.",
  },
  {
    icon: Heart,
    title: "Career Support",
    description:
      "From resume building to mock interviews and placement drives, we support students every step of the way.",
  },
];

const STATS = [
  { value: "2023", label: "Founded", icon: Building2 },
  { value: "500+", label: "Students Trained", icon: Users },
  { value: "50+", label: "Courses Offered", icon: GraduationCap },
  { value: "100+", label: "Placements", icon: TrendingUp },
];

// ─── Animated wrapper ─────────────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}) {
  const { ref, visible } = useFadeIn();

  const transforms: Record<string, string> = {
    up: "translateY(28px)",
    left: "translateX(-28px)",
    right: "translateX(28px)",
    none: "none",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[direction],
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Timeline Item ────────────────────────────────────────────────────────────
function TimelineItem({
  item,
  index,
}: {
  item: (typeof TIMELINE)[0];
  index: number;
}) {
  const isEven = index % 2 === 0;
  return (
    /* Desktop: alternating left/right; Mobile: always left-aligned */
    <div
      data-ocid={`about.timeline.item.${index + 1}`}
      className="relative flex flex-col md:flex-row items-center md:justify-center gap-0"
    >
      {/* Left content (desktop only for even items) */}
      <div
        className={`hidden md:flex md:w-5/12 ${isEven ? "justify-end pr-8" : "justify-start pl-8 order-last"}`}
      >
        {isEven && (
          <FadeIn direction="right" delay={index * 120}>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm max-w-xs hover-lift">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                {item.year}
              </p>
              <h3 className="text-lg font-bold font-display text-foreground mb-2">
                {item.label}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </FadeIn>
        )}
        {!isEven && (
          <FadeIn direction="left" delay={index * 120}>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm max-w-xs hover-lift">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                {item.year}
              </p>
              <h3 className="text-lg font-bold font-display text-foreground mb-2">
                {item.label}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </FadeIn>
        )}
      </div>

      {/* Centre dot */}
      <div className="relative z-10 flex items-center justify-center w-10 h-10 flex-shrink-0">
        <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center shadow-md">
          <CheckCircle className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Right placeholder (desktop) / full card (mobile) */}
      <div
        className={`md:w-5/12 ${isEven ? "hidden md:block pl-8" : "hidden md:block pr-8"}`}
      />

      {/* Mobile: always show card below dot */}
      <div className="md:hidden w-full ml-4 pl-4">
        <FadeIn direction="up" delay={index * 100}>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
              {item.year}
            </p>
            <h3 className="text-base font-bold font-display text-foreground mb-2">
              {item.label}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────
export default function About() {
  return (
    <div>
      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <section
        data-ocid="about.hero.section"
        className="relative overflow-hidden gradient-hero py-20 md:py-28"
      >
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        </div>

        <Container>
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 mb-6">
                <Building2 className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  HITL PVT LTD — Est. 2023
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white mb-4 leading-tight">
                About Us
              </h1>
              <p className="text-lg text-white/80 leading-relaxed">
                Learn About Our Mission &amp; Journey
              </p>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ── Company Intro ────────────────────────────────────────────── */}
      <section data-ocid="about.intro.section" className="py-20 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text side */}
            <FadeIn direction="left">
              <p className="gradient-text text-sm font-semibold uppercase tracking-widest mb-3">
                Who We Are
              </p>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-5 leading-tight">
                Empowering the Next Generation of{" "}
                <span className="gradient-text">IT Professionals</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">HITL PVT LTD</strong> was
                  founded in 2023 by{" "}
                  <strong className="text-foreground">Abdul Khaiser</strong> — a
                  software engineer with a decade of industry experience and a
                  passion for education. Headquartered in{" "}
                  <strong className="text-foreground">
                    BN Reddy, Hyderabad, Ranga Reddy
                  </strong>
                  , we saw that engineering graduates were leaving college with
                  degrees but without practical, job-ready skills.
                </p>
                <p>
                  We started small: a single batch of B.Tech students, real
                  projects, and real mentors. Today, we offer comprehensive
                  B.Tech project guidance (mini &amp; major), online programming
                  courses, structured internship programs, placement assistance,
                  and workshop programs delivered directly to engineering
                  colleges.
                </p>
                <p>
                  Our mission is simple — bridge the gap between academia and
                  industry, one student at a time.
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                BN Reddy, Hyderabad, Ranga Reddy, Telangana
              </div>
            </FadeIn>

            {/* Decorative stats grid */}
            <FadeIn direction="right" delay={150}>
              <div className="grid grid-cols-2 gap-4">
                {STATS.map(({ value, label, icon: Icon }, i) => (
                  <div
                    key={label}
                    data-ocid={`about.stat.item.${i + 1}`}
                    className="bg-card border border-border rounded-2xl p-6 text-center hover-lift"
                  >
                    <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-2xl font-bold font-display gradient-text">
                      {value}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ── Mission & Vision ─────────────────────────────────────────── */}
      <section data-ocid="about.mission.section" className="py-20 section-alt">
        <Container>
          <FadeIn direction="up">
            <SectionTitle
              eyebrow="Our Purpose"
              title="Mission &"
              titleHighlight="Vision"
            />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Mission */}
            <FadeIn direction="left" delay={100}>
              <div
                data-ocid="about.mission.card"
                className="bg-card border-2 border-primary/20 rounded-2xl p-8 hover-lift h-full"
              >
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-5">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-3">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Empowering students with industry-ready skills through
                  hands-on learning — combining real projects, expert mentors,
                  and practical curricula that employers actually value.
                </p>
              </div>
            </FadeIn>

            {/* Vision */}
            <FadeIn direction="right" delay={150}>
              <div
                data-ocid="about.vision.card"
                className="bg-card border-2 border-primary/20 rounded-2xl p-8 hover-lift h-full"
              >
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-3">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading ed-tech company in Hyderabad — creating
                  job-ready graduates, empowering 10,000+ careers by 2030, and
                  setting the standard for practical IT education.
                </p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ── Company Journey Timeline ─────────────────────────────────── */}
      <section
        data-ocid="about.timeline.section"
        className="py-20 bg-background overflow-hidden"
      >
        <Container>
          <FadeIn direction="up">
            <SectionTitle
              eyebrow="Our Journey"
              title="From Dream to"
              titleHighlight="Reality"
            />
          </FadeIn>

          {/* Timeline */}
          <div className="relative max-w-3xl mx-auto">
            {/* Vertical connecting line (desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent -translate-x-1/2" />
            {/* Vertical connecting line (mobile) */}
            <div className="md:hidden absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />

            <div className="space-y-8 md:space-y-10">
              {TIMELINE.map((item, index) => (
                <TimelineItem key={item.year} item={item} index={index} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Founder Section ──────────────────────────────────────────── */}
      <section data-ocid="about.founder.section" className="py-20 section-alt">
        <Container>
          <FadeIn direction="up">
            <SectionTitle
              eyebrow="Leadership"
              title="Meet Our"
              titleHighlight="Founder"
            />
          </FadeIn>

          <div className="max-w-2xl mx-auto">
            <FadeIn direction="up" delay={100}>
              <div
                data-ocid="about.founder.card"
                className="bg-card border-l-4 border-primary rounded-2xl p-8 shadow-md hover-lift"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center text-white font-bold text-3xl font-display shadow-md">
                      A
                    </div>
                  </div>
                  {/* Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-2xl font-bold font-display text-foreground mb-1">
                      Abdul Khaiser
                    </h3>
                    <p className="text-primary font-semibold text-sm mb-1">
                      Founder &amp; Director
                    </p>
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-muted-foreground text-xs mb-4">
                      <MapPin className="w-3 h-3" />
                      BN Reddy, Hyderabad
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Passionate educator and software engineer with 10+ years
                      of industry experience, dedicated to bridging the gap
                      between academics and industry. Abdul founded HITL PVT LTD
                      with the belief that every engineering student deserves
                      access to quality, practical IT education — regardless of
                      their college tier.
                    </p>
                    {/* Tag badges */}
                    <div className="flex flex-wrap gap-2 mt-4 justify-center sm:justify-start">
                      {[
                        "Software Engineering",
                        "Education",
                        "Mentorship",
                        "10+ Years Experience",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ── Core Values ──────────────────────────────────────────────── */}
      <section data-ocid="about.values.section" className="py-20 bg-background">
        <Container>
          <FadeIn direction="up">
            <SectionTitle
              eyebrow="What We Stand For"
              title="Our Core"
              titleHighlight="Values"
            />
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map(({ icon: Icon, title, description }, i) => (
              <FadeIn
                key={title}
                direction="up"
                delay={i * 100}
                className="h-full"
              >
                <Card
                  data-ocid={`about.value.item.${i + 1}`}
                  accented
                  padding="lg"
                  hoverable
                  className="h-full"
                >
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="mb-2">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA Strip ────────────────────────────────────────────────── */}
      <section data-ocid="about.cta.section" className="py-16 gradient-hero">
        <Container>
          <FadeIn direction="up">
            <div className="text-center">
              <BookOpen className="w-10 h-10 text-white/80 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-3">
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/80 mb-6 max-w-md mx-auto">
                Join 500+ students who have already transformed their careers
                with HITL PVT LTD.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href="/courses"
                  data-ocid="about.cta.primary_button"
                  className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-smooth shadow-md"
                >
                  Explore Courses
                </a>
                <a
                  href="/contact"
                  data-ocid="about.cta.secondary_button"
                  className="inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/25 transition-smooth"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </div>
  );
}
