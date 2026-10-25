var obb = x.makeEnum("aiserver.v1.SubAgent", [{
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
  ExE = x.makeMessageType("aiserver.v1.AutopilotResponse", () => [{
    no: 1,
    name: "action",
    kind: "message",
    T: IxE,
    oneof: "response"
  }, {
    no: 2,
    name: "done",
    kind: "message",
    T: abb,
    oneof: "response"
  }, {
    no: 3,
    name: "stream_thought",
    kind: "message",
    T: QxE,
    oneof: "response"
  }, {
    no: 4,
    name: "start_sub_agent",
    kind: "message",
    T: XxE,
    oneof: "response"
  }, {
    no: 5,
    name: "done_sub_agent",
    kind: "message",
    T: YxE,
    oneof: "response"
  }, {
    no: 10,
    name: "raw_response",
    kind: "message",
    T: xxE,
    oneof: "response"
  }, {
    no: 11,
    name: "paused",
    kind: "message",
    T: qxE,
    oneof: "response"
  }]),
  IxE = x.makeMessageType("aiserver.v1.AutopilotActionResponse", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: GxE,
    oneof: "response"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: HxE,
    oneof: "response"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: jxE,
    oneof: "response"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: BxE,
    oneof: "response"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: OxE,
    oneof: "response"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: NxE,
    oneof: "response"
  }]),
  xxE = x.makeMessageType("aiserver.v1.RawResponse", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  AxE = x.makeMessageType("aiserver.v1.AutopilotRequest", () => [{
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
    T: RxE,
    repeated: !0
  }, {
    no: 4,
    name: "action",
    kind: "message",
    T: PxE,
    oneof: "request"
  }, {
    no: 5,
    name: "start",
    kind: "message",
    T: VxE,
    oneof: "request"
  }, {
    no: 11,
    name: "pause",
    kind: "message",
    T: zxE,
    oneof: "request"
  }, {
    no: 6,
    name: "done",
    kind: "message",
    T: abb,
    oneof: "request"
  }, {
    no: 12,
    name: "continue",
    kind: "message",
    T: KxE,
    oneof: "request"
  }, {
    no: 10,
    name: "error",
    kind: "message",
    T: MxE,
    oneof: "request"
  }]),
  RxE = x.makeMessageType("aiserver.v1.AutopilotFile", () => [{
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
  PxE = x.makeMessageType("aiserver.v1.AutopilotActionRequest", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: WxE,
    oneof: "type"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: $xE,
    oneof: "type"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: UxE,
    oneof: "type"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: FxE,
    oneof: "type"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: LxE,
    oneof: "type"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: DxE,
    oneof: "type"
  }]),
  MxE = x.makeMessageType("aiserver.v1.AutopilotError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  DxE = x.makeMessageType("aiserver.v1.OpenFileRequest", () => [{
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
  NxE = x.makeMessageType("aiserver.v1.OpenFileResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  LxE = x.makeMessageType("aiserver.v1.FileEditRequest", () => [{
    no: 1,
    name: "diff",
    kind: "scalar",
    T: 9
  }]),
  OxE = x.makeMessageType("aiserver.v1.FileEditResponse", () => [{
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
  FxE = x.makeMessageType("aiserver.v1.AskOracleRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  BxE = x.makeMessageType("aiserver.v1.AskOracleResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "original_sub_agent",
    kind: "enum",
    T: x.getEnumType(obb)
  }]),
  UxE = x.makeMessageType("aiserver.v1.AskUserRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  jxE = x.makeMessageType("aiserver.v1.AskUserResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }]),
  $xE = x.makeMessageType("aiserver.v1.WebSearchRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  HxE = x.makeMessageType("aiserver.v1.WebSearchResponse", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  WxE = x.makeMessageType("aiserver.v1.TerminalCommandRequest", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  GxE = x.makeMessageType("aiserver.v1.TerminalCommandResponse", () => [{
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
  qxE = x.makeMessageType("aiserver.v1.AutopilotPaused", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  zxE = x.makeMessageType("aiserver.v1.AutopilotPause", []),
  VxE = x.makeMessageType("aiserver.v1.AutopilotStart", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }]),
  KxE = x.makeMessageType("aiserver.v1.AutopilotContinue", []),
  abb = x.makeMessageType("aiserver.v1.AutopilotDone", []),
  YxE = x.makeMessageType("aiserver.v1.AutopilotDoneSubAgent", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  XxE = x.makeMessageType("aiserver.v1.AutopilotStartSubAgent", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sub_agent",
    kind: "enum",
    T: x.getEnumType(obb)
  }]),
  QxE = x.makeMessageType("aiserver.v1.AutopilotStreamThought", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }]);
