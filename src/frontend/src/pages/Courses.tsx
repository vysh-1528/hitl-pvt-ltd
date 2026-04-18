// ─── Courses Page ─────────────────────────────────────────────────────────────
// Full course catalog with filter tabs, expandable cards, Stripe checkout,
// brochure download, and login-gate for unauthenticated users.

import { createActor } from "@/backend";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardDescription, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Filter,
  Loader2,
  Lock,
  Star,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

// ─── Static Data ──────────────────────────────────────────────────────────────

const CATEGORIES = [
  "All",
  "Web Development",
  "Data Science",
  "Analytics",
  "Marketing",
];

interface CourseData {
  id: string;
  title: string;
  category: string;
  duration: string;
  fee: number;
  description: string;
  fullDescription: string;
  whatYouLearn: string[];
  certificate: boolean;
  placementSupport: boolean;
  icon: string;
}

const COURSES: CourseData[] = [
  {
    id: "fsjava",
    title: "Full Stack Java",
    category: "Web Development",
    duration: "90 days",
    fee: 15000,
    description:
      "Build enterprise-grade web applications with Java, Spring Boot, and modern frontend frameworks.",
    fullDescription:
      "This comprehensive program takes you from core Java fundamentals to building production-ready full-stack applications. You will work with Spring Boot for backend REST APIs, React for dynamic frontends, MySQL for database management, and deploy on cloud platforms. Ideal for B.Tech students preparing for software engineering roles.",
    whatYouLearn: [
      "Core Java, OOPs, Collections & Exception Handling",
      "Spring Boot REST APIs, JPA/Hibernate & MySQL",
      "React.js — components, hooks, routing, state management",
      "Git, Maven, Docker basics & deployment on AWS/Render",
    ],
    certificate: true,
    placementSupport: true,
    icon: "☕",
  },
  {
    id: "fspython",
    title: "Full Stack Python",
    category: "Web Development",
    duration: "90 days",
    fee: 12000,
    description:
      "Master Python, Django, and React to build scalable web applications from scratch.",
    fullDescription:
      "Learn the complete Python web development ecosystem — from scripting fundamentals to deploying full-stack applications in production. Covers Django REST Framework for powerful backend APIs, React for interactive UIs, PostgreSQL/MySQL for data persistence, and containerization with Docker.",
    whatYouLearn: [
      "Python fundamentals — data structures, OOPs & modules",
      "Django REST Framework, authentication & database models",
      "React.js frontend development with API integration",
      "Linux CLI, Git, Docker & Heroku/Railway deployment",
    ],
    certificate: true,
    placementSupport: true,
    icon: "🐍",
  },
  {
    id: "dataanalyst",
    title: "Data Analyst",
    category: "Data Science",
    duration: "60 days",
    fee: 10000,
    description:
      "Become job-ready in data analysis with Python, Pandas, SQL, and Tableau.",
    fullDescription:
      "A focused, job-oriented program covering the complete data analyst toolkit. You will master Python for data wrangling, SQL for querying databases, Tableau and Power BI for interactive dashboards, and statistics for interpreting results. Includes capstone projects with real datasets.",
    whatYouLearn: [
      "Python (NumPy, Pandas) for data cleaning and transformation",
      "SQL queries — joins, aggregations, window functions",
      "Tableau & Power BI dashboards for business storytelling",
      "Statistics, hypothesis testing & EDA techniques",
    ],
    certificate: true,
    placementSupport: true,
    icon: "📊",
  },
  {
    id: "powerbi",
    title: "Power BI",
    category: "Analytics",
    duration: "45 days",
    fee: 8000,
    description:
      "Transform raw data into powerful business dashboards with Microsoft Power BI.",
    fullDescription:
      "Master Power BI from scratch — connect to diverse data sources, model relationships, create DAX measures, and design executive-level interactive reports. This program is perfect for students pursuing business intelligence, analytics, or data-driven decision-making careers.",
    whatYouLearn: [
      "Power BI Desktop — data import, transformation & modeling",
      "DAX formulas for calculated columns and measures",
      "Interactive report design and drill-through navigation",
      "Publishing to Power BI Service & sharing dashboards",
    ],
    certificate: true,
    placementSupport: false,
    icon: "📈",
  },
  {
    id: "digitalmarketing",
    title: "Digital Marketing",
    category: "Marketing",
    duration: "45 days",
    fee: 7000,
    description:
      "Master SEO, social media, Google Ads, and content strategy for digital growth.",
    fullDescription:
      "A practical digital marketing program covering the entire online marketing funnel. Learn to run Google Ads and Meta campaigns, optimize websites for search engines, create engaging content, build email marketing automations, and track performance with Google Analytics.",
    whatYouLearn: [
      "SEO fundamentals — on-page, off-page & technical SEO",
      "Google Ads & Meta (Facebook/Instagram) paid campaigns",
      "Social media strategy, content creation & scheduling",
      "Email marketing automation & Google Analytics 4",
    ],
    certificate: true,
    placementSupport: false,
    icon: "📱",
  },
];

