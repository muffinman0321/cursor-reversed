var UHb = S.makeMessageType("aiserver.v1.ReportModeSelectionRequest", () => [{
    no: 1,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "debug_info",
    kind: "message",
    T: Bve
  }]),
  $Hb = S.makeMessageType("aiserver.v1.ReportModeSelectionResponse", []),
  HHb = S.makeMessageType("aiserver.v1.RecordAcceptedPatchRequest", () => [{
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
    T: Bve
  }]),
  WHb = S.makeMessageType("aiserver.v1.RecordAcceptedPatchResponse", []),
  GHb = S.makeMessageType("aiserver.v1.OpusChainGetFilePathsRequest", () => [{
    no: 1,
    name: "ans",
    kind: "scalar",
    T: 9
  }]),
  jHb = S.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "message",
    T: VHb,
    repeated: !0
  }]),
  VHb = S.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse.Path", () => [{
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
  qHb = S.makeMessageType("aiserver.v1.OpusChainReflectRequest", () => [{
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
    T: BGt
  }]),
  zHb = S.makeMessageType("aiserver.v1.OpusChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: ZHb
  }]),
  KHb = S.makeMessageType("aiserver.v1.OpusChainReflectResponse.AcceptDecision", [], {
    localName: "OpusChainReflectResponse_AcceptDecision"
  }),
  YHb = S.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "OpusChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  XHb = S.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "OpusChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  ZHb = S.makeMessageType("aiserver.v1.OpusChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: KHb,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: YHb,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: XHb,
    oneof: "decision"
  }], {
    localName: "OpusChainReflectResponse_Decision"
  }),
  QHb = S.makeMessageType("aiserver.v1.OpusChainGetFileInstructionRequest", () => [{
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
  JHb = S.makeMessageType("aiserver.v1.OpusChainGetFileInstructionResponse", () => [{
    no: 1,
    name: "file_instruction",
    kind: "scalar",
    T: 9
  }]),
  eWb = S.makeMessageType("aiserver.v1.OpusChainGetPlanRequest", () => [{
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
    T: _F,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: tWb,
    opt: !0
  }]),
  tWb = S.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: nWb,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: iWb,
    repeated: !0
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation"
  }),
  nWb = S.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.File", () => [{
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
  iWb = S.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.QA", () => [{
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
  rWb = S.makeMessageType("aiserver.v1.OpusChainGetPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]);
yi();
var sWb = {
  typeName: "aiserver.v1.AiBranchService",
  methods: {
    opusChainGetPlan: {
      name: "OpusChainGetPlan",
      I: eWb,
      O: rWb,
      kind: se.ServerStreaming
    },
    opusChainGetFileInstruction: {
      name: "OpusChainGetFileInstruction",
      I: QHb,
      O: JHb,
      kind: se.Unary
    },
    opusChainReflect: {
      name: "OpusChainReflect",
      I: qHb,
      O: zHb,
      kind: se.ServerStreaming
    },
    opusChainGetFilePaths: {
      name: "OpusChainGetFilePaths",
      I: GHb,
      O: jHb,
      kind: se.Unary
    },
    recordAcceptedPatch: {
      name: "RecordAcceptedPatch",
      I: HHb,
      O: WHb,
      kind: se.Unary
    },
    reportModeSelection: {
      name: "ReportModeSelection",
      I: UHb,
      O: $Hb,
      kind: se.Unary
    }
  }
};
I(), szt(), yi();
var oWb = {
  typeName: "aiserver.v1.BidiService",
  methods: {
    bidiAppend: {
      name: "BidiAppend",
      I: xEh,
      O: AEh,
      kind: se.Unary
    }
  }
};
I(), KGt(), yi();
var aWb = {
  typeName: "aiserver.v1.BugbotService",
  methods: {
    logDeeplinkEvent: {
      name: "LogDeeplinkEvent",
      I: cqu,
      O: lqu,
      kind: se.Unary
    },
    getEncryptedBugData: {
      name: "GetEncryptedBugData",
      I: uqu,
      O: dqu,
      kind: se.Unary
    },
    getEncryptedBugDataMultiple: {
      name: "GetEncryptedBugDataMultiple",
      I: hqu,
      O: pqu,
      kind: se.Unary
    },
    addBugbotFeedback: {
      name: "AddBugbotFeedback",
      I: mqu,
      O: gqu,
      kind: se.Unary
    },
    getBugBotRunEta: {
      name: "GetBugBotRunEta",
      I: fqu,
      O: vqu,
      kind: se.Unary
    }
  }
};
I(), Nu(), yi(), szt();
var h6p = {
    typeName: "aiserver.v1.ChatService",
    methods: {
      streamUnifiedChat: {
        name: "StreamUnifiedChat",
        I: aTe,
        O: HGt,
        kind: se.ServerStreaming
      },
      streamUnifiedChatWithTools: {
        name: "StreamUnifiedChatWithTools",
        I: YGi,
        O: TLe,
        kind: se.BiDiStreaming
      },
      streamUnifiedChatWithToolsSSE: {
        name: "StreamUnifiedChatWithToolsSSE",
        I: Qbe,
        O: TLe,
        kind: se.ServerStreaming
      },
      streamUnifiedChatWithToolsPoll: {
        name: "StreamUnifiedChatWithToolsPoll",
        I: CNe,
        O: TNe,
        kind: se.ServerStreaming
      },
      streamUnifiedChatWithToolsIdempotent: {
        name: "StreamUnifiedChatWithToolsIdempotent",
        I: pto,
        O: XGi,
        kind: se.BiDiStreaming
      },
      streamUnifiedChatWithToolsIdempotentSSE: {
        name: "StreamUnifiedChatWithToolsIdempotentSSE",
        I: Qbe,
        O: XGi,
        kind: se.ServerStreaming
      },
      streamUnifiedChatWithToolsIdempotentPoll: {
        name: "StreamUnifiedChatWithToolsIdempotentPoll",
        I: CNe,
        O: TNe,
        kind: se.ServerStreaming
      },
      getConversationSummary: {
        name: "GetConversationSummary",
        I: aTe,
        O: Eoe,
        kind: se.Unary
      },
      streamSpeculativeSummaries: {
        name: "StreamSpeculativeSummaries",
        I: aTe,
        O: Eoe,
        kind: se.ServerStreaming
      },
      warmStreamUnifiedChatWithTools: {
        name: "WarmStreamUnifiedChatWithTools",
        I: aTe,
        O: cji,
        kind: se.Unary
      },
      getPromptDryRun: {
        name: "GetPromptDryRun",
        I: aTe,
        O: Cno,
        kind: se.Unary
      },
      streamFullFileCmdK: {
        name: "StreamFullFileCmdK",
        I: aTe,
        O: TLe,
        kind: se.ServerStreaming
      },
      warmFullFileCmdK: {
        name: "WarmFullFileCmdK",
        I: aTe,
        O: cji,
        kind: se.Unary
      },
      convertOALToNAL: {
        name: "ConvertOALToNAL",
        I: Hno,
        O: Wno,
        kind: se.Unary
      }
    }
  },
  cWb = {
    typeName: "aiserver.v1.ReplayChatService",
    methods: {
      streamReplayChat: {
        name: "StreamReplayChat",
        I: lto,
        O: TLe,
        kind: se.ServerStreaming
      }
    }
  };
I(), yio(), yi();
var lWb = {
  typeName: "aiserver.v1.FileSyncService",
  methods: {
    fSUploadFile: {
      name: "FSUploadFile",
      I: fio,
      O: vio,
      kind: se.Unary
    },
    fSSyncFile: {
      name: "FSSyncFile",
      I: _io,
      O: bio,
      kind: se.Unary
    },
    fSIsEnabledForUser: {
      name: "FSIsEnabledForUser",
      I: iKu,
      O: rKu,
      kind: se.Unary
    },
    fSConfig: {
      name: "FSConfig",
      I: pKu,
      O: mKu,
      kind: se.Unary
    },
    fSGetFileContents: {
      name: "FSGetFileContents",
      I: sKu,
      O: oKu,
      kind: se.Unary
    },
    fSGetMultiFileContents: {
      name: "FSGetMultiFileContents",
      I: cKu,
      O: uKu,
      kind: se.Unary
    },
    fSInternalSyncFile: {
      name: "FSInternalSyncFile",
      I: _io,
      O: bio,
      kind: se.Unary
    },
    fSInternalUploadFile: {
      name: "FSInternalUploadFile",
      I: fio,
      O: vio,
      kind: se.Unary
    },
    fSInternalHealthCheck: {
      name: "FSInternalHealthCheck",
      I: dKu,
      O: hKu,
      kind: se.Unary
    }
  }
};
Fyo(), I(), N2n(), yi();
var CJt = {
  typeName: "aiserver.v1.CmdKService",
  methods: {
    streamCmdK: {
      name: "StreamCmdK",
      I: zio,
      O: Xio,
      kind: se.ServerStreaming
    },
    streamHypermode: {
      name: "StreamHypermode",
      I: mZu,
      O: Xio,
      kind: se.ServerStreaming
    },
    rerankCmdKContext: {
      name: "RerankCmdKContext",
      I: Hji,
      O: dZu,
      kind: se.Unary
    },
    streamTerminalCmdK: {
      name: "StreamTerminalCmdK",
      I: Yio,
      O: vZu,
      kind: se.ServerStreaming
    },
    rerankTerminalCmdKContext: {
      name: "RerankTerminalCmdKContext",
      I: hZu,
      O: pZu,
      kind: se.Unary
    },
    getRelevantChunks: {
      name: "GetRelevantChunks",
      I: IZu,
      O: xZu,
      kind: se.ServerStreaming
    }
  }
};
I(), FZu(), yi();
var uWb = {
  typeName: "aiserver.v1.FastApplyService",
  methods: {
    reportEditFate: {
      name: "ReportEditFate",
      I: PZu,
      O: LZu,
      kind: se.Unary
    },
    warmApply: {
      name: "WarmApply",
      I: NZu,
      O: OZu,
      kind: se.Unary
    }
  }
};
I(), XZu(), yi();
var dWb = {
  typeName: "aiserver.v1.LinterService",
  methods: {
    lintFile: {
      name: "LintFile",
      I: jZu,
      O: qZu,
      kind: se.Unary
    },
    lintChunk: {
      name: "LintChunk",
      I: $Zu,
      O: HZu,
      kind: se.Unary
    },
    lintFimChunk: {
      name: "LintFimChunk",
      I: WZu,
      O: GZu,
      kind: se.Unary
    },
    lintExplanation: {
      name: "LintExplanation",
      I: Qio,
      O: BZu,
      kind: se.ServerStreaming
    },
    lintExplanation2: {
      name: "LintExplanation2",
      I: Qio,
      O: UZu,
      kind: se.Unary
    }
  }
};
ENe(), y3n(), I(), I(), yi();