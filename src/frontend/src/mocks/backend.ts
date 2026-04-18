import type { backendInterface } from "../backend";
import {
  BookingStatus,
  PaymentStatus,
  ProjectCategory,
  ProjectLevel,
} from "../backend";

export const mockBackend: backendInterface = {
  confirmPayment: async (_sessionId: string, _courseId: bigint) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(1),
      studentId: { _isPrincipal: true, toString: () => "aaaaa-aa" } as any,
      isCompleted: false,
      progress: BigInt(0),
      enrolledAt: BigInt(Date.now()) * BigInt(1_000_000),
      courseId: BigInt(1),
    },
  }),
  createCourse: async (_input) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(6),
      fee: BigInt(10000),
      title: "New Course",
      duration: "30 days",
      description: "A new course description.",
      isActive: true,
      category: "Programming",
    },
  }),
  createPaymentSession: async (_courseId, _email) => ({
    __kind__: "ok" as const,
    ok: "mock-stripe-session-id",
  }),
  createWorkshopBooking: async (_input) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(1),
      status: BookingStatus.pending,
      topic: "Advanced React",
      coordinatorName: "Dr. Ramesh Kumar",
      collegeName: "JNTU Hyderabad",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      email: "coordinator@jntu.edu",
      preferredDate: "2026-05-15",
      notes: "Please include live coding sessions.",
      phone: "9553650061",
      timeSlot: "10:00 AM - 12:00 PM",
    },
  }),
  getAdminStats: async () => ({
    totalEnrollments: BigInt(245),
    totalStudents: BigInt(198),
    totalRevenue: BigInt(2450000),
    totalCourses: BigInt(5),
  }),
  getCourse: async (_id) => ({
    id: BigInt(1),
    fee: BigInt(15000),
    title: "Full Stack Java",
    duration: "90 days",
    description:
      "End-to-end Java web development covering Spring Boot, REST APIs, and React frontend.",
    isActive: true,
    category: "Programming",
  }),
  getCourses: async () => [
    {
      id: BigInt(1),
      fee: BigInt(15000),
      title: "Full Stack Java",
      duration: "90 days",
      description:
        "End-to-end Java web development covering Spring Boot, REST APIs, and React frontend.",
      isActive: true,
      category: "Programming",
    },
    {
      id: BigInt(2),
      fee: BigInt(12000),
      title: "Full Stack Python",
      duration: "90 days",
      description:
        "Python full-stack development with Django/Flask backend and React or Vue frontend.",
      isActive: true,
      category: "Programming",
    },
    {
      id: BigInt(3),
      fee: BigInt(10000),
      title: "Data Analyst",
      duration: "60 days",
      description:
        "Data analysis, visualization, and reporting using Python, Pandas, Matplotlib, and SQL.",
      isActive: true,
      category: "Data Science",
    },
    {
      id: BigInt(4),
      fee: BigInt(8000),
      title: "Power BI",
      duration: "45 days",
      description:
        "Business intelligence dashboards and reports using Microsoft Power BI Desktop and Service.",
      isActive: true,
      category: "Data Science",
    },
    {
      id: BigInt(5),
      fee: BigInt(7000),
      title: "Digital Marketing",
      duration: "45 days",
      description:
        "SEO, SEM, social media strategy, email marketing, and Google Analytics.",
      isActive: true,
      category: "Marketing",
    },
  ],
  getEnrollments: async () => [
    {
      id: BigInt(1),
      studentId: { _isPrincipal: true, toString: () => "aaaaa-aa" } as any,
      isCompleted: false,
      progress: BigInt(45),
      enrolledAt: BigInt(Date.now()) * BigInt(1_000_000),
      courseId: BigInt(1),
    },
  ],
  getInternships: async () => [
    {
      id: BigInt(1),
      domain: "Web Development",
      duration: "3 months",
      certification: true,
      description:
        "Hands-on internship building real-world web applications with modern stacks.",
      isActive: true,
    },
    {
      id: BigInt(2),
      domain: "Data Analyst",
      duration: "2 months",
      certification: true,
      description:
        "Practical training in data cleaning, EDA, and dashboard creation using Python and SQL.",
      isActive: true,
    },
    {
      id: BigInt(3),
      domain: "AI/ML",
      duration: "3 months",
      certification: true,
      description:
        "Machine learning model development, training, and deployment using Python and TensorFlow.",
      isActive: true,
    },
    {
      id: BigInt(4),
      domain: "Digital Marketing",
      duration: "2 months",
      certification: true,
      description:
        "Live campaigns, SEO audits, and social media strategy execution under mentorship.",
      isActive: true,
    },
  ],
  getPayments: async () => [
    {
      id: BigInt(1),
      status: PaymentStatus.completed,
      studentId: { _isPrincipal: true, toString: () => "aaaaa-aa" } as any,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      stripeSessionId: "mock-session-001",
      amount: BigInt(15000),
      courseId: BigInt(1),
    },
  ],
  getProjects: async () => [
    {
      id: BigInt(1),
      title: "Real-Time Chat App",
      description:
        "A live messaging platform supporting rooms, private chats, and file sharing.",
      level: ProjectLevel.major,
      isRealTime: true,
      technologies: ["React", "Node.js", "WebSockets", "MongoDB"],
      category: ProjectCategory.CSE,
    },
    {
      id: BigInt(2),
      title: "E-Commerce Platform",
      description:
        "Full-featured online store with product catalogue, cart, orders, and checkout.",
      level: ProjectLevel.major,
      isRealTime: false,
      technologies: ["React", "Express.js", "MySQL", "Razorpay"],
      category: ProjectCategory.IT,
    },
    {
      id: BigInt(3),
      title: "Hospital Management System",
      description:
        "Appointment scheduling, patient records, billing, and doctor dashboard.",
      level: ProjectLevel.major,
      isRealTime: false,
      technologies: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
      category: ProjectCategory.CSE,
    },
    {
      id: BigInt(4),
      title: "AI-Powered Resume Builder",
      description:
        "Generates professional resumes from user input using GPT-based suggestions.",
      level: ProjectLevel.mini,
      isRealTime: false,
      technologies: ["Python", "Flask", "OpenAI API", "React"],
      category: ProjectCategory.IT,
    },
  ],
  getStudentEnrollments: async (_studentId) => [
    {
      id: BigInt(1),
      studentId: { _isPrincipal: true, toString: () => "aaaaa-aa" } as any,
      isCompleted: false,
      progress: BigInt(45),
      enrolledAt: BigInt(Date.now()) * BigInt(1_000_000),
      courseId: BigInt(1),
    },
  ],
  getStudentProfile: async () => ({
    principal: { _isPrincipal: true, toString: () => "aaaaa-aa" } as any,
    name: "Rahul Sharma",
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
    email: "rahul.sharma@example.com",
  }),
  getWorkshopBookings: async () => [
    {
      id: BigInt(1),
      status: BookingStatus.pending,
      topic: "Advanced React",
      coordinatorName: "Dr. Ramesh Kumar",
      collegeName: "JNTU Hyderabad",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      email: "coordinator@jntu.edu",
      preferredDate: "2026-05-15",
      notes: "Please include live coding sessions.",
      phone: "9553650061",
      timeSlot: "10:00 AM - 12:00 PM",
    },
  ],
  submitContactMessage: async (_input) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(1),
      subject: "General Inquiry",
      name: "Test User",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      email: "test@example.com",
      message: "I'd like to learn more about your courses.",
    },
  }),
  subscribeNewsletter: async (_email) => ({
    __kind__: "ok" as const,
    ok: "Subscribed successfully!",
  }),
  updateCourse: async (_id, _input) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(1),
      fee: BigInt(15000),
      title: "Full Stack Java",
      duration: "90 days",
      description:
        "End-to-end Java web development covering Spring Boot, REST APIs, and React frontend.",
      isActive: true,
      category: "Programming",
    },
  }),
  updateWorkshopBookingStatus: async (_id, _status) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(1),
      status: BookingStatus.confirmed,
      topic: "Advanced React",
      coordinatorName: "Dr. Ramesh Kumar",
      collegeName: "JNTU Hyderabad",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      email: "coordinator@jntu.edu",
      preferredDate: "2026-05-15",
      notes: "",
      phone: "9553650061",
      timeSlot: "10:00 AM - 12:00 PM",
    },
  }),
  upsertStudentProfile: async (_name, _email) => ({
    __kind__: "ok" as const,
    ok: {
      principal: { _isPrincipal: true, toString: () => "aaaaa-aa" } as any,
      name: "Rahul Sharma",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      email: "rahul.sharma@example.com",
    },
  }),
};
