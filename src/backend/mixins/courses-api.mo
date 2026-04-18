// mixins/courses-api.mo
// Public API mixin for courses, enrollments, and payments.
// State slices are injected from main.mo; all business logic is in lib/courses.mo.

import List        "mo:core/List";
import CourseTypes "../types/courses";
import CommonTypes "../types/common";
import CoursesLib  "../lib/courses";

// State slices injected from main.mo:
//   courses        - List<Course>         — all courses
//   enrollments    - List<Enrollment>     — all enrollment records
//   payments       - List<Payment>        — all payment records
//   courseCounter  - { var next : Nat }   — auto-increment for course ids
//   enrollCounter  - { var next : Nat }   — auto-increment for enrollment ids
//   paymentCounter - { var next : Nat }   — auto-increment for payment ids
//   adminPrincipal - Principal            — the canister owner (set at init)
mixin (
  courses        : List.List<CourseTypes.Course>,
  enrollments    : List.List<CourseTypes.Enrollment>,
  payments       : List.List<CourseTypes.Payment>,
  courseCounter  : { var next : Nat },
  enrollCounter  : { var next : Nat },
  paymentCounter : { var next : Nat },
  adminPrincipal : Principal,
) {
  // ── Courses ───────────────────────────────────────────────────────────────

  /// Returns all courses (active and inactive).
  public query func getCourses() : async [CourseTypes.Course] {
    CoursesLib.listCourses(courses)
  };

  /// Returns a single course by id, or null if not found.
  public query func getCourse(id : Nat) : async ?CourseTypes.Course {
    CoursesLib.getCourse(courses, id)
  };

  /// Creates a new course. Admin only — validates fee > 0 and non-empty title.
  public shared ({ caller }) func createCourse(
    input : CourseTypes.CourseInput
  ) : async CommonTypes.Result<CourseTypes.Course, Text> {
    if (caller != adminPrincipal) {
      return #err("Unauthorized: admin only");
    };
    CoursesLib.createCourse(courses, courseCounter, input)
  };

  /// Updates an existing course. Admin only.
  public shared ({ caller }) func updateCourse(
    id    : Nat,
    input : CourseTypes.CourseInput,
  ) : async CommonTypes.Result<CourseTypes.Course, Text> {
    if (caller != adminPrincipal) {
      return #err("Unauthorized: admin only");
    };
    CoursesLib.updateCourse(courses, id, input)
  };

  // ── Enrollments ───────────────────────────────────────────────────────────

  /// Returns the caller's own enrollments.
  public shared query ({ caller }) func getEnrollments() : async [CourseTypes.Enrollment] {
    CoursesLib.getStudentEnrollments(enrollments, caller)
  };

  /// Returns enrollments for a specific student (admin or the student themselves).
  public shared query ({ caller }) func getStudentEnrollments(
    studentId : Principal
  ) : async [CourseTypes.Enrollment] {
    if (caller != adminPrincipal and caller != studentId) {
      return [];
    };
    CoursesLib.getStudentEnrollments(enrollments, studentId)
  };

  // ── Payments ──────────────────────────────────────────────────────────────

  /// Creates a pending payment session for a course.
  /// The caller must be authenticated. Returns the session id.
  public shared ({ caller }) func createPaymentSession(
    courseId : Nat,
    email    : Text,
  ) : async CommonTypes.Result<Text, Text> {
    // Look up the course to get the fee amount
    switch (CoursesLib.getCourse(courses, courseId)) {
      case null { #err("Course not found") };
      case (?course) {
        CoursesLib.createPaymentSession(
          payments, paymentCounter, caller, courseId, email, course.fee
        )
      };
    }
  };

  /// Confirms a completed payment session and creates the enrollment.
  public shared ({ caller }) func confirmPayment(
    sessionId : Text,
    courseId  : Nat,
  ) : async CommonTypes.Result<CourseTypes.Enrollment, Text> {
    CoursesLib.confirmPayment(
      payments, enrollments, enrollCounter,
      sessionId, courseId, caller
    )
  };

  /// Returns all payment records. Admin only.
  public shared query ({ caller }) func getPayments() : async [CourseTypes.Payment] {
    if (caller != adminPrincipal) {
      return [];
    };
    CoursesLib.listPayments(payments)
  };
};
