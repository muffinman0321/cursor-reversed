I(), I(), yi(), UGt(), J$(), Su(), i4(), QX(), tQu(), Nu();
var nea = S.makeMessageType("aiserver.v1.UsefulType", () => [{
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
  Wcy = S.makeMessageType("aiserver.v1.Opus2ChainApplyPlanRequest", () => [{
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
  Gcy = S.makeMessageType("aiserver.v1.Opus2ChainApplyPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  jcy = S.makeMessageType("aiserver.v1.SortUsefulTypesNaiveRequest", () => [{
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
    T: Vcy
  }, {
    no: 4,
    name: "useful_types",
    kind: "message",
    T: nea,
    repeated: !0
  }]),
  Vcy = S.makeMessageType("aiserver.v1.SortUsefulTypesNaiveRequest.IRange", () => [{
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
  qcy = S.makeMessageType("aiserver.v1.SortUsefulTypesNaiveResponse", () => [{
    no: 1,
    name: "useful_types",
    kind: "message",
    T: nea,
    repeated: !0
  }]),
  zcy = S.makeMessageType("aiserver.v1.Opus2ChainReflectRequest", () => [{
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
    T: BGt
  }]),
  Kcy = S.makeMessageType("aiserver.v1.Opus2ChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: Qcy
  }]),
  Ycy = S.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.AcceptDecision", [], {
    localName: "Opus2ChainReflectResponse_AcceptDecision"
  }),
  Xcy = S.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "Opus2ChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  Zcy = S.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "Opus2ChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  Qcy = S.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: Ycy,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: Xcy,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: Zcy,
    oneof: "decision"
  }], {
    localName: "Opus2ChainReflectResponse_Decision"
  }),
  Jcy = S.makeMessageType("aiserver.v1.V0ChainRunRequest", () => [{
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
    T: Lq,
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
    T: nea,
    repeated: !0
  }, {
    no: 10,
    name: "prompt",
    kind: "message",
    T: J8p
  }, {
    no: 9,
    name: "debug_info",
    kind: "message",
    T: Bve
  }]),
  ely = S.makeMessageType("aiserver.v1.V0ChainRunResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  J8p = S.makeMessageType("aiserver.v1.HallucinatedFunctionsProtoPrompt", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "context_items",
    kind: "message",
    T: ktt,
    repeated: !0
  }]),
  tly = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest", () => [{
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
    T: Lq,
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
    T: Bve
  }, {
    no: 20,
    name: "prompt",
    kind: "message",
    T: J8p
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
    T: _F,
    repeated: !0
  }, {
    no: 13,
    name: "diff_to_base_branch",
    kind: "message",
    T: ily
  }, {
    no: 16,
    name: "branch_diff_files",
    kind: "message",
    T: e7p,
    repeated: !0
  }, {
    no: 14,
    name: "diff_history_files",
    kind: "message",
    T: e7p,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: sly,
    opt: !0
  }, {
    no: 15,
    name: "plan_version",
    kind: "enum",
    T: S.getEnumType(nly)
  }, {
    no: 17,
    name: "context_ast",
    kind: "message",
    T: Jio
  }]),
  nly = S.makeEnum("aiserver.v1.Opus2ChainPlanRequest.OpusPlanVersion", [{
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
  ily = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.BranchDiff", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: rly,
    repeated: !0
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: ELe,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_BranchDiff"
  }),
  rly = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.BranchDiff.FileDiff", () => [{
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
  e7p = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.File", () => [{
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
  sly = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: oly,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: aly,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_CodebaseInformation"
  }),
  oly = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation.File", () => [{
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
  aly = S.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation.QA", () => [{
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
  cly = S.makeMessageType("aiserver.v1.Opus2ChainPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]);
yi();
var lly = {
  typeName: "aiserver.v1.HallucinatedFunctionsService",
  methods: {
    v0ChainRun: {
      name: "V0ChainRun",
      I: Jcy,
      O: ely,
      kind: se.ServerStreaming
    },
    opus2ChainPlan: {
      name: "Opus2ChainPlan",
      I: tly,
      O: cly,
      kind: se.ServerStreaming
    },
    opus2ChainApplyPlan: {
      name: "Opus2ChainApplyPlan",
      I: Wcy,
      O: Gcy,
      kind: se.ServerStreaming
    },
    opus2ChainReflect: {
      name: "Opus2ChainReflect",
      I: zcy,
      O: Kcy,
      kind: se.ServerStreaming
    },
    sortUsefulTypesNaive: {
      name: "SortUsefulTypesNaive",
      I: jcy,
      O: qcy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var uly = S.makeMessageType("aiserver.v1.HealthEmptyRequest", []),
  Sbr = S.makeMessageType("aiserver.v1.HealthRequest", () => [{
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
  IJt = S.makeMessageType("aiserver.v1.HealthResponse", () => [{
    no: 1,
    name: "payload",
    kind: "scalar",
    T: 9
  }]);
yi(), szt();
var t7p = {
  typeName: "aiserver.v1.HealthService",
  methods: {
    ping: {
      name: "Ping",
      I: Sbr,
      O: IJt,
      kind: se.Unary
    },
    unary: {
      name: "Unary",
      I: uly,
      O: IJt,
      kind: se.Unary
    },
    stream: {
      name: "Stream",
      I: Sbr,
      O: IJt,
      kind: se.ServerStreaming
    },
    streamSSE: {
      name: "StreamSSE",
      I: Sbr,
      O: IJt,
      kind: se.ServerStreaming
    },
    streamBidi: {
      name: "StreamBidi",
      I: Sbr,
      O: IJt,
      kind: se.BiDiStreaming
    },
    streamBidiSSE: {
      name: "StreamBidiSSE",
      I: Qbe,
      O: IJt,
      kind: se.ServerStreaming
    },
    streamBidiPoll: {
      name: "StreamBidiPoll",
      I: CNe,
      O: TNe,
      kind: se.ServerStreaming
    }
  }
};
I(), I(), yi();
var n7p = S.makeMessageType("aiserver.v1.HasSeenAdRequest", () => [{
    no: 1,
    name: "ad_id",
    kind: "scalar",
    T: 9
  }]),
  dly = S.makeMessageType("aiserver.v1.HasSeenAdResponse", () => [{
    no: 1,
    name: "has_seen",
    kind: "scalar",
    T: 8
  }]),
  i7p = S.makeMessageType("aiserver.v1.MarkAdAsSeenRequest", () => [{
    no: 1,
    name: "ad_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "analytics_variant",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hly = S.makeMessageType("aiserver.v1.MarkAdAsSeenResponse", []),
  ply = S.makeMessageType("aiserver.v1.ResetUserAdViewsRequest", []),
  mly = S.makeMessageType("aiserver.v1.ResetUserAdViewsResponse", []),
  gly = S.makeMessageType("aiserver.v1.GetAllAdPreviewsRequest", []),
  fly = S.makeMessageType("aiserver.v1.InAppAdVariantPreview", () => [{
    no: 1,
    name: "variant_label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ad_bytes",
    kind: "scalar",
    T: 12
  }]),
  vly = S.makeMessageType("aiserver.v1.InAppAdPreview", () => [{
    no: 1,
    name: "ad_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "gates",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "experiments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "source_file_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "variants",
    kind: "message",
    T: fly,
    repeated: !0
  }]),
  _ly = S.makeMessageType("aiserver.v1.GetAllAdPreviewsResponse", () => [{
    no: 1,
    name: "ads",
    kind: "message",
    T: vly,
    repeated: !0
  }]);
yi();
var iea = {
  typeName: "aiserver.v1.InAppAdService",
  methods: {
    hasSeenAd: {
      name: "HasSeenAd",
      I: n7p,
      O: dly,
      kind: se.Unary
    },
    markAdAsSeen: {
      name: "MarkAdAsSeen",
      I: i7p,
      O: hly,
      kind: se.Unary
    },
    resetUserAdViews: {
      name: "ResetUserAdViews",
      I: ply,
      O: mly,
      kind: se.Unary
    },
    getAllAdPreviews: {
      name: "GetAllAdPreviews",
      I: gly,
      O: _ly,
      kind: se.Unary
    }
  }
};
I(), I(), yi(), C8e();