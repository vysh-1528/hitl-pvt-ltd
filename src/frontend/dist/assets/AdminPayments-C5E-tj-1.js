import { r as reactExports, j as jsxRuntimeExports } from "./index-el7liPCn.js";
import { A as AdminLayout, C as CreditCard } from "./AdminLayout-APITsJXM.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card } from "./Card-ChpAyH2U.js";
import { i as useGetPayments } from "./useQueries-GWtg9w1F.js";
import { T as TrendingUp } from "./trending-up-C7EAadIQ.js";
import "./shield-zS-Wb4cq.js";
import "./book-open-BWmNp98K.js";
import "./users-Bgy8Xl4t.js";
import "./log-out-n1gw5k2n.js";
import "./backend-BlxH5ZMr.js";
const STATUS_TABS = [
  { label: "All", value: "all" },
  { label: "Successful", value: "success" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" }
];
function AdminPayments() {
  const { data, isLoading } = useGetPayments();
  const payments = data ?? [];
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const filtered = reactExports.useMemo(
    () => statusFilter === "all" ? payments : payments.filter((p) => p.status === statusFilter),
    [payments, statusFilter]
  );
  const totalRevenue = reactExports.useMemo(
    () => payments.filter((p) => p.status === "success").reduce((sum, p) => sum + Number(p.amount), 0),
    [payments]
  );
  const successCount = payments.filter((p) => p.status === "success").length;
  const pendingCount = payments.filter((p) => p.status === "pending").length;
  const failedCount = payments.filter((p) => p.status === "failed").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { activePath: "/admin/payments", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.payments.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Payments" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        payments.length,
        " total transaction",
        payments.length !== 1 ? "s" : ""
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "md", "data-ocid": "admin.payments.revenue.card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: "Total Revenue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-bold font-display gradient-text", children: [
              "₹",
              totalRevenue.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "md", "data-ocid": "admin.payments.success.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: "Successful" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-chart-5", children: successCount })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "md", "data-ocid": "admin.payments.pending.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: "Pending" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-chart-1", children: pendingCount })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "md", "data-ocid": "admin.payments.failed.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: "Failed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-destructive", children: failedCount })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 border border-border rounded-lg p-1 w-fit bg-muted/30", children: STATUS_TABS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setStatusFilter(value),
          className: `px-4 py-1.5 rounded-md text-sm font-medium transition-smooth ${statusFilter === value ? "gradient-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-card"}`,
          "data-ocid": `admin.payments.filter.${value}.tab`,
          children: label
        },
        value
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-8 text-center text-muted-foreground text-sm",
          "data-ocid": "admin.payments.loading_state",
          children: "Loading transactions…"
        }
      ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-4 py-10 text-center",
          "data-ocid": "admin.payments.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No transactions found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: statusFilter !== "all" ? `No ${statusFilter} transactions yet.` : "No payments recorded yet." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border text-left", children: [
          "Payment ID",
          "Course",
          "Student",
          "Amount",
          "Status",
          "Date"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: `px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide${h === "Amount" ? " text-right" : ""}`,
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
            "data-ocid": `admin.payments.row.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: [
                p.id.slice(0, 10),
                "…"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground max-w-[160px] truncate", children: p.courseId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground max-w-[120px] truncate", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("code", { className: "text-xs font-mono bg-muted px-1.5 py-0.5 rounded", children: [
                p.studentId.slice(0, 8),
                "…"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-bold text-foreground", children: [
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
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: new Date(p.createdAt).toLocaleDateString("en-IN") })
            ]
          },
          p.id
        )) })
      ] }) }) })
    ] })
  ] }) });
}
export {
  AdminPayments as default
};
