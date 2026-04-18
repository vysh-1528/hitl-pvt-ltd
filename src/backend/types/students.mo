// types/students.mo
// Domain-specific types for student profiles and admin statistics.
import CommonTypes "common";

module {
  /// A student's profile record
  public type StudentProfile = {
    principal : Principal;
    email     : Text;
    name      : Text;
    createdAt : CommonTypes.Timestamp;
  };

  /// Aggregate admin statistics
  public type AdminStats = {
    totalStudents   : Nat;
    totalRevenue    : Nat;   // sum of completed payments in paise
    totalCourses    : Nat;
    totalEnrollments: Nat;
  };
};
