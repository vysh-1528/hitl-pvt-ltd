import { c as createLucideIcon, a as useAuth, j as jsxRuntimeExports, n as useInternetIdentity, G as GraduationCap, o as useQueryClient, r as reactExports, C as Container, L as Link, B as Button, u as ue, p as LayoutDashboard, E as ExternalLink } from "./index-el7liPCn.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { L as LoaderCircle, S as Skeleton } from "./skeleton-CZFYVICn.js";
import { e as useGetStudentProfile, f as useGetEnrollments, g as useUpsertStudentProfile } from "./useQueries-GWtg9w1F.js";
import { m as motion } from "./proxy-DdKEgV_P.js";
import { B as BookOpen } from "./book-open-BWmNp98K.js";
import { A as Award } from "./award-BqOIMhBe.js";
import { L as LogOut, C as Calendar } from "./log-out-n1gw5k2n.js";
import { C as ChevronRight } from "./chevron-right-B2vWDKG9.js";
import { A as ArrowRight } from "./arrow-right-C03T8ozL.js";
import { D as Download } from "./download-BQvfM79X.js";
import { C as CircleCheckBig } from "./circle-check-big-CCw_M12A.js";
import "./backend-BlxH5ZMr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M12 12h.01", key: "1mp3jc" }],
  ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
  ["path", { d: "M22 13a18.15 18.15 0 0 1-20 0", key: "12hx5q" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const BriefcaseBusiness = createLucideIcon("briefcase-business", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$2);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const STATIC_NOTIFICATIONS = [
  {
    id: 1,
    title: "Course Enrolled Successfully",
    message: "You have been successfully enrolled in Full Stack Java Development. Start learning today!",
    timestamp: "2 hours ago",
    read: false,
    type: "success"
  },
  {
    id: 2,
    title: "New Course Material Available",
    message: "Chapter 4: Advanced React Hooks has been added to your Full Stack Java Development course.",
    timestamp: "1 day ago",
    read: false,
    type: "info"
  },
  {
    id: 3,
    title: "Assignment Due Reminder",
    message: "Your Data Structures assignment is due in 2 days. Complete it to maintain your progress.",
    timestamp: "2 days ago",
    read: true,
    type: "warning"
  },
  {
    id: 4,
    title: "Placement Drive Notification",
    message: "TCS is conducting a placement drive on 25th April 2026 for B.Tech students. Register now!",
    timestamp: "3 days ago",
    read: true,
    type: "alert"
  },
  {
    id: 5,
    title: "Workshop Registration Confirmed",
    message: "Your registration for the Cloud Computing Workshop on 30th April 2026 is confirmed.",
    timestamp: "5 days ago",
    read: true,
    type: "success"
  }
];
const TABS = [
  {
    id: "overview",
    label: "Overview",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-4 w-4" })
  },
  {
    id: "courses",
    label: "My Courses",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" })
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4" })
  }
];
function LoginScreen() {
  const { isInitializing, isLoggingIn } = useInternetIdentity();
  const { login } = useAuth();
  const isDisabled = isInitializing || isLoggingIn;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 },
      className: "w-full max-w-md",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "gradient-hero rounded-2xl p-8 text-center shadow-2xl",
            "data-ocid": "dashboard.login.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-white/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-8 w-8 text-white" }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-white mb-2", children: "Welcome to HITL PVT LTD" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mb-8 text-sm leading-relaxed", children: "Sign in with Internet Identity to access your student dashboard, track your enrolled courses, and manage your learning journey." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "dashboard.login_button",
                  onClick: () => login(),
                  disabled: isDisabled,
                  className: "w-full bg-white text-primary font-semibold py-3 px-6 rounded-xl hover:bg-white/90 transition-smooth disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md",
                  children: isInitializing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                    "Initializing…"
                  ] }) : isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                    "Logging in…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4" }),
                    "Login with Internet Identity"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-white/60 text-xs", children: "Secure, passwordless authentication powered by the Internet Computer." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mt-6", children: [
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }),
            label: "50+ Courses"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5 text-primary" }),
            label: "Certificates"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BriefcaseBusiness, { className: "h-5 w-5 text-primary" }),
            label: "Placement Help"
          }
        ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 + i * 0.1 },
            className: "bg-card border border-border rounded-xl p-4 text-center hover-lift",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-2", children: item.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: item.label })
            ]
          },
          item.label
        )) })
      ]
    }
  ) });
}
function ProgressBar({ value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-muted rounded-full h-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { width: 0 },
      animate: { width: `${value}%` },
      transition: { duration: 0.8, ease: "easeOut" },
      className: "h-2 rounded-full gradient-primary"
    }
  ) });
}
function OverviewTab({
  profile,
  enrollments,
  isProfileLoading,
  onEditProfile
}) {
  const completed = enrollments.filter((e) => e.progress === 100).length;
  const inProgress = enrollments.filter(
    (e) => e.progress > 0 && e.progress < 100
  ).length;
  const avgProgress = enrollments.length > 0 ? Math.round(
    enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length
  ) : 0;
  const stats = [
    {
      label: "Enrolled Courses",
      value: enrollments.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" })
    },
    {
      label: "Completed",
      value: completed,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5 text-green-600" })
    },
    {
      label: "In Progress",
      value: inProgress,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-5 w-5 text-yellow-600" })
    },
    {
      label: "Avg. Progress",
      value: `${avgProgress}%`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-5 w-5 text-purple-600" })
    }
  ];
  const quickLinks = [
    {
      label: "Browse Courses",
      href: "/courses",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" })
    },
    {
      label: "View Projects",
      href: "/projects",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-4 w-4" })
    },
    {
      label: "Find Internships",
      href: "/internships",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BriefcaseBusiness, { className: "h-4 w-4" })
    },
    {
      label: "Workshops",
      href: "/workshops",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4" })
    },
    {
      label: "Placement Assistance",
      href: "/placement",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-4 w-4" })
    },
    {
      label: "Contact Support",
      href: "/contact",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-4 w-4" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        className: "bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full gradient-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-8 w-8 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: isProfileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-56" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold font-display text-foreground truncate", children: (profile == null ? void 0 : profile.name) || "Student" }),
            (profile == null ? void 0 : profile.email) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: profile.email }),
            (profile == null ? void 0 : profile.college) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: profile.college })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "dashboard.overview.edit_profile_button",
              variant: "secondary",
              size: "sm",
              onClick: onEditProfile,
              className: "shrink-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Edit Profile"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: i * 0.08 },
        className: "bg-card border border-border rounded-xl p-4 hover-lift text-center",
        "data-ocid": `dashboard.overview.stat.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-2", children: stat.icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: stat.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: stat.label })
        ]
      },
      stat.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.32 },
        className: "bg-card border border-border rounded-2xl p-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground mb-4", children: "Quick Links" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3", children: quickLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: link.href,
              "data-ocid": "dashboard.overview.quick_link",
              className: "flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-smooth group",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: link.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground group-hover:text-primary transition-colors flex-1", children: link.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" })
              ]
            },
            link.href
          )) })
        ]
      }
    )
  ] });
}
function CoursesTab({ enrollments, isLoading }) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-5 space-y-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32" })
        ]
      },
      i
    )) });
  }
  if (enrollments.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        "data-ocid": "dashboard.courses.empty_state",
        className: "bg-card border border-border rounded-2xl p-12 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold font-display text-foreground mb-2", children: "No Courses Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs mx-auto", children: "You haven't enrolled in any courses yet. Explore our catalog and start your learning journey!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", "data-ocid": "dashboard.courses.browse_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "primary", size: "md", className: "inline-flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" }),
            "Browse Courses",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: enrollments.map((enrollment, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      "data-ocid": `dashboard.courses.item.${i + 1}`,
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: i * 0.08 },
      className: "bg-card border border-border rounded-xl p-5 hover-lift",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground text-sm leading-snug min-w-0 truncate", children: enrollment.courseTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: enrollment.progress === 100 ? "success" : "primary",
              className: "shrink-0 text-xs",
              children: enrollment.progress === 100 ? "Completed" : "In Progress"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Progress" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-primary", children: [
              enrollment.progress,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: enrollment.progress })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": `dashboard.courses.continue_button.${i + 1}`,
              variant: "outline",
              size: "sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3 w-3 mr-1.5" }),
                "Continue Learning"
              ]
            }
          ),
          enrollment.progress === 100 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": `dashboard.courses.certificate_button.${i + 1}`,
              variant: "primary",
              size: "sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3 mr-1.5" }),
                "Download Certificate"
              ]
            }
          )
        ] })
      ]
    },
    enrollment.id
  )) });
}
function NotificationsTab() {
  const [notifications, setNotifications] = reactExports.useState(STATIC_NOTIFICATIONS);
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    ue.success("All notifications marked as read");
  };
  const markRead = (id) => {
    setNotifications(
      (prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n)
    );
  };
  const unreadCount = notifications.filter((n) => !n.read).length;
  const typeIcons = {
    success: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-green-500 shrink-0" }),
    info: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-4 w-4 text-blue-500 shrink-0" }),
    warning: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-yellow-500 shrink-0" }),
    alert: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-red-500 shrink-0" })
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground", children: "Notifications" }),
        unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center justify-center h-5 px-2 rounded-full bg-primary text-white text-xs font-bold", children: [
          unreadCount,
          " new"
        ] })
      ] }),
      unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "dashboard.notifications.mark_all_read_button",
          onClick: markAllRead,
          className: "text-xs font-medium text-primary hover:text-accent transition-colors",
          children: "Mark all read"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: notifications.map((notif, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "data-ocid": `dashboard.notifications.item.${i + 1}`,
        initial: { opacity: 0, x: -12 },
        animate: { opacity: 1, x: 0 },
        transition: { delay: i * 0.07 },
        onClick: () => markRead(notif.id),
        className: `bg-card border rounded-xl p-4 cursor-pointer transition-smooth hover:border-primary/30 hover:shadow-sm ${!notif.read ? "border-primary/25 bg-primary/5" : "border-border"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          typeIcons[notif.type],
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: `text-sm font-medium truncate ${!notif.read ? "text-foreground" : "text-muted-foreground"}`,
                  children: notif.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground whitespace-nowrap shrink-0", children: notif.timestamp })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2", children: notif.message })
          ] }),
          !notif.read && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" })
        ] })
      },
      notif.id
    )) })
  ] });
}
function ProfileEditModal({ profile, onClose }) {
  const upsertProfile = useUpsertStudentProfile();
  const [name, setName] = reactExports.useState((profile == null ? void 0 : profile.name) || "");
  const [phone, setPhone] = reactExports.useState((profile == null ? void 0 : profile.phone) || "");
  const [college, setCollege] = reactExports.useState((profile == null ? void 0 : profile.college) || "");
  const [branch, setBranch] = reactExports.useState((profile == null ? void 0 : profile.branch) || "");
  const [year, setYear] = reactExports.useState((profile == null ? void 0 : profile.year) || "");
  const handleSave = () => {
    upsertProfile.mutate(
      { name, phone, college, branch, year },
      {
        onSuccess: () => {
          ue.success("Profile updated successfully!");
          onClose();
        },
        onError: () => ue.error("Failed to update profile. Please try again.")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm",
      "data-ocid": "dashboard.profile_modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.95 },
          className: "bg-card border border-border rounded-2xl p-6 w-full max-w-md shadow-xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold font-display text-foreground", children: "Edit Profile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "dashboard.profile_modal.close_button",
                  onClick: onClose,
                  "aria-label": "Close modal",
                  className: "h-8 w-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground",
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "profile-name",
                    className: "text-xs font-medium text-muted-foreground block mb-1.5",
                    children: "Full Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "profile-name",
                    "data-ocid": "dashboard.profile_modal.name_input",
                    type: "text",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: "Enter your full name",
                    className: "w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "profile-phone",
                    className: "text-xs font-medium text-muted-foreground block mb-1.5",
                    children: "Phone Number"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "profile-phone",
                    "data-ocid": "dashboard.profile_modal.phone_input",
                    type: "tel",
                    value: phone,
                    onChange: (e) => setPhone(e.target.value),
                    placeholder: "Enter your phone number",
                    className: "w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "profile-college",
                    className: "text-xs font-medium text-muted-foreground block mb-1.5",
                    children: "College"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "profile-college",
                    "data-ocid": "dashboard.profile_modal.college_input",
                    type: "text",
                    value: college,
                    onChange: (e) => setCollege(e.target.value),
                    placeholder: "Enter your college name",
                    className: "w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "profile-branch",
                      className: "text-xs font-medium text-muted-foreground block mb-1.5",
                      children: "Branch"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "profile-branch",
                      "data-ocid": "dashboard.profile_modal.branch_input",
                      type: "text",
                      value: branch,
                      onChange: (e) => setBranch(e.target.value),
                      placeholder: "e.g. CSE",
                      className: "w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "profile-year",
                      className: "text-xs font-medium text-muted-foreground block mb-1.5",
                      children: "Year"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "profile-year",
                      "data-ocid": "dashboard.profile_modal.year_select",
                      value: year,
                      onChange: (e) => setYear(e.target.value),
                      className: "w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "1st Year", children: "1st Year" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "2nd Year", children: "2nd Year" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "3rd Year", children: "3rd Year" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "4th Year", children: "4th Year" })
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "dashboard.profile_modal.cancel_button",
                  variant: "secondary",
                  size: "md",
                  className: "flex-1",
                  onClick: onClose,
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  "data-ocid": "dashboard.profile_modal.save_button",
                  variant: "primary",
                  size: "md",
                  className: "flex-1",
                  onClick: handleSave,
                  disabled: upsertProfile.isPending || !name.trim(),
                  children: [
                    upsertProfile.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4 mr-1.5" }),
                    "Save Changes"
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function AuthenticatedDashboard() {
  var _a;
  const { identity, logout } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = reactExports.useState("overview");
  const [showProfileModal, setShowProfileModal] = reactExports.useState(false);
  const { data: profileRaw, isLoading: isProfileLoading } = useGetStudentProfile();
  const { data: enrollmentsRaw, isLoading: isEnrollmentsLoading } = useGetEnrollments();
  const profile = profileRaw;
  const enrollments = enrollmentsRaw ?? [];
  const principalShort = identity ? `${identity.getPrincipal().toString().slice(0, 10)}…` : "";
  const handleLogout = () => {
    logout();
    queryClient.clear();
    ue.success("Logged out successfully");
  };
  const unreadCount = STATIC_NOTIFICATIONS.filter((n) => !n.read).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border sticky top-0 z-40 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-16 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg gradient-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-5 w-5 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold font-display text-foreground hidden sm:block text-sm", children: "HITL PVT LTD" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full gradient-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate max-w-[140px]", children: isProfileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-24 inline-block" }) : (profile == null ? void 0 : profile.name) || principalShort }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Student" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "dashboard.header.notifications_button",
                onClick: () => setActiveTab("notifications"),
                "aria-label": "View notifications",
                className: "relative h-9 w-9 rounded-lg flex items-center justify-center hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-5 w-5" }),
                  unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "dashboard.logout_button",
                variant: "secondary",
                size: "sm",
                onClick: handleLogout,
                className: "gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Logout" })
                ]
              }
            )
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden md:flex flex-col w-52 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "bg-card border border-border rounded-2xl p-3 sticky top-[84px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground px-3 mb-2 uppercase tracking-wide", children: "Navigation" }),
            TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `dashboard.sidebar.${tab.id}_tab`,
                onClick: () => setActiveTab(tab.id),
                className: `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth ${activeTab === tab.id ? "gradient-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
                children: [
                  tab.icon,
                  tab.label,
                  tab.id === "notifications" && unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `ml-auto h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold ${activeTab === "notifications" ? "bg-white text-primary" : "bg-primary text-white"}`,
                      children: unreadCount
                    }
                  )
                ]
              },
              tab.id
            ))
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: -8 },
                animate: { opacity: 1, y: 0 },
                className: "mb-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground", children: [
                    "Welcome back,",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: isProfileLoading ? "Student" : ((_a = profile == null ? void 0 : profile.name) == null ? void 0 : _a.split(" ")[0]) || "Student" }),
                    " ",
                    "👋"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Track your progress and manage your learning from here." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "md:hidden flex gap-1 bg-card border border-border rounded-xl p-1 mb-5",
                "data-ocid": "dashboard.mobile_tabs",
                children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `dashboard.mobile.${tab.id}_tab`,
                    onClick: () => setActiveTab(tab.id),
                    className: `flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition-smooth ${activeTab === tab.id ? "gradient-primary text-white" : "text-muted-foreground hover:text-foreground"}`,
                    children: [
                      tab.icon,
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden xs:inline", children: tab.label }),
                      tab.id === "notifications" && unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `h-4 w-4 rounded-full flex items-center justify-center text-xs font-bold ${activeTab === "notifications" ? "bg-white text-primary" : "bg-primary text-white"}`,
                          children: unreadCount
                        }
                      )
                    ]
                  },
                  tab.id
                ))
              }
            ),
            activeTab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              OverviewTab,
              {
                profile,
                enrollments,
                isProfileLoading,
                onEditProfile: () => setShowProfileModal(true)
              }
            ),
            activeTab === "courses" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              CoursesTab,
              {
                enrollments,
                isLoading: isEnrollmentsLoading
              }
            ),
            activeTab === "notifications" && /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationsTab, {})
          ] })
        ] }),
        showProfileModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProfileEditModal,
          {
            profile,
            onClose: () => setShowProfileModal(false)
          }
        )
      ]
    }
  );
}
function Dashboard() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginScreen, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthenticatedDashboard, {});
}
export {
  Dashboard as default
};
