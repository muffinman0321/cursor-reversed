const HQ = ws.makeMessageType("agent.v1.NameAgentRequest", () => [{
        no: 1,
        name: "user_message",
        kind: "scalar",
        T: 9
      }]),
      $Q = ws.makeMessageType("agent.v1.NameAgentResponse", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]),
      KQ = ws.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
        no: 1,
        name: "custom_model_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      jQ = ws.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
        no: 1,
        name: "models",
        kind: "message",
        T: KM,
        repeated: !0
      }]),
      YQ = ws.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []),
      JQ = ws.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
        no: 1,
        name: "model",
        kind: "message",
        T: KM
      }]),
      zQ = {
        typeName: "aiserver.v1.AiService",
        methods: {
          serverTime: {
            name: "ServerTime",
            I: oj,
            O: rj,
            kind: Os.Unary
          },
          healthCheck: {
            name: "HealthCheck",
            I: ij,
            O: mj,
            kind: Os.Unary
          },
          privacyCheck: {
            name: "PrivacyCheck",
            I: lj,
            O: pj,
            kind: Os.Unary
          },
          timeLeftHealthCheck: {
            name: "TimeLeftHealthCheck",
            I: ij,
            O: cj,
            kind: Os.Unary
          },
          throwErrorCheck: {
            name: "ThrowErrorCheck",
            I: AK,
            O: OK,
            kind: Os.Unary
          },
          availableModels: {
            name: "AvailableModels",
            I: MK,
            O: PK,
            kind: Os.Unary
          },
          streamChatTryReallyHard: {
            name: "StreamChatTryReallyHard",
            I: rY,
            O: HY,
            kind: Os.ServerStreaming
          },
          rerankDocuments: {
            name: "RerankDocuments",
            I: $P,
            O: KP,
            kind: Os.Unary
          },
          streamComposer: {
            name: "StreamComposer",
            I: uY,
            O: HY,
            kind: Os.ServerStreaming
          },
          streamComposerContext: {
            name: "StreamComposerContext",
            I: K$,
            O: Y$,
            kind: Os.ServerStreaming
          },
          warmComposerCache: {
            name: "WarmComposerCache",
            I: uY,
            O: jY,
            kind: Os.Unary
          },
          keepComposerCacheWarm: {
            name: "KeepComposerCacheWarm",
            I: $z,
            O: Kz,
            kind: Os.Unary
          },
          countTokens: {
            name: "CountTokens",
            I: tX,
            O: oX,
            kind: Os.Unary
          },
          streamPotentialLocs: {
            name: "StreamPotentialLocs",
            I: pY,
            O: cY,
            kind: Os.ServerStreaming
          },
          streamPotentialLocsUnderneath: {
            name: "StreamPotentialLocsUnderneath",
            I: dY,
            O: lY,
            kind: Os.ServerStreaming
          },
          streamPotentialLocsInitialQueries: {
            name: "StreamPotentialLocsInitialQueries",
            I: iY,
            O: mY,
            kind: Os.ServerStreaming
          },
          getChatTitle: {
            name: "GetChatTitle",
            I: qY,
            O: VY,
            kind: Os.Unary
          },
          getCompletion: {
            name: "GetCompletion",
            I: XY,
            O: QY,
            kind: Os.Unary
          },
          isolatedTreesitter: {
            name: "IsolatedTreesitter",
            I: RY,
            O: NY,
            kind: Os.Unary
          },
          getSimplePrompt: {
            name: "GetSimplePrompt",
            I: bY,
            O: wY,
            kind: Os.Unary
          },
          getPassthroughPrompt: {
            name: "GetPassthroughPrompt",
            I: DY,
            O: UY,
            kind: Os.Unary
          },
          suggestQuickActions: {
            name: "SuggestQuickActions",
            I: AY,
            O: MY,
            kind: Os.Unary
          },
          checkLongFilesFit: {
            name: "CheckLongFilesFit",
            I: rY,
            O: FY,
            kind: Os.Unary
          },
          getEvaluationPrompt: {
            name: "GetEvaluationPrompt",
            I: LY,
            O: BY,
            kind: Os.Unary
          },
          getUserInfo: {
            name: "GetUserInfo",
            I: eJ,
            O: nJ,
            kind: Os.Unary
          },
          streamChat: {
            name: "StreamChat",
            I: rY,
            O: HY,
            kind: Os.ServerStreaming
          },
          streamChatWeb: {
            name: "StreamChatWeb",
            I: rY,
            O: HY,
            kind: Os.ServerStreaming
          },
          warmChatCache: {
            name: "WarmChatCache",
            I: YY,
            O: JY,
            kind: Os.Unary
          },
          streamEdit: {
            name: "StreamEdit",
            I: Oj,
            O: HY,
            kind: Os.ServerStreaming
          },
          preloadEdit: {
            name: "PreloadEdit",
            I: Mj,
            O: Pj,
            kind: Os.Unary
          },
          streamFastEdit: {
            name: "StreamFastEdit",
            I: wj,
            O: Aj,
            kind: Os.ServerStreaming
          },
          streamGenerate: {
            name: "StreamGenerate",
            I: uj,
            O: HY,
            kind: Os.ServerStreaming
          },
          streamInlineLongCompletion: {
            name: "StreamInlineLongCompletion",
            I: PQ,
            O: HY,
            kind: Os.ServerStreaming
          },
          slashEdit: {
            name: "SlashEdit",
            I: Ej,
            O: Sj,
            kind: Os.ServerStreaming
          },
          slashEditFollowUpWithPreviousEdits: {
            name: "SlashEditFollowUpWithPreviousEdits",
            I: Nj,
            O: Cj,
            kind: Os.ServerStreaming
          },
          streamAiPreviews: {
            name: "StreamAiPreviews",
            I: LQ,
            O: xQ,
            kind: Os.ServerStreaming
          },
          shouldTurnOnCppOnboarding: {
            name: "ShouldTurnOnCppOnboarding",
            I: FL,
            O: LL,
            kind: Os.Unary
          },
          getComposerAutocomplete: {
            name: "GetComposerAutocomplete",
            I: pV,
            O: cV,
            kind: Os.Unary
          },
          streamReview: {
            name: "StreamReview",
            I: Tj,
            O: vj,
            kind: Os.ServerStreaming
          },
          streamReviewChat: {
            name: "StreamReviewChat",
            I: kj,
            O: hj,
            kind: Os.ServerStreaming
          },
          checkQueuePosition: {
            name: "CheckQueuePosition",
            I: vY,
            O: EY,
            kind: Os.Unary
          },
          checkUsageBasedPrice: {
            name: "CheckUsageBasedPrice",
            I: hY,
            O: fY,
            kind: Os.Unary
          },
          doThisForMeCheck: {
            name: "DoThisForMeCheck",
            I: tJ,
            O: sJ,
            kind: Os.Unary
          },
          streamDoThisForMe: {
            name: "StreamDoThisForMe",
            I: dJ,
            O: cJ,
            kind: Os.ServerStreaming
          },
          streamChatToolformer: {
            name: "StreamChatToolformer",
            I: rY,
            O: TJ,
            kind: Os.ServerStreaming
          },
          streamChatToolformerContinue: {
            name: "StreamChatToolformerContinue",
            I: uJ,
            O: TJ,
            kind: Os.ServerStreaming
          },
          pushAiThought: {
            name: "PushAiThought",
            I: yJ,
            O: NJ,
            kind: Os.Unary
          },
          checkDoableAsTask: {
            name: "CheckDoableAsTask",
            I: CJ,
            O: IJ,
            kind: Os.Unary
          },
          reportGroundTruthCandidate: {
            name: "ReportGroundTruthCandidate",
            I: Nz,
            O: Cz,
            kind: Os.Unary
          },
          reportCmdKFate: {
            name: "ReportCmdKFate",
            I: Iz,
            O: wz,
            kind: Os.Unary
          },
          showWelcomeScreen: {
            name: "ShowWelcomeScreen",
            I: VH,
            O: WH,
            kind: Os.Unary
          },
          interfaceAgentInit: {
            name: "InterfaceAgentInit",
            I: bJ,
            O: wJ,
            kind: Os.Unary
          },
          streamInterfaceAgentStatus: {
            name: "StreamInterfaceAgentStatus",
            I: AJ,
            O: OJ,
            kind: Os.ServerStreaming
          },
          taskGetInterfaceAgentStatus: {
            name: "TaskGetInterfaceAgentStatus",
            I: MJ,
            O: DJ,
            kind: Os.ServerStreaming
          },
          updateVscodeProfile: {
            name: "UpdateVscodeProfile",
            I: lH,
            O: pH,
            kind: Os.Unary
          },
          taskInit: {
            name: "TaskInit",
            I: UJ,
            O: FJ,
            kind: Os.Unary
          },
          taskPause: {
            name: "TaskPause",
            I: HJ,
            O: $J,
            kind: Os.Unary
          },
          taskInfo: {
            name: "TaskInfo",
            I: WJ,
            O: KJ,
            kind: Os.Unary
          },
          taskStreamLog: {
            name: "TaskStreamLog",
            I: LJ,
            O: jJ,
            kind: Os.ServerStreaming
          },
          taskSendMessage: {
            name: "TaskSendMessage",
            I: XJ,
            O: QJ,
            kind: Os.Unary
          },
          taskProvideResult: {
            name: "TaskProvideResult",
            I: JJ,
            O: zJ,
            kind: Os.Unary
          },
          createExperimentalIndex: {
            name: "CreateExperimentalIndex",
            I: il,
            O: ml,
            kind: Os.Unary
          },
          listExperimentalIndexFiles: {
            name: "ListExperimentalIndexFiles",
            I: dl,
            O: ll,
            kind: Os.Unary
          },
          listenExperimentalIndex: {
            name: "ListenExperimentalIndex",
            I: pl,
            O: cl,
            kind: Os.ServerStreaming
          },
          registerFileToIndex: {
            name: "RegisterFileToIndex",
            I: hl,
            O: Fl,
            kind: Os.Unary
          },
          setupIndexDependencies: {
            name: "SetupIndexDependencies",
            I: vl,
            O: El,
            kind: Os.Unary
          },
          computeIndexTopoSort: {
            name: "ComputeIndexTopoSort",
            I: yl,
            O: Sl,
            kind: Os.Unary
          },
          streamChatDeepContext: {
            name: "StreamChatDeepContext",
            I: Q$,
            O: Z$,
            kind: Os.ServerStreaming
          },
          chooseCodeReferences: {
            name: "ChooseCodeReferences",
            I: Rl,
            O: Fl,
            kind: Os.Unary
          },
          registerCodeReferences: {
            name: "RegisterCodeReferences",
            I: Al,
            O: Ol,
            kind: Os.Unary
          },
          extractPaths: {
            name: "ExtractPaths",
            I: Wl,
            O: Hl,
            kind: Os.Unary
          },
          summarizeWithReferences: {
            name: "SummarizeWithReferences",
            I: Ml,
            O: Fl,
            kind: Os.Unary
          },
          documentationQuery: {
            name: "DocumentationQuery",
            I: Nf,
            O: Cf,
            kind: Os.Unary
          },
          availableDocs: {
            name: "AvailableDocs",
            I: aK,
            O: nK,
            kind: Os.Unary
          },
          runWebSearch: {
            name: "RunWebSearch",
            I: tK,
            O: oK,
            kind: Os.Unary
          },
          runWebFetch: {
            name: "RunWebFetch",
            I: rK,
            O: dK,
            kind: Os.Unary
          },
          runGenerateImage: {
            name: "RunGenerateImage",
            I: pK,
            O: TK,
            kind: Os.Unary
          },
          runGenerateVideo: {
            name: "RunGenerateVideo",
            I: _K,
            O: hK,
            kind: Os.Unary
          },
          runXSearch: {
            name: "RunXSearch",
            I: fK,
            O: SK,
            kind: Os.Unary
          },
          classifyAgentAutoReview: {
            name: "ClassifyAgentAutoReview",
            I: RK,
            O: NK,
            kind: Os.Unary
          },
          runDescribeImage: {
            name: "RunDescribeImage",
            I: CK,
            O: IK,
            kind: Os.Unary
          },
          detectShellHang: {
            name: "DetectShellHang",
            I: bK,
            O: wK,
            kind: Os.Unary
          },
          reportFeedback: {
            name: "ReportFeedback",
            I: ZJ,
            O: az,
            kind: Os.Unary
          },
          reportBug: {
            name: "ReportBug",
            I: iz,
            O: dz,
            kind: Os.Unary
          },
          streamChatContext: {
            name: "StreamChatContext",
            I: K$,
            O: Y$,
            kind: Os.ServerStreaming
          },
          generateTldr: {
            name: "GenerateTldr",
            I: P$,
            O: D$,
            kind: Os.Unary
          },
          taskStreamChatContext: {
            name: "TaskStreamChatContext",
            I: U$,
            O: $$,
            kind: Os.ServerStreaming
          },
          rerankResults: {
            name: "RerankResults",
            I: O$,
            O: M$,
            kind: Os.Unary
          },
          modelQuery: {
            name: "ModelQuery",
            I: y$,
            O: R$,
            kind: Os.Unary
          },
          modelQueryV2: {
            name: "ModelQueryV2",
            I: y$,
            O: C$,
            kind: Os.ServerStreaming
          },
          intentPrediction: {
            name: "IntentPrediction",
            I: m$,
            O: d$,
            kind: Os.Unary
          },
          getChatSuggestions: {
            name: "GetChatSuggestions",
            I: fV,
            O: vV,
            kind: Os.Unary
          },
          getUserInstructions: {
            name: "GetUserInstructions",
            I: EV,
            O: yV,
            kind: Os.Unary
          },
          streamCursorTutor: {
            name: "StreamCursorTutor",
            I: v$,
            O: E$,
            kind: Os.ServerStreaming
          },
          checkFeatureStatus: {
            name: "CheckFeatureStatus",
            I: zH,
            O: n$,
            kind: Os.Unary
          },
          checkFeaturesStatus: {
            name: "CheckFeaturesStatus",
            I: XH,
            O: QH,
            kind: Os.Unary
          },
          checkFeatureStatusUnauthenticated: {
            name: "CheckFeatureStatusUnauthenticated",
            I: zH,
            O: n$,
            kind: Os.Unary
          },
          getEffectiveTokenLimit: {
            name: "GetEffectiveTokenLimit",
            I: e$,
            O: a$,
            kind: Os.Unary
          },
          getContextScores: {
            name: "GetContextScores",
            I: IH,
            O: bH,
            kind: Os.Unary
          },
          streamCpp: {
            name: "StreamCpp",
            I: xL,
            O: BL,
            kind: Os.ServerStreaming
          },
          cppConfig: {
            name: "CppConfig",
            I: WL,
            O: HL,
            kind: Os.Unary
          },
          cppEditHistoryStatus: {
            name: "CppEditHistoryStatus",
            I: VG,
            O: WG,
            kind: Os.Unary
          },
          cppAppend: {
            name: "CppAppend",
            I: LG,
            O: xG,
            kind: Os.Unary
          },
          refreshTabContext: {
            name: "RefreshTabContext",
            I: tx,
            O: sx,
            kind: Os.Unary
          },
          checkNumberConfig: {
            name: "CheckNumberConfig",
            I: t$,
            O: s$,
            kind: Os.Unary
          },
          checkNumberConfigUnauthenticated: {
            name: "CheckNumberConfigUnauthenticated",
            I: t$,
            O: s$,
            kind: Os.Unary
          },
          checkNumberConfigs: {
            name: "CheckNumberConfigs",
            I: o$,
            O: r$,
            kind: Os.Unary
          },
          streamTerminalAutocomplete: {
            name: "StreamTerminalAutocomplete",
            I: Yj,
            O: eY,
            kind: Os.ServerStreaming
          },
          streamPseudocodeGenerator: {
            name: "StreamPseudocodeGenerator",
            I: zj,
            O: Xj,
            kind: Os.ServerStreaming
          },
          streamPseudocodeMapper: {
            name: "StreamPseudocodeMapper",
            I: Qj,
            O: Zj,
            kind: Os.ServerStreaming
          },
          acknowledgeGracePeriodDisclaimer: {
            name: "AcknowledgeGracePeriodDisclaimer",
            I: PV,
            O: DV,
            kind: Os.Unary
          },
          streamAiLintBug: {
            name: "StreamAiLintBug",
            I: Dj,
            O: xj,
            kind: Os.ServerStreaming
          },
          streamAiCursorHelp: {
            name: "StreamAiCursorHelp",
            I: Kj,
            O: jj,
            kind: Os.ServerStreaming
          },
          logUserLintReply: {
            name: "LogUserLintReply",
            I: Gj,
            O: Bj,
            kind: Os.Unary
          },
          logLinterExplicitUserFeedback: {
            name: "LogLinterExplicitUserFeedback",
            I: qj,
            O: Wj,
            kind: Os.Unary
          },
          streamFixMarkers: {
            name: "StreamFixMarkers",
            I: lz,
            O: yz,
            kind: Os.ServerStreaming
          },
          reportInlineAction: {
            name: "ReportInlineAction",
            I: GQ,
            O: BQ,
            kind: Os.Unary
          },
          streamPriomptPrompt: {
            name: "StreamPriomptPrompt",
            I: YH,
            O: JH,
            kind: Os.ServerStreaming
          },
          streamLint: {
            name: "StreamLint",
            I: Rz,
            O: HY,
            kind: Os.ServerStreaming
          },
          streamNewLintRule: {
            name: "StreamNewLintRule",
            I: Hj,
            O: HY,
            kind: Os.ServerStreaming
          },
          aiProject: {
            name: "AiProject",
            I: HH,
            O: $H,
            kind: Os.ServerStreaming
          },
          toCamelCase: {
            name: "ToCamelCase",
            I: KH,
            O: jH,
            kind: Os.Unary
          },
          reportGenerationFeedback: {
            name: "ReportGenerationFeedback",
            I: wH,
            O: MH,
            kind: Os.Unary
          },
          reportAgentFeedback: {
            name: "ReportAgentFeedback",
            I: PH,
            O: LH,
            kind: Os.Unary
          },
          reportAgentMessageFeedback: {
            name: "ReportAgentMessageFeedback",
            I: xH,
            O: GH,
            kind: Os.Unary
          },
          reportAutoRoutingResultFeedback: {
            name: "ReportAutoRoutingResultFeedback",
            I: BH,
            O: qH,
            kind: Os.Unary
          },
          getThoughtAnnotation: {
            name: "GetThoughtAnnotation",
            I: dH,
            O: cH,
            kind: Os.Unary
          },
          streamWebCmdKV1: {
            name: "StreamWebCmdKV1",
            I: NH,
            O: CH,
            kind: Os.ServerStreaming
          },
          streamNextCursorPrediction: {
            name: "StreamNextCursorPrediction",
            I: EH,
            O: RH,
            kind: Os.ServerStreaming
          },
          isCursorPredictionEnabled: {
            name: "IsCursorPredictionEnabled",
            I: fH,
            O: vH,
            kind: Os.Unary
          },
          getCppEditClassification: {
            name: "GetCppEditClassification",
            I: XL,
            O: QL,
            kind: Os.Unary
          },
          getTerminalCompletion: {
            name: "GetTerminalCompletion",
            I: LW,
            O: xW,
            kind: Os.Unary
          },
          takeNotesOnCommitDiff: {
            name: "TakeNotesOnCommitDiff",
            I: kH,
            O: hH,
            kind: Os.Unary
          },
          bulkEmbed: {
            name: "BulkEmbed",
            I: TH,
            O: _H,
            kind: Os.Unary
          },
          backgroundCmdKEval: {
            name: "BackgroundCmdKEval",
            I: nH,
            O: mH,
            kind: Os.ServerStreaming
          },
          backgroundCmdK: {
            name: "BackgroundCmdK",
            I: $W,
            O: aH,
            kind: Os.ServerStreaming
          },
          calculateAutoSelection: {
            name: "CalculateAutoSelection",
            I: qW,
            O: HW,
            kind: Os.Unary
          },
          getAtSymbolSuggestions: {
            name: "GetAtSymbolSuggestions",
            I: DW,
            O: UW,
            kind: Os.Unary
          },
          getCodebaseQuestions: {
            name: "GetCodebaseQuestions",
            I: rY,
            O: OW,
            kind: Os.Unary
          },
          cppEditHistoryAppend: {
            name: "CppEditHistoryAppend",
            I: GG,
            O: qG,
            kind: Os.Unary
          },
          devOnlyGetPastRequestIds: {
            name: "DevOnlyGetPastRequestIds",
            I: bW,
            O: AW,
            kind: Os.Unary
          },
          getFilesForComposer: {
            name: "GetFilesForComposer",
            I: Az,
            O: Oz,
            kind: Os.Unary
          },
          tryParseTypeScriptTreeSitter: {
            name: "TryParseTypeScriptTreeSitter",
            I: CW,
            O: IW,
            kind: Os.Unary
          },
          nameTab: {
            name: "NameTab",
            I: nW,
            O: tW,
            kind: Os.Unary
          },
          keepTaskList: {
            name: "KeepTaskList",
            I: oW,
            O: iW,
            kind: Os.Unary
          },
          isTerminalFinishedV2: {
            name: "IsTerminalFinishedV2",
            I: SV,
            O: RV,
            kind: Os.Unary
          },
          testModelStatus: {
            name: "TestModelStatus",
            I: mW,
            O: dW,
            kind: Os.Unary
          },
          findBugs: {
            name: "FindBugs",
            I: xz,
            O: Gz,
            kind: Os.Unary
          },
          contextReranking: {
            name: "ContextReranking",
            I: eW,
            O: aW,
            kind: Os.Unary
          },
          autoContext: {
            name: "AutoContext",
            I: bV,
            O: AV,
            kind: Os.Unary
          },
          writeGitCommitMessage: {
            name: "WriteGitCommitMessage",
            I: qz,
            O: Vz,
            kind: Os.Unary
          },
          writeGitBranchName: {
            name: "WriteGitBranchName",
            I: Wz,
            O: Hz,
            kind: Os.Unary
          },
          streamBugBot: {
            name: "StreamBugBot",
            I: uU,
            O: KV,
            kind: Os.ServerStreaming
          },
          streamBugBotAgentic: {
            name: "StreamBugBotAgentic",
            I: jV,
            O: YV,
            kind: Os.BiDiStreaming
          },
          streamBugBotAgenticSSE: {
            name: "StreamBugBotAgenticSSE",
            I: qQ,
            O: YV,
            kind: Os.ServerStreaming
          },
          streamBugBotAgenticPoll: {
            name: "StreamBugBotAgenticPoll",
            I: VQ,
            O: WQ,
            kind: Os.ServerStreaming
          },
          streamUiBestOfNJudge: {
            name: "StreamUiBestOfNJudge",
            I: QV,
            O: ZV,
            kind: Os.BiDiStreaming
          },
          streamUiBestOfNJudgeSSE: {
            name: "StreamUiBestOfNJudgeSSE",
            I: qQ,
            O: ZV,
            kind: Os.ServerStreaming
          },
          streamUiBestOfNJudgePoll: {
            name: "StreamUiBestOfNJudgePoll",
            I: VQ,
            O: WQ,
            kind: Os.ServerStreaming
          },
          checkBugBotPrice: {
            name: "CheckBugBotPrice",
            I: OV,
            O: MV,
            kind: Os.Unary
          },
          checkBugBotTelemetryHealthy: {
            name: "CheckBugBotTelemetryHealthy",
            I: UV,
            O: FV,
            kind: Os.Unary
          },
          recordIdeBugReaction: {
            name: "RecordIdeBugReaction",
            I: LV,
            O: xV,
            kind: Os.Unary
          },
          getSuggestedBugBotIterations: {
            name: "GetSuggestedBugBotIterations",
            I: GV,
            O: BV,
            kind: Os.Unary
          },
          getEditorBugbotAutoRunStatus: {
            name: "GetEditorBugbotAutoRunStatus",
            I: qV,
            O: VV,
            kind: Os.Unary
          },
          testBidi: {
            name: "TestBidi",
            I: NV,
            O: CV,
            kind: Os.BiDiStreaming
          },
          streamDiffReview: {
            name: "StreamDiffReview",
            I: jz,
            O: zz,
            kind: Os.ServerStreaming
          },
          streamDiffReviewByFile: {
            name: "StreamDiffReviewByFile",
            I: jz,
            O: eX,
            kind: Os.ServerStreaming
          },
          getModelLabels: {
            name: "GetModelLabels",
            I: rX,
            O: iX,
            kind: Os.Unary
          },
          getLastDefaultModelNudge: {
            name: "GetLastDefaultModelNudge",
            I: dX,
            O: lX,
            kind: Os.Unary
          },
          getDefaultModelNudgeData: {
            name: "GetDefaultModelNudgeData",
            I: pX,
            O: uX,
            kind: Os.Unary
          },
          getDefaultModel: {
            name: "GetDefaultModel",
            I: gX,
            O: kX,
            kind: Os.Unary
          },
          reportCommitAiAnalytics: {
            name: "ReportCommitAiAnalytics",
            I: IX,
            O: bX,
            kind: Os.Unary
          },
          testBedrockCredentials: {
            name: "TestBedrockCredentials",
            I: yX,
            O: SX,
            kind: Os.Unary
          },
          reportAiCodeChangeMetrics: {
            name: "ReportAiCodeChangeMetrics",
            I: wX,
            O: OX,
            kind: Os.Unary
          },
          reportProcessMetrics: {
            name: "ReportProcessMetrics",
            I: MX,
            O: DX,
            kind: Os.Unary
          },
          reportProcessMetricsV2: {
            name: "ReportProcessMetricsV2",
            I: UX,
            O: LX,
            kind: Os.Unary
          },
          reportSandProcessMetrics: {
            name: "ReportSandProcessMetrics",
            I: xX,
            O: BX,
            kind: Os.Unary
          },
          reportClientNumericMetrics: {
            name: "ReportClientNumericMetrics",
            I: qX,
            O: WX,
            kind: Os.Unary
          },
          potentiallyGenerateMemory: {
            name: "PotentiallyGenerateMemory",
            I: HX,
            O: $X,
            kind: Os.Unary
          },
          knowledgeBaseAdd: {
            name: "KnowledgeBaseAdd",
            I: KX,
            O: jX,
            kind: Os.Unary
          },
          knowledgeBaseList: {
            name: "KnowledgeBaseList",
            I: QX,
            O: ZX,
            kind: Os.Unary
          },
          knowledgeBaseRemove: {
            name: "KnowledgeBaseRemove",
            I: YX,
            O: JX,
            kind: Os.Unary
          },
          knowledgeBaseUpdate: {
            name: "KnowledgeBaseUpdate",
            I: zX,
            O: XX,
            kind: Os.Unary
          },
          fetchRelevantKnowledgeForConversation: {
            name: "FetchRelevantKnowledgeForConversation",
            I: aQ,
            O: nQ,
            kind: Os.Unary
          },
          inferBackgroundComposerScripts: {
            name: "InferBackgroundComposerScripts",
            I: tQ,
            O: oQ,
            kind: Os.Unary
          },
          getBackgroundComposerFeedbackLink: {
            name: "GetBackgroundComposerFeedbackLink",
            I: iQ,
            O: mQ,
            kind: Os.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: KQ,
            O: jQ,
            kind: Os.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: YQ,
            O: JQ,
            kind: Os.Unary
          },
          streamComposerEnhancer: {
            name: "StreamComposerEnhancer",
            I: Mz,
            O: Pz,
            kind: Os.BiDiStreaming
          },
          streamComposerEnhancerSSE: {
            name: "StreamComposerEnhancerSSE",
            I: qQ,
            O: Pz,
            kind: Os.ServerStreaming
          },
          streamComposerEnhancerPoll: {
            name: "StreamComposerEnhancerPoll",
            I: VQ,
            O: WQ,
            kind: Os.ServerStreaming
          },
          streamStt: {
            name: "StreamStt",
            I: TQ,
            O: _Q,
            kind: Os.BiDiStreaming
          },
          streamSttSSE: {
            name: "StreamSttSSE",
            I: qQ,
            O: _Q,
            kind: Os.ServerStreaming
          },
          streamSttPoll: {
            name: "StreamSttPoll",
            I: VQ,
            O: WQ,
            kind: Os.ServerStreaming
          },
          transcribeAudio: {
            name: "TranscribeAudio",
            I: kQ,
            O: hQ,
            kind: Os.Unary
          },
          llmGatewayConnectionTester: {
            name: "LlmGatewayConnectionTester",
            I: uW,
            O: TW,
            kind: Os.Unary
          },
          testTeamInferenceHookConnection: {
            name: "TestTeamInferenceHookConnection",
            I: _W,
            O: kW,
            kind: Os.Unary
          },
          textToSpeech: {
            name: "TextToSpeech",
            I: fQ,
            O: vQ,
            kind: Os.Unary
          },
          mintRealtimeVoiceSecret: {
            name: "MintRealtimeVoiceSecret",
            I: EQ,
            O: yQ,
            kind: Os.Unary
          },
          setRealtimeVoice: {
            name: "SetRealtimeVoice",
            I: SQ,
            O: RQ,
            kind: Os.Unary
          },
          getRealtimeVoice: {
            name: "GetRealtimeVoice",
            I: NQ,
            O: CQ,
            kind: Os.Unary
          },
          nameAgent: {
            name: "NameAgent",
            I: HQ,
            O: $Q,
            kind: Os.Unary
          },
          evaluatePromptHook: {
            name: "EvaluatePromptHook",
            I: hW,
            O: fW,
            kind: Os.Unary
          },
          computerUseDecideNextAction: {
            name: "ComputerUseDecideNextAction",
            I: SW,
            O: NW,
            kind: Os.Unary
          },
          getCloudSetupBlockers: {
            name: "GetCloudSetupBlockers",
            I: vX,
            O: EX,
            kind: Os.Unary
          }
        }
      },
      XQ = ws.makeEnum("aiserver.v1.PrivacyMode", [{
        no: 0,
        name: "PRIVACY_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PRIVACY_MODE_NO_STORAGE",
        localName: "NO_STORAGE"
      }, {
        no: 2,
        name: "PRIVACY_MODE_NO_TRAINING",
        localName: "NO_TRAINING"
      }, {
        no: 3,
        name: "PRIVACY_MODE_USAGE_DATA_TRAINING_ALLOWED",
        localName: "USAGE_DATA_TRAINING_ALLOWED"
      }, {
        no: 4,
        name: "PRIVACY_MODE_USAGE_CODEBASE_TRAINING_ALLOWED",
        localName: "USAGE_CODEBASE_TRAINING_ALLOWED"
      }]);