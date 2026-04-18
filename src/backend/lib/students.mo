// lib/students.mo
// Domain logic for student profiles and admin statistics.

import Map     "mo:core/Map";
import List    "mo:core/List";
import Time    "mo:core/Time";

import CommonTypes  "../types/common";
import StudentTypes "../types/students";
import CourseTypes  "../types/courses";

module {
  // ── Type aliases ──────────────────────────────────────────────────────────

  public type StudentProfile = StudentTypes.StudentProfile;
  public type AdminStats     = StudentTypes.AdminStats;
  public type Enrollment     = CourseTypes.Enrollment;
  public type Payment        = CourseTypes.Payment;
  public type Result<T, E>   = CommonTypes.Result<T, E>;

  // ── Student profile ───────────────────────────────────────────────────────

  /// Returns the profile for the given principal, or null if not registered.
  public func getProfile(
    profiles  : Map.Map<Principal, StudentProfile>,
    principal : Principal,
  ) : ?StudentProfile {
    profiles.get(principal)
  };

  /// Creates or updates the student profile for the given principal.
  /// Validates that name and email are non-empty.
  public func upsertProfile(
    profiles  : Map.Map<Principal, StudentProfile>,
    principal : Principal,
    name      : Text,
    email     : Text,
  ) : Result<StudentProfile, Text> {
    if (name == "") {
      return #err("Name must not be empty");
    };
    if (email == "") {
      return #err("Email must not be empty");
    };
    // Preserve original createdAt when updating an existing profile
    let now = Time.now();
    let createdAt = switch (profiles.get(principal)) {
      case (?existing) { existing.createdAt };
      case null        { now };
    };
    let profile : StudentProfile = {
      principal = principal;
      name      = name;
      email     = email;
      createdAt = createdAt;
    };
    profiles.add(principal, profile);
    #ok(profile)
  };

  // ── Admin stats ───────────────────────────────────────────────────────────

  /// Computes aggregate statistics across students, courses, enrollments, and payments.
  public func computeAdminStats(
    profiles     : Map.Map<Principal, StudentProfile>,
    enrollments  : [CourseTypes.Enrollment],
    payments     : [CourseTypes.Payment],
    totalCourses : Nat,
  ) : AdminStats {
    // Sum of completed payment amounts
    let totalRevenue = payments.foldLeft(0 : Nat, func(acc : Nat, p : CourseTypes.Payment) : Nat {
      if (p.status == #completed) { acc + p.amount } else { acc }
    });
    {
      totalStudents    = profiles.size();
      totalRevenue     = totalRevenue;
      totalCourses     = totalCourses;
      totalEnrollments = enrollments.size();
    }
  };
};
