import List "mo:core/List";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ChangeRequest = {
    id : Nat;
    description : Text;
    status : { #pending; #inProgress; #complete };
  };

  let changeRequests = List.empty<ChangeRequest>();

  var nextRequestId = 0;

  module ChangeRequest {
    public func compareById(cr1 : ChangeRequest, cr2 : ChangeRequest) : Order.Order {
      Nat.compare(cr1.id, cr2.id);
    };
  };

  public shared ({ caller }) func submitChangeRequest(description : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can submit change requests");
    };

    let newRequest : ChangeRequest = {
      id = nextRequestId;
      description;
      status = #pending;
    };

    changeRequests.add(newRequest);
    nextRequestId += 1;
    newRequest.id;
  };

  public shared ({ caller }) func updateChangeRequestStatus(id : Nat, newStatus : { #pending; #inProgress; #complete }) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update change requests");
    };

    let updatedRequests = changeRequests.map<ChangeRequest, ChangeRequest>(
      func(request) {
        if (request.id == id) {
          { request with status = newStatus };
        } else {
          request;
        };
      }
    );
    changeRequests.clear();
    changeRequests.addAll(updatedRequests.values());
  };

  public query ({ caller }) func getAllChangeRequests() : async [ChangeRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view change requests");
    };
    changeRequests.toArray().sort(ChangeRequest.compareById);
  };

  public query ({ caller }) func getChangeRequestsByStatus(status : { #pending; #inProgress; #complete }) : async [ChangeRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view change requests");
    };
    changeRequests.filter(func(request) { request.status == status }).toArray().sort(ChangeRequest.compareById);
  };
};
