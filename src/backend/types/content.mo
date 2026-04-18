// types/content.mo
// Domain-specific types for projects, internships, workshops, contact messages,
// and newsletter subscriptions.
import CommonTypes "common";

module {
  /// Technology category for projects
  public type ProjectCategory = { #CSE; #IT; #ECE };

  /// Project complexity level
  public type ProjectLevel = { #mini; #major };

  /// A student project listing
  public type Project = {
    id           : CommonTypes.Id;
    title        : Text;
    description  : Text;
    technologies : [Text];
    category     : ProjectCategory;
    level        : ProjectLevel;
    isRealTime   : Bool;
  };

  /// An internship opportunity
  public type Internship = {
    id            : CommonTypes.Id;
    domain        : Text;
    duration      : Text;   // e.g. "2 months"
    certification : Bool;
    description   : Text;
    isActive      : Bool;
  };

  /// A workshop booking submitted by a college
  public type WorkshopBooking = {
    id                : CommonTypes.Id;
    collegeName       : Text;
    coordinatorName   : Text;
    phone             : Text;
    email             : Text;
    topic             : Text;
    preferredDate     : Text;   // ISO date string
    timeSlot          : Text;
    notes             : Text;
    createdAt         : CommonTypes.Timestamp;
    status            : CommonTypes.BookingStatus;
  };

  /// Input type for workshop booking (no id/createdAt/status)
  public type WorkshopBookingInput = {
    collegeName     : Text;
    coordinatorName : Text;
    phone           : Text;
    email           : Text;
    topic           : Text;
    preferredDate   : Text;
    timeSlot        : Text;
    notes           : Text;
  };

  /// A contact form message
  public type ContactMessage = {
    id        : CommonTypes.Id;
    name      : Text;
    email     : Text;
    subject   : Text;
    message   : Text;
    createdAt : CommonTypes.Timestamp;
  };

  /// Input for contact message (no id/createdAt)
  public type ContactMessageInput = {
    name    : Text;
    email   : Text;
    subject : Text;
    message : Text;
  };

  /// A newsletter subscriber record
  public type NewsletterSubscription = {
    email        : Text;
    subscribedAt : CommonTypes.Timestamp;
  };
};
