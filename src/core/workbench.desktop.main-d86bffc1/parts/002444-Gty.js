Gty = S.makeMessageType("aiserver.v1.ListGrokBotEmailInboxesRequest", []),
  jty = S.makeMessageType("aiserver.v1.ListGrokBotEmailInboxesResponse", () => [{
    no: 1,
    name: "inboxes",
    kind: "message",
    T: R8p,
    repeated: !0
  }]),
  Vty = S.makeMessageType("aiserver.v1.CheckGrokBotEmailAddressAvailabilityRequest", () => [{
    no: 1,
    name: "usernames",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  qty = S.makeMessageType("aiserver.v1.GrokBotEmailAddressAvailabilityResult", () => [{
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
    T: S.getEnumType(uXb)
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  zty = S.makeMessageType("aiserver.v1.CheckGrokBotEmailAddressAvailabilityResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: qty,
    repeated: !0
  }]),
  Kty = S.makeMessageType("aiserver.v1.DeleteGrokBotEmailInboxRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  Yty = S.makeMessageType("aiserver.v1.DeleteGrokBotEmailInboxResponse", []),
  Xty = S.makeMessageType("aiserver.v1.SendGrokBotEmailRequest", () => [{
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
    T: Sxt,
    repeated: !0
  }, {
    no: 11,
    name: "unsolicited",
    kind: "scalar",
    T: 8
  }]),
  Zty = S.makeMessageType("aiserver.v1.SendGrokBotEmailResponse", () => [{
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
    T: Qty,
    repeated: !0
  }]),
  Qty = S.makeMessageType("aiserver.v1.GrokBotEmailSuppressedRecipient", () => [{
    no: 1,
    name: "address",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: S.getEnumType(dXb)
  }]),
  Sxt = S.makeMessageType("aiserver.v1.GrokBotEmailAddress", () => [{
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
  Jty = S.makeMessageType("aiserver.v1.SearchGrokBotEmailThreadsRequest", () => [{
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
    T: S.getEnumType(hXb)
  }]),
  eny = S.makeMessageType("aiserver.v1.GrokBotEmailMatchingMessage", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "from",
    kind: "message",
    T: Sxt
  }, {
    no: 3,
    name: "occurred_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "direction",
    kind: "enum",
    T: S.getEnumType(d8p)
  }, {
    no: 5,
    name: "snippet",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  tny = S.makeMessageType("aiserver.v1.GrokBotEmailThreadSummary", () => [{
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
    T: Sxt,
    repeated: !0
  }, {
    no: 6,
    name: "matching_messages",
    kind: "message",
    T: eny,
    repeated: !0
  }]),
  nny = S.makeMessageType("aiserver.v1.SearchGrokBotEmailThreadsResponse", () => [{
    no: 1,
    name: "threads",
    kind: "message",
    T: tny,
    repeated: !0
  }]),
  iny = S.makeMessageType("aiserver.v1.ReadGrokBotEmailThreadRequest", () => [{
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
  M8p = S.makeMessageType("aiserver.v1.GrokBotEmailAttachmentSummary", () => [{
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
  rny = S.makeMessageType("aiserver.v1.GrokBotEmailThreadMessage", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: S.getEnumType(d8p)
  }, {
    no: 3,
    name: "from",
    kind: "message",
    T: Sxt
  }, {
    no: 4,
    name: "to",
    kind: "message",
    T: Sxt,
    repeated: !0
  }, {
    no: 5,
    name: "cc",
    kind: "message",
    T: Sxt,
    repeated: !0
  }, {
    no: 6,
    name: "reply_to",
    kind: "message",
    T: Sxt,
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
    T: S.getEnumType(pXb)
  }, {
    no: 14,
    name: "attachments",
    kind: "message",
    T: M8p,
    repeated: !0
  }, {
    no: 15,
    name: "sender_is_owner",
    kind: "scalar",
    T: 8
  }]),
  sny = S.makeMessageType("aiserver.v1.ReadGrokBotEmailThreadResponse", () => [{
    no: 1,
    name: "messages",
    kind: "message",
    T: rny,
    repeated: !0
  }, {
    no: 2,
    name: "truncated_older_count",
    kind: "scalar",
    T: 5
  }]),
  ony = S.makeMessageType("aiserver.v1.ReadGrokBotEmailAttachmentRequest", () => [{
    no: 1,
    name: "attachment_id",
    kind: "scalar",
    T: 9
  }]),
  any = S.makeMessageType("aiserver.v1.GrokBotEmailAttachmentText", () => [{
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
  cny = S.makeMessageType("aiserver.v1.ReadGrokBotEmailAttachmentResponse", () => [{
    no: 1,
    name: "attachment",
    kind: "message",
    T: M8p
  }, {
    no: 2,
    name: "text",
    kind: "message",
    T: any,
    oneof: "content"
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12,
    oneof: "content"
  }]),
  xot = S.makeMessageType("aiserver.v1.GrokBotAgentMarketplace", () => [{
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
  lny = S.makeMessageType("aiserver.v1.GetGrokBotAgentPluginsRequest", () => [{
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
  kxt = S.makeMessageType("aiserver.v1.GrokBotAgentPlugin", () => [{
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
    T: bbr,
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
    T: S.getEnumType(mXb)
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
  bbr = S.makeMessageType("aiserver.v1.GrokBotAgentPluginSkill", () => [{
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
  uny = S.makeMessageType("aiserver.v1.GetGrokBotAgentPluginsResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot,
    opt: !0
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: kxt,
    repeated: !0
  }]),
  dny = S.makeMessageType("aiserver.v1.GrokBotAgentPluginEntry", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3,
    oneof: "source"
  }, {
    no: 2,
    name: "inline",
    kind: "message",
    T: hny,
    oneof: "source"
  }, {
    no: 3,
    name: "config_update",
    kind: "message",
    T: pny,
    oneof: "source"
  }]),
  hny = S.makeMessageType("aiserver.v1.GrokBotAgentInlinePlugin", () => [{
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
  pny = S.makeMessageType("aiserver.v1.GrokBotAgentPluginConfigUpdate", () => [{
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
  mny = S.makeMessageType("aiserver.v1.SetGrokBotAgentPluginsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: dny,
    repeated: !0
  }]),
  gny = S.makeMessageType("aiserver.v1.SetGrokBotAgentPluginsResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: kxt,
    repeated: !0
  }]),
  fny = S.makeMessageType("aiserver.v1.SetGrokBotAgentPluginVariablesRequest", () => [{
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
    T: rd
  }, {
    no: 4,
    name: "merge_with_stored",
    kind: "scalar",
    T: 8
  }]),
  vny = S.makeMessageType("aiserver.v1.SetGrokBotAgentPluginVariablesResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: kxt,
    repeated: !0
  }]),
  _ny = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentMarketplaceRequest", () => [{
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
  bny = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot
  }]),
  yny = S.makeMessageType("aiserver.v1.AddGrokBotAgentSkillRequest", () => [{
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
  Sny = S.makeMessageType("aiserver.v1.AddGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: kxt,
    repeated: !0
  }, {
    no: 3,
    name: "skill",
    kind: "message",
    T: bbr
  }]),
  kny = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentSkillRequest", () => [{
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
  wny = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: kxt,
    repeated: !0
  }, {
    no: 3,
    name: "skill",
    kind: "message",
    T: bbr
  }]),
  Cny = S.makeMessageType("aiserver.v1.RemoveGrokBotAgentSkillRequest", () => [{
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
  Tny = S.makeMessageType("aiserver.v1.RemoveGrokBotAgentSkillResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: xot
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: kxt,
    repeated: !0
  }]),
  Eny = S.makeMessageType("aiserver.v1.GrokBotTeamContextLearnedEntry", () => [{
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
  Iny = S.makeMessageType("aiserver.v1.GrokBotTeamContextSummary", () => [{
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
  xny = S.makeMessageType("aiserver.v1.GetGrokBotTeamContextSummaryRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Any = S.makeMessageType("aiserver.v1.GetGrokBotTeamContextSummaryResponse", () => [{
    no: 1,
    name: "summary",
    kind: "message",
    T: Iny,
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
    T: bbr,
    repeated: !0
  }, {
    no: 6,
    name: "learned",
    kind: "message",
    T: Eny,
    repeated: !0
  }, {
    no: 7,
    name: "memory_count",
    kind: "scalar",
    T: 13
  }]),
  ZJo = S.makeMessageType("aiserver.v1.GrokBotMemoryFact", () => [{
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
  Rny = S.makeMessageType("aiserver.v1.ListGrokBotUserBotMemoriesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Mny = S.makeMessageType("aiserver.v1.ListGrokBotUserBotMemoriesResponse", () => [{
    no: 1,
    name: "memories",
    kind: "message",
    T: ZJo,
    repeated: !0
  }]),
  Dny = S.makeMessageType("aiserver.v1.PromoteGrokBotMemoriesToTeamRequest", () => [{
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
  Pny = S.makeMessageType("aiserver.v1.PromoteGrokBotMemoriesToTeamResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: ZJo,
    repeated: !0
  }, {
    no: 2,
    name: "already_in_team",
    kind: "message",
    T: ZJo,
    repeated: !0
  }, {
    no: 3,
    name: "kept_private_count",
    kind: "scalar",
    T: 13
  }]),
  Lny = S.makeMessageType("aiserver.v1.GetGrokBotAgentPluginFileRequest", () => [{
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
  Nny = S.makeMessageType("aiserver.v1.GetGrokBotAgentPluginFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  D8p = S.makeMessageType("aiserver.v1.GrokBotAgentFile", () => [{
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
  Ony = S.makeMessageType("aiserver.v1.BeginGrokBotAgentFileUploadRequest", () => [{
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
  Fny = S.makeMessageType("aiserver.v1.BeginGrokBotAgentFileUploadResponse", () => [{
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
  Bny = S.makeMessageType("aiserver.v1.FinishGrokBotAgentFileUploadRequest", () => [{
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
  Uny = S.makeMessageType("aiserver.v1.FinishGrokBotAgentFileUploadResponse", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: D8p
  }]),
  $ny = S.makeMessageType("aiserver.v1.ListGrokBotAgentFilesRequest", () => [{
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
  Hny = S.makeMessageType("aiserver.v1.ListGrokBotAgentFilesResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: D8p,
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
  Wny = S.makeMessageType("aiserver.v1.DeleteGrokBotAgentFileRequest", () => [{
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
  Gny = S.makeMessageType("aiserver.v1.DeleteGrokBotAgentFileResponse", []),
  jny = S.makeMessageType("aiserver.v1.GetGrokBotTemplateForOperatorInternalRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Vny = S.makeMessageType("aiserver.v1.SetGrokBotTemplateCreatorAttributionInternalRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "creator_attribution",
    kind: "enum",
    T: S.getEnumType(h8p),
    opt: !0
  }]),
  P8p = S.makeMessageType("aiserver.v1.GrokBotTemplateOperatorView", () => [{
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
    T: S.getEnumType(h8p),
    opt: !0
  }, {
    no: 6,
    name: "public_byline",
    kind: "scalar",
    T: 9
  }]),
  wxt = S.makeMessageType("aiserver.v1.GrokBotTemplate", () => [{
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
    T: S.getEnumType(pbr)
  }, {
    no: 14,
    name: "owner_type",
    kind: "enum",
    T: S.getEnumType(gXb)
  }, {
    no: 15,
    name: "image_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  qny = S.makeMessageType("aiserver.v1.CreateGrokBotTemplateRequest", () => [{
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
    T: S.getEnumType(pbr),
    opt: !0
  }]),
  zny = S.makeMessageType("aiserver.v1.CreateGrokBotTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: wxt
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
  Kny = S.makeMessageType("aiserver.v1.ListGrokBotTemplatesRequest", []),
  Yny = S.makeMessageType("aiserver.v1.ListGrokBotTemplatesResponse", () => [{
    no: 1,
    name: "templates",
    kind: "message",
    T: wxt,
    repeated: !0
  }, {
    no: 2,
    name: "export_policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Xny = S.makeMessageType("aiserver.v1.DeleteGrokBotTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  Zny = S.makeMessageType("aiserver.v1.DeleteGrokBotTemplateResponse", []),
  Qny = S.makeMessageType("aiserver.v1.SetGrokBotTemplateVisibilityRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: S.getEnumType(pbr)
  }]),
  Jny = S.makeMessageType("aiserver.v1.SetGrokBotTemplateVisibilityResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: wxt
  }]),
  eiy = S.makeMessageType("aiserver.v1.ActivateGrokBotTemplateVersionRequest", () => [{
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
  tiy = S.makeMessageType("aiserver.v1.ActivateGrokBotTemplateVersionResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: wxt
  }]),
  niy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateVersionRequest", () => [{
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
  iiy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateVersionResponse", () => [{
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
    T: S.getEnumType(pbr)
  }]),
  riy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateForSourceAgentRequest", () => [{
    no: 1,
    name: "source_agent_id",
    kind: "scalar",
    T: 9
  }]),
  siy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateForSourceAgentResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: wxt,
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
  oiy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateExportPolicyRequest", []),
  aiy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateExportPolicyResponse", () => [{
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
  ciy = S.makeMessageType("aiserver.v1.GetPublicGrokBotTemplateRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  liy = S.makeMessageType("aiserver.v1.GetPublicGrokBotTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: wxt
  }, {
    no: 2,
    name: "owner_display_name",
    kind: "scalar",
    T: 9
  }]),
  uiy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateImportDetailsRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  diy = S.makeMessageType("aiserver.v1.GetGrokBotTemplateImportDetailsResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: wxt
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
  hiy = S.makeMessageType("aiserver.v1.CreateGrokBotAgentFromTemplateRequest", () => [{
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
    T: S.getEnumType(fXb),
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
    T: S.getEnumType(vXb),
    opt: !0
  }]),
  piy = S.makeMessageType("aiserver.v1.CreateGrokBotAgentFromTemplateResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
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
  miy = S.makeMessageType("aiserver.v1.SendGrokBotUserMessageRequest", () => [{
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
    T: S.getEnumType(_Xb)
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
    T: S.getEnumType(bXb)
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
    T: S.getEnumType(yXb)
  }]),
  Dne = S.makeMessageType("aiserver.v1.GrokBotHarnessRefusal", () => [{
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
  giy = S.makeMessageType("aiserver.v1.SendGrokBotUserMessageResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: S.getEnumType(SXb)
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
    T: S.getEnumType(p8p)
  }, {
    no: 5,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  fiy = S.makeMessageType("aiserver.v1.GetGrokBotSendStatusRequest", () => [{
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
  viy = S.makeMessageType("aiserver.v1.StartGrokBotImagePrecaptionRequest", () => [{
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
  _iy = S.makeMessageType("aiserver.v1.StartGrokBotImagePrecaptionResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(kXb)
  }, {
    no: 2,
    name: "content_sha256",
    kind: "scalar",
    T: 9
  }]),
  biy = S.makeMessageType("aiserver.v1.GetGrokBotCloudAgentWatchersRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  yiy = S.makeMessageType("aiserver.v1.GrokBotCloudAgentWatcher", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(wXb)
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
  Siy = S.makeMessageType("aiserver.v1.GetGrokBotCloudAgentWatchersResponse", () => [{
    no: 1,
    name: "watchers",
    kind: "message",
    T: yiy,
    repeated: !0
  }]),
  kiy = S.makeMessageType("aiserver.v1.GetGrokBotSendStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(CXb)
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
  wiy = S.makeMessageType("aiserver.v1.InterruptGrokBotAgentRunRequest", () => [{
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
  Ciy = S.makeMessageType("aiserver.v1.InterruptGrokBotAgentRunResponse", () => [{
    no: 1,
    name: "had_active_run",
    kind: "scalar",
    T: 8
  }]),
  Tiy = S.makeMessageType("aiserver.v1.StartFreshGrokBotConversationRequest", () => [{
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
  Eiy = S.makeMessageType("aiserver.v1.StartFreshGrokBotConversationResponse", []),
  Iiy = S.makeMessageType("aiserver.v1.RollBackGrokBotConversationRequest", () => [{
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
  xiy = S.makeMessageType("aiserver.v1.RollBackGrokBotConversationResponse", []),
  Aiy = S.makeMessageType("aiserver.v1.RespondGrokBotWidgetRequest", () => [{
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
  Riy = S.makeMessageType("aiserver.v1.RespondGrokBotWidgetResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Miy = S.makeMessageType("aiserver.v1.SubmitGrokBotSecretRequest", () => [{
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
  Diy = S.makeMessageType("aiserver.v1.SubmitGrokBotSecretResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Piy = S.makeMessageType("aiserver.v1.ResolveGrokBotCredentialRequestRequest", () => [{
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
    T: S.getEnumType(TXb)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  Liy = S.makeMessageType("aiserver.v1.ResolveGrokBotCredentialRequestResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }])