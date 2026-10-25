var uIE = x.makeMessageType("aiserver.v1.ReportModeSelectionRequest", () => [{
    no: 1,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "debug_info",
    kind: "message",
    T: NAe
  }]),
  dIE = x.makeMessageType("aiserver.v1.ReportModeSelectionResponse", []),
  hIE = x.makeMessageType("aiserver.v1.RecordAcceptedPatchRequest", () => [{
    no: 1,
    name: "patch_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "patch_string",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reflection",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "debug_info",
    kind: "message",
    T: NAe
  }]),
  pIE = x.makeMessageType("aiserver.v1.RecordAcceptedPatchResponse", []),
  mIE = x.makeMessageType("aiserver.v1.OpusChainGetFilePathsRequest", () => [{
    no: 1,
    name: "ans",
    kind: "scalar",
    T: 9
  }]),
  fIE = x.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "message",
    T: gIE,
    repeated: !0
  }]),
  gIE = x.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse.Path", () => [{
    no: 1,
    name: "raw_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "interesting_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }], {
    localName: "OpusChainGetFilePathsResponse_Path"
  }),
  vIE = x.makeMessageType("aiserver.v1.OpusChainReflectRequest", () => [{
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
    name: "new_file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "patch_string",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "override_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "override_token_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "lints",
    kind: "message",
    T: ivn
  }]),
  _IE = x.makeMessageType("aiserver.v1.OpusChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: kIE
  }]),
  bIE = x.makeMessageType("aiserver.v1.OpusChainReflectResponse.AcceptDecision", [], {
    localName: "OpusChainReflectResponse_AcceptDecision"
  }),
  yIE = x.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "OpusChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  SIE = x.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "OpusChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  kIE = x.makeMessageType("aiserver.v1.OpusChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: bIE,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: yIE,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: SIE,
    oneof: "decision"
  }], {
    localName: "OpusChainReflectResponse_Decision"
  }),
  wIE = x.makeMessageType("aiserver.v1.OpusChainGetFileInstructionRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }]),
  CIE = x.makeMessageType("aiserver.v1.OpusChainGetFileInstructionResponse", () => [{
    no: 1,
    name: "file_instruction",
    kind: "scalar",
    T: 9
  }]),
  TIE = x.makeMessageType("aiserver.v1.OpusChainGetPlanRequest", () => [{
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
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "originating_reflection",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "override_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "override_token_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "scored_codebase_context",
    kind: "message",
    T: Z9,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: EIE,
    opt: !0
  }]),
  EIE = x.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: IIE,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: xIE,
    repeated: !0
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation"
  }),
  IIE = x.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.File", () => [{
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
    localName: "OpusChainGetPlanRequest_CodebaseInformation_File"
  }),
  xIE = x.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.QA", () => [{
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
    localName: "OpusChainGetPlanRequest_CodebaseInformation_QA"
  }),
  AIE = x.makeMessageType("aiserver.v1.OpusChainGetPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]);
hr();
var RIE = {
  typeName: "aiserver.v1.AiBranchService",
  methods: {
    opusChainGetPlan: {
      name: "OpusChainGetPlan",
      I: TIE,
      O: AIE,
      kind: Se.ServerStreaming
    },
    opusChainGetFileInstruction: {
      name: "OpusChainGetFileInstruction",
      I: wIE,
      O: CIE,
      kind: Se.Unary
    },
    opusChainReflect: {
      name: "OpusChainReflect",
      I: vIE,
      O: _IE,
      kind: Se.ServerStreaming
    },
    opusChainGetFilePaths: {
      name: "OpusChainGetFilePaths",
      I: mIE,
      O: fIE,
      kind: Se.Unary
    },
    recordAcceptedPatch: {
      name: "RecordAcceptedPatch",
      I: hIE,
      O: pIE,
      kind: Se.Unary
    },
    reportModeSelection: {
      name: "ReportModeSelection",
      I: uIE,
      O: dIE,
      kind: Se.Unary
    }
  }
};
E(), lRn(), hr();
var PIE = {
  typeName: "aiserver.v1.BidiService",
  methods: {
    bidiAppend: {
      name: "BidiAppend",
      I: vSf,
      O: _Sf,
      kind: Se.Unary
    }
  }
};
oug(), E(), ju(), hr(), lRn();
var tbb = {
    typeName: "aiserver.v1.ChatService",
    methods: {
      streamUnifiedChat: {
        name: "StreamUnifiedChat",
        I: p6e,
        O: ovn,
        kind: Se.ServerStreaming
      },
      streamUnifiedChatWithTools: {
        name: "StreamUnifiedChatWithTools",
        I: QTr,
        O: K$e,
        kind: Se.BiDiStreaming
      },
      streamUnifiedChatWithToolsSSE: {
        name: "StreamUnifiedChatWithToolsSSE",
        I: $Pe,
        O: K$e,
        kind: Se.ServerStreaming
      },
      streamUnifiedChatWithToolsPoll: {
        name: "StreamUnifiedChatWithToolsPoll",
        I: kze,
        O: wze,
        kind: Se.ServerStreaming
      },
      streamUnifiedChatWithToolsIdempotent: {
        name: "StreamUnifiedChatWithToolsIdempotent",
        I: NHo,
        O: ZTr,
        kind: Se.BiDiStreaming
      },
      streamUnifiedChatWithToolsIdempotentSSE: {
        name: "StreamUnifiedChatWithToolsIdempotentSSE",
        I: $Pe,
        O: ZTr,
        kind: Se.ServerStreaming
      },
      streamUnifiedChatWithToolsIdempotentPoll: {
        name: "StreamUnifiedChatWithToolsIdempotentPoll",
        I: kze,
        O: wze,
        kind: Se.ServerStreaming
      },
      getConversationSummary: {
        name: "GetConversationSummary",
        I: p6e,
        O: Tve,
        kind: Se.Unary
      },
      streamSpeculativeSummaries: {
        name: "StreamSpeculativeSummaries",
        I: p6e,
        O: Tve,
        kind: Se.ServerStreaming
      },
      warmStreamUnifiedChatWithTools: {
        name: "WarmStreamUnifiedChatWithTools",
        I: p6e,
        O: uEr,
        kind: Se.Unary
      },
      getPromptDryRun: {
        name: "GetPromptDryRun",
        I: p6e,
        O: qWo,
        kind: Se.Unary
      },
      streamFullFileCmdK: {
        name: "StreamFullFileCmdK",
        I: p6e,
        O: K$e,
        kind: Se.ServerStreaming
      },
      warmFullFileCmdK: {
        name: "WarmFullFileCmdK",
        I: p6e,
        O: uEr,
        kind: Se.Unary
      },
      convertOALToNAL: {
        name: "ConvertOALToNAL",
        I: lGo,
        O: cGo,
        kind: Se.Unary
      }
    }
  },
  MIE = {
    typeName: "aiserver.v1.ReplayChatService",
    methods: {
      streamReplayChat: {
        name: "StreamReplayChat",
        I: RHo,
        O: K$e,
        kind: Se.ServerStreaming
      }
    }
  };
E(), MGo(), hr();
var DIE = {
  typeName: "aiserver.v1.FileSyncService",
  methods: {
    fSUploadFile: {
      name: "FSUploadFile",
      I: xGo,
      O: AGo,
      kind: Se.Unary
    },
    fSSyncFile: {
      name: "FSSyncFile",
      I: RGo,
      O: PGo,
      kind: Se.Unary
    },
    fSIsEnabledForUser: {
      name: "FSIsEnabledForUser",
      I: y4d,
      O: S4d,
      kind: Se.Unary
    },
    fSConfig: {
      name: "FSConfig",
      I: R4d,
      O: P4d,
      kind: Se.Unary
    },
    fSGetFileContents: {
      name: "FSGetFileContents",
      I: k4d,
      O: w4d,
      kind: Se.Unary
    },
    fSGetMultiFileContents: {
      name: "FSGetMultiFileContents",
      I: T4d,
      O: I4d,
      kind: Se.Unary
    },
    fSInternalSyncFile: {
      name: "FSInternalSyncFile",
      I: RGo,
      O: PGo,
      kind: Se.Unary
    },
    fSInternalUploadFile: {
      name: "FSInternalUploadFile",
      I: xGo,
      O: AGo,
      kind: Se.Unary
    },
    fSInternalHealthCheck: {
      name: "FSInternalHealthCheck",
      I: x4d,
      O: A4d,
      kind: Se.Unary
    }
  }
};
Enl(), E(), Aoi(), hr();
var SUn = {
  typeName: "aiserver.v1.CmdKService",
  methods: {
    streamCmdK: {
      name: "StreamCmdK",
      I: sqo,
      O: lqo,
      kind: Se.ServerStreaming
    },
    streamHypermode: {
      name: "StreamHypermode",
      I: P7d,
      O: lqo,
      kind: Se.ServerStreaming
    },
    rerankCmdKContext: {
      name: "RerankCmdKContext",
      I: FEr,
      O: x7d,
      kind: Se.Unary
    },
    streamTerminalCmdK: {
      name: "StreamTerminalCmdK",
      I: aqo,
      O: N7d,
      kind: Se.ServerStreaming
    },
    rerankTerminalCmdKContext: {
      name: "RerankTerminalCmdKContext",
      I: A7d,
      O: R7d,
      kind: Se.Unary
    },
    getRelevantChunks: {
      name: "GetRelevantChunks",
      I: G7d,
      O: q7d,
      kind: Se.ServerStreaming
    }
  }
};
E(), t8d(), hr();
var NIE = {
  typeName: "aiserver.v1.FastApplyService",
  methods: {
    reportEditFate: {
      name: "ReportEditFate",
      I: Q7d,
      O: Z7d,
      kind: Se.Unary
    },
    warmApply: {
      name: "WarmApply",
      I: J7d,
      O: e8d,
      kind: Se.Unary
    }
  }
};
E(), m8d(), hr();
var LIE = {
  typeName: "aiserver.v1.LinterService",
  methods: {
    lintFile: {
      name: "LintFile",
      I: l8d,
      O: u8d,
      kind: Se.Unary
    },
    lintChunk: {
      name: "LintChunk",
      I: r8d,
      O: s8d,
      kind: Se.Unary
    },
    lintFimChunk: {
      name: "LintFimChunk",
      I: o8d,
      O: a8d,
      kind: Se.Unary
    },
    lintExplanation: {
      name: "LintExplanation",
      I: dqo,
      O: n8d,
      kind: Se.ServerStreaming
    },
    lintExplanation2: {
      name: "LintExplanation2",
      I: dqo,
      O: i8d,
      kind: Se.Unary
    }
  }
};
Cze(), UTi(), Uug(), E(), E(), hr();
var nbb = x.makeMessageType("aiserver.v1.User", () => [{
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "email_verified",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "updated_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  OIE = x.makeMessageType("aiserver.v1.Session", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: x.getEnumType(ibb)
  }, {
    no: 3,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expires_at",
    kind: "scalar",
    T: 9
  }]),
  ibb = x.makeEnum("aiserver.v1.Session.SessionType", [{
    no: 0,
    name: "SESSION_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SESSION_TYPE_WEB",
    localName: "WEB"
  }, {
    no: 2,
    name: "SESSION_TYPE_CLIENT",
    localName: "CLIENT"
  }, {
    no: 3,
    name: "SESSION_TYPE_BUGBOT",
    localName: "BUGBOT"
  }, {
    no: 4,
    name: "SESSION_TYPE_BACKGROUND_AGENT",
    localName: "BACKGROUND_AGENT"
  }, {
    no: 5,
    name: "SESSION_TYPE_SUPPORT_IMPERSONATION",
    localName: "SUPPORT_IMPERSONATION"
  }, {
    no: 6,
    name: "SESSION_TYPE_API_KEY_TOKEN",
    localName: "API_KEY_TOKEN"
  }, {
    no: 7,
    name: "SESSION_TYPE_TRAINING",
    localName: "TRAINING"
  }, {
    no: 8,
    name: "SESSION_TYPE_EXEC_DAEMON",
    localName: "EXEC_DAEMON"
  }, {
    no: 9,
    name: "SESSION_TYPE_GRAPHITE",
    localName: "GRAPHITE"
  }, {
    no: 10,
    name: "SESSION_TYPE_MOBILE",
    localName: "MOBILE"
  }, {
    no: 11,
    name: "SESSION_TYPE_SAND_MOBILE",
    localName: "SAND_MOBILE"
  }]),
  FIE = x.makeMessageType("aiserver.v1.ListActiveSessionsRequest", []),
  BIE = x.makeMessageType("aiserver.v1.ListActiveSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: OIE,
    repeated: !0
  }]),
  UIE = x.makeMessageType("aiserver.v1.RevokeSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: x.getEnumType(ibb)
  }]),
  jIE = x.makeMessageType("aiserver.v1.RevokeSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  $IE = x.makeMessageType("aiserver.v1.RevokeCurrentSessionRequest", []),
  HIE = x.makeMessageType("aiserver.v1.RevokeCurrentSessionResponse", []),
  WIE = x.makeMessageType("aiserver.v1.GetSessionTokenRequest", () => [{
    no: 1,
    name: "user",
    kind: "message",
    T: nbb
  }, {
    no: 2,
    name: "destination",
    kind: "enum",
    T: x.getEnumType(GIE)
  }, {
    no: 3,
    name: "stub",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "code_verifier",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "redirect_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "issue_refresh_token",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GIE = x.makeEnum("aiserver.v1.GetSessionTokenRequest.Destination", [{
    no: 0,
    name: "DESTINATION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESTINATION_PORTAL",
    localName: "PORTAL"
  }, {
    no: 2,
    name: "DESTINATION_AISERVER",
    localName: "AISERVER"
  }, {
    no: 3,
    name: "DESTINATION_AUTH_PROXY",
    localName: "AUTH_PROXY"
  }]),
  qIE = x.makeMessageType("aiserver.v1.GetSessionTokenResponse", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "should_show_trial",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "enable_trial_for_deep_control",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "was_auto_enrolled",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "refresh_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "workos_sso_required",
    kind: "message",
    T: zIE,
    opt: !0
  }, {
    no: 8,
    name: "workos_authkit_required",
    kind: "message",
    T: VIE,
    opt: !0
  }, {
    no: 9,
    name: "xai_sso_cookie_value",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "xai_sso_rw_cookie_value",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zIE = x.makeMessageType("aiserver.v1.WorkosSsoRequiredContinuation", () => [{
    no: 1,
    name: "connection_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  VIE = x.makeMessageType("aiserver.v1.WorkosAuthkitRequiredContinuation", []),
  KIE = x.makeMessageType("aiserver.v1.RefreshMobileSessionRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  YIE = x.makeMessageType("aiserver.v1.RefreshMobileSessionResponse", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  XIE = x.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  QIE = x.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyResponse", []),
  ZIE = x.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairRequest", []),
  JIE = x.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairResponse", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  exE = x.makeMessageType("aiserver.v1.CheckSessionTokenRequest", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: nbb
  }]),
  txE = x.makeMessageType("aiserver.v1.CheckSessionTokenResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "validity",
    kind: "enum",
    T: x.getEnumType(nxE)
  }]),
  nxE = x.makeEnum("aiserver.v1.CheckSessionTokenResponse.Validity", [{
    no: 0,
    name: "VALIDITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "VALIDITY_VALID",
    localName: "VALID"
  }, {
    no: 2,
    name: "VALIDITY_INVALID",
    localName: "INVALID"
  }]),
  ixE = x.makeMessageType("aiserver.v1.CreateMobileSessionRequest", []),
  rxE = x.makeMessageType("aiserver.v1.CreateMobileSessionResponse", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }]),
  sxE = x.makeMessageType("aiserver.v1.UpgradeMobileSessionRequest", []),
  oxE = x.makeMessageType("aiserver.v1.UpgradeMobileSessionResponse", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workos_id",
    kind: "scalar",
    T: 9
  }]),
  axE = x.makeMessageType("aiserver.v1.CustomerIdRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  lxE = x.makeMessageType("aiserver.v1.CustomerIdResponse", () => [{
    no: 1,
    name: "customer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cxE = x.makeMessageType("aiserver.v1.MarkPrivacyRequest", () => [{
    no: 2,
    name: "current_privacy_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "onboarding_privacy_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_using_current_and_onboarding_format",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "onboarding_data_privacy_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "time_elapsed_since_onboarding",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 7,
    name: "first_after_waiting_period",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "configured_privacy_mode_for_settings",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 1,
    name: "privacy",
    kind: "scalar",
    T: 8
  }]),
  uxE = x.makeMessageType("aiserver.v1.MarkPrivacyResponse", []),
  dxE = x.makeMessageType("aiserver.v1.GetEmailRequest", []),
  hxE = x.makeMessageType("aiserver.v1.GetEmailResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: x.getEnumType(_3t)
  }, {
    no: 3,
    name: "job_role",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_recently_created_user",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "use_case",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  _3t = x.makeEnum("aiserver.v1.GetEmailResponse.SignUpType", [{
    no: 0,
    name: "SIGN_UP_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SIGN_UP_TYPE_AUTH_0",
    localName: "AUTH_0"
  }, {
    no: 2,
    name: "SIGN_UP_TYPE_GITHUB",
    localName: "GITHUB"
  }, {
    no: 3,
    name: "SIGN_UP_TYPE_GOOGLE",
    localName: "GOOGLE"
  }, {
    no: 4,
    name: "SIGN_UP_TYPE_WORKOS",
    localName: "WORKOS"
  }, {
    no: 5,
    name: "SIGN_UP_TYPE_GROK",
    localName: "GROK"
  }, {
    no: 6,
    name: "SIGN_UP_TYPE_X",
    localName: "X"
  }]),
  pxE = x.makeMessageType("aiserver.v1.GetUserMetaRequest", []),
  mxE = x.makeMessageType("aiserver.v1.GetUserMetaResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: x.getEnumType(_3t)
  }, {
    no: 3,
    name: "user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "workos_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  fxE = x.makeMessageType("aiserver.v1.EmailValidRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  gxE = x.makeMessageType("aiserver.v1.EmailValidResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }]),
  vxE = x.makeMessageType("aiserver.v1.SwitchCmdKFractionRequest", () => [{
    no: 1,
    name: "use_turbo",
    kind: "scalar",
    T: 8
  }]),
  _xE = x.makeMessageType("aiserver.v1.SwitchCmdKFractionResponse", []),
  bxE = x.makeMessageType("aiserver.v1.SetPrivacyModeRequest", () => [{
    no: 1,
    name: "privacy_mode_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "machine_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "new_onboarding_done",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "new_change_management_done",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "eligible_for_snippet_learning",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "timestamp_of_onboarding",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "timestamp_of_change_management",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  yxE = x.makeMessageType("aiserver.v1.SetPrivacyModeResponse", []),
  SxE = x.makeMessageType("aiserver.v1.ListJwtPublicKeysRequest", []),
  kxE = x.makeMessageType("aiserver.v1.JwtPublicKey", () => [{
    no: 1,
    name: "kid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "public_key",
    kind: "scalar",
    T: 9
  }]),
  wxE = x.makeMessageType("aiserver.v1.ListJwtPublicKeysResponse", () => [{
    no: 1,
    name: "keys",
    kind: "message",
    T: kxE,
    repeated: !0
  }]),
  CxE = x.makeMessageType("aiserver.v1.IsDomainForcedToSsoRequest", () => [{
    no: 1,
    name: "domain",
    kind: "scalar",
    T: 9
  }]),
  TxE = x.makeMessageType("aiserver.v1.IsDomainForcedToSsoResponse", () => [{
    no: 1,
    name: "forced_to_sso",
    kind: "scalar",
    T: 8
  }]);
hr();
var rbb = {
  typeName: "aiserver.v1.AuthService",
  methods: {
    getEmail: {
      name: "GetEmail",
      I: dxE,
      O: hxE,
      kind: Se.Unary
    },
    getUserMeta: {
      name: "GetUserMeta",
      I: pxE,
      O: mxE,
      kind: Se.Unary
    },
    emailValid: {
      name: "EmailValid",
      I: fxE,
      O: gxE,
      kind: Se.Unary
    },
    markPrivacy: {
      name: "MarkPrivacy",
      I: cxE,
      O: uxE,
      kind: Se.Unary
    },
    switchCmdKFraction: {
      name: "SwitchCmdKFraction",
      I: vxE,
      O: _xE,
      kind: Se.Unary
    },
    getCustomerId: {
      name: "GetCustomerId",
      I: axE,
      O: lxE,
      kind: Se.Unary
    },
    setPrivacyMode: {
      name: "SetPrivacyMode",
      I: bxE,
      O: yxE,
      kind: Se.Unary
    },
    getSessionToken: {
      name: "GetSessionToken",
      I: WIE,
      O: qIE,
      kind: Se.Unary
    },
    checkSessionToken: {
      name: "CheckSessionToken",
      I: exE,
      O: txE,
      kind: Se.Unary
    },
    createMobileSession: {
      name: "CreateMobileSession",
      I: ixE,
      O: rxE,
      kind: Se.Unary
    },
    upgradeMobileSession: {
      name: "UpgradeMobileSession",
      I: sxE,
      O: oxE,
      kind: Se.Unary
    },
    refreshMobileSession: {
      name: "RefreshMobileSession",
      I: KIE,
      O: YIE,
      kind: Se.Unary
    },
    revokeMobileSessionFamily: {
      name: "RevokeMobileSessionFamily",
      I: XIE,
      O: QIE,
      kind: Se.Unary
    },
    convertMobileSessionToRefreshPair: {
      name: "ConvertMobileSessionToRefreshPair",
      I: ZIE,
      O: JIE,
      kind: Se.Unary
    },
    listActiveSessions: {
      name: "ListActiveSessions",
      I: FIE,
      O: BIE,
      kind: Se.Unary
    },
    revokeSession: {
      name: "RevokeSession",
      I: UIE,
      O: jIE,
      kind: Se.Unary
    },
    revokeCurrentSession: {
      name: "RevokeCurrentSession",
      I: $IE,
      O: HIE,
      kind: Se.Unary
    },
    listJwtPublicKeys: {
      name: "ListJwtPublicKeys",
      I: SxE,
      O: wxE,
      kind: Se.Unary
    },
    isDomainForcedToSso: {
      name: "IsDomainForcedToSso",
      I: CxE,
      O: TxE,
      kind: Se.Unary
    }
  }
};
E(), AP(), hr();
var sbb = {
  typeName: "aiserver.v1.AutomationsService",
  methods: {
    createAutomation: {
      name: "CreateAutomation",
      I: uxi,
      O: fcl,
      kind: Se.Unary
    },
    listAutomations: {
      name: "ListAutomations",
      I: Mas,
      O: gcl,
      kind: Se.Unary
    },
    getAutomation: {
      name: "GetAutomation",
      I: zAn,
      O: vcl,
      kind: Se.Unary
    },
    updateAutomation: {
      name: "UpdateAutomation",
      I: VAn,
      O: _cl,
      kind: Se.Unary
    },
    createSandAutomation: {
      name: "CreateSandAutomation",
      I: uxi,
      O: fcl,
      kind: Se.Unary
    },
    listSandAutomations: {
      name: "ListSandAutomations",
      I: w_f,
      O: gcl,
      kind: Se.Unary
    },
    getSandAutomation: {
      name: "GetSandAutomation",
      I: zAn,
      O: vcl,
      kind: Se.Unary
    },
    updateSandAutomation: {
      name: "UpdateSandAutomation",
      I: VAn,
      O: _cl,
      kind: Se.Unary
    },
    deleteSandAutomation: {
      name: "DeleteSandAutomation",
      I: Das,
      O: Scl,
      kind: Se.Unary
    },
    reassignAutomationOwner: {
      name: "ReassignAutomationOwner",
      I: bcl,
      O: T_f,
      kind: Se.Unary
    },
    updateAutomationAuthoringMode: {
      name: "UpdateAutomationAuthoringMode",
      I: ycl,
      O: E_f,
      kind: Se.Unary
    },
    validateAutomationSpec: {
      name: "ValidateAutomationSpec",
      I: b_f,
      O: y_f,
      kind: Se.Unary
    },
    applyAutomationSpec: {
      name: "ApplyAutomationSpec",
      I: S_f,
      O: k_f,
      kind: Se.Unary
    },
    deleteAutomation: {
      name: "DeleteAutomation",
      I: Das,
      O: Scl,
      kind: Se.Unary
    },
    testAutomation: {
      name: "TestAutomation",
      I: kcl,
      O: I_f,
      kind: Se.Unary
    },
    testAutomationFilter: {
      name: "TestAutomationFilter",
      I: O_f,
      O: F_f,
      kind: Se.Unary
    },
    listAutomationRuns: {
      name: "ListAutomationRuns",
      I: A_f,
      O: R_f,
      kind: Se.Unary
    },
    getAutomationRun: {
      name: "GetAutomationRun",
      I: Tcl,
      O: P_f,
      kind: Se.Unary
    },
    listAllRuns: {
      name: "ListAllRuns",
      I: Ecl,
      O: M_f,
      kind: Se.Unary
    },
    listAgentSdkAutomationRuns: {
      name: "ListAgentSdkAutomationRuns",
      I: N_f,
      O: L_f,
      kind: Se.Unary
    },
    getRunSummary: {
      name: "GetRunSummary",
      I: Pcl,
      O: K_f,
      kind: Se.Unary
    },
    getSecuritybotResolutionStats: {
      name: "GetSecuritybotResolutionStats",
      I: Q_f,
      O: Z_f,
      kind: Se.Unary
    },
    getApprovalAgentAnalytics: {
      name: "GetApprovalAgentAnalytics",
      I: J_f,
      O: ebf,
      kind: Se.Unary
    },
    getManagedAutomationTeamSettings: {
      name: "GetManagedAutomationTeamSettings",
      I: Dcl,
      O: tbf,
      kind: Se.Unary
    },
    updateManagedAutomationTeamSettings: {
      name: "UpdateManagedAutomationTeamSettings",
      I: Kas,
      O: nbf,
      kind: Se.Unary
    },
    getChangeMonitorTeamSettings: {
      name: "GetChangeMonitorTeamSettings",
      I: Ncl,
      O: ibf,
      kind: Se.Unary
    },
    cancelAutomationRun: {
      name: "CancelAutomationRun",
      I: Lcl,
      O: rbf,
      kind: Se.Unary
    },
    cancelAllAutomationRuns: {
      name: "CancelAllAutomationRuns",
      I: Ocl,
      O: sbf,
      kind: Se.Unary
    },
    retryAutomationRun: {
      name: "RetryAutomationRun",
      I: Fcl,
      O: obf,
      kind: Se.Unary
    },
    listAutomationMemories: {
      name: "ListAutomationMemories",
      I: Icl,
      O: B_f,
      kind: Se.Unary
    },
    getAutomationMemory: {
      name: "GetAutomationMemory",
      I: xcl,
      O: U_f,
      kind: Se.Unary
    },
    updateAutomationMemory: {
      name: "UpdateAutomationMemory",
      I: Acl,
      O: j_f,
      kind: Se.Unary
    },
    deleteAutomationMemory: {
      name: "DeleteAutomationMemory",
      I: Rcl,
      O: $_f,
      kind: Se.Unary
    },
    listHostedFlaggedVulnerabilities: {
      name: "ListHostedFlaggedVulnerabilities",
      I: H_f,
      O: G_f,
      kind: Se.Unary
    },
    updateHostedFlaggedVulnerability: {
      name: "UpdateHostedFlaggedVulnerability",
      I: q_f,
      O: z_f,
      kind: Se.Unary
    },
    listWorkflowTemplates: {
      name: "ListWorkflowTemplates",
      I: jcl,
      O: ubf,
      kind: Se.Unary
    },
    getWorkflowTemplate: {
      name: "GetWorkflowTemplate",
      I: $cl,
      O: dbf,
      kind: Se.Unary
    },
    createWorkflowFromTemplate: {
      name: "CreateWorkflowFromTemplate",
      I: Hcl,
      O: hbf,
      kind: Se.Unary
    },
    validateAutomationTools: {
      name: "ValidateAutomationTools",
      I: Wcl,
      O: pbf,
      kind: Se.Unary
    },
    builderCompletion: {
      name: "BuilderCompletion",
      I: vbf,
      O: _bf,
      kind: Se.Unary
    },
    disableAutomationForTeamShutdown: {
      name: "DisableAutomationForTeamShutdown",
      I: bbf,
      O: ybf,
      kind: Se.Unary
    },
    getSentryAuthUrl: {
      name: "GetSentryAuthUrl",
      I: Sbf,
      O: kbf,
      kind: Se.Unary
    },
    connectSentryCallback: {
      name: "ConnectSentryCallback",
      I: wbf,
      O: Cbf,
      kind: Se.Unary
    },
    getSentryStatus: {
      name: "GetSentryStatus",
      I: Gcl,
      O: Tbf,
      kind: Se.Unary
    },
    getSentryProjects: {
      name: "GetSentryProjects",
      I: qcl,
      O: Ibf,
      kind: Se.Unary
    },
    disconnectSentry: {
      name: "DisconnectSentry",
      I: xbf,
      O: Abf,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();