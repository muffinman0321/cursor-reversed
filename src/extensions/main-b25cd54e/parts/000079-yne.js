yne = $e.makeMessageType("aiserver.v1.GetBugbotRuleAnalyticsRequest", () => [{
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
    Sne = $e.makeMessageType("aiserver.v1.GetBugbotRuleAnalyticsResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: Rne,
      repeated: !0
    }]),
    Rne = $e.makeMessageType("aiserver.v1.BugbotRuleAnalytics", () => [{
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
    Ine = $e.makeMessageType("aiserver.v1.GetBugbotRuleByIdRequest", () => [{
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
    Nne = $e.makeMessageType("aiserver.v1.GetBugbotRuleByIdResponse", () => [{
      no: 1,
      name: "team_rule",
      kind: "message",
      T: Hae,
      opt: !0
    }, {
      no: 2,
      name: "learned_rule",
      kind: "message",
      T: one,
      opt: !0
    }, {
      no: 3,
      name: "analytics",
      kind: "message",
      T: Rne
    }, {
      no: 4,
      name: "manual_rule",
      kind: "message",
      T: lne,
      opt: !0
    }]),
    fne = $e.makeMessageType("aiserver.v1.SharedConversationCreator", () => [{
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
    One = $e.makeMessageType("aiserver.v1.SharedConversationMetadata", () => [{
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
      T: $e.getEnumType(zU)
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "creator",
      kind: "message",
      T: fne
    }, {
      no: 6,
      name: "conversation_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    hne = $e.makeMessageType("aiserver.v1.SharedConversationLatestPlan", () => [{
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
    Ane = $e.makeMessageType("aiserver.v1.SharedCanvasCreator", () => [{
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
    Mne = $e.makeMessageType("aiserver.v1.SharedCanvasMetadata", () => [{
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
      T: $e.getEnumType(XU)
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "creator",
      kind: "message",
      T: Ane
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 9
    }]),
    Cne = $e.makeMessageType("aiserver.v1.ShareCanvasRequest", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(XU)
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
    bne = $e.makeMessageType("aiserver.v1.ShareCanvasResponse", () => [{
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
    Une = $e.makeMessageType("aiserver.v1.GetSharedCanvasRequest", () => [{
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
    Pne = $e.makeMessageType("aiserver.v1.GetSharedCanvasResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: Mne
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
    Dne = $e.makeMessageType("aiserver.v1.GetPublicSharedCanvasRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }]),
    Lne = $e.makeMessageType("aiserver.v1.PublicSharedCanvasPreview", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }]),
    Gne = $e.makeMessageType("aiserver.v1.GetPublicSharedCanvasResponse", () => [{
      no: 1,
      name: "preview",
      kind: "message",
      T: Lne
    }]),
    wne = $e.makeMessageType("aiserver.v1.ListSharedCanvasesRequest", () => [{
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
    Fne = $e.makeMessageType("aiserver.v1.ListSharedCanvasesResponse", () => [{
      no: 1,
      name: "canvases",
      kind: "message",
      T: Mne,
      repeated: !0
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8
    }]),
    Bne = $e.makeMessageType("aiserver.v1.DeleteSharedCanvasRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }]),
    qne = $e.makeMessageType("aiserver.v1.DeleteSharedCanvasResponse", []),
    xne = $e.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyRequest", () => [{
      no: 1,
      name: "canvas_key",
      kind: "scalar",
      T: 9
    }]),
    Vne = $e.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyResponse", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(XU),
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
    Kne = $e.makeMessageType("aiserver.v1.CloudCanvasMetadata", () => [{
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
      T: $e.getEnumType(QU),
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
      T: $e.getEnumType($U),
      opt: !0
    }]),
    Yne = $e.makeMessageType("aiserver.v1.ListUserCanvasesRequest", () => [{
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
    jne = $e.makeMessageType("aiserver.v1.ListUserCanvasesResponse", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "canvases",
      kind: "message",
      T: Kne,
      repeated: !0
    }, {
      no: 3,
      name: "next_page_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Wne = $e.makeMessageType("aiserver.v1.GetCanvasMetadataRequest", () => [{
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
    Hne = $e.makeMessageType("aiserver.v1.GetCanvasMetadataResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: Kne
    }]),
    Jne = $e.makeMessageType("aiserver.v1.GetCanvasPayloadRequest", () => [{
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
    zne = $e.makeMessageType("aiserver.v1.GetCanvasPayloadResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: Kne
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
    Xne = $e.makeMessageType("aiserver.v1.GetDocumentPayloadRequest", () => [{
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
    $ne = $e.makeMessageType("aiserver.v1.DocumentPayloadAssetUrl", () => [{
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
    Qne = $e.makeMessageType("aiserver.v1.GetDocumentPayloadResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "assets",
      kind: "message",
      T: $ne,
      repeated: !0
    }]),
    Zne = $e.makeMessageType("aiserver.v1.SetCanvasVisibilityRequest", () => [{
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
      T: $e.getEnumType(QU)
    }]),
    ese = $e.makeMessageType("aiserver.v1.SetCanvasVisibilityResponse", () => [{
      no: 1,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(QU)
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
    ase = $e.makeMessageType("aiserver.v1.CanvasAccessPrincipal", () => [{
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
    nse = $e.makeMessageType("aiserver.v1.CanvasShareAccessState", () => [{
      no: 1,
      name: "principals",
      kind: "message",
      T: ase,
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
    sse = $e.makeMessageType("aiserver.v1.GetCanvasShareAccessRequest", () => [{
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
    ose = $e.makeMessageType("aiserver.v1.GetCanvasShareAccessResponse", () => [{
      no: 1,
      name: "state",
      kind: "message",
      T: nse
    }]),
    rse = $e.makeMessageType("aiserver.v1.UpdateCanvasShareAccessRequest", () => [{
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
      T: ase,
      repeated: !0
    }, {
      no: 4,
      name: "expected_state_token",
      kind: "scalar",
      T: 9
    }]),
    tse = $e.makeMessageType("aiserver.v1.UpdateCanvasShareAccessResponse", () => [{
      no: 1,
      name: "state",
      kind: "message",
      T: nse
    }]),
    ise = $e.makeMessageType("aiserver.v1.DeleteCanvasRequest", () => [{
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
    mse = $e.makeMessageType("aiserver.v1.DeleteCanvasResponse", []),
    lse = $e.makeMessageType("aiserver.v1.RenameCanvasRequest", () => [{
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
    dse = $e.makeMessageType("aiserver.v1.RenameCanvasResponse", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }]),
    cse = $e.makeMessageType("aiserver.v1.ShareConversationRequest", () => [{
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
      T: $e.getEnumType(zU)
    }, {
      no: 4,
      name: "messages",
      kind: "message",
      T: iO,
      repeated: !0
    }, {
      no: 5,
      name: "latest_plan",
      kind: "message",
      T: hne,
      opt: !0
    }]),
    Tse = $e.makeMessageType("aiserver.v1.ShareConversationResponse", () => [{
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
    pse = $e.makeMessageType("aiserver.v1.GetSharedConversationRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }]),
    _se = $e.makeMessageType("aiserver.v1.GetSharedConversationResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: One
    }, {
      no: 2,
      name: "messages",
      kind: "message",
      T: iO,
      repeated: !0
    }, {
      no: 3,
      name: "latest_plan",
      kind: "message",
      T: hne,
      opt: !0
    }]),
    kse = $e.makeMessageType("aiserver.v1.ListSharedConversationsRequest", () => [{
      no: 1,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(zU),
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
      T: $e.getEnumType(zU),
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
    use = $e.makeMessageType("aiserver.v1.ListSharedConversationsResponse", () => [{
      no: 1,
      name: "shares",
      kind: "message",
      T: One,
      repeated: !0
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8
    }]),
    gse = $e.makeMessageType("aiserver.v1.DeleteSharedConversationRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }]),
    Ese = $e.makeMessageType("aiserver.v1.DeleteSharedConversationResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    vse = $e.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(zU)
    }]),
    yse = $e.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    Sse = $e.makeMessageType("aiserver.v1.GetPublicSharedConversationRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }]),
    Rse = $e.makeMessageType("aiserver.v1.GetPublicSharedConversationResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: One
    }, {
      no: 2,
      name: "messages",
      kind: "message",
      T: iO,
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
      T: hne,
      opt: !0
    }]),
    Ise = $e.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Nse = $e.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: Uz
    }]),
    fse = $e.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: Uz
    }]),
    Ose = $e.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsResponse", []),
    hse = $e.makeMessageType("aiserver.v1.SmartAutoSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 2,
      name: "optimize_for",
      kind: "message",
      T: Cse,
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
      T: Ase,
      opt: !0
    }, {
      no: 5,
      name: "router_model_pool",
      kind: "message",
      T: Mse,
      opt: !0
    }]),
    Ase = $e.makeMessageType("aiserver.v1.RouterModelGrants", () => [{
      no: 1,
      name: "mcids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Mse = $e.makeMessageType("aiserver.v1.RouterModelPool", () => [{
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
    Cse = $e.makeMessageType("aiserver.v1.SmartAutoOptimizeForSettings", () => [{
      no: 1,
      name: "allowed_values",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    bse = $e.makeMessageType("aiserver.v1.ImposedModelPolicy", () => [{
      no: 1,
      name: "model",
      kind: "enum",
      T: $e.getEnumType(ZU)
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(eP)
    }]),
    Use = $e.makeMessageType("aiserver.v1.SmartAutoRequiredModel", () => [{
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
      T: $e.getEnumType(aP)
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
    Pse = $e.makeMessageType("aiserver.v1.SmartAutoMemberTeamConflict", () => [{
      no: 1,
      name: "model",
      kind: "message",
      T: Use
    }, {
      no: 2,
      name: "team_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Dse = $e.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Lse = $e.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: hse
    }, {
      no: 2,
      name: "can_enable",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "required_models",
      kind: "message",
      T: Use,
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
      T: bse
    }]),
    Gse = $e.makeMessageType("aiserver.v1.UpdateTeamSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: hse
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
      T: bse
    }]),
    wse = $e.makeMessageType("aiserver.v1.UpdateTeamSmartAutoSettingsResponse", []),
    Fse = $e.makeMessageType("aiserver.v1.GetTeamPromptCachingSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Bse = $e.makeMessageType("aiserver.v1.GetTeamPromptCachingSettingsResponse", () => [{
      no: 1,
      name: "claude_cache_ttl",
      kind: "enum",
      T: $e.getEnumType(nP)
    }, {
      no: 2,
      name: "can_configure",
      kind: "scalar",
      T: 8
    }]),
    qse = $e.makeMessageType("aiserver.v1.UpdateTeamPromptCachingSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "claude_cache_ttl",
      kind: "enum",
      T: $e.getEnumType(nP)
    }]),
    xse = $e.makeMessageType("aiserver.v1.UpdateTeamPromptCachingSettingsResponse", []),
    Vse = $e.makeMessageType("aiserver.v1.ResetTeamAgentRunModeToAutoReviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Kse = $e.makeMessageType("aiserver.v1.ResetTeamAgentRunModeToAutoReviewResponse", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3
    }]),
    Yse = $e.makeMessageType("aiserver.v1.GetUserSmartAutoSettingsRequest", []),
    jse = $e.makeMessageType("aiserver.v1.GetUserSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: hse
    }, {
      no: 2,
      name: "can_enable",
      kind: "scalar",
      T: 8
    }]),
    Wse = $e.makeMessageType("aiserver.v1.UpdateUserSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: hse
    }]),
    Hse = $e.makeMessageType("aiserver.v1.UpdateUserSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: hse
    }]),
    Jse = $e.makeMessageType("aiserver.v1.GetTeamSharedCanvasSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    zse = $e.makeMessageType("aiserver.v1.GetTeamSharedCanvasSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: Pz
    }]),
    Xse = $e.makeMessageType("aiserver.v1.UpdateTeamSharedCanvasSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: Pz
    }]),
    $se = $e.makeMessageType("aiserver.v1.UpdateTeamSharedCanvasSettingsResponse", []),
    Qse = $e.makeMessageType("aiserver.v1.GetTeamProjectsSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Zse = $e.makeMessageType("aiserver.v1.GetTeamProjectsSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: Gz
    }]),
    eoe = $e.makeMessageType("aiserver.v1.UpdateTeamProjectsSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: Gz
    }]),
    aoe = $e.makeMessageType("aiserver.v1.UpdateTeamProjectsSettingsResponse", []),
    noe = $e.makeMessageType("aiserver.v1.GetTeamPublicProfileSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    soe = $e.makeMessageType("aiserver.v1.GetTeamPublicProfileSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: Dz
    }]),
    ooe = $e.makeMessageType("aiserver.v1.UpdateTeamPublicProfileSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: Dz
    }]),
    roe = $e.makeMessageType("aiserver.v1.UpdateTeamPublicProfileSettingsResponse", []),
    toe = $e.makeMessageType("aiserver.v1.GetTeamBackgroundAgentSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    ioe = $e.makeMessageType("aiserver.v1.GetTeamBackgroundAgentSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: pz
    }]),
    moe = $e.makeMessageType("aiserver.v1.UpdateTeamBackgroundAgentSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: pz
    }]),
    loe = $e.makeMessageType("aiserver.v1.UpdateTeamBackgroundAgentSettingsResponse", []),
    doe = $e.makeMessageType("aiserver.v1.UsageAlert", () => [{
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
    coe = $e.makeMessageType("aiserver.v1.ListUsageAlertsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Toe = $e.makeMessageType("aiserver.v1.ListUsageAlertsResponse", () => [{
      no: 1,
      name: "alerts",
      kind: "message",
      T: doe,
      repeated: !0
    }]),
    poe = $e.makeMessageType("aiserver.v1.CreateUsageAlertsRequest", () => [{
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
    _oe = $e.makeMessageType("aiserver.v1.CreateUsageAlertsResponse", () => [{
      no: 1,
      name: "created_alerts",
      kind: "message",
      T: doe,
      repeated: !0
    }]),
    koe = $e.makeMessageType("aiserver.v1.DeleteUsageAlertsRequest", () => [{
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
    uoe = $e.makeMessageType("aiserver.v1.DeleteUsageAlertsResponse", () => [{
      no: 1,
      name: "deleted_count",
      kind: "scalar",
      T: 5
    }]),
    goe = $e.makeMessageType("aiserver.v1.UpdateUsageAlertsRequest", () => [{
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
    Eoe = $e.makeMessageType("aiserver.v1.UpdateUsageAlertsResponse", () => [{
      no: 1,
      name: "updated_count",
      kind: "scalar",
      T: 5
    }]),
    voe = $e.makeMessageType("aiserver.v1.RequestIndividualLimitsOptOutRequest", []),
    yoe = $e.makeMessageType("aiserver.v1.RequestIndividualLimitsOptOutResponse", () => [{
      no: 1,
      name: "team_results",
      kind: "message",
      T: Soe,
      repeated: !0
    }]),
    Soe = $e.makeMessageType("aiserver.v1.IndividualLimitsOptOutTeamResult", () => [{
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
      T: $e.getEnumType(sP)
    }]),
    Roe = $e.makeMessageType("aiserver.v1.ListSlackConversationsRequest", () => [{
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
    Ioe = $e.makeMessageType("aiserver.v1.ListSlackConversationsResponse", () => [{
      no: 1,
      name: "conversations",
      kind: "message",
      T: Moe,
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
    Noe = $e.makeMessageType("aiserver.v1.ListMicrosoftTeamsChannelsRequest", () => [{
      no: 1,
      name: "search",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    foe = $e.makeMessageType("aiserver.v1.ListMicrosoftTeamsChannelsResponse", () => [{
      no: 1,
      name: "channels",
      kind: "message",
      T: Ooe,
      repeated: !0
    }, {
      no: 2,
      name: "has_microsoft_teams_auth",
      kind: "scalar",
      T: 8
    }]),
    Ooe = $e.makeMessageType("aiserver.v1.MicrosoftTeamsChannel", () => [{
      no: 1,
      name: "tenant_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "team_display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "channel_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    hoe = $e.makeMessageType("aiserver.v1.GetSlackConversationsByIdsRequest", () => [{
      no: 1,
      name: "conversation_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Aoe = $e.makeMessageType("aiserver.v1.GetSlackConversationsByIdsResponse", () => [{
      no: 1,
      name: "conversations",
      kind: "message",
      T: Moe,
      repeated: !0
    }]),
    Moe = $e.makeMessageType("aiserver.v1.SlackConversation", () => [{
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
      name: "type",
      kind: "enum",
      T: $e.getEnumType(oP)
    }, {
      no: 4,
      name: "is_private",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "is_bot_in_channel",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Coe = $e.makeMessageType("aiserver.v1.SendDownloadEmailRequest", []),
    boe = $e.makeMessageType("aiserver.v1.SendDownloadEmailResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }])