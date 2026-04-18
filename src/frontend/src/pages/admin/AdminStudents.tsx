// ─── Admin Students ───────────────────────────────────────────────────────────
// Table of enrolled students derived from useGetStudentEnrollments.
// Includes filter-by-course dropdown.

import { AdminLayout } from "@/components/layout/AdminLayout";
import { Badge } from "@/components/shared/Badge";
import { Card } from "@/components/shared/Card";
import { useGetCourses, useGetStudentEnrollments } from "@/hooks/useQueries";
import type { Course, Enrollment } from "@/types";
import { GraduationCap, Search } from "lucide-react";
import { useMemo, useState } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Truncates a principal-style ID to first 8 + "…" */
function truncatePrincipal(id: string, len = 10): string {
  if (id.length <= len) return id;
  return `${id.slice(0, len)}…`;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminStudents() {
  const { data: enrollData, isLoading } = useGetStudentEnrollments();
  const { data: courseData } = useGetCourses();

  const enrollments = (enrollData as Enrollment[] | undefined) ?? [];
  const courses = (courseData as Course[] | undefined) ?? [];

  const [courseFilter, setCourseFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Build per-student summary
  const studentMap = useMemo(() => {
    const map = new Map<
      string,
      { studentId: string; courseIds: string[]; latestDate: string }
    >();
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
          latestDate: e.enrolledAt,
        });
      }
    }
    return Array.from(map.values());
  }, [enrollments]);

  // Filter
  const filtered = useMemo(() => {
    return studentMap.filter((s) => {
      const matchesCourse =
        courseFilter === "all" || s.courseIds.includes(courseFilter);
      const matchesSearch =
        !search.trim() ||
        s.studentId.toLowerCase().includes(search.toLowerCase());
      return matchesCourse && matchesSearch;
    });
  }, [studentMap, courseFilter, search]);

  const inputClass =
    "px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-smooth placeholder:text-muted-foreground";

  return (
    <AdminLayout activePath="/admin/students">
      <div data-ocid="admin.students.page">
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="bg-card border-b border-border px-6 py-5">
          <h1 className="text-xl font-bold font-display text-foreground">
            Students
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {studentMap.length} enrolled student
            {studentMap.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="px-6 py-6 space-y-5">
          {/* ── Filters ──────────────────────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                placeholder="Search by principal…"
                className={`${inputClass} pl-8 w-full`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-ocid="admin.students.search_input"
              />
            </div>
            <select
              className={`${inputClass} min-w-[180px]`}
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              data-ocid="admin.students.course_filter.select"
            >
              <option value="all">All Courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* ── Table ────────────────────────────────────────────────────── */}
          <Card padding="sm">
            {isLoading ? (
              <div
                className="px-4 py-8 text-center text-muted-foreground text-sm"
                data-ocid="admin.students.loading_state"
              >
                Loading students…
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="px-4 py-10 text-center"
                data-ocid="admin.students.empty_state"
              >
                <GraduationCap className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-medium mb-1">
                  No students found
                </p>
                <p className="text-muted-foreground text-sm">
                  {courseFilter !== "all" || search
                    ? "Try adjusting your filters."
                    : "No students have enrolled yet."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {[
                        "#",
                        "Student Principal",
                        "Enrolled Courses",
                        "Enrollment Date",
                        "Status",
                      ].map((h) => (
                        <th
                          key={h}
                          className={`px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide${
                            h === "Enrolled Courses" ? " text-right" : ""
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((s, i) => (
                      <tr
                        key={s.studentId}
                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-smooth"
                        data-ocid={`admin.students.row.${i + 1}`}
                      >
                        <td className="px-4 py-3 text-muted-foreground text-xs">
                          {i + 1}
                        </td>
                        <td className="px-4 py-3">
                          <code className="text-xs font-mono bg-muted px-2 py-0.5 rounded text-foreground">
                            {truncatePrincipal(s.studentId)}
                          </code>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="inline-flex items-center justify-center w-7 h-7 gradient-primary text-white text-xs font-bold rounded-full">
                            {s.courseIds.length}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {new Date(s.latestDate).toLocaleDateString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="success">Active</Badge>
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