hr();
var ZxE = {
  typeName: "aiserver.v1.AutopilotService",
  methods: {
    streamAutopilot: {
      name: "StreamAutopilot",
      I: AxE,
      O: ExE,
      kind: Se.ServerStreaming
    }
  }
};
E(), nsm(), hr();
var JxE = {
  typeName: "aiserver.v1.FullSelfDrivingService",
  methods: {
    setFullSelfDrivingConfig: {
      name: "SetFullSelfDrivingConfig",
      I: frm,
      O: grm,
      kind: Se.Unary
    },
    getFullSelfDrivingConfig: {
      name: "GetFullSelfDrivingConfig",
      I: vrm,
      O: _rm,
      kind: Se.Unary
    },
    listFullSelfDrivingRuns: {
      name: "ListFullSelfDrivingRuns",
      I: brm,
      O: krm,
      kind: Se.Unary
    },
    getFullSelfDrivingRunSuggestion: {
      name: "GetFullSelfDrivingRunSuggestion",
      I: Rrm,
      O: Prm,
      kind: Se.Unary
    },
    applyFullSelfDrivingSuggestion: {
      name: "ApplyFullSelfDrivingSuggestion",
      I: Mrm,
      O: Drm,
      kind: Se.Unary
    },
    listFullSelfDrivingFindings: {
      name: "ListFullSelfDrivingFindings",
      I: wrm,
      O: Crm,
      kind: Se.Unary
    },
    dismissFullSelfDrivingOutput: {
      name: "DismissFullSelfDrivingOutput",
      I: Erm,
      O: Irm,
      kind: Se.Unary
    },
    undoFullSelfDrivingOutput: {
      name: "UndoFullSelfDrivingOutput",
      I: xrm,
      O: Arm,
      kind: Se.Unary
    },
    updateFullSelfDrivingFindingStatus: {
      name: "UpdateFullSelfDrivingFindingStatus",
      I: Nrm,
      O: Lrm,
      kind: Se.Unary
    },
    runFullSelfDrivingWorkflowSuggestion: {
      name: "RunFullSelfDrivingWorkflowSuggestion",
      I: Orm,
      O: Frm,
      kind: Se.Unary
    },
    runFullSelfDrivingCloudCommand: {
      name: "RunFullSelfDrivingCloudCommand",
      I: Brm,
      O: Urm,
      kind: Se.Unary
    },
    enrollExternalFullSelfDrivingRun: {
      name: "EnrollExternalFullSelfDrivingRun",
      I: jrm,
      O: $rm,
      kind: Se.Unary
    },
    listFullSelfDrivingPrScopedSuggestions: {
      name: "ListFullSelfDrivingPrScopedSuggestions",
      I: Grm,
      O: qrm,
      kind: Se.Unary
    },
    recordFullSelfDrivingPrScopedSuggestion: {
      name: "RecordFullSelfDrivingPrScopedSuggestion",
      I: Hrm,
      O: Wrm,
      kind: Se.Unary
    },
    updateFullSelfDrivingPrScopedSuggestionStatus: {
      name: "UpdateFullSelfDrivingPrScopedSuggestionStatus",
      I: zrm,
      O: Vrm,
      kind: Se.Unary
    },
    applyFullSelfDrivingPrScopedSuggestion: {
      name: "ApplyFullSelfDrivingPrScopedSuggestion",
      I: Krm,
      O: Yrm,
      kind: Se.Unary
    },
    recordFullSelfDrivingAutoApplyConfig: {
      name: "RecordFullSelfDrivingAutoApplyConfig",
      I: Xrm,
      O: Qrm,
      kind: Se.Unary
    },
    deleteFullSelfDrivingAutoApplyConfig: {
      name: "DeleteFullSelfDrivingAutoApplyConfig",
      I: Zrm,
      O: Jrm,
      kind: Se.Unary
    },
    listFullSelfDrivingAutoApplyConfigs: {
      name: "ListFullSelfDrivingAutoApplyConfigs",
      I: esm,
      O: tsm,
      kind: Se.Unary
    }
  }
};
ckf(), eSs(), $3i(), E(), E(), hr();
var eAE = x.makeMessageType("aiserver.v1.GetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  tAE = x.makeMessageType("aiserver.v1.GetTeamTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  nAE = x.makeMessageType("aiserver.v1.SetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  iAE = x.makeMessageType("aiserver.v1.SetTeamTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  rAE = x.makeMessageType("aiserver.v1.GetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  sAE = x.makeMessageType("aiserver.v1.GetProUserTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  oAE = x.makeMessageType("aiserver.v1.SetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  aAE = x.makeMessageType("aiserver.v1.SetProUserTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  lAE = x.makeMessageType("aiserver.v1.GetRepoNodeIdRequest", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }]),
  cAE = x.makeMessageType("aiserver.v1.GetRepoNodeIdResponse", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }]);
