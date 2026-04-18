import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, X, u as ue } from "./index-el7liPCn.js";
import { A as AdminLayout } from "./AdminLayout-APITsJXM.js";
import { B as Badge } from "./Badge-DOfRKyJM.js";
import { C as Card } from "./Card-ChpAyH2U.js";
import { j as useGetCourses, k as useCreateCourse, l as useUpdateCourse } from "./useQueries-GWtg9w1F.js";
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
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
const EMPTY_FORM = {
  title: "",
  description: "",
  duration: "",
  price: "",
  category: "",
  isActive: true
};
function CourseForm({
  initial = EMPTY_FORM,
  courseId,
  onDone
}) {
  const [form, setForm] = reactExports.useState({ ...EMPTY_FORM, ...initial });
  const createMutation = useCreateCourse();
  const updateMutation = useUpdateCourse();
  const isEdit = Boolean(courseId);
  const isPending = createMutation.isPending || updateMutation.isPending;
  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price)
    };
    try {
      if (isEdit && courseId) {
        await updateMutation.mutateAsync({ id: courseId, ...payload });
        ue.success("Course updated successfully");
      } else {
        await createMutation.mutateAsync(payload);
        ue.success("Course created successfully");
      }
      onDone();
    } catch {
      ue.error("Something went wrong. Please try again.");
    }
  };
  const labelClass = "block text-xs font-medium text-muted-foreground mb-1";
  const inputClass = "w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-smooth placeholder:text-muted-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "md", accented: true, className: "mb-6", "data-ocid": "admin.courses.form", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground text-sm", children: isEdit ? "Edit Course" : "Create New Course" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onDone,
          "aria-label": "Close form",
          className: "p-1 rounded hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground",
          "data-ocid": "admin.courses.form.close_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: labelClass, htmlFor: "cf-title", children: "Course Title *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cf-title",
              className: inputClass,
              required: true,
              placeholder: "e.g. Full Stack Java Development",
              value: form.title,
              onChange: (e) => set("title", e.target.value),
              "data-ocid": "admin.courses.form.title.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: labelClass, htmlFor: "cf-category", children: "Category *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "cf-category",
              className: inputClass,
              required: true,
              value: form.category,
              onChange: (e) => set("category", e.target.value),
              "data-ocid": "admin.courses.form.category.select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Web Dev" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Cloud" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Data Science" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "DevOps" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "AI / ML" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Cybersecurity" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: labelClass, htmlFor: "cf-description", children: "Description *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "cf-description",
            className: `${inputClass} resize-none`,
            rows: 3,
            required: true,
            placeholder: "Short course overview",
            value: form.description,
            onChange: (e) => set("description", e.target.value),
            "data-ocid": "admin.courses.form.description.textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: labelClass, htmlFor: "cf-duration", children: "Duration *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cf-duration",
              className: inputClass,
              required: true,
              placeholder: "e.g. 3 months",
              value: form.duration,
              onChange: (e) => set("duration", e.target.value),
              "data-ocid": "admin.courses.form.duration.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: labelClass, htmlFor: "cf-fee", children: "Fee (₹) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cf-fee",
              type: "number",
              min: "0",
              className: inputClass,
              required: true,
              placeholder: "e.g. 8999",
              value: form.price,
              onChange: (e) => set("price", e.target.value),
              "data-ocid": "admin.courses.form.fee.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer select-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: form.isActive,
            onChange: (e) => set("isActive", e.target.checked),
            className: "w-4 h-4 accent-primary",
            "data-ocid": "admin.courses.form.active.checkbox"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium", children: "Active (visible to students)" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            variant: "primary",
            size: "md",
            disabled: isPending,
            "data-ocid": "admin.courses.form.submit_button",
            children: isPending ? "Saving…" : isEdit ? "Update Course" : "Create Course"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "secondary",
            size: "md",
            onClick: onDone,
            "data-ocid": "admin.courses.form.cancel_button",
            children: "Cancel"
          }
        )
      ] })
    ] })
  ] });
}
function AdminCourses() {
  const { data, isLoading } = useGetCourses();
  const courses = data ?? [];
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editingId, setEditingId] = reactExports.useState(null);
  const editingCourse = editingId ? courses.find((c) => c.id === editingId) : void 0;
  const handleEdit = (id) => {
    setEditingId(id);
    setShowForm(false);
  };
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { activePath: "/admin/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.courses.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-6 py-5 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Manage Courses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          courses.length,
          " course",
          courses.length !== 1 ? "s" : "",
          " total"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "primary",
          size: "md",
          onClick: () => {
            setEditingId(null);
            setShowForm((v) => !v);
          },
          "data-ocid": "admin.courses.add.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            showForm ? "Cancel" : "Add Course"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6", children: [
      showForm && !editingId && /* @__PURE__ */ jsxRuntimeExports.jsx(CourseForm, { onDone: handleCloseForm }),
      editingId && editingCourse && /* @__PURE__ */ jsxRuntimeExports.jsx(
        CourseForm,
        {
          courseId: editingId,
          initial: {
            title: editingCourse.title,
            description: editingCourse.description,
            duration: editingCourse.duration,
            price: String(editingCourse.price),
            category: editingCourse.category
          },
          onDone: handleCloseForm
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-8 text-center text-muted-foreground text-sm",
          "data-ocid": "admin.courses.loading_state",
          children: "Loading courses…"
        }
      ) : courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-4 py-10 text-center",
          "data-ocid": "admin.courses.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpenIcon, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No courses yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: 'Click "Add Course" to create your first course.' })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border text-left", children: [
          "#",
          "Title",
          "Duration",
          "Fee",
          "Category",
          "Status",
          "Actions"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: `px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide${h === "Fee" ? " text-right" : ""}`,
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: courses.map((course, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
            "data-ocid": `admin.courses.row.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: i + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground max-w-[180px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-2 leading-tight", children: course.title }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: course.duration }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-semibold text-foreground", children: [
                "₹",
                Number(course.price).toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "primary", children: course.category }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "success", children: "Active" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleEdit(course.id),
                  "aria-label": `Edit ${course.title}`,
                  className: "p-1.5 rounded-lg hover:bg-primary/10 transition-smooth text-muted-foreground hover:text-primary",
                  "data-ocid": `admin.courses.edit_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-4 h-4" })
                }
              ) })
            ]
          },
          course.id
        )) })
      ] }) }) })
    ] })
  ] }) });
}
function BookOpenIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      "aria-label": "No courses",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "No courses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" })
      ]
    }
  );
}
export {
  AdminCourses as default
};
