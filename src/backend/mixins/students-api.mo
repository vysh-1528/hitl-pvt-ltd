// mixins/students-api.mo
// Public API mixin for student profiles and admin statistics.
// State slices are injected from main.mo; business logic lives in lib/students.mo.

import Map          "mo:core/Map";
import List         "mo:core/List";
import StudentTypes "../types/students";
import CourseTypes  "../types/courses";
import CommonTypes  "../types/common";
import StudentsLib  "../lib/students";

// State slices injected from main.mo:
//   profiles       - Map<Principal, StudentProfile> — all student profiles
//   enrollments    - List<Enrollment>               — used for admin stats
//   payments       - List<Payment>                  — used for revenue stats
//   courseCount    - { var total : Nat }             — count of seeded + created courses
//   adminPrincipal - Principal                       — the canister owner
mixin (
  profiles       : Map.Map<Principal, StudentTypes.StudentProfile>,
  enrollments    : List.List<CourseTypes.Enrollment>,
  payments       : List.List<CourseTypes.Payment>,
  courseCount    : { var total : Nat },
  adminPrincipal : Principal,
) {
  /// Returns the student profile of the calling principal.
  public shared query ({ caller }) func getStudentProfile()
    : async ?StudentTypes.StudentProfile
  {
    StudentsLib.getProfile(profiles, caller)
  };

  /// Creates or updates the student profile for the calling principal.
  public shared ({ caller }) func upsertStudentProfile(
    name  : Text,
    email : Text,
  ) : async CommonTypes.Result<StudentTypes.StudentProfile, Text> {
    StudentsLib.upsertProfile(profiles, caller, name, email)
  };

  /// Returns aggregate statistics across the whole platform. Admin only.
  public shared query ({ caller }) func getAdminStats()
    : async StudentTypes.AdminStats
  {
    if (caller != adminPrincipal) {
      return { totalStudents = 0; totalRevenue = 0; totalCourses = 0; totalEnrollments = 0 };
    };
    StudentsLib.computeAdminStats(
      profiles,
      enrollments.toArray(),
      payments.toArray(),
      courseCount.total,
    )
  };
};
