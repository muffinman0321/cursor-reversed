const l1 = {
        typeName: "aiserver.v1.AiService",
        methods: {
          serverTime: {
            name: "ServerTime",
            I: PW,
            O: IW,
            kind: a.MethodKind.Unary
          },
          healthCheck: {
            name: "HealthCheck",
            I: TW,
            O: xW,
            kind: a.MethodKind.Unary
          },
          privacyCheck: {
            name: "PrivacyCheck",
            I: RW,
            O: CW,
            kind: a.MethodKind.Unary
          },
          timeLeftHealthCheck: {
            name: "TimeLeftHealthCheck",
            I: TW,
            O: UW,
            kind: a.MethodKind.Unary
          },
          throwErrorCheck: {
            name: "ThrowErrorCheck",
            I: XH,
            O: ZH,
            kind: a.MethodKind.Unary
          },
          availableModels: {
            name: "AvailableModels",
            I: tW,
            O: rW,
            kind: a.MethodKind.Unary
          },
          streamChatTryReallyHard: {
            name: "StreamChatTryReallyHard",
            I: IQ,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          rerankDocuments: {
            name: "RerankDocuments",
            I: qO,
            O: bO,
            kind: a.MethodKind.Unary
          },
          streamComposer: {
            name: "StreamComposer",
            I: AQ,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          streamComposerContext: {
            name: "StreamComposerContext",
            I: pH,
            O: gH,
            kind: a.MethodKind.ServerStreaming
          },
          warmComposerCache: {
            name: "WarmComposerCache",
            I: AQ,
            O: hY,
            kind: a.MethodKind.Unary
          },
          keepComposerCacheWarm: {
            name: "KeepComposerCacheWarm",
            I: fZ,
            O: pZ,
            kind: a.MethodKind.Unary
          },
          countTokens: {
            name: "CountTokens",
            I: vZ,
            O: PZ,
            kind: a.MethodKind.Unary
          },
          streamPotentialLocs: {
            name: "StreamPotentialLocs",
            I: CQ,
            O: UQ,
            kind: a.MethodKind.ServerStreaming
          },
          streamPotentialLocsUnderneath: {
            name: "StreamPotentialLocsUnderneath",
            I: EQ,
            O: RQ,
            kind: a.MethodKind.ServerStreaming
          },
          streamPotentialLocsInitialQueries: {
            name: "StreamPotentialLocsInitialQueries",
            I: TQ,
            O: xQ,
            kind: a.MethodKind.ServerStreaming
          },
          getChatTitle: {
            name: "GetChatTitle",
            I: cY,
            O: lY,
            kind: a.MethodKind.Unary
          },
          getCompletion: {
            name: "GetCompletion",
            I: wY,
            O: JY,
            kind: a.MethodKind.Unary
          },
          isolatedTreesitter: {
            name: "IsolatedTreesitter",
            I: jQ,
            O: VQ,
            kind: a.MethodKind.Unary
          },
          getSimplePrompt: {
            name: "GetSimplePrompt",
            I: QQ,
            O: YQ,
            kind: a.MethodKind.Unary
          },
          getPassthroughPrompt: {
            name: "GetPassthroughPrompt",
            I: eY,
            O: nY,
            kind: a.MethodKind.Unary
          },
          suggestQuickActions: {
            name: "SuggestQuickActions",
            I: XQ,
            O: tY,
            kind: a.MethodKind.Unary
          },
          checkLongFilesFit: {
            name: "CheckLongFilesFit",
            I: IQ,
            O: sY,
            kind: a.MethodKind.Unary
          },
          getEvaluationPrompt: {
            name: "GetEvaluationPrompt",
            I: iY,
            O: uY,
            kind: a.MethodKind.Unary
          },
          getUserInfo: {
            name: "GetUserInfo",
            I: BY,
            O: bY,
            kind: a.MethodKind.Unary
          },
          streamChat: {
            name: "StreamChat",
            I: IQ,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          streamChatWeb: {
            name: "StreamChatWeb",
            I: IQ,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          warmChatCache: {
            name: "WarmChatCache",
            I: gY,
            O: _Y,
            kind: a.MethodKind.Unary
          },
          streamEdit: {
            name: "StreamEdit",
            I: ZW,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          preloadEdit: {
            name: "PreloadEdit",
            I: tQ,
            O: rQ,
            kind: a.MethodKind.Unary
          },
          streamFastEdit: {
            name: "StreamFastEdit",
            I: YW,
            O: XW,
            kind: a.MethodKind.ServerStreaming
          },
          streamGenerate: {
            name: "StreamGenerate",
            I: AW,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          streamInlineLongCompletion: {
            name: "StreamInlineLongCompletion",
            I: n1,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          slashEdit: {
            name: "SlashEdit",
            I: GW,
            O: KW,
            kind: a.MethodKind.ServerStreaming
          },
          slashEditFollowUpWithPreviousEdits: {
            name: "SlashEditFollowUpWithPreviousEdits",
            I: VW,
            O: HW,
            kind: a.MethodKind.ServerStreaming
          },
          streamAiPreviews: {
            name: "StreamAiPreviews",
            I: u1,
            O: c1,
            kind: a.MethodKind.ServerStreaming
          },
          shouldTurnOnCppOnboarding: {
            name: "ShouldTurnOnCppOnboarding",
            I: l$,
            O: m$,
            kind: a.MethodKind.Unary
          },
          getComposerAutocomplete: {
            name: "GetComposerAutocomplete",
            I: Cz,
            O: Uz,
            kind: a.MethodKind.Unary
          },
          streamReview: {
            name: "StreamReview",
            I: OW,
            O: LW,
            kind: a.MethodKind.ServerStreaming
          },
          streamReviewChat: {
            name: "StreamReviewChat",
            I: $W,
            O: DW,
            kind: a.MethodKind.ServerStreaming
          },
          checkQueuePosition: {
            name: "CheckQueuePosition",
            I: LQ,
            O: GQ,
            kind: a.MethodKind.Unary
          },
          checkUsageBasedPrice: {
            name: "CheckUsageBasedPrice",
            I: DQ,
            O: FQ,
            kind: a.MethodKind.Unary
          },
          doThisForMeCheck: {
            name: "DoThisForMeCheck",
            I: vY,
            O: kY,
            kind: a.MethodKind.Unary
          },
          streamDoThisForMe: {
            name: "StreamDoThisForMe",
            I: EY,
            O: UY,
            kind: a.MethodKind.ServerStreaming
          },
          streamChatToolformer: {
            name: "StreamChatToolformer",
            I: IQ,
            O: OY,
            kind: a.MethodKind.ServerStreaming
          },
          streamChatToolformerContinue: {
            name: "StreamChatToolformerContinue",
            I: AY,
            O: OY,
            kind: a.MethodKind.ServerStreaming
          },
          pushAiThought: {
            name: "PushAiThought",
            I: zY,
            O: VY,
            kind: a.MethodKind.Unary
          },
          checkDoableAsTask: {
            name: "CheckDoableAsTask",
            I: HY,
            O: WY,
            kind: a.MethodKind.Unary
          },
          reportGroundTruthCandidate: {
            name: "ReportGroundTruthCandidate",
            I: VX,
            O: HX,
            kind: a.MethodKind.Unary
          },
          reportCmdKFate: {
            name: "ReportCmdKFate",
            I: WX,
            O: YX,
            kind: a.MethodKind.Unary
          },
          showWelcomeScreen: {
            name: "ShowWelcomeScreen",
            I: lV,
            O: mV,
            kind: a.MethodKind.Unary
          },
          interfaceAgentInit: {
            name: "InterfaceAgentInit",
            I: QY,
            O: YY,
            kind: a.MethodKind.Unary
          },
          streamInterfaceAgentStatus: {
            name: "StreamInterfaceAgentStatus",
            I: XY,
            O: ZY,
            kind: a.MethodKind.ServerStreaming
          },
          taskGetInterfaceAgentStatus: {
            name: "TaskGetInterfaceAgentStatus",
            I: tX,
            O: eX,
            kind: a.MethodKind.ServerStreaming
          },
          updateVscodeProfile: {
            name: "UpdateVscodeProfile",
            I: Rj,
            O: Cj,
            kind: a.MethodKind.Unary
          },
          taskInit: {
            name: "TaskInit",
            I: nX,
            O: sX,
            kind: a.MethodKind.Unary
          },
          taskPause: {
            name: "TaskPause",
            I: dX,
            O: fX,
            kind: a.MethodKind.Unary
          },
          taskInfo: {
            name: "TaskInfo",
            I: mX,
            O: pX,
            kind: a.MethodKind.Unary
          },
          taskStreamLog: {
            name: "TaskStreamLog",
            I: iX,
            O: hX,
            kind: a.MethodKind.ServerStreaming
          },
          taskSendMessage: {
            name: "TaskSendMessage",
            I: wX,
            O: JX,
            kind: a.MethodKind.Unary
          },
          taskProvideResult: {
            name: "TaskProvideResult",
            I: _X,
            O: yX,
            kind: a.MethodKind.Unary
          },
          createExperimentalIndex: {
            name: "CreateExperimentalIndex",
            I: oc,
            O: ac,
            kind: a.MethodKind.Unary
          },
          listExperimentalIndexFiles: {
            name: "ListExperimentalIndexFiles",
            I: uc,
            O: cc,
            kind: a.MethodKind.Unary
          },
          listenExperimentalIndex: {
            name: "ListenExperimentalIndex",
            I: lc,
            O: mc,
            kind: a.MethodKind.ServerStreaming
          },
          registerFileToIndex: {
            name: "RegisterFileToIndex",
            I: _c,
            O: Ac,
            kind: a.MethodKind.Unary
          },
          setupIndexDependencies: {
            name: "SetupIndexDependencies",
            I: wc,
            O: Jc,
            kind: a.MethodKind.Unary
          },
          computeIndexTopoSort: {
            name: "ComputeIndexTopoSort",
            I: Sc,
            O: Bc,
            kind: a.MethodKind.Unary
          },
          streamChatDeepContext: {
            name: "StreamChatDeepContext",
            I: JH,
            O: SH,
            kind: a.MethodKind.ServerStreaming
          },
          chooseCodeReferences: {
            name: "ChooseCodeReferences",
            I: qc,
            O: Ac,
            kind: a.MethodKind.Unary
          },
          registerCodeReferences: {
            name: "RegisterCodeReferences",
            I: Tc,
            O: xc,
            kind: a.MethodKind.Unary
          },
          extractPaths: {
            name: "ExtractPaths",
            I: Lc,
            O: Gc,
            kind: a.MethodKind.Unary
          },
          summarizeWithReferences: {
            name: "SummarizeWithReferences",
            I: Ec,
            O: Ac,
            kind: a.MethodKind.Unary
          },
          documentationQuery: {
            name: "DocumentationQuery",
            I: hA,
            O: gA,
            kind: a.MethodKind.Unary
          },
          availableDocs: {
            name: "AvailableDocs",
            I: qH,
            O: bH,
            kind: a.MethodKind.Unary
          },
          runWebSearch: {
            name: "RunWebSearch",
            I: vH,
            O: PH,
            kind: a.MethodKind.Unary
          },
          runWebFetch: {
            name: "RunWebFetch",
            I: IH,
            O: EH,
            kind: a.MethodKind.Unary
          },
          runGenerateImage: {
            name: "RunGenerateImage",
            I: CH,
            O: OH,
            kind: a.MethodKind.Unary
          },
          runGenerateVideo: {
            name: "RunGenerateVideo",
            I: NH,
            O: DH,
            kind: a.MethodKind.Unary
          },
          runXSearch: {
            name: "RunXSearch",
            I: FH,
            O: KH,
            kind: a.MethodKind.Unary
          },
          classifyAgentAutoReview: {
            name: "ClassifyAgentAutoReview",
            I: jH,
            O: VH,
            kind: a.MethodKind.Unary
          },
          runDescribeImage: {
            name: "RunDescribeImage",
            I: HH,
            O: WH,
            kind: a.MethodKind.Unary
          },
          detectShellHang: {
            name: "DetectShellHang",
            I: QH,
            O: YH,
            kind: a.MethodKind.Unary
          },
          reportFeedback: {
            name: "ReportFeedback",
            I: SX,
            O: qX,
            kind: a.MethodKind.Unary
          },
          reportBug: {
            name: "ReportBug",
            I: TX,
            O: EX,
            kind: a.MethodKind.Unary
          },
          streamChatContext: {
            name: "StreamChatContext",
            I: pH,
            O: gH,
            kind: a.MethodKind.ServerStreaming
          },
          generateTldr: {
            name: "GenerateTldr",
            I: rH,
            O: eH,
            kind: a.MethodKind.Unary
          },
          taskStreamChatContext: {
            name: "TaskStreamChatContext",
            I: nH,
            O: fH,
            kind: a.MethodKind.ServerStreaming
          },
          rerankResults: {
            name: "RerankResults",
            I: ZV,
            O: tH,
            kind: a.MethodKind.Unary
          },
          modelQuery: {
            name: "ModelQuery",
            I: zV,
            O: jV,
            kind: a.MethodKind.Unary
          },
          modelQueryV2: {
            name: "ModelQueryV2",
            I: zV,
            O: HV,
            kind: a.MethodKind.ServerStreaming
          },
          intentPrediction: {
            name: "IntentPrediction",
            I: xV,
            O: EV,
            kind: a.MethodKind.Unary
          },
          getChatSuggestions: {
            name: "GetChatSuggestions",
            I: Fz,
            O: Lz,
            kind: a.MethodKind.Unary
          },
          getUserInstructions: {
            name: "GetUserInstructions",
            I: Gz,
            O: zz,
            kind: a.MethodKind.Unary
          },
          streamCursorTutor: {
            name: "StreamCursorTutor",
            I: LV,
            O: GV,
            kind: a.MethodKind.ServerStreaming
          },
          checkFeatureStatus: {
            name: "CheckFeatureStatus",
            I: yV,
            O: bV,
            kind: a.MethodKind.Unary
          },
          checkFeaturesStatus: {
            name: "CheckFeaturesStatus",
            I: wV,
            O: JV,
            kind: a.MethodKind.Unary
          },
          checkFeatureStatusUnauthenticated: {
            name: "CheckFeatureStatusUnauthenticated",
            I: yV,
            O: bV,
            kind: a.MethodKind.Unary
          },
          getEffectiveTokenLimit: {
            name: "GetEffectiveTokenLimit",
            I: BV,
            O: qV,
            kind: a.MethodKind.Unary
          },
          getContextScores: {
            name: "GetContextScores",
            I: Wj,
            O: Qj,
            kind: a.MethodKind.Unary
          },
          streamCpp: {
            name: "StreamCpp",
            I: d$,
            O: p$,
            kind: a.MethodKind.ServerStreaming
          },
          cppConfig: {
            name: "CppConfig",
            I: _$,
            O: y$,
            kind: a.MethodKind.Unary
          },
          cppEditHistoryStatus: {
            name: "CppEditHistoryStatus",
            I: gF,
            O: _F,
            kind: a.MethodKind.Unary
          },
          cppAppend: {
            name: "CppAppend",
            I: mF,
            O: dF,
            kind: a.MethodKind.Unary
          },
          refreshTabContext: {
            name: "RefreshTabContext",
            I: E$,
            O: R$,
            kind: a.MethodKind.Unary
          },
          checkNumberConfig: {
            name: "CheckNumberConfig",
            I: vV,
            O: kV,
            kind: a.MethodKind.Unary
          },
          checkNumberConfigUnauthenticated: {
            name: "CheckNumberConfigUnauthenticated",
            I: vV,
            O: kV,
            kind: a.MethodKind.Unary
          },
          checkNumberConfigs: {
            name: "CheckNumberConfigs",
            I: PV,
            O: IV,
            kind: a.MethodKind.Unary
          },
          streamTerminalAutocomplete: {
            name: "StreamTerminalAutocomplete",
            I: gQ,
            O: BQ,
            kind: a.MethodKind.ServerStreaming
          },
          streamPseudocodeGenerator: {
            name: "StreamPseudocodeGenerator",
            I: yQ,
            O: wQ,
            kind: a.MethodKind.ServerStreaming
          },
          streamPseudocodeMapper: {
            name: "StreamPseudocodeMapper",
            I: JQ,
            O: SQ,
            kind: a.MethodKind.ServerStreaming
          },
          acknowledgeGracePeriodDisclaimer: {
            name: "AcknowledgeGracePeriodDisclaimer",
            I: rK,
            O: eK,
            kind: a.MethodKind.Unary
          },
          streamAiLintBug: {
            name: "StreamAiLintBug",
            I: eQ,
            O: oQ,
            kind: a.MethodKind.ServerStreaming
          },
          streamAiCursorHelp: {
            name: "StreamAiCursorHelp",
            I: pQ,
            O: hQ,
            kind: a.MethodKind.ServerStreaming
          },
          logUserLintReply: {
            name: "LogUserLintReply",
            I: aQ,
            O: uQ,
            kind: a.MethodKind.Unary
          },
          logLinterExplicitUserFeedback: {
            name: "LogLinterExplicitUserFeedback",
            I: cQ,
            O: mQ,
            kind: a.MethodKind.Unary
          },
          streamFixMarkers: {
            name: "StreamFixMarkers",
            I: RX,
            O: zX,
            kind: a.MethodKind.ServerStreaming
          },
          reportInlineAction: {
            name: "ReportInlineAction",
            I: h,
            O: g,
            kind: a.MethodKind.Unary
          },
          streamPriomptPrompt: {
            name: "StreamPriomptPrompt",
            I: gV,
            O: _V,
            kind: a.MethodKind.ServerStreaming
          },
          streamLint: {
            name: "StreamLint",
            I: jX,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          streamNewLintRule: {
            name: "StreamNewLintRule",
            I: dQ,
            O: dY,
            kind: a.MethodKind.ServerStreaming
          },
          aiProject: {
            name: "AiProject",
            I: dV,
            O: fV,
            kind: a.MethodKind.ServerStreaming
          },
          toCamelCase: {
            name: "ToCamelCase",
            I: pV,
            O: hV,
            kind: a.MethodKind.Unary
          },
          reportGenerationFeedback: {
            name: "ReportGenerationFeedback",
            I: Yj,
            O: tV,
            kind: a.MethodKind.Unary
          },
          reportAgentFeedback: {
            name: "ReportAgentFeedback",
            I: rV,
            O: iV,
            kind: a.MethodKind.Unary
          },
          reportAgentMessageFeedback: {
            name: "ReportAgentMessageFeedback",
            I: oV,
            O: aV,
            kind: a.MethodKind.Unary
          },
          reportAutoRoutingResultFeedback: {
            name: "ReportAutoRoutingResultFeedback",
            I: uV,
            O: cV,
            kind: a.MethodKind.Unary
          },
          getThoughtAnnotation: {
            name: "GetThoughtAnnotation",
            I: Ej,
            O: Uj,
            kind: a.MethodKind.Unary
          },
          streamWebCmdKV1: {
            name: "StreamWebCmdKV1",
            I: Vj,
            O: Hj,
            kind: a.MethodKind.ServerStreaming
          },
          streamNextCursorPrediction: {
            name: "StreamNextCursorPrediction",
            I: Gj,
            O: jj,
            kind: a.MethodKind.ServerStreaming
          },
          isCursorPredictionEnabled: {
            name: "IsCursorPredictionEnabled",
            I: Fj,
            O: Lj,
            kind: a.MethodKind.Unary
          },
          getCppEditClassification: {
            name: "GetCppEditClassification",
            I: v$,
            O: k$,
            kind: a.MethodKind.Unary
          },
          getTerminalCompletion: {
            name: "GetTerminalCompletion",
            I: ij,
            O: oj,
            kind: a.MethodKind.Unary
          },
          takeNotesOnCommitDiff: {
            name: "TakeNotesOnCommitDiff",
            I: $j,
            O: Dj,
            kind: a.MethodKind.Unary
          },
          bulkEmbed: {
            name: "BulkEmbed",
            I: Oj,
            O: Nj,
            kind: a.MethodKind.Unary
          },
          backgroundCmdKEval: {
            name: "BackgroundCmdKEval",
            I: bj,
            O: xj,
            kind: a.MethodKind.ServerStreaming
          },
          backgroundCmdK: {
            name: "BackgroundCmdK",
            I: fj,
            O: qj,
            kind: a.MethodKind.ServerStreaming
          },
          calculateAutoSelection: {
            name: "CalculateAutoSelection",
            I: cj,
            O: dj,
            kind: a.MethodKind.Unary
          },
          getAtSymbolSuggestions: {
            name: "GetAtSymbolSuggestions",
            I: ej,
            O: nj,
            kind: a.MethodKind.Unary
          },
          getCodebaseQuestions: {
            name: "GetCodebaseQuestions",
            I: IQ,
            O: ZK,
            kind: a.MethodKind.Unary
          },
          cppEditHistoryAppend: {
            name: "CppEditHistoryAppend",
            I: fF,
            O: hF,
            kind: a.MethodKind.Unary
          },
          devOnlyGetPastRequestIds: {
            name: "DevOnlyGetPastRequestIds",
            I: QK,
            O: XK,
            kind: a.MethodKind.Unary
          },
          getFilesForComposer: {
            name: "GetFilesForComposer",
            I: XX,
            O: ZX,
            kind: a.MethodKind.Unary
          },
          tryParseTypeScriptTreeSitter: {
            name: "TryParseTypeScriptTreeSitter",
            I: HK,
            O: WK,
            kind: a.MethodKind.Unary
          },
          nameTab: {
            name: "NameTab",
            I: bK,
            O: vK,
            kind: a.MethodKind.Unary
          },
          keepTaskList: {
            name: "KeepTaskList",
            I: PK,
            O: TK,
            kind: a.MethodKind.Unary
          },
          isTerminalFinishedV2: {
            name: "IsTerminalFinishedV2",
            I: Kz,
            O: jz,
            kind: a.MethodKind.Unary
          },
          testModelStatus: {
            name: "TestModelStatus",
            I: xK,
            O: EK,
            kind: a.MethodKind.Unary
          },
          findBugs: {
            name: "FindBugs",
            I: oZ,
            O: aZ,
            kind: a.MethodKind.Unary
          },
          contextReranking: {
            name: "ContextReranking",
            I: BK,
            O: qK,
            kind: a.MethodKind.Unary
          },
          autoContext: {
            name: "AutoContext",
            I: Qz,
            O: Xz,
            kind: a.MethodKind.Unary
          },
          writeGitCommitMessage: {
            name: "WriteGitCommitMessage",
            I: cZ,
            O: lZ,
            kind: a.MethodKind.Unary
          },
          writeGitBranchName: {
            name: "WriteGitBranchName",
            I: mZ,
            O: dZ,
            kind: a.MethodKind.Unary
          },
          streamBugBot: {
            name: "StreamBugBot",
            I: TM,
            O: pK,
            kind: a.MethodKind.ServerStreaming
          },
          streamBugBotAgentic: {
            name: "StreamBugBotAgentic",
            I: hK,
            O: gK,
            kind: a.MethodKind.BiDiStreaming
          },
          streamBugBotAgenticSSE: {
            name: "StreamBugBotAgenticSSE",
            I: PT,
            O: gK,
            kind: a.MethodKind.ServerStreaming
          },
          streamBugBotAgenticPoll: {
            name: "StreamBugBotAgenticPoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          },
          streamUiBestOfNJudge: {
            name: "StreamUiBestOfNJudge",
            I: JK,
            O: SK,
            kind: a.MethodKind.BiDiStreaming
          },
          streamUiBestOfNJudgeSSE: {
            name: "StreamUiBestOfNJudgeSSE",
            I: PT,
            O: SK,
            kind: a.MethodKind.ServerStreaming
          },
          streamUiBestOfNJudgePoll: {
            name: "StreamUiBestOfNJudgePoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          },
          checkBugBotPrice: {
            name: "CheckBugBotPrice",
            I: Zz,
            O: tK,
            kind: a.MethodKind.Unary
          },
          checkBugBotTelemetryHealthy: {
            name: "CheckBugBotTelemetryHealthy",
            I: nK,
            O: sK,
            kind: a.MethodKind.Unary
          },
          recordIdeBugReaction: {
            name: "RecordIdeBugReaction",
            I: iK,
            O: oK,
            kind: a.MethodKind.Unary
          },
          getSuggestedBugBotIterations: {
            name: "GetSuggestedBugBotIterations",
            I: aK,
            O: uK,
            kind: a.MethodKind.Unary
          },
          getEditorBugbotAutoRunStatus: {
            name: "GetEditorBugbotAutoRunStatus",
            I: cK,
            O: lK,
            kind: a.MethodKind.Unary
          },
          testBidi: {
            name: "TestBidi",
            I: Vz,
            O: Hz,
            kind: a.MethodKind.BiDiStreaming
          },
          streamDiffReview: {
            name: "StreamDiffReview",
            I: hZ,
            O: yZ,
            kind: a.MethodKind.ServerStreaming
          },
          streamDiffReviewByFile: {
            name: "StreamDiffReviewByFile",
            I: hZ,
            O: BZ,
            kind: a.MethodKind.ServerStreaming
          },
          getModelLabels: {
            name: "GetModelLabels",
            I: IZ,
            O: TZ,
            kind: a.MethodKind.Unary
          },
          getLastDefaultModelNudge: {
            name: "GetLastDefaultModelNudge",
            I: EZ,
            O: RZ,
            kind: a.MethodKind.Unary
          },
          getDefaultModelNudgeData: {
            name: "GetDefaultModelNudgeData",
            I: CZ,
            O: AZ,
            kind: a.MethodKind.Unary
          },
          getDefaultModel: {
            name: "GetDefaultModel",
            I: MZ,
            O: $Z,
            kind: a.MethodKind.Unary
          },
          reportCommitAiAnalytics: {
            name: "ReportCommitAiAnalytics",
            I: WZ,
            O: QZ,
            kind: a.MethodKind.Unary
          },
          testBedrockCredentials: {
            name: "TestBedrockCredentials",
            I: zZ,
            O: KZ,
            kind: a.MethodKind.Unary
          },
          reportAiCodeChangeMetrics: {
            name: "ReportAiCodeChangeMetrics",
            I: YZ,
            O: ZZ,
            kind: a.MethodKind.Unary
          },
          reportProcessMetrics: {
            name: "ReportProcessMetrics",
            I: t3,
            O: e3,
            kind: a.MethodKind.Unary
          },
          reportProcessMetricsV2: {
            name: "ReportProcessMetricsV2",
            I: n3,
            O: i3,
            kind: a.MethodKind.Unary
          },
          reportSandProcessMetrics: {
            name: "ReportSandProcessMetrics",
            I: o3,
            O: u3,
            kind: a.MethodKind.Unary
          },
          reportClientNumericMetrics: {
            name: "ReportClientNumericMetrics",
            I: c3,
            O: m3,
            kind: a.MethodKind.Unary
          },
          potentiallyGenerateMemory: {
            name: "PotentiallyGenerateMemory",
            I: d3,
            O: f3,
            kind: a.MethodKind.Unary
          },
          knowledgeBaseAdd: {
            name: "KnowledgeBaseAdd",
            I: p3,
            O: h3,
            kind: a.MethodKind.Unary
          },
          knowledgeBaseList: {
            name: "KnowledgeBaseList",
            I: J3,
            O: S3,
            kind: a.MethodKind.Unary
          },
          knowledgeBaseRemove: {
            name: "KnowledgeBaseRemove",
            I: g3,
            O: _3,
            kind: a.MethodKind.Unary
          },
          knowledgeBaseUpdate: {
            name: "KnowledgeBaseUpdate",
            I: y3,
            O: w3,
            kind: a.MethodKind.Unary
          },
          fetchRelevantKnowledgeForConversation: {
            name: "FetchRelevantKnowledgeForConversation",
            I: q3,
            O: b3,
            kind: a.MethodKind.Unary
          },
          inferBackgroundComposerScripts: {
            name: "InferBackgroundComposerScripts",
            I: v3,
            O: P3,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerFeedbackLink: {
            name: "GetBackgroundComposerFeedbackLink",
            I: T3,
            O: x3,
            kind: a.MethodKind.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: DI,
            O: FI,
            kind: a.MethodKind.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: LI,
            O: GI,
            kind: a.MethodKind.Unary
          },
          streamComposerEnhancer: {
            name: "StreamComposerEnhancer",
            I: tZ,
            O: rZ,
            kind: a.MethodKind.BiDiStreaming
          },
          streamComposerEnhancerSSE: {
            name: "StreamComposerEnhancerSSE",
            I: PT,
            O: rZ,
            kind: a.MethodKind.ServerStreaming
          },
          streamComposerEnhancerPoll: {
            name: "StreamComposerEnhancerPoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          },
          streamStt: {
            name: "StreamStt",
            I: O3,
            O: N3,
            kind: a.MethodKind.BiDiStreaming
          },
          streamSttSSE: {
            name: "StreamSttSSE",
            I: PT,
            O: N3,
            kind: a.MethodKind.ServerStreaming
          },
          streamSttPoll: {
            name: "StreamSttPoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          },
          transcribeAudio: {
            name: "TranscribeAudio",
            I: $3,
            O: D3,
            kind: a.MethodKind.Unary
          },
          llmGatewayConnectionTester: {
            name: "LlmGatewayConnectionTester",
            I: AK,
            O: OK,
            kind: a.MethodKind.Unary
          },
          testTeamInferenceHookConnection: {
            name: "TestTeamInferenceHookConnection",
            I: NK,
            O: $K,
            kind: a.MethodKind.Unary
          },
          textToSpeech: {
            name: "TextToSpeech",
            I: F3,
            O: L3,
            kind: a.MethodKind.Unary
          },
          mintRealtimeVoiceSecret: {
            name: "MintRealtimeVoiceSecret",
            I: G3,
            O: z3,
            kind: a.MethodKind.Unary
          },
          setRealtimeVoice: {
            name: "SetRealtimeVoice",
            I: K3,
            O: j3,
            kind: a.MethodKind.Unary
          },
          getRealtimeVoice: {
            name: "GetRealtimeVoice",
            I: V3,
            O: H3,
            kind: a.MethodKind.Unary
          },
          nameAgent: {
            name: "NameAgent",
            I: RI,
            O: CI,
            kind: a.MethodKind.Unary
          },
          evaluatePromptHook: {
            name: "EvaluatePromptHook",
            I: DK,
            O: FK,
            kind: a.MethodKind.Unary
          },
          computerUseDecideNextAction: {
            name: "ComputerUseDecideNextAction",
            I: KK,
            O: VK,
            kind: a.MethodKind.Unary
          },
          getCloudSetupBlockers: {
            name: "GetCloudSetupBlockers",
            I: LZ,
            O: GZ,
            kind: a.MethodKind.Unary
          }
        }
      },
      m1 = "anyrun.v1.";
    u.HL;
    a.proto3, a.proto3;
    var d1 = (0, u.QT)(a.proto3, m1, "RestartReason", [[0, "UNSPECIFIED"], [1, "PROCESS_EXITED"], [2, "HEALTH_CHECK_FAILED"]], 1);
    a.proto3;
    const f1 = "anyrun.v1.";
    class p1 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return f1;
      }
    }
    var h1 = (0, u.QT)(a.proto3, f1, "PrivateWorkerWaitReason", [[0, "UNSPECIFIED"], [1, "NO_CONNECTED_WORKERS"], [2, "LABEL_MISMATCH"], [3, "OWNER_FILTERED"], [4, "SHARED_ASSIGNMENT_FILTERED"], [5, "ALL_BUSY"]], 1),
      g1 = (0, u.QT)(a.proto3, f1, "ClonePurpose", [[0, "UNSPECIFIED"], [1, "DOCKER_BUILD"], [2, "WORKSPACE_SETUP"]], 1);
    class _1 extends p1 {
      constructor(t) {
        super(), this.tenantId = "", this.podId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_1, t, r);
      }
      static $() {
        return ["PodIdentity|1 tenant_id 9|2 pod_id 9"];
      }
    }