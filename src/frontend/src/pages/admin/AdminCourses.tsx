// ─── Admin Courses ────────────────────────────────────────────────────────────
// Table of all courses + inline create/edit form with useGetCourses,
// useCreateCourse, and useUpdateCourse hooks.

import { AdminLayout } from "@/components/layout/AdminLayout";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import {
  useCreateCourse,
  useGetCourses,
  useUpdateCourse,
} from "@/hooks/useQueries";
import type { Course } from "@/types";
import { Edit, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Empty form state ─────────────────────────────────────────────────────────

const EMPTY_FORM = {
  title: "",
  description: "",
  duration: "",
  price: "",
  category: "",
  isActive: true,
};

// ─── CourseForm ───────────────────────────────────────────────────────────────

interface CourseFormProps {
  initial?: Partial<typeof EMPTY_FORM>;
  courseId?: string;
  onDone: () => void;
}

function CourseForm({
  initial = EMPTY_FORM,
  courseId,
  onDone,
}: CourseFormProps) {
  const [form, setForm] = useState({ ...EMPTY_FORM, ...initial });
  const createMutation = useCreateCourse();
  const updateMutation = useUpdateCourse();

  const isEdit = Boolean(courseId);
  const isPending = createMutation.isPending || updateMutation.isPending;

  const set = (key: keyof typeof EMPTY_FORM, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
    };
    try {
      if (isEdit && courseId) {
        await updateMutation.mutateAsync({ id: courseId, ...payload });
        toast.success("Course updated successfully");
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Course created successfully");
      }
      onDone();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const labelClass = "block text-xs font-medium text-muted-foreground mb-1";
  const inputClass =
    "w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-smooth placeholder:text-muted-foreground";

  return (
    <Card padding="md" accented className="mb-6" data-ocid="admin.courses.form">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold font-display text-foreground text-sm">
          {isEdit ? "Edit Course" : "Create New Course"}
        </h3>
        <button
          type="button"
          onClick={onDone}
          aria-label="Close form"
          className="p-1 rounded hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground"
          data-ocid="admin.courses.form.close_button"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="cf-title">
              Course Title *
            </label>
            <input
              id="cf-title"
              className={inputClass}
              required
              placeholder="e.g. Full Stack Java Development"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              data-ocid="admin.courses.form.title.input"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="cf-category">
              Category *
            </label>
            <select
              id="cf-category"
              className={inputClass}
              required
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              data-ocid="admin.courses.form.category.select"
            >
              <option value="">Select category</option>
              <option>Web Dev</option>
              <option>Cloud</option>
              <option>Data Science</option>
              <option>DevOps</option>
              <option>AI / ML</option>
              <option>Cybersecurity</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="cf-description">
            Description *
          </label>
          <textarea
            id="cf-description"
            className={`${inputClass} resize-none`}
            rows={3}
            required
            placeholder="Short course overview"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            data-ocid="admin.courses.form.description.textarea"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="cf-duration">
              Duration *
            </label>
            <input
              id="cf-duration"
              className={inputClass}
              required
              placeholder="e.g. 3 months"
              value={form.duration}
              onChange={(e) => set("duration", e.target.value)}
              data-ocid="admin.courses.form.duration.input"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="cf-fee">
              Fee (₹) *
            </label>
            <input
              id="cf-fee"
              type="number"
              min="0"
              className={inputClass}
              required
              placeholder="e.g. 8999"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
              data-ocid="admin.courses.form.fee.input"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => set("isActive", e.target.checked)}
              className="w-4 h-4 accent-primary"
              data-ocid="admin.courses.form.active.checkbox"
            />
            <span className="text-sm text-foreground font-medium">
              Active (visible to students)
            </span>
          </label>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isPending}
            data-ocid="admin.courses.form.submit_button"
          >
            {isPending ? "Saving…" : isEdit ? "Update Course" : "Create Course"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onDone}
            data-ocid="admin.courses.form.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminCourses() {
  const { data, isLoading } = useGetCourses();
  const courses = (data as Course[] | undefined) ?? [];

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const editingCourse = editingId
    ? courses.find((c) => c.id === editingId)
    : undefined;

  const handleEdit = (id: string) => {
    setEditingId(id);
    setShowForm(false);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <AdminLayout activePath="/admin/courses">
      <div data-ocid="admin.courses.page">
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="bg-card border-b border-border px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold font-display text-foreground">
              Manage Courses
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {courses.length} course{courses.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              setEditingId(null);
              setShowForm((v) => !v);
            }}
            data-ocid="admin.courses.add.primary_button"
          >
            <Plus className="w-4 h-4" />
            {showForm ? "Cancel" : "Add Course"}
          </Button>
        </div>

        <div className="px-6 py-6">
          {/* ── Create Form ──────────────────────────────────────────────── */}
          {showForm && !editingId && <CourseForm onDone={handleCloseForm} />}

          {/* ── Edit Form ────────────────────────────────────────────────── */}
          {editingId && editingCourse && (
            <CourseForm
              courseId={editingId}
              initial={{
                title: editingCourse.title,
                description: editingCourse.description,
                duration: editingCourse.duration,
                price: String(editingCourse.price),
                category: editingCourse.category,
              }}
              onDone={handleCloseForm}
            />
          )}

          {/* ── Table ────────────────────────────────────────────────────── */}
          <Card padding="sm">
            {isLoading ? (
              <div
                className="px-4 py-8 text-center text-muted-foreground text-sm"
                data-ocid="admin.courses.loading_state"
              >
                Loading courses…
              </div>
            ) : courses.length === 0 ? (
              <div
                className="px-4 py-10 text-center"
                data-ocid="admin.courses.empty_state"
              >
                <BookOpenIcon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-medium mb-1">
                  No courses yet
                </p>
                <p className="text-muted-foreground text-sm">
                  Click "Add Course" to create your first course.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {[
                        "#",
                        "Title",
                        "Duration",
                        "Fee",
                        "Category",
                        "Status",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          className={`px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide${
                            h === "Fee" ? " text-right" : ""
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course, i) => (
                      <tr
                        key={course.id}
                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-smooth"
                        data-ocid={`admin.courses.row.${i + 1}`}
                      >
                        <td className="px-4 py-3 text-muted-foreground text-xs">
                          {i + 1}
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground max-w-[180px]">
                          <span className="line-clamp-2 leading-tight">
                            {course.title}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {course.duration}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-foreground">
                          ₹{Number(course.price).toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="primary">{course.category}</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="success">Active</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleEdit(course.id)}
                            aria-label={`Edit ${course.title}`}
                            className="p-1.5 rounded-lg hover:bg-primary/10 transition-smooth text-muted-foreground hover:text-primary"
                            data-ocid={`admin.courses.edit_button.${i + 1}`}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

// Tiny inline icon (avoids extra import)
function BookOpenIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="No courses"
    >
      <title>No courses</title>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
