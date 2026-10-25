FUa = t.makeMessageType("aiserver.v1.ListGrokBotEmailInboxesRequest", []),
  qUa = t.makeMessageType("aiserver.v1.ListGrokBotEmailInboxesResponse", () => [{
    no: 1,
    name: "inboxes",
    kind: "message",
    T: Gie,
    repeated: !0
  }]),
  HUa = t.makeMessageType("aiserver.v1.CheckGrokBotEmailAddressAvailabilityRequest", () => [{
    no: 1,
    name: "usernames",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  VUa = t.makeMessageType("aiserver.v1.GrokBotEmailAddressAvailabilityResult", () => [{
    no: 1,
    name: "username",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "availability",
    kind: "enum",
    T: t.getEnumType(iOa)
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  WUa = t.makeMessageType("aiserver.v1.CheckGrokBotEmailAddressAvailabilityResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: VUa,
    repeated: !0
  }]),
  KUa = t.makeMessageType("aiserver.v1.DeleteGrokBotEmailInboxRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  $Ua = t.makeMessageType("aiserver.v1.DeleteGrokBotEmailInboxResponse", []),
  zUa = t.makeMessageType("aiserver.v1.SendGrokBotEmailRequest", () => [{
    no: 1,
    name: "from_inbox_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "cc",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "bcc",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "subject",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "text_body",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "html_body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "in_reply_to_message_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "from_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "reply_to",
    kind: "message",
    T: Jm,
    repeated: !0
  }, {
    no: 11,
    name: "unsolicited",
    kind: "scalar",
    T: 8
  }]),
  YUa = t.makeMessageType("aiserver.v1.SendGrokBotEmailResponse", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "provider_message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "suppressed_recipients",
    kind: "message",
    T: jUa,
    repeated: !0
  }]),
  jUa = t.makeMessageType("aiserver.v1.GrokBotEmailSuppressedRecipient", () => [{
    no: 1,
    name: "address",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(lOa)
  }]),
  Jm = t.makeMessageType("aiserver.v1.GrokBotEmailAddress", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  XUa = t.makeMessageType("aiserver.v1.SearchGrokBotEmailThreadsRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "inbox_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "from_address",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "after_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "before_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "limit",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(mOa)
  }]),
  JUa = t.makeMessageType("aiserver.v1.GrokBotEmailMatchingMessage", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "from",
    kind: "message",
    T: Jm
  }, {
    no: 3,
    name: "occurred_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "direction",
    kind: "enum",
    T: t.getEnumType(vie)
  }, {
    no: 5,
    name: "snippet",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  QUa = t.makeMessageType("aiserver.v1.GrokBotEmailThreadSummary", () => [{
    no: 1,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subject",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "last_message_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "participants",
    kind: "message",
    T: Jm,
    repeated: !0
  }, {
    no: 6,
    name: "matching_messages",
    kind: "message",
    T: JUa,
    repeated: !0
  }]),
  ZUa = t.makeMessageType("aiserver.v1.SearchGrokBotEmailThreadsResponse", () => [{
    no: 1,
    name: "threads",
    kind: "message",
    T: QUa,
    repeated: !0
  }]),
  ewa = t.makeMessageType("aiserver.v1.ReadGrokBotEmailThreadRequest", () => [{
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
  xie = t.makeMessageType("aiserver.v1.GrokBotEmailAttachmentSummary", () => [{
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
  nwa = t.makeMessageType("aiserver.v1.GrokBotEmailThreadMessage", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: t.getEnumType(vie)
  }, {
    no: 3,
    name: "from",
    kind: "message",
    T: Jm
  }, {
    no: 4,
    name: "to",
    kind: "message",
    T: Jm,
    repeated: !0
  }, {
    no: 5,
    name: "cc",
    kind: "message",
    T: Jm,
    repeated: !0
  }, {
    no: 6,
    name: "reply_to",
    kind: "message",
    T: Jm,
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
    T: t.getEnumType(cOa)
  }, {
    no: 14,
    name: "attachments",
    kind: "message",
    T: xie,
    repeated: !0
  }, {
    no: 15,
    name: "sender_is_owner",
    kind: "scalar",
    T: 8
  }]),
  awa = t.makeMessageType("aiserver.v1.ReadGrokBotEmailThreadResponse", () => [{
    no: 1,
    name: "messages",
    kind: "message",
    T: nwa,
    repeated: !0
  }, {
    no: 2,
    name: "truncated_older_count",
    kind: "scalar",
    T: 5
  }]),
  twa = t.makeMessageType("aiserver.v1.ReadGrokBotEmailAttachmentRequest", () => [{
    no: 1,
    name: "attachment_id",
    kind: "scalar",
    T: 9
  }]),
  rwa = t.makeMessageType("aiserver.v1.GrokBotEmailAttachmentText", () => [{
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
  swa = t.makeMessageType("aiserver.v1.ReadGrokBotEmailAttachmentResponse", () => [{
    no: 1,
    name: "attachment",
    kind: "message",
    T: xie
  }, {
    no: 2,
    name: "text",
    kind: "message",
    T: rwa,
    oneof: "content"
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12,
    oneof: "content"
  }]),
  dl = t.makeMessageType("aiserver.v1.GrokBotAgentMarketplace", () => [{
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
  owa = t.makeMessageType("aiserver.v1.GetGrokBotAgentPluginsRequest", () => [{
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
  Qm = t.makeMessageType("aiserver.v1.GrokBotAgentPlugin", () => [{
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
    T: LC,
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
    T: t.getEnumType(dOa)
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
  LC = t.makeMessageType("aiserver.v1.GrokBotAgentPluginSkill", () => [{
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
  iwa = t.makeMessageType("aiserver.v1.GetGrokBotAgentPluginsResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl,
    opt: !0
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Qm,
    repeated: !0
  }]),
  lwa = t.makeMessageType("aiserver.v1.GrokBotAgentPluginEntry", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3,
    oneof: "source"
  }, {
    no: 2,
    name: "inline",
    kind: "message",
    T: mwa,
    oneof: "source"
  }, {
    no: 3,
    name: "config_update",
    kind: "message",
    T: cwa,
    oneof: "source"
  }]),
  mwa = t.makeMessageType("aiserver.v1.GrokBotAgentInlinePlugin", () => [{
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
  cwa = t.makeMessageType("aiserver.v1.GrokBotAgentPluginConfigUpdate", () => [{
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
  dwa = t.makeMessageType("aiserver.v1.SetGrokBotAgentPluginsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: lwa,
    repeated: !0
  }]),
  uwa = t.makeMessageType("aiserver.v1.SetGrokBotAgentPluginsResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Qm,
    repeated: !0
  }]),
  pwa = t.makeMessageType("aiserver.v1.SetGrokBotAgentPluginVariablesRequest", () => [{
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
    T: ge
  }, {
    no: 4,
    name: "merge_with_stored",
    kind: "scalar",
    T: 8
  }]),
  _wa = t.makeMessageType("aiserver.v1.SetGrokBotAgentPluginVariablesResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Qm,
    repeated: !0
  }]),
  Twa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentMarketplaceRequest", () => [{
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
  gwa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl
  }]),
  kwa = t.makeMessageType("aiserver.v1.AddGrokBotAgentSkillRequest", () => [{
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
  vwa = t.makeMessageType("aiserver.v1.AddGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Qm,
    repeated: !0
  }, {
    no: 3,
    name: "skill",
    kind: "message",
    T: LC
  }]),
  hwa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentSkillRequest", () => [{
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
  fwa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Qm,
    repeated: !0
  }, {
    no: 3,
    name: "skill",
    kind: "message",
    T: LC
  }]),
  Ewa = t.makeMessageType("aiserver.v1.RemoveGrokBotAgentSkillRequest", () => [{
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
  Rwa = t.makeMessageType("aiserver.v1.RemoveGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: dl
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Qm,
    repeated: !0
  }]),
  Swa = t.makeMessageType("aiserver.v1.GrokBotTeamContextLearnedEntry", () => [{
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
  ywa = t.makeMessageType("aiserver.v1.GrokBotTeamContextSummary", () => [{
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
  Cwa = t.makeMessageType("aiserver.v1.GetGrokBotTeamContextSummaryRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Iwa = t.makeMessageType("aiserver.v1.GetGrokBotTeamContextSummaryResponse", () => [{
    no: 1,
    name: "summary",
    kind: "message",
    T: ywa,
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
    T: LC,
    repeated: !0
  }, {
    no: 6,
    name: "learned",
    kind: "message",
    T: Swa,
    repeated: !0
  }, {
    no: 7,
    name: "memory_count",
    kind: "scalar",
    T: 13
  }]),
  g0 = t.makeMessageType("aiserver.v1.GrokBotMemoryFact", () => [{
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
  Awa = t.makeMessageType("aiserver.v1.ListGrokBotUserBotMemoriesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Nwa = t.makeMessageType("aiserver.v1.ListGrokBotUserBotMemoriesResponse", () => [{
    no: 1,
    name: "memories",
    kind: "message",
    T: g0,
    repeated: !0
  }]),
  Mwa = t.makeMessageType("aiserver.v1.PromoteGrokBotMemoriesToTeamRequest", () => [{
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
  Owa = t.makeMessageType("aiserver.v1.PromoteGrokBotMemoriesToTeamResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: g0,
    repeated: !0
  }, {
    no: 2,
    name: "already_in_team",
    kind: "message",
    T: g0,
    repeated: !0
  }, {
    no: 3,
    name: "kept_private_count",
    kind: "scalar",
    T: 13
  }]),
  Pwa = t.makeMessageType("aiserver.v1.GetGrokBotAgentPluginFileRequest", () => [{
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
  bwa = t.makeMessageType("aiserver.v1.GetGrokBotAgentPluginFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  Bie = t.makeMessageType("aiserver.v1.GrokBotAgentFile", () => [{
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
  Dwa = t.makeMessageType("aiserver.v1.BeginGrokBotAgentFileUploadRequest", () => [{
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
  Uwa = t.makeMessageType("aiserver.v1.BeginGrokBotAgentFileUploadResponse", () => [{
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
  wwa = t.makeMessageType("aiserver.v1.FinishGrokBotAgentFileUploadRequest", () => [{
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
  Lwa = t.makeMessageType("aiserver.v1.FinishGrokBotAgentFileUploadResponse", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: Bie
  }]),
  Gwa = t.makeMessageType("aiserver.v1.ListGrokBotAgentFilesRequest", () => [{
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
  xwa = t.makeMessageType("aiserver.v1.ListGrokBotAgentFilesResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: Bie,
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
  Bwa = t.makeMessageType("aiserver.v1.DeleteGrokBotAgentFileRequest", () => [{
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
  Fwa = t.makeMessageType("aiserver.v1.DeleteGrokBotAgentFileResponse", []),
  qwa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateForOperatorInternalRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Hwa = t.makeMessageType("aiserver.v1.SetGrokBotTemplateCreatorAttributionInternalRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "creator_attribution",
    kind: "enum",
    T: t.getEnumType(hie),
    opt: !0
  }]),
  Fie = t.makeMessageType("aiserver.v1.GrokBotTemplateOperatorView", () => [{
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
    T: t.getEnumType(hie),
    opt: !0
  }, {
    no: 6,
    name: "public_byline",
    kind: "scalar",
    T: 9
  }]),
  Zm = t.makeMessageType("aiserver.v1.GrokBotTemplate", () => [{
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
    T: t.getEnumType(OC)
  }, {
    no: 14,
    name: "owner_type",
    kind: "enum",
    T: t.getEnumType(uOa)
  }, {
    no: 15,
    name: "image_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Vwa = t.makeMessageType("aiserver.v1.CreateGrokBotTemplateRequest", () => [{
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
    T: t.getEnumType(OC),
    opt: !0
  }]),
  Wwa = t.makeMessageType("aiserver.v1.CreateGrokBotTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: Zm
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
  Kwa = t.makeMessageType("aiserver.v1.ListGrokBotTemplatesRequest", []),
  $wa = t.makeMessageType("aiserver.v1.ListGrokBotTemplatesResponse", () => [{
    no: 1,
    name: "templates",
    kind: "message",
    T: Zm,
    repeated: !0
  }, {
    no: 2,
    name: "export_policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zwa = t.makeMessageType("aiserver.v1.DeleteGrokBotTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Ywa = t.makeMessageType("aiserver.v1.DeleteGrokBotTemplateResponse", []),
  jwa = t.makeMessageType("aiserver.v1.SetGrokBotTemplateVisibilityRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(OC)
  }]),
  Xwa = t.makeMessageType("aiserver.v1.SetGrokBotTemplateVisibilityResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: Zm
  }]),
  Jwa = t.makeMessageType("aiserver.v1.ActivateGrokBotTemplateVersionRequest", () => [{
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
  Qwa = t.makeMessageType("aiserver.v1.ActivateGrokBotTemplateVersionResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: Zm
  }]),
  Zwa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateVersionRequest", () => [{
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
  eLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateVersionResponse", () => [{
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
    T: t.getEnumType(OC)
  }]),
  nLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateForSourceAgentRequest", () => [{
    no: 1,
    name: "source_agent_id",
    kind: "scalar",
    T: 9
  }]),
  aLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateForSourceAgentResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: Zm,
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
  tLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateExportPolicyRequest", []),
  rLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateExportPolicyResponse", () => [{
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
  sLa = t.makeMessageType("aiserver.v1.GetPublicGrokBotTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  oLa = t.makeMessageType("aiserver.v1.GetPublicGrokBotTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: Zm
  }, {
    no: 2,
    name: "owner_display_name",
    kind: "scalar",
    T: 9
  }]),
  iLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateImportDetailsRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  lLa = t.makeMessageType("aiserver.v1.GetGrokBotTemplateImportDetailsResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: Zm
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
  mLa = t.makeMessageType("aiserver.v1.CreateGrokBotAgentFromTemplateRequest", () => [{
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
    T: t.getEnumType(pOa),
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
    T: t.getEnumType(_Oa),
    opt: !0
  }]),
  cLa = t.makeMessageType("aiserver.v1.CreateGrokBotAgentFromTemplateResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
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
  dLa = t.makeMessageType("aiserver.v1.SendGrokBotUserMessageRequest", () => [{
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
    T: t.getEnumType(TOa)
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
    T: t.getEnumType(gOa)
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
    T: t.getEnumType(kOa)
  }]),
  wt = t.makeMessageType("aiserver.v1.GrokBotHarnessRefusal", () => [{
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
  uLa = t.makeMessageType("aiserver.v1.SendGrokBotUserMessageResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(vOa)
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
    T: t.getEnumType(fie)
  }, {
    no: 5,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  pLa = t.makeMessageType("aiserver.v1.GetGrokBotSendStatusRequest", () => [{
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
  _La = t.makeMessageType("aiserver.v1.StartGrokBotImagePrecaptionRequest", () => [{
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
  TLa = t.makeMessageType("aiserver.v1.StartGrokBotImagePrecaptionResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(hOa)
  }, {
    no: 2,
    name: "content_sha256",
    kind: "scalar",
    T: 9
  }]),
  gLa = t.makeMessageType("aiserver.v1.GetGrokBotCloudAgentWatchersRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  kLa = t.makeMessageType("aiserver.v1.GrokBotCloudAgentWatcher", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(fOa)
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
  vLa = t.makeMessageType("aiserver.v1.GetGrokBotCloudAgentWatchersResponse", () => [{
    no: 1,
    name: "watchers",
    kind: "message",
    T: kLa,
    repeated: !0
  }]),
  hLa = t.makeMessageType("aiserver.v1.GetGrokBotSendStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(EOa)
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
  fLa = t.makeMessageType("aiserver.v1.InterruptGrokBotAgentRunRequest", () => [{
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
  ELa = t.makeMessageType("aiserver.v1.InterruptGrokBotAgentRunResponse", () => [{
    no: 1,
    name: "had_active_run",
    kind: "scalar",
    T: 8
  }]),
  RLa = t.makeMessageType("aiserver.v1.StartFreshGrokBotConversationRequest", () => [{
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
  SLa = t.makeMessageType("aiserver.v1.StartFreshGrokBotConversationResponse", []),
  yLa = t.makeMessageType("aiserver.v1.RollBackGrokBotConversationRequest", () => [{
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
  CLa = t.makeMessageType("aiserver.v1.RollBackGrokBotConversationResponse", []),
  ILa = t.makeMessageType("aiserver.v1.RespondGrokBotWidgetRequest", () => [{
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
  ALa = t.makeMessageType("aiserver.v1.RespondGrokBotWidgetResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  NLa = t.makeMessageType("aiserver.v1.SubmitGrokBotSecretRequest", () => [{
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
  MLa = t.makeMessageType("aiserver.v1.SubmitGrokBotSecretResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  OLa = t.makeMessageType("aiserver.v1.ResolveGrokBotCredentialRequestRequest", () => [{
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
    T: t.getEnumType(ROa)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  PLa = t.makeMessageType("aiserver.v1.ResolveGrokBotCredentialRequestResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  bLa = t.makeMessageType("aiserver.v1.DismissGrokBotWidgetRequest", () => [{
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