import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, G as GraduationCap } from "./index-el7liPCn.js";
import { A as AdminLayout } from "./AdminLayout-APITsJXM.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card } from "./Card-ChpAyH2U.js";
import { m as useGetStudentEnrollments, j as useGetCourses } from "./useQueries-GWtg9w1F.js";
import "./shield-zS-Wb4cq.js";
import "./book-open-BWmNp98K.js";
import "./users-Bgy8Xl4t.js";
import "./log-out-n1gw5k2n.js";
import "./backend-BlxH5ZMr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function truncatePrincipal(id, len = 10) {
  if (id.length <= len) return id;
  return `${id.slice(0, len)}…`;
}
function AdminStudents() {
  const { data: enrollData, isLoading } = useGetStudentEnrollments();
  const { data: courseData } = useGetCourses();
  const enrollments = enrollData ?? [];
  const courses = courseData ?? [];
  const [courseFilter, setCourseFilter] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const studentMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const e of enrollments) {
      const existing = map.get(e.studentId);
      if (existing) {
        existing.courseIds.push(e.courseId);
        if (e.enrolledAt > existing.latestDate)
          existing.latestDate = e.enrolledAt;
      } else {
        map.set(e.studentId, {
          studentId: e.studentId,
          courseIds: [e.courseId],
          latestDate: e.enrolledAt
        });
      }
    }
    return Array.from(map.values());
  }, [enrollments]);
  const filtered = reactExports.useMemo(() => {
    return studentMap.filter((s) => {
      const matchesCourse = courseFilter === "all" || s.courseIds.includes(courseFilter);
      const matchesSearch = !search.trim() || s.studentId.toLowerCase().includes(search.toLowerCase());
      return matchesCourse && matchesSearch;
    });
  }, [studentMap, courseFilter, search]);
  const inputClass = "px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-smooth placeholder:text-muted-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { activePath: "/admin/students", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.students.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Students" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        studentMap.length,
        " enrolled student",
        studentMap.length !== 1 ? "s" : ""
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "search",
              placeholder: "Search by principal…",
              className: `${inputClass} pl-8 w-full`,
              value: search,
              onChange: (e) => setSearch(e.target.value),
              "data-ocid": "admin.students.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            className: `${inputClass} min-w-[180px]`,
            value: courseFilter,
            onChange: (e) => setCourseFilter(e.target.value),
            "data-ocid": "admin.students.course_filter.select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Courses" }),
              courses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.title }, c.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-8 text-center text-muted-foreground text-sm",
          "data-ocid": "admin.students.loading_state",
          children: "Loading students…"
        }
      ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-4 py-10 text-center",
          "data-ocid": "admin.students.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No students found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: courseFilter !== "all" || search ? "Try adjusting your filters." : "No students have enrolled yet." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border text-left", children: [
          "#",
          "Student Principal",
          "Enrolled Courses",
          "Enrollment Date",
          "Status"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: `px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide${h === "Enrolled Courses" ? " text-right" : ""}`,
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
            "data-ocid": `admin.students.row.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: i + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-xs font-mono bg-muted px-2 py-0.5 rounded text-foreground", children: truncatePrincipal(s.studentId) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 gradient-primary text-white text-xs font-bold rounded-full", children: s.courseIds.length }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: new Date(s.latestDate).toLocaleDateString("en-IN") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "success", children: "Active" }) })
            ]
          },
          s.studentId
        )) })
      ] }) }) })
    ] })
  ] }) });
}
export {
  AdminStudents as default
};
