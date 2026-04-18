// mixins/content-api.mo
// Public API mixin for projects, internships, workshop bookings,
// contact messages, and newsletter subscriptions.
// State is injected from main.mo; business logic lives in lib/content.mo.

import List         "mo:core/List";
import Map          "mo:core/Map";
import ContentTypes "../types/content";
import CommonTypes  "../types/common";
import ContentLib   "../lib/content";

// State slices injected from main.mo:
//   projects         - List<Project>
//   internships      - List<Internship>
//   workshopBookings - List<WorkshopBooking>
//   contactMessages  - List<ContactMessage>
//   newsletters      - Map<Text, NewsletterSubscription>
//   bookingCounter   - { var next : Nat }
//   messageCounter   - { var next : Nat }
//   adminPrincipal   - Principal
mixin (
  projects         : List.List<ContentTypes.Project>,
  internships      : List.List<ContentTypes.Internship>,
  workshopBookings : List.List<ContentTypes.WorkshopBooking>,
  contactMessages  : List.List<ContentTypes.ContactMessage>,
  newsletters      : Map.Map<Text, ContentTypes.NewsletterSubscription>,
  bookingCounter   : { var next : Nat },
  messageCounter   : { var next : Nat },
  adminPrincipal   : Principal,
) {
  // ── Projects ──────────────────────────────────────────────────────────────

  /// Returns all project listings (CSE, IT, ECE — pre-seeded at init).
  public query func getProjects() : async [ContentTypes.Project] {
    ContentLib.listProjects(projects)
  };

  // ── Internships ───────────────────────────────────────────────────────────

  /// Returns all active internship listings (pre-seeded at init).
  public query func getInternships() : async [ContentTypes.Internship] {
    ContentLib.listInternships(internships)
  };

  // ── Workshop bookings ─────────────────────────────────────────────────────

  /// Submits a workshop booking from a college coordinator.
  /// Validates required fields (collegeName, coordinatorName, phone, email, topic, date).
  public shared func createWorkshopBooking(
    input : ContentTypes.WorkshopBookingInput
  ) : async CommonTypes.Result<ContentTypes.WorkshopBooking, Text> {
    ContentLib.createWorkshopBooking(workshopBookings, bookingCounter, input)
  };

  /// Returns all workshop bookings. Admin only.
  public shared query ({ caller }) func getWorkshopBookings()
    : async [ContentTypes.WorkshopBooking]
  {
    if (caller != adminPrincipal) { return [] };
    ContentLib.listWorkshopBookings(workshopBookings)
  };

  /// Updates the status of a workshop booking (pending / confirmed / cancelled). Admin only.
  public shared ({ caller }) func updateWorkshopBookingStatus(
    id     : Nat,
    status : CommonTypes.BookingStatus,
  ) : async CommonTypes.Result<ContentTypes.WorkshopBooking, Text> {
    if (caller != adminPrincipal) {
      return #err("Unauthorized: admin only");
    };
    ContentLib.updateWorkshopBookingStatus(workshopBookings, id, status)
  };

  // ── Contact messages ──────────────────────────────────────────────────────

  /// Stores a contact form submission.
  /// Validates that name, email, and message are non-empty.
  public shared func submitContactMessage(
    input : ContentTypes.ContactMessageInput
  ) : async CommonTypes.Result<ContentTypes.ContactMessage, Text> {
    ContentLib.submitContactMessage(contactMessages, messageCounter, input)
  };

  // ── Newsletter ────────────────────────────────────────────────────────────

  /// Subscribes an email address to the newsletter.
  /// Returns an error if the address is already subscribed.
  public shared func subscribeNewsletter(
    email : Text
  ) : async CommonTypes.Result<Text, Text> {
    ContentLib.subscribeNewsletter(newsletters, email)
  };
};
