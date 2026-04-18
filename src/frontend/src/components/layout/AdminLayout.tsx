// ─── AdminLayout ──────────────────────────────────────────────────────────────
// Shared sidebar + header layout for all admin pages.
// Handles auth check — shows login prompt if not authenticated.

import { Button } from "@/components/shared/Button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Calendar,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  Users,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

// ─── Nav items ────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    ocid: "admin.nav.dashboard.link",
  },
  {
    label: "Courses",
    href: "/admin/courses",
    icon: BookOpen,
    ocid: "admin.nav.courses.link",
  },
  {
    label: "Students",
    href: "/admin/students",
    icon: Users,
    ocid: "admin.nav.students.link",
  },
  {
    label: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
    ocid: "admin.nav.payments.link",
  },
  {
    label: "Workshops",
    href: "/admin/workshops",
    icon: Calendar,
    ocid: "admin.nav.workshops.link",
  },
];

// ─── AdminLayout component ────────────────────────────────────────────────────

interface AdminLayoutProps {
  children: ReactNode;
  /** Active route path e.g. "/admin/courses" */
  activePath: string;
}

export function AdminLayout({ children, activePath }: AdminLayoutProps) {
  const { isAuthenticated, isLoading, login, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ─── Not authenticated ────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm w-full bg-card border border-border rounded-2xl p-10 shadow-sm">
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold font-display text-foreground mb-2">
            Admin Access
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Please log in with your Internet Identity to access the HITL Admin
            Panel.
          </p>
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={isLoading}
            onClick={() => login()}
            data-ocid="admin.login.primary_button"
          >
            {isLoading ? "Logging in…" : "Login to Admin"}
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            Secured by Internet Identity
          </p>
        </div>
      </div>
    );
  }

  // ─── Sidebar content ──────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-border">
        <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <Shield className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold font-display text-foreground text-sm leading-tight">
          HITL Admin
        </span>
      </div>

      {/* Nav */}
      <nav
        className="flex-1 px-3 py-4 space-y-0.5"
        aria-label="Admin navigation"
      >
        {NAV_ITEMS.map(({ label, href, icon: Icon, ocid }) => {
          const isActive = activePath === href;
          return (
            <Link
              key={href}
              to={href}
              data-ocid={ocid}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                isActive
                  ? "gradient-primary text-white shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-border">
        <button
          type="button"
          onClick={() => logout()}
          data-ocid="admin.logout.button"
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* ── Desktop Sidebar ────────────────────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col w-56 flex-shrink-0 bg-card border-r border-border sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* ── Mobile Sidebar Overlay ─────────────────────────────────────────── */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" aria-hidden="true">
          <div
            className="absolute inset-0 bg-foreground/20"
            role="button"
            tabIndex={0}
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " " || e.key === "Escape")
                setSidebarOpen(false);
            }}
          />
          <aside className="absolute left-0 top-0 h-full w-56 bg-card border-r border-border z-50 flex flex-col">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile header */}
        <header className="lg:hidden bg-card border-b border-border px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="p-2 rounded-lg hover:bg-muted transition-smooth"
            data-ocid="admin.mobile_menu.toggle"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
          <span className="font-bold font-display text-foreground text-sm">
            HITL Admin
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
