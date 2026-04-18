// types/courses.mo
// Domain-specific types for courses, enrollments, and payments.
import CommonTypes "common";

module {
  /// A course offered by HITL PVT LTD
  public type Course = {
    id          : CommonTypes.Id;
    title       : Text;
    description : Text;
    duration    : Text;       // e.g. "3 months", "6 weeks"
    fee         : Nat;        // in paise (smallest currency unit)
    category    : Text;       // e.g. "Programming", "Web Development"
    isActive    : Bool;
  };

  /// Input type for creating/updating a course (no id field)
  public type CourseInput = {
    title       : Text;
    description : Text;
    duration    : Text;
    fee         : Nat;
    category    : Text;
    isActive    : Bool;
  };

  /// Tracks a student's enrollment in a course
  public type Enrollment = {
    id          : CommonTypes.Id;
    studentId   : Principal;
    courseId    : CommonTypes.Id;
    enrolledAt  : CommonTypes.Timestamp;
    progress    : Nat;   // 0–100 percentage
    isCompleted : Bool;
  };

  /// A payment / transaction record
  public type Payment = {
    id              : CommonTypes.Id;
    studentId       : Principal;
    courseId        : CommonTypes.Id;
    amount          : Nat;                        // in paise
    stripeSessionId : Text;
    status          : CommonTypes.PaymentStatus;
    createdAt       : CommonTypes.Timestamp;
  };
};
