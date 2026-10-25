LookupSharedCanvasByKeyResponse = proto3.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyResponse", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(SharedCanvasVisibility),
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
  CloudCanvasMetadata = proto3.makeMessageType("aiserver.v1.CloudCanvasMetadata", () => [{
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
    T: proto3.getEnumType(CanvasVisibility),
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
    T: proto3.getEnumType(CanvasBrand),
    opt: !0
  }]),
  ListUserCanvasesRequest = proto3.makeMessageType("aiserver.v1.ListUserCanvasesRequest", () => [{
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
  ListUserCanvasesResponse = proto3.makeMessageType("aiserver.v1.ListUserCanvasesResponse", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "canvases",
    kind: "message",
    T: CloudCanvasMetadata,
    repeated: !0
  }, {
    no: 3,
    name: "next_page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCanvasMetadataRequest = proto3.makeMessageType("aiserver.v1.GetCanvasMetadataRequest", () => [{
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
  GetCanvasMetadataResponse = proto3.makeMessageType("aiserver.v1.GetCanvasMetadataResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: CloudCanvasMetadata
  }]),
  GetCanvasPayloadRequest = proto3.makeMessageType("aiserver.v1.GetCanvasPayloadRequest", () => [{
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
  GetCanvasPayloadResponse = proto3.makeMessageType("aiserver.v1.GetCanvasPayloadResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: CloudCanvasMetadata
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
  GetDocumentPayloadRequest = proto3.makeMessageType("aiserver.v1.GetDocumentPayloadRequest", () => [{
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
  DocumentPayloadAssetUrl = proto3.makeMessageType("aiserver.v1.DocumentPayloadAssetUrl", () => [{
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
  GetDocumentPayloadResponse = proto3.makeMessageType("aiserver.v1.GetDocumentPayloadResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "assets",
    kind: "message",
    T: DocumentPayloadAssetUrl,
    repeated: !0
  }]),
  SetCanvasVisibilityRequest = proto3.makeMessageType("aiserver.v1.SetCanvasVisibilityRequest", () => [{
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
    T: proto3.getEnumType(CanvasVisibility)
  }]),
  SetCanvasVisibilityResponse = proto3.makeMessageType("aiserver.v1.SetCanvasVisibilityResponse", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(CanvasVisibility)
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
  CanvasAccessPrincipal = proto3.makeMessageType("aiserver.v1.CanvasAccessPrincipal", () => [{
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
  CanvasShareAccessState = proto3.makeMessageType("aiserver.v1.CanvasShareAccessState", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: CanvasAccessPrincipal,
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
  GetCanvasShareAccessRequest = proto3.makeMessageType("aiserver.v1.GetCanvasShareAccessRequest", () => [{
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
  GetCanvasShareAccessResponse = proto3.makeMessageType("aiserver.v1.GetCanvasShareAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: CanvasShareAccessState
  }]),
  UpdateCanvasShareAccessRequest = proto3.makeMessageType("aiserver.v1.UpdateCanvasShareAccessRequest", () => [{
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
    T: CanvasAccessPrincipal,
    repeated: !0
  }, {
    no: 4,
    name: "expected_state_token",
    kind: "scalar",
    T: 9
  }]),
  UpdateCanvasShareAccessResponse = proto3.makeMessageType("aiserver.v1.UpdateCanvasShareAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: CanvasShareAccessState
  }]),
  DeleteCanvasRequest = proto3.makeMessageType("aiserver.v1.DeleteCanvasRequest", () => [{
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
  DeleteCanvasResponse = proto3.makeMessageType("aiserver.v1.DeleteCanvasResponse", []),
  RenameCanvasRequest = proto3.makeMessageType("aiserver.v1.RenameCanvasRequest", () => [{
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
  RenameCanvasResponse = proto3.makeMessageType("aiserver.v1.RenameCanvasResponse", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  ShareConversationRequest = proto3.makeMessageType("aiserver.v1.ShareConversationRequest", () => [{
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
    T: proto3.getEnumType(SharedConversationVisibility)
  }, {
    no: 4,
    name: "messages",
    kind: "message",
    T: ConversationMessage,
    repeated: !0
  }, {
    no: 5,
    name: "latest_plan",
    kind: "message",
    T: SharedConversationLatestPlan,
    opt: !0
  }]),
  ShareConversationResponse = proto3.makeMessageType("aiserver.v1.ShareConversationResponse", () => [{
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
  GetSharedConversationRequest = proto3.makeMessageType("aiserver.v1.GetSharedConversationRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  GetSharedConversationResponse = proto3.makeMessageType("aiserver.v1.GetSharedConversationResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: SharedConversationMetadata
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: ConversationMessage,
    repeated: !0
  }, {
    no: 3,
    name: "latest_plan",
    kind: "message",
    T: SharedConversationLatestPlan,
    opt: !0
  }]),
  ListSharedConversationsRequest = proto3.makeMessageType("aiserver.v1.ListSharedConversationsRequest", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(SharedConversationVisibility),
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
    T: proto3.getEnumType(SharedConversationVisibility),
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
  ListSharedConversationsResponse = proto3.makeMessageType("aiserver.v1.ListSharedConversationsResponse", () => [{
    no: 1,
    name: "shares",
    kind: "message",
    T: SharedConversationMetadata,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  DeleteSharedConversationRequest = proto3.makeMessageType("aiserver.v1.DeleteSharedConversationRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteSharedConversationResponse = proto3.makeMessageType("aiserver.v1.DeleteSharedConversationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  UpdateSharedConversationVisibilityRequest = proto3.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(SharedConversationVisibility)
  }]),
  UpdateSharedConversationVisibilityResponse = proto3.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetPublicSharedConversationRequest = proto3.makeMessageType("aiserver.v1.GetPublicSharedConversationRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  GetPublicSharedConversationResponse = proto3.makeMessageType("aiserver.v1.GetPublicSharedConversationResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: SharedConversationMetadata
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: ConversationMessage,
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
    T: SharedConversationLatestPlan,
    opt: !0
  }]),
  GetTeamSharedConversationSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSharedConversationSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SharedConversationSettings
  }]),
  UpdateTeamSharedConversationSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: SharedConversationSettings
  }]),
  UpdateTeamSharedConversationSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsResponse", []),
  SmartAutoSettings = proto3.makeMessageType("aiserver.v1.SmartAutoSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "optimize_for",
    kind: "message",
    T: SmartAutoOptimizeForSettings,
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
    T: RouterModelGrants,
    opt: !0
  }, {
    no: 5,
    name: "router_model_pool",
    kind: "message",
    T: RouterModelPool,
    opt: !0
  }]),
  RouterModelGrants = proto3.makeMessageType("aiserver.v1.RouterModelGrants", () => [{
    no: 1,
    name: "mcids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  RouterModelPool = proto3.makeMessageType("aiserver.v1.RouterModelPool", () => [{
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
  SmartAutoOptimizeForSettings = proto3.makeMessageType("aiserver.v1.SmartAutoOptimizeForSettings", () => [{
    no: 1,
    name: "allowed_values",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ImposedModelPolicy = proto3.makeMessageType("aiserver.v1.ImposedModelPolicy", () => [{
    no: 1,
    name: "model",
    kind: "enum",
    T: proto3.getEnumType(ImposedModel)
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(ImposedModelMode)
  }]),
  SmartAutoRequiredModel = proto3.makeMessageType("aiserver.v1.SmartAutoRequiredModel", () => [{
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
    T: proto3.getEnumType(SmartAutoModelSeverity)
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
  SmartAutoMemberTeamConflict = proto3.makeMessageType("aiserver.v1.SmartAutoMemberTeamConflict", () => [{
    no: 1,
    name: "model",
    kind: "message",
    T: SmartAutoRequiredModel
  }, {
    no: 2,
    name: "team_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetTeamSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
  }, {
    no: 2,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "required_models",
    kind: "message",
    T: SmartAutoRequiredModel,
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
    T: ImposedModelPolicy
  }]),
  UpdateTeamSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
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
    T: ImposedModelPolicy
  }]),
  UpdateTeamSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamSmartAutoSettingsResponse", []),
  GetTeamPromptCachingSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamPromptCachingSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamPromptCachingSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamPromptCachingSettingsResponse", () => [{
    no: 1,
    name: "claude_cache_ttl",
    kind: "enum",
    T: proto3.getEnumType(ClaudeCacheTtlPolicy)
  }, {
    no: 2,
    name: "can_configure",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamPromptCachingSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamPromptCachingSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "claude_cache_ttl",
    kind: "enum",
    T: proto3.getEnumType(ClaudeCacheTtlPolicy)
  }]),
  UpdateTeamPromptCachingSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamPromptCachingSettingsResponse", []),
  ResetTeamAgentRunModeToAutoReviewRequest = proto3.makeMessageType("aiserver.v1.ResetTeamAgentRunModeToAutoReviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ResetTeamAgentRunModeToAutoReviewResponse = proto3.makeMessageType("aiserver.v1.ResetTeamAgentRunModeToAutoReviewResponse", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GetUserSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.GetUserSmartAutoSettingsRequest", []),
  GetUserSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.GetUserSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
  }, {
    no: 2,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }]),
  UpdateUserSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateUserSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
  }]),
  UpdateUserSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateUserSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
  }]),
  GetTeamSharedCanvasSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamSharedCanvasSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSharedCanvasSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamSharedCanvasSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SharedCanvasSettings
  }]),
  UpdateTeamSharedCanvasSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamSharedCanvasSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: SharedCanvasSettings
  }]),
  UpdateTeamSharedCanvasSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamSharedCanvasSettingsResponse", []),
  GetTeamProjectsSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamProjectsSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamProjectsSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamProjectsSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: ProjectsSettings
  }]),
  UpdateTeamProjectsSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamProjectsSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: ProjectsSettings
  }]),
  UpdateTeamProjectsSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamProjectsSettingsResponse", []),
  GetTeamPublicProfileSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamPublicProfileSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamPublicProfileSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamPublicProfileSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: PublicProfileSettings
  }]),
  UpdateTeamPublicProfileSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamPublicProfileSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: PublicProfileSettings
  }]),
  UpdateTeamPublicProfileSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamPublicProfileSettingsResponse", []),
  GetTeamBackgroundAgentSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamBackgroundAgentSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamBackgroundAgentSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamBackgroundAgentSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: BackgroundAgentSettings
  }]),
  UpdateTeamBackgroundAgentSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamBackgroundAgentSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "settings",
    kind: "message",
    T: BackgroundAgentSettings
  }]),
  UpdateTeamBackgroundAgentSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamBackgroundAgentSettingsResponse", []),
  UsageAlert = proto3.makeMessageType("aiserver.v1.UsageAlert", () => [{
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
  ListUsageAlertsRequest = proto3.makeMessageType("aiserver.v1.ListUsageAlertsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListUsageAlertsResponse = proto3.makeMessageType("aiserver.v1.ListUsageAlertsResponse", () => [{
    no: 1,
    name: "alerts",
    kind: "message",
    T: UsageAlert,
    repeated: !0
  }]),
  CreateUsageAlertsRequest = proto3.makeMessageType("aiserver.v1.CreateUsageAlertsRequest", () => [{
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
  CreateUsageAlertsResponse = proto3.makeMessageType("aiserver.v1.CreateUsageAlertsResponse", () => [{
    no: 1,
    name: "created_alerts",
    kind: "message",
    T: UsageAlert,
    repeated: !0
  }]),
  DeleteUsageAlertsRequest = proto3.makeMessageType("aiserver.v1.DeleteUsageAlertsRequest", () => [{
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
  DeleteUsageAlertsResponse = proto3.makeMessageType("aiserver.v1.DeleteUsageAlertsResponse", () => [{
    no: 1,
    name: "deleted_count",
    kind: "scalar",
    T: 5
  }]),
  UpdateUsageAlertsRequest = proto3.makeMessageType("aiserver.v1.UpdateUsageAlertsRequest", () => [{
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
  UpdateUsageAlertsResponse = proto3.makeMessageType("aiserver.v1.UpdateUsageAlertsResponse", () => [{
    no: 1,
    name: "updated_count",
    kind: "scalar",
    T: 5
  }]),
  RequestIndividualLimitsOptOutRequest = proto3.makeMessageType("aiserver.v1.RequestIndividualLimitsOptOutRequest", []),
  RequestIndividualLimitsOptOutResponse = proto3.makeMessageType("aiserver.v1.RequestIndividualLimitsOptOutResponse", () => [{
    no: 1,
    name: "team_results",
    kind: "message",
    T: IndividualLimitsOptOutTeamResult,
    repeated: !0
  }]),
  IndividualLimitsOptOutTeamResult = proto3.makeMessageType("aiserver.v1.IndividualLimitsOptOutTeamResult", () => [{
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
    T: proto3.getEnumType(IndividualLimitsOptOutOutcome)
  }]),
  ListSlackConversationsRequest = proto3.makeMessageType("aiserver.v1.ListSlackConversationsRequest", () => [{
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
  ListSlackConversationsResponse = proto3.makeMessageType("aiserver.v1.ListSlackConversationsResponse", () => [{
    no: 1,
    name: "conversations",
    kind: "message",
    T: SlackConversation,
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
  ListMicrosoftTeamsChannelsRequest = proto3.makeMessageType("aiserver.v1.ListMicrosoftTeamsChannelsRequest", () => [{
    no: 1,
    name: "search",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListMicrosoftTeamsChannelsResponse = proto3.makeMessageType("aiserver.v1.ListMicrosoftTeamsChannelsResponse", () => [{
    no: 1,
    name: "channels",
    kind: "message",
    T: MicrosoftTeamsChannel,
    repeated: !0
  }, {
    no: 2,
    name: "has_microsoft_teams_auth",
    kind: "scalar",
    T: 8
  }]),
  MicrosoftTeamsChannel = proto3.makeMessageType("aiserver.v1.MicrosoftTeamsChannel", () => [{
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
  GetSlackConversationsByIdsRequest = proto3.makeMessageType("aiserver.v1.GetSlackConversationsByIdsRequest", () => [{
    no: 1,
    name: "conversation_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetSlackConversationsByIdsResponse = proto3.makeMessageType("aiserver.v1.GetSlackConversationsByIdsResponse", () => [{
    no: 1,
    name: "conversations",
    kind: "message",
    T: SlackConversation,
    repeated: !0
  }]),
  SlackConversation = proto3.makeMessageType("aiserver.v1.SlackConversation", () => [{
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
    T: proto3.getEnumType(SlackConversationType)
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
  SendDownloadEmailRequest = proto3.makeMessageType("aiserver.v1.SendDownloadEmailRequest", []),
  SendDownloadEmailResponse = proto3.makeMessageType("aiserver.v1.SendDownloadEmailResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Publisher = proto3.makeMessageType("aiserver.v1.Publisher", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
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
    name: "owner_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "owner_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "is_user_owned",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_verified",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "verified_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 9,
    name: "verified_domain",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "logo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "website_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "support_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }]),
  MarketplaceRequiredPluginInstall = proto3.makeMessageType("aiserver.v1.MarketplaceRequiredPluginInstall", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "directory_group_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  Marketplace = proto3.makeMessageType("aiserver.v1.Marketplace", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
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
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "git_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "logo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "last_indexed_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 13,
    name: "last_indexed_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "team_config",
    kind: "message",
    T: TeamMarketplaceConfig,
    opt: !0
  }, {
    no: 15,
    name: "required_plugin_installs",
    kind: "message",
    T: MarketplaceRequiredPluginInstall,
    repeated: !0
  }, {
    no: 16,
    name: "auto_reindex",
    kind: "scalar",
    T: 8
  }, {
    no: 17,
    name: "distribution_git_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "is_default",
    kind: "scalar",
    T: 8
  }, {
    no: 19,
    name: "allow_user_publish",
    kind: "scalar",
    T: 8
  }]),
  SkillDescriptor2 = proto3.makeMessageType("aiserver.v1.SkillDescriptor", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "source_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "environments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "disabled_environments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "custom_mode",
    kind: "message",
    T: CustomModeDescriptor,
    opt: !0
  }, {
    no: 8,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "icon",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SubagentDescriptor = proto3.makeMessageType("aiserver.v1.SubagentDescriptor", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "source_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  HookDescriptor = proto3.makeMessageType("aiserver.v1.HookDescriptor", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "source_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RuleDescriptor = proto3.makeMessageType("aiserver.v1.RuleDescriptor", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "source_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  McpDescriptor2 = proto3.makeMessageType("aiserver.v1.McpDescriptor", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "source_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }])