T(), T();
var E0 = t.makeMessageType("aiserver.v1.UsefulType", () => [{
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
  x3a = t.makeMessageType("aiserver.v1.Opus2ChainApplyPlanRequest", () => [{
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
  B3a = t.makeMessageType("aiserver.v1.Opus2ChainApplyPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  F3a = t.makeMessageType("aiserver.v1.SortUsefulTypesNaiveRequest", () => [{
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
    T: q3a
  }, {
    no: 4,
    name: "useful_types",
    kind: "message",
    T: E0,
    repeated: !0
  }]),
  q3a = t.makeMessageType("aiserver.v1.SortUsefulTypesNaiveRequest.IRange", () => [{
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
  H3a = t.makeMessageType("aiserver.v1.SortUsefulTypesNaiveResponse", () => [{
    no: 1,
    name: "useful_types",
    kind: "message",
    T: E0,
    repeated: !0
  }]),
  V3a = t.makeMessageType("aiserver.v1.Opus2ChainReflectRequest", () => [{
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
    T: ty
  }]),
  W3a = t.makeMessageType("aiserver.v1.Opus2ChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: Y3a
  }]),
  K3a = t.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.AcceptDecision", [], {
    localName: "Opus2ChainReflectResponse_AcceptDecision"
  }),
  $3a = t.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "Opus2ChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  z3a = t.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "Opus2ChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  Y3a = t.makeMessageType("aiserver.v1.Opus2ChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: K3a,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: $3a,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: z3a,
    oneof: "decision"
  }], {
    localName: "Opus2ChainReflectResponse_Decision"
  }),
  j3a = t.makeMessageType("aiserver.v1.V0ChainRunRequest", () => [{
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
    T: kt,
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
    T: E0,
    repeated: !0
  }, {
    no: 10,
    name: "prompt",
    kind: "message",
    T: ole
  }, {
    no: 9,
    name: "debug_info",
    kind: "message",
    T: is
  }]),
  X3a = t.makeMessageType("aiserver.v1.V0ChainRunResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  ole = t.makeMessageType("aiserver.v1.HallucinatedFunctionsProtoPrompt", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }]),
  J3a = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest", () => [{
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
    T: kt,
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
    T: is
  }, {
    no: 20,
    name: "prompt",
    kind: "message",
    T: ole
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
    T: La,
    repeated: !0
  }, {
    no: 13,
    name: "diff_to_base_branch",
    kind: "message",
    T: Z3a
  }, {
    no: 16,
    name: "branch_diff_files",
    kind: "message",
    T: ile,
    repeated: !0
  }, {
    no: 14,
    name: "diff_history_files",
    kind: "message",
    T: ile,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: nBa,
    opt: !0
  }, {
    no: 15,
    name: "plan_version",
    kind: "enum",
    T: t.getEnumType(Q3a)
  }, {
    no: 17,
    name: "context_ast",
    kind: "message",
    T: DQ
  }]),
  Q3a = t.makeEnum("aiserver.v1.Opus2ChainPlanRequest.OpusPlanVersion", [{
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
  Z3a = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.BranchDiff", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: eBa,
    repeated: !0
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: fu,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_BranchDiff"
  }),
  eBa = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.BranchDiff.FileDiff", () => [{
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
  ile = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.File", () => [{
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
  nBa = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: aBa,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: tBa,
    repeated: !0
  }], {
    localName: "Opus2ChainPlanRequest_CodebaseInformation"
  }),
  aBa = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation.File", () => [{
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
  tBa = t.makeMessageType("aiserver.v1.Opus2ChainPlanRequest.CodebaseInformation.QA", () => [{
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
  rBa = t.makeMessageType("aiserver.v1.Opus2ChainPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  sBa = {
    typeName: "aiserver.v1.HallucinatedFunctionsService",
    methods: {
      v0ChainRun: {
        name: "V0ChainRun",
        I: j3a,
        O: X3a,
        kind: c.ServerStreaming
      },
      opus2ChainPlan: {
        name: "Opus2ChainPlan",
        I: J3a,
        O: rBa,
        kind: c.ServerStreaming
      },
      opus2ChainApplyPlan: {
        name: "Opus2ChainApplyPlan",
        I: x3a,
        O: B3a,
        kind: c.ServerStreaming
      },
      opus2ChainReflect: {
        name: "Opus2ChainReflect",
        I: V3a,
        O: W3a,
        kind: c.ServerStreaming
      },
      sortUsefulTypesNaive: {
        name: "SortUsefulTypesNaive",
        I: F3a,
        O: H3a,
        kind: c.Unary
      }
    }
  };
T(), T();
var oBa = t.makeMessageType("aiserver.v1.HealthEmptyRequest", []),
  xC = t.makeMessageType("aiserver.v1.HealthRequest", () => [{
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
  xu = t.makeMessageType("aiserver.v1.HealthResponse", () => [{
    no: 1,
    name: "payload",
    kind: "scalar",
    T: 9
  }]),
  iBa = {
    typeName: "aiserver.v1.HealthService",
    methods: {
      ping: {
        name: "Ping",
        I: xC,
        O: xu,
        kind: c.Unary
      },
      unary: {
        name: "Unary",
        I: oBa,
        O: xu,
        kind: c.Unary
      },
      stream: {
        name: "Stream",
        I: xC,
        O: xu,
        kind: c.ServerStreaming
      },
      streamSSE: {
        name: "StreamSSE",
        I: xC,
        O: xu,
        kind: c.ServerStreaming
      },
      streamBidi: {
        name: "StreamBidi",
        I: xC,
        O: xu,
        kind: c.BiDiStreaming
      },
      streamBidiSSE: {
        name: "StreamBidiSSE",
        I: ks,
        O: xu,
        kind: c.ServerStreaming
      },
      streamBidiPoll: {
        name: "StreamBidiPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();
var lBa = t.makeMessageType("aiserver.v1.HasSeenAdRequest", () => [{
    no: 1,
    name: "ad_id",
    kind: "scalar",
    T: 9
  }]),
  mBa = t.makeMessageType("aiserver.v1.HasSeenAdResponse", () => [{
    no: 1,
    name: "has_seen",
    kind: "scalar",
    T: 8
  }]),
  cBa = t.makeMessageType("aiserver.v1.MarkAdAsSeenRequest", () => [{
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
  dBa = t.makeMessageType("aiserver.v1.MarkAdAsSeenResponse", []),
  uBa = t.makeMessageType("aiserver.v1.ResetUserAdViewsRequest", []),
  pBa = t.makeMessageType("aiserver.v1.ResetUserAdViewsResponse", []),
  _Ba = t.makeMessageType("aiserver.v1.GetAllAdPreviewsRequest", []),
  TBa = t.makeMessageType("aiserver.v1.InAppAdVariantPreview", () => [{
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
  gBa = t.makeMessageType("aiserver.v1.InAppAdPreview", () => [{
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
    T: TBa,
    repeated: !0
  }]),
  kBa = t.makeMessageType("aiserver.v1.GetAllAdPreviewsResponse", () => [{
    no: 1,
    name: "ads",
    kind: "message",
    T: gBa,
    repeated: !0
  }]),
  vBa = {
    typeName: "aiserver.v1.InAppAdService",
    methods: {
      hasSeenAd: {
        name: "HasSeenAd",
        I: lBa,
        O: mBa,
        kind: c.Unary
      },
      markAdAsSeen: {
        name: "MarkAdAsSeen",
        I: cBa,
        O: dBa,
        kind: c.Unary
      },
      resetUserAdViews: {
        name: "ResetUserAdViews",
        I: uBa,
        O: pBa,
        kind: c.Unary
      },
      getAllAdPreviews: {
        name: "GetAllAdPreviews",
        I: _Ba,
        O: kBa,
        kind: c.Unary
      }
    }
  };
T(), T();