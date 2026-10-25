T(), T();
var Tee = t.makeEnum("aiserver.v1.SubAgent", [{
    no: 0,
    name: "SUB_AGENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SUB_AGENT_TERMINAL_AGENT",
    localName: "TERMINAL_AGENT"
  }, {
    no: 2,
    name: "SUB_AGENT_WEB_AGENT",
    localName: "WEB_AGENT"
  }, {
    no: 3,
    name: "SUB_AGENT_PROGRAMMER_AGENT",
    localName: "PROGRAMMER_AGENT"
  }]),
  QPn = t.makeMessageType("aiserver.v1.AutopilotResponse", () => [{
    no: 1,
    name: "action",
    kind: "message",
    T: ZPn,
    oneof: "response"
  }, {
    no: 2,
    name: "done",
    kind: "message",
    T: gee,
    oneof: "response"
  }, {
    no: 3,
    name: "stream_thought",
    kind: "message",
    T: Sbn,
    oneof: "response"
  }, {
    no: 4,
    name: "start_sub_agent",
    kind: "message",
    T: Rbn,
    oneof: "response"
  }, {
    no: 5,
    name: "done_sub_agent",
    kind: "message",
    T: Ebn,
    oneof: "response"
  }, {
    no: 10,
    name: "raw_response",
    kind: "message",
    T: ebn,
    oneof: "response"
  }, {
    no: 11,
    name: "paused",
    kind: "message",
    T: kbn,
    oneof: "response"
  }]),
  ZPn = t.makeMessageType("aiserver.v1.AutopilotActionResponse", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: gbn,
    oneof: "response"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: _bn,
    oneof: "response"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: ubn,
    oneof: "response"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: cbn,
    oneof: "response"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: lbn,
    oneof: "response"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: obn,
    oneof: "response"
  }]),
  ebn = t.makeMessageType("aiserver.v1.RawResponse", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  nbn = t.makeMessageType("aiserver.v1.AutopilotRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "working_directory",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "current_directory_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "related_files",
    kind: "message",
    T: abn,
    repeated: !0
  }, {
    no: 4,
    name: "action",
    kind: "message",
    T: tbn,
    oneof: "request"
  }, {
    no: 5,
    name: "start",
    kind: "message",
    T: hbn,
    oneof: "request"
  }, {
    no: 11,
    name: "pause",
    kind: "message",
    T: vbn,
    oneof: "request"
  }, {
    no: 6,
    name: "done",
    kind: "message",
    T: gee,
    oneof: "request"
  }, {
    no: 12,
    name: "continue",
    kind: "message",
    T: fbn,
    oneof: "request"
  }, {
    no: 10,
    name: "error",
    kind: "message",
    T: rbn,
    oneof: "request"
  }]),
  abn = t.makeMessageType("aiserver.v1.AutopilotFile", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  tbn = t.makeMessageType("aiserver.v1.AutopilotActionRequest", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: Tbn,
    oneof: "type"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: pbn,
    oneof: "type"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: dbn,
    oneof: "type"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: mbn,
    oneof: "type"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: ibn,
    oneof: "type"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: sbn,
    oneof: "type"
  }]),
  rbn = t.makeMessageType("aiserver.v1.AutopilotError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  sbn = t.makeMessageType("aiserver.v1.OpenFileRequest", () => [{
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  obn = t.makeMessageType("aiserver.v1.OpenFileResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  ibn = t.makeMessageType("aiserver.v1.FileEditRequest", () => [{
    no: 1,
    name: "diff",
    kind: "scalar",
    T: 9
  }]),
  lbn = t.makeMessageType("aiserver.v1.FileEditResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  mbn = t.makeMessageType("aiserver.v1.AskOracleRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  cbn = t.makeMessageType("aiserver.v1.AskOracleResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "original_sub_agent",
    kind: "enum",
    T: t.getEnumType(Tee)
  }]),
  dbn = t.makeMessageType("aiserver.v1.AskUserRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  ubn = t.makeMessageType("aiserver.v1.AskUserResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }]),
  pbn = t.makeMessageType("aiserver.v1.WebSearchRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  _bn = t.makeMessageType("aiserver.v1.WebSearchResponse", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  Tbn = t.makeMessageType("aiserver.v1.TerminalCommandRequest", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  gbn = t.makeMessageType("aiserver.v1.TerminalCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timeout",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 3,
    name: "is_run_server",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  kbn = t.makeMessageType("aiserver.v1.AutopilotPaused", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  vbn = t.makeMessageType("aiserver.v1.AutopilotPause", []),
  hbn = t.makeMessageType("aiserver.v1.AutopilotStart", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }]),
  fbn = t.makeMessageType("aiserver.v1.AutopilotContinue", []),
  gee = t.makeMessageType("aiserver.v1.AutopilotDone", []),
  Ebn = t.makeMessageType("aiserver.v1.AutopilotDoneSubAgent", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  Rbn = t.makeMessageType("aiserver.v1.AutopilotStartSubAgent", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sub_agent",
    kind: "enum",
    T: t.getEnumType(Tee)
  }]),
  Sbn = t.makeMessageType("aiserver.v1.AutopilotStreamThought", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }]),
  ybn = {
    typeName: "aiserver.v1.AutopilotService",
    methods: {
      streamAutopilot: {
        name: "StreamAutopilot",
        I: nbn,
        O: QPn,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();
var kr = t.makeEnum("aiserver.v1.FullSelfDrivingMode", [{
    no: 0,
    name: "FULL_SELF_DRIVING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FULL_SELF_DRIVING_MODE_SUGGEST",
    localName: "SUGGEST"
  }, {
    no: 2,
    name: "FULL_SELF_DRIVING_MODE_APPLY",
    localName: "APPLY"
  }]),
  Cbn = t.makeEnum("aiserver.v1.FullSelfDrivingRunSuggestionState", [{
    no: 0,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NO_CHANGES",
    localName: "NO_CHANGES"
  }, {
    no: 3,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_READY",
    localName: "READY"
  }, {
    no: 4,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NOT_SUGGEST_MODE",
    localName: "NOT_SUGGEST_MODE"
  }]),
  Ibn = t.makeEnum("aiserver.v1.FullSelfDrivingCloudCommandAction", [{
    no: 0,
    name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_SPAWNED",
    localName: "SPAWNED"
  }, {
    no: 2,
    name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_FOLLOWED_UP",
    localName: "FOLLOWED_UP"
  }]),
  Abn = t.makeMessageType("aiserver.v1.SetFullSelfDrivingConfigRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(kr)
  }]),
  Nbn = t.makeMessageType("aiserver.v1.SetFullSelfDrivingConfigResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(kr)
  }, {
    no: 3,
    name: "spawned_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "auto_started",
    kind: "scalar",
    T: 8
  }]),
  Mbn = t.makeMessageType("aiserver.v1.GetFullSelfDrivingConfigRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  Obn = t.makeMessageType("aiserver.v1.GetFullSelfDrivingConfigResponse", () => [{
    no: 1,
    name: "has_config",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(kr)
  }, {
    no: 4,
    name: "auto_started",
    kind: "scalar",
    T: 8
  }]),
  Pbn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingRunsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  bbn = t.makeMessageType("aiserver.v1.FullSelfDrivingRunLiveStatus", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "loading_messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "updated_at",
    kind: "message",
    T: D
  }]),
  Dbn = t.makeMessageType("aiserver.v1.FullSelfDrivingRun", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at",
    kind: "message",
    T: D
  }, {
    no: 4,
    name: "first_finished_at",
    kind: "message",
    T: D
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "auto_branch",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "files_changed",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "active_run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "latest_status_update",
    kind: "message",
    T: bbn,
    opt: !0
  }]),
  Ubn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: Dbn,
    repeated: !0
  }]),
  wbn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingFindingsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "include_superseded",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ug = t.makeMessageType("aiserver.v1.FullSelfDrivingFinding", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_updated_at",
    kind: "message",
    T: D
  }, {
    no: 3,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "payload",
    kind: "message",
    T: ge
  }, {
    no: 11,
    name: "superseded_by_stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "superseded_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "dismissed_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "dedupe_key",
    kind: "scalar",
    T: 9
  }]),
  Lbn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingFindingsResponse", () => [{
    no: 1,
    name: "findings",
    kind: "message",
    T: ug,
    repeated: !0
  }]),
  Gbn = t.makeMessageType("aiserver.v1.FullSelfDrivingOutputInput", () => [{
    no: 1,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "payload",
    kind: "message",
    T: ge
  }]),
  xbn = t.makeMessageType("aiserver.v1.DismissFullSelfDrivingOutputRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Bbn = t.makeMessageType("aiserver.v1.DismissFullSelfDrivingOutputResponse", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: ug
  }]),
  Fbn = t.makeMessageType("aiserver.v1.UndoFullSelfDrivingOutputRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }]),
  qbn = t.makeMessageType("aiserver.v1.UndoFullSelfDrivingOutputResponse", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: ug
  }]),
  Hbn = t.makeMessageType("aiserver.v1.GetFullSelfDrivingRunSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  Vbn = t.makeMessageType("aiserver.v1.GetFullSelfDrivingRunSuggestionResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(Cbn)
  }, {
    no: 2,
    name: "side_branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "create_pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "already_applied",
    kind: "scalar",
    T: 8
  }]),
  Wbn = t.makeMessageType("aiserver.v1.ApplyFullSelfDrivingSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "preview_base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Kbn = t.makeMessageType("aiserver.v1.ApplyFullSelfDrivingSuggestionResponse", () => [{
    no: 1,
    name: "new_pr_head_sha",
    kind: "scalar",
    T: 9
  }]),
  $bn = t.makeMessageType("aiserver.v1.UpdateFullSelfDrivingFindingStatusRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status",
    kind: "scalar",
    T: 9
  }]),
  zbn = t.makeMessageType("aiserver.v1.UpdateFullSelfDrivingFindingStatusResponse", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: ug
  }]),
  Ybn = t.makeMessageType("aiserver.v1.RunFullSelfDrivingWorkflowSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "event_id",
    kind: "scalar",
    T: 9
  }]),
  jbn = t.makeMessageType("aiserver.v1.RunFullSelfDrivingWorkflowSuggestionResponse", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "spawned_new_run",
    kind: "scalar",
    T: 8
  }]),
  Xbn = t.makeMessageType("aiserver.v1.RunFullSelfDrivingCloudCommandRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(kr)
  }, {
    no: 3,
    name: "user_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "trigger_description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "model_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Jbn = t.makeMessageType("aiserver.v1.RunFullSelfDrivingCloudCommandResponse", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "enum",
    T: t.getEnumType(Ibn)
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(kr)
  }]),
  Qbn = t.makeMessageType("aiserver.v1.EnrollExternalFullSelfDrivingRunRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(kr)
  }, {
    no: 4,
    name: "enable_config",
    kind: "scalar",
    T: 8
  }]),
  Zbn = t.makeMessageType("aiserver.v1.EnrollExternalFullSelfDrivingRunResponse", () => [{
    no: 1,
    name: "enrolled",
    kind: "scalar",
    T: 8
  }]),
  My = t.makeMessageType("aiserver.v1.FullSelfDrivingPrScopedSuggestion", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: ug
  }, {
    no: 2,
    name: "producer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "producer_run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_by_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "created_by_team_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  eDn = t.makeMessageType("aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "producer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "producer_run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "output",
    kind: "message",
    T: Gbn
  }]),
  nDn = t.makeMessageType("aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionResponse", () => [{
    no: 1,
    name: "suggestion",
    kind: "message",
    T: My
  }]),
  aDn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "include_superseded",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  tDn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsResponse", () => [{
    no: 1,
    name: "suggestions",
    kind: "message",
    T: My,
    repeated: !0
  }]),
  rDn = t.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  sDn = t.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusResponse", () => [{
    no: 1,
    name: "suggestion",
    kind: "message",
    T: My
  }]),
  oDn = t.makeMessageType("aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "event_id",
    kind: "scalar",
    T: 9
  }]),
  iDn = t.makeMessageType("aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionResponse", () => [{
    no: 1,
    name: "new_pr_head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "suggestion",
    kind: "message",
    T: My
  }]),
  kee = t.makeMessageType("aiserver.v1.FullSelfDrivingAutoApplyConfig", () => [{
    no: 1,
    name: "match_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: D
  }, {
    no: 7,
    name: "producer",
    kind: "scalar",
    T: 9
  }]),
  lDn = t.makeMessageType("aiserver.v1.RecordFullSelfDrivingAutoApplyConfigRequest", () => [{
    no: 1,
    name: "match_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "producer",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  mDn = t.makeMessageType("aiserver.v1.RecordFullSelfDrivingAutoApplyConfigResponse", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: kee
  }]),
  cDn = t.makeMessageType("aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigRequest", () => [{
    no: 1,
    name: "match_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "producer",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dDn = t.makeMessageType("aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigResponse", () => [{
    no: 1,
    name: "deleted",
    kind: "scalar",
    T: 8
  }]),
  uDn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingAutoApplyConfigsRequest", () => [{
    no: 1,
    name: "repo_owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "producer",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  pDn = t.makeMessageType("aiserver.v1.ListFullSelfDrivingAutoApplyConfigsResponse", () => [{
    no: 1,
    name: "configs",
    kind: "message",
    T: kee,
    repeated: !0
  }]),
  _Dn = {
    typeName: "aiserver.v1.FullSelfDrivingService",
    methods: {
      setFullSelfDrivingConfig: {
        name: "SetFullSelfDrivingConfig",
        I: Abn,
        O: Nbn,
        kind: c.Unary
      },
      getFullSelfDrivingConfig: {
        name: "GetFullSelfDrivingConfig",
        I: Mbn,
        O: Obn,
        kind: c.Unary
      },
      listFullSelfDrivingRuns: {
        name: "ListFullSelfDrivingRuns",
        I: Pbn,
        O: Ubn,
        kind: c.Unary
      },
      getFullSelfDrivingRunSuggestion: {
        name: "GetFullSelfDrivingRunSuggestion",
        I: Hbn,
        O: Vbn,
        kind: c.Unary
      },
      applyFullSelfDrivingSuggestion: {
        name: "ApplyFullSelfDrivingSuggestion",
        I: Wbn,
        O: Kbn,
        kind: c.Unary
      },
      listFullSelfDrivingFindings: {
        name: "ListFullSelfDrivingFindings",
        I: wbn,
        O: Lbn,
        kind: c.Unary
      },
      dismissFullSelfDrivingOutput: {
        name: "DismissFullSelfDrivingOutput",
        I: xbn,
        O: Bbn,
        kind: c.Unary
      },
      undoFullSelfDrivingOutput: {
        name: "UndoFullSelfDrivingOutput",
        I: Fbn,
        O: qbn,
        kind: c.Unary
      },
      updateFullSelfDrivingFindingStatus: {
        name: "UpdateFullSelfDrivingFindingStatus",
        I: $bn,
        O: zbn,
        kind: c.Unary
      },
      runFullSelfDrivingWorkflowSuggestion: {
        name: "RunFullSelfDrivingWorkflowSuggestion",
        I: Ybn,
        O: jbn,
        kind: c.Unary
      },
      runFullSelfDrivingCloudCommand: {
        name: "RunFullSelfDrivingCloudCommand",
        I: Xbn,
        O: Jbn,
        kind: c.Unary
      },
      enrollExternalFullSelfDrivingRun: {
        name: "EnrollExternalFullSelfDrivingRun",
        I: Qbn,
        O: Zbn,
        kind: c.Unary
      },
      listFullSelfDrivingPrScopedSuggestions: {
        name: "ListFullSelfDrivingPrScopedSuggestions",
        I: aDn,
        O: tDn,
        kind: c.Unary
      },
      recordFullSelfDrivingPrScopedSuggestion: {
        name: "RecordFullSelfDrivingPrScopedSuggestion",
        I: eDn,
        O: nDn,
        kind: c.Unary
      },
      updateFullSelfDrivingPrScopedSuggestionStatus: {
        name: "UpdateFullSelfDrivingPrScopedSuggestionStatus",
        I: rDn,
        O: sDn,
        kind: c.Unary
      },
      applyFullSelfDrivingPrScopedSuggestion: {
        name: "ApplyFullSelfDrivingPrScopedSuggestion",
        I: oDn,
        O: iDn,
        kind: c.Unary
      },
      recordFullSelfDrivingAutoApplyConfig: {
        name: "RecordFullSelfDrivingAutoApplyConfig",
        I: lDn,
        O: mDn,
        kind: c.Unary
      },
      deleteFullSelfDrivingAutoApplyConfig: {
        name: "DeleteFullSelfDrivingAutoApplyConfig",
        I: cDn,
        O: dDn,
        kind: c.Unary
      },
      listFullSelfDrivingAutoApplyConfigs: {
        name: "ListFullSelfDrivingAutoApplyConfigs",
        I: uDn,
        O: pDn,
        kind: c.Unary
      }
    }
  };
