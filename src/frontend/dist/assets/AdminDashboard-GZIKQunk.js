import { j as jsxRuntimeExports, L as Link } from "./index-el7liPCn.js";
import { A as AdminLayout, C as CreditCard } from "./AdminLayout-APITsJXM.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card } from "./Card-ChpAyH2U.js";
import { h as useGetAdminStats, i as useGetPayments } from "./useQueries-GWtg9w1F.js";
import { U as Users } from "./users-Bgy8Xl4t.js";
import { B as BookOpen } from "./book-open-BWmNp98K.js";
import { T as TrendingUp } from "./trending-up-C7EAadIQ.js";
import { A as ArrowRight } from "./arrow-right-C03T8ozL.js";
import { C as Calendar } from "./log-out-n1gw5k2n.js";
import "./shield-zS-Wb4cq.js";
import "./backend-BlxH5ZMr.js";
function StatCard({ label, value, icon: Icon, ocid, trend }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "md", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display gradient-text", children: value }),
      trend && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-chart-5 mt-1 flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }),
        trend
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) })
  ] }) });
}
const QUICK_ACTIONS = [
  {
    label: "Manage Courses",
    href: "/admin/courses",
    icon: BookOpen,
    ocid: "admin.dashboard.courses.link"
  },
  {
    label: "View Students",
    href: "/admin/students",
    icon: Users,
    ocid: "admin.dashboard.students.link"
  },
  {
    label: "View Payments",
    href: "/admin/payments",
    icon: CreditCard,
    ocid: "admin.dashboard.payments.link"
  },
  {
    label: "Workshop Bookings",
    href: "/admin/workshops",
    icon: Calendar,
    ocid: "admin.dashboard.workshops.link"
  }
];
function AdminDashboard() {
  const { data: statsData, isLoading: statsLoading } = useGetAdminStats();
  const { data: paymentsData, isLoading: paymentsLoading } = useGetPayments();
  const stats = statsData;
  const allPayments = paymentsData ?? [];
  const recentPayments = allPayments.slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { activePath: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Welcome back — here's what's happening at HITL" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 space-y-8", children: [
      statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
          "data-ocid": "admin.stats.loading_state",
          children: ["s1", "s2", "s3", "s4"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded w-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 bg-muted rounded w-3/4" })
          ] }) }, key))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Students",
            value: stats ? String(stats.totalStudents) : "—",
            icon: Users,
            ocid: "admin.stats.students.card",
            trend: "+12% this month"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Revenue",
            value: stats ? `₹${Number(stats.totalRevenue).toLocaleString("en-IN")}` : "—",
            icon: CreditCard,
            ocid: "admin.stats.revenue.card",
            trend: "+8% this month"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Courses",
            value: stats ? String(stats.totalCourses) : "—",
            icon: BookOpen,
            ocid: "admin.stats.courses.card"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Active Enrollments",
            value: stats ? String(stats.activeEnrollments) : "—",
            icon: TrendingUp,
            ocid: "admin.stats.enrollments.card"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold font-display text-foreground", children: "Recent Transactions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/admin/payments",
              className: "text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-smooth",
              "data-ocid": "admin.dashboard.view_all_payments.link",
              children: [
                "View all ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "sm", children: paymentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-4 py-6 text-center text-muted-foreground text-sm",
            "data-ocid": "admin.recent_payments.loading_state",
            children: "Loading transactions…"
          }
        ) : recentPayments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-4 py-8 text-center text-muted-foreground text-sm",
            "data-ocid": "admin.recent_payments.empty_state",
            children: "No transactions yet."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide", children: "Payment ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide", children: "Course" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide text-right", children: "Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide", children: "Date" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: recentPayments.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
              "data-ocid": `admin.dashboard.payment_row.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: [
                  p.id.slice(0, 8),
                  "…"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground max-w-[160px] truncate", children: p.courseId }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-semibold text-foreground", children: [
                  "₹",
                  Number(p.amount).toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: p.status === "success" ? "success" : p.status === "pending" ? "warning" : "danger",
                    children: String(p.status).charAt(0).toUpperCase() + String(p.status).slice(1)
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: new Date(p.createdAt).toLocaleDateString("en-IN") })
              ]
            },
            p.id
          )) })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold font-display text-foreground mb-4", children: "Quick Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: QUICK_ACTIONS.map(({ label, href, icon: Icon, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 flex flex-col items-center gap-2 text-center hover:border-primary/40 hover:bg-primary/5 transition-smooth group cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:gradient-primary transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary group-hover:text-white transition-smooth" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground leading-tight", children: label })
        ] }) }, href)) })
      ] })
    ] })
  ] }) });
}
export {
  AdminDashboard as default
};
