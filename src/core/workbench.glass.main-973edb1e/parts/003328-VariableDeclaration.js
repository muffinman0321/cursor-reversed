var wOE = x.makeEnum("aiserver.v1.CursorTeamMemberCurrentSeatKind", [{
    no: 0,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_FREE",
    localName: "FREE"
  }, {
    no: 2,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_STANDARD",
    localName: "STANDARD"
  }, {
    no: 3,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_PREMIUM",
    localName: "PREMIUM"
  }, {
    no: 4,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_ENTERPRISE_POOL",
    localName: "ENTERPRISE_POOL"
  }, {
    no: 5,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_LEGACY_PAID",
    localName: "LEGACY_PAID"
  }, {
    no: 6,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_COMPLAT",
    localName: "COMPLAT"
  }, {
    no: 7,
    name: "CURSOR_TEAM_MEMBER_CURRENT_SEAT_KIND_UNRESOLVED",
    localName: "UNRESOLVED"
  }]),
  COE = x.makeEnum("aiserver.v1.CursorTeamMemberRole", [{
    no: 0,
    name: "CURSOR_TEAM_MEMBER_ROLE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CURSOR_TEAM_MEMBER_ROLE_MEMBER",
    localName: "MEMBER"
  }, {
    no: 2,
    name: "CURSOR_TEAM_MEMBER_ROLE_ADMIN",
    localName: "ADMIN"
  }]),
  TOE = x.makeEnum("aiserver.v1.AddCursorTeamMemberOutcome", [{
    no: 0,
    name: "ADD_CURSOR_TEAM_MEMBER_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADD_CURSOR_TEAM_MEMBER_OUTCOME_ADDED",
    localName: "ADDED"
  }, {
    no: 2,
    name: "ADD_CURSOR_TEAM_MEMBER_OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 3,
    name: "ADD_CURSOR_TEAM_MEMBER_OUTCOME_INVITED",
    localName: "INVITED"
  }, {
    no: 4,
    name: "ADD_CURSOR_TEAM_MEMBER_OUTCOME_USER_NOT_FOUND",
    localName: "USER_NOT_FOUND"
  }]),
  EOE = x.makeEnum("aiserver.v1.RemoveCursorTeamMemberOutcome", [{
    no: 0,
    name: "REMOVE_CURSOR_TEAM_MEMBER_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOVE_CURSOR_TEAM_MEMBER_OUTCOME_REMOVED",
    localName: "REMOVED"
  }, {
    no: 2,
    name: "REMOVE_CURSOR_TEAM_MEMBER_OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }]),
  Myb = x.makeEnum("aiserver.v1.CursorTeamMergeBlock", [{
    no: 0,
    name: "CURSOR_TEAM_MERGE_BLOCK_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CURSOR_TEAM_MERGE_BLOCK_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 2,
    name: "CURSOR_TEAM_MERGE_BLOCK_REQUEST_BASED_PRICING",
    localName: "REQUEST_BASED_PRICING"
  }, {
    no: 3,
    name: "CURSOR_TEAM_MERGE_BLOCK_MERGED",
    localName: "MERGED"
  }, {
    no: 4,
    name: "CURSOR_TEAM_MERGE_BLOCK_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 6,
    name: "CURSOR_TEAM_MERGE_BLOCK_NOT_ADMIN",
    localName: "NOT_ADMIN"
  }]),
  IOE = x.makeEnum("aiserver.v1.StartCursorTeamMergeOutcome", [{
    no: 0,
    name: "START_CURSOR_TEAM_MERGE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "START_CURSOR_TEAM_MERGE_OUTCOME_STARTED",
    localName: "STARTED"
  }, {
    no: 2,
    name: "START_CURSOR_TEAM_MERGE_OUTCOME_CURSOR_TEAM_BLOCKED",
    localName: "CURSOR_TEAM_BLOCKED"
  }, {
    no: 3,
    name: "START_CURSOR_TEAM_MERGE_OUTCOME_XAI_TEAM_MERGED",
    localName: "XAI_TEAM_MERGED"
  }, {
    no: 4,
    name: "START_CURSOR_TEAM_MERGE_OUTCOME_XAI_TEAM_MERGE_COMMITTED",
    localName: "XAI_TEAM_MERGE_COMMITTED"
  }, {
    no: 5,
    name: "START_CURSOR_TEAM_MERGE_OUTCOME_ACTOR_ALREADY_ON_TEAM",
    localName: "ACTOR_ALREADY_ON_TEAM"
  }]),
  xOE = x.makeEnum("aiserver.v1.PrepareCursorTeamMergeCheckoutOutcome", [{
    no: 0,
    name: "PREPARE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PREPARE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_PREPARED",
    localName: "PREPARED"
  }, {
    no: 2,
    name: "PREPARE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_PURCHASE_PENDING",
    localName: "PURCHASE_PENDING"
  }, {
    no: 3,
    name: "PREPARE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_ALREADY_PAID",
    localName: "ALREADY_PAID"
  }]),
  AOE = x.makeEnum("aiserver.v1.CancelCursorTeamMergeOutcome", [{
    no: 0,
    name: "CANCEL_CURSOR_TEAM_MERGE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CANCEL_CURSOR_TEAM_MERGE_OUTCOME_CANCELLED",
    localName: "CANCELLED"
  }, {
    no: 2,
    name: "CANCEL_CURSOR_TEAM_MERGE_OUTCOME_PURCHASE_PENDING",
    localName: "PURCHASE_PENDING"
  }, {
    no: 3,
    name: "CANCEL_CURSOR_TEAM_MERGE_OUTCOME_ALREADY_PAID",
    localName: "ALREADY_PAID"
  }]),
  ROE = x.makeEnum("aiserver.v1.FinalizeCursorTeamMergeCheckoutOutcome", [{
    no: 0,
    name: "FINALIZE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FINALIZE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_AWAITING_PAYMENT",
    localName: "AWAITING_PAYMENT"
  }, {
    no: 2,
    name: "FINALIZE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_PAID",
    localName: "PAID"
  }, {
    no: 3,
    name: "FINALIZE_CURSOR_TEAM_MERGE_CHECKOUT_OUTCOME_MERGED",
    localName: "MERGED"
  }]),
  POE = x.makeEnum("aiserver.v1.XaiUnificationAfterPurchaseOutcome", [{
    no: 0,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_MERGE_STARTED",
    localName: "MERGE_STARTED"
  }, {
    no: 2,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_ALREADY_MERGED",
    localName: "ALREADY_MERGED"
  }, {
    no: 3,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_NOT_LINKED",
    localName: "NOT_LINKED"
  }, {
    no: 4,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_NOT_UNIFIED_PLAN",
    localName: "NOT_UNIFIED_PLAN"
  }, {
    no: 5,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_BLOCKED_BY_CURSOR_TEAM",
    localName: "BLOCKED_BY_CURSOR_TEAM"
  }, {
    no: 6,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_NEEDS_USER_ACTION",
    localName: "NEEDS_USER_ACTION"
  }, {
    no: 7,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 8,
    name: "XAI_UNIFICATION_AFTER_PURCHASE_OUTCOME_NOT_ELIGIBLE",
    localName: "NOT_ELIGIBLE"
  }]),
  iUc = x.makeEnum("aiserver.v1.UnifiedDashboardMergeStatus", [{
    no: 0,
    name: "UNIFIED_DASHBOARD_MERGE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFIED_DASHBOARD_MERGE_STATUS_UNMERGED",
    localName: "UNMERGED"
  }, {
    no: 2,
    name: "UNIFIED_DASHBOARD_MERGE_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 3,
    name: "UNIFIED_DASHBOARD_MERGE_STATUS_MERGED",
    localName: "MERGED"
  }, {
    no: 4,
    name: "UNIFIED_DASHBOARD_MERGE_STATUS_UNREAD",
    localName: "UNREAD"
  }]),
  MOE = x.makeEnum("aiserver.v1.UnifiedDashboardUserState", [{
    no: 0,
    name: "UNIFIED_DASHBOARD_USER_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFIED_DASHBOARD_USER_STATE_LINKED",
    localName: "LINKED"
  }, {
    no: 2,
    name: "UNIFIED_DASHBOARD_USER_STATE_MERGED",
    localName: "MERGED"
  }]),
  DOE = x.makeEnum("aiserver.v1.CreateUnifiedDashboardTeamOutcome", [{
    no: 0,
    name: "CREATE_UNIFIED_DASHBOARD_TEAM_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREATE_UNIFIED_DASHBOARD_TEAM_OUTCOME_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "CREATE_UNIFIED_DASHBOARD_TEAM_OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }]),
  NOE = x.makeEnum("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerOutcome", [{
    no: 0,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_SELECTED",
    localName: "SELECTED"
  }, {
    no: 2,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_CONFLICT",
    localName: "CONFLICT"
  }, {
    no: 3,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_INVALID_STATE",
    localName: "INVALID_STATE"
  }, {
    no: 4,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 5,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_GROK_ACCOUNT_EXISTS",
    localName: "GROK_ACCOUNT_EXISTS"
  }, {
    no: 6,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_ENTERPRISE_GROK_ACCOUNT",
    localName: "ENTERPRISE_GROK_ACCOUNT"
  }, {
    no: 7,
    name: "PROVISION_UNIFIED_DASHBOARD_USER_XAI_PEER_OUTCOME_EXISTING_ACCOUNT_SELECTED",
    localName: "EXISTING_ACCOUNT_SELECTED"
  }]),
  LOE = x.makeEnum("aiserver.v1.CompleteUnifiedDashboardUserMergeOutcome", [{
    no: 0,
    name: "COMPLETE_UNIFIED_DASHBOARD_USER_MERGE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPLETE_UNIFIED_DASHBOARD_USER_MERGE_OUTCOME_MERGED",
    localName: "MERGED"
  }, {
    no: 2,
    name: "COMPLETE_UNIFIED_DASHBOARD_USER_MERGE_OUTCOME_NOT_READY",
    localName: "NOT_READY"
  }, {
    no: 3,
    name: "COMPLETE_UNIFIED_DASHBOARD_USER_MERGE_OUTCOME_CONFLICT",
    localName: "CONFLICT"
  }]),
  OOE = x.makeEnum("aiserver.v1.SelectUnifiedDashboardUserXaiAccountOutcome", [{
    no: 0,
    name: "SELECT_UNIFIED_DASHBOARD_USER_XAI_ACCOUNT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SELECT_UNIFIED_DASHBOARD_USER_XAI_ACCOUNT_OUTCOME_SELECTED",
    localName: "SELECTED"
  }, {
    no: 2,
    name: "SELECT_UNIFIED_DASHBOARD_USER_XAI_ACCOUNT_OUTCOME_CONFLICT",
    localName: "CONFLICT"
  }, {
    no: 3,
    name: "SELECT_UNIFIED_DASHBOARD_USER_XAI_ACCOUNT_OUTCOME_INVALID_STATE",
    localName: "INVALID_STATE"
  }]),
  FOE = x.makeEnum("aiserver.v1.UpdateUnifiedDashboardTeamOutcome", [{
    no: 0,
    name: "UPDATE_UNIFIED_DASHBOARD_TEAM_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UPDATE_UNIFIED_DASHBOARD_TEAM_OUTCOME_UPDATED",
    localName: "UPDATED"
  }, {
    no: 2,
    name: "UPDATE_UNIFIED_DASHBOARD_TEAM_OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }]),
  BOE = x.makeEnum("aiserver.v1.AddUnifiedDashboardUserOutcome", [{
    no: 0,
    name: "ADD_UNIFIED_DASHBOARD_USER_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADD_UNIFIED_DASHBOARD_USER_OUTCOME_ADDED",
    localName: "ADDED"
  }, {
    no: 2,
    name: "ADD_UNIFIED_DASHBOARD_USER_OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 3,
    name: "ADD_UNIFIED_DASHBOARD_USER_OUTCOME_USER_NOT_FOUND",
    localName: "USER_NOT_FOUND"
  }]),
  UOE = x.makeMessageType("aiserver.v1.ListCursorTeamMembersRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  jOE = x.makeMessageType("aiserver.v1.CursorTeamMemberCurrentSeat", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: x.getEnumType(wOE)
  }, {
    no: 2,
    name: "sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "plan_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $OE = x.makeMessageType("aiserver.v1.CursorTeamMember", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "role",
    kind: "enum",
    T: x.getEnumType(k2)
  }, {
    no: 5,
    name: "current_seat",
    kind: "message",
    T: jOE
  }]),
  HOE = x.makeMessageType("aiserver.v1.ListCursorTeamMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: $OE,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  WOE = x.makeMessageType("aiserver.v1.AddCursorTeamMemberRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "role",
    kind: "enum",
    T: x.getEnumType(COE)
  }]),
  GOE = x.makeMessageType("aiserver.v1.AddCursorTeamMemberResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(TOE)
  }, {
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  qOE = x.makeMessageType("aiserver.v1.RemoveCursorTeamMemberRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  zOE = x.makeMessageType("aiserver.v1.RemoveCursorTeamMemberResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(EOE)
  }]),
  VOE = x.makeMessageType("aiserver.v1.ListCursorTeamsForMergeRequest", []),
  KOE = x.makeMessageType("aiserver.v1.CursorTeamForMerge", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: x.getEnumType(k2)
  }, {
    no: 4,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "block",
    kind: "enum",
    T: x.getEnumType(Myb)
  }, {
    no: 6,
    name: "paid_seat_required",
    kind: "scalar",
    T: 8
  }]),
  YOE = x.makeMessageType("aiserver.v1.ListCursorTeamsForMergeResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: KOE,
    repeated: !0
  }]),
  XOE = x.makeMessageType("aiserver.v1.StartCursorTeamMergeRequest", () => [{
    no: 1,
    name: "existing_cursor_team_id",
    kind: "scalar",
    T: 5,
    oneof: "cursor_team"
  }, {
    no: 2,
    name: "new_cursor_team_name",
    kind: "scalar",
    T: 9,
    oneof: "cursor_team"
  }, {
    no: 3,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  QOE = x.makeMessageType("aiserver.v1.StartCursorTeamMergeResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(IOE)
  }, {
    no: 2,
    name: "merge",
    kind: "message",
    T: rUc,
    opt: !0
  }, {
    no: 3,
    name: "block",
    kind: "enum",
    T: x.getEnumType(Myb)
  }]),
  ZOE = x.makeMessageType("aiserver.v1.GetCursorTeamMergeRequest", () => [{
    no: 1,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  JOE = x.makeMessageType("aiserver.v1.GetCursorTeamMergeResponse", () => [{
    no: 1,
    name: "merge",
    kind: "message",
    T: rUc,
    opt: !0
  }]),
  rUc = x.makeMessageType("aiserver.v1.CursorTeamMerge", () => [{
    no: 1,
    name: "merge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "cursor_team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "step",
    kind: "enum",
    T: x.getEnumType(AHa)
  }, {
    no: 5,
    name: "started_by_actor",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "checkout",
    kind: "message",
    T: t6E,
    opt: !0
  }, {
    no: 7,
    name: "cursor_stripe_credit_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "admin_ready",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  e6E = x.makeMessageType("aiserver.v1.CursorTeamMergeCartLine", () => [{
    no: 1,
    name: "sku_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "quantity",
    kind: "scalar",
    T: 5
  }]),
  Dyb = x.makeMessageType("aiserver.v1.CursorTeamMergeSeat", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5,
    oneof: "member"
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9,
    oneof: "member"
  }, {
    no: 3,
    name: "sku_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "role",
    kind: "enum",
    T: x.getEnumType(Dqt),
    opt: !0
  }]),
  t6E = x.makeMessageType("aiserver.v1.CursorTeamMergeCheckout", () => [{
    no: 1,
    name: "cart",
    kind: "message",
    T: e6E,
    repeated: !0
  }, {
    no: 2,
    name: "seats",
    kind: "message",
    T: Dyb,
    repeated: !0
  }, {
    no: 3,
    name: "purchase_pending",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "pairs",
    kind: "message",
    T: Nyb,
    repeated: !0
  }]),
  Nyb = x.makeMessageType("aiserver.v1.CursorTeamMergePair", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }]),
  n6E = x.makeMessageType("aiserver.v1.CursorTeamMergeRemoval", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5,
    oneof: "member"
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9,
    oneof: "member"
  }]),
  i6E = x.makeMessageType("aiserver.v1.PrepareCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "seats",
    kind: "message",
    T: Dyb,
    repeated: !0
  }, {
    no: 3,
    name: "pairs",
    kind: "message",
    T: Nyb,
    repeated: !0
  }, {
    no: 4,
    name: "removals",
    kind: "message",
    T: n6E,
    repeated: !0
  }, {
    no: 5,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "marketing_opted_out",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  r6E = x.makeMessageType("aiserver.v1.PrepareCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(xOE)
  }, {
    no: 2,
    name: "merge",
    kind: "message",
    T: rUc,
    opt: !0
  }, {
    no: 3,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  s6E = x.makeMessageType("aiserver.v1.CancelCursorTeamMergeRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  o6E = x.makeMessageType("aiserver.v1.CancelCursorTeamMergeResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(AOE)
  }]),
  a6E = x.makeMessageType("aiserver.v1.FinalizeCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "purchase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  l6E = x.makeMessageType("aiserver.v1.FinalizeCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(ROE)
  }, {
    no: 2,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  c6E = x.makeMessageType("aiserver.v1.CompleteXaiUnificationAfterPurchaseRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  u6E = x.makeMessageType("aiserver.v1.CompleteXaiUnificationAfterPurchaseResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(POE)
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  d6E = x.makeMessageType("aiserver.v1.GetUnifiedMeRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: jqt,
    opt: !0
  }]),
  h6E = x.makeMessageType("aiserver.v1.GetUnifiedMeResponse", () => [{
    no: 1,
    name: "dashboard",
    kind: "message",
    T: yWa
  }, {
    no: 2,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_unification_complete",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_merge_status_unread",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "merge_status",
    kind: "enum",
    T: x.getEnumType(iUc)
  }, {
    no: 6,
    name: "personal_team_merge_status",
    kind: "enum",
    T: x.getEnumType(iUc)
  }]),
  p6E = x.makeMessageType("aiserver.v1.GetUnifiedTeamsRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: PZr,
    opt: !0
  }]),
  m6E = x.makeMessageType("aiserver.v1.UnifiedDashboardTeam", () => [{
    no: 1,
    name: "dashboard",
    kind: "message",
    T: dIn
  }, {
    no: 2,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "xai_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_merge_status_unread",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_merge_pending",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "merge_status",
    kind: "enum",
    T: x.getEnumType(iUc)
  }, {
    no: 7,
    name: "is_merge_needs_attention",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  f6E = x.makeMessageType("aiserver.v1.GetUnifiedTeamsResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: m6E,
    repeated: !0
  }]),
  g6E = x.makeMessageType("aiserver.v1.GetSsoManagedRequest", []),
  v6E = x.makeMessageType("aiserver.v1.GetSsoManagedResponse", () => [{
    no: 1,
    name: "sso_managed",
    kind: "scalar",
    T: 8
  }]),
  _6E = x.makeMessageType("aiserver.v1.UnifiedDashboardUserSummary", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "xai_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "state",
    kind: "enum",
    T: x.getEnumType(MOE)
  }, {
    no: 5,
    name: "linked_at",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  Lyb = x.makeMessageType("aiserver.v1.UnifiedDashboardTeamMapping", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: Fs
  }]),
  b6E = x.makeMessageType("aiserver.v1.UnifiedDashboardMembership", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: x.getEnumType(k2)
  }]),
  y6E = x.makeMessageType("aiserver.v1.CreateUnifiedDashboardTeamRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: LZr
  }, {
    no: 2,
    name: "require_personal_plan",
    kind: "scalar",
    T: 8
  }]),
  S6E = x.makeMessageType("aiserver.v1.CreateUnifiedDashboardTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(DOE)
  }, {
    no: 2,
    name: "team",
    kind: "message",
    T: Lyb
  }]),
  k6E = x.makeMessageType("aiserver.v1.GetPersonalPlanInviteEligibilityRequest", []),
  w6E = x.makeMessageType("aiserver.v1.GetPersonalPlanInviteEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "opened_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  C6E = x.makeMessageType("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerOperation", []),
  T6E = x.makeMessageType("aiserver.v1.CompleteUnifiedDashboardUserMergeOperation", () => [{
    no: 1,
    name: "intent_id",
    kind: "scalar",
    T: 9
  }]),
  E6E = x.makeMessageType("aiserver.v1.SelectUnifiedDashboardUserXaiAccountOperation", () => [{
    no: 1,
    name: "intent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "nonce_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "xai_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "xai_personal_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  I6E = x.makeMessageType("aiserver.v1.UpdateUnifiedDashboardUserRequest", () => [{
    no: 1,
    name: "provision_xai_peer",
    kind: "message",
    T: C6E,
    oneof: "operation"
  }, {
    no: 2,
    name: "complete_merge",
    kind: "message",
    T: T6E,
    oneof: "operation"
  }, {
    no: 3,
    name: "select_xai_account",
    kind: "message",
    T: E6E,
    oneof: "operation"
  }]),
  x6E = x.makeMessageType("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(NOE)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: cCe,
    opt: !0
  }]),
  A6E = x.makeMessageType("aiserver.v1.CompleteUnifiedDashboardUserMergeResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(LOE)
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: _6E,
    opt: !0
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 4,
    name: "newly_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "xai_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  R6E = x.makeMessageType("aiserver.v1.SelectUnifiedDashboardUserXaiAccountResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(OOE)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: cCe,
    opt: !0
  }]),
  P6E = x.makeMessageType("aiserver.v1.UpdateUnifiedDashboardUserResponse", () => [{
    no: 1,
    name: "provision_xai_peer",
    kind: "message",
    T: x6E,
    oneof: "result"
  }, {
    no: 2,
    name: "complete_merge",
    kind: "message",
    T: A6E,
    oneof: "result"
  }, {
    no: 3,
    name: "select_xai_account",
    kind: "message",
    T: R6E,
    oneof: "result"
  }]),
  M6E = x.makeMessageType("aiserver.v1.UpdateUnifiedDashboardTeamRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_unification_intent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  D6E = x.makeMessageType("aiserver.v1.UpdateUnifiedDashboardTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(FOE)
  }, {
    no: 2,
    name: "team",
    kind: "message",
    T: Lyb
  }]),
  N6E = x.makeMessageType("aiserver.v1.AddUnifiedDashboardUserRequest", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: x.getEnumType(k2)
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  L6E = x.makeMessageType("aiserver.v1.AddUnifiedDashboardUserResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(BOE)
  }, {
    no: 2,
    name: "membership",
    kind: "message",
    T: b6E,
    opt: !0
  }]),
  O6E = x.makeMessageType("aiserver.v1.SetUnifiedDashboardUserPrivacyModeRequest", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: x.getEnumType(uu)
  }]),
  F6E = x.makeMessageType("aiserver.v1.SetUnifiedDashboardUserPrivacyModeResponse", []),
  B6E = x.makeMessageType("aiserver.v1.SetUnifiedDashboardTeamPrivacyModeRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: x.getEnumType(uu)
  }]),
  U6E = x.makeMessageType("aiserver.v1.SetUnifiedDashboardTeamPrivacyModeResponse", []),
  j6E = x.makeMessageType("aiserver.v1.ListCursorAccountCollapseCandidatesByTargetRequest", () => [{
    no: 1,
    name: "target_cursor_user_id",
    kind: "scalar",
    T: 3
  }]);
