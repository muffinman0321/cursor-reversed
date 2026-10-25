StartCursorTeamMergeResponse = proto3.makeMessageType("aiserver.v1.StartCursorTeamMergeResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(StartCursorTeamMergeOutcome)
  }, {
    no: 2,
    name: "merge",
    kind: "message",
    T: CursorTeamMerge,
    opt: !0
  }, {
    no: 3,
    name: "block",
    kind: "enum",
    T: proto3.getEnumType(CursorTeamMergeBlock)
  }]),
  GetCursorTeamMergeRequest = proto3.makeMessageType("aiserver.v1.GetCursorTeamMergeRequest", () => [{
    no: 1,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCursorTeamMergeResponse = proto3.makeMessageType("aiserver.v1.GetCursorTeamMergeResponse", () => [{
    no: 1,
    name: "merge",
    kind: "message",
    T: CursorTeamMerge,
    opt: !0
  }]),
  CursorTeamMerge = proto3.makeMessageType("aiserver.v1.CursorTeamMerge", () => [{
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
    T: proto3.getEnumType(UnificationIntentStep)
  }, {
    no: 5,
    name: "started_by_actor",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "checkout",
    kind: "message",
    T: CursorTeamMergeCheckout,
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
  CursorTeamMergeCartLine = proto3.makeMessageType("aiserver.v1.CursorTeamMergeCartLine", () => [{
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
  CursorTeamMergeSeat = proto3.makeMessageType("aiserver.v1.CursorTeamMergeSeat", () => [{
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
    T: proto3.getEnumType(XaiCursorTeamMemberRole),
    opt: !0
  }]),
  CursorTeamMergeCheckout = proto3.makeMessageType("aiserver.v1.CursorTeamMergeCheckout", () => [{
    no: 1,
    name: "cart",
    kind: "message",
    T: CursorTeamMergeCartLine,
    repeated: !0
  }, {
    no: 2,
    name: "seats",
    kind: "message",
    T: CursorTeamMergeSeat,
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
    T: CursorTeamMergePair,
    repeated: !0
  }]),
  CursorTeamMergePair = proto3.makeMessageType("aiserver.v1.CursorTeamMergePair", () => [{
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
  CursorTeamMergeRemoval = proto3.makeMessageType("aiserver.v1.CursorTeamMergeRemoval", () => [{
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
  PrepareCursorTeamMergeCheckoutRequest = proto3.makeMessageType("aiserver.v1.PrepareCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "seats",
    kind: "message",
    T: CursorTeamMergeSeat,
    repeated: !0
  }, {
    no: 3,
    name: "pairs",
    kind: "message",
    T: CursorTeamMergePair,
    repeated: !0
  }, {
    no: 4,
    name: "removals",
    kind: "message",
    T: CursorTeamMergeRemoval,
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
  PrepareCursorTeamMergeCheckoutResponse = proto3.makeMessageType("aiserver.v1.PrepareCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(PrepareCursorTeamMergeCheckoutOutcome)
  }, {
    no: 2,
    name: "merge",
    kind: "message",
    T: CursorTeamMerge,
    opt: !0
  }, {
    no: 3,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  CancelCursorTeamMergeRequest = proto3.makeMessageType("aiserver.v1.CancelCursorTeamMergeRequest", () => [{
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
  CancelCursorTeamMergeResponse = proto3.makeMessageType("aiserver.v1.CancelCursorTeamMergeResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CancelCursorTeamMergeOutcome)
  }]),
  FinalizeCursorTeamMergeCheckoutRequest = proto3.makeMessageType("aiserver.v1.FinalizeCursorTeamMergeCheckoutRequest", () => [{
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
  FinalizeCursorTeamMergeCheckoutResponse = proto3.makeMessageType("aiserver.v1.FinalizeCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(FinalizeCursorTeamMergeCheckoutOutcome)
  }, {
    no: 2,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  CompleteXaiUnificationAfterPurchaseRequest = proto3.makeMessageType("aiserver.v1.CompleteXaiUnificationAfterPurchaseRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CompleteXaiUnificationAfterPurchaseResponse = proto3.makeMessageType("aiserver.v1.CompleteXaiUnificationAfterPurchaseResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(XaiUnificationAfterPurchaseOutcome)
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  GetUnifiedMeRequest = proto3.makeMessageType("aiserver.v1.GetUnifiedMeRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: GetMeRequest,
    opt: !0
  }]),
  GetUnifiedMeResponse = proto3.makeMessageType("aiserver.v1.GetUnifiedMeResponse", () => [{
    no: 1,
    name: "dashboard",
    kind: "message",
    T: GetMeResponse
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
    T: proto3.getEnumType(UnifiedDashboardMergeStatus)
  }, {
    no: 6,
    name: "personal_team_merge_status",
    kind: "enum",
    T: proto3.getEnumType(UnifiedDashboardMergeStatus)
  }]),
  GetUnifiedTeamsRequest = proto3.makeMessageType("aiserver.v1.GetUnifiedTeamsRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: GetTeamsRequest,
    opt: !0
  }]),
  UnifiedDashboardTeam = proto3.makeMessageType("aiserver.v1.UnifiedDashboardTeam", () => [{
    no: 1,
    name: "dashboard",
    kind: "message",
    T: Team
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
    T: proto3.getEnumType(UnifiedDashboardMergeStatus)
  }, {
    no: 7,
    name: "is_merge_needs_attention",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetUnifiedTeamsResponse = proto3.makeMessageType("aiserver.v1.GetUnifiedTeamsResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: UnifiedDashboardTeam,
    repeated: !0
  }]),
  GetSsoManagedRequest = proto3.makeMessageType("aiserver.v1.GetSsoManagedRequest", []),
  GetSsoManagedResponse = proto3.makeMessageType("aiserver.v1.GetSsoManagedResponse", () => [{
    no: 1,
    name: "sso_managed",
    kind: "scalar",
    T: 8
  }]),
  UnifiedDashboardUserSummary = proto3.makeMessageType("aiserver.v1.UnifiedDashboardUserSummary", () => [{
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
    T: proto3.getEnumType(UnifiedDashboardUserState)
  }, {
    no: 5,
    name: "linked_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  UnifiedDashboardTeamMapping = proto3.makeMessageType("aiserver.v1.UnifiedDashboardTeamMapping", () => [{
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
    T: Timestamp
  }]),
  UnifiedDashboardMembership = proto3.makeMessageType("aiserver.v1.UnifiedDashboardMembership", () => [{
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
    T: proto3.getEnumType(TeamRole)
  }]),
  CreateUnifiedDashboardTeamRequest = proto3.makeMessageType("aiserver.v1.CreateUnifiedDashboardTeamRequest", () => [{
    no: 1,
    name: "dashboard_request",
    kind: "message",
    T: CreateTeamRequest
  }, {
    no: 2,
    name: "require_personal_plan",
    kind: "scalar",
    T: 8
  }]),
  CreateUnifiedDashboardTeamResponse = proto3.makeMessageType("aiserver.v1.CreateUnifiedDashboardTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CreateUnifiedDashboardTeamOutcome)
  }, {
    no: 2,
    name: "team",
    kind: "message",
    T: UnifiedDashboardTeamMapping
  }]),
  GetPersonalPlanInviteEligibilityRequest = proto3.makeMessageType("aiserver.v1.GetPersonalPlanInviteEligibilityRequest", []),
  GetPersonalPlanInviteEligibilityResponse = proto3.makeMessageType("aiserver.v1.GetPersonalPlanInviteEligibilityResponse", () => [{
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
  ProvisionUnifiedDashboardUserXaiPeerOperation = proto3.makeMessageType("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerOperation", []),
  CompleteUnifiedDashboardUserMergeOperation = proto3.makeMessageType("aiserver.v1.CompleteUnifiedDashboardUserMergeOperation", () => [{
    no: 1,
    name: "intent_id",
    kind: "scalar",
    T: 9
  }]),
  SelectUnifiedDashboardUserXaiAccountOperation = proto3.makeMessageType("aiserver.v1.SelectUnifiedDashboardUserXaiAccountOperation", () => [{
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
  UpdateUnifiedDashboardUserRequest = proto3.makeMessageType("aiserver.v1.UpdateUnifiedDashboardUserRequest", () => [{
    no: 1,
    name: "provision_xai_peer",
    kind: "message",
    T: ProvisionUnifiedDashboardUserXaiPeerOperation,
    oneof: "operation"
  }, {
    no: 2,
    name: "complete_merge",
    kind: "message",
    T: CompleteUnifiedDashboardUserMergeOperation,
    oneof: "operation"
  }, {
    no: 3,
    name: "select_xai_account",
    kind: "message",
    T: SelectUnifiedDashboardUserXaiAccountOperation,
    oneof: "operation"
  }]),
  ProvisionUnifiedDashboardUserXaiPeerResult = proto3.makeMessageType("aiserver.v1.ProvisionUnifiedDashboardUserXaiPeerResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(ProvisionUnifiedDashboardUserXaiPeerOutcome)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }]),
  CompleteUnifiedDashboardUserMergeResult = proto3.makeMessageType("aiserver.v1.CompleteUnifiedDashboardUserMergeResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CompleteUnifiedDashboardUserMergeOutcome)
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: UnifiedDashboardUserSummary,
    opt: !0
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: Timestamp,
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
  SelectUnifiedDashboardUserXaiAccountResult = proto3.makeMessageType("aiserver.v1.SelectUnifiedDashboardUserXaiAccountResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(SelectUnifiedDashboardUserXaiAccountOutcome)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }]),
  UpdateUnifiedDashboardUserResponse = proto3.makeMessageType("aiserver.v1.UpdateUnifiedDashboardUserResponse", () => [{
    no: 1,
    name: "provision_xai_peer",
    kind: "message",
    T: ProvisionUnifiedDashboardUserXaiPeerResult,
    oneof: "result"
  }, {
    no: 2,
    name: "complete_merge",
    kind: "message",
    T: CompleteUnifiedDashboardUserMergeResult,
    oneof: "result"
  }, {
    no: 3,
    name: "select_xai_account",
    kind: "message",
    T: SelectUnifiedDashboardUserXaiAccountResult,
    oneof: "result"
  }]),
  UpdateUnifiedDashboardTeamRequest = proto3.makeMessageType("aiserver.v1.UpdateUnifiedDashboardTeamRequest", () => [{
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
  UpdateUnifiedDashboardTeamResponse = proto3.makeMessageType("aiserver.v1.UpdateUnifiedDashboardTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(UpdateUnifiedDashboardTeamOutcome)
  }, {
    no: 2,
    name: "team",
    kind: "message",
    T: UnifiedDashboardTeamMapping
  }]),
  AddUnifiedDashboardUserRequest = proto3.makeMessageType("aiserver.v1.AddUnifiedDashboardUserRequest", () => [{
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
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  AddUnifiedDashboardUserResponse = proto3.makeMessageType("aiserver.v1.AddUnifiedDashboardUserResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(AddUnifiedDashboardUserOutcome)
  }, {
    no: 2,
    name: "membership",
    kind: "message",
    T: UnifiedDashboardMembership,
    opt: !0
  }]),
  SetUnifiedDashboardUserPrivacyModeRequest = proto3.makeMessageType("aiserver.v1.SetUnifiedDashboardUserPrivacyModeRequest", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }]),
  SetUnifiedDashboardUserPrivacyModeResponse = proto3.makeMessageType("aiserver.v1.SetUnifiedDashboardUserPrivacyModeResponse", []),
  SetUnifiedDashboardTeamPrivacyModeRequest = proto3.makeMessageType("aiserver.v1.SetUnifiedDashboardTeamPrivacyModeRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }]),
  SetUnifiedDashboardTeamPrivacyModeResponse = proto3.makeMessageType("aiserver.v1.SetUnifiedDashboardTeamPrivacyModeResponse", []),
  ListCursorAccountCollapseCandidatesByTargetRequest = proto3.makeMessageType("aiserver.v1.ListCursorAccountCollapseCandidatesByTargetRequest", () => [{
    no: 1,
    name: "target_cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  UnifiedDashboardService = {
    typeName: "aiserver.v1.UnifiedDashboardService",
    methods: {
      getUnifiedMe: {
        name: "GetUnifiedMe",
        I: GetUnifiedMeRequest,
        O: GetUnifiedMeResponse,
        kind: MethodKind.Unary
      },
      getUnifiedTeams: {
        name: "GetUnifiedTeams",
        I: GetUnifiedTeamsRequest,
        O: GetUnifiedTeamsResponse,
        kind: MethodKind.Unary
      },
      getSsoManaged: {
        name: "GetSsoManaged",
        I: GetSsoManagedRequest,
        O: GetSsoManagedResponse,
        kind: MethodKind.Unary
      },
      createTeam: {
        name: "CreateTeam",
        I: CreateUnifiedDashboardTeamRequest,
        O: CreateUnifiedDashboardTeamResponse,
        kind: MethodKind.Unary
      },
      getPersonalPlanInviteEligibility: {
        name: "GetPersonalPlanInviteEligibility",
        I: GetPersonalPlanInviteEligibilityRequest,
        O: GetPersonalPlanInviteEligibilityResponse,
        kind: MethodKind.Unary
      },
      updateUser: {
        name: "UpdateUser",
        I: UpdateUnifiedDashboardUserRequest,
        O: UpdateUnifiedDashboardUserResponse,
        kind: MethodKind.Unary
      },
      updateTeam: {
        name: "UpdateTeam",
        I: UpdateUnifiedDashboardTeamRequest,
        O: UpdateUnifiedDashboardTeamResponse,
        kind: MethodKind.Unary
      },
      addUser: {
        name: "AddUser",
        I: AddUnifiedDashboardUserRequest,
        O: AddUnifiedDashboardUserResponse,
        kind: MethodKind.Unary
      },
      setUnifiedUserPrivacyMode: {
        name: "SetUnifiedUserPrivacyMode",
        I: SetUnifiedDashboardUserPrivacyModeRequest,
        O: SetUnifiedDashboardUserPrivacyModeResponse,
        kind: MethodKind.Unary
      },
      setUnifiedTeamPrivacyMode: {
        name: "SetUnifiedTeamPrivacyMode",
        I: SetUnifiedDashboardTeamPrivacyModeRequest,
        O: SetUnifiedDashboardTeamPrivacyModeResponse,
        kind: MethodKind.Unary
      },
      listCursorAccountCollapseCandidatesByTarget: {
        name: "ListCursorAccountCollapseCandidatesByTarget",
        I: ListCursorAccountCollapseCandidatesByTargetRequest,
        O: ListCollapseCandidatesResponse,
        kind: MethodKind.Unary
      },
      startCursorAccountCollapse: {
        name: "StartCursorAccountCollapse",
        I: StartCursorAccountCollapseRequest,
        O: StartCursorAccountCollapseResponse,
        kind: MethodKind.Unary
      },
      getCursorAccountCollapseByTarget: {
        name: "GetCursorAccountCollapseByTarget",
        I: GetCursorAccountCollapseByTargetRequest,
        O: GetCursorAccountCollapseByTargetResponse,
        kind: MethodKind.Unary
      }
    }
  },
  XaiUnificationPartnerService = {
    typeName: "aiserver.v1.XaiUnificationPartnerService",
    methods: {
      getUnifyEligibility: {
        name: "GetUnifyEligibility",
        I: GetUnifyEligibilityRequest,
        O: GetUnifyEligibilityResponse,
        kind: MethodKind.Unary
      },
      listCursorTeamMembers: {
        name: "ListCursorTeamMembers",
        I: ListCursorTeamMembersRequest,
        O: ListCursorTeamMembersResponse,
        kind: MethodKind.Unary
      },
      addCursorTeamMember: {
        name: "AddCursorTeamMember",
        I: AddCursorTeamMemberRequest,
        O: AddCursorTeamMemberResponse,
        kind: MethodKind.Unary
      },
      removeCursorTeamMember: {
        name: "RemoveCursorTeamMember",
        I: RemoveCursorTeamMemberRequest,
        O: RemoveCursorTeamMemberResponse,
        kind: MethodKind.Unary
      },
      listCursorTeamsForMerge: {
        name: "ListCursorTeamsForMerge",
        I: ListCursorTeamsForMergeRequest,
        O: ListCursorTeamsForMergeResponse,
        kind: MethodKind.Unary
      },
      startCursorTeamMerge: {
        name: "StartCursorTeamMerge",
        I: StartCursorTeamMergeRequest,
        O: StartCursorTeamMergeResponse,
        kind: MethodKind.Unary
      },
      getCursorTeamMerge: {
        name: "GetCursorTeamMerge",
        I: GetCursorTeamMergeRequest,
        O: GetCursorTeamMergeResponse,
        kind: MethodKind.Unary
      },
      prepareCursorTeamMergeCheckout: {
        name: "PrepareCursorTeamMergeCheckout",
        I: PrepareCursorTeamMergeCheckoutRequest,
        O: PrepareCursorTeamMergeCheckoutResponse,
        kind: MethodKind.Unary
      },
      cancelCursorTeamMerge: {
        name: "CancelCursorTeamMerge",
        I: CancelCursorTeamMergeRequest,
        O: CancelCursorTeamMergeResponse,
        kind: MethodKind.Unary
      },
      finalizeCursorTeamMergeCheckout: {
        name: "FinalizeCursorTeamMergeCheckout",
        I: FinalizeCursorTeamMergeCheckoutRequest,
        O: FinalizeCursorTeamMergeCheckoutResponse,
        kind: MethodKind.Unary
      },
      completeXaiUnificationAfterPurchase: {
        name: "CompleteXaiUnificationAfterPurchase",
        I: CompleteXaiUnificationAfterPurchaseRequest,
        O: CompleteXaiUnificationAfterPurchaseResponse,
        kind: MethodKind.Unary
      }
    }
  },
  UploadStatus = proto3.makeEnum("aiserver.v1.UploadStatus", [{
    no: 0,
    name: "UPLOAD_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UPLOAD_STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "UPLOAD_STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "UPLOAD_STATUS_FAILED",
    localName: "FAILED"
  }, {
    no: 4,
    name: "UPLOAD_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }]),
  RescrapeDocsRequest = proto3.makeMessageType("aiserver.v1.RescrapeDocsRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "force_reupload",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  RescrapeDocsRequestV2 = proto3.makeMessageType("aiserver.v1.RescrapeDocsRequestV2", () => [{
    no: 1,
    name: "new_doc_req",
    kind: "message",
    T: NewDocumentationRequest
  }, {
    no: 2,
    name: "force_reupload",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  RescrapeDocsResponse = proto3.makeMessageType("aiserver.v1.RescrapeDocsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "new_doc_identifier",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UploadedStatusRequest = proto3.makeMessageType("aiserver.v1.UploadedStatusRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  UploadDocumentationRequest = proto3.makeMessageType("aiserver.v1.UploadDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  GetPagesRequest = proto3.makeMessageType("aiserver.v1.GetPagesRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  GetDocRequest = proto3.makeMessageType("aiserver.v1.GetDocRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  ProtoDoc = proto3.makeMessageType("aiserver.v1.ProtoDoc", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "doc_url_root",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "doc_url_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "is_different_prefix",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "last_uploaded_at",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "upload_status",
    kind: "message",
    T: UploadedStatus
  }, {
    no: 12,
    name: "show_to_all_users",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 14,
    name: "custom_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "pages",
    kind: "message",
    T: ProtoDocPage,
    repeated: !0
  }, {
    no: 16,
    name: "publish_to_team",
    kind: "scalar",
    T: 8
  }]),
  ProtoDocPage = proto3.makeMessageType("aiserver.v1.ProtoDocPage", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  Pages = proto3.makeMessageType("aiserver.v1.Pages", () => [{
    no: 1,
    name: "pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "page_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  MarkAsPublicRequest = proto3.makeMessageType("aiserver.v1.MarkAsPublicRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "password",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }]),
  NewDocumentationRequest = proto3.makeMessageType("aiserver.v1.NewDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: DocumentationMetadata
  }, {
    no: 4,
    name: "ignore_prefixes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "ignore_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "publish_to_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "client_handles_uuid",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UploadResponse = proto3.makeMessageType("aiserver.v1.UploadResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(UploadResponse_Status)
  }, {
    no: 2,
    name: "progress",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "similar_doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "uploaded_pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "doc_uuid",
    kind: "scalar",
    T: 9
  }]),
  UploadResponse_Status = proto3.makeEnum("aiserver.v1.UploadResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 3,
    name: "STATUS_ALREADY_EXISTS",
    localName: "ALREADY_EXISTS"
  }, {
    no: 4,
    name: "STATUS_SIMILAR_ALREADY_EXISTS",
    localName: "SIMILAR_ALREADY_EXISTS"
  }]),
  UploadedStatus = proto3.makeMessageType("aiserver.v1.UploadedStatus", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(UploadedStatus_Status)
  }, {
    no: 2,
    name: "uploaded_pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UploadedStatus_Status = proto3.makeEnum("aiserver.v1.UploadedStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "STATUS_FAILED",
    localName: "FAILED"
  }, {
    no: 4,
    name: "STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }]),
  UpsertDocsRequest = proto3.makeMessageType("aiserver.v1.UpsertDocsRequest", () => [{
    no: 1,
    name: "upload_status",
    kind: "enum",
    T: proto3.getEnumType(UploadStatus),
    opt: !0
  }, {
    no: 2,
    name: "ignore_index_prefix",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "doc_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpsertDocsResponse = proto3.makeMessageType("aiserver.v1.UpsertDocsResponse", () => [{
    no: 1,
    name: "responses",
    kind: "message",
    T: UploadResponse,
    repeated: !0
  }]),
  UploadService = {
    typeName: "aiserver.v1.UploadService",
    methods: {
      uploadDocumentation: {
        name: "UploadDocumentation",
        I: NewDocumentationRequest,
        O: UploadResponse,
        kind: MethodKind.Unary
      },
      uploadDocumentationStatus: {
        name: "UploadDocumentationStatus",
        I: UploadDocumentationRequest,
        O: UploadedStatus,
        kind: MethodKind.Unary
      },
      markAsPublic: {
        name: "MarkAsPublic",
        I: MarkAsPublicRequest,
        O: UploadedStatus,
        kind: MethodKind.Unary
      },
      uploadStatus: {
        name: "UploadStatus",
        I: UploadedStatusRequest,
        O: UploadedStatus,
        kind: MethodKind.Unary
      },
      getPages: {
        name: "GetPages",
        I: GetPagesRequest,
        O: Pages,
        kind: MethodKind.Unary
      },
      getDoc: {
        name: "GetDoc",
        I: GetDocRequest,
        O: ProtoDoc,
        kind: MethodKind.Unary
      },
      rescrapeDocs: {
        name: "RescrapeDocs",
        I: RescrapeDocsRequest,
        O: RescrapeDocsResponse,
        kind: MethodKind.Unary
      },
      rescrapeDocsV2: {
        name: "RescrapeDocsV2",
        I: RescrapeDocsRequestV2,
        O: RescrapeDocsResponse,
        kind: MethodKind.Unary
      },
      upsertAllDocs: {
        name: "UpsertAllDocs",
        I: UpsertDocsRequest,
        O: UpsertDocsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  PlanType = proto3.makeEnum("aiserver.v1.PlanType", [{
    no: 0,
    name: "PLAN_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PLAN_TYPE_FREE",
    localName: "FREE"
  }, {
    no: 2,
    name: "PLAN_TYPE_FREE_TRIAL",
    localName: "FREE_TRIAL"
  }, {
    no: 3,
    name: "PLAN_TYPE_PRO",
    localName: "PRO"
  }, {
    no: 4,
    name: "PLAN_TYPE_PRO_STUDENT",
    localName: "PRO_STUDENT"
  }, {
    no: 5,
    name: "PLAN_TYPE_PRO_PLUS",
    localName: "PRO_PLUS"
  }, {
    no: 6,
    name: "PLAN_TYPE_ULTRA",
    localName: "ULTRA"
  }, {
    no: 7,
    name: "PLAN_TYPE_TEAM",
    localName: "TEAM"
  }, {
    no: 8,
    name: "PLAN_TYPE_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 9,
    name: "PLAN_TYPE_PREMIUM",
    localName: "PREMIUM"
  }, {
    no: 10,
    name: "PLAN_TYPE_PLUS",
    localName: "PLUS"
  }, {
    no: 11,
    name: "PLAN_TYPE_SUPER",
    localName: "SUPER"
  }, {
    no: 12,
    name: "PLAN_TYPE_UNIFIED_ULTRA",
    localName: "UNIFIED_ULTRA"
  }]),
  ScenarioType = proto3.makeEnum("aiserver.v1.ScenarioType", [{
    no: 0,
    name: "SCENARIO_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCENARIO_TYPE_PLAN_LIMIT",
    localName: "PLAN_LIMIT"
  }, {
    no: 2,
    name: "SCENARIO_TYPE_TIER_1_LIMIT",
    localName: "TIER_1_LIMIT"
  }, {
    no: 3,
    name: "SCENARIO_TYPE_TIER_2_LIMIT",
    localName: "TIER_2_LIMIT"
  }, {
    no: 4,
    name: "SCENARIO_TYPE_TIER_3_LIMIT",
    localName: "TIER_3_LIMIT"
  }, {
    no: 5,
    name: "SCENARIO_TYPE_ON_DEMAND_LIMIT",
    localName: "ON_DEMAND_LIMIT"
  }, {
    no: 6,
    name: "SCENARIO_TYPE_TEAM_ON_DEMAND_LIMIT",
    localName: "TEAM_ON_DEMAND_LIMIT"
  }, {
    no: 7,
    name: "SCENARIO_TYPE_MONTHLY_LIMIT",
    localName: "MONTHLY_LIMIT"
  }, {
    no: 8,
    name: "SCENARIO_TYPE_POOLED_LIMIT",
    localName: "POOLED_LIMIT"
  }, {
    no: 9,
    name: "SCENARIO_TYPE_WEEKLY_LIMIT",
    localName: "WEEKLY_LIMIT"
  }]),
  SyntheticUsageType = proto3.makeEnum("aiserver.v1.SyntheticUsageType", [{
    no: 0,
    name: "SYNTHETIC_USAGE_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SYNTHETIC_USAGE_TYPE_INCLUDED",
    localName: "INCLUDED"
  }, {
    no: 2,
    name: "SYNTHETIC_USAGE_TYPE_ON_DEMAND",
    localName: "ON_DEMAND"
  }]),
  GetAllSimulationsRequest = proto3.makeMessageType("aiserver.v1.GetAllSimulationsRequest", []),
  GetAllSimulationsResponse = proto3.makeMessageType("aiserver.v1.GetAllSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: SimulationWithUser,
    repeated: !0
  }]),
  GetSimulationRequest = proto3.makeMessageType("aiserver.v1.GetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  GetSimulationResponse = proto3.makeMessageType("aiserver.v1.GetSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: SimulationData
  }]),
  SetSimulationRequest = proto3.makeMessageType("aiserver.v1.SetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "config",
    kind: "message",
    T: ScenarioConfig
  }]),
  SetSimulationResponse = proto3.makeMessageType("aiserver.v1.SetSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ClearSimulationRequest = proto3.makeMessageType("aiserver.v1.ClearSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  ClearSimulationResponse = proto3.makeMessageType("aiserver.v1.ClearSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ScenarioConfig = proto3.makeMessageType("aiserver.v1.ScenarioConfig", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: proto3.getEnumType(PlanType)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: proto3.getEnumType(ScenarioType)
  }, {
    no: 3,
    name: "can_edit_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SimulationData = proto3.makeMessageType("aiserver.v1.SimulationData", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: proto3.getEnumType(PlanType)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: proto3.getEnumType(ScenarioType)
  }, {
    no: 3,
    name: "can_edit_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_from_anybot",
    kind: "scalar",
    T: 8
  }]),
  SimulationWithUser = proto3.makeMessageType("aiserver.v1.SimulationWithUser", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "simulation",
    kind: "message",
    T: SimulationData
  }]),
  AddSyntheticUsageRequest = proto3.makeMessageType("aiserver.v1.AddSyntheticUsageRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "input_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "output_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "cache_read_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "cache_write_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "revenue_milli_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "usage_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "usage_type",
    kind: "enum",
    T: proto3.getEnumType(SyntheticUsageType),
    opt: !0
  }, {
    no: 11,
    name: "counted_tier",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  AddSyntheticUsageResponse = proto3.makeMessageType("aiserver.v1.AddSyntheticUsageResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }])