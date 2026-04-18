// ─── Shared Domain Types ────────────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  instructor: string;
  thumbnail?: string;
  enrolledCount: number;
  rating: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  domain: string;
  technology: string[];
  type: "Mini" | "Major";
  price: number;
}

export interface Internship {
  id: string;
  title: string;
  description: string;
  domain: string;
  duration: string;
  stipend: string;
  openings: number;
}

export interface Workshop {
  id: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  venue: string;
  targetAudience: string;
  fee: number;
}

export interface WorkshopBooking {
  id: string;
  workshopId: string;
  studentName: string;
  email: string;
  phone: string;
  college: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  year: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  courseTitle: string;
  studentId: string;
  status: "active" | "completed";
  enrolledAt: string;
  progress: number;
}

export interface Payment {
  id: string;
  studentId: string;
  courseId: string;
  amount: number;
  status: "pending" | "success" | "failed";
  createdAt: string;
  razorpayOrderId?: string;
}

export interface AdminStats {
  totalStudents: number;
  totalCourses: number;
  totalRevenue: number;
  activeEnrollments: number;
  pendingWorkshops: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface NewsletterSubscription {
  email: string;
}

// ─── Nav Link Type ───────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

// ─── WhatsApp Option ─────────────────────────────────────────────────────────

export interface WhatsAppOption {
  label: string;
  message: string;
  icon: string;
}
