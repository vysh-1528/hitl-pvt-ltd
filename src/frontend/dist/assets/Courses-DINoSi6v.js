import { c as createLucideIcon, r as reactExports, a as useAuth, b as useNavigate, j as jsxRuntimeExports, C as Container, B as Button, X } from "./index-el7liPCn.js";
import { u as useActor, a as useMutation, c as createActor } from "./backend-BlxH5ZMr.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card, a as CardTitle, b as CardDescription } from "./Card-ChpAyH2U.js";
import { S as Skeleton, L as LoaderCircle } from "./skeleton-CZFYVICn.js";
import { B as BookOpen } from "./book-open-BWmNp98K.js";
import { U as Users } from "./users-Bgy8Xl4t.js";
import { S as Star } from "./star-BSzYFSv9.js";
import { A as Award } from "./award-BqOIMhBe.js";
import { F as Funnel } from "./funnel-pzZhziRd.js";
import { D as Download } from "./download-BQvfM79X.js";
import { C as Clock } from "./clock-DApQKy8x.js";
import { B as Briefcase } from "./briefcase-Bq-CKr4P.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-BH00eUor.js";
import { C as CircleCheckBig } from "./circle-check-big-CCw_M12A.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
const CATEGORIES = [
  "All",
  "Web Development",
  "Data Science",
  "Analytics",
  "Marketing"
];
const COURSES = [
  {
    id: "fsjava",
    title: "Full Stack Java",
    category: "Web Development",
    duration: "90 days",
    fee: 15e3,
    description: "Build enterprise-grade web applications with Java, Spring Boot, and modern frontend frameworks.",
    fullDescription: "This comprehensive program takes you from core Java fundamentals to building production-ready full-stack applications. You will work with Spring Boot for backend REST APIs, React for dynamic frontends, MySQL for database management, and deploy on cloud platforms. Ideal for B.Tech students preparing for software engineering roles.",
    whatYouLearn: [
      "Core Java, OOPs, Collections & Exception Handling",
      "Spring Boot REST APIs, JPA/Hibernate & MySQL",
      "React.js — components, hooks, routing, state management",
      "Git, Maven, Docker basics & deployment on AWS/Render"
    ],
    certificate: true,
    placementSupport: true,
    icon: "☕"
  },
  {
    id: "fspython",
    title: "Full Stack Python",
    category: "Web Development",
    duration: "90 days",
    fee: 12e3,
    description: "Master Python, Django, and React to build scalable web applications from scratch.",
    fullDescription: "Learn the complete Python web development ecosystem — from scripting fundamentals to deploying full-stack applications in production. Covers Django REST Framework for powerful backend APIs, React for interactive UIs, PostgreSQL/MySQL for data persistence, and containerization with Docker.",
    whatYouLearn: [
      "Python fundamentals — data structures, OOPs & modules",
      "Django REST Framework, authentication & database models",
      "React.js frontend development with API integration",
      "Linux CLI, Git, Docker & Heroku/Railway deployment"
    ],
    certificate: true,
    placementSupport: true,
    icon: "🐍"
  },
  {
    id: "dataanalyst",
    title: "Data Analyst",
    category: "Data Science",
    duration: "60 days",
    fee: 1e4,
    description: "Become job-ready in data analysis with Python, Pandas, SQL, and Tableau.",
    fullDescription: "A focused, job-oriented program covering the complete data analyst toolkit. You will master Python for data wrangling, SQL for querying databases, Tableau and Power BI for interactive dashboards, and statistics for interpreting results. Includes capstone projects with real datasets.",
    whatYouLearn: [
      "Python (NumPy, Pandas) for data cleaning and transformation",
      "SQL queries — joins, aggregations, window functions",
      "Tableau & Power BI dashboards for business storytelling",
      "Statistics, hypothesis testing & EDA techniques"
    ],
    certificate: true,
    placementSupport: true,
    icon: "📊"
  },
  {
    id: "powerbi",
    title: "Power BI",
    category: "Analytics",
    duration: "45 days",
    fee: 8e3,
    description: "Transform raw data into powerful business dashboards with Microsoft Power BI.",
    fullDescription: "Master Power BI from scratch — connect to diverse data sources, model relationships, create DAX measures, and design executive-level interactive reports. This program is perfect for students pursuing business intelligence, analytics, or data-driven decision-making careers.",
    whatYouLearn: [
      "Power BI Desktop — data import, transformation & modeling",
      "DAX formulas for calculated columns and measures",
      "Interactive report design and drill-through navigation",
      "Publishing to Power BI Service & sharing dashboards"
    ],
    certificate: true,
    placementSupport: false,
    icon: "📈"
  },
  {
    id: "digitalmarketing",
    title: "Digital Marketing",
    category: "Marketing",
    duration: "45 days",
    fee: 7e3,
    description: "Master SEO, social media, Google Ads, and content strategy for digital growth.",
    fullDescription: "A practical digital marketing program covering the entire online marketing funnel. Learn to run Google Ads and Meta campaigns, optimize websites for search engines, create engaging content, build email marketing automations, and track performance with Google Analytics.",
    whatYouLearn: [
      "SEO fundamentals — on-page, off-page & technical SEO",
      "Google Ads & Meta (Facebook/Instagram) paid campaigns",
      "Social media strategy, content creation & scheduling",
      "Email marketing automation & Google Analytics 4"
    ],
    certificate: true,
    placementSupport: false,
    icon: "📱"
  }
];
function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (course) => {
      if (!actor) throw new Error("Actor not available");
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/dashboard`;
      const cancelUrl = `${baseUrl}/courses`;
      const items = [
        {
          currency: "inr",
          productName: course.title,
          productDescription: course.description,
          priceInCents: course.fee * 100,
          quantity: BigInt(1)
        }
      ];
      const result = await actor.createCheckoutSession(items, successUrl, cancelUrl);
      const session = JSON.parse(result);
      if (!(session == null ? void 0 : session.url)) throw new Error("Stripe session missing url");
      return session;
    }
  });
}
function LoginModal({ onLogin, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm",
      "data-ocid": "courses.login.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-xl border border-border p-8 max-w-sm w-full mx-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 gradient-primary rounded-xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-5 h-5 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: "Login Required" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-muted",
              "aria-label": "Close dialog",
              "data-ocid": "courses.login.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 leading-relaxed", children: "You need to be signed in to enroll in a course. It only takes a moment with your Internet Identity." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "primary",
              className: "flex-1",
              onClick: onLogin,
              "data-ocid": "courses.login.confirm_button",
              children: "Sign In to Enroll"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "secondary",
              onClick: onClose,
              "data-ocid": "courses.login.cancel_button",
              children: "Cancel"
            }
          )
        ] })
      ] })
    }
  );
}
function CourseCard({
  course,
  index,
  isAuthenticated,
  onLoginRequired
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const [enrollError, setEnrollError] = reactExports.useState(null);
  const checkout = useCreateCheckoutSession();
  const categoryColor = {
    "Web Development": "primary",
    "Data Science": "success",
    Analytics: "warning",
    Marketing: "default"
  };
  const handleEnroll = async () => {
    if (!isAuthenticated) {
      onLoginRequired();
      return;
    }
    setEnrollError(null);
    try {
      const session = await checkout.mutateAsync(course);
      if (!(session == null ? void 0 : session.url)) throw new Error("Stripe session missing url");
      window.location.href = session.url;
    } catch (err) {
      setEnrollError(
        err instanceof Error ? err.message : "Payment failed. Please try again."
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      hoverable: true,
      padding: "sm",
      "data-ocid": `courses.course.item.${index + 1}`,
      className: "flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-32 gradient-hero rounded-lg mb-4 flex items-center justify-center relative overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl select-none", children: course.icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: categoryColor[course.category] ?? "default", children: course.category }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base mb-1 line-clamp-2", children: course.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "text-xs mb-3 line-clamp-2", children: course.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
            course.duration
          ] }),
          course.placementSupport && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-chart-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-3 h-3" }),
            "Placement"
          ] }),
          course.certificate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-chart-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3 h-3" }),
            "Certificate"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl font-bold text-primary font-display", children: [
            "₹",
            course.fee.toLocaleString("en-IN")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-yellow-400 fill-yellow-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: "4.8" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setExpanded((v) => !v),
            className: "flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors mb-3 font-medium",
            "data-ocid": `courses.expand.button.${index + 1}`,
            "aria-expanded": expanded,
            children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" }),
              " Show less"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }),
              " View details"
            ] })
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mb-4 space-y-3 border-t border-border pt-3",
            "data-ocid": `courses.details.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: course.fullDescription }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-primary" }),
                  "What you'll learn"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: course.whatYouLearn.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2 text-xs text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-chart-5 mt-0.5 flex-shrink-0" }),
                      item
                    ]
                  },
                  item
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                course.certificate && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "success", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3 h-3" }),
                  "Certificate on Completion"
                ] }),
                course.placementSupport && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "primary", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-3 h-3" }),
                  "Placement Support"
                ] })
              ] })
            ]
          }
        ),
        enrollError && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive mb-2 bg-destructive/5 px-3 py-2 rounded-lg border border-destructive/20",
            "data-ocid": `courses.enroll.error_state.${index + 1}`,
            children: enrollError
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "primary",
            size: "sm",
            className: "w-full mt-auto",
            onClick: handleEnroll,
            disabled: checkout.isPending,
            "data-ocid": `courses.enroll.button.${index + 1}`,
            "aria-label": `Enroll in ${course.title}`,
            children: checkout.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
              "Processing…"
            ] }) : isAuthenticated ? "Enroll Now" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5" }),
              " Login to Enroll"
            ] })
          }
        )
      ]
    }
  );
}
function CoursesSkeletonGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
      "data-ocid": "courses.loading_state",
      children: ["sk1", "sk2", "sk3", "sk4", "sk5"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-4 space-y-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-lg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" })
          ]
        },
        key
      ))
    }
  );
}
function Courses() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [showLoginModal, setShowLoginModal] = reactExports.useState(false);
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [isLoading] = reactExports.useState(false);
  const filtered = activeCategory === "All" ? COURSES : COURSES.filter((c) => c.category === activeCategory);
  const handleLoginRequired = () => setShowLoginModal(true);
  const handleLogin = () => {
    setShowLoginModal(false);
    login();
  };
  const handleBrochureDownload = () => {
    const content = `HITL PVT LTD — Course Brochure 2024

Contact: 9553650061 | BN Reddy, Hyderabad

${COURSES.map((c) => `${c.title}
Duration: ${c.duration} | Fee: ₹${c.fee.toLocaleString("en-IN")}
${c.description}
`).join("\n")}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "HITL-Course-Brochure.txt";
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-hero py-16", "data-ocid": "courses.hero.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 text-white/90 text-sm font-medium mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
        "5 Industry-Aligned Programs"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-5xl font-bold font-display text-white mb-4 leading-tight", children: [
        "Our ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: "Courses" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-lg md:text-xl leading-relaxed mb-8", children: "Industry-aligned programs designed for career success. Learn from expert mentors and land your dream job." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-6 text-white/90 text-sm", children: [
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
          label: "500+ Students Placed"
        },
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
          label: "4.8 Avg. Rating"
        },
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-4 h-4" }),
          label: "Govt. Recognized Certificates"
        }
      ].map(({ icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        icon,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
      ] }, label)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-5 bg-card border-b border-border sticky top-16 z-20 shadow-sm",
        "data-ocid": "courses.filter.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }),
            CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveCategory(cat),
                className: `px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${activeCategory === cat ? "gradient-primary text-white shadow-sm" : "bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary"}`,
                "data-ocid": `courses.filter.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}.tab`,
                children: cat
              },
              cat
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: handleBrochureDownload,
              className: "flex-shrink-0",
              "data-ocid": "courses.brochure.download_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                "Download Brochure"
              ]
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background", "data-ocid": "courses.grid.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CoursesSkeletonGrid, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-6", children: [
        "Showing",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
        " ",
        filtered.length === 1 ? "course" : "courses",
        activeCategory !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          " ",
          "in",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: activeCategory })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "courses.course.list",
          children: filtered.map((course, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CourseCard,
            {
              course,
              index: i,
              isAuthenticated,
              onLoginRequired: handleLoginRequired
            },
            course.id
          ))
        }
      ),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-20",
          "data-ocid": "courses.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold font-display text-foreground mb-2", children: "No courses found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-5", children: "No courses available in this category yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "secondary",
                size: "sm",
                onClick: () => setActiveCategory("All"),
                children: "View all courses"
              }
            )
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-alt border-t border-border py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mb-3", children: "Not sure which course to pick?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Our counsellors will help you choose the right program based on your goals. Reach out on WhatsApp for a free session." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://wa.me/919553650061?text=Hi,%20I%20need%20help%20choosing%20a%20course%20at%20HITL%20PVT%20LTD",
            target: "_blank",
            rel: "noopener noreferrer",
            "data-ocid": "courses.whatsapp.link",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "primary", size: "md", children: "Chat on WhatsApp" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "secondary",
            size: "md",
            onClick: () => void navigate({ to: "/contact" }),
            "data-ocid": "courses.contact.link",
            children: "Contact Us"
          }
        )
      ] })
    ] }) }) }),
    showLoginModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoginModal,
      {
        onLogin: handleLogin,
        onClose: () => setShowLoginModal(false)
      }
    )
  ] });
}
export {
  Courses as default
};
