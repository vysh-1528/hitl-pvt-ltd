// types/common.mo
// Cross-cutting types shared across all domains of the HITL PVT LTD backend.
import Time "mo:core/Time";

module {
  /// Unique identifier used across all entities
  public type Id = Nat;

  /// Timestamp in nanoseconds (from Time.now())
  public type Timestamp = Int;

  /// Payment status variants
  public type PaymentStatus = {
    #pending;
    #completed;
    #failed;
  };

  /// Workshop booking status variants
  public type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  /// Generic result alias used across domains
  public type Result<T, E> = { #ok : T; #err : E };
};
