// ─── Admin Workshops ──────────────────────────────────────────────────────────
// Workshop booking management — confirm / cancel per row.
// Data from useGetWorkshopBookings + useUpdateWorkshopBookingStatus.

import { AdminLayout } from "@/components/layout/AdminLayout";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import {
  useGetWorkshopBookings,
  useUpdateWorkshopBookingStatus,
} from "@/hooks/useQueries";
import type { WorkshopBooking } from "@/types";
import { Calendar } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Status filter tabs ───────────────────────────────────────────────────────

const STATUS_TABS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Cancelled", value: "cancelled" },
] as const;

type BookingFilter = (typeof STATUS_TABS)[number]["value"];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminWorkshops() {
  const { data, isLoading } = useGetWorkshopBookings();
  const updateStatus = useUpdateWorkshopBookingStatus();

  const bookings = (data as WorkshopBooking[] | undefined) ?? [];

  const [filter, setFilter] = useState<BookingFilter>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      filter === "all" ? bookings : bookings.filter((b) => b.status === filter),
    [bookings, filter],
  );

  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const confirmedCount = bookings.filter(
    (b) => b.status === "confirmed",
  ).length;

  const handleUpdateStatus = async (
    id: string,
    status: "confirmed" | "cancelled",
  ) => {
    setUpdatingId(id);
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success(
        `Booking ${status === "confirmed" ? "confirmed" : "cancelled"} successfully`,
      );
    } catch {
      toast.error("Failed to update booking status.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AdminLayout activePath="/admin/workshops">
      <div data-ocid="admin.workshops.page">
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="bg-card border-b border-border px-6 py-5">
          <h1 className="text-xl font-bold font-display text-foreground">
            Workshop Bookings
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {bookings.length} booking{bookings.length !== 1 ? "s" : ""} •{" "}
            <span className="text-chart-1 font-medium">
              {pendingCount} pending
            </span>
            {" • "}
            <span className="text-chart-5 font-medium">
              {confirmedCount} confirmed
            </span>
          </p>
        </div>

        <div className="px-6 py-6 space-y-5">
          {/* ── Summary Banner ────────────────────────────────────────────── */}
          {pendingCount > 0 && (
            <div className="flex items-center gap-3 bg-chart-1/10 border border-chart-1/30 rounded-xl px-4 py-3">
              <Calendar className="w-4 h-4 text-chart-1 flex-shrink-0" />
              <p className="text-sm text-chart-1 font-medium">
                {pendingCount} booking{pendingCount !== 1 ? "s" : ""} awaiting
                your confirmation
              </p>
            </div>
          )}

          {/* ── Status Filter ──────────────────────────────────────────────── */}
          <div className="flex gap-1 border border-border rounded-lg p-1 w-fit bg-muted/30">
            {STATUS_TABS.map(({ label, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                  filter === value
                    ? "gradient-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
                data-ocid={`admin.workshops.filter.${value}.tab`}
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
                data-ocid="admin.workshops.loading_state"
              >
                Loading bookings…
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="px-4 py-10 text-center"
                data-ocid="admin.workshops.empty_state"
              >
                <Calendar className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-medium mb-1">
                  No bookings found
                </p>
                <p className="text-muted-foreground text-sm">
                  {filter !== "all"
                    ? `No ${filter} bookings.`
                    : "No workshop bookings yet."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {[
                        "#",
                        "College",
                        "Coordinator",
                        "Topic",
                        "Date",
                        "Status",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wide"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((b, i) => {
                      const isUpdating = updatingId === b.id;
                      return (
                        <tr
                          key={b.id}
                          className="border-b border-border last:border-0 hover:bg-muted/30 transition-smooth"
                          data-ocid={`admin.workshops.row.${i + 1}`}
                        >
                          <td className="px-4 py-3 text-muted-foreground text-xs">
                            {i + 1}
                          </td>
                          <td className="px-4 py-3 font-medium text-foreground max-w-[130px] truncate">
                            {b.college}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {b.studentName}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground max-w-[140px] truncate">
                            {b.workshopId}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                            {new Date(b.createdAt).toLocaleDateString("en-IN")}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              variant={
                                b.status === "confirmed"
                                  ? "success"
                                  : b.status === "pending"
                                    ? "warning"
                                    : "danger"
                              }
                            >
                              {String(b.status).charAt(0).toUpperCase() +
                                String(b.status).slice(1)}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            {b.status === "pending" && (
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="primary"
                                  size="sm"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    handleUpdateStatus(b.id, "confirmed")
                                  }
                                  data-ocid={`admin.workshops.confirm_button.${i + 1}`}
                                >
                                  {isUpdating ? "…" : "Confirm"}
                                </Button>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    handleUpdateStatus(b.id, "cancelled")
                                  }
                                  data-ocid={`admin.workshops.cancel_button.${i + 1}`}
                                >
                                  Cancel
                                </Button>
                              </div>
                            )}
                            {b.status === "confirmed" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleUpdateStatus(b.id, "cancelled")
                                }
                                data-ocid={`admin.workshops.cancel_button.${i + 1}`}
                                className="text-destructive hover:bg-destructive/10"
                              >
                                {isUpdating ? "…" : "Cancel"}
                              </Button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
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