// ─── Stripe Checkout Hook ─────────────────────────────────────────────────────

interface CheckoutSession {
  id: string;
  url: string;
}

function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (course: CourseData): Promise<CheckoutSession> => {
      if (!actor) throw new Error("Actor not available");
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/dashboard`;
      const cancelUrl = `${baseUrl}/courses`;

      type ShoppingItem = {
        currency: string;
        productName: string;
        productDescription: string;
        priceInCents: number;
        quantity: bigint;
      };

      const items: ShoppingItem[] = [
        {
          currency: "inr",
          productName: course.title,
          productDescription: course.description,
          priceInCents: course.fee * 100,
          quantity: BigInt(1),
        },
      ];

      const result = await (
        actor as unknown as {
          createCheckoutSession: (
            items: ShoppingItem[],
            successUrl: string,
            cancelUrl: string,
          ) => Promise<string>;
        }
      ).createCheckoutSession(items, successUrl, cancelUrl);

      const session = JSON.parse(result) as CheckoutSession;
      if (!session?.url) throw new Error("Stripe session missing url");
      return session;
    },
  });
}

// ─── Login Prompt Modal ───────────────────────────────────────────────────────

interface LoginModalProps {
  onLogin: () => void;
  onClose: () => void;
}

function LoginModal({ onLogin, onClose }: LoginModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
      data-ocid="courses.login.dialog"
    >
      <div className="bg-card rounded-2xl shadow-xl border border-border p-8 max-w-sm w-full mx-4">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold font-display text-foreground">
              Login Required
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-muted"
            aria-label="Close dialog"
            data-ocid="courses.login.close_button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          You need to be signed in to enroll in a course. It only takes a moment
          with your Internet Identity.
        </p>
        <div className="flex gap-3">
          <Button
            variant="primary"
            className="flex-1"
            onClick={onLogin}
            data-ocid="courses.login.confirm_button"
          >
            Sign In to Enroll
          </Button>
          <Button
            variant="secondary"
            onClick={onClose}
            data-ocid="courses.login.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Course Card ──────────────────────────────────────────────────────────────

interface CourseCardProps {
  course: CourseData;
  index: number;
  isAuthenticated: boolean;
  onLoginRequired: () => void;
}

function CourseCard({
  course,
  index,
  isAuthenticated,
  onLoginRequired,
}: CourseCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [enrollError, setEnrollError] = useState<string | null>(null);
  const checkout = useCreateCheckoutSession();

  const categoryColor: Record<
    string,
    "primary" | "success" | "warning" | "default"
  > = {
    "Web Development": "primary",
    "Data Science": "success",
    Analytics: "warning",
    Marketing: "default",
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      onLoginRequired();
      return;
    }
    setEnrollError(null);
    try {
      const session = await checkout.mutateAsync(course);
      if (!session?.url) throw new Error("Stripe session missing url");
      window.location.href = session.url;
    } catch (err) {
      setEnrollError(
        err instanceof Error
          ? err.message
          : "Payment failed. Please try again.",
      );
    }
  };

  return (
    <Card
      hoverable
      padding="sm"
      data-ocid={`courses.course.item.${index + 1}`}
      className="flex flex-col"
    >
      {/* Thumbnail */}
      <div className="w-full h-32 gradient-hero rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
        <span className="text-5xl select-none">{course.icon}</span>
        <div className="absolute top-3 right-3">
          <Badge variant={categoryColor[course.category] ?? "default"}>
            {course.category}
          </Badge>
        </div>
      </div>

      {/* Title & meta */}
      <CardTitle className="text-base mb-1 line-clamp-2">
        {course.title}
      </CardTitle>
      <CardDescription className="text-xs mb-3 line-clamp-2">
        {course.description}
      </CardDescription>

      {/* Stats row */}
      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {course.duration}
        </span>
        {course.placementSupport && (
          <span className="flex items-center gap-1 text-chart-5">
            <Briefcase className="w-3 h-3" />
            Placement
          </span>
        )}
        {course.certificate && (
          <span className="flex items-center gap-1 text-chart-1">
            <Award className="w-3 h-3" />
            Certificate
          </span>
        )}
      </div>

      {/* Price */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xl font-bold text-primary font-display">
          ₹{course.fee.toLocaleString("en-IN")}
        </span>
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-medium text-foreground">4.8</span>
        </div>
      </div>

      {/* Expand toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors mb-3 font-medium"
        data-ocid={`courses.expand.button.${index + 1}`}
        aria-expanded={expanded}
      >
        {expanded ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" /> Show less
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" /> View details
          </>
        )}
      </button>

      {/* Expandable details */}
      {expanded && (
        <div
          className="mb-4 space-y-3 border-t border-border pt-3"
          data-ocid={`courses.details.${index + 1}`}
        >
          <p className="text-xs text-muted-foreground leading-relaxed">
            {course.fullDescription}
          </p>
          <div>
            <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              What you'll learn
            </p>
            <ul className="space-y-1.5">
              {course.whatYouLearn.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  <CheckCircle className="w-3 h-3 text-chart-5 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            {course.certificate && (
              <Badge variant="success">
                <Award className="w-3 h-3" />
                Certificate on Completion
              </Badge>
            )}
            {course.placementSupport && (
              <Badge variant="primary">
                <Briefcase className="w-3 h-3" />
                Placement Support
              </Badge>
            )}
          </div>
        </div>
      )}

      {/* Error state */}
      {enrollError && (
        <p
          className="text-xs text-destructive mb-2 bg-destructive/5 px-3 py-2 rounded-lg border border-destructive/20"
          data-ocid={`courses.enroll.error_state.${index + 1}`}
        >
          {enrollError}
        </p>
      )}

      {/* Enroll CTA */}
      <Button
        variant="primary"
        size="sm"
        className="w-full mt-auto"
        onClick={handleEnroll}
        disabled={checkout.isPending}
        data-ocid={`courses.enroll.button.${index + 1}`}
        aria-label={`Enroll in ${course.title}`}
      >
        {checkout.isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Processing…
          </>
        ) : isAuthenticated ? (
          "Enroll Now"
        ) : (
          <>
            <Lock className="w-3.5 h-3.5" /> Login to Enroll
          </>
        )}
      </Button>
    </Card>
  );
}

// ─── Page Skeleton ────────────────────────────────────────────────────────────

function CoursesSkeletonGrid() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      data-ocid="courses.loading_state"
    >
      {(["sk1", "sk2", "sk3", "sk4", "sk5"] as const).map((key) => (
        <div
          key={key}
          className="bg-card border border-border rounded-xl p-4 space-y-3"
        >
          <Skeleton className="h-32 w-full rounded-lg" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  // Simulate loading state on mount for UX polish (actor may still be initializing)
  const [isLoading] = useState(false);

  const filtered =
    activeCategory === "All"
      ? COURSES
      : COURSES.filter((c) => c.category === activeCategory);

  const handleLoginRequired = () => setShowLoginModal(true);

  const handleLogin = () => {
    setShowLoginModal(false);
    login();
  };

  const handleBrochureDownload = () => {
    // Creates a simple text-based brochure as a download
    const content = `HITL PVT LTD — Course Brochure 2024\n\nContact: 9553650061 | BN Reddy, Hyderabad\n\n${COURSES.map((c) => `${c.title}\nDuration: ${c.duration} | Fee: ₹${c.fee.toLocaleString("en-IN")}\n${c.description}\n`).join("\n")}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "HITL-Course-Brochure.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <section className="gradient-hero py-16" data-ocid="courses.hero.section">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 text-white/90 text-sm font-medium mb-5">
              <BookOpen className="w-4 h-4" />5 Industry-Aligned Programs
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display text-white mb-4 leading-tight">
              Our <span className="text-white/80">Courses</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8">
              Industry-aligned programs designed for career success. Learn from
              expert mentors and land your dream job.
            </p>
            {/* Stats row */}
            <div className="flex flex-wrap justify-center gap-6 text-white/90 text-sm">
              {[
                {
                  icon: <Users className="w-4 h-4" />,
                  label: "500+ Students Placed",
                },
                {
                  icon: <Star className="w-4 h-4" />,
                  label: "4.8 Avg. Rating",
                },
                {
                  icon: <Award className="w-4 h-4" />,
                  label: "Govt. Recognized Certificates",
                },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  {icon}
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Actions bar (brochure + filter) ─────────────────────────── */}
      <section
        className="py-5 bg-card border-b border-border sticky top-16 z-20 shadow-sm"
        data-ocid="courses.filter.section"
      >
        <Container>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Filter tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-1 min-w-0">
              <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
                    activeCategory === cat
                      ? "gradient-primary text-white shadow-sm"
                      : "bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary"
                  }`}
                  data-ocid={`courses.filter.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}.tab`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Brochure download */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleBrochureDownload}
              className="flex-shrink-0"
              data-ocid="courses.brochure.download_button"
            >
              <Download className="w-4 h-4" />
              Download Brochure
            </Button>
          </div>
        </Container>
      </section>

      {/* ── Course Grid ─────────────────────────────────────────────── */}
      <section className="py-12 bg-background" data-ocid="courses.grid.section">
        <Container>
          {isLoading ? (
            <CoursesSkeletonGrid />
          ) : (
            <>
              {/* Result count */}
              <p className="text-sm text-muted-foreground mb-6">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "course" : "courses"}
                {activeCategory !== "All" && (
                  <>
                    {" "}
                    in{" "}
                    <span className="text-primary font-medium">
                      {activeCategory}
                    </span>
                  </>
                )}
              </p>

              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                data-ocid="courses.course.list"
              >
                {filtered.map((course, i) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    index={i}
                    isAuthenticated={isAuthenticated}
                    onLoginRequired={handleLoginRequired}
                  />
                ))}
              </div>

              {/* Empty state */}
              {filtered.length === 0 && (
                <div
                  className="text-center py-20"
                  data-ocid="courses.empty_state"
                >
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold font-display text-foreground mb-2">
                    No courses found
                  </h3>
                  <p className="text-muted-foreground text-sm mb-5">
                    No courses available in this category yet.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setActiveCategory("All")}
                  >
                    View all courses
                  </Button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      {/* ── Why HITL CTA strip ──────────────────────────────────────── */}
      <section className="section-alt border-t border-border py-12">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold font-display text-foreground mb-3">
              Not sure which course to pick?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our counsellors will help you choose the right program based on
              your goals. Reach out on WhatsApp for a free session.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://wa.me/919553650061?text=Hi,%20I%20need%20help%20choosing%20a%20course%20at%20HITL%20PVT%20LTD"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="courses.whatsapp.link"
              >
                <Button variant="primary" size="md">
                  Chat on WhatsApp
                </Button>
              </a>
              <Button
                variant="secondary"
                size="md"
                onClick={() => void navigate({ to: "/contact" })}
                data-ocid="courses.contact.link"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Login Modal ─────────────────────────────────────────────── */}
      {showLoginModal && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </div>
  );
}