hr();
var uAE = {
  typeName: "aiserver.v1.BugbotAdminService",
  methods: {
    getTeamTrialEnd: {
      name: "GetTeamTrialEnd",
      I: eAE,
      O: tAE,
      kind: Se.Unary
    },
    setTeamTrialEnd: {
      name: "SetTeamTrialEnd",
      I: nAE,
      O: iAE,
      kind: Se.Unary
    },
    getProUserTrialEnd: {
      name: "GetProUserTrialEnd",
      I: rAE,
      O: sAE,
      kind: Se.Unary
    },
    setProUserTrialEnd: {
      name: "SetProUserTrialEnd",
      I: oAE,
      O: aAE,
      kind: Se.Unary
    },
    getRepoNodeId: {
      name: "GetRepoNodeId",
      I: lAE,
      O: cAE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var dAE = x.makeEnum("aiserver.v1.MetricScope", [{
    no: 0,
    name: "METRIC_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "METRIC_SCOPE_INVOCATION",
    localName: "INVOCATION"
  }, {
    no: 2,
    name: "METRIC_SCOPE_MACHINE",
    localName: "MACHINE"
  }, {
    no: 3,
    name: "METRIC_SCOPE_PROCESS",
    localName: "PROCESS"
  }, {
    no: 4,
    name: "METRIC_SCOPE_SUITE",
    localName: "SUITE"
  }, {
    no: 5,
    name: "METRIC_SCOPE_CASE",
    localName: "CASE"
  }, {
    no: 6,
    name: "METRIC_SCOPE_ITERATION",
    localName: "ITERATION"
  }]),
  N8c = x.makeEnum("aiserver.v1.InvocationStatus", [{
    no: 0,
    name: "INVOCATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INVOCATION_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "INVOCATION_STATUS_COMPLETED_SUCCESS",
    localName: "COMPLETED_SUCCESS"
  }, {
    no: 3,
    name: "INVOCATION_STATUS_COMPLETED_FAILURE",
    localName: "COMPLETED_FAILURE"
  }, {
    no: 4,
    name: "INVOCATION_STATUS_ABORTED",
    localName: "ABORTED"
  }]),
  cKs = x.makeMessageType("aiserver.v1.InvocationInfo", () => [{
    no: 1,
    name: "source_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "git_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "git_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "git_commit_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "git_dirty",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "triggered_by_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "client_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 11,
    name: "metadata",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  lbb = x.makeMessageType("aiserver.v1.MachineInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "host_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "ip_address",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "instance_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "os",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "arch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "metadata",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  cbb = x.makeMessageType("aiserver.v1.ProcessInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "machine_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pid",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "arch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "start_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "metadata",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  ubb = x.makeMessageType("aiserver.v1.TestSuiteInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "process_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "metadata",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  dbb = x.makeMessageType("aiserver.v1.TestCaseInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "suite_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conceptual_test_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "metadata",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  hbb = x.makeMessageType("aiserver.v1.IterationInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "case_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "iteration_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "start_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "duration_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "summary",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  hAE = x.makeMessageType("aiserver.v1.MetricTypeDetails", () => [{
    no: 1,
    name: "unit",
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
    name: "higher_is_better",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "tags",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  pbb = x.makeMessageType("aiserver.v1.MetricSample", () => [{
    no: 1,
    name: "base_metric_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scope_type",
    kind: "enum",
    T: x.getEnumType(dAE)
  }, {
    no: 3,
    name: "scope_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "t_rel_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "sample_index",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "value_numeric",
    kind: "scalar",
    T: 1,
    oneof: "value_type"
  }, {
    no: 7,
    name: "value_text",
    kind: "scalar",
    T: 9,
    oneof: "value_type"
  }, {
    no: 10,
    name: "unit",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "extra",
    kind: "message",
    T: _h,
    opt: !0
  }, {
    no: 9,
    name: "metric_type_details",
    kind: "message",
    T: hAE,
    opt: !0
  }]),
  pAE = x.makeMessageType("aiserver.v1.PerformanceData", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: cKs
  }, {
    no: 2,
    name: "machines",
    kind: "message",
    T: lbb,
    repeated: !0
  }, {
    no: 3,
    name: "processes",
    kind: "message",
    T: cbb,
    repeated: !0
  }, {
    no: 4,
    name: "suites",
    kind: "message",
    T: ubb,
    repeated: !0
  }, {
    no: 5,
    name: "cases",
    kind: "message",
    T: dbb,
    repeated: !0
  }, {
    no: 6,
    name: "iterations",
    kind: "message",
    T: hbb,
    repeated: !0
  }, {
    no: 7,
    name: "metric_samples",
    kind: "message",
    T: pbb,
    repeated: !0
  }]),
  mAE = x.makeMessageType("aiserver.v1.RecordPerformanceDataRequest", () => [{
    no: 1,
    name: "data",
    kind: "message",
    T: pAE
  }]),
  fAE = x.makeMessageType("aiserver.v1.RecordPerformanceDataResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  gAE = x.makeMessageType("aiserver.v1.UpsertInvocationRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: cKs
  }]),
  vAE = x.makeMessageType("aiserver.v1.UpsertInvocationResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "already_existed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: x.getEnumType(N8c)
  }]),
  mbb = x.makeMessageType("aiserver.v1.PerformanceChunk", () => [{
    no: 1,
    name: "machines",
    kind: "message",
    T: lbb,
    repeated: !0
  }, {
    no: 2,
    name: "processes",
    kind: "message",
    T: cbb,
    repeated: !0
  }, {
    no: 3,
    name: "suites",
    kind: "message",
    T: ubb,
    repeated: !0
  }, {
    no: 4,
    name: "cases",
    kind: "message",
    T: dbb,
    repeated: !0
  }, {
    no: 5,
    name: "iterations",
    kind: "message",
    T: hbb,
    repeated: !0
  }, {
    no: 6,
    name: "metrics",
    kind: "message",
    T: pbb,
    repeated: !0
  }]),
  _AE = x.makeMessageType("aiserver.v1.RecordPerformanceChunkRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9,
    oneof: "invocation_ref"
  }, {
    no: 2,
    name: "invocation_info",
    kind: "message",
    T: cKs,
    oneof: "invocation_ref"
  }, {
    no: 3,
    name: "chunk",
    kind: "message",
    T: mbb
  }]),
  bAE = x.makeMessageType("aiserver.v1.RecordPerformanceChunkResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "machines_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "processes_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "suites_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "cases_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "iterations_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "metric_samples_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  yAE = x.makeMessageType("aiserver.v1.RecordInvocationWithDataRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: cKs
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: mbb
  }]),
  SAE = x.makeMessageType("aiserver.v1.RecordInvocationWithDataResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  kAE = x.makeMessageType("aiserver.v1.UpdateInvocationStatusRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: x.getEnumType(N8c)
  }]),
  wAE = x.makeMessageType("aiserver.v1.UpdateInvocationStatusResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: x.getEnumType(N8c)
  }]);