T(), T();
var TDn = t.makeMessageType("aiserver.v1.McpOAuthStoredData", () => [{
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
  gDn = t.makeMessageType("aiserver.v1.McpOAuthStoredClientInfo", () => [{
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
  kDn = t.makeMessageType("aiserver.v1.MCPKnownServerInfo", () => [{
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
  vDn = t.makeMessageType("aiserver.v1.MCPServerRegistration", () => [{
    no: 1,
    name: "domains",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "info",
    kind: "message",
    T: kDn
  }]),
  hDn = t.makeMessageType("aiserver.v1.GetKnownServersRequest", []),
  fDn = t.makeMessageType("aiserver.v1.GetKnownServersResponse", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: vDn,
    repeated: !0
  }]),
  EDn = {
    typeName: "aiserver.v1.MCPRegistryService",
    methods: {
      getKnownServers: {
        name: "GetKnownServers",
        I: hDn,
        O: fDn,
        kind: c.Unary
      }
    }
  };
T(), T(), T();
var vee = t.makeEnum("aiserver.v1.GrokBotAccessRole", [{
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
  RDn = t.makeMessageType("aiserver.v1.GrokBotAccessTeamPrincipal", []),
  SDn = t.makeMessageType("aiserver.v1.GrokBotAccessOrganizationPrincipal", []),
  hee = t.makeMessageType("aiserver.v1.GrokBotAccessPrincipal", () => [{
    no: 1,
    name: "team",
    kind: "message",
    T: RDn,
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
    T: SDn,
    oneof: "principal"
  }, {
    no: 4,
    name: "role",
    kind: "enum",
    T: t.getEnumType(vee)
  }]),
  Pw = t.makeMessageType("aiserver.v1.GrokBotAgentAccessState", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: hee,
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
    T: t.getEnumType(vee),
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
  fee = t.makeMessageType("aiserver.v1.GrokBotAgentAccessUpdate", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: hee,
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
  }]);
T();
var Eee = t.makeMessageType("aiserver.v1.RemoteControlV2AdminSettings", () => [{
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
  bw = t.makeMessageType("aiserver.v1.RemoteControlV2Policy", () => [{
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
  Dw = t.makeMessageType("aiserver.v1.RemoteControlV2UserSettings", () => [{
    no: 2,
    name: "automatic_registration_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
T();