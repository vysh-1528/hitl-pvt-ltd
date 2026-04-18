import { r as reactExports, j as jsxRuntimeExports, B as Button, u as ue } from "./index-el7liPCn.js";
import { A as AdminLayout } from "./AdminLayout-APITsJXM.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card } from "./Card-ChpAyH2U.js";
import { n as useGetWorkshopBookings, o as useUpdateWorkshopBookingStatus } from "./useQueries-GWtg9w1F.js";
import { C as Calendar } from "./log-out-n1gw5k2n.js";
import "./shield-zS-Wb4cq.js";
import "./book-open-BWmNp98K.js";
import "./users-Bgy8Xl4t.js";
import "./backend-BlxH5ZMr.js";
const STATUS_TABS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Cancelled", value: "cancelled" }
];
function AdminWorkshops() {
  const { data, isLoading } = useGetWorkshopBookings();
  const updateStatus = useUpdateWorkshopBookingStatus();
  const bookings = data ?? [];
  const [filter, setFilter] = reactExports.useState("all");
  const [updatingId, setUpdatingId] = reactExports.useState(null);
  const filtered = reactExports.useMemo(
    () => filter === "all" ? bookings : bookings.filter((b) => b.status === filter),
    [bookings, filter]
  );
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const confirmedCount = bookings.filter(
    (b) => b.status === "confirmed"
  ).length;
  const handleUpdateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await updateStatus.mutateAsync({ id, status });
      ue.success(
        `Booking ${status === "confirmed" ? "confirmed" : "cancelled"} successfully`
      );
    } catch {
      ue.error("Failed to update booking status.");
    } finally {
      setUpdatingId(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { activePath: "/admin/workshops", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.workshops.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Workshop Bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        bookings.length,
        " booking",
        bookings.length !== 1 ? "s" : "",
        " •",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-chart-1 font-medium", children: [
          pendingCount,
          " pending"
        ] }),
        " • ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-chart-5 font-medium", children: [
          confirmedCount,
          " confirmed"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 space-y-5", children: [
      pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-chart-1/10 border border-chart-1/30 rounded-xl px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-chart-1 flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-chart-1 font-medium", children: [
          pendingCount,
          " booking",
          pendingCount !== 1 ? "s" : "",
          " awaiting your confirmation"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 border border-border rounded-lg p-1 w-fit bg-muted/30", children: STATUS_TABS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setFilter(value),
          className: `px-4 py-1.5 rounded-md text-sm font-medium transition-smooth ${filter === value ? "gradient-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-card"}`,
          "data-ocid": `admin.workshops.filter.${value}.tab`,
          children: label
        },
        value
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-8 text-center text-muted-foreground text-sm",
          "data-ocid": "admin.workshops.loading_state",
          children: "Loading bookings…"
        }
      ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-4 py-10 text-center",
          "data-ocid": "admin.workshops.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No bookings found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: filter !== "all" ? `No ${filter} bookings.` : "No workshop bookings yet." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border text-left", children: [
          "#",
          "College",
          "Coordinator",
          "Topic",
          "Date",
          "Status",
          "Actions"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((b, i) => {
          const isUpdating = updatingId === b.id;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
              "data-ocid": `admin.workshops.row.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: i + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground max-w-[130px] truncate", children: b.college }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: b.studentName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground max-w-[140px] truncate", children: b.workshopId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: new Date(b.createdAt).toLocaleDateString("en-IN") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: b.status === "confirmed" ? "success" : b.status === "pending" ? "warning" : "danger",
                    children: String(b.status).charAt(0).toUpperCase() + String(b.status).slice(1)
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                  b.status === "pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "primary",
                        size: "sm",
                        disabled: isUpdating,
                        onClick: () => handleUpdateStatus(b.id, "confirmed"),
                        "data-ocid": `admin.workshops.confirm_button.${i + 1}`,
                        children: isUpdating ? "…" : "Confirm"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "secondary",
                        size: "sm",
                        disabled: isUpdating,
                        onClick: () => handleUpdateStatus(b.id, "cancelled"),
                        "data-ocid": `admin.workshops.cancel_button.${i + 1}`,
                        children: "Cancel"
                      }
                    )
                  ] }),
                  b.status === "confirmed" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      disabled: isUpdating,
                      onClick: () => handleUpdateStatus(b.id, "cancelled"),
                      "data-ocid": `admin.workshops.cancel_button.${i + 1}`,
                      className: "text-destructive hover:bg-destructive/10",
                      children: isUpdating ? "…" : "Cancel"
                    }
                  )
                ] })
              ]
            },
            b.id
          );
        }) })
      ] }) }) })
    ] })
  ] }) });
}
export {
  AdminWorkshops as default
};
