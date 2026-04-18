import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, C as Container, L as Link, B as Button, G as GraduationCap, u as ue } from "./index-el7liPCn.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card, a as CardTitle, b as CardDescription } from "./Card-ChpAyH2U.js";
import { S as SectionTitle } from "./SectionTitle-D8I--ntQ.js";
import { I as Input } from "./input-OgrC2rty.js";
import { u as useSubscribeNewsletter } from "./useQueries-GWtg9w1F.js";
import { A as ArrowRight } from "./arrow-right-C03T8ozL.js";
import { C as CircleCheck } from "./circle-check-B3yIfHAN.js";
import { A as Award } from "./award-BqOIMhBe.js";
import { B as BookOpen } from "./book-open-BWmNp98K.js";
import { B as Briefcase } from "./briefcase-Bq-CKr4P.js";
import { C as ChevronRight } from "./chevron-right-B2vWDKG9.js";
import { U as Users } from "./users-Bgy8Xl4t.js";
import { S as Star } from "./star-BSzYFSv9.js";
import { D as Download } from "./download-BQvfM79X.js";
import "./backend-BlxH5ZMr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
];
const CodeXml = createLucideIcon("code-xml", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi"
    }
  ]
];
const Wrench = createLucideIcon("wrench", __iconNode);
const STAT_TARGETS = [
  { target: 500, suffix: "+", label: "Students Trained", icon: Users },
  { target: 200, suffix: "+", label: "Projects Completed", icon: CodeXml },
  { target: 150, suffix: "+", label: "Internships Offered", icon: Briefcase },
  { target: 100, suffix: "+", label: "Placements Achieved", icon: Award }
];
const SERVICES = [
  {
    icon: BookOpen,
    title: "Courses",
    description: "Industry-aligned online courses in Full Stack, Cloud, Data Science, DevOps, and more — designed for engineering students.",
    href: "/courses"
  },
  {
    icon: CodeXml,
    title: "B.Tech Projects",
    description: "Mini and major project support across all domains — from ideation to final submission with mentorship.",
    href: "/projects"
  },
  {
    icon: Briefcase,
    title: "Internships",
    description: "Paid and unpaid internship programs with leading companies in Hyderabad and remote opportunities.",
    href: "/internships"
  },
  {
    icon: Wrench,
    title: "Workshops",
    description: "Corporate and college workshop programs on cutting-edge technologies delivered by industry experts.",
    href: "/workshops"
  },
  {
    icon: Award,
    title: "Placement Assistance",
    description: "Resume building, mock interviews, aptitude training, and direct company referrals to top IT firms.",
    href: "/placement"
  }
];
const POPULAR_COURSES = [
  {
    title: "Full Stack Java Development",
    level: "Intermediate",
    duration: "4 months",
    rating: 4.8,
    enrolled: 120,
    price: 8999
  },
  {
    title: "Azure Cloud Architect",
    level: "Advanced",
    duration: "3 months",
    rating: 4.7,
    enrolled: 85,
    price: 11999
  },
  {
    title: "Data Analytics Bootcamp",
    level: "Beginner",
    duration: "2 months",
    rating: 4.9,
    enrolled: 200,
    price: 5999
  },
  {
    title: "DevOps Engineering",
    level: "Intermediate",
    duration: "3 months",
    rating: 4.6,
    enrolled: 95,
    price: 9499
  }
];
const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Software Engineer, TCS",
    course: "Full Stack Java Development",
    quote: "HITL's training completely transformed my career. The hands-on projects gave me the confidence to crack my first job interview at TCS.",
    rating: 5
  },
  {
    name: "Ravi Kumar",
    role: "Cloud Architect, Infosys",
    course: "Azure Cloud Architect",
    quote: "The Azure certification course at HITL is incredibly well-structured. I landed a role with 40% higher salary within two months of completing it.",
    rating: 5
  },
  {
    name: "Ananya Reddy",
    role: "Data Analyst, Deloitte",
    course: "Data Analytics Bootcamp",
    quote: "From placement guidance to real project experience — HITL supported me at every step. I secured my dream job at Deloitte right after college.",
    rating: 5
  }
];
const COMPANIES = ["TCS", "Infosys", "Wipro", "HCL", "Cognizant"];
function useInView(ref) {
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}
function useCounter(target, trigger, duration = 1800) {
  const [count, setCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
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
function AnimatedStat({
  target,
  suffix,
  label,
  icon: Icon,
  trigger
}) {
  const count = useCounter(target, trigger);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center text-primary-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-4xl font-bold font-display mb-1", children: [
      count,
      suffix
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-80", children: label })
  ] });
}
function TestimonialsSlider() {
  const [active, setActive] = reactExports.useState(0);
  const total = TESTIMONIALS.length;
  const prev = reactExports.useCallback(
    () => setActive((a) => (a - 1 + total) % total),
    [total]
  );
  const next = reactExports.useCallback(() => setActive((a) => (a + 1) % total), [total]);
  reactExports.useEffect(() => {
    const timer = setInterval(next, 4e3);
    return () => clearInterval(timer);
  }, [next]);
  const t = TESTIMONIALS[active];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "home.testimonials_slider.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-center shadow-md animate-fade-slide-in",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1 mb-6", children: Array.from({ length: t.rating }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: "w-5 h-5 text-yellow-400 fill-yellow-400"
            },
            i
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-lg md:text-xl text-foreground leading-relaxed mb-8 italic", children: [
            '"',
            t.quote,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg", children: t.name.charAt(0) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "primary", className: "text-xs", children: t.course })
          ] })
        ]
      },
      active
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: prev,
        "aria-label": "Previous testimonial",
        "data-ocid": "home.testimonial.prev",
        className: "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 bg-card border border-border rounded-full shadow-md flex items-center justify-center hover-lift",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-foreground" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: next,
        "aria-label": "Next testimonial",
        "data-ocid": "home.testimonial.next",
        className: "absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 bg-card border border-border rounded-full shadow-md flex items-center justify-center hover-lift",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-foreground" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-2 mt-8", children: TESTIMONIALS.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setActive(i),
        "aria-label": `Go to testimonial ${i + 1}`,
        "data-ocid": `home.testimonial.dot.${i + 1}`,
        className: `w-2.5 h-2.5 rounded-full transition-smooth ${i === active ? "bg-primary w-6" : "bg-border hover:bg-muted-foreground"}`
      },
      i
    )) })
  ] });
}
function NewsletterSection() {
  const [email, setEmail] = reactExports.useState("");
  const subscribe = useSubscribeNewsletter();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      ue.error("Please enter a valid email address.");
      return;
    }
    subscribe.mutate(email, {
      onSuccess: () => {
        ue.success(
          "🎉 Subscribed! You'll receive updates from HITL PVT LTD."
        );
        setEmail("");
      },
      onError: () => {
        ue.error("Failed to subscribe. Please try again later.");
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "py-20 relative overflow-hidden",
      "data-ocid": "home.newsletter.section",
      style: {
        background: "linear-gradient(135deg, oklch(0.42 0.24 265) 0%, oklch(0.55 0.2 280) 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/4 translate-y-1/4 pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { narrow: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: "mb-4 bg-white/20 text-white border-white/30",
              variant: "default",
              children: "📬 Newsletter"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold font-display mb-3", children: "Stay Updated" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-white/80 mb-8 max-w-lg mx-auto", children: "Get the latest course launches, internship opportunities, and career tips delivered to your inbox — no spam, ever." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              className: "flex flex-col sm:flex-row gap-3 max-w-md mx-auto",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "email",
                    placeholder: "Enter your email address",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    disabled: subscribe.isPending,
                    className: "flex-1 bg-white/15 border-white/30 text-white placeholder:text-white/60 focus:bg-white/20 focus:border-white/60",
                    "data-ocid": "home.newsletter.input",
                    "aria-label": "Email address"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: subscribe.isPending,
                    className: "bg-white text-primary font-semibold hover:bg-white/90 px-6 py-2 rounded-lg transition-smooth",
                    "data-ocid": "home.newsletter.submit_button",
                    children: subscribe.isPending ? "Subscribing…" : "Subscribe"
                  }
                )
              ]
            }
          ),
          subscribe.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "mt-4 text-sm text-white/80",
              "data-ocid": "home.newsletter.success_state",
              children: "✅ You're subscribed!"
            }
          )
        ] }) })
      ]
    }
  );
}
function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up"
}) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref);
  const translateMap = {
    up: "translateY(24px)",
    left: "translateX(-24px)",
    right: "translateX(24px)",
    none: "none"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className,
      style: {
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : translateMap[direction],
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`
      },
      children
    }
  );
}
function Home() {
  const statsRef = reactExports.useRef(null);
  const statsInView = useInView(statsRef);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden bg-card border-b border-border",
        "data-ocid": "home.hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-bg-subtle pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-32 -right-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-16 -left-16 w-80 h-80 bg-accent/5 rounded-full blur-2xl pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(FadeIn, { direction: "left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "primary", className: "mb-5", children: "🎓 Trusted by 500+ Engineering Students" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground leading-[1.1] mb-6", children: [
                "Empowering Students with",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Real-Time Skills & Projects" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground leading-relaxed mb-8", children: "B.Tech projects, certification courses, internships, workshops, and placement assistance — HITL PVT LTD is your career launchpad in Hyderabad." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", "data-ocid": "home.enroll_now.link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "hero",
                    size: "xl",
                    "data-ocid": "home.enroll_now.primary_button",
                    children: [
                      "Enroll Now",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-5 h-5" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", "data-ocid": "home.explore_courses.link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "lg",
                    "data-ocid": "home.explore_courses.secondary_button",
                    children: "Explore Courses"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center gap-3 text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-chart-5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "No prior experience needed for beginner courses" })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "right", className: "hidden lg:flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/hero-education.dim_800x600.png",
                  alt: "HITL PVT LTD – Engineering student learning IT skills",
                  className: "w-full rounded-3xl shadow-elevated",
                  loading: "eager"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-4 py-3 shadow-elevated flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 gradient-primary rounded-xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-5 h-5 text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Achievements" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground", children: "100+ Placements" })
                ] })
              ] })
            ] }) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "home.services.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "What We Offer",
              title: "Our",
              titleHighlight: "Services",
              description: "Five core services built around the needs of B.Tech students — from skill-building to career placement."
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: SERVICES.map(({ icon: Icon, title, description, href }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 0.08, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, "data-ocid": `home.service.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { hoverable: true, className: "h-full group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "mb-2", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "mb-4", children: description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-smooth", children: [
              "Learn More ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            ] })
          ] }) }) }, title)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: statsRef,
        className: "py-20",
        "data-ocid": "home.stats.section",
        style: {
          background: "linear-gradient(135deg, oklch(0.22 0.16 265) 0%, oklch(0.32 0.18 265) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(FadeIn, { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-sm font-medium uppercase tracking-widest mb-2", children: "Our Impact" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold font-display text-white", children: "Numbers That Speak for Themselves" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: STAT_TARGETS.map(({ target, suffix, label, icon: Icon }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            AnimatedStat,
            {
              target,
              suffix,
              label,
              icon: Icon,
              trigger: statsInView
            }
          ) }, label)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 section-alt", "data-ocid": "home.courses.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionTitle,
          {
            eyebrow: "Trending Now",
            title: "Popular",
            titleHighlight: "Courses",
            align: "left",
            className: "mb-0"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "md",
            "data-ocid": "home.all_courses.button",
            children: "Learn More Courses →"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5", children: POPULAR_COURSES.map((course, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 0.08, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          hoverable: true,
          padding: "sm",
          "data-ocid": `home.course.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-32 gradient-hero rounded-lg mb-4 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-white/80" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: course.level === "Beginner" ? "success" : course.level === "Intermediate" ? "primary" : "warning",
                className: "mb-2",
                children: course.level
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base mb-1 line-clamp-2", children: course.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground mt-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: course.duration }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                course.enrolled,
                " enrolled"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
                Array.from({ length: 5 }).map((_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: `w-3 h-3 ${j < Math.floor(course.rating) ? "text-yellow-400 fill-yellow-400" : "text-border"}`
                  },
                  j
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: course.rating })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary text-sm", children: [
                "₹",
                course.price.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "primary",
                size: "sm",
                className: "w-full",
                "data-ocid": `home.enroll.button.${i + 1}`,
                children: "Learn More"
              }
            ) })
          ]
        }
      ) }, course.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "home.testimonials.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "Success Stories",
              title: "What Our",
              titleHighlight: "Students Say",
              description: "Real stories from students who transformed their careers with HITL's programs."
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSlider, {}) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 section-alt",
        "data-ocid": "home.placement_partners.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(FadeIn, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Our Placement Partners" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-2xl font-bold font-display text-foreground mb-10", children: "Trusted by Top IT Companies" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center justify-center gap-5 md:gap-8", children: COMPANIES.map((company, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 0.07, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "px-8 py-4 bg-card rounded-xl border border-border text-foreground font-bold text-sm md:text-base hover-lift shadow-sm cursor-default",
              "data-ocid": `home.partner.item.${i + 1}`,
              children: company
            }
          ) }, company)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewsletterSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", "data-ocid": "home.cta.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { narrow: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center gradient-hero rounded-3xl p-12 md:p-16 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-14 h-14 mx-auto mb-4 text-white/80" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold font-display mb-4", children: "Ready to Launch Your IT Career?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-white/80 mb-8 max-w-xl mx-auto", children: "Join 500+ students who chose HITL PVT LTD for their career transformation. Enroll today and get started!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "hero-outline",
            size: "xl",
            "data-ocid": "home.cta_courses.button",
            children: "Browse Courses"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "hero-outline",
            size: "xl",
            "data-ocid": "home.cta_contact.button",
            children: "Contact Us"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "https://hitlpvtltd.com/brochure.pdf",
          download: "HITL_PVT_LTD_Brochure.pdf",
          target: "_blank",
          rel: "noopener noreferrer",
          "data-ocid": "home.brochure.download_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "hero-outline", size: "lg", className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
            "Download Brochure (PDF)"
          ] })
        }
      )
    ] }) }) }) })
  ] });
}
export {
  Home as default
};
