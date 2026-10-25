var H8c = x.makeMessageType("aiserver.v1.UsefulType", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "score",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  qME = x.makeMessageType("aiserver.v1.Opus2ChainApplyPlanRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "implementation_start_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "implementation_end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "apply_plan",
    kind: "scalar",
    T: 9
  }]),
  zME = x.makeMessageType("aiserver.v1.Opus2ChainApplyPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  VME = x.makeMessageType("aiserver.v1.SortUsefulTypesNaiveRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "query_range",
    kind: "message",
    T: KME
  }, {
    no: 4,
    name: "useful_types",
    kind: "message",
    T: H8c,
    repeated: !0
  }]),
  KME = x.makeMessageType("aiserver.v1.SortUsefulTypesNaiveRequest.IRange", () => [{
    no: 1,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_column",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_column",
    kind: "scalar",
    T: 5
  }], {
    localName: "SortUsefulTypesNaiveRequest_IRange"
  }),
  YME = x.makeMessageType("aiserver.v1.SortUsefulTypesNaiveResponse", () => [{
    no: 1,
    name: "useful_types",
    kind: "message",
    T: H8c,
    repeated: !0
  }]),
  XME = x.makeMessageType("aiserver.v1.Opus2ChainReflectRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "old_file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "implementation_start_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "implementation_end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "new_implementation_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "call_site_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 7,
    name: "function_name",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "lints",
    kind: "message",
    T: ivn
  }]),
  QME = x.makeMessageType("aiserver.v1.Opus2ChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: tDE
  }]),
  ZME = x.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.AcceptDecision", [], {
    localName: "Opus2ChainReflectResponse_AcceptDecision"
  }),
  JME = x.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "Opus2ChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  eDE = x.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "Opus2ChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  tDE = x.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: ZME,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: JME,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: eDE,
    oneof: "decision"
  }], {
    localName: "Opus2ChainReflectResponse_Decision"
  }),
  nDE = x.makeMessageType("aiserver.v1.V0ChainRunRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "implementation_start_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "implementation_end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "diff_history",
    kind: "message",
    T: Bte,
    repeated: !0
  }, {
    no: 6,
    name: "call_site_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 7,
    name: "function_name",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "useful_types",
    kind: "message",
    T: H8c,
    repeated: !0
  }, {
    no: 10,
    name: "prompt",
    kind: "message",
    T: Jbb
  }, {
    no: 9,
    name: "debug_info",
    kind: "message",
    T: NAe
  }]),
  iDE = x.makeMessageType("aiserver.v1.V0ChainRunResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  Jbb = x.makeMessageType("aiserver.v1.HallucinatedFunctionsProtoPrompt", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "context_items",
    kind: "message",
    T: yyt,
    repeated: !0
  }]),
  rDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "implementation_start_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "implementation_end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "diff_history",
    kind: "message",
    T: Bte,
    repeated: !0
  }, {
    no: 6,
    name: "call_site_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 7,
    name: "function_name",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "debug_info",
    kind: "message",
    T: NAe
  }, {
    no: 20,
    name: "prompt",
    kind: "message",
    T: Jbb
  }, {
    no: 10,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "scored_codebase_context",
    kind: "message",
    T: Z9,
    repeated: !0
  }, {
    no: 13,
    name: "diff_to_base_branch",
    kind: "message",
    T: oDE
  }, {
    no: 16,
    name: "branch_diff_files",
    kind: "message",
    T: eyb,
    repeated: !0
  }, {
    no: 14,
    name: "diff_history_files",
    kind: "message",
    T: eyb,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: lDE,
    opt: !0
  }, {
    no: 15,
    name: "plan_version",
    kind: "enum",
    T: x.getEnumType(sDE)
  }, {
    no: 17,
    name: "context_ast",
    kind: "message",
    T: hqo
  }]),
  sDE = x.makeEnum("aiserver.v1.Opus2ChainPlanRequest.OpusPlanVersion", [{
    no: 0,
    name: "OPUS_PLAN_VERSION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OPUS_PLAN_VERSION_V0",
    localName: "V0"
  }, {
    no: 2,
    name: "OPUS_PLAN_VERSION_V1_MORE_CONTEXT_AND_GUIDELINES",
    localName: "V1_MORE_CONTEXT_AND_GUIDELINES"
  }]),
  oDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.BranchDiff", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: aDE,
    repeated: !0
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: Y$e,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_BranchDiff"
  }),
  aDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.BranchDiff.FileDiff", () => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "too_big",
    kind: "scalar",
    T: 8
  }], {
    localName: "Opus2ChainPlanRequest_BranchDiff_FileDiff"
  }),
  eyb = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "Opus2ChainPlanRequest_File"
  }),
  lDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: cDE,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: uDE,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_CodebaseInformation"
  }),
  cDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "interesting_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_CodebaseInformation_File"
  }),
  uDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation.QA", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "answer",
    kind: "scalar",
    T: 9
  }], {
    localName: "Opus2ChainPlanRequest_CodebaseInformation_QA"
  }),
  dDE = x.makeMessageType("aiserver.v1.Opus2ChainPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]);
hr();
var hDE = {
  typeName: "aiserver.v1.HallucinatedFunctionsService",
  methods: {
    v0ChainRun: {
      name: "V0ChainRun",
      I: nDE,
      O: iDE,
      kind: Se.ServerStreaming
    },
    opus2ChainPlan: {
      name: "Opus2ChainPlan",
      I: rDE,
      O: dDE,
      kind: Se.ServerStreaming
    },
    opus2ChainApplyPlan: {
      name: "Opus2ChainApplyPlan",
      I: qME,
      O: zME,
      kind: Se.ServerStreaming
    },
    opus2ChainReflect: {
      name: "Opus2ChainReflect",
      I: XME,
      O: QME,
      kind: Se.ServerStreaming
    },
    sortUsefulTypesNaive: {
      name: "SortUsefulTypesNaive",
      I: VME,
      O: YME,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var pDE = x.makeMessageType("aiserver.v1.HealthEmptyRequest", []),
  fKs = x.makeMessageType("aiserver.v1.HealthRequest", () => [{
    no: 1,
    name: "payload",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "simulate_error",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  kUn = x.makeMessageType("aiserver.v1.HealthResponse", () => [{
    no: 1,
    name: "payload",
    kind: "scalar",
    T: 9
  }]);
hr(), lRn();
var tyb = {
  typeName: "aiserver.v1.HealthService",
  methods: {
    ping: {
      name: "Ping",
      I: fKs,
      O: kUn,
      kind: Se.Unary
    },
    unary: {
      name: "Unary",
      I: pDE,
      O: kUn,
      kind: Se.Unary
    },
    stream: {
      name: "Stream",
      I: fKs,
      O: kUn,
      kind: Se.ServerStreaming
    },
    streamSSE: {
      name: "StreamSSE",
      I: fKs,
      O: kUn,
      kind: Se.ServerStreaming
    },
    streamBidi: {
      name: "StreamBidi",
      I: fKs,
      O: kUn,
      kind: Se.BiDiStreaming
    },
    streamBidiSSE: {
      name: "StreamBidiSSE",
      I: $Pe,
      O: kUn,
      kind: Se.ServerStreaming
    },
    streamBidiPoll: {
      name: "StreamBidiPoll",
      I: kze,
      O: wze,
      kind: Se.ServerStreaming
    }
  }
};
l3l(), E(), E(), hr(), Dtt();