hr();
var CAE = {
  typeName: "aiserver.v1.CiMetricsService",
  methods: {
    recordPerformanceData: {
      name: "RecordPerformanceData",
      I: mAE,
      O: fAE,
      kind: Se.Unary
    },
    upsertInvocation: {
      name: "UpsertInvocation",
      I: gAE,
      O: vAE,
      kind: Se.Unary
    },
    recordPerformanceChunk: {
      name: "RecordPerformanceChunk",
      I: _AE,
      O: bAE,
      kind: Se.Unary
    },
    recordInvocationWithData: {
      name: "RecordInvocationWithData",
      I: yAE,
      O: SAE,
      kind: Se.Unary
    },
    updateInvocationStatus: {
      name: "UpdateInvocationStatus",
      I: kAE,
      O: wAE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var fbb = x.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlRequest", []),
  gbb = x.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  TAE = x.makeMessageType("aiserver.v1.LogWhenTabTurnsOffRequest", () => [{
    no: 1,
    name: "stack_trace",
    kind: "scalar",
    T: 9
  }]),
  vbb = x.makeMessageType("aiserver.v1.LogWhenTabTurnsOffResponse", []);
hr();
var _bb = {
  typeName: "aiserver.v1.ClientLoggerService",
  methods: {
    getDebuggingDataUploadUrl: {
      name: "GetDebuggingDataUploadUrl",
      I: fbb,
      O: gbb,
      kind: Se.Unary
    },
    logWhenTabTurnsOff: {
      name: "LogWhenTabTurnsOff",
      I: TAE,
      O: vbb,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var bbb = x.makeMessageType("aiserver.v1.CodebaseRepositoryIdentity", () => [{
    no: 1,
    name: "host",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_path",
    kind: "scalar",
    T: 9
  }]),
  EAE = x.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: bbb,
    repeated: !0
  }]),
  IAE = x.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesResponse", []),
  xAE = x.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: bbb,
    repeated: !0
  }]),
  AAE = x.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyResponse", () => [{
    no: 1,
    name: "telemetry_allowed",
    kind: "scalar",
    T: 8
  }]);
