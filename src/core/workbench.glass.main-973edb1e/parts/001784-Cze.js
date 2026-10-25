Cze = L({
    "aiserver_connectweb.js"() {
      "use strict";

      E(), cM(), hr(), ju(), fzk(), gzk(), _z(), fRd(), HCr(), aRn(), lBt(), lRn(), XFe(), C4e = {
        typeName: "aiserver.v1.AiService",
        methods: {
          serverTime: {
            name: "ServerTime",
            I: VHd,
            O: KHd,
            kind: Se.Unary
          },
          healthCheck: {
            name: "HealthCheck",
            I: zqo,
            O: YHd,
            kind: Se.Unary
          },
          privacyCheck: {
            name: "PrivacyCheck",
            I: QHd,
            O: ZHd,
            kind: Se.Unary
          },
          timeLeftHealthCheck: {
            name: "TimeLeftHealthCheck",
            I: zqo,
            O: JHd,
            kind: Se.Unary
          },
          throwErrorCheck: {
            name: "ThrowErrorCheck",
            I: THd,
            O: EHd,
            kind: Se.Unary
          },
          availableModels: {
            name: "AvailableModels",
            I: KEr,
            O: IHd,
            kind: Se.Unary
          },
          streamChatTryReallyHard: {
            name: "StreamChatTryReallyHard",
            I: kyt,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          rerankDocuments: {
            name: "RerankDocuments",
            I: jHo,
            O: $Ho,
            kind: Se.Unary
          },
          streamComposer: {
            name: "StreamComposer",
            I: ZEr,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          streamComposerContext: {
            name: "StreamComposerContext",
            I: Wqo,
            O: Gqo,
            kind: Se.ServerStreaming
          },
          warmComposerCache: {
            name: "WarmComposerCache",
            I: ZEr,
            O: bGd,
            kind: Se.Unary
          },
          keepComposerCacheWarm: {
            name: "KeepComposerCacheWarm",
            I: rzd,
            O: szd,
            kind: Se.Unary
          },
          countTokens: {
            name: "CountTokens",
            I: fzd,
            O: vzd,
            kind: Se.Unary
          },
          streamPotentialLocs: {
            name: "StreamPotentialLocs",
            I: GWd,
            O: qWd,
            kind: Se.ServerStreaming
          },
          streamPotentialLocsUnderneath: {
            name: "StreamPotentialLocsUnderneath",
            I: HWd,
            O: WWd,
            kind: Se.ServerStreaming
          },
          streamPotentialLocsInitialQueries: {
            name: "StreamPotentialLocsInitialQueries",
            I: jWd,
            O: $Wd,
            kind: Se.ServerStreaming
          },
          getChatTitle: {
            name: "GetChatTitle",
            I: mGd,
            O: fGd,
            kind: Se.Unary
          },
          getCompletion: {
            name: "GetCompletion",
            I: wGd,
            O: CGd,
            kind: Se.Unary
          },
          isolatedTreesitter: {
            name: "IsolatedTreesitter",
            I: tGd,
            O: nGd,
            kind: Se.Unary
          },
          getSimplePrompt: {
            name: "GetSimplePrompt",
            I: tzo,
            O: rGd,
            kind: Se.Unary
          },
          getPassthroughPrompt: {
            name: "GetPassthroughPrompt",
            I: aGd,
            O: lGd,
            kind: Se.Unary
          },
          suggestQuickActions: {
            name: "SuggestQuickActions",
            I: nzo,
            O: sGd,
            kind: Se.Unary
          },
          checkLongFilesFit: {
            name: "CheckLongFilesFit",
            I: kyt,
            O: cGd,
            kind: Se.Unary
          },
          getEvaluationPrompt: {
            name: "GetEvaluationPrompt",
            I: uGd,
            O: pGd,
            kind: Se.Unary
          },
          getUserInfo: {
            name: "GetUserInfo",
            I: EGd,
            O: xGd,
            kind: Se.Unary
          },
          streamChat: {
            name: "StreamChat",
            I: kyt,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          streamChatWeb: {
            name: "StreamChatWeb",
            I: kyt,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          warmChatCache: {
            name: "WarmChatCache",
            I: yGd,
            O: SGd,
            kind: Se.Unary
          },
          streamEdit: {
            name: "StreamEdit",
            I: QEr,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          preloadEdit: {
            name: "PreloadEdit",
            I: mWd,
            O: fWd,
            kind: Se.Unary
          },
          streamFastEdit: {
            name: "StreamFastEdit",
            I: hWd,
            O: pWd,
            kind: Se.ServerStreaming
          },
          streamGenerate: {
            name: "StreamGenerate",
            I: Vqo,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          streamInlineLongCompletion: {
            name: "StreamInlineLongCompletion",
            I: q1f,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          slashEdit: {
            name: "SlashEdit",
            I: oWd,
            O: aWd,
            kind: Se.ServerStreaming
          },
          slashEditFollowUpWithPreviousEdits: {
            name: "SlashEditFollowUpWithPreviousEdits",
            I: lWd,
            O: cWd,
            kind: Se.ServerStreaming
          },
          streamAiPreviews: {
            name: "StreamAiPreviews",
            I: Y1f,
            O: X1f,
            kind: Se.ServerStreaming
          },
          shouldTurnOnCppOnboarding: {
            name: "ShouldTurnOnCppOnboarding",
            I: N4d,
            O: L4d,
            kind: Se.Unary
          },
          getComposerAutocomplete: {
            name: "GetComposerAutocomplete",
            I: kqo,
            O: wqo,
            kind: Se.Unary
          },
          streamReview: {
            name: "StreamReview",
            I: eWd,
            O: sWd,
            kind: Se.ServerStreaming
          },
          streamReviewChat: {
            name: "StreamReviewChat",
            I: nWd,
            O: iWd,
            kind: Se.ServerStreaming
          },
          checkQueuePosition: {
            name: "CheckQueuePosition",
            I: Jqo,
            O: ZWd,
            kind: Se.Unary
          },
          checkUsageBasedPrice: {
            name: "CheckUsageBasedPrice",
            I: XWd,
            O: QWd,
            kind: Se.Unary
          },
          doThisForMeCheck: {
            name: "DoThisForMeCheck",
            I: AGd,
            O: rzo,
            kind: Se.Unary
          },
          streamDoThisForMe: {
            name: "StreamDoThisForMe",
            I: NGd,
            O: FGd,
            kind: Se.ServerStreaming
          },
          streamChatToolformer: {
            name: "StreamChatToolformer",
            I: kyt,
            O: szo,
            kind: Se.ServerStreaming
          },
          streamChatToolformerContinue: {
            name: "StreamChatToolformerContinue",
            I: BGd,
            O: szo,
            kind: Se.ServerStreaming
          },
          pushAiThought: {
            name: "PushAiThought",
            I: GGd,
            O: VGd,
            kind: Se.Unary
          },
          checkDoableAsTask: {
            name: "CheckDoableAsTask",
            I: KGd,
            O: YGd,
            kind: Se.Unary
          },
          reportGroundTruthCandidate: {
            name: "ReportGroundTruthCandidate",
            I: $qd,
            O: Hqd,
            kind: Se.Unary
          },
          reportCmdKFate: {
            name: "ReportCmdKFate",
            I: Wqd,
            O: qqd,
            kind: Se.Unary
          },
          showWelcomeScreen: {
            name: "ShowWelcomeScreen",
            I: Kjd,
            O: Yjd,
            kind: Se.Unary
          },
          interfaceAgentInit: {
            name: "InterfaceAgentInit",
            I: XGd,
            O: QGd,
            kind: Se.Unary
          },
          streamInterfaceAgentStatus: {
            name: "StreamInterfaceAgentStatus",
            I: ZGd,
            O: JGd,
            kind: Se.ServerStreaming
          },
          taskGetInterfaceAgentStatus: {
            name: "TaskGetInterfaceAgentStatus",
            I: eqd,
            O: nqd,
            kind: Se.ServerStreaming
          },
          updateVscodeProfile: {
            name: "UpdateVscodeProfile",
            I: Dqo,
            O: Cjd,
            kind: Se.Unary
          },
          taskInit: {
            name: "TaskInit",
            I: iqd,
            O: rqd,
            kind: Se.Unary
          },
          taskPause: {
            name: "TaskPause",
            I: hqd,
            O: pqd,
            kind: Se.Unary
          },
          taskInfo: {
            name: "TaskInfo",
            I: dqd,
            O: lzo,
            kind: Se.Unary
          },
          taskStreamLog: {
            name: "TaskStreamLog",
            I: sqd,
            O: mqd,
            kind: Se.ServerStreaming
          },
          taskSendMessage: {
            name: "TaskSendMessage",
            I: _qd,
            O: bqd,
            kind: Se.Unary
          },
          taskProvideResult: {
            name: "TaskProvideResult",
            I: gqd,
            O: vqd,
            kind: Se.Unary
          },
          createExperimentalIndex: {
            name: "CreateExperimentalIndex",
            I: FAd,
            O: BAd,
            kind: Se.Unary
          },
          listExperimentalIndexFiles: {
            name: "ListExperimentalIndexFiles",
            I: UAd,
            O: jAd,
            kind: Se.Unary
          },
          listenExperimentalIndex: {
            name: "ListenExperimentalIndex",
            I: X9o,
            O: $Ad,
            kind: Se.ServerStreaming
          },
          registerFileToIndex: {
            name: "RegisterFileToIndex",
            I: Hwr,
            O: qwr,
            kind: Se.Unary
          },
          setupIndexDependencies: {
            name: "SetupIndexDependencies",
            I: KAd,
            O: YAd,
            kind: Se.Unary
          },
          computeIndexTopoSort: {
            name: "ComputeIndexTopoSort",
            I: XAd,
            O: QAd,
            kind: Se.Unary
          },
          streamChatDeepContext: {
            name: "StreamChatDeepContext",
            I: K$d,
            O: Y$d,
            kind: Se.ServerStreaming
          },
          chooseCodeReferences: {
            name: "ChooseCodeReferences",
            I: Wwr,
            O: qwr,
            kind: Se.Unary
          },
          registerCodeReferences: {
            name: "RegisterCodeReferences",
            I: nRd,
            O: iRd,
            kind: Se.Unary
          },
          extractPaths: {
            name: "ExtractPaths",
            I: cRd,
            O: uRd,
            kind: Se.Unary
          },
          summarizeWithReferences: {
            name: "SummarizeWithReferences",
            I: Gwr,
            O: qwr,
            kind: Se.Unary
          },
          documentationQuery: {
            name: "DocumentationQuery",
            I: SPd,
            O: kPd,
            kind: Se.Unary
          },
          availableDocs: {
            name: "AvailableDocs",
            I: Q$d,
            O: Z$d,
            kind: Se.Unary
          },
          runWebSearch: {
            name: "RunWebSearch",
            I: J$d,
            O: tHd,
            kind: Se.Unary
          },
          runWebFetch: {
            name: "RunWebFetch",
            I: nHd,
            O: sHd,
            kind: Se.Unary
          },
          runGenerateImage: {
            name: "RunGenerateImage",
            I: oHd,
            O: cHd,
            kind: Se.Unary
          },
          runGenerateVideo: {
            name: "RunGenerateVideo",
            I: uHd,
            O: pHd,
            kind: Se.Unary
          },
          runXSearch: {
            name: "RunXSearch",
            I: mHd,
            O: _Hd,
            kind: Se.Unary
          },
          classifyAgentAutoReview: {
            name: "ClassifyAgentAutoReview",
            I: bHd,
            O: yHd,
            kind: Se.Unary
          },
          runDescribeImage: {
            name: "RunDescribeImage",
            I: SHd,
            O: kHd,
            kind: Se.Unary
          },
          detectShellHang: {
            name: "DetectShellHang",
            I: wHd,
            O: CHd,
            kind: Se.Unary
          },
          reportFeedback: {
            name: "ReportFeedback",
            I: yqd,
            O: kqd,
            kind: Se.Unary
          },
          reportBug: {
            name: "ReportBug",
            I: Cqd,
            O: Tqd,
            kind: Se.Unary
          },
          streamChatContext: {
            name: "StreamChatContext",
            I: Wqo,
            O: Gqo,
            kind: Se.ServerStreaming
          },
          generateTldr: {
            name: "GenerateTldr",
            I: P$d,
            O: M$d,
            kind: Se.Unary
          },
          taskStreamChatContext: {
            name: "TaskStreamChatContext",
            I: D$d,
            O: W$d,
            kind: Se.ServerStreaming
          },
          rerankResults: {
            name: "RerankResults",
            I: A$d,
            O: R$d,
            kind: Se.Unary
          },
          modelQuery: {
            name: "ModelQuery",
            I: Hqo,
            O: C$d,
            kind: Se.Unary
          },
          modelQueryV2: {
            name: "ModelQueryV2",
            I: Hqo,
            O: E$d,
            kind: Se.ServerStreaming
          },
          intentPrediction: {
            name: "IntentPrediction",
            I: u$d,
            O: d$d,
            kind: Se.Unary
          },
          getChatSuggestions: {
            name: "GetChatSuggestions",
            I: q8d,
            O: z8d,
            kind: Se.Unary
          },
          getUserInstructions: {
            name: "GetUserInstructions",
            I: V8d,
            O: K8d,
            kind: Se.Unary
          },
          streamCursorTutor: {
            name: "StreamCursorTutor",
            I: S$d,
            O: k$d,
            kind: Se.ServerStreaming
          },
          checkFeatureStatus: {
            name: "CheckFeatureStatus",
            I: Fqo,
            O: Bqo,
            kind: Se.Unary
          },
          checkFeaturesStatus: {
            name: "CheckFeaturesStatus",
            I: n$d,
            O: i$d,
            kind: Se.Unary
          },
          checkFeatureStatusUnauthenticated: {
            name: "CheckFeatureStatusUnauthenticated",
            I: Fqo,
            O: Bqo,
            kind: Se.Unary
          },
          getEffectiveTokenLimit: {
            name: "GetEffectiveTokenLimit",
            I: s$d,
            O: o$d,
            kind: Se.Unary
          },
          getContextScores: {
            name: "GetContextScores",
            I: Bjd,
            O: Ujd,
            kind: Se.Unary
          },
          streamCpp: {
            name: "StreamCpp",
            I: TEr,
            O: O4d,
            kind: Se.ServerStreaming
          },
          cppConfig: {
            name: "CppConfig",
            I: EEr,
            O: U4d,
            kind: Se.Unary
          },
          cppEditHistoryStatus: {
            name: "CppEditHistoryStatus",
            I: $Go,
            O: HGo,
            kind: Se.Unary
          },
          cppAppend: {
            name: "CppAppend",
            I: yBd,
            O: SBd,
            kind: Se.Unary
          },
          refreshTabContext: {
            name: "RefreshTabContext",
            I: Q4d,
            O: Z4d,
            kind: Se.Unary
          },
          checkNumberConfig: {
            name: "CheckNumberConfig",
            I: Uqo,
            O: jqo,
            kind: Se.Unary
          },
          checkNumberConfigUnauthenticated: {
            name: "CheckNumberConfigUnauthenticated",
            I: Uqo,
            O: jqo,
            kind: Se.Unary
          },
          checkNumberConfigs: {
            name: "CheckNumberConfigs",
            I: a$d,
            O: l$d,
            kind: Se.Unary
          },
          streamTerminalAutocomplete: {
            name: "StreamTerminalAutocomplete",
            I: AWd,
            O: NWd,
            kind: Se.ServerStreaming
          },
          streamPseudocodeGenerator: {
            name: "StreamPseudocodeGenerator",
            I: RWd,
            O: PWd,
            kind: Se.ServerStreaming
          },
          streamPseudocodeMapper: {
            name: "StreamPseudocodeMapper",
            I: MWd,
            O: DWd,
            kind: Se.ServerStreaming
          },
          acknowledgeGracePeriodDisclaimer: {
            name: "AcknowledgeGracePeriodDisclaimer",
            I: rUd,
            O: sUd,
            kind: Se.Unary
          },
          streamAiLintBug: {
            name: "StreamAiLintBug",
            I: gWd,
            O: bWd,
            kind: Se.ServerStreaming
          },
          streamAiCursorHelp: {
            name: "StreamAiCursorHelp",
            I: IWd,
            O: xWd,
            kind: Se.ServerStreaming
          },
          logUserLintReply: {
            name: "LogUserLintReply",
            I: yWd,
            O: SWd,
            kind: Se.Unary
          },
          logLinterExplicitUserFeedback: {
            name: "LogLinterExplicitUserFeedback",
            I: kWd,
            O: CWd,
            kind: Se.Unary
          },
          streamFixMarkers: {
            name: "StreamFixMarkers",
            I: Eqd,
            O: Bqd,
            kind: Se.ServerStreaming
          },
          reportInlineAction: {
            name: "ReportInlineAction",
            I: J1f,
            O: eSf,
            kind: Se.Unary
          },
          streamPriomptPrompt: {
            name: "StreamPriomptPrompt",
            I: e$d,
            O: t$d,
            kind: Se.ServerStreaming
          },
          streamLint: {
            name: "StreamLint",
            I: jqd,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          streamNewLintRule: {
            name: "StreamNewLintRule",
            I: TWd,
            O: Q$e,
            kind: Se.ServerStreaming
          },
          aiProject: {
            name: "AiProject",
            I: Xjd,
            O: Qjd,
            kind: Se.ServerStreaming
          },
          toCamelCase: {
            name: "ToCamelCase",
            I: Zjd,
            O: Jjd,
            kind: Se.Unary
          },
          reportGenerationFeedback: {
            name: "ReportGenerationFeedback",
            I: jjd,
            O: $jd,
            kind: Se.Unary
          },
          reportAgentFeedback: {
            name: "ReportAgentFeedback",
            I: Hjd,
            O: Wjd,
            kind: Se.Unary
          },
          reportAgentMessageFeedback: {
            name: "ReportAgentMessageFeedback",
            I: Gjd,
            O: qjd,
            kind: Se.Unary
          },
          reportAutoRoutingResultFeedback: {
            name: "ReportAutoRoutingResultFeedback",
            I: zjd,
            O: Vjd,
            kind: Se.Unary
          },
          getThoughtAnnotation: {
            name: "GetThoughtAnnotation",
            I: wjd,
            O: Tjd,
            kind: Se.Unary
          },
          streamWebCmdKV1: {
            name: "StreamWebCmdKV1",
            I: Ojd,
            O: Fjd,
            kind: Se.ServerStreaming
          },
          streamNextCursorPrediction: {
            name: "StreamNextCursorPrediction",
            I: Njd,
            O: Ljd,
            kind: Se.ServerStreaming
          },
          isCursorPredictionEnabled: {
            name: "IsCursorPredictionEnabled",
            I: Mjd,
            O: Djd,
            kind: Se.Unary
          },
          getCppEditClassification: {
            name: "GetCppEditClassification",
            I: NGo,
            O: G4d,
            kind: Se.Unary
          },
          getTerminalCompletion: {
            name: "GetTerminalCompletion",
            I: ZUd,
            O: JUd,
            kind: Se.Unary
          },
          takeNotesOnCommitDiff: {
            name: "TakeNotesOnCommitDiff",
            I: Rjd,
            O: Pjd,
            kind: Se.Unary
          },
          bulkEmbed: {
            name: "BulkEmbed",
            I: Ijd,
            O: xjd,
            kind: Se.Unary
          },
          backgroundCmdKEval: {
            name: "BackgroundCmdKEval",
            I: gjd,
            O: kjd,
            kind: Se.ServerStreaming
          },
          backgroundCmdK: {
            name: "BackgroundCmdK",
            I: ojd,
            O: fjd,
            kind: Se.ServerStreaming
          },
          calculateAutoSelection: {
            name: "CalculateAutoSelection",
            I: njd,
            O: sjd,
            kind: Se.Unary
          },
          getAtSymbolSuggestions: {
            name: "GetAtSymbolSuggestions",
            I: YUd,
            O: XUd,
            kind: Se.Unary
          },
          getCodebaseQuestions: {
            name: "GetCodebaseQuestions",
            I: kyt,
            O: zUd,
            kind: Se.Unary
          },
          cppEditHistoryAppend: {
            name: "CppEditHistoryAppend",
            I: Soi,
            O: kBd,
            kind: Se.Unary
          },
          devOnlyGetPastRequestIds: {
            name: "DevOnlyGetPastRequestIds",
            I: WUd,
            O: qUd,
            kind: Se.Unary
          },
          getFilesForComposer: {
            name: "GetFilesForComposer",
            I: zqd,
            O: Vqd,
            kind: Se.Unary
          },
          tryParseTypeScriptTreeSitter: {
            name: "TryParseTypeScriptTreeSitter",
            I: $Ud,
            O: HUd,
            kind: Se.Unary
          },
          nameTab: {
            name: "NameTab",
            I: xqo,
            O: Aqo,
            kind: Se.Unary
          },
          keepTaskList: {
            name: "KeepTaskList",
            I: wUd,
            O: TUd,
            kind: Se.Unary
          },
          isTerminalFinishedV2: {
            name: "IsTerminalFinishedV2",
            I: Y8d,
            O: X8d,
            kind: Se.Unary
          },
          testModelStatus: {
            name: "TestModelStatus",
            I: EUd,
            O: IUd,
            kind: Se.Unary
          },
          findBugs: {
            name: "FindBugs",
            I: Jqd,
            O: ezd,
            kind: Se.Unary
          },
          contextReranking: {
            name: "ContextReranking",
            I: yUd,
            O: SUd,
            kind: Se.Unary
          },
          autoContext: {
            name: "AutoContext",
            I: J8d,
            O: tUd,
            kind: Se.Unary
          },
          writeGitCommitMessage: {
            name: "WriteGitCommitMessage",
            I: pzo,
            O: nzd,
            kind: Se.Unary
          },
          writeGitBranchName: {
            name: "WriteGitBranchName",
            I: mzo,
            O: izd,
            kind: Se.Unary
          },
          streamBugBot: {
            name: "StreamBugBot",
            I: Nwr,
            O: Tqo,
            kind: Se.ServerStreaming
          },
          streamBugBotAgentic: {
            name: "StreamBugBotAgentic",
            I: Poi,
            O: Eqo,
            kind: Se.BiDiStreaming
          },
          streamBugBotAgenticSSE: {
            name: "StreamBugBotAgenticSSE",
            I: $Pe,
            O: Eqo,
            kind: Se.ServerStreaming
          },
          streamBugBotAgenticPoll: {
            name: "StreamBugBotAgenticPoll",
            I: kze,
            O: wze,
            kind: Se.ServerStreaming
          },
          streamUiBestOfNJudge: {
            name: "StreamUiBestOfNJudge",
            I: bUd,
            O: Iqo,
            kind: Se.BiDiStreaming
          },
          streamUiBestOfNJudgeSSE: {
            name: "StreamUiBestOfNJudgeSSE",
            I: $Pe,
            O: Iqo,
            kind: Se.ServerStreaming
          },
          streamUiBestOfNJudgePoll: {
            name: "StreamUiBestOfNJudgePoll",
            I: kze,
            O: wze,
            kind: Se.ServerStreaming
          },
          checkBugBotPrice: {
            name: "CheckBugBotPrice",
            I: nUd,
            O: iUd,
            kind: Se.Unary
          },
          checkBugBotTelemetryHealthy: {
            name: "CheckBugBotTelemetryHealthy",
            I: oUd,
            O: aUd,
            kind: Se.Unary
          },
          recordIdeBugReaction: {
            name: "RecordIdeBugReaction",
            I: lUd,
            O: cUd,
            kind: Se.Unary
          },
          getSuggestedBugBotIterations: {
            name: "GetSuggestedBugBotIterations",
            I: uUd,
            O: dUd,
            kind: Se.Unary
          },
          getEditorBugbotAutoRunStatus: {
            name: "GetEditorBugbotAutoRunStatus",
            I: hUd,
            O: pUd,
            kind: Se.Unary
          },
          testBidi: {
            name: "TestBidi",
            I: bvn,
            O: Q8d,
            kind: Se.BiDiStreaming
          },
          streamDiffReview: {
            name: "StreamDiffReview",
            I: fzo,
            O: lzd,
            kind: Se.ServerStreaming
          },
          streamDiffReviewByFile: {
            name: "StreamDiffReviewByFile",
            I: fzo,
            O: hzd,
            kind: Se.ServerStreaming
          },
          getModelLabels: {
            name: "GetModelLabels",
            I: _zd,
            O: bzd,
            kind: Se.Unary
          },
          getLastDefaultModelNudge: {
            name: "GetLastDefaultModelNudge",
            I: Szd,
            O: kzd,
            kind: Se.Unary
          },
          getDefaultModelNudgeData: {
            name: "GetDefaultModelNudgeData",
            I: gzo,
            O: wzd,
            kind: Se.Unary
          },
          getDefaultModel: {
            name: "GetDefaultModel",
            I: _zo,
            O: Tzd,
            kind: Se.Unary
          },
          reportCommitAiAnalytics: {
            name: "ReportCommitAiAnalytics",
            I: Pzd,
            O: Mzd,
            kind: Se.Unary
          },
          testBedrockCredentials: {
            name: "TestBedrockCredentials",
            I: Azd,
            O: Rzd,
            kind: Se.Unary
          },
          reportAiCodeChangeMetrics: {
            name: "ReportAiCodeChangeMetrics",
            I: Dzd,
            O: Nzd,
            kind: Se.Unary
          },
          reportProcessMetrics: {
            name: "ReportProcessMetrics",
            I: Lzd,
            O: Fzd,
            kind: Se.Unary
          },
          reportProcessMetricsV2: {
            name: "ReportProcessMetricsV2",
            I: wzo,
            O: Bzd,
            kind: Se.Unary
          },
          reportSandProcessMetrics: {
            name: "ReportSandProcessMetrics",
            I: Uzd,
            O: $zd,
            kind: Se.Unary
          },
          reportClientNumericMetrics: {
            name: "ReportClientNumericMetrics",
            I: Hzd,
            O: Wzd,
            kind: Se.Unary
          },
          potentiallyGenerateMemory: {
            name: "PotentiallyGenerateMemory",
            I: Gzd,
            O: qzd,
            kind: Se.Unary
          },
          knowledgeBaseAdd: {
            name: "KnowledgeBaseAdd",
            I: zzd,
            O: Vzd,
            kind: Se.Unary
          },
          knowledgeBaseList: {
            name: "KnowledgeBaseList",
            I: Zzd,
            O: Jzd,
            kind: Se.Unary
          },
          knowledgeBaseRemove: {
            name: "KnowledgeBaseRemove",
            I: Kzd,
            O: Yzd,
            kind: Se.Unary
          },
          knowledgeBaseUpdate: {
            name: "KnowledgeBaseUpdate",
            I: Xzd,
            O: Qzd,
            kind: Se.Unary
          },
          fetchRelevantKnowledgeForConversation: {
            name: "FetchRelevantKnowledgeForConversation",
            I: tVd,
            O: nVd,
            kind: Se.Unary
          },
          inferBackgroundComposerScripts: {
            name: "InferBackgroundComposerScripts",
            I: iVd,
            O: sVd,
            kind: Se.Unary
          },
          getBackgroundComposerFeedbackLink: {
            name: "GetBackgroundComposerFeedbackLink",
            I: aVd,
            O: lVd,
            kind: Se.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: Zel,
            O: Jel,
            kind: Se.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: etl,
            O: ttl,
            kind: Se.Unary
          },
          streamComposerEnhancer: {
            name: "StreamComposerEnhancer",
            I: Kqd,
            O: hzo,
            kind: Se.BiDiStreaming
          },
          streamComposerEnhancerSSE: {
            name: "StreamComposerEnhancerSSE",
            I: $Pe,
            O: hzo,
            kind: Se.ServerStreaming
          },
          streamComposerEnhancerPoll: {
            name: "StreamComposerEnhancerPoll",
            I: kze,
            O: wze,
            kind: Se.ServerStreaming
          },
          streamStt: {
            name: "StreamStt",
            I: Loi,
            O: xzo,
            kind: Se.BiDiStreaming
          },
          streamSttSSE: {
            name: "StreamSttSSE",
            I: $Pe,
            O: xzo,
            kind: Se.ServerStreaming
          },
          streamSttPoll: {
            name: "StreamSttPoll",
            I: kze,
            O: wze,
            kind: Se.ServerStreaming
          },
          transcribeAudio: {
            name: "TranscribeAudio",
            I: hVd,
            O: pVd,
            kind: Se.Unary
          },
          llmGatewayConnectionTester: {
            name: "LlmGatewayConnectionTester",
            I: PUd,
            O: MUd,
            kind: Se.Unary
          },
          testTeamInferenceHookConnection: {
            name: "TestTeamInferenceHookConnection",
            I: DUd,
            O: LUd,
            kind: Se.Unary
          },
          textToSpeech: {
            name: "TextToSpeech",
            I: Azo,
            O: mVd,
            kind: Se.Unary
          },
          mintRealtimeVoiceSecret: {
            name: "MintRealtimeVoiceSecret",
            I: fVd,
            O: gVd,
            kind: Se.Unary
          },
          setRealtimeVoice: {
            name: "SetRealtimeVoice",
            I: vVd,
            O: _Vd,
            kind: Se.Unary
          },
          getRealtimeVoice: {
            name: "GetRealtimeVoice",
            I: bVd,
            O: yVd,
            kind: Se.Unary
          },
          nameAgent: {
            name: "NameAgent",
            I: Vel,
            O: Kel,
            kind: Se.Unary
          },
          evaluatePromptHook: {
            name: "EvaluatePromptHook",
            I: Rqo,
            O: OUd,
            kind: Se.Unary
          },
          computerUseDecideNextAction: {
            name: "ComputerUseDecideNextAction",
            I: UUd,
            O: jUd,
            kind: Se.Unary
          },
          getCloudSetupBlockers: {
            name: "GetCloudSetupBlockers",
            I: Izd,
            O: xzd,
            kind: Se.Unary
          }
        }
      };
    }
  })