// ─── Placement Assistance Page ────────────────────────────────────────────────
// Sections: Hero Banner → Partner Companies → Stats → Support Features →
//           Success Stories → How It Works → CTA

import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardDescription, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle,
  ClipboardList,
  FileText,
  GraduationCap,
  Mic,
  Quote,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const PARTNER_COMPANIES = [
  { name: "TCS", full: "Tata Consultancy Services" },
  { name: "Infosys", full: "Infosys Limited" },
  { name: "Wipro", full: "Wipro Technologies" },
  { name: "HCL", full: "HCL Technologies" },
  { name: "Cognizant", full: "Cognizant Technology Solutions" },
];

const STATS = [
  { value: 100, suffix: "+", label: "Students Placed" },
  { value: 95, suffix: "%", label: "Placement Rate" },
  { value: 20, suffix: "+", label: "Hiring Partners" },
  { value: "₹3–8", suffix: " LPA", label: "Average Package" },
];

const FEATURES = [
  {
    icon: FileText,
    title: "Resume Building",
    description:
      "Professional resume templates crafted to pass ATS filters. We tailor each resume to the target company and role, highlighting your strengths and projects.",
  },
  {
    icon: Mic,
    title: "Mock Interviews",
    description:
      "1-on-1 practice sessions with industry experts covering technical, HR, and aptitude rounds — complete with feedback and improvement plans.",
  },
  {
    icon: TrendingUp,
    title: "Aptitude Training",
    description:
      "Crash courses on quantitative reasoning, logical ability, and verbal communication aligned with top IT company recruitment tests.",
  },
  {
    icon: Building2,
    title: "Campus Drives",
    description:
      "Regular on-campus and off-campus placement drives with our 20+ hiring partners. Direct hiring pipelines for every batch.",
  },
];

const SUCCESS_STORIES = [
  {
    name: "Rohit Sharma",
    education: "B.Tech CSE, JNTU Hyderabad",
    company: "TCS",
    package: "₹4.5 LPA",
    quote:
      "HITL's resume building workshop completely transformed my profile. Within 3 weeks of the campus drive, I had an offer from TCS. The mock interviews gave me real confidence.",
  },
  {
    name: "Priya Nair",
    education: "B.Tech IT, Osmania University",
    company: "Infosys",
    package: "₹3.8 LPA",
    quote:
      "I was struggling with aptitude rounds. HITL's training program helped me clear the written test easily. The mentors were incredibly supportive throughout the process.",
  },
  {
    name: "Aakash Reddy",
    education: "B.Tech ECE, CBIT Hyderabad",
    company: "Wipro",
    package: "₹4.2 LPA",
    quote:
      "Switching from ECE to IT seemed impossible until I joined HITL. Their project portfolio and placement program helped me land a software role at Wipro in 2 months.",
  },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    icon: BookOpen,
    title: "Enroll in Course",
    description: "Join any HITL B.Tech project or programming course.",
  },
  {
    step: 2,
    icon: ClipboardList,
    title: "Build Projects",
    description: "Create 2–3 industry-grade projects for your portfolio.",
  },
  {
    step: 3,
    icon: FileText,
    title: "Resume & Interview Prep",
    description: "Polish your resume and complete mock interview sessions.",
  },
  {
    step: 4,
    icon: Users,
    title: "Campus Drive",
    description: "Participate in scheduled drives with our hiring partners.",
  },
  {
    step: 5,
    icon: GraduationCap,
    title: "Get Placed",
    description: "Receive your offer letter and launch your IT career.",
  },
];

