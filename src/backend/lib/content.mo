// lib/content.mo
// Domain logic for projects, internships, workshop bookings,
// contact messages, and newsletter subscriptions.

import List    "mo:core/List";
import Map     "mo:core/Map";
import Time    "mo:core/Time";

import CommonTypes  "../types/common";
import ContentTypes "../types/content";

module {
  // ── Type aliases ──────────────────────────────────────────────────────────

  public type Project                = ContentTypes.Project;
  public type Internship             = ContentTypes.Internship;
  public type WorkshopBooking        = ContentTypes.WorkshopBooking;
  public type WorkshopBookingInput   = ContentTypes.WorkshopBookingInput;
  public type ContactMessage         = ContentTypes.ContactMessage;
  public type ContactMessageInput    = ContentTypes.ContactMessageInput;
  public type NewsletterSubscription = ContentTypes.NewsletterSubscription;
  public type Result<T, E>           = CommonTypes.Result<T, E>;

  // ── Projects ──────────────────────────────────────────────────────────────

  /// Returns all projects in the store as an immutable array.
  public func listProjects(projects : List.List<Project>) : [Project] {
    projects.toArray()
  };

  // ── Internships ───────────────────────────────────────────────────────────

  /// Returns all active internship listings.
  public func listInternships(internships : List.List<Internship>) : [Internship] {
    internships.filter(func(i) { i.isActive }).toArray()
  };

  // ── Workshop bookings ─────────────────────────────────────────────────────

  /// Creates a new workshop booking with pending status.
  /// Validates that required fields are non-empty.
  public func createWorkshopBooking(
    bookings : List.List<WorkshopBooking>,
    counter  : { var next : Nat },
    input    : WorkshopBookingInput,
  ) : Result<WorkshopBooking, Text> {
    if (input.collegeName == "") {
      return #err("College name must not be empty");
    };
    if (input.coordinatorName == "") {
      return #err("Coordinator name must not be empty");
    };
    if (input.phone == "") {
      return #err("Phone number must not be empty");
    };
    if (input.email == "") {
      return #err("Email must not be empty");
    };
    if (input.topic == "") {
      return #err("Workshop topic must not be empty");
    };
    if (input.preferredDate == "") {
      return #err("Preferred date must not be empty");
    };
    let id = counter.next;
    counter.next += 1;
    let booking : WorkshopBooking = {
      id              = id;
      collegeName     = input.collegeName;
      coordinatorName = input.coordinatorName;
      phone           = input.phone;
      email           = input.email;
      topic           = input.topic;
      preferredDate   = input.preferredDate;
      timeSlot        = input.timeSlot;
      notes           = input.notes;
      createdAt       = Time.now();
      status          = #pending;
    };
    bookings.add(booking);
    #ok(booking)
  };

  /// Returns all workshop bookings (admin use only).
  public func listWorkshopBookings(bookings : List.List<WorkshopBooking>) : [WorkshopBooking] {
    bookings.toArray()
  };

  /// Updates the status of a workshop booking. Returns error if id not found.
  public func updateWorkshopBookingStatus(
    bookings : List.List<WorkshopBooking>,
    id       : Nat,
    status   : CommonTypes.BookingStatus,
  ) : Result<WorkshopBooking, Text> {
    var updated : ?WorkshopBooking = null;
    bookings.mapInPlace(func(b) {
      if (b.id == id) {
        let u = { b with status = status };
        updated := ?u;
        u
      } else { b }
    });
    switch (updated) {
      case (?u) { #ok(u) };
      case null { #err("Workshop booking not found") };
    }
  };

  // ── Contact messages ──────────────────────────────────────────────────────

  /// Stores a contact form submission.
  /// Validates that name, email, and message are non-empty.
  public func submitContactMessage(
    messages : List.List<ContactMessage>,
    counter  : { var next : Nat },
    input    : ContactMessageInput,
  ) : Result<ContactMessage, Text> {
    if (input.name == "") {
      return #err("Name must not be empty");
    };
    if (input.email == "") {
      return #err("Email must not be empty");
    };
    if (input.message == "") {
      return #err("Message must not be empty");
    };
    let id = counter.next;
    counter.next += 1;
    let msg : ContactMessage = {
      id        = id;
      name      = input.name;
      email     = input.email;
      subject   = input.subject;
      message   = input.message;
      createdAt = Time.now();
    };
    messages.add(msg);
    #ok(msg)
  };

  // ── Newsletter ────────────────────────────────────────────────────────────

  /// Subscribes an email address to the newsletter.
  /// Returns an error if the email is already subscribed.
  public func subscribeNewsletter(
    subs  : Map.Map<Text, NewsletterSubscription>,
    email : Text,
  ) : Result<Text, Text> {
    if (email == "") {
      return #err("Email must not be empty");
    };
    switch (subs.get(email)) {
      case (?_) { #err("Email is already subscribed") };
      case null {
        let sub : NewsletterSubscription = {
          email        = email;
          subscribedAt = Time.now();
        };
        subs.add(email, sub);
        #ok("Successfully subscribed to newsletter")
      };
    }
  };
};