hr();
var RAE = {
  typeName: "aiserver.v1.CodebaseProtectionService",
  methods: {
    reportWorkspaceRepositories: {
      name: "ReportWorkspaceRepositories",
      I: EAE,
      O: IAE,
      kind: Se.Unary
    },
    checkCodebaseTelemetryPolicy: {
      name: "CheckCodebaseTelemetryPolicy",
      I: xAE,
      O: AAE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var PAE = x.makeEnum("aiserver.v1.CodebaseKind", [{
    no: 0,
    name: "CODEBASE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 10,
    name: "CODEBASE_KIND_WORKSPACE_ROOT",
    localName: "WORKSPACE_ROOT"
  }, {
    no: 11,
    name: "CODEBASE_KIND_HOME_DIRECTORY",
    localName: "HOME_DIRECTORY"
  }, {
    no: 6,
    name: "CODEBASE_KIND_DOT_CURSOR",
    localName: "DOT_CURSOR"
  }, {
    no: 7,
    name: "CODEBASE_KIND_DOT_CLAUDE",
    localName: "DOT_CLAUDE"
  }, {
    no: 8,
    name: "CODEBASE_KIND_DOT_CODEX",
    localName: "DOT_CODEX"
  }, {
    no: 9,
    name: "CODEBASE_KIND_DOT_AGENTS",
    localName: "DOT_AGENTS"
  }, {
    no: 1,
    name: "CODEBASE_KIND_GIT_MAIN_WORKTREE_ROOT",
    localName: "GIT_MAIN_WORKTREE_ROOT"
  }, {
    no: 3,
    name: "CODEBASE_KIND_GIT_LINKED_WORKTREE_ROOT",
    localName: "GIT_LINKED_WORKTREE_ROOT"
  }, {
    no: 5,
    name: "CODEBASE_KIND_PLAIN_DIRECTORY",
    localName: "PLAIN_DIRECTORY"
  }, {
    no: 2,
    name: "CODEBASE_KIND_GIT_MAIN_WORKTREE_SUBDIRECTORY",
    localName: "GIT_MAIN_WORKTREE_SUBDIRECTORY"
  }, {
    no: 4,
    name: "CODEBASE_KIND_GIT_LINKED_WORKTREE_SUBDIRECTORY",
    localName: "GIT_LINKED_WORKTREE_SUBDIRECTORY"
  }]),
  MAE = x.makeEnum("aiserver.v1.CodebaseEnvironment", [{
    no: 0,
    name: "CODEBASE_ENVIRONMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODEBASE_ENVIRONMENT_USER_MACHINE",
    localName: "USER_MACHINE"
  }, {
    no: 2,
    name: "CODEBASE_ENVIRONMENT_CURSOR_CLOUD",
    localName: "CURSOR_CLOUD"
  }, {
    no: 3,
    name: "CODEBASE_ENVIRONMENT_SAND_BOX",
    localName: "SAND_BOX"
  }]),
  DAE = x.makeEnum("aiserver.v1.CodebaseSnapshotReason", [{
    no: 0,
    name: "CODEBASE_SNAPSHOT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODEBASE_SNAPSHOT_REASON_MANUAL",
    localName: "MANUAL"
  }, {
    no: 2,
    name: "CODEBASE_SNAPSHOT_REASON_AGENT_REQUEST_START",
    localName: "AGENT_REQUEST_START"
  }, {
    no: 3,
    name: "CODEBASE_SNAPSHOT_REASON_AGENT_REQUEST_END",
    localName: "AGENT_REQUEST_END"
  }]),
  NAE = x.makeMessageType("aiserver.v1.RegisterCodebaseRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: x.getEnumType(PAE)
  }, {
    no: 4,
    name: "environment",
    kind: "enum",
    T: x.getEnumType(MAE),
    opt: !0
  }]),
  LAE = x.makeMessageType("aiserver.v1.RegisterCodebaseResponse", []),
  OAE = x.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tree_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "enum",
    T: x.getEnumType(DAE)
  }]),
  FAE = x.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotResponse", []),
  BAE = x.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }]),
  UAE = x.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse", () => [{
    no: 1,
    name: "pending",
    kind: "message",
    T: jAE,
    oneof: "status"
  }, {
    no: 2,
    name: "verified",
    kind: "message",
    T: $AE,
    oneof: "status"
  }, {
    no: 3,
    name: "incomplete",
    kind: "message",
    T: HAE,
    oneof: "status"
  }]),
  jAE = x.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Pending", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Pending"
  }),
  $AE = x.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Verified", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Verified"
  }),
  HAE = x.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Incomplete", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Incomplete"
  }),
  WAE = x.makeMessageType("aiserver.v1.PackfileMetadata", () => [{
    no: 1,
    name: "pack_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content_sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }]),
  GAE = x.makeMessageType("aiserver.v1.PackfileUploadMethod", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: qAE,
    oneof: "method"
  }]),
  qAE = x.makeMessageType("aiserver.v1.PackfileUploadMethod.DirectChunkedUpload", () => [{
    no: 1,
    name: "chunk_size_bytes",
    kind: "scalar",
    T: 4
  }], {
    localName: "PackfileUploadMethod_DirectChunkedUpload"
  }),
  zAE = x.makeMessageType("aiserver.v1.CreatePackfileUploadRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "packfile",
    kind: "message",
    T: WAE
  }]),
  VAE = x.makeMessageType("aiserver.v1.CreatePackfileUploadResponse", () => [{
    no: 1,
    name: "upload_required",
    kind: "message",
    T: KAE,
    oneof: "result"
  }, {
    no: 2,
    name: "already_uploaded",
    kind: "message",
    T: YAE,
    oneof: "result"
  }]),
  KAE = x.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.UploadRequired", () => [{
    no: 1,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: GAE
  }], {
    localName: "CreatePackfileUploadResponse_UploadRequired"
  }),
  YAE = x.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.AlreadyUploaded", [], {
    localName: "CreatePackfileUploadResponse_AlreadyUploaded"
  }),
  XAE = x.makeMessageType("aiserver.v1.PackfileUploadCompletion", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: QAE,
    oneof: "completion"
  }]),
  QAE = x.makeMessageType("aiserver.v1.PackfileUploadCompletion.DirectChunkedUpload", [], {
    localName: "PackfileUploadCompletion_DirectChunkedUpload"
  }),
  ZAE = x.makeMessageType("aiserver.v1.CompletePackfileUploadRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "completion",
    kind: "message",
    T: XAE
  }]),
  JAE = x.makeMessageType("aiserver.v1.CompletePackfileUploadResponse", []),
  eRE = x.makeMessageType("aiserver.v1.UploadPackfileChunkRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunk_index",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  tRE = x.makeMessageType("aiserver.v1.UploadPackfileChunkResponse", []);
hr();
var nRE = {
  typeName: "aiserver.v1.CodebaseSnapshotService",
  methods: {
    registerCodebase: {
      name: "RegisterCodebase",
      I: NAE,
      O: LAE,
      kind: Se.Unary
    },
    registerCodebaseSnapshot: {
      name: "RegisterCodebaseSnapshot",
      I: OAE,
      O: FAE,
      kind: Se.Unary
    },
    getCodebaseSnapshotStatus: {
      name: "GetCodebaseSnapshotStatus",
      I: BAE,
      O: UAE,
      kind: Se.Unary
    },
    createPackfileUpload: {
      name: "CreatePackfileUpload",
      I: zAE,
      O: VAE,
      kind: Se.Unary
    },
    completePackfileUpload: {
      name: "CompletePackfileUpload",
      I: ZAE,
      O: JAE,
      kind: Se.Unary
    },
    uploadPackfileChunk: {
      name: "UploadPackfileChunk",
      I: eRE,
      O: tRE,
      kind: Se.Unary
    }
  }
};
E(), Lzo(), hr();
var ybb = {
  typeName: "aiserver.v1.ConversationsService",
  methods: {
    getCommitMetrics: {
      name: "GetCommitMetrics",
      I: Dzo,
      O: Nzo,
      kind: Se.Unary
    },
    getCommitMetricsByFilePath: {
      name: "GetCommitMetricsByFilePath",
      I: TVd,
      O: Nzo,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var iRE = x.makeMessageType("aiserver.v1.CursorPredictionConfigRequest", []),
  rRE = x.makeMessageType("aiserver.v1.CursorPredictionModel", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "radius",
    kind: "scalar",
    T: 5
  }]),
  sRE = x.makeMessageType("aiserver.v1.CursorPredictionConfigResponse", () => [{
    no: 1,
    name: "models",
    kind: "message",
    T: rRE,
    repeated: !0
  }, {
    no: 2,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "heuristics",
    kind: "enum",
    T: x.getEnumType(oRE),
    repeated: !0
  }]),
  oRE = x.makeEnum("aiserver.v1.CursorPredictionConfigResponse.Heuristic", [{
    no: 0,
    name: "HEURISTIC_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTIC_DISABLE_IN_LAST_CPP_SUGGESTION",
    localName: "DISABLE_IN_LAST_CPP_SUGGESTION"
  }]);
hr();
var aRE = {
  typeName: "aiserver.v1.CursorPredictionService",
  methods: {
    cursorPredictionConfig: {
      name: "CursorPredictionConfig",
      I: iRE,
      O: sRE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr(), AP();