hr(), Mu();
var $6E = {
    typeName: "aiserver.v1.UnifiedDashboardService",
    methods: {
      getUnifiedMe: {
        name: "GetUnifiedMe",
        I: d6E,
        O: h6E,
        kind: Se.Unary
      },
      getUnifiedTeams: {
        name: "GetUnifiedTeams",
        I: p6E,
        O: f6E,
        kind: Se.Unary
      },
      getSsoManaged: {
        name: "GetSsoManaged",
        I: g6E,
        O: v6E,
        kind: Se.Unary
      },
      createTeam: {
        name: "CreateTeam",
        I: y6E,
        O: S6E,
        kind: Se.Unary
      },
      getPersonalPlanInviteEligibility: {
        name: "GetPersonalPlanInviteEligibility",
        I: k6E,
        O: w6E,
        kind: Se.Unary
      },
      updateUser: {
        name: "UpdateUser",
        I: I6E,
        O: P6E,
        kind: Se.Unary
      },
      updateTeam: {
        name: "UpdateTeam",
        I: M6E,
        O: D6E,
        kind: Se.Unary
      },
      addUser: {
        name: "AddUser",
        I: N6E,
        O: L6E,
        kind: Se.Unary
      },
      setUnifiedUserPrivacyMode: {
        name: "SetUnifiedUserPrivacyMode",
        I: O6E,
        O: F6E,
        kind: Se.Unary
      },
      setUnifiedTeamPrivacyMode: {
        name: "SetUnifiedTeamPrivacyMode",
        I: B6E,
        O: U6E,
        kind: Se.Unary
      },
      listCursorAccountCollapseCandidatesByTarget: {
        name: "ListCursorAccountCollapseCandidatesByTarget",
        I: j6E,
        O: ywi,
        kind: Se.Unary
      },
      startCursorAccountCollapse: {
        name: "StartCursorAccountCollapse",
        I: _Wa,
        O: kZr,
        kind: Se.Unary
      },
      getCursorAccountCollapseByTarget: {
        name: "GetCursorAccountCollapseByTarget",
        I: bWa,
        O: wZr,
        kind: Se.Unary
      }
    }
  },
  H6E = {
    typeName: "aiserver.v1.XaiUnificationPartnerService",
    methods: {
      getUnifyEligibility: {
        name: "GetUnifyEligibility",
        I: qpb,
        O: zpb,
        kind: Se.Unary
      },
      listCursorTeamMembers: {
        name: "ListCursorTeamMembers",
        I: UOE,
        O: HOE,
        kind: Se.Unary
      },
      addCursorTeamMember: {
        name: "AddCursorTeamMember",
        I: WOE,
        O: GOE,
        kind: Se.Unary
      },
      removeCursorTeamMember: {
        name: "RemoveCursorTeamMember",
        I: qOE,
        O: zOE,
        kind: Se.Unary
      },
      listCursorTeamsForMerge: {
        name: "ListCursorTeamsForMerge",
        I: VOE,
        O: YOE,
        kind: Se.Unary
      },
      startCursorTeamMerge: {
        name: "StartCursorTeamMerge",
        I: XOE,
        O: QOE,
        kind: Se.Unary
      },
      getCursorTeamMerge: {
        name: "GetCursorTeamMerge",
        I: ZOE,
        O: JOE,
        kind: Se.Unary
      },
      prepareCursorTeamMergeCheckout: {
        name: "PrepareCursorTeamMergeCheckout",
        I: i6E,
        O: r6E,
        kind: Se.Unary
      },
      cancelCursorTeamMerge: {
        name: "CancelCursorTeamMerge",
        I: s6E,
        O: o6E,
        kind: Se.Unary
      },
      finalizeCursorTeamMergeCheckout: {
        name: "FinalizeCursorTeamMergeCheckout",
        I: a6E,
        O: l6E,
        kind: Se.Unary
      },
      completeXaiUnificationAfterPurchase: {
        name: "CompleteXaiUnificationAfterPurchase",
        I: c6E,
        O: u6E,
        kind: Se.Unary
      }
    }
  };
E(), E(), hr(), HCr();