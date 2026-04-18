// lib/courses.mo
// Domain logic for course management, enrollments, and payments.
// All functions are pure/functional — state is injected by the caller.

import List    "mo:core/List";
import Map     "mo:core/Map";
import Time    "mo:core/Time";

import CommonTypes "../types/common";
import CourseTypes  "../types/courses";

module {
  // ── Type aliases ──────────────────────────────────────────────────────────

  public type Course       = CourseTypes.Course;
  public type CourseInput  = CourseTypes.CourseInput;
  public type Enrollment   = CourseTypes.Enrollment;
  public type Payment      = CourseTypes.Payment;
  public type Result<T, E> = CommonTypes.Result<T, E>;

  // ── Courses ───────────────────────────────────────────────────────────────

  /// Returns all courses in the store as an immutable array.
  public func listCourses(courses : List.List<Course>) : [Course] {
    courses.toArray()
  };

  /// Returns a single course by id, or null if not found.
  public func getCourse(courses : List.List<Course>, id : Nat) : ?Course {
    courses.find(func(c) { c.id == id })
  };

  /// Creates a new course and appends it to the store.
  /// Validates that title is non-empty and fee > 0.
  public func createCourse(
    courses : List.List<Course>,
    counter : { var next : Nat },
    input   : CourseInput,
  ) : Result<Course, Text> {
    // Validation
    if (input.title == "") {
      return #err("Course title must not be empty");
    };
    if (input.fee == 0) {
      return #err("Course fee must be greater than zero");
    };
    // Assign id and persist
    let id = counter.next;
    counter.next += 1;
    let course : Course = {
      id          = id;
      title       = input.title;
      description = input.description;
      duration    = input.duration;
      fee         = input.fee;
      category    = input.category;
      isActive    = input.isActive;
    };
    courses.add(course);
    #ok(course)
  };

  /// Updates an existing course by id. Returns the updated course or an error.
  public func updateCourse(
    courses : List.List<Course>,
    id      : Nat,
    input   : CourseInput,
  ) : Result<Course, Text> {
    if (input.title == "") {
      return #err("Course title must not be empty");
    };
    if (input.fee == 0) {
      return #err("Course fee must be greater than zero");
    };
    // Find the course and update in-place
    var found = false;
    var updated : ?Course = null;
    courses.mapInPlace(func(c) {
      if (c.id == id) {
        let u : Course = {
          id          = c.id;
          title       = input.title;
          description = input.description;
          duration    = input.duration;
          fee         = input.fee;
          category    = input.category;
          isActive    = input.isActive;
        };
        found   := true;
        updated := ?u;
        u
      } else { c }
    });
    switch (updated) {
      case (?u) { #ok(u) };
      case null { #err("Course not found") };
    }
  };

  // ── Enrollments ───────────────────────────────────────────────────────────

  /// Returns all enrollments in the store.
  public func listEnrollments(enrollments : List.List<Enrollment>) : [Enrollment] {
    enrollments.toArray()
  };

  /// Returns all enrollments belonging to a specific student.
  public func getStudentEnrollments(
    enrollments : List.List<Enrollment>,
    studentId   : Principal,
  ) : [Enrollment] {
    enrollments.filter(func(e) { e.studentId == studentId }).toArray()
  };

  /// Creates an enrollment record after a confirmed payment.
  public func createEnrollment(
    enrollments : List.List<Enrollment>,
    counter     : { var next : Nat },
    studentId   : Principal,
    courseId    : Nat,
  ) : Enrollment {
    let id = counter.next;
    counter.next += 1;
    let enrollment : Enrollment = {
      id          = id;
      studentId   = studentId;
      courseId    = courseId;
      enrolledAt  = Time.now();
      progress    = 0;
      isCompleted = false;
    };
    enrollments.add(enrollment);
    enrollment
  };

  // ── Payments ──────────────────────────────────────────────────────────────

  /// Returns all payment records (admin use only).
  public func listPayments(payments : List.List<Payment>) : [Payment] {
    payments.toArray()
  };

  /// Creates a pending payment session and returns a unique session id.
  /// The session id is a deterministic text derived from the payment id.
  public func createPaymentSession(
    payments  : List.List<Payment>,
    counter   : { var next : Nat },
    studentId : Principal,
    courseId  : Nat,
    _email    : Text,   // reserved for future email-notification use
    amount    : Nat,
  ) : Result<Text, Text> {
    let id        = counter.next;
    counter.next += 1;
    // Simple session id: "session-<paymentId>-<courseId>"
    let sessionId = "session-" # id.toText() # "-" # courseId.toText();
    let payment : Payment = {
      id              = id;
      studentId       = studentId;
      courseId        = courseId;
      amount          = amount;
      stripeSessionId = sessionId;
      status          = #pending;
      createdAt       = Time.now();
    };
    payments.add(payment);
    #ok(sessionId)
  };

  /// Marks a payment as completed and creates the resulting enrollment.
  /// Returns an error if the session is not found or already processed.
  public func confirmPayment(
    payments      : List.List<Payment>,
    enrollments   : List.List<Enrollment>,
    enrollCounter : { var next : Nat },
    sessionId     : Text,
    courseId      : Nat,
    studentId     : Principal,
  ) : Result<Enrollment, Text> {
    // Find matching pending payment
    let paymentOpt = payments.find(func(p) {
      p.stripeSessionId == sessionId and p.status == #pending
    });
    switch (paymentOpt) {
      case null { #err("Payment session not found or already processed") };
      case (?_p) {
        // Mark payment as completed
        payments.mapInPlace(func(p) {
          if (p.stripeSessionId == sessionId) {
            { p with status = #completed }
          } else { p }
        });
        // Create the enrollment record
        let enrollment = createEnrollment(enrollments, enrollCounter, studentId, courseId);
        #ok(enrollment)
      };
    }
  };
};
