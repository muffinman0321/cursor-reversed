jae = t.makeMessageType("aiserver.v1.XaiCursorTeamCheckoutCartLine", () => [{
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
  NXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewRequest", () => [{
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
  Xae = t.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewCursorMember", () => [{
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
    T: t.getEnumType(yu)
  }, {
    no: 6,
    name: "intended_role",
    kind: "enum",
    T: t.getEnumType(yu)
  }, {
    no: 7,
    name: "cursor_team_role",
    kind: "enum",
    T: t.getEnumType(ot)
  }, {
    no: 8,
    name: "cursor_billing_tier",
    kind: "enum",
    T: t.getEnumType(Dr)
  }, {
    no: 9,
    name: "effective_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Jae = t.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewGrokMember", () => [{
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
    T: t.getEnumType(yu)
  }, {
    no: 8,
    name: "intended_role",
    kind: "enum",
    T: t.getEnumType(yu)
  }, {
    no: 9,
    name: "effective_sku_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  MXn = t.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewMatch", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor_member",
    kind: "message",
    T: Xae
  }, {
    no: 3,
    name: "grok_member",
    kind: "message",
    T: Jae
  }]),
  OXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewResponse", () => [{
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
    T: MXn,
    repeated: !0
  }, {
    no: 4,
    name: "cursor_only",
    kind: "message",
    T: Xae,
    repeated: !0
  }, {
    no: 5,
    name: "grok_only",
    kind: "message",
    T: Jae,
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
    T: PXn,
    repeated: !0
  }, {
    no: 12,
    name: "monthly_total_micros",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  PXn = t.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewSkuCount", () => [{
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
  bXn = t.makeMessageType("aiserver.v1.XaiCursorTeamMemberRoleSelection", () => [{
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
    T: t.getEnumType(yu)
  }]),
  DXn = t.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "role_selections",
    kind: "message",
    T: bXn,
    repeated: !0
  }]),
  UXn = t.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesResponse", []),
  wXn = t.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeRequest", () => [{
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
  LXn = t.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeResponse", () => [{
    no: 1,
    name: "connect_url",
    kind: "scalar",
    T: 9
  }]),
  GXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Qae = t.makeMessageType("aiserver.v1.XaiCursorTeamMergeGrokTeam", () => [{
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
  xXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(W9n)
  }, {
    no: 2,
    name: "signed_in_email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "eligible_teams",
    kind: "message",
    T: Qae,
    repeated: !0
  }]),
  BXn = t.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamRequest", () => [{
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
  FXn = t.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "selected_team",
    kind: "message",
    T: Qae
  }, {
    no: 3,
    name: "intent_public_id",
    kind: "scalar",
    T: 9
  }]),
  qXn = t.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeRequest", () => [{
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
    T: Zae,
    repeated: !0
  }, {
    no: 4,
    name: "checkout_outcome",
    kind: "message",
    T: Fy,
    opt: !0
  }]),
  Zae = t.makeMessageType("aiserver.v1.XaiCursorTeamMemberSkuSelection", () => [{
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
  HXn = t.makeMessageType("aiserver.v1.XaiCursorTeamMemberRemoval", () => [{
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
  VXn = t.makeMessageType("aiserver.v1.XaiCursorTeamMemberPair", () => [{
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
  WXn = t.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeResponse", () => [{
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
  KXn = t.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutRequest", () => [{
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
    T: Zae,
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
    T: HXn,
    repeated: !0
  }, {
    no: 7,
    name: "pairs",
    kind: "message",
    T: VXn,
    repeated: !0
  }, {
    no: 8,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  $Xn = t.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cart",
    kind: "message",
    T: jae,
    repeated: !0
  }, {
    no: 3,
    name: "checkout_state",
    kind: "enum",
    T: t.getEnumType(Uy)
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  zXn = t.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  YXn = t.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "checkout_state",
    kind: "enum",
    T: t.getEnumType(Uy)
  }]),
  jXn = t.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "checkout_outcome",
    kind: "message",
    T: Fy,
    opt: !0
  }, {
    no: 3,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  XXn = t.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutResponse", () => [{
    no: 1,
    name: "checkout_state",
    kind: "enum",
    T: t.getEnumType(Uy)
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "legacy_billing_settlement",
    kind: "message",
    T: By,
    opt: !0
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  JXn = t.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  QXn = t.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeResponse", () => [{
    no: 3,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(K9n)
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
  ZXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  eJn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewResponse", () => [{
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
    T: ol,
    opt: !0
  }, {
    no: 4,
    name: "grok_monthly_cap_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  nJn = t.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  aJn = t.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalResponse", []),
  tJn = t.makeMessageType("aiserver.v1.TransferXaiCreditsRequest", () => [{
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
  ete = t.makeMessageType("aiserver.v1.TransferXaiCreditsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(Hee)
  }, {
    no: 2,
    name: "transfer_id",
    kind: "scalar",
    T: 9
  }]),
  rJn = t.makeMessageType("aiserver.v1.GetXaiCreditTransferStatusRequest", () => [{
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
  sJn = t.makeMessageType("aiserver.v1.ListXaiCreditTransfersRequest", () => [{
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
  oJn = t.makeMessageType("aiserver.v1.XaiCreditTransfer", () => [{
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
    T: t.getEnumType(Hee)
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
  iJn = t.makeMessageType("aiserver.v1.ListXaiCreditTransfersResponse", () => [{
    no: 1,
    name: "transfers",
    kind: "message",
    T: oJn,
    repeated: !0
  }]),
  lJn = t.makeMessageType("aiserver.v1.GetLinearTeamsRequest", []),
  mJn = t.makeMessageType("aiserver.v1.GetLinearTeamsResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: cJn,
    repeated: !0
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cJn = t.makeMessageType("aiserver.v1.LinearTeam", () => [{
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
    T: uJn,
    repeated: !0
  }, {
    no: 7,
    name: "labels",
    kind: "message",
    T: nte,
    repeated: !0
  }, {
    no: 8,
    name: "states",
    kind: "message",
    T: dJn,
    repeated: !0
  }]),
  dJn = t.makeMessageType("aiserver.v1.LinearWorkflowState", () => [{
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
  uJn = t.makeMessageType("aiserver.v1.LinearProject", () => [{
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
  pJn = t.makeMessageType("aiserver.v1.LinearProjectSettings", () => [{
    no: 1,
    name: "project_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "run_option",
    kind: "enum",
    T: t.getEnumType(wy)
  }, {
    no: 3,
    name: "conditions",
    kind: "scalar",
    T: 9
  }]),
  _Jn = t.makeMessageType("aiserver.v1.LinearTeamSettings", () => [{
    no: 1,
    name: "linear_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "default_run_option",
    kind: "enum",
    T: t.getEnumType(wy)
  }, {
    no: 3,
    name: "project_settings",
    kind: "message",
    T: pJn,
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
    T: t.getEnumType(Vee)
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
  TJn = t.makeMessageType("aiserver.v1.GetLinearSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  gJn = t.makeMessageType("aiserver.v1.GetLinearSettingsResponse", () => [{
    no: 1,
    name: "team_settings",
    kind: "message",
    T: _Jn,
    repeated: !0
  }, {
    no: 2,
    name: "is_team_settings",
    kind: "scalar",
    T: 8
  }]),
  kJn = t.makeMessageType("aiserver.v1.UpdateLinearTeamSettingRequest", () => [{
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
    T: t.getEnumType(wy)
  }, {
    no: 4,
    name: "default_conditions",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "label_filter_mode",
    kind: "enum",
    T: t.getEnumType(Vee)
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
  vJn = t.makeMessageType("aiserver.v1.UpdateLinearTeamSettingResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  hJn = t.makeMessageType("aiserver.v1.UpdateLinearProjectSettingRequest", () => [{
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
    T: t.getEnumType(wy)
  }, {
    no: 5,
    name: "conditions",
    kind: "scalar",
    T: 9
  }]),
  fJn = t.makeMessageType("aiserver.v1.UpdateLinearProjectSettingResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  nte = t.makeMessageType("aiserver.v1.LinearLabel", () => [{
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
  EJn = t.makeMessageType("aiserver.v1.GetLinearLabelsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  RJn = t.makeMessageType("aiserver.v1.GetLinearLabelsResponse", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: nte,
    repeated: !0
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SJn = t.makeMessageType("aiserver.v1.GetLinearIssuesRequest", () => [{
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
    T: t.getEnumType($9n)
  }, {
    no: 9,
    name: "assigned_to_me_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  yJn = t.makeMessageType("aiserver.v1.GetLinearIssuesResponse", () => [{
    no: 1,
    name: "issues",
    kind: "message",
    T: CJn,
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
  CJn = t.makeMessageType("aiserver.v1.LinearIssue", () => [{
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
  IJn = t.makeMessageType("aiserver.v1.BatchGetLinearIssueSummariesRequest", () => [{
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
  AJn = t.makeMessageType("aiserver.v1.LinearIssueSummary", () => [{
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
  NJn = t.makeMessageType("aiserver.v1.BatchGetLinearIssueSummariesResponse", () => [{
    no: 1,
    name: "issues",
    kind: "message",
    T: AJn,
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
    T: t.getEnumType(z9n),
    opt: !0
  }, {
    no: 4,
    name: "retry_after_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  MJn = t.makeMessageType("aiserver.v1.GetPagerDutyAuthUrlRequest", []),
  OJn = t.makeMessageType("aiserver.v1.GetPagerDutyAuthUrlResponse", () => [{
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
  PJn = t.makeMessageType("aiserver.v1.ConnectPagerDutyCallbackRequest", () => [{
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
  bJn = t.makeMessageType("aiserver.v1.ConnectPagerDutyCallbackResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  DJn = t.makeMessageType("aiserver.v1.GetPagerDutyStatusRequest", []),
  UJn = t.makeMessageType("aiserver.v1.GetPagerDutyStatusResponse", () => [{
    no: 1,
    name: "is_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "account_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "subdomain",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wJn = t.makeMessageType("aiserver.v1.GetPagerDutyServicesRequest", []),
  LJn = t.makeMessageType("aiserver.v1.GetPagerDutyServicesResponse", () => [{
    no: 1,
    name: "services",
    kind: "message",
    T: GJn,
    repeated: !0
  }]),
  GJn = t.makeMessageType("aiserver.v1.PagerDutyServiceInfo", () => [{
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
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status",
    kind: "scalar",
    T: 9
  }]),
  xJn = t.makeMessageType("aiserver.v1.DisconnectPagerDutyRequest", []),
  BJn = t.makeMessageType("aiserver.v1.DisconnectPagerDutyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  FJn = t.makeMessageType("aiserver.v1.GetSlackUserSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  qJn = t.makeMessageType("aiserver.v1.GetSlackUserSettingsResponse", () => [{
    no: 1,
    name: "has_slack_auth",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "default_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "can_show",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "open_pr_by_default",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "use_github_app_for_auto_draft_prs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "branch_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "default_model_selection",
    kind: "message",
    T: jd,
    opt: !0
  }, {
    no: 11,
    name: "slack_cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "slack_effective_cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "slack_cursor_team_locked",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  HJn = t.makeMessageType("aiserver.v1.UnlinkSlackAccessRequest", []),
  VJn = t.makeMessageType("aiserver.v1.UnlinkSlackAccessResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  WJn = t.makeMessageType("aiserver.v1.UpdateSlackUserSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "default_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "open_pr_by_default",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "use_github_app_for_auto_draft_prs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "branch_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "default_model_selection",
    kind: "message",
    T: jd,
    opt: !0
  }, {
    no: 10,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  KJn = t.makeMessageType("aiserver.v1.UpdateSlackUserSettingsResponse", []),
  oL = t.makeMessageType("aiserver.v1.SlackRepoRoutingRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "is_team_rule",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "target_type",
    kind: "enum",
    T: t.getEnumType(xw)
  }, {
    no: 6,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $Jn = t.makeMessageType("aiserver.v1.GetSlackRepoRoutingRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  zJn = t.makeMessageType("aiserver.v1.GetSlackRepoRoutingRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: oL,
    repeated: !0
  }]),
  YJn = t.makeMessageType("aiserver.v1.CreateSlackRepoRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target_type",
    kind: "enum",
    T: t.getEnumType(xw)
  }, {
    no: 5,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  jJn = t.makeMessageType("aiserver.v1.CreateSlackRepoRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: oL
  }]),
  XJn = t.makeMessageType("aiserver.v1.DeleteSlackRepoRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }]),
  JJn = t.makeMessageType("aiserver.v1.DeleteSlackRepoRoutingRuleResponse", []),
  QJn = t.makeMessageType("aiserver.v1.UpdateSlackRepoRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "target_type",
    kind: "enum",
    T: t.getEnumType(xw)
  }, {
    no: 6,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ZJn = t.makeMessageType("aiserver.v1.UpdateSlackRepoRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: oL
  }]),
  ate = t.makeMessageType("aiserver.v1.SlackDefaultWorkerRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "worker_name",
    kind: "scalar",
    T: 9
  }]),
  eQn = t.makeMessageType("aiserver.v1.GetSlackDefaultWorkerRulesRequest", []),
  nQn = t.makeMessageType("aiserver.v1.GetSlackDefaultWorkerRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: ate,
    repeated: !0
  }]),
  aQn = t.makeMessageType("aiserver.v1.SetSlackDefaultWorkerRuleRequest", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "worker_name",
    kind: "scalar",
    T: 9
  }]),
  tQn = t.makeMessageType("aiserver.v1.SetSlackDefaultWorkerRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: ate
  }]),
  rQn = t.makeMessageType("aiserver.v1.DeleteSlackDefaultWorkerRuleRequest", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  sQn = t.makeMessageType("aiserver.v1.DeleteSlackDefaultWorkerRuleResponse", []),
  oQn = t.makeMessageType("aiserver.v1.IsOnNewPricingRequest", []),
  iQn = t.makeMessageType("aiserver.v1.IsOnNewPricingResponse", () => [{
    no: 1,
    name: "is_on_new_pricing",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "is_opted_out",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "has_auto_spillover",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "dashboard_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "has_tiered_self_serve_team_spillover",
    kind: "scalar",
    T: 8
  }]),
  lQn = t.makeMessageType("aiserver.v1.LogSlackbotAuthConversionFunnelRequest", () => [{
    no: 1,
    name: "checkpoints",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 8
    }
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: t.getEnumType(Pr),
    opt: !0
  }, {
    no: 3,
    name: "is_team_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_privacy_mode_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "is_github_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_usage_pricing_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "triggered_by_github_connect",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "scm_provider",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  mQn = t.makeMessageType("aiserver.v1.LogSlackbotAuthConversionFunnelResponse", []),
  cQn = t.makeMessageType("aiserver.v1.LogClickedConnectSlackRequest", () => [{
    no: 1,
    name: "origin",
    kind: "enum",
    T: t.getEnumType(dQn)
  }, {
    no: 2,
    name: "skip_setup_flow",
    kind: "scalar",
    T: 8
  }]),
  dQn = t.makeEnum("aiserver.v1.LogClickedConnectSlackRequest.Origin", [{
    no: 0,
    name: "ORIGIN_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_APP",
    localName: "APP"
  }, {
    no: 2,
    name: "ORIGIN_WEBSITE",
    localName: "WEBSITE"
  }, {
    no: 3,
    name: "ORIGIN_SLACK",
    localName: "SLACK"
  }, {
    no: 4,
    name: "ORIGIN_PUBLIC_URL",
    localName: "PUBLIC_URL"
  }]),
  uQn = t.makeMessageType("aiserver.v1.LogClickedConnectSlackResponse", []),
  pQn = t.makeMessageType("aiserver.v1.CheckUserApiKeyAccessRequest", []),
  _Qn = t.makeMessageType("aiserver.v1.CheckUserApiKeyAccessResponse", () => [{
    no: 1,
    name: "has_access",
    kind: "scalar",
    T: 8
  }]),
  TQn = t.makeMessageType("aiserver.v1.IsAllowedFreeTrialUsageRequest", []),
  gQn = t.makeMessageType("aiserver.v1.IsAllowedFreeTrialUsageResponse", () => [{
    no: 1,
    name: "is_allowed",
    kind: "scalar",
    T: 8
  }]),
  kQn = t.makeMessageType("aiserver.v1.IsNextSetupRunFreeRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vQn = t.makeMessageType("aiserver.v1.IsNextSetupRunFreeResponse", () => [{
    no: 1,
    name: "is_free",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "remaining_runs",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "is_promotion_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "are_followups_free",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "remaining_followups",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "is_current_run_free",
    kind: "scalar",
    T: 8
  }]),
  hQn = t.makeMessageType("aiserver.v1.DirectoryGroup", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "hard_limit_per_user_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "auto_run_controls",
    kind: "message",
    T: il
  }, {
    no: 6,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: ll
  }, {
    no: 9,
    name: "canonical_group_public_id",
    kind: "scalar",
    T: 9
  }]),
  fQn = t.makeMessageType("aiserver.v1.GetDirectoryGroupsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "unmigrated_only",
    kind: "scalar",
    T: 8
  }]),
  EQn = t.makeMessageType("aiserver.v1.GetDirectoryGroupsResponse", () => [{
    no: 1,
    name: "directory_groups",
    kind: "message",
    T: hQn,
    repeated: !0
  }]),
  RQn = t.makeMessageType("aiserver.v1.UpdateDirectoryGroupSettingsRequest", () => [{
    no: 1,
    name: "directory_group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "hard_limit_per_user_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "auto_run_controls",
    kind: "message",
    T: il
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: ll,
    opt: !0
  }]),
  SQn = t.makeMessageType("aiserver.v1.UpdateDirectoryGroupSettingsResponse", []),
  iL = t.makeMessageType("aiserver.v1.DailySpendPoint", () => [{
    no: 1,
    name: "day",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "spend_cents",
    kind: "scalar",
    T: 5
  }])