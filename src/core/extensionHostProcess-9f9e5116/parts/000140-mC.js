mC = t.makeMessageType("aiserver.v1.BugbotManualRepositoryRule", () => [{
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
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  zna = t.makeMessageType("aiserver.v1.CreateBugbotManualRepositoryRuleRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Yna = t.makeMessageType("aiserver.v1.CreateBugbotManualRepositoryRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: mC
  }]),
  jna = t.makeMessageType("aiserver.v1.GetBugbotManualRepositoryRulesRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Xna = t.makeMessageType("aiserver.v1.GetBugbotManualRepositoryRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: mC,
    repeated: !0
  }]),
  Jna = t.makeMessageType("aiserver.v1.UpdateBugbotManualRepositoryRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Qna = t.makeMessageType("aiserver.v1.UpdateBugbotManualRepositoryRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: mC
  }]),
  Zna = t.makeMessageType("aiserver.v1.DeleteBugbotManualRepositoryRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  eaa = t.makeMessageType("aiserver.v1.DeleteBugbotManualRepositoryRuleResponse", []),
  naa = t.makeMessageType("aiserver.v1.RunDiamondToBugbotMigrationRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "graphite_workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(aUn)
  }, {
    no: 6,
    name: "approved_preview_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "extracted_settings",
    kind: "message",
    T: ge
  }]),
  aaa = t.makeMessageType("aiserver.v1.RunDiamondToBugbotMigrationResponse", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "preview_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "preview_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repository_rules_json",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "apply_plan_json",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "audit_json",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "warnings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "blockers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "applied_operation_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "skipped_operation_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 11,
    name: "resolved_team_id",
    kind: "scalar",
    T: 5
  }]),
  taa = t.makeMessageType("aiserver.v1.GetBugbotRuleAnalyticsRequest", () => [{
    no: 1,
    name: "date_range_start",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "date_range_end",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  raa = t.makeMessageType("aiserver.v1.GetBugbotRuleAnalyticsResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: mte,
    repeated: !0
  }]),
  mte = t.makeMessageType("aiserver.v1.BugbotRuleAnalytics", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repositories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "issues_found",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "prs_reviewed",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "accepted_issues",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "acceptance_rate",
    kind: "scalar",
    T: 1
  }, {
    no: 10,
    name: "upvote_rate",
    kind: "scalar",
    T: 1
  }, {
    no: 11,
    name: "downvote_rate",
    kind: "scalar",
    T: 1
  }, {
    no: 12,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  saa = t.makeMessageType("aiserver.v1.GetBugbotRuleByIdRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  oaa = t.makeMessageType("aiserver.v1.GetBugbotRuleByIdResponse", () => [{
    no: 1,
    name: "team_rule",
    kind: "message",
    T: lC,
    opt: !0
  }, {
    no: 2,
    name: "learned_rule",
    kind: "message",
    T: cL,
    opt: !0
  }, {
    no: 3,
    name: "analytics",
    kind: "message",
    T: mte
  }, {
    no: 4,
    name: "manual_rule",
    kind: "message",
    T: mC,
    opt: !0
  }]),
  iaa = t.makeMessageType("aiserver.v1.SharedConversationCreator", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dL = t.makeMessageType("aiserver.v1.SharedConversationMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Iu)
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "creator",
    kind: "message",
    T: iaa
  }, {
    no: 6,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uL = t.makeMessageType("aiserver.v1.SharedConversationLatestPlan", () => [{
    no: 1,
    name: "plan_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  laa = t.makeMessageType("aiserver.v1.SharedCanvasCreator", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cte = t.makeMessageType("aiserver.v1.SharedCanvasMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Fw)
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "creator",
    kind: "message",
    T: laa
  }, {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }]),
  maa = t.makeMessageType("aiserver.v1.ShareCanvasRequest", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Fw)
  }, {
    no: 3,
    name: "app_js",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "data_json",
    kind: "scalar",
    T: 12
  }, {
    no: 6,
    name: "canvas_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  caa = t.makeMessageType("aiserver.v1.ShareCanvasResponse", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "share_url",
    kind: "scalar",
    T: 9
  }]),
  daa = t.makeMessageType("aiserver.v1.GetSharedCanvasRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata_only",
    kind: "scalar",
    T: 8
  }]),
  uaa = t.makeMessageType("aiserver.v1.GetSharedCanvasResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: cte
  }, {
    no: 2,
    name: "app_js",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "data_json",
    kind: "scalar",
    T: 12
  }]),
  paa = t.makeMessageType("aiserver.v1.GetPublicSharedCanvasRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  _aa = t.makeMessageType("aiserver.v1.PublicSharedCanvasPreview", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  Taa = t.makeMessageType("aiserver.v1.GetPublicSharedCanvasResponse", () => [{
    no: 1,
    name: "preview",
    kind: "message",
    T: _aa
  }]),
  gaa = t.makeMessageType("aiserver.v1.ListSharedCanvasesRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 2,
    name: "created_before",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "creator_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  kaa = t.makeMessageType("aiserver.v1.ListSharedCanvasesResponse", () => [{
    no: 1,
    name: "canvases",
    kind: "message",
    T: cte,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  vaa = t.makeMessageType("aiserver.v1.DeleteSharedCanvasRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  haa = t.makeMessageType("aiserver.v1.DeleteSharedCanvasResponse", []),
  faa = t.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyRequest", () => [{
    no: 1,
    name: "canvas_key",
    kind: "scalar",
    T: 9
  }]),
  Eaa = t.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyResponse", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Fw),
    opt: !0
  }, {
    no: 3,
    name: "share_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "updated_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  pL = t.makeMessageType("aiserver.v1.CloudCanvasMetadata", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(qw),
    opt: !0
  }, {
    no: 7,
    name: "can_share_to_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "page_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "page_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "can_share_public",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "brand",
    kind: "enum",
    T: t.getEnumType(tUn),
    opt: !0
  }]),
  Raa = t.makeMessageType("aiserver.v1.ListUserCanvasesRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "shared_only",
    kind: "scalar",
    T: 8
  }]),
  Saa = t.makeMessageType("aiserver.v1.ListUserCanvasesResponse", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "canvases",
    kind: "message",
    T: pL,
    repeated: !0
  }, {
    no: 3,
    name: "next_page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yaa = t.makeMessageType("aiserver.v1.GetCanvasMetadataRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }]),
  Caa = t.makeMessageType("aiserver.v1.GetCanvasMetadataResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: pL
  }]),
  Iaa = t.makeMessageType("aiserver.v1.GetCanvasPayloadRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }]),
  Aaa = t.makeMessageType("aiserver.v1.GetCanvasPayloadResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: pL
  }, {
    no: 2,
    name: "render_bundle_gzip",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "data_json",
    kind: "scalar",
    T: 12,
    opt: !0
  }]),
  Naa = t.makeMessageType("aiserver.v1.GetDocumentPayloadRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "document_id",
    kind: "scalar",
    T: 9
  }]),
  Maa = t.makeMessageType("aiserver.v1.DocumentPayloadAssetUrl", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  Oaa = t.makeMessageType("aiserver.v1.GetDocumentPayloadResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "assets",
    kind: "message",
    T: Maa,
    repeated: !0
  }]),
  Paa = t.makeMessageType("aiserver.v1.SetCanvasVisibilityRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(qw)
  }]),
  baa = t.makeMessageType("aiserver.v1.SetCanvasVisibilityResponse", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(qw)
  }, {
    no: 2,
    name: "page_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "page_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dte = t.makeMessageType("aiserver.v1.CanvasAccessPrincipal", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5,
    oneof: "principal"
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3,
    oneof: "principal"
  }]),
  ute = t.makeMessageType("aiserver.v1.CanvasShareAccessState", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: dte,
    repeated: !0
  }, {
    no: 2,
    name: "open_to_team",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "expected_state_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "owning_team_id",
    kind: "scalar",
    T: 5
  }]),
  Daa = t.makeMessageType("aiserver.v1.GetCanvasShareAccessRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }]),
  Uaa = t.makeMessageType("aiserver.v1.GetCanvasShareAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: ute
  }]),
  waa = t.makeMessageType("aiserver.v1.UpdateCanvasShareAccessRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "principals",
    kind: "message",
    T: dte,
    repeated: !0
  }, {
    no: 4,
    name: "expected_state_token",
    kind: "scalar",
    T: 9
  }]),
  Laa = t.makeMessageType("aiserver.v1.UpdateCanvasShareAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: ute
  }]),
  Gaa = t.makeMessageType("aiserver.v1.DeleteCanvasRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }]),
  xaa = t.makeMessageType("aiserver.v1.DeleteCanvasResponse", []),
  Baa = t.makeMessageType("aiserver.v1.RenameCanvasRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  Faa = t.makeMessageType("aiserver.v1.RenameCanvasResponse", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  qaa = t.makeMessageType("aiserver.v1.ShareConversationRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Iu)
  }, {
    no: 4,
    name: "messages",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 5,
    name: "latest_plan",
    kind: "message",
    T: uL,
    opt: !0
  }]),
  Haa = t.makeMessageType("aiserver.v1.ShareConversationResponse", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "share_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "redactions",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Vaa = t.makeMessageType("aiserver.v1.GetSharedConversationRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Waa = t.makeMessageType("aiserver.v1.GetSharedConversationResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: dL
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "latest_plan",
    kind: "message",
    T: uL,
    opt: !0
  }]),
  Kaa = t.makeMessageType("aiserver.v1.ListSharedConversationsRequest", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Iu),
    opt: !0
  }, {
    no: 2,
    name: "creator_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "created_before",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "visibilities",
    kind: "enum",
    T: t.getEnumType(Iu),
    repeated: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $aa = t.makeMessageType("aiserver.v1.ListSharedConversationsResponse", () => [{
    no: 1,
    name: "shares",
    kind: "message",
    T: dL,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  zaa = t.makeMessageType("aiserver.v1.DeleteSharedConversationRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Yaa = t.makeMessageType("aiserver.v1.DeleteSharedConversationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  jaa = t.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Iu)
  }]),
  Xaa = t.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Jaa = t.makeMessageType("aiserver.v1.GetPublicSharedConversationRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Qaa = t.makeMessageType("aiserver.v1.GetPublicSharedConversationResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: dL
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "allow_indexing",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "latest_plan",
    kind: "message",
    T: uL,
    opt: !0
  }]),
  Zaa = t.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  eta = t.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: $y
  }]),
  nta = t.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: $y
  }]),
  ata = t.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsResponse", []),
  zo = t.makeMessageType("aiserver.v1.SmartAutoSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "optimize_for",
    kind: "message",
    T: sta,
    opt: !0
  }, {
    no: 3,
    name: "show_routed_model",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "router_model_grants",
    kind: "message",
    T: tta,
    opt: !0
  }, {
    no: 5,
    name: "router_model_pool",
    kind: "message",
    T: rta,
    opt: !0
  }]),
  tta = t.makeMessageType("aiserver.v1.RouterModelGrants", () => [{
    no: 1,
    name: "mcids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  rta = t.makeMessageType("aiserver.v1.RouterModelPool", () => [{
    no: 1,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "list",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  sta = t.makeMessageType("aiserver.v1.SmartAutoOptimizeForSettings", () => [{
    no: 1,
    name: "allowed_values",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  pte = t.makeMessageType("aiserver.v1.ImposedModelPolicy", () => [{
    no: 1,
    name: "model",
    kind: "enum",
    T: t.getEnumType(rUn)
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(sUn)
  }]),
  _te = t.makeMessageType("aiserver.v1.SmartAutoRequiredModel", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "severity",
    kind: "enum",
    T: t.getEnumType(oUn)
  }, {
    no: 4,
    name: "blocked",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "mcid",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "router_granted",
    kind: "scalar",
    T: 8
  }]),
  ota = t.makeMessageType("aiserver.v1.SmartAutoMemberTeamConflict", () => [{
    no: 1,
    name: "model",
    kind: "message",
    T: _te
  }, {
    no: 2,
    name: "team_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ita = t.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  lta = t.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zo
  }, {
    no: 2,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "required_models",
    kind: "message",
    T: _te,
    repeated: !0
  }, {
    no: 4,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "imposed_model_policy",
    kind: "message",
    T: pte
  }]),
  mta = t.makeMessageType("aiserver.v1.UpdateTeamSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: zo
  }, {
    no: 3,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "imposed_model_policy",
    kind: "message",
    T: pte
  }]),
  cta = t.makeMessageType("aiserver.v1.UpdateTeamSmartAutoSettingsResponse", []),
  dta = t.makeMessageType("aiserver.v1.GetTeamPromptCachingSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  uta = t.makeMessageType("aiserver.v1.GetTeamPromptCachingSettingsResponse", () => [{
    no: 1,
    name: "claude_cache_ttl",
    kind: "enum",
    T: t.getEnumType(nne)
  }, {
    no: 2,
    name: "can_configure",
    kind: "scalar",
    T: 8
  }]),
  pta = t.makeMessageType("aiserver.v1.UpdateTeamPromptCachingSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "claude_cache_ttl",
    kind: "enum",
    T: t.getEnumType(nne)
  }]),
  _ta = t.makeMessageType("aiserver.v1.UpdateTeamPromptCachingSettingsResponse", []),
  Tta = t.makeMessageType("aiserver.v1.ResetTeamAgentRunModeToAutoReviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  gta = t.makeMessageType("aiserver.v1.ResetTeamAgentRunModeToAutoReviewResponse", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  kta = t.makeMessageType("aiserver.v1.GetUserSmartAutoSettingsRequest", []),
  vta = t.makeMessageType("aiserver.v1.GetUserSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zo
  }, {
    no: 2,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }]),
  hta = t.makeMessageType("aiserver.v1.UpdateUserSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zo
  }]),
  fta = t.makeMessageType("aiserver.v1.UpdateUserSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zo
  }]),
  Eta = t.makeMessageType("aiserver.v1.GetTeamSharedCanvasSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Rta = t.makeMessageType("aiserver.v1.GetTeamSharedCanvasSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zy
  }]),
  Sta = t.makeMessageType("aiserver.v1.UpdateTeamSharedCanvasSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: zy
  }]),
  yta = t.makeMessageType("aiserver.v1.UpdateTeamSharedCanvasSettingsResponse", []),
  Cta = t.makeMessageType("aiserver.v1.GetTeamProjectsSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Ita = t.makeMessageType("aiserver.v1.GetTeamProjectsSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: jy
  }]),
  Ata = t.makeMessageType("aiserver.v1.UpdateTeamProjectsSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: jy
  }]),
  Nta = t.makeMessageType("aiserver.v1.UpdateTeamProjectsSettingsResponse", []),
  Mta = t.makeMessageType("aiserver.v1.GetTeamPublicProfileSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Ota = t.makeMessageType("aiserver.v1.GetTeamPublicProfileSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Yy
  }]),
  Pta = t.makeMessageType("aiserver.v1.UpdateTeamPublicProfileSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: Yy
  }]),
  bta = t.makeMessageType("aiserver.v1.UpdateTeamPublicProfileSettingsResponse", []),
  Dta = t.makeMessageType("aiserver.v1.GetTeamBackgroundAgentSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Uta = t.makeMessageType("aiserver.v1.GetTeamBackgroundAgentSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Ky
  }]),
  wta = t.makeMessageType("aiserver.v1.UpdateTeamBackgroundAgentSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: Ky
  }]),
  Lta = t.makeMessageType("aiserver.v1.UpdateTeamBackgroundAgentSettingsResponse", []),
  Tte = t.makeMessageType("aiserver.v1.UsageAlert", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "target_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target_scope",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "threshold_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "notification_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "notify_all_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "notify_admin_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 11,
    name: "notify_member",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "group_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "threshold_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "threshold_bps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "resource_threshold_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "resource_threshold_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 18,
    name: "resource_threshold_level",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "notification_channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 20,
    name: "spend_bucket",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Gta = t.makeMessageType("aiserver.v1.ListUsageAlertsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  xta = t.makeMessageType("aiserver.v1.ListUsageAlertsResponse", () => [{
    no: 1,
    name: "alerts",
    kind: "message",
    T: Tte,
    repeated: !0
  }]),
  Bta = t.makeMessageType("aiserver.v1.CreateUsageAlertsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "target_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "threshold_cents",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 5,
    name: "notification_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "notify_all_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "notify_admin_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 8,
    name: "notify_member",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "threshold_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "threshold_bps",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 12,
    name: "resource_threshold_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "resource_threshold_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "resource_threshold_level",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "notification_channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 16,
    name: "spend_bucket",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Fta = t.makeMessageType("aiserver.v1.CreateUsageAlertsResponse", () => [{
    no: 1,
    name: "created_alerts",
    kind: "message",
    T: Tte,
    repeated: !0
  }]),
  qta = t.makeMessageType("aiserver.v1.DeleteUsageAlertsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "alert_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Hta = t.makeMessageType("aiserver.v1.DeleteUsageAlertsResponse", () => [{
    no: 1,
    name: "deleted_count",
    kind: "scalar",
    T: 5
  }]),
  Vta = t.makeMessageType("aiserver.v1.UpdateUsageAlertsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "alert_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "notification_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "notify_all_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "notify_admin_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 6,
    name: "notify_member",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "notification_channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Wta = t.makeMessageType("aiserver.v1.UpdateUsageAlertsResponse", () => [{
    no: 1,
    name: "updated_count",
    kind: "scalar",
    T: 5
  }]),
  Kta = t.makeMessageType("aiserver.v1.RequestIndividualLimitsOptOutRequest", []),
  $ta = t.makeMessageType("aiserver.v1.RequestIndividualLimitsOptOutResponse", () => [{
    no: 1,
    name: "team_results",
    kind: "message",
    T: zta,
    repeated: !0
  }]),
  zta = t.makeMessageType("aiserver.v1.IndividualLimitsOptOutTeamResult", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(iUn)
  }]),
  Yta = t.makeMessageType("aiserver.v1.ListSlackConversationsRequest", () => [{
    no: 1,
    name: "search",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "include_private",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "skip_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "allow_partial",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  jta = t.makeMessageType("aiserver.v1.ListSlackConversationsResponse", () => [{
    no: 1,
    name: "conversations",
    kind: "message",
    T: gte,
    repeated: !0
  }, {
    no: 2,
    name: "has_slack_auth",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_partial",
    kind: "scalar",
    T: 8
  }]),
  Xta = t.makeMessageType("aiserver.v1.ListMicrosoftTeamsChannelsRequest", () => [{
    no: 1,
    name: "search",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Jta = t.makeMessageType("aiserver.v1.ListMicrosoftTeamsChannelsResponse", () => [{
    no: 1,
    name: "channels",
    kind: "message",
    T: Qta,
    repeated: !0
  }, {
    no: 2,
    name: "has_microsoft_teams_auth",
    kind: "scalar",
    T: 8
  }])