// ─── Animated Counter Component ───────────────────────────────────────────────

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number | string;
  suffix: string;
}) {
  const [display, setDisplay] = useState(typeof value === "number" ? 0 : value);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (typeof value !== "number") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - elapsed) ** 3;
            setDisplay(Math.round(eased * (value as number)));
            if (elapsed < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function Placement() {
  return (
    <div>
      {/* ── Hero Banner ─────────────────────────────────────────────────────── */}
      <section
        className="relative gradient-hero py-20 overflow-hidden"
        data-ocid="placement.hero.section"
      >
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 bg-white" />
          <div className="absolute bottom-0 -left-10 w-60 h-60 rounded-full opacity-10 bg-white" />
        </div>

        <Container>
          <div className="relative z-10 text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Briefcase className="w-4 h-4" />
              Placement Assistance
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-4">
              Placement Assistance
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto mb-8">
              Your dream job is just a step away
            </p>
            <p className="text-base text-white/70 max-w-xl mx-auto mb-10">
              End-to-end support — from resume writing to offer letter. We
              partner with 20+ companies to connect trained students with real
              opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses">
                <Button
                  variant="hero-outline"
                  size="lg"
                  data-ocid="placement.hero.enroll_button"
                >
                  Start Your Journey
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="hero-outline"
                  size="lg"
                  data-ocid="placement.hero.contact_button"
                >
                  Talk to an Advisor
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Partner Companies ─────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="placement.partners.section"
      >
        <Container>
          <SectionTitle
            eyebrow="Our Network"
            title="Hiring"
            titleHighlight="Partners"
            description="Top IT companies that actively recruit HITL-trained students every batch."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PARTNER_COMPANIES.map((company, i) => (
              <div
                key={company.name}
                className="group bg-card border-2 border-primary/20 hover:border-primary rounded-2xl p-6 text-center hover-lift transition-smooth flex flex-col items-center gap-3"
                data-ocid={`placement.partner.item.${i + 1}`}
              >
                {/* Logo placeholder circle */}
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-smooth">
                  <span className="text-white font-bold text-lg font-display">
                    {company.name.slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="font-bold font-display text-primary text-lg leading-tight">
                    {company.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                    {company.full}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs border-primary/40 text-primary"
                >
                  Hiring Partner
                </Badge>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Placement Stats ──────────────────────────────────────────────────── */}
      <section
        className="py-16 gradient-hero"
        data-ocid="placement.stats.section"
      >
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {STATS.map(({ value, suffix, label }, i) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1"
                data-ocid={`placement.stat.item.${i + 1}`}
              >
                <p className="text-4xl md:text-5xl font-bold font-display">
                  <AnimatedCounter value={value} suffix={suffix} />
                </p>
                <p className="text-sm text-white/75 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Support Features ─────────────────────────────────────────────────── */}
      <section
        className="py-20 section-alt"
        data-ocid="placement.features.section"
      >
        <Container>
          <SectionTitle
            eyebrow="What We Offer"
            title="Placement"
            titleHighlight="Support"
            description="We cover every step of your job search with structured, expert-led programs."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, description }, i) => (
              <Card
                key={title}
                hoverable
                padding="lg"
                className="text-center flex flex-col items-center"
                data-ocid={`placement.feature.item.${i + 1}`}
              >
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center mb-4 shadow-md">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="mb-3 text-center">{title}</CardTitle>
                <CardDescription className="text-center leading-relaxed">
                  {description}
                </CardDescription>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Success Stories ──────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="placement.testimonials.section"
      >
        <Container>
          <SectionTitle
            eyebrow="Real Results"
            title="Student"
            titleHighlight="Success Stories"
            description="Hear from graduates who landed their dream jobs through our placement program."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((story, i) => (
              <Card
                key={story.name}
                hoverable
                accented
                padding="lg"
                data-ocid={`placement.testimonial.item.${i + 1}`}
              >
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-primary/30 mb-4" />

                {/* Quote */}
                <p className="text-sm text-foreground leading-relaxed mb-6 italic">
                  "{story.quote}"
                </p>

                {/* Divider */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="font-semibold font-display text-foreground text-sm">
                        {story.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {story.education}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-primary">
                        {story.company}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {story.package}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────────── */}
      <section
        className="py-20 section-alt"
        data-ocid="placement.howitworks.section"
      >
        <Container>
          <SectionTitle
            eyebrow="The Process"
            title="How It"
            titleHighlight="Works"
            description="A clear 5-step journey from student to placed professional."
          />

          {/* Timeline — horizontal on md+, vertical on mobile */}
          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-[3.25rem] left-[calc(10%+2rem)] right-[calc(10%+2rem)] h-0.5 bg-primary/20" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {HOW_IT_WORKS.map(
                ({ step, icon: Icon, title, description }, i) => (
                  <div
                    key={step}
                    className="flex flex-col items-center text-center relative"
                    data-ocid={`placement.step.item.${i + 1}`}
                  >
                    {/* Step circle */}
                    <div className="relative z-10 w-16 h-16 gradient-primary rounded-full flex items-center justify-center shadow-md mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Step number badge */}
                    <div className="absolute -top-2 -right-2 md:right-auto md:left-1/2 md:-translate-x-1/2 md:-translate-y-0 md:top-[-0.5rem] w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center z-20">
                      {step}
                    </div>

                    <CardTitle className="text-sm mb-1.5">{title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed">
                      {description}
                    </CardDescription>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Completion checkmarks */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[
              "Dedicated placement mentor",
              "Weekly progress check-ins",
              "Interview scheduling support",
              "Offer letter negotiation guidance",
            ].map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 text-sm text-foreground"
              >
                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                {point}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="placement.cta.section"
      >
        <Container narrow>
          <div className="gradient-hero rounded-3xl p-12 text-center text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/5 pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Briefcase className="w-4 h-4" />
                Placement Program
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                Start Your Placement Journey
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-md mx-auto leading-relaxed">
                Enroll in a course today and get access to our full placement
                assistance program — at no extra cost.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/courses">
                  <Button
                    variant="hero-outline"
                    size="lg"
                    data-ocid="placement.cta.enroll_button"
                  >
                    Enroll Now
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="hero-outline"
                    size="lg"
                    data-ocid="placement.cta.contact_button"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
