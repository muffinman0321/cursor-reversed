TZ = t.makeMessageType("aiserver.v1.ComposerEnhancerServerMessage", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: Lyn,
    oneof: "message"
  }, {
    no: 2,
    name: "tool_call",
    kind: "message",
    T: Gyn,
    oneof: "message"
  }]),
  wyn = t.makeMessageType("aiserver.v1.ComposerEnhancerRequest", () => [{
    no: 1,
    name: "input_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Lyn = t.makeMessageType("aiserver.v1.ComposerEnhancerResponse", () => [{
    no: 1,
    name: "improved_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_final",
    kind: "scalar",
    T: 8
  }]),
  Gyn = t.makeMessageType("aiserver.v1.ComposerEnhancerToolCall", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tool_args",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "tool_index",
    kind: "scalar",
    T: 5
  }]),
  xyn = t.makeMessageType("aiserver.v1.ComposerEnhancerToolResult", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "result",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_error",
    kind: "scalar",
    T: 8
  }]),
  Byn = t.makeMessageType("aiserver.v1.FindBugsRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  Fyn = t.makeMessageType("aiserver.v1.FindBugsResponse", () => [{
    no: 1,
    name: "bug",
    kind: "message",
    T: qyn,
    opt: !0
  }]),
  qyn = t.makeMessageType("aiserver.v1.FindBugsResponse.Bug", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "confidence",
    kind: "scalar",
    T: 2
  }], {
    localName: "FindBugsResponse_Bug"
  }),
  Hyn = t.makeMessageType("aiserver.v1.WriteGitCommitMessageRequest", () => [{
    no: 1,
    name: "diffs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "previous_commit_messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }, {
    no: 4,
    name: "api_key_credentials",
    kind: "message",
    T: Tu,
    oneof: "credentials"
  }, {
    no: 5,
    name: "azure_credentials",
    kind: "message",
    T: gu,
    oneof: "credentials"
  }, {
    no: 6,
    name: "bedrock_credentials",
    kind: "message",
    T: ku,
    oneof: "credentials"
  }]),
  Vyn = t.makeMessageType("aiserver.v1.WriteGitCommitMessageResponse", () => [{
    no: 1,
    name: "commit_message",
    kind: "scalar",
    T: 9
  }]),
  Wyn = t.makeMessageType("aiserver.v1.WriteGitBranchNameRequest", () => [{
    no: 1,
    name: "diffs",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "context",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "api_key_credentials",
    kind: "message",
    T: Tu,
    oneof: "credentials"
  }, {
    no: 5,
    name: "azure_credentials",
    kind: "message",
    T: gu,
    oneof: "credentials"
  }, {
    no: 6,
    name: "bedrock_credentials",
    kind: "message",
    T: ku,
    oneof: "credentials"
  }]),
  Kyn = t.makeMessageType("aiserver.v1.WriteGitBranchNameResponse", () => [{
    no: 1,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }]),
  $yn = t.makeMessageType("aiserver.v1.KeepComposerCacheWarmRequest", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: Aw
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_composer_visible",
    kind: "scalar",
    T: 8
  }]),
  zyn = t.makeMessageType("aiserver.v1.KeepComposerCacheWarmResponse", () => [{
    no: 1,
    name: "did_keep_warm",
    kind: "scalar",
    T: 8
  }]),
  gZ = t.makeMessageType("aiserver.v1.GetDiffReviewRequest", () => [{
    no: 1,
    name: "diffs",
    kind: "message",
    T: Yyn,
    repeated: !0
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Yyn = t.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunks",
    kind: "message",
    T: jyn,
    repeated: !0
  }], {
    localName: "GetDiffReviewRequest_SimpleFileDiff"
  }),
  jyn = t.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk", () => [{
    no: 1,
    name: "old_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "new_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "old_range",
    kind: "message",
    T: Va
  }, {
    no: 4,
    name: "new_range",
    kind: "message",
    T: Va
  }], {
    localName: "GetDiffReviewRequest_SimpleFileDiff_Chunk"
  }),
  Xyn = t.makeMessageType("aiserver.v1.StreamDiffReviewResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "groups",
    kind: "message",
    T: Jyn,
    oneof: "response"
  }]),
  Jyn = t.makeMessageType("aiserver.v1.SemanticDiffGroups", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: Qyn,
    repeated: !0
  }, {
    no: 2,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Qyn = t.makeMessageType("aiserver.v1.SemanticDiffGroup", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diffs",
    kind: "message",
    T: Zyn,
    repeated: !0
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  Zyn = t.makeMessageType("aiserver.v1.SemanticDiffReference", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunk_index",
    kind: "scalar",
    T: 5
  }]),
  eCn = t.makeMessageType("aiserver.v1.StreamDiffReviewByFileResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "groups",
    kind: "message",
    T: nCn,
    oneof: "response"
  }]),
  nCn = t.makeMessageType("aiserver.v1.SemanticFileGroups", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: aCn,
    repeated: !0
  }, {
    no: 2,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  aCn = t.makeMessageType("aiserver.v1.SemanticFileGroup", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  tCn = t.makeMessageType("aiserver.v1.CountTokensRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: hQ,
    repeated: !0
  }, {
    no: 2,
    name: "model_name",
    kind: "scalar",
    T: 9
  }]),
  rCn = t.makeMessageType("aiserver.v1.ContextItemTokenDetail", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "line_count",
    kind: "scalar",
    T: 5
  }]),
  sCn = t.makeMessageType("aiserver.v1.CountTokensResponse", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "token_details",
    kind: "message",
    T: rCn,
    repeated: !0
  }]),
  oCn = t.makeMessageType("aiserver.v1.GetModelLabelsRequest", []),
  iCn = t.makeMessageType("aiserver.v1.GetModelLabelsResponse", () => [{
    no: 1,
    name: "model_labels",
    kind: "message",
    T: lCn,
    repeated: !0
  }]),
  lCn = t.makeMessageType("aiserver.v1.GetModelLabelsResponse.ModelLabel", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "short_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "supports_agent",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "GetModelLabelsResponse_ModelLabel"
  }),
  mCn = t.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeRequest", []),
  cCn = t.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeResponse", () => [{
    no: 1,
    name: "nudge_date",
    kind: "scalar",
    T: 9
  }]),
  dCn = t.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataRequest", () => [{
    no: 1,
    name: "startup_opportunity",
    kind: "enum",
    T: t.getEnumType(uCn)
  }, {
    no: 2,
    name: "current_model",
    kind: "message",
    T: Xa
  }]),
  uCn = t.makeEnum("aiserver.v1.GetDefaultModelNudgeDataRequest.StartupOpportunity", [{
    no: 0,
    name: "STARTUP_OPPORTUNITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STARTUP_OPPORTUNITY_FIRST_OPEN",
    localName: "FIRST_OPEN"
  }, {
    no: 2,
    name: "STARTUP_OPPORTUNITY_REOPEN",
    localName: "REOPEN"
  }]),
  pCn = t.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse", () => [{
    no: 1,
    name: "nudge_date",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "should_default_switch_on_new_chat",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "models_with_no_default_switch",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "conversion_model_override",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "initial_model",
    kind: "message",
    T: kZ
  }, {
    no: 6,
    name: "application_open_model_switch",
    kind: "message",
    T: _Cn
  }]),
  kZ = t.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.InitialModel", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: Ka,
    repeated: !0
  }], {
    localName: "GetDefaultModelNudgeDataResponse_InitialModel"
  }),
  _Cn = t.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch", () => [{
    no: 1,
    name: "nudge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "experiment_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_model",
    kind: "message",
    T: kZ
  }], {
    localName: "GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch"
  }),
  TCn = t.makeMessageType("aiserver.v1.GetDefaultModelRequest", []),
  gCn = t.makeMessageType("aiserver.v1.GetDefaultModelResponse", () => [{
    no: 1,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "thinking_model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "max_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "next_default_set_date",
    kind: "scalar",
    T: 9
  }]),
  kCn = t.makeMessageType("aiserver.v1.CloudSetupBlockerAction", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9,
    oneof: "action"
  }, {
    no: 2,
    name: "open_privacy_settings",
    kind: "message",
    T: aa,
    oneof: "action"
  }, {
    no: 3,
    name: "open_github_connect",
    kind: "message",
    T: aa,
    oneof: "action"
  }, {
    no: 4,
    name: "open_repo_picker",
    kind: "message",
    T: aa,
    oneof: "action"
  }]),
  vZ = t.makeMessageType("aiserver.v1.CloudSetupBlocker", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "icon",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "action",
    kind: "message",
    T: kCn
  }, {
    no: 4,
    name: "cta_label",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "checklist_title",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "checklist_description",
    kind: "scalar",
    T: 9
  }]),
  vCn = t.makeMessageType("aiserver.v1.GetCloudSetupBlockersRequest", () => [{
    no: 1,
    name: "selected_target_repo_url",
    kind: "scalar",
    T: 9
  }]),
  hCn = t.makeMessageType("aiserver.v1.GetCloudSetupBlockersResponse", () => [{
    no: 1,
    name: "pending",
    kind: "message",
    T: vZ,
    repeated: !0
  }, {
    no: 2,
    name: "completed",
    kind: "message",
    T: vZ,
    repeated: !0
  }]),
  fCn = t.makeMessageType("aiserver.v1.TestBedrockCredentialsRequest", () => [{
    no: 1,
    name: "access_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "secret_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "region",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_name",
    kind: "scalar",
    T: 9
  }]),
  ECn = t.makeMessageType("aiserver.v1.TestBedrockCredentialsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RCn = t.makeMessageType("aiserver.v1.CommitLineRange", () => [{
    no: 1,
    name: "start",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "absolute_start",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "absolute_end",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SCn = t.makeMessageType("aiserver.v1.RangeGroup", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "operation_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "ranges",
    kind: "message",
    T: RCn,
    repeated: !0
  }, {
    no: 5,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hZ = t.makeMessageType("aiserver.v1.FileRangeAnnotations", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "groups",
    kind: "message",
    T: SCn,
    repeated: !0
  }]),
  yCn = t.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsRequest", () => [{
    no: 1,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "total_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "tab_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "tab_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "composer_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "composer_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "is_primary_branch",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "repo_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "non_ai_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "non_ai_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 13,
    name: "change_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 14,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "commit_ts",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 16,
    name: "range_annotations",
    kind: "message",
    T: hZ,
    repeated: !0
  }, {
    no: 17,
    name: "commit_source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CCn = t.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsResponse", []),
  ICn = t.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsRequest", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: ACn,
    repeated: !0
  }]),
  ACn = t.makeMessageType("aiserver.v1.AiCodeChange", () => [{
    no: 1,
    name: "change_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "metadata",
    kind: "message",
    T: oIn,
    repeated: !0
  }, {
    no: 4,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "total_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "total_lines_deleted",
    kind: "scalar",
    T: 5
  }]),
  NCn = t.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsResponse", []),
  MCn = t.makeMessageType("aiserver.v1.ReportProcessMetricsRequest", () => [{
    no: 1,
    name: "sample_start",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "sample_end",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "num_subsamples",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "window_seq",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "rows",
    kind: "message",
    T: OCn,
    repeated: !0
  }, {
    no: 7,
    name: "os",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "os_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "arch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "client_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  OCn = t.makeMessageType("aiserver.v1.ProcessMetricsRowRequest", () => [{
    no: 1,
    name: "pid",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "ppid",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "extension_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "cpu_time_ms_sample",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "sample_avg_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "sample_peak_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "session_peak_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 9,
    name: "process_name_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PCn = t.makeMessageType("aiserver.v1.ReportProcessMetricsResponse", []),
  bCn = t.makeMessageType("aiserver.v1.ReportProcessMetricsV2Request", () => [{
    no: 1,
    name: "sample_start",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "sample_end",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "num_subsamples",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "rows",
    kind: "message",
    T: DCn,
    repeated: !0
  }, {
    no: 6,
    name: "os",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "arch",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "origin",
    kind: "scalar",
    T: 9
  }]),
  DCn = t.makeMessageType("aiserver.v1.ProcessMetricsV2RowRequest", () => [{
    no: 1,
    name: "pid",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "ppid",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "process_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "extension_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "process_name_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "sample_cpu_time_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "sample_avg_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "sample_peak_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 9,
    name: "session_peak_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 10,
    name: "memory_during_sample_peak_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 11,
    name: "cpu_during_sample_peak_pct",
    kind: "scalar",
    T: 1
  }, {
    no: 12,
    name: "argv",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "owner_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "renderer_role",
    kind: "scalar",
    T: 9
  }]),
  UCn = t.makeMessageType("aiserver.v1.ReportProcessMetricsV2Response", []),
  wCn = t.makeMessageType("aiserver.v1.ReportSandProcessMetricsRequest", () => [{
    no: 1,
    name: "sample_start",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "sample_end",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "num_subsamples",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "sample_seqno",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "rows",
    kind: "message",
    T: LCn,
    repeated: !0
  }, {
    no: 7,
    name: "os",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "os_version",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "arch",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "client_id",
    kind: "scalar",
    T: 9
  }]),
  LCn = t.makeMessageType("aiserver.v1.SandProcessMetricsRowRequest", () => [{
    no: 1,
    name: "pid",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "ppid",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "process_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "process_name_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "sample_cpu_time_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "sample_avg_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "sample_peak_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "session_peak_mem_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 9,
    name: "memory_during_sample_peak_mb",
    kind: "scalar",
    T: 1
  }, {
    no: 10,
    name: "cpu_during_sample_peak_pct",
    kind: "scalar",
    T: 1
  }]),
  GCn = t.makeMessageType("aiserver.v1.ReportSandProcessMetricsResponse", []),
  xCn = t.makeMessageType("aiserver.v1.ReportClientNumericMetricsRequest", () => [{
    no: 1,
    name: "metrics",
    kind: "message",
    T: BCn,
    repeated: !0
  }]),
  BCn = t.makeMessageType("aiserver.v1.ClientNumericMetric", () => [{
    no: 1,
    name: "metric",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "ff_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "timestamp_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "client_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "os",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "enabled_extensions_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "ff_resolved",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "extensions_resolved",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "window_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "module_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "module_channel",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "serving",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FCn = t.makeMessageType("aiserver.v1.ReportClientNumericMetricsResponse", []),
  qCn = t.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "git_upstream_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "composer_id",
    kind: "scalar",
    T: 9
  }]),
  HCn = t.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryResponse", () => [{
    no: 1,
    name: "saved_memory",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "knowledge_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  VCn = t.makeMessageType("aiserver.v1.KnowledgeBaseAddRequest", () => [{
    no: 1,
    name: "knowledge",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_origin",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WCn = t.makeMessageType("aiserver.v1.KnowledgeBaseAddResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  KCn = t.makeMessageType("aiserver.v1.KnowledgeBaseRemoveRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  $Cn = t.makeMessageType("aiserver.v1.KnowledgeBaseRemoveResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  zCn = t.makeMessageType("aiserver.v1.KnowledgeBaseUpdateRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "knowledge",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  YCn = t.makeMessageType("aiserver.v1.KnowledgeBaseUpdateResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  jCn = t.makeMessageType("aiserver.v1.KnowledgeBaseListRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "git_origin",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  XCn = t.makeMessageType("aiserver.v1.KnowledgeBaseListResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "all_results",
    kind: "message",
    T: JCn,
    repeated: !0
  }]),
  JCn = t.makeMessageType("aiserver.v1.KnowledgeBaseListResponse.Item", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "knowledge",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_generated",
    kind: "scalar",
    T: 8
  }], {
    localName: "KnowledgeBaseListResponse_Item"
  }),
  QCn = t.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "git_origin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "tagged_filenames",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ZCn = t.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationResponse", () => [{
    no: 1,
    name: "knowledge_items",
    kind: "message",
    T: Tw,
    repeated: !0
  }]),
  eIn = t.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: nIn,
    repeated: !0
  }]),
  nIn = t.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest.Command", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timestamp",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "InferBackgroundComposerScriptsRequest_Command"
  }),
  aIn = t.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse", () => [{
    no: 1,
    name: "install_script",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_script",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "terminals",
    kind: "message",
    T: tIn,
    repeated: !0
  }]),
  tIn = t.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "command",
    kind: "scalar",
    T: 9
  }], {
    localName: "InferBackgroundComposerScriptsResponse_Terminal"
  }),
  rIn = t.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkRequest", []),
  sIn = t.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  oIn = t.makeMessageType("aiserver.v1.ScoredAiCodeMetadata", () => [{
    no: 1,
    name: "file_extension",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "change_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "file_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  iIn = t.makeMessageType("aiserver.v1.SttConfig", () => [{
    no: 1,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "keyterms",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  lIn = t.makeMessageType("aiserver.v1.SttAudioChunk", () => [{
    no: 1,
    name: "pcm16",
    kind: "scalar",
    T: 12
  }]),
  mIn = t.makeMessageType("aiserver.v1.SttControl", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType(cIn)
  }]),
  cIn = t.makeEnum("aiserver.v1.SttControl.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_STOP",
    localName: "STOP"
  }, {
    no: 2,
    name: "TYPE_CANCEL",
    localName: "CANCEL"
  }]),
  dIn = t.makeMessageType("aiserver.v1.SttClientMessage", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: iIn,
    oneof: "payload"
  }, {
    no: 2,
    name: "audio",
    kind: "message",
    T: lIn,
    oneof: "payload"
  }, {
    no: 3,
    name: "control",
    kind: "message",
    T: mIn,
    oneof: "payload"
  }]),
  fZ = t.makeMessageType("aiserver.v1.SttServerMessage", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_final",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(uIn)
  }]),
  uIn = t.makeEnum("aiserver.v1.SttServerMessage.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_PARTIAL",
    localName: "PARTIAL"
  }, {
    no: 2,
    name: "KIND_SEGMENT",
    localName: "SEGMENT"
  }, {
    no: 3,
    name: "KIND_FINAL",
    localName: "FINAL"
  }]),
  pIn = t.makeMessageType("aiserver.v1.TranscribeAudioRequest", () => [{
    no: 1,
    name: "audio",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  _In = t.makeMessageType("aiserver.v1.TranscribeAudioResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "transcription_time_ms",
    kind: "scalar",
    T: 3
  }]),
  TIn = t.makeMessageType("aiserver.v1.TextToSpeechRequest", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "voice_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "speed",
    kind: "scalar",
    T: 2,
    opt: !0
  }, {
    no: 5,
    name: "with_timestamps",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  gIn = t.makeMessageType("aiserver.v1.TextToSpeechResponse", () => [{
    no: 1,
    name: "audio",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "synthesis_time_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "char_start_ms",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 5,
    name: "char_end_ms",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  kIn = t.makeMessageType("aiserver.v1.MintRealtimeVoiceSecretRequest", () => [{
    no: 1,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vIn = t.makeMessageType("aiserver.v1.MintRealtimeVoiceSecretResponse", () => [{
    no: 1,
    name: "client_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "websocket_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "session_plan",
    kind: "message",
    T: SIn
  }, {
    no: 5,
    name: "voice_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "idle_seconds",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  hIn = t.makeMessageType("aiserver.v1.SetRealtimeVoiceRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "voice_id",
    kind: "scalar",
    T: 9
  }]),
  fIn = t.makeMessageType("aiserver.v1.SetRealtimeVoiceResponse", []),
  EIn = t.makeMessageType("aiserver.v1.GetRealtimeVoiceRequest", []),
  RIn = t.makeMessageType("aiserver.v1.GetRealtimeVoiceResponse", () => [{
    no: 1,
    name: "voice_id",
    kind: "scalar",
    T: 9
  }]),
  SIn = t.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan", () => [{
    no: 1,
    name: "instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tools_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "greeting_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "under_way_receipt",
    kind: "message",
    T: EZ
  }, {
    no: 5,
    name: "queued_receipt",
    kind: "message",
    T: EZ
  }, {
    no: 6,
    name: "stay_silent_refusals",
    kind: "message",
    T: yIn
  }, {
    no: 7,
    name: "reply_lines",
    kind: "message",
    T: CIn
  }, {
    no: 9,
    name: "speeds",
    kind: "message",
    T: IIn,
    repeated: !0
  }, {
    no: 10,
    name: "languages",
    kind: "message",
    T: RZ,
    repeated: !0
  }, {
    no: 12,
    name: "default_speed",
    kind: "scalar",
    T: 1
  }, {
    no: 13,
    name: "default_language",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "voice_options",
    kind: "message",
    T: RZ,
    repeated: !0
  }]),
  EZ = t.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.Receipt", () => [{
    no: 1,
    name: "output_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "instructions",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_Receipt"
  }),
  yIn = t.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.StaySilentRefusals", () => [{
    no: 1,
    name: "they_just_spoke",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "receipt_owed",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_StaySilentRefusals"
  }),
  CIn = t.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.ReplyLines", () => [{
    no: 1,
    name: "unknown_tool_error_template",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_unreachable_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pause_line",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "parked_refusal",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "stopped_line",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "error_line",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "no_reply_line",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "unreadable_line",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "news_owed",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "tool_failed_error",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "send_task_missing_request_error",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "send_task_request_too_long_error",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "earlier_updates_are_in_the_chat",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "typed_request_frame_template",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "ran_after_an_earlier_job_frame_template",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "answers_request_frame_template",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_ReplyLines"
  })