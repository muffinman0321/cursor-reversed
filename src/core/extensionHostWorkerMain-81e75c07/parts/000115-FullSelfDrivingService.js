FullSelfDrivingService = {
    typeName: "aiserver.v1.FullSelfDrivingService",
    methods: {
      setFullSelfDrivingConfig: {
        name: "SetFullSelfDrivingConfig",
        I: SetFullSelfDrivingConfigRequest,
        O: SetFullSelfDrivingConfigResponse,
        kind: MethodKind.Unary
      },
      getFullSelfDrivingConfig: {
        name: "GetFullSelfDrivingConfig",
        I: GetFullSelfDrivingConfigRequest,
        O: GetFullSelfDrivingConfigResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingRuns: {
        name: "ListFullSelfDrivingRuns",
        I: ListFullSelfDrivingRunsRequest,
        O: ListFullSelfDrivingRunsResponse,
        kind: MethodKind.Unary
      },
      getFullSelfDrivingRunSuggestion: {
        name: "GetFullSelfDrivingRunSuggestion",
        I: GetFullSelfDrivingRunSuggestionRequest,
        O: GetFullSelfDrivingRunSuggestionResponse,
        kind: MethodKind.Unary
      },
      applyFullSelfDrivingSuggestion: {
        name: "ApplyFullSelfDrivingSuggestion",
        I: ApplyFullSelfDrivingSuggestionRequest,
        O: ApplyFullSelfDrivingSuggestionResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingFindings: {
        name: "ListFullSelfDrivingFindings",
        I: ListFullSelfDrivingFindingsRequest,
        O: ListFullSelfDrivingFindingsResponse,
        kind: MethodKind.Unary
      },
      dismissFullSelfDrivingOutput: {
        name: "DismissFullSelfDrivingOutput",
        I: DismissFullSelfDrivingOutputRequest,
        O: DismissFullSelfDrivingOutputResponse,
        kind: MethodKind.Unary
      },
      undoFullSelfDrivingOutput: {
        name: "UndoFullSelfDrivingOutput",
        I: UndoFullSelfDrivingOutputRequest,
        O: UndoFullSelfDrivingOutputResponse,
        kind: MethodKind.Unary
      },
      updateFullSelfDrivingFindingStatus: {
        name: "UpdateFullSelfDrivingFindingStatus",
        I: UpdateFullSelfDrivingFindingStatusRequest,
        O: UpdateFullSelfDrivingFindingStatusResponse,
        kind: MethodKind.Unary
      },
      runFullSelfDrivingWorkflowSuggestion: {
        name: "RunFullSelfDrivingWorkflowSuggestion",
        I: RunFullSelfDrivingWorkflowSuggestionRequest,
        O: RunFullSelfDrivingWorkflowSuggestionResponse,
        kind: MethodKind.Unary
      },
      runFullSelfDrivingCloudCommand: {
        name: "RunFullSelfDrivingCloudCommand",
        I: RunFullSelfDrivingCloudCommandRequest,
        O: RunFullSelfDrivingCloudCommandResponse,
        kind: MethodKind.Unary
      },
      enrollExternalFullSelfDrivingRun: {
        name: "EnrollExternalFullSelfDrivingRun",
        I: EnrollExternalFullSelfDrivingRunRequest,
        O: EnrollExternalFullSelfDrivingRunResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingPrScopedSuggestions: {
        name: "ListFullSelfDrivingPrScopedSuggestions",
        I: ListFullSelfDrivingPrScopedSuggestionsRequest,
        O: ListFullSelfDrivingPrScopedSuggestionsResponse,
        kind: MethodKind.Unary
      },
      recordFullSelfDrivingPrScopedSuggestion: {
        name: "RecordFullSelfDrivingPrScopedSuggestion",
        I: RecordFullSelfDrivingPrScopedSuggestionRequest,
        O: RecordFullSelfDrivingPrScopedSuggestionResponse,
        kind: MethodKind.Unary
      },
      updateFullSelfDrivingPrScopedSuggestionStatus: {
        name: "UpdateFullSelfDrivingPrScopedSuggestionStatus",
        I: UpdateFullSelfDrivingPrScopedSuggestionStatusRequest,
        O: UpdateFullSelfDrivingPrScopedSuggestionStatusResponse,
        kind: MethodKind.Unary
      },
      applyFullSelfDrivingPrScopedSuggestion: {
        name: "ApplyFullSelfDrivingPrScopedSuggestion",
        I: ApplyFullSelfDrivingPrScopedSuggestionRequest,
        O: ApplyFullSelfDrivingPrScopedSuggestionResponse,
        kind: MethodKind.Unary
      },
      recordFullSelfDrivingAutoApplyConfig: {
        name: "RecordFullSelfDrivingAutoApplyConfig",
        I: RecordFullSelfDrivingAutoApplyConfigRequest,
        O: RecordFullSelfDrivingAutoApplyConfigResponse,
        kind: MethodKind.Unary
      },
      deleteFullSelfDrivingAutoApplyConfig: {
        name: "DeleteFullSelfDrivingAutoApplyConfig",
        I: DeleteFullSelfDrivingAutoApplyConfigRequest,
        O: DeleteFullSelfDrivingAutoApplyConfigResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingAutoApplyConfigs: {
        name: "ListFullSelfDrivingAutoApplyConfigs",
        I: ListFullSelfDrivingAutoApplyConfigsRequest,
        O: ListFullSelfDrivingAutoApplyConfigsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  McpOAuthStoredData = proto3.makeMessageType("aiserver.v1.McpOAuthStoredData", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "client_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "client_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "access_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  McpOAuthStoredClientInfo = proto3.makeMessageType("aiserver.v1.McpOAuthStoredClientInfo", () => [{
    no: 1,
    name: "client_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  MCPKnownServerInfo = proto3.makeMessageType("aiserver.v1.MCPKnownServerInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "icon",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "endpoint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_featured",
    kind: "scalar",
    T: 8
  }]),
  MCPServerRegistration = proto3.makeMessageType("aiserver.v1.MCPServerRegistration", () => [{
    no: 1,
    name: "domains",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "info",
    kind: "message",
    T: MCPKnownServerInfo
  }]),
  GetKnownServersRequest = proto3.makeMessageType("aiserver.v1.GetKnownServersRequest", []),
  GetKnownServersResponse = proto3.makeMessageType("aiserver.v1.GetKnownServersResponse", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: MCPServerRegistration,
    repeated: !0
  }]),
  MCPRegistryService = {
    typeName: "aiserver.v1.MCPRegistryService",
    methods: {
      getKnownServers: {
        name: "GetKnownServers",
        I: GetKnownServersRequest,
        O: GetKnownServersResponse,
        kind: MethodKind.Unary
      }
    }
  },
  GrokBotAccessRole = proto3.makeEnum("aiserver.v1.GrokBotAccessRole", [{
    no: 0,
    name: "GROK_BOT_ACCESS_ROLE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ACCESS_ROLE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "GROK_BOT_ACCESS_ROLE_MANAGER",
    localName: "MANAGER"
  }]),
  GrokBotAccessTeamPrincipal = proto3.makeMessageType("aiserver.v1.GrokBotAccessTeamPrincipal", []),
  GrokBotAccessOrganizationPrincipal = proto3.makeMessageType("aiserver.v1.GrokBotAccessOrganizationPrincipal", []),
  GrokBotAccessPrincipal = proto3.makeMessageType("aiserver.v1.GrokBotAccessPrincipal", () => [{
    no: 1,
    name: "team",
    kind: "message",
    T: GrokBotAccessTeamPrincipal,
    oneof: "principal"
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5,
    oneof: "principal"
  }, {
    no: 3,
    name: "group_id",
    kind: "scalar",
    T: 3,
    oneof: "principal"
  }, {
    no: 5,
    name: "other_team_id",
    kind: "scalar",
    T: 5,
    oneof: "principal"
  }, {
    no: 6,
    name: "organization",
    kind: "message",
    T: GrokBotAccessOrganizationPrincipal,
    oneof: "principal"
  }, {
    no: 4,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAccessRole)
  }]),
  GrokBotAgentAccessState = proto3.makeMessageType("aiserver.v1.GrokBotAgentAccessState", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: GrokBotAccessPrincipal,
    repeated: !0
  }, {
    no: 2,
    name: "team_row_on",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "available_roles",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAccessRole),
    repeated: !0
  }, {
    no: 4,
    name: "expected_state_token",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "groups_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "team_row_off_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "cross_team_sharing_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "caller_may_edit_cross_team_rows",
    kind: "scalar",
    T: 8
  }]),
  GrokBotAgentAccessUpdate = proto3.makeMessageType("aiserver.v1.GrokBotAgentAccessUpdate", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: GrokBotAccessPrincipal,
    repeated: !0
  }, {
    no: 2,
    name: "expected_state_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "lists_cross_tier_principals",
    kind: "scalar",
    T: 8
  }]),
  RemoteControlV2AdminSettings = proto3.makeMessageType("aiserver.v1.RemoteControlV2AdminSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "automatic_registration_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  RemoteControlV2Policy = proto3.makeMessageType("aiserver.v1.RemoteControlV2Policy", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "automatic_registration_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "automatic_registration_released",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "remote_control_denying_org_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "automatic_registration_denying_org_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RemoteControlV2UserSettings = proto3.makeMessageType("aiserver.v1.RemoteControlV2UserSettings", () => [{
    no: 2,
    name: "automatic_registration_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UnifyWaitlistStatus = proto3.makeEnum("aiserver.v1.UnifyWaitlistStatus", [{
    no: 0,
    name: "UNIFY_WAITLIST_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_WAITLIST_STATUS_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "UNIFY_WAITLIST_STATUS_ON_WAITLIST",
    localName: "ON_WAITLIST"
  }, {
    no: 3,
    name: "UNIFY_WAITLIST_STATUS_HAS_ACCESS",
    localName: "HAS_ACCESS"
  }]),
  ScmConnectIntentSource = proto3.makeEnum("aiserver.v1.ScmConnectIntentSource", [{
    no: 0,
    name: "SCM_CONNECT_INTENT_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_CONNECT_INTENT_SOURCE_PORTAL",
    localName: "PORTAL"
  }, {
    no: 2,
    name: "SCM_CONNECT_INTENT_SOURCE_GLASS_CLOUD_AGENT",
    localName: "GLASS_CLOUD_AGENT"
  }, {
    no: 3,
    name: "SCM_CONNECT_INTENT_SOURCE_GLASS_DIFF",
    localName: "GLASS_DIFF"
  }, {
    no: 4,
    name: "SCM_CONNECT_INTENT_SOURCE_GLASS_AUTOMATIONS",
    localName: "GLASS_AUTOMATIONS"
  }]),
  GitlabReposSyncStatus = proto3.makeEnum("aiserver.v1.GitlabReposSyncStatus", [{
    no: 0,
    name: "GITLAB_REPOS_SYNC_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GITLAB_REPOS_SYNC_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "GITLAB_REPOS_SYNC_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 3,
    name: "GITLAB_REPOS_SYNC_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 4,
    name: "GITLAB_REPOS_SYNC_STATUS_FAILED",
    localName: "FAILED"
  }]),
  AccountSectionStatus = proto3.makeEnum("aiserver.v1.AccountSectionStatus", [{
    no: 0,
    name: "ACCOUNT_SECTION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ACCOUNT_SECTION_STATUS_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "ACCOUNT_SECTION_STATUS_NOT_LINKED",
    localName: "NOT_LINKED"
  }, {
    no: 3,
    name: "ACCOUNT_SECTION_STATUS_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  AccountHandoffTarget = proto3.makeEnum("aiserver.v1.AccountHandoffTarget", [{
    no: 0,
    name: "ACCOUNT_HANDOFF_TARGET_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ACCOUNT_HANDOFF_TARGET_EMAIL",
    localName: "EMAIL"
  }, {
    no: 2,
    name: "ACCOUNT_HANDOFF_TARGET_PASSWORD",
    localName: "PASSWORD"
  }, {
    no: 3,
    name: "ACCOUNT_HANDOFF_TARGET_TWO_STEP",
    localName: "TWO_STEP"
  }, {
    no: 4,
    name: "ACCOUNT_HANDOFF_TARGET_SIGN_IN_METHODS",
    localName: "SIGN_IN_METHODS"
  }]),
  CollapseCandidateMatchReason = proto3.makeEnum("aiserver.v1.CollapseCandidateMatchReason", [{
    no: 0,
    name: "COLLAPSE_CANDIDATE_MATCH_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COLLAPSE_CANDIDATE_MATCH_REASON_SESSION",
    localName: "SESSION"
  }, {
    no: 2,
    name: "COLLAPSE_CANDIDATE_MATCH_REASON_PREVIOUSLY_LINKED",
    localName: "PREVIOUSLY_LINKED"
  }, {
    no: 3,
    name: "COLLAPSE_CANDIDATE_MATCH_REASON_MATCHING_EMAIL",
    localName: "MATCHING_EMAIL"
  }, {
    no: 4,
    name: "COLLAPSE_CANDIDATE_MATCH_REASON_SAME_WORKOS_ID",
    localName: "SAME_WORKOS_ID"
  }, {
    no: 5,
    name: "COLLAPSE_CANDIDATE_MATCH_REASON_OWNERSHIP_PROVEN",
    localName: "OWNERSHIP_PROVEN"
  }]),
  CollapseCandidateMergeability = proto3.makeEnum("aiserver.v1.CollapseCandidateMergeability", [{
    no: 0,
    name: "COLLAPSE_CANDIDATE_MERGEABILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COLLAPSE_CANDIDATE_MERGEABILITY_ELIGIBLE",
    localName: "ELIGIBLE"
  }, {
    no: 2,
    name: "COLLAPSE_CANDIDATE_MERGEABILITY_BLOCKED",
    localName: "BLOCKED"
  }]),
  CollapseCandidateBlockReason = proto3.makeEnum("aiserver.v1.CollapseCandidateBlockReason", [{
    no: 0,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_ACTIVE_TEAM",
    localName: "ACTIVE_TEAM"
  }, {
    no: 2,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_SSO_SCIM",
    localName: "SSO_SCIM"
  }, {
    no: 3,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 4,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_IDENTITY_JOIN_CONFLICT",
    localName: "IDENTITY_JOIN_CONFLICT"
  }, {
    no: 5,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_TOMBSTONED",
    localName: "TOMBSTONED"
  }, {
    no: 6,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_DOMAIN_CAPTURE",
    localName: "DOMAIN_CAPTURE"
  }, {
    no: 7,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_ACTIVE_ORGANIZATION",
    localName: "ACTIVE_ORGANIZATION"
  }, {
    no: 8,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_UNPROVEN_EMAIL_MATCH",
    localName: "UNPROVEN_EMAIL_MATCH"
  }, {
    no: 9,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_UNIFY_BLOCKLISTED",
    localName: "UNIFY_BLOCKLISTED"
  }, {
    no: 10,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_REQUEST_BASED_PRICING",
    localName: "REQUEST_BASED_PRICING"
  }, {
    no: 11,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_ALIPAY_PAYMENT_METHOD",
    localName: "ALIPAY_PAYMENT_METHOD"
  }, {
    no: 12,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_OUTSTANDING_INVOICE",
    localName: "OUTSTANDING_INVOICE"
  }, {
    no: 13,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_STRIPE_CREDIT_BALANCE",
    localName: "STRIPE_CREDIT_BALANCE"
  }, {
    no: 14,
    name: "COLLAPSE_CANDIDATE_BLOCK_REASON_UNSAFE_SUBSCRIPTION_STATUS",
    localName: "UNSAFE_SUBSCRIPTION_STATUS"
  }]),
  CollapseCandidateSuggestionReason = proto3.makeEnum("aiserver.v1.CollapseCandidateSuggestionReason", [{
    no: 0,
    name: "COLLAPSE_CANDIDATE_SUGGESTION_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COLLAPSE_CANDIDATE_SUGGESTION_REASON_CANONICAL_ACCOUNT_HEURISTIC",
    localName: "CANONICAL_ACCOUNT_HEURISTIC"
  }]),
  UnificationIntentStep = proto3.makeEnum("aiserver.v1.UnificationIntentStep", [{
    no: 0,
    name: "UNIFICATION_INTENT_STEP_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFICATION_INTENT_STEP_DRAFT",
    localName: "DRAFT"
  }, {
    no: 2,
    name: "UNIFICATION_INTENT_STEP_AWAITING_PAYMENT",
    localName: "AWAITING_PAYMENT"
  }, {
    no: 3,
    name: "UNIFICATION_INTENT_STEP_COLLAPSING",
    localName: "COLLAPSING"
  }, {
    no: 4,
    name: "UNIFICATION_INTENT_STEP_FINALIZING",
    localName: "FINALIZING"
  }, {
    no: 5,
    name: "UNIFICATION_INTENT_STEP_DONE",
    localName: "DONE"
  }, {
    no: 6,
    name: "UNIFICATION_INTENT_STEP_MERGING_IDENTITY_JOINS",
    localName: "MERGING_IDENTITY_JOINS"
  }, {
    no: 7,
    name: "UNIFICATION_INTENT_STEP_MERGING_MAPPINGS",
    localName: "MERGING_MAPPINGS"
  }, {
    no: 8,
    name: "UNIFICATION_INTENT_STEP_SETTLING_LEGACY_BILLING",
    localName: "SETTLING_LEGACY_BILLING"
  }]),
  LegacyBillingSettlementStatus = proto3.makeEnum("aiserver.v1.LegacyBillingSettlementStatus", [{
    no: 0,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_NOT_STARTED",
    localName: "NOT_STARTED"
  }, {
    no: 2,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_PROCESSING",
    localName: "PROCESSING"
  }, {
    no: 3,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_PAYMENT_REQUIRED",
    localName: "PAYMENT_REQUIRED"
  }, {
    no: 4,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_SETTLED",
    localName: "SETTLED"
  }, {
    no: 5,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_BYPASSED",
    localName: "BYPASSED"
  }, {
    no: 6,
    name: "LEGACY_BILLING_SETTLEMENT_STATUS_EXEMPT",
    localName: "EXEMPT"
  }]),
  IndividualUnificationMergeStatus = proto3.makeEnum("aiserver.v1.IndividualUnificationMergeStatus", [{
    no: 0,
    name: "INDIVIDUAL_UNIFICATION_MERGE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INDIVIDUAL_UNIFICATION_MERGE_STATUS_NOT_READY",
    localName: "NOT_READY"
  }, {
    no: 2,
    name: "INDIVIDUAL_UNIFICATION_MERGE_STATUS_READY",
    localName: "READY"
  }, {
    no: 3,
    name: "INDIVIDUAL_UNIFICATION_MERGE_STATUS_MERGED",
    localName: "MERGED"
  }, {
    no: 4,
    name: "INDIVIDUAL_UNIFICATION_MERGE_STATUS_CONFLICT",
    localName: "CONFLICT"
  }]),
  IndividualUnificationEmailUpdateStatus = proto3.makeEnum("aiserver.v1.IndividualUnificationEmailUpdateStatus", [{
    no: 0,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_UPDATED",
    localName: "UPDATED"
  }, {
    no: 2,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_ALREADY_CURRENT",
    localName: "ALREADY_CURRENT"
  }, {
    no: 3,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_SKIPPED_CONFLICT",
    localName: "SKIPPED_CONFLICT"
  }, {
    no: 4,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_SKIPPED_NO_GROK_EMAIL",
    localName: "SKIPPED_NO_GROK_EMAIL"
  }, {
    no: 5,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_NOT_UPDATED",
    localName: "NOT_UPDATED"
  }, {
    no: 6,
    name: "INDIVIDUAL_UNIFICATION_EMAIL_UPDATE_STATUS_SKIPPED_SCIM_MANAGED",
    localName: "SKIPPED_SCIM_MANAGED"
  }]),
  UnificationIntentXaiSelectionKind = proto3.makeEnum("aiserver.v1.UnificationIntentXaiSelectionKind", [{
    no: 0,
    name: "UNIFICATION_INTENT_XAI_SELECTION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFICATION_INTENT_XAI_SELECTION_KIND_CREATED_BY_CURSOR",
    localName: "CREATED_BY_CURSOR"
  }, {
    no: 2,
    name: "UNIFICATION_INTENT_XAI_SELECTION_KIND_DESELECTABLE",
    localName: "DESELECTABLE"
  }, {
    no: 3,
    name: "UNIFICATION_INTENT_XAI_SELECTION_KIND_LOCKED",
    localName: "LOCKED"
  }]),
  UnificationIntentXLinkState = proto3.makeEnum("aiserver.v1.UnificationIntentXLinkState", [{
    no: 0,
    name: "UNIFICATION_INTENT_X_LINK_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFICATION_INTENT_X_LINK_STATE_ALREADY_LINKED",
    localName: "ALREADY_LINKED"
  }, {
    no: 2,
    name: "UNIFICATION_INTENT_X_LINK_STATE_WILL_LINK",
    localName: "WILL_LINK"
  }, {
    no: 3,
    name: "UNIFICATION_INTENT_X_LINK_STATE_NEEDS_GROK_CONFIRMATION",
    localName: "NEEDS_GROK_CONFIRMATION"
  }, {
    no: 4,
    name: "UNIFICATION_INTENT_X_LINK_STATE_LINK_PENDING",
    localName: "LINK_PENDING"
  }]),
  UnifyAppSheetHost = proto3.makeEnum("aiserver.v1.UnifyAppSheetHost", [{
    no: 0,
    name: "UNIFY_APP_SHEET_HOST_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_APP_SHEET_HOST_GROK_BOT",
    localName: "GROK_BOT"
  }, {
    no: 2,
    name: "UNIFY_APP_SHEET_HOST_CURSOR_IOS",
    localName: "CURSOR_IOS"
  }]),
  CompleteUnifyGrokOAuthOutcome = proto3.makeEnum("aiserver.v1.CompleteUnifyGrokOAuthOutcome", [{
    no: 0,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_OUTCOME_SELECTED",
    localName: "SELECTED"
  }, {
    no: 2,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_OUTCOME_CONFLICT",
    localName: "CONFLICT"
  }, {
    no: 3,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_OUTCOME_ENTERPRISE_ACCOUNT",
    localName: "ENTERPRISE_ACCOUNT"
  }, {
    no: 4,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_OUTCOME_SHADOW_REPLACEMENT_BLOCKED",
    localName: "SHADOW_REPLACEMENT_BLOCKED"
  }]),
  CompleteUnifyGrokOAuthShadowReplacementBlockReason = proto3.makeEnum("aiserver.v1.CompleteUnifyGrokOAuthShadowReplacementBlockReason", [{
    no: 0,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_OPEN_USER_INTENT",
    localName: "OPEN_USER_INTENT"
  }, {
    no: 2,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_OPEN_TEAM_INTENT",
    localName: "OPEN_TEAM_INTENT"
  }, {
    no: 3,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_UNSETTLED_BILLING",
    localName: "UNSETTLED_BILLING"
  }, {
    no: 4,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_MANAGED_ACCOUNT",
    localName: "MANAGED_ACCOUNT"
  }, {
    no: 5,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_COLLAPSE_CONFLICT",
    localName: "COLLAPSE_CONFLICT"
  }, {
    no: 6,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_SHADOW_CHANGED",
    localName: "SHADOW_CHANGED"
  }, {
    no: 7,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_SHADOW_REPLACEMENT_BLOCK_REASON_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  CompleteUnifyGrokOAuthConflictReason = proto3.makeEnum("aiserver.v1.CompleteUnifyGrokOAuthConflictReason", [{
    no: 0,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_CONFLICT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_CONFLICT_REASON_HELD_BY_ANOTHER_UNIFICATION",
    localName: "HELD_BY_ANOTHER_UNIFICATION"
  }, {
    no: 2,
    name: "COMPLETE_UNIFY_GROK_O_AUTH_CONFLICT_REASON_LINKED_TO_ANOTHER_CURSOR_ACCOUNT",
    localName: "LINKED_TO_ANOTHER_CURSOR_ACCOUNT"
  }]),
  CompleteUnifyXLoginOutcome = proto3.makeEnum("aiserver.v1.CompleteUnifyXLoginOutcome", [{
    no: 0,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_RECORDED",
    localName: "RECORDED"
  }, {
    no: 2,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_SELECTED_BY_X",
    localName: "SELECTED_BY_X"
  }, {
    no: 3,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_NO_GROK_ACCOUNT",
    localName: "NO_GROK_ACCOUNT"
  }, {
    no: 4,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_NEEDS_GROK_CONFIRMATION",
    localName: "NEEDS_GROK_CONFIRMATION"
  }, {
    no: 5,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_WILL_LINK",
    localName: "WILL_LINK"
  }, {
    no: 6,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_AUTHKIT_REQUIRED",
    localName: "AUTHKIT_REQUIRED"
  }, {
    no: 7,
    name: "COMPLETE_UNIFY_X_LOGIN_OUTCOME_EMAIL_VERIFICATION_REQUIRED",
    localName: "EMAIL_VERIFICATION_REQUIRED"
  }]),
  CollapseSourceProofOutcome = proto3.makeEnum("aiserver.v1.CollapseSourceProofOutcome", [{
    no: 0,
    name: "COLLAPSE_SOURCE_PROOF_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COLLAPSE_SOURCE_PROOF_OUTCOME_OWNERSHIP_PROVEN",
    localName: "OWNERSHIP_PROVEN"
  }, {
    no: 2,
    name: "COLLAPSE_SOURCE_PROOF_OUTCOME_SELF",
    localName: "SELF"
  }, {
    no: 3,
    name: "COLLAPSE_SOURCE_PROOF_OUTCOME_NO_ACCOUNT",
    localName: "NO_ACCOUNT"
  }]),
  ProvisionUnifyGrokAccountOutcome = proto3.makeEnum("aiserver.v1.ProvisionUnifyGrokAccountOutcome", [{
    no: 0,
    name: "PROVISION_UNIFY_GROK_ACCOUNT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROVISION_UNIFY_GROK_ACCOUNT_OUTCOME_SELECTED",
    localName: "SELECTED"
  }, {
    no: 2,
    name: "PROVISION_UNIFY_GROK_ACCOUNT_OUTCOME_GROK_ACCOUNT_EXISTS",
    localName: "GROK_ACCOUNT_EXISTS"
  }, {
    no: 3,
    name: "PROVISION_UNIFY_GROK_ACCOUNT_OUTCOME_ENTERPRISE_GROK_ACCOUNT",
    localName: "ENTERPRISE_GROK_ACCOUNT"
  }, {
    no: 4,
    name: "PROVISION_UNIFY_GROK_ACCOUNT_OUTCOME_EXISTING_ACCOUNT_SELECTED",
    localName: "EXISTING_ACCOUNT_SELECTED"
  }]),
  UnifyCtaAudience = proto3.makeEnum("aiserver.v1.UnifyCtaAudience", [{
    no: 0,
    name: "UNIFY_CTA_AUDIENCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_CTA_AUDIENCE_INDIVIDUAL",
    localName: "INDIVIDUAL"
  }, {
    no: 2,
    name: "UNIFY_CTA_AUDIENCE_TEAM_ADMIN",
    localName: "TEAM_ADMIN"
  }]),
  SelectXaiUnificationCursorAccountOutcome = proto3.makeEnum("aiserver.v1.SelectXaiUnificationCursorAccountOutcome", [{
    no: 0,
    name: "SELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_SELECTED",
    localName: "SELECTED"
  }, {
    no: 2,
    name: "SELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_CONFLICT",
    localName: "CONFLICT"
  }, {
    no: 3,
    name: "SELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_INVALID_STATE",
    localName: "INVALID_STATE"
  }, {
    no: 4,
    name: "SELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_BLOCKED",
    localName: "BLOCKED"
  }]),
  DeselectXaiUnificationCursorAccountOutcome = proto3.makeEnum("aiserver.v1.DeselectXaiUnificationCursorAccountOutcome", [{
    no: 0,
    name: "DESELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_DESELECTED",
    localName: "DESELECTED"
  }, {
    no: 2,
    name: "DESELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 3,
    name: "DESELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_LOCKED",
    localName: "LOCKED"
  }, {
    no: 4,
    name: "DESELECT_XAI_UNIFICATION_CURSOR_ACCOUNT_OUTCOME_INVALID_STATE",
    localName: "INVALID_STATE"
  }]),
  XaiUnificationCursorAccountProofOutcome = proto3.makeEnum("aiserver.v1.XaiUnificationCursorAccountProofOutcome", [{
    no: 0,
    name: "XAI_UNIFICATION_CURSOR_ACCOUNT_PROOF_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_UNIFICATION_CURSOR_ACCOUNT_PROOF_OUTCOME_OWNERSHIP_PROVEN",
    localName: "OWNERSHIP_PROVEN"
  }, {
    no: 2,
    name: "XAI_UNIFICATION_CURSOR_ACCOUNT_PROOF_OUTCOME_NO_ACCOUNT",
    localName: "NO_ACCOUNT"
  }, {
    no: 3,
    name: "XAI_UNIFICATION_CURSOR_ACCOUNT_PROOF_OUTCOME_CANCELLED",
    localName: "CANCELLED"
  }, {
    no: 4,
    name: "XAI_UNIFICATION_CURSOR_ACCOUNT_PROOF_OUTCOME_CALLBACK_READY",
    localName: "CALLBACK_READY"
  }]),
  XaiCursorAccountLinkOutcome = proto3.makeEnum("aiserver.v1.XaiCursorAccountLinkOutcome", [{
    no: 0,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_CALLBACK_READY",
    localName: "CALLBACK_READY"
  }, {
    no: 2,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_LINKED",
    localName: "LINKED"
  }, {
    no: 3,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_NO_ACCOUNT",
    localName: "NO_ACCOUNT"
  }, {
    no: 4,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_CANCELLED",
    localName: "CANCELLED"
  }, {
    no: 5,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_CONFLICT",
    localName: "CONFLICT"
  }, {
    no: 6,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_REFUSED",
    localName: "REFUSED"
  }, {
    no: 7,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_CONSENT_REQUIRED",
    localName: "CONSENT_REQUIRED"
  }, {
    no: 8,
    name: "XAI_CURSOR_ACCOUNT_LINK_OUTCOME_INDIVIDUAL_ACCOUNT",
    localName: "INDIVIDUAL_ACCOUNT"
  }]),
  UserOrganizationRole = proto3.makeEnum("aiserver.v1.UserOrganizationRole", [{
    no: 0,
    name: "USER_ORGANIZATION_ROLE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "USER_ORGANIZATION_ROLE_ADMIN",
    localName: "ADMIN"
  }, {
    no: 2,
    name: "USER_ORGANIZATION_ROLE_MEMBER",
    localName: "MEMBER"
  }, {
    no: 4,
    name: "USER_ORGANIZATION_ROLE_BILLING_ADMIN",
    localName: "BILLING_ADMIN"
  }]),
  OrganizationTeamSettingsCopyCategory = proto3.makeEnum("aiserver.v1.OrganizationTeamSettingsCopyCategory", [{
    no: 0,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_MODELS",
    localName: "MODELS"
  }, {
    no: 2,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_SECURITY",
    localName: "SECURITY"
  }, {
    no: 3,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_RULES_AND_COMMANDS",
    localName: "RULES_AND_COMMANDS"
  }, {
    no: 4,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_HOOKS",
    localName: "HOOKS"
  }, {
    no: 5,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_MCP_AND_PLUGIN_POLICY",
    localName: "MCP_AND_PLUGIN_POLICY"
  }, {
    no: 6,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_SPENDING_LIMITS",
    localName: "SPENDING_LIMITS"
  }, {
    no: 7,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_TEAM_ACCESS_DEFAULTS",
    localName: "TEAM_ACCESS_DEFAULTS"
  }, {
    no: 8,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_GROK_BOT",
    localName: "GROK_BOT"
  }]),
  OrganizationTeamSettingsCopyOutcome = proto3.makeEnum("aiserver.v1.OrganizationTeamSettingsCopyOutcome", [{
    no: 0,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_OUTCOME_COPIED",
    localName: "COPIED"
  }, {
    no: 2,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_OUTCOME_EMPTY",
    localName: "EMPTY"
  }, {
    no: 3,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_OUTCOME_SKIPPED_BY_POLICY",
    localName: "SKIPPED_BY_POLICY"
  }, {
    no: 4,
    name: "ORGANIZATION_TEAM_SETTINGS_COPY_OUTCOME_BLOCKED",
    localName: "BLOCKED"
  }]),
  CreateOrganizationTeamIdentityProviderMode = proto3.makeEnum("aiserver.v1.CreateOrganizationTeamIdentityProviderMode", [{
    no: 0,
    name: "CREATE_ORGANIZATION_TEAM_IDENTITY_PROVIDER_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREATE_ORGANIZATION_TEAM_IDENTITY_PROVIDER_MODE_USE_ORGANIZATION",
    localName: "USE_ORGANIZATION"
  }, {
    no: 2,
    name: "CREATE_ORGANIZATION_TEAM_IDENTITY_PROVIDER_MODE_CREATE_NEW",
    localName: "CREATE_NEW"
  }]),
  EnterpriseGrokMigrationStatus = proto3.makeEnum("aiserver.v1.EnterpriseGrokMigrationStatus", [{
    no: 0,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_QUEUED",
    localName: "QUEUED"
  }, {
    no: 2,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_CHECKING",
    localName: "CHECKING"
  }, {
    no: 3,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_INELIGIBLE",
    localName: "INELIGIBLE"
  }, {
    no: 4,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 5,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_RETRYING",
    localName: "RETRYING"
  }, {
    no: 6,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 7,
    name: "ENTERPRISE_GROK_MIGRATION_STATUS_FAILED",
    localName: "FAILED"
  }]),
  EnterpriseGrokMigrationEligibilityStatus = proto3.makeEnum("aiserver.v1.EnterpriseGrokMigrationEligibilityStatus", [{
    no: 0,
    name: "ENTERPRISE_GROK_MIGRATION_ELIGIBILITY_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ENTERPRISE_GROK_MIGRATION_ELIGIBILITY_STATUS_CHECKING",
    localName: "CHECKING"
  }, {
    no: 2,
    name: "ENTERPRISE_GROK_MIGRATION_ELIGIBILITY_STATUS_ELIGIBLE",
    localName: "ELIGIBLE"
  }, {
    no: 3,
    name: "ENTERPRISE_GROK_MIGRATION_ELIGIBILITY_STATUS_INELIGIBLE",
    localName: "INELIGIBLE"
  }, {
    no: 4,
    name: "ENTERPRISE_GROK_MIGRATION_ELIGIBILITY_STATUS_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  AnthropicCyberVerificationStatus = proto3.makeEnum("aiserver.v1.AnthropicCyberVerificationStatus", [{
    no: 0,
    name: "ANTHROPIC_CYBER_VERIFICATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ANTHROPIC_CYBER_VERIFICATION_STATUS_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "ANTHROPIC_CYBER_VERIFICATION_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 3,
    name: "ANTHROPIC_CYBER_VERIFICATION_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  AnthropicEfsStatus = proto3.makeEnum("aiserver.v1.AnthropicEfsStatus", [{
    no: 0,
    name: "ANTHROPIC_EFS_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ANTHROPIC_EFS_STATUS_REQUESTED",
    localName: "REQUESTED"
  }, {
    no: 2,
    name: "ANTHROPIC_EFS_STATUS_APPROVED",
    localName: "APPROVED"
  }, {
    no: 3,
    name: "ANTHROPIC_EFS_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  GroupVisibility = proto3.makeEnum("aiserver.v1.GroupVisibility", [{
    no: 0,
    name: "GROUP_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROUP_VISIBILITY_TEAM_ADMIN",
    localName: "TEAM_ADMIN"
  }, {
    no: 2,
    name: "GROUP_VISIBILITY_TEAM",
    localName: "TEAM"
  }]),
  McpAllowlistImportList = proto3.makeEnum("aiserver.v1.McpAllowlistImportList", [{
    no: 0,
    name: "MCP_ALLOWLIST_IMPORT_LIST_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_ALLOWLIST_IMPORT_LIST_ALLOWED",
    localName: "ALLOWED"
  }, {
    no: 2,
    name: "MCP_ALLOWLIST_IMPORT_LIST_DENIED",
    localName: "DENIED"
  }]),
  McpAllowlistImportRowStatus = proto3.makeEnum("aiserver.v1.McpAllowlistImportRowStatus", [{
    no: 0,
    name: "MCP_ALLOWLIST_IMPORT_ROW_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_ALLOWLIST_IMPORT_ROW_STATUS_NEW",
    localName: "NEW"
  }, {
    no: 2,
    name: "MCP_ALLOWLIST_IMPORT_ROW_STATUS_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 3,
    name: "MCP_ALLOWLIST_IMPORT_ROW_STATUS_CONFLICT",
    localName: "CONFLICT"
  }]),
  AnthropicEfsReviewDecision = proto3.makeEnum("aiserver.v1.AnthropicEfsReviewDecision", [{
    no: 0,
    name: "ANTHROPIC_EFS_REVIEW_DECISION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ANTHROPIC_EFS_REVIEW_DECISION_APPROVE",
    localName: "APPROVE"
  }, {
    no: 2,
    name: "ANTHROPIC_EFS_REVIEW_DECISION_REJECT",
    localName: "REJECT"
  }, {
    no: 3,
    name: "ANTHROPIC_EFS_REVIEW_DECISION_REVOKE",
    localName: "REVOKE"
  }]),
  GrokBotGroupTriState = proto3.makeEnum("aiserver.v1.GrokBotGroupTriState", [{
    no: 0,
    name: "GROK_BOT_GROUP_TRI_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_GROUP_TRI_STATE_INHERIT",
    localName: "INHERIT"
  }, {
    no: 2,
    name: "GROK_BOT_GROUP_TRI_STATE_ON",
    localName: "ON"
  }, {
    no: 3,
    name: "GROK_BOT_GROUP_TRI_STATE_OFF",
    localName: "OFF"
  }])