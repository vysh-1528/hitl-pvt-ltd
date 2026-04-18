// ─── Student Dashboard Page ───────────────────────────────────────────────────
// Authenticated student dashboard with sidebar (desktop) / top tabs (mobile).
// Sections: Overview, My Courses, Notifications.
// Unauthenticated users see a login card powered by Internet Identity.

import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardDescription, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useGetEnrollments,
  useGetStudentProfile,
  useUpsertStudentProfile,
} from "@/hooks/useQueries";
import type { Enrollment, StudentProfile } from "@/types/index";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  Calendar,
  CheckCircle,
  ChevronRight,
  Circle,
  Download,
  ExternalLink,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  LogOut,
  Save,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = "overview" | "courses" | "notifications";

interface Notification {
  id: number;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "success" | "info" | "warning" | "alert";
}

// ─── Static Notification Data ─────────────────────────────────────────────────

const STATIC_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    title: "Course Enrolled Successfully",
    message:
      "You have been successfully enrolled in Full Stack Java Development. Start learning today!",
    timestamp: "2 hours ago",
    read: false,
    type: "success",
  },
  {
    id: 2,
    title: "New Course Material Available",
    message:
      "Chapter 4: Advanced React Hooks has been added to your Full Stack Java Development course.",
    timestamp: "1 day ago",
    read: false,
    type: "info",
  },
  {
    id: 3,
    title: "Assignment Due Reminder",
    message:
      "Your Data Structures assignment is due in 2 days. Complete it to maintain your progress.",
    timestamp: "2 days ago",
    read: true,
    type: "warning",
  },
  {
    id: 4,
    title: "Placement Drive Notification",
    message:
      "TCS is conducting a placement drive on 25th April 2026 for B.Tech students. Register now!",
    timestamp: "3 days ago",
    read: true,
    type: "alert",
  },
  {
    id: 5,
    title: "Workshop Registration Confirmed",
    message:
      "Your registration for the Cloud Computing Workshop on 30th April 2026 is confirmed.",
    timestamp: "5 days ago",
    read: true,
    type: "success",
  },
];

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    id: "courses",
    label: "My Courses",
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <Bell className="h-4 w-4" />,
  },
];

// ─── Login Screen ──────────────────────────────────────────────────────────────

