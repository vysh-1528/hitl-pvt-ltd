// ─── Admin Payments ───────────────────────────────────────────────────────────
// All payment transactions with status filter + summary cards.
// Data from useGetPayments.

import { AdminLayout } from "@/components/layout/AdminLayout";
import { Badge } from "@/components/shared/Badge";
import { Card } from "@/components/shared/Card";
import { useGetPayments } from "@/hooks/useQueries";
import type { Payment } from "@/types";
import { CreditCard, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";

// ─── Status filter tabs ───────────────────────────────────────────────────────

const STATUS_TABS = [
  { label: "All", value: "all" },
  { label: "Successful", value: "success" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" },
] as const;

type StatusFilter = (typeof STATUS_TABS)[number]["value"];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminPayments() {
  const { data, isLoading } = useGetPayments();
  const payments = (data as Payment[] | undefined) ?? [];

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const filtered = useMemo(
    () =>
      statusFilter === "all"
        ? payments
        : payments.filter((p) => p.status === statusFilter),
    [payments, statusFilter],
  );

  const totalRevenue = useMemo(
    () =>
      payments
        .filter((p) => p.status === "success")
        .reduce((sum, p) => sum + Number(p.amount), 0),
    [payments],
  );

  const successCount = payments.filter((p) => p.status === "success").length;
  const pendingCount = payments.filter((p) => p.status === "pending").length;
  const failedCount = payments.filter((p) => p.status === "failed").length;

  return (
    <AdminLayout activePath="/admin/payments">
      <div data-ocid="admin.payments.page">
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="bg-card border-b border-border px-6 py-5">
          <h1 className="text-xl font-bold font-display text-foreground">
            Payments
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {payments.length} total transaction
            {payments.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* ── Summary Cards ────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card padding="md" data-ocid="admin.payments.revenue.card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                    Total Revenue
                  </p>
                  <p className="text-xl font-bold font-display gradient-text">
                    ₹{totalRevenue.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
              </div>
            </Card>
            <Card padding="md" data-ocid="admin.payments.success.card">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Successful
              </p>
              <p className="text-xl font-bold font-display text-chart-5">
                {successCount}
              </p>
            </Card>
            <Card padding="md" data-ocid="admin.payments.pending.card">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Pending
              </p>
              <p className="text-xl font-bold font-display text-chart-1">
                {pendingCount}
              </p>
            </Card>
            <Card padding="md" data-ocid="admin.payments.failed.card">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Failed
              </p>
              <p className="text-xl font-bold font-display text-destructive">
                {failedCount}
              </p>
            </Card>
          </div>

          {/* ── Status Filter Tabs ─────────────────────────────────────────── */}
          <div className="flex gap-1 border border-border rounded-lg p-1 w-fit bg-muted/30">
            {STATUS_TABS.map(({ label, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                  statusFilter === value
                    ? "gradient-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
                data-ocid={`admin.payments.filter.${value}.tab`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Table ────────────────────────────────────────────────────── */}
          <Card padding="sm">
            {isLoading ? (
              <div
                className="px-4 py-8 text-center text-muted-foreground text-sm"
                data-ocid="admin.payments.loading_state"
              >
                Loading transactions…
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="px-4 py-10 text-center"
                data-ocid="admin.payments.empty_state"
              >
                <CreditCard className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-medium mb-1">
                  No transactions found
                </p>
                <p className="text-muted-foreground text-sm">
                  {statusFilter !== "all"
                    ? `No ${statusFilter} transactions yet.`
                    : "No payments recorded yet."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {[
                        "Payment ID",
                        "Course",
                        "Student",
                        "Amount",
                        "Status",
                        "Date",
                      ].map((h) => (
                        <th
                          key={h}
                          className={`px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide${
                            h === "Amount" ? " text-right" : ""
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p, i) => (
                      <tr
                        key={p.id}
                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-smooth"
                        data-ocid={`admin.payments.row.${i + 1}`}
                      >
                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                          {p.id.slice(0, 10)}…
                        </td>
                        <td className="px-4 py-3 text-foreground max-w-[160px] truncate">
                          {p.courseId}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground max-w-[120px] truncate">
                          <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded">
                            {p.studentId.slice(0, 8)}…
                          </code>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-foreground">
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
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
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
      </div>
    </AdminLayout>
  );
}
