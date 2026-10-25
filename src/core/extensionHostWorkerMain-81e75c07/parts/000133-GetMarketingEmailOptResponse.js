GetMarketingEmailOptResponse = proto3.makeMessageType("aiserver.v1.GetMarketingEmailOptResponse", () => [{
    no: 1,
    name: "opted_out",
    kind: "scalar",
    T: 8
  }]),
  GetGlobalLeaderboardOptInRequest = proto3.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInRequest", []),
  GetGlobalLeaderboardOptInResponse = proto3.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInResponse", () => [{
    no: 1,
    name: "opted_in",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SetGlobalLeaderboardOptInRequest = proto3.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInRequest", () => [{
    no: 1,
    name: "opted_in",
    kind: "scalar",
    T: 8
  }]),
  SetGlobalLeaderboardOptInResponse = proto3.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInResponse", []),
  UpdateTeamNameRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamNameRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_name",
    kind: "scalar",
    T: 9
  }]),
  UpdateTeamNameResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamNameResponse", []),
  UpdateTeamDashboardAnalyticsSettingRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "dashboard_analytics_requires_admin",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamDashboardAnalyticsSettingResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingResponse", []),
  UpdateTeamOriginSettingRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamOriginSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "origin_disabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "origin_allow_public_repos",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateTeamOriginSettingResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamOriginSettingResponse", []),
  UpdateTeamScimRequireUserDirectorySettingRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scim_require_user_directory",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamScimRequireUserDirectorySettingResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingResponse", []),
  GetLinearAuthUrlRequest = proto3.makeMessageType("aiserver.v1.GetLinearAuthUrlRequest", () => [{
    no: 1,
    name: "actor",
    kind: "enum",
    T: proto3.getEnumType(LinearActor)
  }, {
    no: 2,
    name: "use_portal_callback",
    kind: "scalar",
    T: 8
  }]),
  GetLinearAuthUrlResponse = proto3.makeMessageType("aiserver.v1.GetLinearAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "csrf_token",
    kind: "scalar",
    T: 9
  }]),
  ConnectLinearCallbackRequest = proto3.makeMessageType("aiserver.v1.ConnectLinearCallbackRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  ConnectLinearCallbackResponse = proto3.makeMessageType("aiserver.v1.ConnectLinearCallbackResponse", () => [{
    no: 1,
    name: "success_type",
    kind: "scalar",
    T: 9
  }]),
  GetMicrosoftTeamsLinkContextRequest = proto3.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextRequest", () => [{
    no: 1,
    name: "link_id",
    kind: "scalar",
    T: 9
  }]),
  GetMicrosoftTeamsLinkContextResponse = proto3.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextResponse", () => [{
    no: 1,
    name: "team_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "user_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SetMicrosoftTeamsAuthRequest = proto3.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthRequest", () => [{
    no: 1,
    name: "link_id",
    kind: "scalar",
    T: 9
  }]),
  SetMicrosoftTeamsAuthResponse = proto3.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthResponse", () => [{
    no: 1,
    name: "success_type",
    kind: "scalar",
    T: 9
  }]),
  GetLinearStatusRequest = proto3.makeMessageType("aiserver.v1.GetLinearStatusRequest", []),
  GetLinearStatusResponse = proto3.makeMessageType("aiserver.v1.GetLinearStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "autodrafting_enabled",
    kind: "scalar",
    T: 8
  }]),
  DisconnectLinearRequest = proto3.makeMessageType("aiserver.v1.DisconnectLinearRequest", []),
  DisconnectLinearResponse = proto3.makeMessageType("aiserver.v1.DisconnectLinearResponse", []),
  GetXaiTeamLinkStatusRequest = proto3.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetXaiTeamLinkStatusResponse = proto3.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "linked",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "linked_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "has_pending_proposal",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "proposed_xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "proposal_expires_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "can_confirm_proposal",
    kind: "scalar",
    T: 8
  }]),
  StartXaiTeamLinkRequest = proto3.makeMessageType("aiserver.v1.StartXaiTeamLinkRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  StartXaiTeamLinkResponse = proto3.makeMessageType("aiserver.v1.StartXaiTeamLinkResponse", () => [{
    no: 1,
    name: "connect_url",
    kind: "scalar",
    T: 9
  }]),
  ConfirmXaiTeamLinkRequest = proto3.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }]),
  ConfirmXaiTeamLinkResponse = proto3.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkResponse", () => [{
    no: 1,
    name: "linked",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }]),
  CancelXaiTeamLinkProposalRequest = proto3.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  CancelXaiTeamLinkProposalResponse = proto3.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalResponse", []),
  UnlinkXaiTeamRequest = proto3.makeMessageType("aiserver.v1.UnlinkXaiTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  UnlinkXaiTeamResponse = proto3.makeMessageType("aiserver.v1.UnlinkXaiTeamResponse", []),
  GetXaiCursorTeamMergeStatusRequest = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetXaiCursorTeamMergeStatusResponse = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "merged",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "merged_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "has_pending_proposal",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "proposed_xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "proposal_expires_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "can_confirm_proposal",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "checkout_state",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
  }, {
    no: 10,
    name: "cart",
    kind: "message",
    T: XaiCursorTeamCheckoutCartLine,
    repeated: !0
  }, {
    no: 11,
    name: "has_pending_purchase",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "can_create_xai_team",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "proposed_xai_team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "acting_admin_grok_linked",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "legacy_billing_settlement",
    kind: "message",
    T: LegacyBillingSettlement,
    opt: !0
  }, {
    no: 16,
    name: "acting_admin_grok_email",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "cursor_stripe_credit_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 18,
    name: "admin_ready",
    kind: "scalar",
    T: 8
  }, {
    no: 19,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }, {
    no: 20,
    name: "wallet_ready",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 21,
    name: "intent_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 22,
    name: "processing_block_code",
    kind: "scalar",
    T: 9
  }]),
  XaiCursorTeamCheckoutCartLine = proto3.makeMessageType("aiserver.v1.XaiCursorTeamCheckoutCartLine", () => [{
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
  GetXaiCursorTeamMembershipPreviewRequest = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "offset",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "search_query",
    kind: "scalar",
    T: 9
  }]),
  XaiCursorTeamMembershipPreviewCursorMember = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewCursorMember", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "selected_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "current_role",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMemberRole)
  }, {
    no: 6,
    name: "intended_role",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMemberRole)
  }, {
    no: 7,
    name: "cursor_team_role",
    kind: "enum",
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 8,
    name: "cursor_billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier)
  }, {
    no: 9,
    name: "effective_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  XaiCursorTeamMembershipPreviewGrokMember = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewGrokMember", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "given_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "family_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "selected_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "previous_sku_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "current_role",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMemberRole)
  }, {
    no: 8,
    name: "intended_role",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMemberRole)
  }, {
    no: 9,
    name: "effective_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  XaiCursorTeamMembershipPreviewMatch = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewMatch", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor_member",
    kind: "message",
    T: XaiCursorTeamMembershipPreviewCursorMember
  }, {
    no: 3,
    name: "grok_member",
    kind: "message",
    T: XaiCursorTeamMembershipPreviewGrokMember
  }]),
  GetXaiCursorTeamMembershipPreviewResponse = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "xai_roster_available",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "matched",
    kind: "message",
    T: XaiCursorTeamMembershipPreviewMatch,
    repeated: !0
  }, {
    no: 4,
    name: "cursor_only",
    kind: "message",
    T: XaiCursorTeamMembershipPreviewCursorMember,
    repeated: !0
  }, {
    no: 5,
    name: "grok_only",
    kind: "message",
    T: XaiCursorTeamMembershipPreviewGrokMember,
    repeated: !0
  }, {
    no: 6,
    name: "xai_seat_assignments_available",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "total_member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "filtered_member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "next_offset",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "sku_counts",
    kind: "message",
    T: XaiCursorTeamMembershipPreviewSkuCount,
    repeated: !0
  }, {
    no: 12,
    name: "monthly_total_micros",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  XaiCursorTeamMembershipPreviewSkuCount = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewSkuCount", () => [{
    no: 1,
    name: "sku_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "member_count",
    kind: "scalar",
    T: 5
  }]),
  XaiCursorTeamMemberRoleSelection = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberRoleSelection", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMemberRole)
  }]),
  UpdateXaiCursorTeamMemberRolesRequest = proto3.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "role_selections",
    kind: "message",
    T: XaiCursorTeamMemberRoleSelection,
    repeated: !0
  }]),
  UpdateXaiCursorTeamMemberRolesResponse = proto3.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesResponse", []),
  StartXaiCursorTeamMergeRequest = proto3.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }]),
  StartXaiCursorTeamMergeResponse = proto3.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeResponse", () => [{
    no: 1,
    name: "connect_url",
    kind: "scalar",
    T: 9
  }]),
  GetXaiCursorTeamMergeGrokTeamsRequest = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  XaiCursorTeamMergeGrokTeam = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMergeGrokTeam", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "plan_tier",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "is_billing_admin",
    kind: "scalar",
    T: 8
  }]),
  GetXaiCursorTeamMergeGrokTeamsResponse = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMergeGrokTeamsState)
  }, {
    no: 2,
    name: "signed_in_email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "eligible_teams",
    kind: "message",
    T: XaiCursorTeamMergeGrokTeam,
    repeated: !0
  }]),
  SelectXaiCursorTeamMergeGrokTeamRequest = proto3.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }]),
  SelectXaiCursorTeamMergeGrokTeamResponse = proto3.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "selected_team",
    kind: "message",
    T: XaiCursorTeamMergeGrokTeam
  }, {
    no: 3,
    name: "intent_public_id",
    kind: "scalar",
    T: 9
  }]),
  ConfirmXaiCursorTeamMergeRequest = proto3.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sku_selections",
    kind: "message",
    T: XaiCursorTeamMemberSkuSelection,
    repeated: !0
  }, {
    no: 4,
    name: "checkout_outcome",
    kind: "message",
    T: IndividualUnificationCheckoutOutcome,
    opt: !0
  }]),
  XaiCursorTeamMemberSkuSelection = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberSkuSelection", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "sku_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }]),
  XaiCursorTeamMemberRemoval = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberRemoval", () => [{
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
  XaiCursorTeamMemberPair = proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberPair", () => [{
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
  ConfirmXaiCursorTeamMergeResponse = proto3.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeResponse", () => [{
    no: 1,
    name: "merged",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }]),
  PrepareXaiCursorTeamMergeCheckoutRequest = proto3.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sku_selections",
    kind: "message",
    T: XaiCursorTeamMemberSkuSelection,
    repeated: !0
  }, {
    no: 4,
    name: "marketing_opted_out",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "default_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "removals",
    kind: "message",
    T: XaiCursorTeamMemberRemoval,
    repeated: !0
  }, {
    no: 7,
    name: "pairs",
    kind: "message",
    T: XaiCursorTeamMemberPair,
    repeated: !0
  }, {
    no: 8,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  PrepareXaiCursorTeamMergeCheckoutResponse = proto3.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cart",
    kind: "message",
    T: XaiCursorTeamCheckoutCartLine,
    repeated: !0
  }, {
    no: 3,
    name: "checkout_state",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  UnprepareXaiCursorTeamMergeCheckoutRequest = proto3.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  UnprepareXaiCursorTeamMergeCheckoutResponse = proto3.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "checkout_state",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
  }]),
  FinalizeXaiCursorTeamMergeCheckoutRequest = proto3.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "checkout_outcome",
    kind: "message",
    T: IndividualUnificationCheckoutOutcome,
    opt: !0
  }, {
    no: 3,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  FinalizeXaiCursorTeamMergeCheckoutResponse = proto3.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "checkout_state",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "legacy_billing_settlement",
    kind: "message",
    T: LegacyBillingSettlement,
    opt: !0
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  EnsureXaiCursorTeamForMergeRequest = proto3.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  EnsureXaiCursorTeamForMergeResponse = proto3.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeResponse", () => [{
    no: 3,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(EnsureXaiCursorTeamForMergeOutcome)
  }, {
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "intent_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetXaiCursorTeamMergePrepaidPreviewRequest = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetXaiCursorTeamMergePrepaidPreviewResponse = proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewResponse", () => [{
    no: 1,
    name: "available",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "prepaid_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "grok_auto_top_up",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }, {
    no: 4,
    name: "grok_monthly_cap_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  CancelXaiCursorTeamMergeProposalRequest = proto3.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  CancelXaiCursorTeamMergeProposalResponse = proto3.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalResponse", []),
  TransferXaiCreditsRequest = proto3.makeMessageType("aiserver.v1.TransferXaiCreditsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "transfer_id",
    kind: "scalar",
    T: 9
  }]),
  TransferXaiCreditsResponse = proto3.makeMessageType("aiserver.v1.TransferXaiCreditsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(XaiCreditTransferOutcome)
  }, {
    no: 2,
    name: "transfer_id",
    kind: "scalar",
    T: 9
  }]),
  GetXaiCreditTransferStatusRequest = proto3.makeMessageType("aiserver.v1.GetXaiCreditTransferStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "transfer_id",
    kind: "scalar",
    T: 9
  }]),
  ListXaiCreditTransfersRequest = proto3.makeMessageType("aiserver.v1.ListXaiCreditTransfersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5
  }]),
  XaiCreditTransfer = proto3.makeMessageType("aiserver.v1.XaiCreditTransfer", () => [{
    no: 1,
    name: "transfer_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(XaiCreditTransferOutcome)
  }, {
    no: 6,
    name: "requested_by_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "requested_by_user_display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "requested_by_user_email",
    kind: "scalar",
    T: 9
  }]),
  ListXaiCreditTransfersResponse = proto3.makeMessageType("aiserver.v1.ListXaiCreditTransfersResponse", () => [{
    no: 1,
    name: "transfers",
    kind: "message",
    T: XaiCreditTransfer,
    repeated: !0
  }]),
  GetLinearTeamsRequest = proto3.makeMessageType("aiserver.v1.GetLinearTeamsRequest", []),
  GetLinearTeamsResponse = proto3.makeMessageType("aiserver.v1.GetLinearTeamsResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: LinearTeam,
    repeated: !0
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LinearTeam = proto3.makeMessageType("aiserver.v1.LinearTeam", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "projects",
    kind: "message",
    T: LinearProject,
    repeated: !0
  }, {
    no: 7,
    name: "labels",
    kind: "message",
    T: LinearLabel,
    repeated: !0
  }, {
    no: 8,
    name: "states",
    kind: "message",
    T: LinearWorkflowState,
    repeated: !0
  }]),
  LinearWorkflowState = proto3.makeMessageType("aiserver.v1.LinearWorkflowState", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "position",
    kind: "scalar",
    T: 1
  }]),
  LinearProject = proto3.makeMessageType("aiserver.v1.LinearProject", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  LinearProjectSettings = proto3.makeMessageType("aiserver.v1.LinearProjectSettings", () => [{
    no: 1,
    name: "project_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "run_option",
    kind: "enum",
    T: proto3.getEnumType(LinearRunOption)
  }, {
    no: 3,
    name: "conditions",
    kind: "scalar",
    T: 9
  }]),
  LinearTeamSettings = proto3.makeMessageType("aiserver.v1.LinearTeamSettings", () => [{
    no: 1,
    name: "linear_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "default_run_option",
    kind: "enum",
    T: proto3.getEnumType(LinearRunOption)
  }, {
    no: 3,
    name: "project_settings",
    kind: "message",
    T: LinearProjectSettings,
    repeated: !0
  }, {
    no: 4,
    name: "default_conditions",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "label_filter_mode",
    kind: "enum",
    T: proto3.getEnumType(LabelFilterMode)
  }, {
    no: 6,
    name: "required_label_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "autorun_as_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetLinearSettingsRequest = proto3.makeMessageType("aiserver.v1.GetLinearSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetLinearSettingsResponse = proto3.makeMessageType("aiserver.v1.GetLinearSettingsResponse", () => [{
    no: 1,
    name: "team_settings",
    kind: "message",
    T: LinearTeamSettings,
    repeated: !0
  }, {
    no: 2,
    name: "is_team_settings",
    kind: "scalar",
    T: 8
  }]),
  UpdateLinearTeamSettingRequest = proto3.makeMessageType("aiserver.v1.UpdateLinearTeamSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "linear_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_run_option",
    kind: "enum",
    T: proto3.getEnumType(LinearRunOption)
  }, {
    no: 4,
    name: "default_conditions",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "label_filter_mode",
    kind: "enum",
    T: proto3.getEnumType(LabelFilterMode)
  }, {
    no: 6,
    name: "required_label_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "autorun_as_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateLinearTeamSettingResponse = proto3.makeMessageType("aiserver.v1.UpdateLinearTeamSettingResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  UpdateLinearProjectSettingRequest = proto3.makeMessageType("aiserver.v1.UpdateLinearProjectSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "linear_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "run_option",
    kind: "enum",
    T: proto3.getEnumType(LinearRunOption)
  }, {
    no: 5,
    name: "conditions",
    kind: "scalar",
    T: 9
  }]),
  UpdateLinearProjectSettingResponse = proto3.makeMessageType("aiserver.v1.UpdateLinearProjectSettingResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  LinearLabel = proto3.makeMessageType("aiserver.v1.LinearLabel", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "color",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetLinearLabelsRequest = proto3.makeMessageType("aiserver.v1.GetLinearLabelsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetLinearLabelsResponse = proto3.makeMessageType("aiserver.v1.GetLinearLabelsResponse", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: LinearLabel,
    repeated: !0
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetLinearIssuesRequest = proto3.makeMessageType("aiserver.v1.GetLinearIssuesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "linear_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "search_query",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "include_completed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "include_archived",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "first",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "after",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "order_by",
    kind: "enum",
    T: proto3.getEnumType(LinearIssuesOrderBy)
  }, {
    no: 9,
    name: "assigned_to_me_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetLinearIssuesResponse = proto3.makeMessageType("aiserver.v1.GetLinearIssuesResponse", () => [{
    no: 1,
    name: "issues",
    kind: "message",
    T: LinearIssue,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LinearIssue = proto3.makeMessageType("aiserver.v1.LinearIssue", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "state_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "state_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "state_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "project_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "project_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "assignee_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "assignee_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "label_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 14,
    name: "priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "archived",
    kind: "scalar",
    T: 8
  }, {
    no: 16,
    name: "created_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 17,
    name: "updated_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 18,
    name: "url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "due_date",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BatchGetLinearIssueSummariesRequest = proto3.makeMessageType("aiserver.v1.BatchGetLinearIssueSummariesRequest", () => [{
    no: 1,
    name: "workspace_url_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  LinearIssueSummary = proto3.makeMessageType("aiserver.v1.LinearIssueSummary", () => [{
    no: 1,
    name: "identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "state_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "state_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "state_color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "assignee_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "assignee_avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "project_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "team_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "priority_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "updated_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  BatchGetLinearIssueSummariesResponse = proto3.makeMessageType("aiserver.v1.BatchGetLinearIssueSummariesResponse", () => [{
    no: 1,
    name: "issues",
    kind: "message",
    T: LinearIssueSummary,
    repeated: !0
  }, {
    no: 2,
    name: "missing_identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "unavailable_reason",
    kind: "enum",
    T: proto3.getEnumType(LinearIssueSummariesUnavailableReason),
    opt: !0
  }, {
    no: 4,
    name: "retry_after_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  GetPagerDutyAuthUrlRequest = proto3.makeMessageType("aiserver.v1.GetPagerDutyAuthUrlRequest", []),
  GetPagerDutyAuthUrlResponse = proto3.makeMessageType("aiserver.v1.GetPagerDutyAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "csrf_token",
    kind: "scalar",
    T: 9
  }]),
  ConnectPagerDutyCallbackRequest = proto3.makeMessageType("aiserver.v1.ConnectPagerDutyCallbackRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  ConnectPagerDutyCallbackResponse = proto3.makeMessageType("aiserver.v1.ConnectPagerDutyCallbackResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetPagerDutyStatusRequest = proto3.makeMessageType("aiserver.v1.GetPagerDutyStatusRequest", [])