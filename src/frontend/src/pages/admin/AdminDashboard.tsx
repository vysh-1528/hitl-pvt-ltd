// ─── Admin Dashboard ──────────────────────────────────────────────────────────
// Overview stats, recent payments, and quick navigation to all admin sections.

import { AdminLayout } from "@/components/layout/AdminLayout";
import { Badge } from "@/components/shared/Badge";
import { Card } from "@/components/shared/Card";
import { useGetAdminStats, useGetPayments } from "@/hooks/useQueries";
import type { AdminStats, Payment } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CreditCard,
  TrendingUp,
  Users,
} from "lucide-react";

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ElementType;
  ocid: string;
  trend?: string;
}

function StatCard({ label, value, icon: Icon, ocid, trend }: StatCardProps) {
  return (
    <Card padding="md" data-ocid={ocid}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            {label}
          </p>
          <p className="text-2xl font-bold font-display gradient-text">
            {value}
          </p>
          {trend && (
            <p className="text-xs text-chart-5 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {trend}
            </p>
          )}
        </div>
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
    </Card>
  );
}

// ─── Quick actions ────────────────────────────────────────────────────────────

const QUICK_ACTIONS = [
  {
    label: "Manage Courses",
    href: "/admin/courses",
    icon: BookOpen,
    ocid: "admin.dashboard.courses.link",
  },
  {
    label: "View Students",
    href: "/admin/students",
    icon: Users,
    ocid: "admin.dashboard.students.link",
  },
  {
    label: "View Payments",
    href: "/admin/payments",
    icon: CreditCard,
    ocid: "admin.dashboard.payments.link",
  },
  {
    label: "Workshop Bookings",
    href: "/admin/workshops",
    icon: Calendar,
    ocid: "admin.dashboard.workshops.link",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const { data: statsData, isLoading: statsLoading } = useGetAdminStats();
  const { data: paymentsData, isLoading: paymentsLoading } = useGetPayments();

  // Cast to typed values
  const stats = statsData as AdminStats | null | undefined;
  const allPayments = (paymentsData as Payment[] | undefined) ?? [];
  const recentPayments = allPayments.slice(0, 5);

  return (
    <AdminLayout activePath="/admin">
      <div data-ocid="admin.dashboard.page">
        {/* ── Page Header ──────────────────────────────────────────────────── */}
        <div className="bg-card border-b border-border px-6 py-5">
          <h1 className="text-xl font-bold font-display text-foreground">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Welcome back — here's what's happening at HITL
          </p>
        </div>

        <div className="px-6 py-6 space-y-8">
          {/* ── Stats Grid ─────────────────────────────────────────────────── */}
          {statsLoading ? (
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              data-ocid="admin.stats.loading_state"
            >
              {(["s1", "s2", "s3", "s4"] as const).map((key) => (
                <Card key={key} padding="md">
                  <div className="animate-pulse space-y-2">
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-7 bg-muted rounded w-3/4" />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Total Students"
                value={stats ? String(stats.totalStudents) : "—"}
                icon={Users}
                ocid="admin.stats.students.card"
                trend="+12% this month"
              />
              <StatCard
                label="Total Revenue"
                value={
                  stats
                    ? `₹${Number(stats.totalRevenue).toLocaleString("en-IN")}`
                    : "—"
                }
                icon={CreditCard}
                ocid="admin.stats.revenue.card"
                trend="+8% this month"
              />
              <StatCard
                label="Total Courses"
                value={stats ? String(stats.totalCourses) : "—"}
                icon={BookOpen}
                ocid="admin.stats.courses.card"
              />
              <StatCard
                label="Active Enrollments"
                value={stats ? String(stats.activeEnrollments) : "—"}
                icon={TrendingUp}
                ocid="admin.stats.enrollments.card"
              />
            </div>
          )}

          {/* ── Recent Payments ─────────────────────────────────────────────── */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold font-display text-foreground">
                Recent Transactions
              </h2>
              <Link
                to="/admin/payments"
                className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-smooth"
                data-ocid="admin.dashboard.view_all_payments.link"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <Card padding="sm">
              {paymentsLoading ? (
                <div
                  className="px-4 py-6 text-center text-muted-foreground text-sm"
                  data-ocid="admin.recent_payments.loading_state"
                >
                  Loading transactions…
                </div>
              ) : recentPayments.length === 0 ? (
                <div
                  className="px-4 py-8 text-center text-muted-foreground text-sm"
                  data-ocid="admin.recent_payments.empty_state"
                >
                  No transactions yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide">
                          Payment ID
                        </th>
                        <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide">
                          Course
                        </th>
                        <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide text-right">
                          Amount
                        </th>
                        <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide">
                          Status
                        </th>
                        <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentPayments.map((p, i) => (
                        <tr
                          key={p.id}
                          className="border-b border-border last:border-0 hover:bg-muted/30 transition-smooth"
                          data-ocid={`admin.dashboard.payment_row.${i + 1}`}
                        >
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                            {p.id.slice(0, 8)}…
                          </td>
                          <td className="px-4 py-3 text-foreground max-w-[160px] truncate">
                            {p.courseId}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-foreground">
                            ₹{Number(p.amount).toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              variant={
                                p.status === "success"
                                  ? "success"
                                  : p.status === "pending"
                                    ? "warning"
                                    : "danger"
                              }
                            >
                              {String(p.status).charAt(0).toUpperCase() +
                                String(p.status).slice(1)}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {new Date(p.createdAt).toLocaleDateString("en-IN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </div>

          {/* ── Quick Actions ────────────────────────────────────────────────── */}
          <div>
            <h2 className="text-base font-semibold font-display text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {QUICK_ACTIONS.map(({ label, href, icon: Icon, ocid }) => (
                <Link key={href} to={href} data-ocid={ocid}>
                  <div className="bg-card border border-border rounded-xl p-4 flex flex-col items-center gap-2 text-center hover:border-primary/40 hover:bg-primary/5 transition-smooth group cursor-pointer">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:gradient-primary transition-smooth">
                      <Icon className="w-5 h-5 text-primary group-hover:text-white transition-smooth" />
                    </div>
                    <span className="text-xs font-medium text-foreground leading-tight">
                      {label}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
