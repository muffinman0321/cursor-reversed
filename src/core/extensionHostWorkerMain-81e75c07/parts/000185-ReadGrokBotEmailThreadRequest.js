ReadGrokBotEmailThreadRequest = proto3.makeMessageType("aiserver.v1.ReadGrokBotEmailThreadRequest", () => [{
    no: 1,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_messages",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "body_max_chars",
    kind: "scalar",
    T: 5
  }]),
  GrokBotEmailAttachmentSummary = proto3.makeMessageType("aiserver.v1.GrokBotEmailAttachmentSummary", () => [{
    no: 1,
    name: "attachment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "filename",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "skip_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "disposition",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "content_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotEmailThreadMessage = proto3.makeMessageType("aiserver.v1.GrokBotEmailThreadMessage", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailDirection)
  }, {
    no: 3,
    name: "from",
    kind: "message",
    T: GrokBotEmailAddress
  }, {
    no: 4,
    name: "to",
    kind: "message",
    T: GrokBotEmailAddress,
    repeated: !0
  }, {
    no: 5,
    name: "cc",
    kind: "message",
    T: GrokBotEmailAddress,
    repeated: !0
  }, {
    no: 6,
    name: "reply_to",
    kind: "message",
    T: GrokBotEmailAddress,
    repeated: !0
  }, {
    no: 7,
    name: "subject",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "occurred_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "delivery_state",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "attachment_count",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "body_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "body_status",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailBodyStatus)
  }, {
    no: 14,
    name: "attachments",
    kind: "message",
    T: GrokBotEmailAttachmentSummary,
    repeated: !0
  }, {
    no: 15,
    name: "sender_is_owner",
    kind: "scalar",
    T: 8
  }]),
  ReadGrokBotEmailThreadResponse = proto3.makeMessageType("aiserver.v1.ReadGrokBotEmailThreadResponse", () => [{
    no: 1,
    name: "messages",
    kind: "message",
    T: GrokBotEmailThreadMessage,
    repeated: !0
  }, {
    no: 2,
    name: "truncated_older_count",
    kind: "scalar",
    T: 5
  }]),
  ReadGrokBotEmailAttachmentRequest = proto3.makeMessageType("aiserver.v1.ReadGrokBotEmailAttachmentRequest", () => [{
    no: 1,
    name: "attachment_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotEmailAttachmentText = proto3.makeMessageType("aiserver.v1.GrokBotEmailAttachmentText", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  ReadGrokBotEmailAttachmentResponse = proto3.makeMessageType("aiserver.v1.ReadGrokBotEmailAttachmentResponse", () => [{
    no: 1,
    name: "attachment",
    kind: "message",
    T: GrokBotEmailAttachmentSummary
  }, {
    no: 2,
    name: "text",
    kind: "message",
    T: GrokBotEmailAttachmentText,
    oneof: "content"
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12,
    oneof: "content"
  }]),
  GrokBotAgentMarketplace = proto3.makeMessageType("aiserver.v1.GrokBotAgentMarketplace", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotAgentPluginsRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentPluginsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_mcp_config",
    kind: "scalar",
    T: 8
  }]),
  GrokBotAgentPlugin = proto3.makeMessageType("aiserver.v1.GrokBotAgentPlugin", () => [{
    no: 1,
    name: "plugin_id",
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
    T: 9
  }, {
    no: 5,
    name: "logo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "owned_by_marketplace",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "install_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "variable_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "is_deprecated",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "skills",
    kind: "message",
    T: GrokBotAgentPluginSkill,
    repeated: !0
  }, {
    no: 12,
    name: "mcp_server_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "is_bot_skills",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "connector_type",
    kind: "enum",
    T: proto3.getEnumType(GrokBotConnectorType)
  }, {
    no: 15,
    name: "variables_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "has_configured_variables",
    kind: "scalar",
    T: 8
  }]),
  GrokBotAgentPluginSkill = proto3.makeMessageType("aiserver.v1.GrokBotAgentPluginSkill", () => [{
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
    name: "source_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "source_url",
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
    name: "environments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetGrokBotAgentPluginsResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentPluginsResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace,
    opt: !0
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPlugin,
    repeated: !0
  }]),
  GrokBotAgentPluginEntry = proto3.makeMessageType("aiserver.v1.GrokBotAgentPluginEntry", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3,
    oneof: "source"
  }, {
    no: 2,
    name: "inline",
    kind: "message",
    T: GrokBotAgentInlinePlugin,
    oneof: "source"
  }, {
    no: 3,
    name: "config_update",
    kind: "message",
    T: GrokBotAgentPluginConfigUpdate,
    oneof: "source"
  }]),
  GrokBotAgentInlinePlugin = proto3.makeMessageType("aiserver.v1.GrokBotAgentInlinePlugin", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9
  }]),
  GrokBotAgentPluginConfigUpdate = proto3.makeMessageType("aiserver.v1.GrokBotAgentPluginConfigUpdate", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9
  }]),
  SetGrokBotAgentPluginsRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentPluginsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPluginEntry,
    repeated: !0
  }]),
  SetGrokBotAgentPluginsResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentPluginsResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPlugin,
    repeated: !0
  }]),
  SetGrokBotAgentPluginVariablesRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentPluginVariablesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "variables",
    kind: "message",
    T: Struct
  }, {
    no: 4,
    name: "merge_with_stored",
    kind: "scalar",
    T: 8
  }]),
  SetGrokBotAgentPluginVariablesResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentPluginVariablesResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPlugin,
    repeated: !0
  }]),
  UpdateGrokBotAgentMarketplaceRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentMarketplaceRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateGrokBotAgentMarketplaceResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace
  }]),
  AddGrokBotAgentSkillRequest = proto3.makeMessageType("aiserver.v1.AddGrokBotAgentSkillRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  AddGrokBotAgentSkillResponse = proto3.makeMessageType("aiserver.v1.AddGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPlugin,
    repeated: !0
  }, {
    no: 3,
    name: "skill",
    kind: "message",
    T: GrokBotAgentPluginSkill
  }]),
  UpdateGrokBotAgentSkillRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentSkillRequest", () => [{
    no: 1,
    name: "agent_id",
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
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  UpdateGrokBotAgentSkillResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPlugin,
    repeated: !0
  }, {
    no: 3,
    name: "skill",
    kind: "message",
    T: GrokBotAgentPluginSkill
  }]),
  RemoveGrokBotAgentSkillRequest = proto3.makeMessageType("aiserver.v1.RemoveGrokBotAgentSkillRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  RemoveGrokBotAgentSkillResponse = proto3.makeMessageType("aiserver.v1.RemoveGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: GrokBotAgentMarketplace
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: GrokBotAgentPlugin,
    repeated: !0
  }]),
  GrokBotTeamContextLearnedEntry = proto3.makeMessageType("aiserver.v1.GrokBotTeamContextLearnedEntry", () => [{
    no: 1,
    name: "fact_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "learned_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotTeamContextSummary = proto3.makeMessageType("aiserver.v1.GrokBotTeamContextSummary", () => [{
    no: 1,
    name: "memory_version",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "generated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "prose",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "summary_model",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotTeamContextSummaryRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTeamContextSummaryRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotTeamContextSummaryResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotTeamContextSummaryResponse", () => [{
    no: 1,
    name: "summary",
    kind: "message",
    T: GrokBotTeamContextSummary,
    opt: !0
  }, {
    no: 4,
    name: "stale",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "skills",
    kind: "message",
    T: GrokBotAgentPluginSkill,
    repeated: !0
  }, {
    no: 6,
    name: "learned",
    kind: "message",
    T: GrokBotTeamContextLearnedEntry,
    repeated: !0
  }, {
    no: 7,
    name: "memory_count",
    kind: "scalar",
    T: 13
  }]),
  GrokBotMemoryFact = proto3.makeMessageType("aiserver.v1.GrokBotMemoryFact", () => [{
    no: 1,
    name: "fact_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "learned_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ListGrokBotUserBotMemoriesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotUserBotMemoriesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotUserBotMemoriesResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotUserBotMemoriesResponse", () => [{
    no: 1,
    name: "memories",
    kind: "message",
    T: GrokBotMemoryFact,
    repeated: !0
  }]),
  PromoteGrokBotMemoriesToTeamRequest = proto3.makeMessageType("aiserver.v1.PromoteGrokBotMemoriesToTeamRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fact_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  PromoteGrokBotMemoriesToTeamResponse = proto3.makeMessageType("aiserver.v1.PromoteGrokBotMemoriesToTeamResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: GrokBotMemoryFact,
    repeated: !0
  }, {
    no: 2,
    name: "already_in_team",
    kind: "message",
    T: GrokBotMemoryFact,
    repeated: !0
  }, {
    no: 3,
    name: "kept_private_count",
    kind: "scalar",
    T: 13
  }]),
  GetGrokBotAgentPluginFileRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentPluginFileRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotAgentPluginFileResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentPluginFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  GrokBotAgentFile = proto3.makeMessageType("aiserver.v1.GrokBotAgentFile", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  BeginGrokBotAgentFileUploadRequest = proto3.makeMessageType("aiserver.v1.BeginGrokBotAgentFileUploadRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "sha256_hex",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "content_type",
    kind: "scalar",
    T: 9
  }]),
  BeginGrokBotAgentFileUploadResponse = proto3.makeMessageType("aiserver.v1.BeginGrokBotAgentFileUploadResponse", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "final_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  FinishGrokBotAgentFileUploadRequest = proto3.makeMessageType("aiserver.v1.FinishGrokBotAgentFileUploadRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }]),
  FinishGrokBotAgentFileUploadResponse = proto3.makeMessageType("aiserver.v1.FinishGrokBotAgentFileUploadResponse", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: GrokBotAgentFile
  }]),
  ListGrokBotAgentFilesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentFilesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentFilesResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentFilesResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: GrokBotAgentFile,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "total_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "can_edit",
    kind: "scalar",
    T: 8
  }]),
  DeleteGrokBotAgentFileRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotAgentFileRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  DeleteGrokBotAgentFileResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotAgentFileResponse", []),
  GetGrokBotTemplateForOperatorInternalRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateForOperatorInternalRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  SetGrokBotTemplateCreatorAttributionInternalRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotTemplateCreatorAttributionInternalRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "creator_attribution",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateCreatorAttribution),
    opt: !0
  }]),
  GrokBotTemplateOperatorView = proto3.makeMessageType("aiserver.v1.GrokBotTemplateOperatorView", () => [{
    no: 1,
    name: "share_id",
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
    name: "published",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "creator_attribution",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateCreatorAttribution),
    opt: !0
  }, {
    no: 6,
    name: "public_byline",
    kind: "scalar",
    T: 9
  }]),
  GrokBotTemplate = proto3.makeMessageType("aiserver.v1.GrokBotTemplate", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "source_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "blob_object_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "published",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "active_version",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 12,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateVisibility)
  }, {
    no: 14,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateOwnerType)
  }, {
    no: 15,
    name: "image_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateGrokBotTemplateRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotTemplateRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "source_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "blob_content_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "blob_byte_size",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "requested_visibility",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateVisibility),
    opt: !0
  }]),
  CreateGrokBotTemplateResponse = proto3.makeMessageType("aiserver.v1.CreateGrokBotTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: GrokBotTemplate
  }, {
    no: 2,
    name: "blob_put_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 13
  }]),
  ListGrokBotTemplatesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotTemplatesRequest", []),
  ListGrokBotTemplatesResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotTemplatesResponse", () => [{
    no: 1,
    name: "templates",
    kind: "message",
    T: GrokBotTemplate,
    repeated: !0
  }, {
    no: 2,
    name: "export_policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeleteGrokBotTemplateRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteGrokBotTemplateResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotTemplateResponse", []),
  SetGrokBotTemplateVisibilityRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotTemplateVisibilityRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateVisibility)
  }]),
  SetGrokBotTemplateVisibilityResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotTemplateVisibilityResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: GrokBotTemplate
  }]),
  ActivateGrokBotTemplateVersionRequest = proto3.makeMessageType("aiserver.v1.ActivateGrokBotTemplateVersionRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version",
    kind: "scalar",
    T: 13
  }]),
  ActivateGrokBotTemplateVersionResponse = proto3.makeMessageType("aiserver.v1.ActivateGrokBotTemplateVersionResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: GrokBotTemplate
  }]),
  GetGrokBotTemplateVersionRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateVersionRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version",
    kind: "scalar",
    T: 13
  }]),
  GetGrokBotTemplateVersionResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateVersionResponse", () => [{
    no: 1,
    name: "version",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "active",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "blob_object_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "blob_get_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateVisibility)
  }]),
  GetGrokBotTemplateForSourceAgentRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateForSourceAgentRequest", () => [{
    no: 1,
    name: "source_agent_id",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotTemplateForSourceAgentResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateForSourceAgentResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: GrokBotTemplate,
    opt: !0
  }, {
    no: 2,
    name: "export_policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "has_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetGrokBotTemplateExportPolicyRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateExportPolicyRequest", []),
  GetGrokBotTemplateExportPolicyResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateExportPolicyResponse", () => [{
    no: 1,
    name: "export_policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "has_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetPublicGrokBotTemplateRequest = proto3.makeMessageType("aiserver.v1.GetPublicGrokBotTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  GetPublicGrokBotTemplateResponse = proto3.makeMessageType("aiserver.v1.GetPublicGrokBotTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: GrokBotTemplate
  }, {
    no: 2,
    name: "owner_display_name",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotTemplateImportDetailsRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateImportDetailsRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotTemplateImportDetailsResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotTemplateImportDetailsResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: GrokBotTemplate
  }, {
    no: 2,
    name: "blob_get_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expected_active_version",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "creator_display_name",
    kind: "scalar",
    T: 9
  }]),
  CreateGrokBotAgentFromTemplateRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotAgentFromTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expected_active_version",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 4,
    name: "first_party_template",
    kind: "enum",
    T: proto3.getEnumType(GrokBotFirstPartyTemplate),
    opt: !0
  }, {
    no: 5,
    name: "creator_context",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "setup_delegation_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "import_entry",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemplateImportEntry),
    opt: !0
  }]),
  CreateGrokBotAgentFromTemplateResponse = proto3.makeMessageType("aiserver.v1.CreateGrokBotAgentFromTemplateResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }, {
    no: 2,
    name: "blob_get_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "setup_handled_by_server",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "conversational_setup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "getting_started_trusted",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "update_state_split",
    kind: "scalar",
    T: 8
  }]),
  SendGrokBotUserMessageRequest = proto3.makeMessageType("aiserver.v1.SendGrokBotUserMessageRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sent_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "rich_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "reply_to_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "is_fork",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "attachment_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "attachment_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "traceparent",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "enter_epoch_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 12,
    name: "composed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 13,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(GrokBotClientSurface)
  }, {
    no: 14,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "machine_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "one_password_app_installed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "initiator",
    kind: "enum",
    T: proto3.getEnumType(GrokBotUserMessageInitiator)
  }, {
    no: 19,
    name: "task_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "send_source",
    kind: "enum",
    T: proto3.getEnumType(GrokBotSendSource)
  }]),
  GrokBotHarnessRefusal = proto3.makeMessageType("aiserver.v1.GrokBotHarnessRefusal", () => [{
    no: 1,
    name: "failure_code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  SendGrokBotUserMessageResponse = proto3.makeMessageType("aiserver.v1.SendGrokBotUserMessageResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTemporalHarnessMode)
  }, {
    no: 3,
    name: "workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "delivery",
    kind: "enum",
    T: proto3.getEnumType(GrokBotUserMessageDelivery)
  }, {
    no: 5,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  GetGrokBotSendStatusRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotSendStatusRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  StartGrokBotImagePrecaptionRequest = proto3.makeMessageType("aiserver.v1.StartGrokBotImagePrecaptionRequest", () => [{
    no: 1,
    name: "image",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "draft_text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "prior_user_messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  StartGrokBotImagePrecaptionResponse = proto3.makeMessageType("aiserver.v1.StartGrokBotImagePrecaptionResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(GrokBotImagePrecaptionOutcome)
  }, {
    no: 2,
    name: "content_sha256",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotCloudAgentWatchersRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotCloudAgentWatchersRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotCloudAgentWatcher = proto3.makeMessageType("aiserver.v1.GrokBotCloudAgentWatcher", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(GrokBotCloudAgentWatchKind)
  }, {
    no: 3,
    name: "durable",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "registered_at_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "wakes",
    kind: "scalar",
    T: 5
  }]),
  GetGrokBotCloudAgentWatchersResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotCloudAgentWatchersResponse", () => [{
    no: 1,
    name: "watchers",
    kind: "message",
    T: GrokBotCloudAgentWatcher,
    repeated: !0
  }]),
  GetGrokBotSendStatusResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotSendStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GrokBotSendStatus)
  }, {
    no: 2,
    name: "echo_entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "rejection_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "accepted_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  InterruptGrokBotAgentRunRequest = proto3.makeMessageType("aiserver.v1.InterruptGrokBotAgentRunRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  InterruptGrokBotAgentRunResponse = proto3.makeMessageType("aiserver.v1.InterruptGrokBotAgentRunResponse", () => [{
    no: 1,
    name: "had_active_run",
    kind: "scalar",
    T: 8
  }]),
  StartFreshGrokBotConversationRequest = proto3.makeMessageType("aiserver.v1.StartFreshGrokBotConversationRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StartFreshGrokBotConversationResponse = proto3.makeMessageType("aiserver.v1.StartFreshGrokBotConversationResponse", []),
  RollBackGrokBotConversationRequest = proto3.makeMessageType("aiserver.v1.RollBackGrokBotConversationRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RollBackGrokBotConversationResponse = proto3.makeMessageType("aiserver.v1.RollBackGrokBotConversationResponse", []),
  RespondGrokBotWidgetRequest = proto3.makeMessageType("aiserver.v1.RespondGrokBotWidgetRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "value",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  RespondGrokBotWidgetResponse = proto3.makeMessageType("aiserver.v1.RespondGrokBotWidgetResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  SubmitGrokBotSecretRequest = proto3.makeMessageType("aiserver.v1.SubmitGrokBotSecretRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "value",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  SubmitGrokBotSecretResponse = proto3.makeMessageType("aiserver.v1.SubmitGrokBotSecretResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  ResolveGrokBotCredentialRequestRequest = proto3.makeMessageType("aiserver.v1.ResolveGrokBotCredentialRequestRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "resolution",
    kind: "enum",
    T: proto3.getEnumType(GrokBotCredentialRequestResolution)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  ResolveGrokBotCredentialRequestResponse = proto3.makeMessageType("aiserver.v1.ResolveGrokBotCredentialRequestResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  DismissGrokBotWidgetRequest = proto3.makeMessageType("aiserver.v1.DismissGrokBotWidgetRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }])