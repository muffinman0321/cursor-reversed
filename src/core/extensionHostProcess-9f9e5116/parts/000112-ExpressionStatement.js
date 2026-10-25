T();
var AIn = t.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 6,
    name: "repositories",
    kind: "message",
    T: En,
    repeated: !0
  }, {
    no: 7,
    name: "context_blocks",
    kind: "message",
    T: NIn,
    repeated: !0
  }, {
    no: 13,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }, {
    no: 14,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 15,
    name: "linter_errors",
    kind: "message",
    T: Wa
  }]),
  NIn = t.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock", () => [{
    no: 1,
    name: "context_type",
    kind: "enum",
    T: t.getEnumType(MIn)
  }, {
    no: 2,
    name: "blocks",
    kind: "message",
    T: Sa,
    repeated: !0
  }], {
    localName: "StreamInlineLongCompletionRequest_ContextBlock"
  }),
  MIn = t.makeEnum("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
    no: 0,
    name: "CONTEXT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTEXT_TYPE_RECENT_LOCATIONS",
    localName: "RECENT_LOCATIONS"
  }]);
T();
var OIn = t.makeMessageType("aiserver.v1.StreamAiPreviewsIntent", () => [{
    no: 1,
    name: "main_symbols_to_analyze_from_go_to_def",
    kind: "message",
    T: vb,
    repeated: !0
  }, {
    no: 4,
    name: "main_symbol_hover_details",
    kind: "message",
    T: xPe
  }, {
    no: 3,
    name: "related_symbols",
    kind: "message",
    T: vb,
    repeated: !0
  }, {
    no: 6,
    name: "main_symbols_to_analyze_from_implementations",
    kind: "message",
    T: vb,
    repeated: !0
  }]),
  PIn = t.makeMessageType("aiserver.v1.StreamAiPreviewsRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: OIn
  }, {
    no: 14,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 15,
    name: "is_detailed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  bIn = t.makeMessageType("aiserver.v1.StreamAiPreviewsResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  DIn = {
    typeName: "aiserver.v1.AiService",
    methods: {
      serverTime: {
        name: "ServerTime",
        I: yRn,
        O: CRn,
        kind: c.Unary
      },
      healthCheck: {
        name: "HealthCheck",
        I: aZ,
        O: IRn,
        kind: c.Unary
      },
      privacyCheck: {
        name: "PrivacyCheck",
        I: NRn,
        O: MRn,
        kind: c.Unary
      },
      timeLeftHealthCheck: {
        name: "TimeLeftHealthCheck",
        I: aZ,
        O: ORn,
        kind: c.Unary
      },
      throwErrorCheck: {
        name: "ThrowErrorCheck",
        I: QEn,
        O: ZEn,
        kind: c.Unary
      },
      availableModels: {
        name: "AvailableModels",
        I: eRn,
        O: nRn,
        kind: c.Unary
      },
      streamChatTryReallyHard: {
        name: "StreamChatTryReallyHard",
        I: xm,
        O: $o,
        kind: c.ServerStreaming
      },
      rerankDocuments: {
        name: "RerankDocuments",
        I: Ppn,
        O: bpn,
        kind: c.Unary
      },
      streamComposer: {
        name: "StreamComposer",
        I: Aw,
        O: $o,
        kind: c.ServerStreaming
      },
      streamComposerContext: {
        name: "StreamComposerContext",
        I: ZQ,
        O: eZ,
        kind: c.ServerStreaming
      },
      warmComposerCache: {
        name: "WarmComposerCache",
        I: Aw,
        O: n1n,
        kind: c.Unary
      },
      keepComposerCacheWarm: {
        name: "KeepComposerCacheWarm",
        I: $yn,
        O: zyn,
        kind: c.Unary
      },
      countTokens: {
        name: "CountTokens",
        I: tCn,
        O: sCn,
        kind: c.Unary
      },
      streamPotentialLocs: {
        name: "StreamPotentialLocs",
        I: RSn,
        O: SSn,
        kind: c.ServerStreaming
      },
      streamPotentialLocsUnderneath: {
        name: "StreamPotentialLocsUnderneath",
        I: fSn,
        O: ESn,
        kind: c.ServerStreaming
      },
      streamPotentialLocsInitialQueries: {
        name: "StreamPotentialLocsInitialQueries",
        I: vSn,
        O: hSn,
        kind: c.ServerStreaming
      },
      getChatTitle: {
        name: "GetChatTitle",
        I: XSn,
        O: JSn,
        kind: c.Unary
      },
      getCompletion: {
        name: "GetCompletion",
        I: s1n,
        O: o1n,
        kind: c.Unary
      },
      isolatedTreesitter: {
        name: "IsolatedTreesitter",
        I: USn,
        O: wSn,
        kind: c.Unary
      },
      getSimplePrompt: {
        name: "GetSimplePrompt",
        I: GSn,
        O: xSn,
        kind: c.Unary
      },
      getPassthroughPrompt: {
        name: "GetPassthroughPrompt",
        I: VSn,
        O: WSn,
        kind: c.Unary
      },
      suggestQuickActions: {
        name: "SuggestQuickActions",
        I: BSn,
        O: qSn,
        kind: c.Unary
      },
      checkLongFilesFit: {
        name: "CheckLongFilesFit",
        I: xm,
        O: KSn,
        kind: c.Unary
      },
      getEvaluationPrompt: {
        name: "GetEvaluationPrompt",
        I: $Sn,
        O: jSn,
        kind: c.Unary
      },
      getUserInfo: {
        name: "GetUserInfo",
        I: l1n,
        O: c1n,
        kind: c.Unary
      },
      streamChat: {
        name: "StreamChat",
        I: xm,
        O: $o,
        kind: c.ServerStreaming
      },
      streamChatWeb: {
        name: "StreamChatWeb",
        I: xm,
        O: $o,
        kind: c.ServerStreaming
      },
      warmChatCache: {
        name: "WarmChatCache",
        I: a1n,
        O: t1n,
        kind: c.Unary
      },
      streamEdit: {
        name: "StreamEdit",
        I: Iw,
        O: $o,
        kind: c.ServerStreaming
      },
      preloadEdit: {
        name: "PreloadEdit",
        I: $Rn,
        O: zRn,
        kind: c.Unary
      },
      streamFastEdit: {
        name: "StreamFastEdit",
        I: WRn,
        O: KRn,
        kind: c.ServerStreaming
      },
      streamGenerate: {
        name: "StreamGenerate",
        I: tZ,
        O: $o,
        kind: c.ServerStreaming
      },
      streamInlineLongCompletion: {
        name: "StreamInlineLongCompletion",
        I: AIn,
        O: $o,
        kind: c.ServerStreaming
      },
      slashEdit: {
        name: "SlashEdit",
        I: GRn,
        O: BRn,
        kind: c.ServerStreaming
      },
      slashEditFollowUpWithPreviousEdits: {
        name: "SlashEditFollowUpWithPreviousEdits",
        I: FRn,
        O: qRn,
        kind: c.ServerStreaming
      },
      streamAiPreviews: {
        name: "StreamAiPreviews",
        I: PIn,
        O: bIn,
        kind: c.ServerStreaming
      },
      shouldTurnOnCppOnboarding: {
        name: "ShouldTurnOnCppOnboarding",
        I: X9e,
        O: J9e,
        kind: c.Unary
      },
      getComposerAutocomplete: {
        name: "GetComposerAutocomplete",
        I: Xkn,
        O: Jkn,
        kind: c.Unary
      },
      streamReview: {
        name: "StreamReview",
        I: PRn,
        O: LRn,
        kind: c.ServerStreaming
      },
      streamReviewChat: {
        name: "StreamReviewChat",
        I: DRn,
        O: URn,
        kind: c.ServerStreaming
      },
      checkQueuePosition: {
        name: "CheckQueuePosition",
        I: OSn,
        O: PSn,
        kind: c.Unary
      },
      checkUsageBasedPrice: {
        name: "CheckUsageBasedPrice",
        I: NSn,
        O: MSn,
        kind: c.Unary
      },
      doThisForMeCheck: {
        name: "DoThisForMeCheck",
        I: d1n,
        O: mZ,
        kind: c.Unary
      },
      streamDoThisForMe: {
        name: "StreamDoThisForMe",
        I: g1n,
        O: h1n,
        kind: c.ServerStreaming
      },
      streamChatToolformer: {
        name: "StreamChatToolformer",
        I: xm,
        O: cZ,
        kind: c.ServerStreaming
      },
      streamChatToolformerContinue: {
        name: "StreamChatToolformerContinue",
        I: f1n,
        O: cZ,
        kind: c.ServerStreaming
      },
      pushAiThought: {
        name: "PushAiThought",
        I: I1n,
        O: M1n,
        kind: c.Unary
      },
      checkDoableAsTask: {
        name: "CheckDoableAsTask",
        I: O1n,
        O: P1n,
        kind: c.Unary
      },
      reportGroundTruthCandidate: {
        name: "ReportGroundTruthCandidate",
        I: Ayn,
        O: Nyn,
        kind: c.Unary
      },
      reportCmdKFate: {
        name: "ReportCmdKFate",
        I: Myn,
        O: Pyn,
        kind: c.Unary
      },
      showWelcomeScreen: {
        name: "ShowWelcomeScreen",
        I: ffn,
        O: Efn,
        kind: c.Unary
      },
      interfaceAgentInit: {
        name: "InterfaceAgentInit",
        I: b1n,
        O: D1n,
        kind: c.Unary
      },
      streamInterfaceAgentStatus: {
        name: "StreamInterfaceAgentStatus",
        I: U1n,
        O: w1n,
        kind: c.ServerStreaming
      },
      taskGetInterfaceAgentStatus: {
        name: "TaskGetInterfaceAgentStatus",
        I: L1n,
        O: x1n,
        kind: c.ServerStreaming
      },
      updateVscodeProfile: {
        name: "UpdateVscodeProfile",
        I: Hhn,
        O: Vhn,
        kind: c.Unary
      },
      taskInit: {
        name: "TaskInit",
        I: B1n,
        O: F1n,
        kind: c.Unary
      },
      taskPause: {
        name: "TaskPause",
        I: Y1n,
        O: j1n,
        kind: c.Unary
      },
      taskInfo: {
        name: "TaskInfo",
        I: z1n,
        O: pZ,
        kind: c.Unary
      },
      taskStreamLog: {
        name: "TaskStreamLog",
        I: q1n,
        O: X1n,
        kind: c.ServerStreaming
      },
      taskSendMessage: {
        name: "TaskSendMessage",
        I: eyn,
        O: nyn,
        kind: c.Unary
      },
      taskProvideResult: {
        name: "TaskProvideResult",
        I: Q1n,
        O: Z1n,
        kind: c.Unary
      },
      createExperimentalIndex: {
        name: "CreateExperimentalIndex",
        I: ybe,
        O: Cbe,
        kind: c.Unary
      },
      listExperimentalIndexFiles: {
        name: "ListExperimentalIndexFiles",
        I: Ibe,
        O: Abe,
        kind: c.Unary
      },
      listenExperimentalIndex: {
        name: "ListenExperimentalIndex",
        I: dH,
        O: Nbe,
        kind: c.ServerStreaming
      },
      registerFileToIndex: {
        name: "RegisterFileToIndex",
        I: Cb,
        O: Nb,
        kind: c.Unary
      },
      setupIndexDependencies: {
        name: "SetupIndexDependencies",
        I: wbe,
        O: Lbe,
        kind: c.Unary
      },
      computeIndexTopoSort: {
        name: "ComputeIndexTopoSort",
        I: Gbe,
        O: xbe,
        kind: c.Unary
      },
      streamChatDeepContext: {
        name: "StreamChatDeepContext",
        I: EEn,
        O: REn,
        kind: c.ServerStreaming
      },
      chooseCodeReferences: {
        name: "ChooseCodeReferences",
        I: Ib,
        O: Nb,
        kind: c.Unary
      },
      registerCodeReferences: {
        name: "RegisterCodeReferences",
        I: Vbe,
        O: Wbe,
        kind: c.Unary
      },
      extractPaths: {
        name: "ExtractPaths",
        I: Xbe,
        O: Jbe,
        kind: c.Unary
      },
      summarizeWithReferences: {
        name: "SummarizeWithReferences",
        I: Ab,
        O: Nb,
        kind: c.Unary
      },
      documentationQuery: {
        name: "DocumentationQuery",
        I: $un,
        O: zun,
        kind: c.Unary
      },
      availableDocs: {
        name: "AvailableDocs",
        I: yEn,
        O: CEn,
        kind: c.Unary
      },
      runWebSearch: {
        name: "RunWebSearch",
        I: IEn,
        O: NEn,
        kind: c.Unary
      },
      runWebFetch: {
        name: "RunWebFetch",
        I: MEn,
        O: bEn,
        kind: c.Unary
      },
      runGenerateImage: {
        name: "RunGenerateImage",
        I: DEn,
        O: LEn,
        kind: c.Unary
      },
      runGenerateVideo: {
        name: "RunGenerateVideo",
        I: GEn,
        O: FEn,
        kind: c.Unary
      },
      runXSearch: {
        name: "RunXSearch",
        I: qEn,
        O: KEn,
        kind: c.Unary
      },
      classifyAgentAutoReview: {
        name: "ClassifyAgentAutoReview",
        I: $En,
        O: zEn,
        kind: c.Unary
      },
      runDescribeImage: {
        name: "RunDescribeImage",
        I: YEn,
        O: jEn,
        kind: c.Unary
      },
      detectShellHang: {
        name: "DetectShellHang",
        I: XEn,
        O: JEn,
        kind: c.Unary
      },
      reportFeedback: {
        name: "ReportFeedback",
        I: ayn,
        O: ryn,
        kind: c.Unary
      },
      reportBug: {
        name: "ReportBug",
        I: myn,
        O: dyn,
        kind: c.Unary
      },
      streamChatContext: {
        name: "StreamChatContext",
        I: ZQ,
        O: eZ,
        kind: c.ServerStreaming
      },
      generateTldr: {
        name: "GenerateTldr",
        I: rEn,
        O: sEn,
        kind: c.Unary
      },
      taskStreamChatContext: {
        name: "TaskStreamChatContext",
        I: oEn,
        O: gEn,
        kind: c.ServerStreaming
      },
      rerankResults: {
        name: "RerankResults",
        I: aEn,
        O: tEn,
        kind: c.Unary
      },
      modelQuery: {
        name: "ModelQuery",
        I: QQ,
        O: Jfn,
        kind: c.Unary
      },
      modelQueryV2: {
        name: "ModelQueryV2",
        I: QQ,
        O: Zfn,
        kind: c.ServerStreaming
      },
      intentPrediction: {
        name: "IntentPrediction",
        I: Lfn,
        O: Gfn,
        kind: c.Unary
      },
      getChatSuggestions: {
        name: "GetChatSuggestions",
        I: tvn,
        O: rvn,
        kind: c.Unary
      },
      getUserInstructions: {
        name: "GetUserInstructions",
        I: svn,
        O: ovn,
        kind: c.Unary
      },
      streamCursorTutor: {
        name: "StreamCursorTutor",
        I: Yfn,
        O: jfn,
        kind: c.ServerStreaming
      },
      checkFeatureStatus: {
        name: "CheckFeatureStatus",
        I: YQ,
        O: jQ,
        kind: c.Unary
      },
      checkFeaturesStatus: {
        name: "CheckFeaturesStatus",
        I: Nfn,
        O: Mfn,
        kind: c.Unary
      },
      checkFeatureStatusUnauthenticated: {
        name: "CheckFeatureStatusUnauthenticated",
        I: YQ,
        O: jQ,
        kind: c.Unary
      },
      getEffectiveTokenLimit: {
        name: "GetEffectiveTokenLimit",
        I: Pfn,
        O: bfn,
        kind: c.Unary
      },
      getContextScores: {
        name: "GetContextScores",
        I: sfn,
        O: ofn,
        kind: c.Unary
      },
      streamCpp: {
        name: "StreamCpp",
        I: Ob,
        O: Z9e,
        kind: c.ServerStreaming
      },
      cppConfig: {
        name: "CppConfig",
        I: aUe,
        O: tUe,
        kind: c.Unary
      },
      cppEditHistoryStatus: {
        name: "CppEditHistoryStatus",
        I: Jwe,
        O: Qwe,
        kind: c.Unary
      },
      cppAppend: {
        name: "CppAppend",
        I: $we,
        O: zwe,
        kind: c.Unary
      },
      refreshTabContext: {
        name: "RefreshTabContext",
        I: vUe,
        O: hUe,
        kind: c.Unary
      },
      checkNumberConfig: {
        name: "CheckNumberConfig",
        I: XQ,
        O: JQ,
        kind: c.Unary
      },
      checkNumberConfigUnauthenticated: {
        name: "CheckNumberConfigUnauthenticated",
        I: XQ,
        O: JQ,
        kind: c.Unary
      },
      checkNumberConfigs: {
        name: "CheckNumberConfigs",
        I: Dfn,
        O: Ufn,
        kind: c.Unary
      },
      streamTerminalAutocomplete: {
        name: "StreamTerminalAutocomplete",
        I: iSn,
        O: uSn,
        kind: c.ServerStreaming
      },
      streamPseudocodeGenerator: {
        name: "StreamPseudocodeGenerator",
        I: lSn,
        O: mSn,
        kind: c.ServerStreaming
      },
      streamPseudocodeMapper: {
        name: "StreamPseudocodeMapper",
        I: cSn,
        O: dSn,
        kind: c.ServerStreaming
      },
      acknowledgeGracePeriodDisclaimer: {
        name: "AcknowledgeGracePeriodDisclaimer",
        I: kvn,
        O: vvn,
        kind: c.Unary
      },
      streamAiLintBug: {
        name: "StreamAiLintBug",
        I: YRn,
        O: JRn,
        kind: c.ServerStreaming
      },
      streamAiCursorHelp: {
        name: "StreamAiCursorHelp",
        I: sSn,
        O: oSn,
        kind: c.ServerStreaming
      },
      logUserLintReply: {
        name: "LogUserLintReply",
        I: QRn,
        O: ZRn,
        kind: c.Unary
      },
      logLinterExplicitUserFeedback: {
        name: "LogLinterExplicitUserFeedback",
        I: eSn,
        O: aSn,
        kind: c.Unary
      },
      streamFixMarkers: {
        name: "StreamFixMarkers",
        I: uyn,
        O: yyn,
        kind: c.ServerStreaming
      },
      reportInlineAction: {
        name: "ReportInlineAction",
        I: Vgn,
        O: Wgn,
        kind: c.Unary
      },
      streamPriomptPrompt: {
        name: "StreamPriomptPrompt",
        I: Ifn,
        O: Afn,
        kind: c.ServerStreaming
      },
      streamLint: {
        name: "StreamLint",
        I: Iyn,
        O: $o,
        kind: c.ServerStreaming
      },
      streamNewLintRule: {
        name: "StreamNewLintRule",
        I: tSn,
        O: $o,
        kind: c.ServerStreaming
      },
      aiProject: {
        name: "AiProject",
        I: Rfn,
        O: Sfn,
        kind: c.ServerStreaming
      },
      toCamelCase: {
        name: "ToCamelCase",
        I: yfn,
        O: Cfn,
        kind: c.Unary
      },
      reportGenerationFeedback: {
        name: "ReportGenerationFeedback",
        I: ifn,
        O: cfn,
        kind: c.Unary
      },
      reportAgentFeedback: {
        name: "ReportAgentFeedback",
        I: dfn,
        O: Tfn,
        kind: c.Unary
      },
      reportAgentMessageFeedback: {
        name: "ReportAgentMessageFeedback",
        I: gfn,
        O: kfn,
        kind: c.Unary
      },
      reportAutoRoutingResultFeedback: {
        name: "ReportAutoRoutingResultFeedback",
        I: vfn,
        O: hfn,
        kind: c.Unary
      },
      getThoughtAnnotation: {
        name: "GetThoughtAnnotation",
        I: qhn,
        O: Whn,
        kind: c.Unary
      },
      streamWebCmdKV1: {
        name: "StreamWebCmdKV1",
        I: tfn,
        O: rfn,
        kind: c.ServerStreaming
      },
      streamNextCursorPrediction: {
        name: "StreamNextCursorPrediction",
        I: Zhn,
        O: afn,
        kind: c.ServerStreaming
      },
      isCursorPredictionEnabled: {
        name: "IsCursorPredictionEnabled",
        I: Jhn,
        O: Qhn,
        kind: c.Unary
      },
      getCppEditClassification: {
        name: "GetCppEditClassification",
        I: mUe,
        O: cUe,
        kind: c.Unary
      },
      getTerminalCompletion: {
        name: "GetTerminalCompletion",
        I: ghn,
        O: khn,
        kind: c.Unary
      },
      takeNotesOnCommitDiff: {
        name: "TakeNotesOnCommitDiff",
        I: jhn,
        O: Xhn,
        kind: c.Unary
      },
      bulkEmbed: {
        name: "BulkEmbed",
        I: $hn,
        O: zhn,
        kind: c.Unary
      },
      backgroundCmdKEval: {
        name: "BackgroundCmdKEval",
        I: Uhn,
        O: Fhn,
        kind: c.ServerStreaming
      },
      backgroundCmdK: {
        name: "BackgroundCmdK",
        I: yhn,
        O: Dhn,
        kind: c.ServerStreaming
      },
      calculateAutoSelection: {
        name: "CalculateAutoSelection",
        I: fhn,
        O: Shn,
        kind: c.Unary
      },
      getAtSymbolSuggestions: {
        name: "GetAtSymbolSuggestions",
        I: phn,
        O: _hn,
        kind: c.Unary
      },
      getCodebaseQuestions: {
        name: "GetCodebaseQuestions",
        I: xm,
        O: chn,
        kind: c.Unary
      },
      cppEditHistoryAppend: {
        name: "CppEditHistoryAppend",
        I: Ywe,
        O: Xwe,
        kind: c.Unary
      },
      devOnlyGetPastRequestIds: {
        name: "DevOnlyGetPastRequestIds",
        I: ihn,
        O: mhn,
        kind: c.Unary
      },
      getFilesForComposer: {
        name: "GetFilesForComposer",
        I: byn,
        O: Dyn,
        kind: c.Unary
      },
      tryParseTypeScriptTreeSitter: {
        name: "TryParseTypeScriptTreeSitter",
        I: shn,
        O: ohn,
        kind: c.Unary
      },
      nameTab: {
        name: "NameTab",
        I: Gvn,
        O: xvn,
        kind: c.Unary
      },
      keepTaskList: {
        name: "KeepTaskList",
        I: Fvn,
        O: Hvn,
        kind: c.Unary
      },
      isTerminalFinishedV2: {
        name: "IsTerminalFinishedV2",
        I: ivn,
        O: lvn,
        kind: c.Unary
      },
      testModelStatus: {
        name: "TestModelStatus",
        I: Vvn,
        O: Wvn,
        kind: c.Unary
      },
      findBugs: {
        name: "FindBugs",
        I: Byn,
        O: Fyn,
        kind: c.Unary
      },
      contextReranking: {
        name: "ContextReranking",
        I: wvn,
        O: Lvn,
        kind: c.Unary
      },
      autoContext: {
        name: "AutoContext",
        I: uvn,
        O: _vn,
        kind: c.Unary
      },
      writeGitCommitMessage: {
        name: "WriteGitCommitMessage",
        I: Hyn,
        O: Vyn,
        kind: c.Unary
      },
      writeGitBranchName: {
        name: "WriteGitBranchName",
        I: Wyn,
        O: Kyn,
        kind: c.Unary
      },
      streamBugBot: {
        name: "StreamBugBot",
        I: PH,
        O: VQ,
        kind: c.ServerStreaming
      },
      streamBugBotAgentic: {
        name: "StreamBugBotAgentic",
        I: Ovn,
        O: WQ,
        kind: c.BiDiStreaming
      },
      streamBugBotAgenticSSE: {
        name: "StreamBugBotAgenticSSE",
        I: ks,
        O: WQ,
        kind: c.ServerStreaming
      },
      streamBugBotAgenticPoll: {
        name: "StreamBugBotAgenticPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      streamUiBestOfNJudge: {
        name: "StreamUiBestOfNJudge",
        I: Uvn,
        O: KQ,
        kind: c.BiDiStreaming
      },
      streamUiBestOfNJudgeSSE: {
        name: "StreamUiBestOfNJudgeSSE",
        I: ks,
        O: KQ,
        kind: c.ServerStreaming
      },
      streamUiBestOfNJudgePoll: {
        name: "StreamUiBestOfNJudgePoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      checkBugBotPrice: {
        name: "CheckBugBotPrice",
        I: Tvn,
        O: gvn,
        kind: c.Unary
      },
      checkBugBotTelemetryHealthy: {
        name: "CheckBugBotTelemetryHealthy",
        I: hvn,
        O: fvn,
        kind: c.Unary
      },
      recordIdeBugReaction: {
        name: "RecordIdeBugReaction",
        I: Evn,
        O: Rvn,
        kind: c.Unary
      },
      getSuggestedBugBotIterations: {
        name: "GetSuggestedBugBotIterations",
        I: Svn,
        O: yvn,
        kind: c.Unary
      },
      getEditorBugbotAutoRunStatus: {
        name: "GetEditorBugbotAutoRunStatus",
        I: Cvn,
        O: Ivn,
        kind: c.Unary
      },
      testBidi: {
        name: "TestBidi",
        I: mvn,
        O: cvn,
        kind: c.BiDiStreaming
      },
      streamDiffReview: {
        name: "StreamDiffReview",
        I: gZ,
        O: Xyn,
        kind: c.ServerStreaming
      },
      streamDiffReviewByFile: {
        name: "StreamDiffReviewByFile",
        I: gZ,
        O: eCn,
        kind: c.ServerStreaming
      },
      getModelLabels: {
        name: "GetModelLabels",
        I: oCn,
        O: iCn,
        kind: c.Unary
      },
      getLastDefaultModelNudge: {
        name: "GetLastDefaultModelNudge",
        I: mCn,
        O: cCn,
        kind: c.Unary
      },
      getDefaultModelNudgeData: {
        name: "GetDefaultModelNudgeData",
        I: dCn,
        O: pCn,
        kind: c.Unary
      },
      getDefaultModel: {
        name: "GetDefaultModel",
        I: TCn,
        O: gCn,
        kind: c.Unary
      },
      reportCommitAiAnalytics: {
        name: "ReportCommitAiAnalytics",
        I: yCn,
        O: CCn,
        kind: c.Unary
      },
      testBedrockCredentials: {
        name: "TestBedrockCredentials",
        I: fCn,
        O: ECn,
        kind: c.Unary
      },
      reportAiCodeChangeMetrics: {
        name: "ReportAiCodeChangeMetrics",
        I: ICn,
        O: NCn,
        kind: c.Unary
      },
      reportProcessMetrics: {
        name: "ReportProcessMetrics",
        I: MCn,
        O: PCn,
        kind: c.Unary
      },
      reportProcessMetricsV2: {
        name: "ReportProcessMetricsV2",
        I: bCn,
        O: UCn,
        kind: c.Unary
      },
      reportSandProcessMetrics: {
        name: "ReportSandProcessMetrics",
        I: wCn,
        O: GCn,
        kind: c.Unary
      },
      reportClientNumericMetrics: {
        name: "ReportClientNumericMetrics",
        I: xCn,
        O: FCn,
        kind: c.Unary
      },
      potentiallyGenerateMemory: {
        name: "PotentiallyGenerateMemory",
        I: qCn,
        O: HCn,
        kind: c.Unary
      },
      knowledgeBaseAdd: {
        name: "KnowledgeBaseAdd",
        I: VCn,
        O: WCn,
        kind: c.Unary
      },
      knowledgeBaseList: {
        name: "KnowledgeBaseList",
        I: jCn,
        O: XCn,
        kind: c.Unary
      },
      knowledgeBaseRemove: {
        name: "KnowledgeBaseRemove",
        I: KCn,
        O: $Cn,
        kind: c.Unary
      },
      knowledgeBaseUpdate: {
        name: "KnowledgeBaseUpdate",
        I: zCn,
        O: YCn,
        kind: c.Unary
      },
      fetchRelevantKnowledgeForConversation: {
        name: "FetchRelevantKnowledgeForConversation",
        I: QCn,
        O: ZCn,
        kind: c.Unary
      },
      inferBackgroundComposerScripts: {
        name: "InferBackgroundComposerScripts",
        I: eIn,
        O: aIn,
        kind: c.Unary
      },
      getBackgroundComposerFeedbackLink: {
        name: "GetBackgroundComposerFeedbackLink",
        I: rIn,
        O: sIn,
        kind: c.Unary
      },
      getUsableModels: {
        name: "GetUsableModels",
        I: vX,
        O: hX,
        kind: c.Unary
      },
      getDefaultModelForCli: {
        name: "GetDefaultModelForCli",
        I: fX,
        O: EX,
        kind: c.Unary
      },
      streamComposerEnhancer: {
        name: "StreamComposerEnhancer",
        I: Uyn,
        O: TZ,
        kind: c.BiDiStreaming
      },
      streamComposerEnhancerSSE: {
        name: "StreamComposerEnhancerSSE",
        I: ks,
        O: TZ,
        kind: c.ServerStreaming
      },
      streamComposerEnhancerPoll: {
        name: "StreamComposerEnhancerPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      streamStt: {
        name: "StreamStt",
        I: dIn,
        O: fZ,
        kind: c.BiDiStreaming
      },
      streamSttSSE: {
        name: "StreamSttSSE",
        I: ks,
        O: fZ,
        kind: c.ServerStreaming
      },
      streamSttPoll: {
        name: "StreamSttPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      transcribeAudio: {
        name: "TranscribeAudio",
        I: pIn,
        O: _In,
        kind: c.Unary
      },
      llmGatewayConnectionTester: {
        name: "LlmGatewayConnectionTester",
        I: Yvn,
        O: jvn,
        kind: c.Unary
      },
      testTeamInferenceHookConnection: {
        name: "TestTeamInferenceHookConnection",
        I: Xvn,
        O: Qvn,
        kind: c.Unary
      },
      textToSpeech: {
        name: "TextToSpeech",
        I: TIn,
        O: gIn,
        kind: c.Unary
      },
      mintRealtimeVoiceSecret: {
        name: "MintRealtimeVoiceSecret",
        I: kIn,
        O: vIn,
        kind: c.Unary
      },
      setRealtimeVoice: {
        name: "SetRealtimeVoice",
        I: hIn,
        O: fIn,
        kind: c.Unary
      },
      getRealtimeVoice: {
        name: "GetRealtimeVoice",
        I: EIn,
        O: RIn,
        kind: c.Unary
      },
      nameAgent: {
        name: "NameAgent",
        I: gX,
        O: kX,
        kind: c.Unary
      },
      evaluatePromptHook: {
        name: "EvaluatePromptHook",
        I: Zvn,
        O: ehn,
        kind: c.Unary
      },
      computerUseDecideNextAction: {
        name: "ComputerUseDecideNextAction",
        I: thn,
        O: rhn,
        kind: c.Unary
      },
      getCloudSetupBlockers: {
        name: "GetCloudSetupBlockers",
        I: vCn,
        O: hCn,
        kind: c.Unary
      }
    }
  };
T(), T();