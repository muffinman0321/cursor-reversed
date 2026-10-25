var Imy = S.makeEnum("aiserver.v1.CursorTeamMemberCurrentSeatKind", [{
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
  xmy = S.makeEnum("aiserver.v1.CursorTeamMemberRole", [{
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
  Amy = S.makeEnum("aiserver.v1.AddCursorTeamMemberOutcome", [{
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
  Rmy = S.makeEnum("aiserver.v1.RemoveCursorTeamMemberOutcome", [{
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
  U7p = S.makeEnum("aiserver.v1.CursorTeamMergeBlock", [{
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
  Mmy = S.makeEnum("aiserver.v1.StartCursorTeamMergeOutcome", [{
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
  Dmy = S.makeEnum("aiserver.v1.PrepareCursorTeamMergeCheckoutOutcome", [{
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
  Pmy = S.makeEnum("aiserver.v1.CancelCursorTeamMergeOutcome", [{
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
  Lmy = S.makeEnum("aiserver.v1.FinalizeCursorTeamMergeCheckoutOutcome", [{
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
  Nmy = S.makeEnum("aiserver.v1.XaiUnificationAfterPurchaseOutcome", [{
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
  _ea = S.makeEnum("aiserver.v1.UnifiedDashboardMergeStatus", [{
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
  Omy = S.makeEnum("aiserver.v1.UnifiedDashboardUserState", [{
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
  Fmy = S.makeEnum("aiserver.v1.CreateUnifiedDashboardTeamOutcome", [{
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
  Bmy = S.makeEnum("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerOutcome", [{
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
  Umy = S.makeEnum("aiserver.v1.CompleteUnifiedDashboardUserMergeOutcome", [{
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
  $my = S.makeEnum("aiserver.v1.SelectUnifiedDashboardUserXaiAccountOutcome", [{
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
  Hmy = S.makeEnum("aiserver.v1.UpdateUnifiedDashboardTeamOutcome", [{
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
  Wmy = S.makeEnum("aiserver.v1.AddUnifiedDashboardUserOutcome", [{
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
  Gmy = S.makeMessageType("aiserver.v1.ListCursorTeamMembersRequest", () => [{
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
  jmy = S.makeMessageType("aiserver.v1.CursorTeamMemberCurrentSeat", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(Imy)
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
  Vmy = S.makeMessageType("aiserver.v1.CursorTeamMember", () => [{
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
    T: S.getEnumType(cL)
  }, {
    no: 5,
    name: "current_seat",
    kind: "message",
    T: jmy
  }]),
  qmy = S.makeMessageType("aiserver.v1.ListCursorTeamMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: Vmy,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  zmy = S.makeMessageType("aiserver.v1.AddCursorTeamMemberRequest", () => [{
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
    T: S.getEnumType(xmy)
  }]),
  Kmy = S.makeMessageType("aiserver.v1.AddCursorTeamMemberResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Amy)
  }, {
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Ymy = S.makeMessageType("aiserver.v1.RemoveCursorTeamMemberRequest", () => [{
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
  Xmy = S.makeMessageType("aiserver.v1.RemoveCursorTeamMemberResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Rmy)
  }]),
  Zmy = S.makeMessageType("aiserver.v1.ListCursorTeamsForMergeRequest", []),
  Qmy = S.makeMessageType("aiserver.v1.CursorTeamForMerge", () => [{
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
    T: S.getEnumType(cL)
  }, {
    no: 4,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "block",
    kind: "enum",
    T: S.getEnumType(U7p)
  }, {
    no: 6,
    name: "paid_seat_required",
    kind: "scalar",
    T: 8
  }]),
  Jmy = S.makeMessageType("aiserver.v1.ListCursorTeamsForMergeResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: Qmy,
    repeated: !0
  }]),
  egy = S.makeMessageType("aiserver.v1.StartCursorTeamMergeRequest", () => [{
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
  tgy = S.makeMessageType("aiserver.v1.StartCursorTeamMergeResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Mmy)
  }, {
    no: 2,
    name: "merge",
    kind: "message",
    T: bea,
    opt: !0
  }, {
    no: 3,
    name: "block",
    kind: "enum",
    T: S.getEnumType(U7p)
  }]),
  ngy = S.makeMessageType("aiserver.v1.GetCursorTeamMergeRequest", () => [{
    no: 1,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  igy = S.makeMessageType("aiserver.v1.GetCursorTeamMergeResponse", () => [{
    no: 1,
    name: "merge",
    kind: "message",
    T: bea,
    opt: !0
  }]),
  bea = S.makeMessageType("aiserver.v1.CursorTeamMerge", () => [{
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
    T: S.getEnumType(Ooo)
  }, {
    no: 5,
    name: "started_by_actor",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "checkout",
    kind: "message",
    T: sgy,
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
  rgy = S.makeMessageType("aiserver.v1.CursorTeamMergeCartLine", () => [{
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
  $7p = S.makeMessageType("aiserver.v1.CursorTeamMergeSeat", () => [{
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
    T: S.getEnumType(Jwt),
    opt: !0
  }]),
  sgy = S.makeMessageType("aiserver.v1.CursorTeamMergeCheckout", () => [{
    no: 1,
    name: "cart",
    kind: "message",
    T: rgy,
    repeated: !0
  }, {
    no: 2,
    name: "seats",
    kind: "message",
    T: $7p,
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
    T: H7p,
    repeated: !0
  }]),
  H7p = S.makeMessageType("aiserver.v1.CursorTeamMergePair", () => [{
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
  ogy = S.makeMessageType("aiserver.v1.CursorTeamMergeRemoval", () => [{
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
  agy = S.makeMessageType("aiserver.v1.PrepareCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "seats",
    kind: "message",
    T: $7p,
    repeated: !0
  }, {
    no: 3,
    name: "pairs",
    kind: "message",
    T: H7p,
    repeated: !0
  }, {
    no: 4,
    name: "removals",
    kind: "message",
    T: ogy,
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
  cgy = S.makeMessageType("aiserver.v1.PrepareCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Dmy)
  }, {
    no: 2,
    name: "merge",
    kind: "message",
    T: bea,
    opt: !0
  }, {
    no: 3,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  lgy = S.makeMessageType("aiserver.v1.CancelCursorTeamMergeRequest", () => [{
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
  ugy = S.makeMessageType("aiserver.v1.CancelCursorTeamMergeResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Pmy)
  }]),
  dgy = S.makeMessageType("aiserver.v1.FinalizeCursorTeamMergeCheckoutRequest", () => [{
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
  hgy = S.makeMessageType("aiserver.v1.FinalizeCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Lmy)
  }, {
    no: 2,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  pgy = S.makeMessageType("aiserver.v1.CompleteXaiUnificationAfterPurchaseRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  mgy = S.makeMessageType("aiserver.v1.CompleteXaiUnificationAfterPurchaseResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Nmy)
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  ggy = S.makeMessageType("aiserver.v1.GetUnifiedMeRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: oCt,
    opt: !0
  }]),
  fgy = S.makeMessageType("aiserver.v1.GetUnifiedMeResponse", () => [{
    no: 1,
    name: "dashboard",
    kind: "message",
    T: Tao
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
    T: S.getEnumType(_ea)
  }, {
    no: 6,
    name: "personal_team_merge_status",
    kind: "enum",
    T: S.getEnumType(_ea)
  }]),
  vgy = S.makeMessageType("aiserver.v1.GetUnifiedTeamsRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: RVi,
    opt: !0
  }]),
  _gy = S.makeMessageType("aiserver.v1.UnifiedDashboardTeam", () => [{
    no: 1,
    name: "dashboard",
    kind: "message",
    T: gjt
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
    T: S.getEnumType(_ea)
  }, {
    no: 7,
    name: "is_merge_needs_attention",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  bgy = S.makeMessageType("aiserver.v1.GetUnifiedTeamsResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: _gy,
    repeated: !0
  }]),
  ygy = S.makeMessageType("aiserver.v1.GetSsoManagedRequest", []),
  Sgy = S.makeMessageType("aiserver.v1.GetSsoManagedResponse", () => [{
    no: 1,
    name: "sso_managed",
    kind: "scalar",
    T: 8
  }]),
  kgy = S.makeMessageType("aiserver.v1.UnifiedDashboardUserSummary", () => [{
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
    T: S.getEnumType(Omy)
  }, {
    no: 5,
    name: "linked_at",
    kind: "message",
    T: Mr,
    opt: !0
  }]),
  W7p = S.makeMessageType("aiserver.v1.UnifiedDashboardTeamMapping", () => [{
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
    T: Mr
  }]),
  wgy = S.makeMessageType("aiserver.v1.UnifiedDashboardMembership", () => [{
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
    T: S.getEnumType(cL)
  }]),
  Cgy = S.makeMessageType("aiserver.v1.CreateUnifiedDashboardTeamRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: PVi
  }, {
    no: 2,
    name: "require_personal_plan",
    kind: "scalar",
    T: 8
  }]),
  Tgy = S.makeMessageType("aiserver.v1.CreateUnifiedDashboardTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Fmy)
  }, {
    no: 2,
    name: "team",
    kind: "message",
    T: W7p
  }]),
  Egy = S.makeMessageType("aiserver.v1.GetPersonalPlanInviteEligibilityRequest", []),
  Igy = S.makeMessageType("aiserver.v1.GetPersonalPlanInviteEligibilityResponse", () => [{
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
  xgy = S.makeMessageType("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerOperation", []),
  Agy = S.makeMessageType("aiserver.v1.CompleteUnifiedDashboardUserMergeOperation", () => [{
    no: 1,
    name: "intent_id",
    kind: "scalar",
    T: 9
  }]),
  Rgy = S.makeMessageType("aiserver.v1.SelectUnifiedDashboardUserXaiAccountOperation", () => [{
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
  Mgy = S.makeMessageType("aiserver.v1.UpdateUnifiedDashboardUserRequest", () => [{
    no: 1,
    name: "provision_xai_peer",
    kind: "message",
    T: xgy,
    oneof: "operation"
  }, {
    no: 2,
    name: "complete_merge",
    kind: "message",
    T: Agy,
    oneof: "operation"
  }, {
    no: 3,
    name: "select_xai_account",
    kind: "message",
    T: Rgy,
    oneof: "operation"
  }]),
  Dgy = S.makeMessageType("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Bmy)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: whe,
    opt: !0
  }]),
  Pgy = S.makeMessageType("aiserver.v1.CompleteUnifiedDashboardUserMergeResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Umy)
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: kgy,
    opt: !0
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: Mr,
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
  Lgy = S.makeMessageType("aiserver.v1.SelectUnifiedDashboardUserXaiAccountResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType($my)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: whe,
    opt: !0
  }]),
  Ngy = S.makeMessageType("aiserver.v1.UpdateUnifiedDashboardUserResponse", () => [{
    no: 1,
    name: "provision_xai_peer",
    kind: "message",
    T: Dgy,
    oneof: "result"
  }, {
    no: 2,
    name: "complete_merge",
    kind: "message",
    T: Pgy,
    oneof: "result"
  }, {
    no: 3,
    name: "select_xai_account",
    kind: "message",
    T: Lgy,
    oneof: "result"
  }]),
  Ogy = S.makeMessageType("aiserver.v1.UpdateUnifiedDashboardTeamRequest", () => [{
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
  Fgy = S.makeMessageType("aiserver.v1.UpdateUnifiedDashboardTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Hmy)
  }, {
    no: 2,
    name: "team",
    kind: "message",
    T: W7p
  }]),
  Bgy = S.makeMessageType("aiserver.v1.AddUnifiedDashboardUserRequest", () => [{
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
    T: S.getEnumType(cL)
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  Ugy = S.makeMessageType("aiserver.v1.AddUnifiedDashboardUserResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(Wmy)
  }, {
    no: 2,
    name: "membership",
    kind: "message",
    T: wgy,
    opt: !0
  }]),
  $gy = S.makeMessageType("aiserver.v1.SetUnifiedDashboardUserPrivacyModeRequest", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: S.getEnumType(bl)
  }]),
  Hgy = S.makeMessageType("aiserver.v1.SetUnifiedDashboardUserPrivacyModeResponse", []),
  Wgy = S.makeMessageType("aiserver.v1.SetUnifiedDashboardTeamPrivacyModeRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: S.getEnumType(bl)
  }]),
  Ggy = S.makeMessageType("aiserver.v1.SetUnifiedDashboardTeamPrivacyModeResponse", []),
  jgy = S.makeMessageType("aiserver.v1.ListCursorAccountCollapseCandidatesByTargetRequest", () => [{
    no: 1,
    name: "target_cursor_user_id",
    kind: "scalar",
    T: 3
  }]);
yi(), $u();
var Vgy = {
    typeName: "aiserver.v1.UnifiedDashboardService",
    methods: {
      getUnifiedMe: {
        name: "GetUnifiedMe",
        I: ggy,
        O: fgy,
        kind: se.Unary
      },
      getUnifiedTeams: {
        name: "GetUnifiedTeams",
        I: vgy,
        O: bgy,
        kind: se.Unary
      },
      getSsoManaged: {
        name: "GetSsoManaged",
        I: ygy,
        O: Sgy,
        kind: se.Unary
      },
      createTeam: {
        name: "CreateTeam",
        I: Cgy,
        O: Tgy,
        kind: se.Unary
      },
      getPersonalPlanInviteEligibility: {
        name: "GetPersonalPlanInviteEligibility",
        I: Egy,
        O: Igy,
        kind: se.Unary
      },
      updateUser: {
        name: "UpdateUser",
        I: Mgy,
        O: Ngy,
        kind: se.Unary
      },
      updateTeam: {
        name: "UpdateTeam",
        I: Ogy,
        O: Fgy,
        kind: se.Unary
      },
      addUser: {
        name: "AddUser",
        I: Bgy,
        O: Ugy,
        kind: se.Unary
      },
      setUnifiedUserPrivacyMode: {
        name: "SetUnifiedUserPrivacyMode",
        I: $gy,
        O: Hgy,
        kind: se.Unary
      },
      setUnifiedTeamPrivacyMode: {
        name: "SetUnifiedTeamPrivacyMode",
        I: Wgy,
        O: Ggy,
        kind: se.Unary
      },
      listCursorAccountCollapseCandidatesByTarget: {
        name: "ListCursorAccountCollapseCandidatesByTarget",
        I: jgy,
        O: nOn,
        kind: se.Unary
      },
      startCursorAccountCollapse: {
        name: "StartCursorAccountCollapse",
        I: wao,
        O: SVi,
        kind: se.Unary
      },
      getCursorAccountCollapseByTarget: {
        name: "GetCursorAccountCollapseByTarget",
        I: Cao,
        O: kVi,
        kind: se.Unary
      }
    }
  },
  qgy = {
    typeName: "aiserver.v1.XaiUnificationPartnerService",
    methods: {
      getUnifyEligibility: {
        name: "GetUnifyEligibility",
        I: DNp,
        O: PNp,
        kind: se.Unary
      },
      listCursorTeamMembers: {
        name: "ListCursorTeamMembers",
        I: Gmy,
        O: qmy,
        kind: se.Unary
      },
      addCursorTeamMember: {
        name: "AddCursorTeamMember",
        I: zmy,
        O: Kmy,
        kind: se.Unary
      },
      removeCursorTeamMember: {
        name: "RemoveCursorTeamMember",
        I: Ymy,
        O: Xmy,
        kind: se.Unary
      },
      listCursorTeamsForMerge: {
        name: "ListCursorTeamsForMerge",
        I: Zmy,
        O: Jmy,
        kind: se.Unary
      },
      startCursorTeamMerge: {
        name: "StartCursorTeamMerge",
        I: egy,
        O: tgy,
        kind: se.Unary
      },
      getCursorTeamMerge: {
        name: "GetCursorTeamMerge",
        I: ngy,
        O: igy,
        kind: se.Unary
      },
      prepareCursorTeamMergeCheckout: {
        name: "PrepareCursorTeamMergeCheckout",
        I: agy,
        O: cgy,
        kind: se.Unary
      },
      cancelCursorTeamMerge: {
        name: "CancelCursorTeamMerge",
        I: lgy,
        O: ugy,
        kind: se.Unary
      },
      finalizeCursorTeamMergeCheckout: {
        name: "FinalizeCursorTeamMergeCheckout",
        I: dgy,
        O: hgy,
        kind: se.Unary
      },
      completeXaiUnificationAfterPurchase: {
        name: "CompleteXaiUnificationAfterPurchase",
        I: pgy,
        O: mgy,
        kind: se.Unary
      }
    }
  };
I(), I(), yi(), qGi();