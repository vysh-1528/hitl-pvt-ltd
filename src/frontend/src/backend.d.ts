import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type Result_2 = {
    __kind__: "ok";
    ok: Course;
} | {
    __kind__: "err";
    err: string;
};
export interface Enrollment {
    id: Id;
    studentId: Principal;
    isCompleted: boolean;
    progress: bigint;
    enrolledAt: Timestamp;
    courseId: Id;
}
export type Result_5 = {
    __kind__: "ok";
    ok: Enrollment;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: WorkshopBooking;
} | {
    __kind__: "err";
    err: string;
};
export interface WorkshopBookingInput {
    topic: string;
    coordinatorName: string;
    collegeName: string;
    email: string;
    preferredDate: string;
    notes: string;
    phone: string;
    timeSlot: string;
}
export interface WorkshopBooking {
    id: Id;
    status: BookingStatus;
    topic: string;
    coordinatorName: string;
    collegeName: string;
    createdAt: Timestamp;
    email: string;
    preferredDate: string;
    notes: string;
    phone: string;
    timeSlot: string;
}
export type Result_4 = {
    __kind__: "ok";
    ok: ContactMessage;
} | {
    __kind__: "err";
    err: string;
};
export interface Payment {
    id: Id;
    status: PaymentStatus;
    studentId: Principal;
    createdAt: Timestamp;
    stripeSessionId: string;
    amount: bigint;
    courseId: Id;
}
export interface StudentProfile {
    principal: Principal;
    name: string;
    createdAt: Timestamp;
    email: string;
}
export type Result = {
    __kind__: "ok";
    ok: StudentProfile;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface CourseInput {
    fee: bigint;
    title: string;
    duration: string;
    description: string;
    isActive: boolean;
    category: string;
}
export interface Course {
    id: Id;
    fee: bigint;
    title: string;
    duration: string;
    description: string;
    isActive: boolean;
    category: string;
}
export type Id = bigint;
export interface Internship {
    id: Id;
    duration: string;
    domain: string;
    description: string;
    isActive: boolean;
    certification: boolean;
}
export interface ContactMessageInput {
    subject: string;
    name: string;
    email: string;
    message: string;
}
export interface ContactMessage {
    id: Id;
    subject: string;
    name: string;
    createdAt: Timestamp;
    email: string;
    message: string;
}
export interface Project {
    id: Id;
    title: string;
    description: string;
    level: ProjectLevel;
    isRealTime: boolean;
    technologies: Array<string>;
    category: ProjectCategory;
}
export interface BackendInterface {
    confirmPayment(sessionId: string, courseId: bigint): Promise<Result_5>;
    createCourse(input: CourseInput): Promise<Result_2>;
    createPaymentSession(courseId: bigint, email: string): Promise<Result_3>;
    createWorkshopBooking(input: WorkshopBookingInput): Promise<Result_1>;
    getAdminStats(): Promise<AdminStats>;
    getCourse(id: bigint): Promise<Course | null>;
    getCourses(): Promise<Array<Course>>;
    getEnrollments(): Promise<Array<Enrollment>>;
    getInternships(): Promise<Array<Internship>>;
    getPayments(): Promise<Array<Payment>>;
    getProjects(): Promise<Array<Project>>;
    getStudentEnrollments(studentId: Principal): Promise<Array<Enrollment>>;
    getStudentProfile(): Promise<StudentProfile | null>;
    getWorkshopBookings(): Promise<Array<WorkshopBooking>>;
    submitContactMessage(input: ContactMessageInput): Promise<Result_4>;
    subscribeNewsletter(email: string): Promise<Result_3>;
    updateCourse(id: bigint, input: CourseInput): Promise<Result_2>;
    updateWorkshopBookingStatus(id: bigint, status: BookingStatus): Promise<Result_1>;
    upsertStudentProfile(name: string, email: string): Promise<Result>;
}
export interface AdminStats {
    totalEnrollments: bigint;
    totalStudents: bigint;
    totalRevenue: bigint;
    totalCourses: bigint;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum PaymentStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum ProjectCategory {
    IT = "IT",
    CSE = "CSE",
    ECE = "ECE"
}
export enum ProjectLevel {
    major = "major",
    mini = "mini"
}
export interface backendInterface extends BackendInterface {
}
