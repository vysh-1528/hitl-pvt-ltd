import { c as createLucideIcon, a as useAuth, r as reactExports, j as jsxRuntimeExports, B as Button, X, q as Menu, p as LayoutDashboard, L as Link, e as cn } from "./index-el7liPCn.js";
import { S as Shield } from "./shield-zS-Wb4cq.js";
import { B as BookOpen } from "./book-open-BWmNp98K.js";
import { U as Users } from "./users-Bgy8Xl4t.js";
import { C as Calendar, L as LogOut } from "./log-out-n1gw5k2n.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    ocid: "admin.nav.dashboard.link"
  },
  {
    label: "Courses",
    href: "/admin/courses",
    icon: BookOpen,
    ocid: "admin.nav.courses.link"
  },
  {
    label: "Students",
    href: "/admin/students",
    icon: Users,
    ocid: "admin.nav.students.link"
  },
  {
    label: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
    ocid: "admin.nav.payments.link"
  },
  {
    label: "Workshops",
    href: "/admin/workshops",
    icon: Calendar,
    ocid: "admin.nav.workshops.link"
  }
];
function AdminLayout({ children, activePath }) {
  const { isAuthenticated, isLoading, login, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = reactExports.useState(false);
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-sm w-full bg-card border border-border rounded-2xl p-10 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mb-2", children: "Admin Access" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Please log in with your Internet Identity to access the HITL Admin Panel." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "primary",
          size: "lg",
          className: "w-full",
          disabled: isLoading,
          onClick: () => login(),
          "data-ocid": "admin.login.primary_button",
          children: isLoading ? "Logging in…" : "Login to Admin"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Secured by Internet Identity" })
    ] }) });
  }
  const SidebarContent = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-5 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold font-display text-foreground text-sm leading-tight", children: "HITL Admin" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "nav",
      {
        className: "flex-1 px-3 py-4 space-y-0.5",
        "aria-label": "Admin navigation",
        children: NAV_ITEMS.map(({ label, href, icon: Icon, ocid }) => {
          const isActive = activePath === href;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: href,
              "data-ocid": ocid,
              onClick: () => setSidebarOpen(false),
              className: cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                isActive ? "gradient-primary text-white shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 flex-shrink-0" }),
                label
              ]
            },
            href
          );
        })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-4 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => logout(),
        "data-ocid": "admin.logout.button",
        className: "flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 flex-shrink-0" }),
          "Logout"
        ]
      }
    ) })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:flex flex-col w-56 flex-shrink-0 bg-card border-r border-border sticky top-0 h-screen overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarContent, {}) }),
    sidebarOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-40 lg:hidden", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 bg-foreground/20",
          role: "button",
          tabIndex: 0,
          "aria-label": "Close sidebar",
          onClick: () => setSidebarOpen(false),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " " || e.key === "Escape")
              setSidebarOpen(false);
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "absolute left-0 top-0 h-full w-56 bg-card border-r border-border z-50 flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarContent, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "lg:hidden bg-card border-b border-border px-4 py-3 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSidebarOpen(true),
            "aria-label": "Open menu",
            className: "p-2 rounded-lg hover:bg-muted transition-smooth",
            "data-ocid": "admin.mobile_menu.toggle",
            children: sidebarOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5 text-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5 text-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold font-display text-foreground text-sm", children: "HITL Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children })
    ] })
  ] });
}
export {
  AdminLayout as A,
  CreditCard as C
};