function LoginScreen() {
  const { isInitializing, isLoggingIn } = useInternetIdentity();
  const { login } = useAuth();
  const isDisabled = isInitializing || isLoggingIn;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Blue gradient welcome card */}
        <div
          className="gradient-hero rounded-2xl p-8 text-center shadow-2xl"
          data-ocid="dashboard.login.section"
        >
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold font-display text-white mb-2">
            Welcome to HITL PVT LTD
          </h1>
          <p className="text-white/80 mb-8 text-sm leading-relaxed">
            Sign in with Internet Identity to access your student dashboard,
            track your enrolled courses, and manage your learning journey.
          </p>

          <button
            type="button"
            data-ocid="dashboard.login_button"
            onClick={() => login()}
            disabled={isDisabled}
            className="w-full bg-white text-primary font-semibold py-3 px-6 rounded-xl hover:bg-white/90 transition-smooth disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
          >
            {isInitializing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Initializing…
              </>
            ) : isLoggingIn ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Logging in…
              </>
            ) : (
              <>
                <User className="h-4 w-4" />
                Login with Internet Identity
              </>
            )}
          </button>

          <p className="mt-4 text-white/60 text-xs">
            Secure, passwordless authentication powered by the Internet
            Computer.
          </p>
        </div>

        {/* Quick-info cards */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            {
              icon: <BookOpen className="h-5 w-5 text-primary" />,
              label: "50+ Courses",
            },
            {
              icon: <Award className="h-5 w-5 text-primary" />,
              label: "Certificates",
            },
            {
              icon: <BriefcaseBusiness className="h-5 w-5 text-primary" />,
              label: "Placement Help",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-card border border-border rounded-xl p-4 text-center hover-lift"
            >
              <div className="flex justify-center mb-2">{item.icon}</div>
              <p className="text-xs font-medium text-foreground">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-muted rounded-full h-2">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-2 rounded-full gradient-primary"
      />
    </div>
  );
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────

interface OverviewTabProps {
  profile: StudentProfile | null;
  enrollments: Enrollment[];
  isProfileLoading: boolean;
  onEditProfile: () => void;
}

function OverviewTab({
  profile,
  enrollments,
  isProfileLoading,
  onEditProfile,
}: OverviewTabProps) {
  const completed = enrollments.filter((e) => e.progress === 100).length;
  const inProgress = enrollments.filter(
    (e) => e.progress > 0 && e.progress < 100,
  ).length;
  const avgProgress =
    enrollments.length > 0
      ? Math.round(
          enrollments.reduce((sum, e) => sum + e.progress, 0) /
            enrollments.length,
        )
      : 0;

  const stats = [
    {
      label: "Enrolled Courses",
      value: enrollments.length,
      icon: <BookOpen className="h-5 w-5 text-primary" />,
    },
    {
      label: "Completed",
      value: completed,
      icon: <Award className="h-5 w-5 text-green-600" />,
    },
    {
      label: "In Progress",
      value: inProgress,
      icon: <ExternalLink className="h-5 w-5 text-yellow-600" />,
    },
    {
      label: "Avg. Progress",
      value: `${avgProgress}%`,
      icon: <LayoutDashboard className="h-5 w-5 text-purple-600" />,
    },
  ];

  const quickLinks = [
    {
      label: "Browse Courses",
      href: "/courses",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      label: "View Projects",
      href: "/projects",
      icon: <Award className="h-4 w-4" />,
    },
    {
      label: "Find Internships",
      href: "/internships",
      icon: <BriefcaseBusiness className="h-4 w-4" />,
    },
    {
      label: "Workshops",
      href: "/workshops",
      icon: <Calendar className="h-4 w-4" />,
    },
    {
      label: "Placement Assistance",
      href: "/placement",
      icon: <GraduationCap className="h-4 w-4" />,
    },
    {
      label: "Contact Support",
      href: "/contact",
      icon: <ExternalLink className="h-4 w-4" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Profile summary card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
      >
        <div className="h-16 w-16 rounded-full gradient-primary flex items-center justify-center shrink-0">
          <User className="h-8 w-8 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          {isProfileLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold font-display text-foreground truncate">
                {profile?.name || "Student"}
              </h2>
              {profile?.email && (
                <p className="text-sm text-muted-foreground truncate">
                  {profile.email}
                </p>
              )}
              {profile?.college && (
                <p className="text-xs text-muted-foreground mt-1">
                  {profile.college}
                </p>
              )}
            </>
          )}
        </div>
        <Button
          data-ocid="dashboard.overview.edit_profile_button"
          variant="secondary"
          size="sm"
          onClick={onEditProfile}
          className="shrink-0"
        >
          <User className="h-3.5 w-3.5 mr-1.5" />
          Edit Profile
        </Button>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card border border-border rounded-xl p-4 hover-lift text-center"
            data-ocid={`dashboard.overview.stat.${i + 1}`}
          >
            <div className="flex justify-center mb-2">{stat.icon}</div>
            <p className="text-2xl font-bold font-display text-foreground">
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick links */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="bg-card border border-border rounded-2xl p-6"
      >
        <h3 className="font-semibold font-display text-foreground mb-4">
          Quick Links
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              data-ocid="dashboard.overview.quick_link"
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-smooth group"
            >
              <span className="text-primary">{link.icon}</span>
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors flex-1">
                {link.label}
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// ─── My Courses Tab ───────────────────────────────────────────────────────────

interface CoursesTabProps {
  enrollments: Enrollment[];
  isLoading: boolean;
}

function CoursesTab({ enrollments, isLoading }: CoursesTabProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-xl p-5 space-y-3"
          >
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-8 w-32" />
          </div>
        ))}
      </div>
    );
  }

  if (enrollments.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        data-ocid="dashboard.courses.empty_state"
        className="bg-card border border-border rounded-2xl p-12 text-center"
      >
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <BookOpen className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-lg font-semibold font-display text-foreground mb-2">
          No Courses Yet
        </h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
          You haven't enrolled in any courses yet. Explore our catalog and start
          your learning journey!
        </p>
        <Link to="/courses" data-ocid="dashboard.courses.browse_link">
          <Button variant="primary" size="md" className="inline-flex gap-2">
            <BookOpen className="h-4 w-4" />
            Browse Courses
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {enrollments.map((enrollment, i) => (
        <motion.div
          key={enrollment.id}
          data-ocid={`dashboard.courses.item.${i + 1}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="bg-card border border-border rounded-xl p-5 hover-lift"
        >
          <div className="flex items-start justify-between mb-3 gap-2">
            <h3 className="font-semibold font-display text-foreground text-sm leading-snug min-w-0 truncate">
              {enrollment.courseTitle}
            </h3>
            <Badge
              variant={enrollment.progress === 100 ? "success" : "primary"}
              className="shrink-0 text-xs"
            >
              {enrollment.progress === 100 ? "Completed" : "In Progress"}
            </Badge>
          </div>

          {/* Progress indicator */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-muted-foreground">Progress</span>
              <span className="text-xs font-semibold text-primary">
                {enrollment.progress}%
              </span>
            </div>
            <ProgressBar value={enrollment.progress} />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              data-ocid={`dashboard.courses.continue_button.${i + 1}`}
              variant="outline"
              size="sm"
            >
              <ExternalLink className="h-3 w-3 mr-1.5" />
              Continue Learning
            </Button>
            {enrollment.progress === 100 && (
              <Button
                data-ocid={`dashboard.courses.certificate_button.${i + 1}`}
                variant="primary"
                size="sm"
              >
                <Download className="h-3 w-3 mr-1.5" />
                Download Certificate
              </Button>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Notifications Tab ────────────────────────────────────────────────────────

function NotificationsTab() {
  const [notifications, setNotifications] =
    useState<Notification[]>(STATIC_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  const markRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const typeIcons: Record<Notification["type"], React.ReactNode> = {
    success: <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />,
    info: <Circle className="h-4 w-4 text-blue-500 shrink-0" />,
    warning: <AlertCircle className="h-4 w-4 text-yellow-500 shrink-0" />,
    alert: <Bell className="h-4 w-4 text-red-500 shrink-0" />,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold font-display text-foreground">
            Notifications
          </h3>
          {unreadCount > 0 && (
            <span className="inline-flex items-center justify-center h-5 px-2 rounded-full bg-primary text-white text-xs font-bold">
              {unreadCount} new
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            data-ocid="dashboard.notifications.mark_all_read_button"
            onClick={markAllRead}
            className="text-xs font-medium text-primary hover:text-accent transition-colors"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            data-ocid={`dashboard.notifications.item.${i + 1}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => markRead(notif.id)}
            className={`bg-card border rounded-xl p-4 cursor-pointer transition-smooth hover:border-primary/30 hover:shadow-sm ${
              !notif.read ? "border-primary/25 bg-primary/5" : "border-border"
            }`}
          >
            <div className="flex items-start gap-3">
              {typeIcons[notif.type]}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-sm font-medium truncate ${
                      !notif.read ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {notif.title}
                  </p>
                  <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
                    {notif.timestamp}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                  {notif.message}
                </p>
              </div>
              {!notif.read && (
                <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Profile Edit Modal ───────────────────────────────────────────────────────

interface ProfileEditModalProps {
  profile: StudentProfile | null;
  onClose: () => void;
}

function ProfileEditModal({ profile, onClose }: ProfileEditModalProps) {
  const upsertProfile = useUpsertStudentProfile();
  const [name, setName] = useState(profile?.name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [college, setCollege] = useState(profile?.college || "");
  const [branch, setBranch] = useState(profile?.branch || "");
  const [year, setYear] = useState(profile?.year || "");

  const handleSave = () => {
    upsertProfile.mutate(
      { name, phone, college, branch, year } as unknown as Record<
        string,
        unknown
      >,
      {
        onSuccess: () => {
          toast.success("Profile updated successfully!");
          onClose();
        },
        onError: () =>
          toast.error("Failed to update profile. Please try again."),
      },
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      data-ocid="dashboard.profile_modal"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-card border border-border rounded-2xl p-6 w-full max-w-md shadow-xl"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold font-display text-foreground">
            Edit Profile
          </h2>
          <button
            type="button"
            data-ocid="dashboard.profile_modal.close_button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="profile-name"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Full Name
            </label>
            <input
              id="profile-name"
              data-ocid="dashboard.profile_modal.name_input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
            />
          </div>
          <div>
            <label
              htmlFor="profile-phone"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Phone Number
            </label>
            <input
              id="profile-phone"
              data-ocid="dashboard.profile_modal.phone_input"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
            />
          </div>
          <div>
            <label
              htmlFor="profile-college"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              College
            </label>
            <input
              id="profile-college"
              data-ocid="dashboard.profile_modal.college_input"
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="Enter your college name"
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="profile-branch"
                className="text-xs font-medium text-muted-foreground block mb-1.5"
              >
                Branch
              </label>
              <input
                id="profile-branch"
                data-ocid="dashboard.profile_modal.branch_input"
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="e.g. CSE"
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
              />
            </div>
            <div>
              <label
                htmlFor="profile-year"
                className="text-xs font-medium text-muted-foreground block mb-1.5"
              >
                Year
              </label>
              <select
                id="profile-year"
                data-ocid="dashboard.profile_modal.year_select"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-smooth"
              >
                <option value="">Select</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <Button
            data-ocid="dashboard.profile_modal.cancel_button"
            variant="secondary"
            size="md"
            className="flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            data-ocid="dashboard.profile_modal.save_button"
            variant="primary"
            size="md"
            className="flex-1"
            onClick={handleSave}
            disabled={upsertProfile.isPending || !name.trim()}
          >
            {upsertProfile.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
            ) : (
              <Save className="h-4 w-4 mr-1.5" />
            )}
            Save Changes
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Authenticated Dashboard ──────────────────────────────────────────────────

function AuthenticatedDashboard() {
  const { identity, logout } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [showProfileModal, setShowProfileModal] = useState(false);

  const { data: profileRaw, isLoading: isProfileLoading } =
    useGetStudentProfile();
  const { data: enrollmentsRaw, isLoading: isEnrollmentsLoading } =
    useGetEnrollments();

  const profile = profileRaw as StudentProfile | null;
  const enrollments = (enrollmentsRaw as Enrollment[] | undefined) ?? [];

  const principalShort = identity
    ? `${identity.getPrincipal().toString().slice(0, 10)}…`
    : "";

  const handleLogout = () => {
    logout();
    queryClient.clear();
    toast.success("Logged out successfully");
  };

  const unreadCount = STATIC_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="dashboard.page"
    >
      {/* ─── Sticky dashboard header ──────────────────────────────── */}
      <header className="bg-card border-b border-border sticky top-0 z-40 shadow-sm">
        <Container>
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Brand link */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold font-display text-foreground hidden sm:block text-sm">
                HITL PVT LTD
              </span>
            </Link>

            {/* Right side: user info + actions */}
            <div className="flex items-center gap-3">
              {/* User identity — desktop only */}
              <div className="hidden md:flex items-center gap-2">
                <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center shrink-0">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground truncate max-w-[140px]">
                    {isProfileLoading ? (
                      <Skeleton className="h-3.5 w-24 inline-block" />
                    ) : (
                      profile?.name || principalShort
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Student</p>
                </div>
              </div>

              {/* Notification bell shortcut */}
              <button
                type="button"
                data-ocid="dashboard.header.notifications_button"
                onClick={() => setActiveTab("notifications")}
                aria-label="View notifications"
                className="relative h-9 w-9 rounded-lg flex items-center justify-center hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
                )}
              </button>

              {/* Logout */}
              <Button
                data-ocid="dashboard.logout_button"
                variant="secondary"
                size="sm"
                onClick={handleLogout}
                className="gap-1.5"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </Container>
      </header>

      {/* ─── Two-column layout: sidebar + content ─────────────────── */}
      <div className="flex flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Sidebar — desktop */}
        <aside className="hidden md:flex flex-col w-52 shrink-0">
          <nav className="bg-card border border-border rounded-2xl p-3 sticky top-[84px]">
            <p className="text-xs font-medium text-muted-foreground px-3 mb-2 uppercase tracking-wide">
              Navigation
            </p>
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                data-ocid={`dashboard.sidebar.${tab.id}_tab`}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
                  activeTab === tab.id
                    ? "gradient-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {tab.icon}
                {tab.label}
                {tab.id === "notifications" && unreadCount > 0 && (
                  <span
                    className={`ml-auto h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      activeTab === "notifications"
                        ? "bg-white text-primary"
                        : "bg-primary text-white"
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Welcome banner */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-xl font-bold font-display text-foreground">
              Welcome back,{" "}
              <span className="gradient-text">
                {isProfileLoading
                  ? "Student"
                  : profile?.name?.split(" ")[0] || "Student"}
              </span>{" "}
              👋
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Track your progress and manage your learning from here.
            </p>
          </motion.div>

          {/* Mobile tab bar */}
          <div
            className="md:hidden flex gap-1 bg-card border border-border rounded-xl p-1 mb-5"
            data-ocid="dashboard.mobile_tabs"
          >
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                data-ocid={`dashboard.mobile.${tab.id}_tab`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition-smooth ${
                  activeTab === tab.id
                    ? "gradient-primary text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.icon}
                <span className="hidden xs:inline">{tab.label}</span>
                {tab.id === "notifications" && unreadCount > 0 && (
                  <span
                    className={`h-4 w-4 rounded-full flex items-center justify-center text-xs font-bold ${
                      activeTab === "notifications"
                        ? "bg-white text-primary"
                        : "bg-primary text-white"
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          {activeTab === "overview" && (
            <OverviewTab
              profile={profile}
              enrollments={enrollments}
              isProfileLoading={isProfileLoading}
              onEditProfile={() => setShowProfileModal(true)}
            />
          )}
          {activeTab === "courses" && (
            <CoursesTab
              enrollments={enrollments}
              isLoading={isEnrollmentsLoading}
            />
          )}
          {activeTab === "notifications" && <NotificationsTab />}
        </main>
      </div>

      {/* Profile edit modal */}
      {showProfileModal && (
        <ProfileEditModal
          profile={profile}
          onClose={() => setShowProfileModal(false)}
        />
      )}
    </div>
  );
}

// ─── Dashboard Page (auth guard) ──────────────────────────────────────────────

export default function Dashboard() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return <AuthenticatedDashboard />;
}
