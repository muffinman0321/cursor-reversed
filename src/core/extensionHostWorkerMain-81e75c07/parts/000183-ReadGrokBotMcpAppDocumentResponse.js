ReadGrokBotMcpAppDocumentResponse = proto3.makeMessageType("aiserver.v1.ReadGrokBotMcpAppDocumentResponse", () => [{
    no: 1,
    name: "html",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "meta_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UploadGrokBotAgentAttachmentChunkRequest = proto3.makeMessageType("aiserver.v1.UploadGrokBotAgentAttachmentChunkRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "offset",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "total_size",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 7,
    name: "sha256_hex",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UploadGrokBotAgentAttachmentChunkResponse = proto3.makeMessageType("aiserver.v1.UploadGrokBotAgentAttachmentChunkResponse", () => [{
    no: 1,
    name: "received_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotAttachmentUploadRequestTarget = proto3.makeMessageType("aiserver.v1.GrokBotAttachmentUploadRequestTarget", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  BeginGrokBotAttachmentUploadRequest = proto3.makeMessageType("aiserver.v1.BeginGrokBotAttachmentUploadRequest", () => [{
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
  }, {
    no: 3,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "supports_store_attachment_refs",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "supports_multipart",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "sha256_hex",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BeginGrokBotAttachmentUploadResponse = proto3.makeMessageType("aiserver.v1.BeginGrokBotAttachmentUploadResponse", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAttachmentUploadMode)
  }, {
    no: 2,
    name: "use_box_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "refusal",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAttachmentUploadRefusal)
  }, {
    no: 4,
    name: "limit_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "session_expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "put",
    kind: "message",
    T: GrokBotAttachmentUploadRequestTarget
  }, {
    no: 8,
    name: "part_size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "part_count",
    kind: "scalar",
    T: 13
  }]),
  GrokBotAttachmentUploadPartChecksum = proto3.makeMessageType("aiserver.v1.GrokBotAttachmentUploadPartChecksum", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "checksum_sha256",
    kind: "scalar",
    T: 12
  }]),
  GrokBotAttachmentUploadPart = proto3.makeMessageType("aiserver.v1.GrokBotAttachmentUploadPart", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "offset_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "target",
    kind: "message",
    T: GrokBotAttachmentUploadRequestTarget
  }]),
  PresignGrokBotAttachmentUploadPartsRequest = proto3.makeMessageType("aiserver.v1.PresignGrokBotAttachmentUploadPartsRequest", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: GrokBotAttachmentUploadPartChecksum,
    repeated: !0
  }]),
  PresignGrokBotAttachmentUploadPartsResponse = proto3.makeMessageType("aiserver.v1.PresignGrokBotAttachmentUploadPartsResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAttachmentUploadRefusal)
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: GrokBotAttachmentUploadPart,
    repeated: !0
  }, {
    no: 3,
    name: "put",
    kind: "message",
    T: GrokBotAttachmentUploadRequestTarget
  }]),
  CompleteGrokBotAttachmentUploadRequest = proto3.makeMessageType("aiserver.v1.CompleteGrokBotAttachmentUploadRequest", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }]),
  CompleteGrokBotAttachmentUploadResponse = proto3.makeMessageType("aiserver.v1.CompleteGrokBotAttachmentUploadResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAttachmentUploadRefusal)
  }, {
    no: 2,
    name: "limit_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "alias",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "content_type",
    kind: "scalar",
    T: 9
  }]),
  AbortGrokBotAttachmentUploadRequest = proto3.makeMessageType("aiserver.v1.AbortGrokBotAttachmentUploadRequest", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }]),
  AbortGrokBotAttachmentUploadResponse = proto3.makeMessageType("aiserver.v1.AbortGrokBotAttachmentUploadResponse", []),
  GrokBotComputerAction = proto3.makeMessageType("aiserver.v1.GrokBotComputerAction", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "x",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "y",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "button",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "at_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotTranscriptWatchComputerActions = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchComputerActions", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: GrokBotComputerAction,
    repeated: !0
  }]),
  GrokBotTranscriptWatchAgentStateChanged = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchAgentStateChanged", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "families",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "changed_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotTranscriptWatchTurnFailed = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchTurnFailed", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "turn_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "code",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTurnFailureCode)
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "failed_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "error_details",
    kind: "message",
    T: ErrorDetails,
    opt: !0
  }, {
    no: 8,
    name: "account",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTurnFailureAccount)
  }]),
  GrokBotTranscriptWatchRosterChanged = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchRosterChanged", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(GrokBotRosterChangeKind)
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "changed_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "agent",
    kind: "message",
    T: GrokBotAgent,
    opt: !0
  }, {
    no: 5,
    name: "changed_fields",
    kind: "enum",
    T: proto3.getEnumType(GrokBotUserSettingsField),
    repeated: !0
  }]),
  ReportGrokBotClientPresenceRequest = proto3.makeMessageType("aiserver.v1.ReportGrokBotClientPresenceRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "viewing",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "surface",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "trigger",
    kind: "enum",
    T: proto3.getEnumType(GrokBotClientPresenceTrigger)
  }, {
    no: 5,
    name: "intent",
    kind: "enum",
    T: proto3.getEnumType(GrokBotBoxIntent),
    opt: !0
  }]),
  ReportGrokBotClientPresenceResponse = proto3.makeMessageType("aiserver.v1.ReportGrokBotClientPresenceResponse", () => [{
    no: 1,
    name: "presence_ttl_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "intent_action",
    kind: "enum",
    T: proto3.getEnumType(GrokBotBoxIntentAction),
    opt: !0
  }, {
    no: 3,
    name: "intent_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReportGrokBotDesktopActivityRequest = proto3.makeMessageType("aiserver.v1.ReportGrokBotDesktopActivityRequest", () => [{
    no: 1,
    name: "install_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "active",
    kind: "scalar",
    T: 8
  }]),
  ReportGrokBotDesktopActivityResponse = proto3.makeMessageType("aiserver.v1.ReportGrokBotDesktopActivityResponse", () => [{
    no: 1,
    name: "lease_ms",
    kind: "scalar",
    T: 3
  }]),
  ReportGrokBotNotificationPermissionRequest = proto3.makeMessageType("aiserver.v1.ReportGrokBotNotificationPermissionRequest", () => [{
    no: 1,
    name: "platform",
    kind: "enum",
    T: proto3.getEnumType(GrokBotNotificationPlatform)
  }, {
    no: 2,
    name: "device_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "os_permission",
    kind: "enum",
    T: proto3.getEnumType(GrokBotNotificationOsPermission)
  }, {
    no: 4,
    name: "os_setting",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "alert_setting",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "can_ask_again",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "in_app_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ReportGrokBotNotificationPermissionResponse = proto3.makeMessageType("aiserver.v1.ReportGrokBotNotificationPermissionResponse", []),
  GrokBotBoxState = proto3.makeMessageType("aiserver.v1.GrokBotBoxState", () => [{
    no: 1,
    name: "run_state",
    kind: "enum",
    T: proto3.getEnumType(SandBoxRunState)
  }, {
    no: 2,
    name: "recreate_in_flight",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "image_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "host_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "host_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "disk_pressure",
    kind: "enum",
    T: proto3.getEnumType(GrokBotBoxDiskPressureLevel)
  }, {
    no: 7,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotTranscriptWatchBoxState = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchBoxState", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: GrokBotBoxState
  }, {
    no: 2,
    name: "snapshot",
    kind: "scalar",
    T: 8
  }]),
  GrokBotTranscriptWatchPageTitleChanged = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchPageTitleChanged", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9,
    oneof: "page"
  }, {
    no: 3,
    name: "document_id",
    kind: "scalar",
    T: 9,
    oneof: "page"
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "changed_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ReportSandBoxHostStateRequest = proto3.makeMessageType("aiserver.v1.ReportSandBoxHostStateRequest", () => [{
    no: 1,
    name: "disk_pressure",
    kind: "enum",
    T: proto3.getEnumType(GrokBotBoxDiskPressureLevel),
    opt: !0
  }, {
    no: 2,
    name: "host_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "host_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ReportSandBoxHostStateResponse = proto3.makeMessageType("aiserver.v1.ReportSandBoxHostStateResponse", []),
  ListGrokBotAgentAutomationsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentAutomationsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotAgentAutomation = proto3.makeMessageType("aiserver.v1.GrokBotAgentAutomation", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "record_json",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentAutomationsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentAutomationsResponse", () => [{
    no: 1,
    name: "automations",
    kind: "message",
    T: GrokBotAgentAutomation,
    repeated: !0
  }]),
  ListGrokBotAccountAutomationsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAccountAutomationsRequest", () => [{
    no: 1,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotAccountAutomationGroup = proto3.makeMessageType("aiserver.v1.GrokBotAccountAutomationGroup", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automations",
    kind: "message",
    T: GrokBotAgentAutomation,
    repeated: !0
  }, {
    no: 3,
    name: "unavailable",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "read_individually",
    kind: "scalar",
    T: 8
  }]),
  ListGrokBotAccountAutomationsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAccountAutomationsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: GrokBotAccountAutomationGroup,
    repeated: !0
  }]),
  GrokBotAgentTask = proto3.makeMessageType("aiserver.v1.GrokBotAgentTask", () => [{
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
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "unread_entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "unread_preview",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "unread_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 9,
    name: "pinned_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  ListGrokBotAgentTasksRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentTasksRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_recently_done",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ListGrokBotAgentTasksResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentTasksResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotAgentTask,
    repeated: !0
  }]),
  GrokBotRunningSubagent = proto3.makeMessageType("aiserver.v1.GrokBotRunningSubagent", () => [{
    no: 1,
    name: "subagent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subagent_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "started_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ListGrokBotSubagentsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotSubagentsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotSubagentsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotSubagentsResponse", () => [{
    no: 1,
    name: "subagents",
    kind: "message",
    T: GrokBotRunningSubagent,
    repeated: !0
  }]),
  MarkGrokBotAgentTaskDoneRequest = proto3.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskDoneRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_id",
    kind: "scalar",
    T: 9
  }]),
  MarkGrokBotAgentTaskDoneResponse = proto3.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskDoneResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotAgentTask,
    repeated: !0
  }]),
  MarkGrokBotAgentTaskReadRequest = proto3.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskReadRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }]),
  MarkGrokBotAgentTaskReadResponse = proto3.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskReadResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotAgentTask,
    repeated: !0
  }]),
  SetGrokBotAgentTaskPinnedRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentTaskPinnedRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pinned",
    kind: "scalar",
    T: 8
  }]),
  SetGrokBotAgentTaskPinnedResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentTaskPinnedResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotAgentTask,
    repeated: !0
  }]),
  ListGrokBotAgentTodosRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentTodosRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentTodosResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentTodosResponse", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: TodoItem2,
    repeated: !0
  }]),
  ListGrokBotLibraryDocsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotLibraryDocsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotLibraryDoc = proto3.makeMessageType("aiserver.v1.GrokBotLibraryDoc", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_by_bot",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "last_action",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "first_touched_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "last_touched_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "kind",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotLibraryDocsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotLibraryDocsResponse", () => [{
    no: 1,
    name: "docs",
    kind: "message",
    T: GrokBotLibraryDoc,
    repeated: !0
  }]),
  GrokBotTask = proto3.makeMessageType("aiserver.v1.GrokBotTask", () => [{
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
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTaskState)
  }, {
    no: 4,
    name: "note",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "done_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "seen_done_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotTaskListMessage = proto3.makeMessageType("aiserver.v1.GrokBotTaskListMessage", () => [{
    no: 1,
    name: "is_user",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  GrokBotTaskListFinishedWork = proto3.makeMessageType("aiserver.v1.GrokBotTaskListFinishedWork", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_failed",
    kind: "scalar",
    T: 8
  }]),
  KeepGrokBotTaskListRequest = proto3.makeMessageType("aiserver.v1.KeepGrokBotTaskListRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: GrokBotTaskListMessage,
    repeated: !0
  }, {
    no: 3,
    name: "is_awaiting_user",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "has_background_work",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "turn_end",
    kind: "enum",
    T: proto3.getEnumType(GrokBotTaskListTurnEnd)
  }, {
    no: 6,
    name: "finished_work",
    kind: "message",
    T: GrokBotTaskListFinishedWork,
    repeated: !0
  }]),
  KeepGrokBotTaskListResponse = proto3.makeMessageType("aiserver.v1.KeepGrokBotTaskListResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotTask,
    repeated: !0
  }]),
  ListGrokBotTasksRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotTasksRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotTasksResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotTasksResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotTask,
    repeated: !0
  }]),
  DismissGrokBotTaskRequest = proto3.makeMessageType("aiserver.v1.DismissGrokBotTaskRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "task_id",
    kind: "scalar",
    T: 9
  }]),
  DismissGrokBotTaskResponse = proto3.makeMessageType("aiserver.v1.DismissGrokBotTaskResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotTask,
    repeated: !0
  }]),
  MarkGrokBotTasksSeenRequest = proto3.makeMessageType("aiserver.v1.MarkGrokBotTasksSeenRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "task_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  MarkGrokBotTasksSeenResponse = proto3.makeMessageType("aiserver.v1.MarkGrokBotTasksSeenResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: GrokBotTask,
    repeated: !0
  }]),
  SetGrokBotAgentAutomationEnabledRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentAutomationEnabledRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SetGrokBotAgentAutomationEnabledResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentAutomationEnabledResponse", () => [{
    no: 1,
    name: "automations",
    kind: "message",
    T: GrokBotAgentAutomation,
    repeated: !0
  }]),
  DeleteGrokBotAgentAutomationRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotAgentAutomationRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeleteGrokBotAgentAutomationResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotAgentAutomationResponse", () => [{
    no: 1,
    name: "automations",
    kind: "message",
    T: GrokBotAgentAutomation,
    repeated: !0
  }]),
  ListGrokBotAgentSkillsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentSkillsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotAgentSkill = proto3.makeMessageType("aiserver.v1.GrokBotAgentSkill", () => [{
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
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentSkillsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentSkillsResponse", () => [{
    no: 1,
    name: "skills",
    kind: "message",
    T: GrokBotAgentSkill,
    repeated: !0
  }]),
  GrokBotUserMcpServerSettings = proto3.makeMessageType("aiserver.v1.GrokBotUserMcpServerSettings", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "disabled_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotUserAutoReviewInstructions = proto3.makeMessageType("aiserver.v1.GrokBotUserAutoReviewInstructions", () => [{
    no: 1,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotUserMcpSettings = proto3.makeMessageType("aiserver.v1.GrokBotUserMcpSettings", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: GrokBotUserMcpServerSettings,
    repeated: !0
  }, {
    no: 2,
    name: "custom_instructions_by_name",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "user_time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "user_time_zone_override",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "auto_review_instructions",
    kind: "message",
    T: GrokBotUserAutoReviewInstructions,
    opt: !0
  }]),
  GetGrokBotUserMcpSettingsRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotUserMcpSettingsRequest", []),
  GetGrokBotUserMcpSettingsResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotUserMcpSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: GrokBotUserMcpSettings
  }]),
  SetGrokBotUserMcpSettingsRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotUserMcpSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: GrokBotUserMcpSettings
  }, {
    no: 2,
    name: "keep_disabled_tools",
    kind: "scalar",
    T: 8
  }]),
  SetGrokBotUserMcpSettingsResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotUserMcpSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: GrokBotUserMcpSettings
  }]),
  GrokBotPinnedAgents = proto3.makeMessageType("aiserver.v1.GrokBotPinnedAgents", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotSidebarSection = proto3.makeMessageType("aiserver.v1.GrokBotSidebarSection", () => [{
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
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotSidebarSections = proto3.makeMessageType("aiserver.v1.GrokBotSidebarSections", () => [{
    no: 1,
    name: "sections",
    kind: "message",
    T: GrokBotSidebarSection,
    repeated: !0
  }]),
  GrokBotUserRuntimeSettings = proto3.makeMessageType("aiserver.v1.GrokBotUserRuntimeSettings", () => [{
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "pinned_agents",
    kind: "message",
    T: GrokBotPinnedAgents,
    opt: !0
  }, {
    no: 7,
    name: "sidebar_sections",
    kind: "message",
    T: GrokBotSidebarSections,
    opt: !0
  }, {
    no: 8,
    name: "has_seen_onboarding",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "main_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 11,
    name: "auto_review_instructions",
    kind: "message",
    T: GrokBotUserAutoReviewInstructions,
    opt: !0
  }, {
    no: 12,
    name: "email_provider",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailProvider)
  }, {
    no: 13,
    name: "x_tool_access",
    kind: "enum",
    T: proto3.getEnumType(GrokBotXToolAccess)
  }, {
    no: 14,
    name: "tool_permissions",
    kind: "message",
    T: GrokBotToolPermissions,
    opt: !0
  }]),
  GrokBotToolPermissionPolicy = proto3.makeMessageType("aiserver.v1.GrokBotToolPermissionPolicy", () => [{
    no: 1,
    name: "tools",
    kind: "map",
    K: 9,
    V: {
      kind: "enum",
      T: proto3.getEnumType(GrokBotToolPermission)
    }
  }, {
    no: 2,
    name: "reads",
    kind: "enum",
    T: proto3.getEnumType(GrokBotToolPermission)
  }, {
    no: 3,
    name: "writes",
    kind: "enum",
    T: proto3.getEnumType(GrokBotToolPermission)
  }]),
  GrokBotMcpServerToolPermissions = proto3.makeMessageType("aiserver.v1.GrokBotMcpServerToolPermissions", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "disabled_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: GrokBotToolPermissionPolicy
  }]),
  GetGrokBotMcpToolPermissionsRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotMcpToolPermissionsRequest", []),
  GetGrokBotMcpToolPermissionsResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotMcpToolPermissionsResponse", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: GrokBotMcpServerToolPermissions,
    repeated: !0
  }]),
  SetGrokBotMcpToolPermissionsRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotMcpToolPermissionsRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tools",
    kind: "map",
    K: 9,
    V: {
      kind: "enum",
      T: proto3.getEnumType(GrokBotToolPermission)
    }
  }, {
    no: 3,
    name: "reads",
    kind: "enum",
    T: proto3.getEnumType(GrokBotToolPermission),
    opt: !0
  }, {
    no: 4,
    name: "writes",
    kind: "enum",
    T: proto3.getEnumType(GrokBotToolPermission),
    opt: !0
  }]),
  SetGrokBotMcpToolPermissionsResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotMcpToolPermissionsResponse", () => [{
    no: 1,
    name: "server",
    kind: "message",
    T: GrokBotMcpServerToolPermissions
  }]),
  GrokBotToolPermissions = proto3.makeMessageType("aiserver.v1.GrokBotToolPermissions", () => [{
    no: 1,
    name: "scopes",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: GrokBotToolPermissionPolicy
    }
  }]),
  GetGrokBotUserRuntimeSettingsRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotUserRuntimeSettingsRequest", []),
  GetGrokBotUserRuntimeSettingsResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotUserRuntimeSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: GrokBotUserRuntimeSettings
  }]),
  UpdateGrokBotUserRuntimeSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotUserRuntimeSettingsRequest", () => [{
    no: 5,
    name: "pinned_agents",
    kind: "message",
    T: GrokBotPinnedAgents,
    opt: !0
  }, {
    no: 6,
    name: "sidebar_sections",
    kind: "message",
    T: GrokBotSidebarSections,
    opt: !0
  }, {
    no: 7,
    name: "has_seen_onboarding",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "auto_review_instructions",
    kind: "message",
    T: GrokBotUserAutoReviewInstructions,
    opt: !0
  }, {
    no: 9,
    name: "x_tool_access",
    kind: "enum",
    T: proto3.getEnumType(GrokBotXToolAccess),
    opt: !0
  }]),
  UpdateGrokBotUserRuntimeSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokBotUserRuntimeSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: GrokBotUserRuntimeSettings
  }]),
  SetGrokBotMainAgentRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotMainAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  SetGrokBotMainAgentResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotMainAgentResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: GrokBotUserRuntimeSettings
  }]),
  EnsureGrokBotDefaultMainAgentRequest = proto3.makeMessageType("aiserver.v1.EnsureGrokBotDefaultMainAgentRequest", []),
  EnsureGrokBotDefaultMainAgentResponse = proto3.makeMessageType("aiserver.v1.EnsureGrokBotDefaultMainAgentResponse", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(EnsureGrokBotDefaultMainAgentResponse_Outcome)
  }]),
  EnsureGrokBotDefaultMainAgentResponse_Outcome = proto3.makeEnum("aiserver.v1.EnsureGrokBotDefaultMainAgentResponse.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "OUTCOME_PRESENT",
    localName: "PRESENT"
  }, {
    no: 3,
    name: "OUTCOME_HAS_MAIN_AGENT",
    localName: "HAS_MAIN_AGENT"
  }, {
    no: 4,
    name: "OUTCOME_TOMBSTONED",
    localName: "TOMBSTONED"
  }, {
    no: 5,
    name: "OUTCOME_PINNED_FULL",
    localName: "PINNED_FULL"
  }, {
    no: 6,
    name: "OUTCOME_BUSY",
    localName: "BUSY"
  }]),
  MarkGrokBotTermsSeenRequest = proto3.makeMessageType("aiserver.v1.MarkGrokBotTermsSeenRequest", []),
  MarkGrokBotTermsSeenResponse = proto3.makeMessageType("aiserver.v1.MarkGrokBotTermsSeenResponse", () => [{
    no: 1,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GetGrokBotTermsSeenRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotTermsSeenRequest", []),
  GetGrokBotTermsSeenResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotTermsSeenResponse", () => [{
    no: 1,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  GrokBotTranscriptWatchFrame = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchFrame", () => [{
    no: 1,
    name: "connected",
    kind: "message",
    T: GrokBotTranscriptWatchConnected,
    oneof: "frame"
  }, {
    no: 2,
    name: "rows",
    kind: "message",
    T: GrokBotTranscriptWatchRows,
    oneof: "frame"
  }, {
    no: 3,
    name: "cleared",
    kind: "message",
    T: GrokBotTranscriptWatchCleared,
    oneof: "frame"
  }, {
    no: 4,
    name: "cursor_too_old",
    kind: "message",
    T: GrokBotTranscriptWatchCursorTooOld,
    oneof: "frame"
  }, {
    no: 5,
    name: "heartbeat",
    kind: "message",
    T: GrokBotTranscriptWatchHeartbeat,
    oneof: "frame"
  }, {
    no: 6,
    name: "agent_state",
    kind: "message",
    T: GrokBotTranscriptWatchAgentState,
    oneof: "frame"
  }, {
    no: 7,
    name: "computer_actions",
    kind: "message",
    T: GrokBotTranscriptWatchComputerActions,
    oneof: "frame"
  }, {
    no: 8,
    name: "agent_state_changed",
    kind: "message",
    T: GrokBotTranscriptWatchAgentStateChanged,
    oneof: "frame"
  }, {
    no: 9,
    name: "turn_failed",
    kind: "message",
    T: GrokBotTranscriptWatchTurnFailed,
    oneof: "frame"
  }, {
    no: 10,
    name: "roster_changed",
    kind: "message",
    T: GrokBotTranscriptWatchRosterChanged,
    oneof: "frame"
  }, {
    no: 11,
    name: "box_state",
    kind: "message",
    T: GrokBotTranscriptWatchBoxState,
    oneof: "frame"
  }, {
    no: 12,
    name: "page_title_changed",
    kind: "message",
    T: GrokBotTranscriptWatchPageTitleChanged,
    oneof: "frame"
  }])