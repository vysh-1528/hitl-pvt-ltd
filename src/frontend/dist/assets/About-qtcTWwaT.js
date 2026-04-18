import { c as createLucideIcon, j as jsxRuntimeExports, C as Container, M as MapPin, G as GraduationCap, r as reactExports } from "./index-el7liPCn.js";
import { C as Card, a as CardTitle, b as CardDescription } from "./Card-ChpAyH2U.js";
import { S as SectionTitle } from "./SectionTitle-D8I--ntQ.js";
import { B as Building2 } from "./building-2-BG-gNjol.js";
import { U as Users } from "./users-Bgy8Xl4t.js";
import { T as TrendingUp } from "./trending-up-C7EAadIQ.js";
import { S as Star } from "./star-BSzYFSv9.js";
import { B as Briefcase } from "./briefcase-Bq-CKr4P.js";
import { B as BookOpen } from "./book-open-BWmNp98K.js";
import { C as CircleCheckBig } from "./circle-check-big-CCw_M12A.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode);
function useFadeIn(threshold = 0.15) {
  const ref = reactExports.useRef(null);
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}
const TIMELINE = [
  {
    year: "2023",
    label: "Founded",
    description: "Company established by Abdul Khaiser with a vision to bridge the gap between academics and the IT industry."
  },
  {
    year: "2023 Q3",
    label: "First Batch",
    description: "Launched the first programming batch with 50 students, offering Full Stack Java and Python courses."
  },
  {
    year: "2024 Q1",
    label: "Expansion",
    description: "Added internship programs and B.Tech mini/major project guidance, partnering with engineering colleges."
  },
  {
    year: "2024 Q3",
    label: "Milestones",
    description: "Reached 500+ students trained and 100+ successful placements in top IT companies across Hyderabad."
  }
];
const CORE_VALUES = [
  {
    icon: Star,
    title: "Quality Education",
    description: "Every course is crafted by industry professionals to ensure relevance, depth, and practical applicability."
  },
  {
    icon: Briefcase,
    title: "Industry Focus",
    description: "Curriculum aligned with real company requirements — we teach what employers actually need on day one."
  },
  {
    icon: Lightbulb,
    title: "Practical Learning",
    description: "Hands-on projects, live coding sessions, and real-world case studies replace dry, textbook-only theory."
  },
  {
    icon: Heart,
    title: "Career Support",
    description: "From resume building to mock interviews and placement drives, we support students every step of the way."
  }
];
const STATS = [
  { value: "2023", label: "Founded", icon: Building2 },
  { value: "500+", label: "Students Trained", icon: Users },
  { value: "50+", label: "Courses Offered", icon: GraduationCap },
  { value: "100+", label: "Placements", icon: TrendingUp }
];
function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = ""
}) {
  const { ref, visible } = useFadeIn();
  const transforms = {
    up: "translateY(28px)",
    left: "translateX(-28px)",
    right: "translateX(28px)",
    none: "none"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className,
      style: {
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[direction],
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`
      },
      children
    }
  );
}
function TimelineItem({
  item,
  index
}) {
  const isEven = index % 2 === 0;
  return (
    /* Desktop: alternating left/right; Mobile: always left-aligned */
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `about.timeline.item.${index + 1}`,
        className: "relative flex flex-col md:flex-row items-center md:justify-center gap-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `hidden md:flex md:w-5/12 ${isEven ? "justify-end pr-8" : "justify-start pl-8 order-last"}`,
              children: [
                isEven && /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "right", delay: index * 120, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6 shadow-sm max-w-xs hover-lift", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary mb-1", children: item.year }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold font-display text-foreground mb-2", children: item.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: item.description })
                ] }) }),
                !isEven && /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "left", delay: index * 120, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6 shadow-sm max-w-xs hover-lift", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary mb-1", children: item.year }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold font-display text-foreground mb-2", children: item.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: item.description })
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex items-center justify-center w-10 h-10 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 gradient-primary rounded-full flex items-center justify-center shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-white" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `md:w-5/12 ${isEven ? "hidden md:block pl-8" : "hidden md:block pr-8"}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden w-full ml-4 pl-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", delay: index * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary mb-1", children: item.year }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold font-display text-foreground mb-2", children: item.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: item.description })
          ] }) }) })
        ]
      }
    )
  );
}
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "about.hero.section",
        className: "relative overflow-hidden gradient-hero py-20 md:py-28",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(FadeIn, { direction: "up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-white" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-sm font-medium", children: "HITL PVT LTD — Est. 2023" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white mb-4 leading-tight", children: "About Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-white/80 leading-relaxed", children: "Learn About Our Mission & Journey" })
          ] }) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "about.intro.section", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(FadeIn, { direction: "left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "gradient-text text-sm font-semibold uppercase tracking-widest mb-3", children: "Who We Are" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl md:text-4xl font-bold font-display text-foreground mb-5 leading-tight", children: [
          "Empowering the Next Generation of",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "IT Professionals" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-muted-foreground leading-relaxed", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "HITL PVT LTD" }),
            " was founded in 2023 by",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Abdul Khaiser" }),
            " — a software engineer with a decade of industry experience and a passion for education. Headquartered in",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "BN Reddy, Hyderabad, Ranga Reddy" }),
            ", we saw that engineering graduates were leaving college with degrees but without practical, job-ready skills."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "We started small: a single batch of B.Tech students, real projects, and real mentors. Today, we offer comprehensive B.Tech project guidance (mini & major), online programming courses, structured internship programs, placement assistance, and workshop programs delivered directly to engineering colleges." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Our mission is simple — bridge the gap between academia and industry, one student at a time." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-6 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          "BN Reddy, Hyderabad, Ranga Reddy, Telangana"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "right", delay: 150, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: STATS.map(({ value, label, icon: Icon }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `about.stat.item.${i + 1}`,
          className: "bg-card border border-border rounded-2xl p-6 text-center hover-lift",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 gradient-primary rounded-xl flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display gradient-text", children: value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: label })
          ]
        },
        label
      )) }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "about.mission.section", className: "py-20 section-alt", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "Our Purpose",
          title: "Mission &",
          titleHighlight: "Vision"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "left", delay: 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "about.mission.card",
            className: "bg-card border-2 border-primary/20 rounded-2xl p-8 hover-lift h-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-6 h-6 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-display text-foreground mb-3", children: "Our Mission" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Empowering students with industry-ready skills through hands-on learning — combining real projects, expert mentors, and practical curricula that employers actually value." })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "right", delay: 150, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "about.vision.card",
            className: "bg-card border-2 border-primary/20 rounded-2xl p-8 hover-lift h-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-6 h-6 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-display text-foreground mb-3", children: "Our Vision" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "To be the leading ed-tech company in Hyderabad — creating job-ready graduates, empowering 10,000+ careers by 2030, and setting the standard for practical IT education." })
            ]
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "about.timeline.section",
        className: "py-20 bg-background overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "Our Journey",
              title: "From Dream to",
              titleHighlight: "Reality"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-3xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent -translate-x-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8 md:space-y-10", children: TIMELINE.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(TimelineItem, { item, index }, item.year)) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "about.founder.section", className: "py-20 section-alt", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "Leadership",
          title: "Meet Our",
          titleHighlight: "Founder"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", delay: 100, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "about.founder.card",
          className: "bg-card border-l-4 border-primary rounded-2xl p-8 shadow-md hover-lift",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center sm:items-start gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center text-white font-bold text-3xl font-display shadow-md", children: "A" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold font-display text-foreground mb-1", children: "Abdul Khaiser" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-semibold text-sm mb-1", children: "Founder & Director" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center sm:justify-start gap-1 text-muted-foreground text-xs mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                "BN Reddy, Hyderabad"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Passionate educator and software engineer with 10+ years of industry experience, dedicated to bridging the gap between academics and industry. Abdul founded HITL PVT LTD with the belief that every engineering student deserves access to quality, practical IT education — regardless of their college tier." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-4 justify-center sm:justify-start", children: [
                "Software Engineering",
                "Education",
                "Mentorship",
                "10+ Years Experience"
              ].map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full",
                  children: tag
                },
                tag
              )) })
            ] })
          ] })
        }
      ) }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "about.values.section", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "What We Stand For",
          title: "Our Core",
          titleHighlight: "Values"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: CORE_VALUES.map(({ icon: Icon, title, description }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FadeIn,
        {
          direction: "up",
          delay: i * 100,
          className: "h-full",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              "data-ocid": `about.value.item.${i + 1}`,
              accented: true,
              padding: "lg",
              hoverable: true,
              className: "h-full",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "mb-2", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: description })
              ]
            }
          )
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "about.cta.section", className: "py-16 gradient-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-white/80 mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold font-display text-white mb-3", children: "Ready to Start Your Journey?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mb-6 max-w-md mx-auto", children: "Join 500+ students who have already transformed their careers with HITL PVT LTD." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "/courses",
            "data-ocid": "about.cta.primary_button",
            className: "inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-smooth shadow-md",
            children: "Explore Courses"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "/contact",
            "data-ocid": "about.cta.secondary_button",
            className: "inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/25 transition-smooth",
            children: "Contact Us"
          }
        )
      ] })
    ] }) }) }) })
  ] });
}
export {
  About as default
};
