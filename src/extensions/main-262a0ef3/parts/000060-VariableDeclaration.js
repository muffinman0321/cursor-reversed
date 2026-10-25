const kx = Da.makeMessageType("agent.v1.NameAgentRequest", () => [{
      no: 1,
      name: "user_message",
      kind: "scalar",
      T: 9
    }]),
    gx = Da.makeMessageType("agent.v1.NameAgentResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    fx = Da.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
      no: 1,
      name: "custom_model_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Ex = Da.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
      no: 1,
      name: "models",
      kind: "message",
      T: Qf,
      repeated: !0
    }]),
    vx = Da.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []),
    hx = Da.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
      no: 1,
      name: "model",
      kind: "message",
      T: Qf
    }]),
    yx = {
      typeName: "aiserver.v1.AiService",
      methods: {
        serverTime: {
          name: "ServerTime",
          I: DP,
          O: PP,
          kind: Aa.Unary
        },
        healthCheck: {
          name: "HealthCheck",
          I: AP,
          O: wP,
          kind: Aa.Unary
        },
        privacyCheck: {
          name: "PrivacyCheck",
          I: LP,
          O: UP,
          kind: Aa.Unary
        },
        timeLeftHealthCheck: {
          name: "TimeLeftHealthCheck",
          I: AP,
          O: xP,
          kind: Aa.Unary
        },
        throwErrorCheck: {
          name: "ThrowErrorCheck",
          I: aP,
          O: sP,
          kind: Aa.Unary
        },
        availableModels: {
          name: "AvailableModels",
          I: oP,
          O: tP,
          kind: Aa.Unary
        },
        streamChatTryReallyHard: {
          name: "StreamChatTryReallyHard",
          I: PA,
          O: kw,
          kind: Aa.ServerStreaming
        },
        rerankDocuments: {
          name: "RerankDocuments",
          I: gE,
          O: fE,
          kind: Aa.Unary
        },
        streamComposer: {
          name: "StreamComposer",
          I: BA,
          O: kw,
          kind: Aa.ServerStreaming
        },
        streamComposerContext: {
          name: "StreamComposerContext",
          I: fD,
          O: vD,
          kind: Aa.ServerStreaming
        },
        warmComposerCache: {
          name: "WarmComposerCache",
          I: BA,
          O: Ew,
          kind: Aa.Unary
        },
        keepComposerCacheWarm: {
          name: "KeepComposerCacheWarm",
          I: gL,
          O: fL,
          kind: Aa.Unary
        },
        countTokens: {
          name: "CountTokens",
          I: ML,
          O: DL,
          kind: Aa.Unary
        },
        streamPotentialLocs: {
          name: "StreamPotentialLocs",
          I: UA,
          O: xA,
          kind: Aa.ServerStreaming
        },
        streamPotentialLocsUnderneath: {
          name: "StreamPotentialLocsUnderneath",
          I: FA,
          O: LA,
          kind: Aa.ServerStreaming
        },
        streamPotentialLocsInitialQueries: {
          name: "StreamPotentialLocsInitialQueries",
          I: AA,
          O: wA,
          kind: Aa.ServerStreaming
        },
        getChatTitle: {
          name: "GetChatTitle",
          I: pw,
          O: uw,
          kind: Aa.Unary
        },
        getCompletion: {
          name: "GetCompletion",
          I: Nw,
          O: Sw,
          kind: Aa.Unary
        },
        isolatedTreesitter: {
          name: "IsolatedTreesitter",
          I: $A,
          O: zA,
          kind: Aa.Unary
        },
        getSimplePrompt: {
          name: "GetSimplePrompt",
          I: ew,
          O: nw,
          kind: Aa.Unary
        },
        getPassthroughPrompt: {
          name: "GetPassthroughPrompt",
          I: rw,
          O: iw,
          kind: Aa.Unary
        },
        suggestQuickActions: {
          name: "SuggestQuickActions",
          I: aw,
          O: ow,
          kind: Aa.Unary
        },
        checkLongFilesFit: {
          name: "CheckLongFilesFit",
          I: PA,
          O: mw,
          kind: Aa.Unary
        },
        getEvaluationPrompt: {
          name: "GetEvaluationPrompt",
          I: lw,
          O: Tw,
          kind: Aa.Unary
        },
        getUserInfo: {
          name: "GetUserInfo",
          I: Rw,
          O: Ow,
          kind: Aa.Unary
        },
        streamChat: {
          name: "StreamChat",
          I: PA,
          O: kw,
          kind: Aa.ServerStreaming
        },
        streamChatWeb: {
          name: "StreamChatWeb",
          I: PA,
          O: kw,
          kind: Aa.ServerStreaming
        },
        warmChatCache: {
          name: "WarmChatCache",
          I: vw,
          O: hw,
          kind: Aa.Unary
        },
        streamEdit: {
          name: "StreamEdit",
          I: sA,
          O: kw,
          kind: Aa.ServerStreaming
        },
        preloadEdit: {
          name: "PreloadEdit",
          I: oA,
          O: tA,
          kind: Aa.Unary
        },
        streamFastEdit: {
          name: "StreamFastEdit",
          I: nA,
          O: aA,
          kind: Aa.ServerStreaming
        },
        streamGenerate: {
          name: "StreamGenerate",
          I: BP,
          O: kw,
          kind: Aa.ServerStreaming
        },
        streamInlineLongCompletion: {
          name: "StreamInlineLongCompletion",
          I: tx,
          O: kw,
          kind: Aa.ServerStreaming
        },
        slashEdit: {
          name: "SlashEdit",
          I: HP,
          O: XP,
          kind: Aa.ServerStreaming
        },
        slashEditFollowUpWithPreviousEdits: {
          name: "SlashEditFollowUpWithPreviousEdits",
          I: zP,
          O: QP,
          kind: Aa.ServerStreaming
        },
        streamAiPreviews: {
          name: "StreamAiPreviews",
          I: lx,
          O: dx,
          kind: Aa.ServerStreaming
        },
        shouldTurnOnCppOnboarding: {
          name: "ShouldTurnOnCppOnboarding",
          I: mN,
          O: lN,
          kind: Aa.Unary
        },
        getComposerAutocomplete: {
          name: "GetComposerAutocomplete",
          I: UC,
          O: xC,
          kind: Aa.Unary
        },
        streamReview: {
          name: "StreamReview",
          I: GP,
          O: jP,
          kind: Aa.ServerStreaming
        },
        streamReviewChat: {
          name: "StreamReviewChat",
          I: VP,
          O: JP,
          kind: Aa.ServerStreaming
        },
        checkQueuePosition: {
          name: "CheckQueuePosition",
          I: jA,
          O: HA,
          kind: Aa.Unary
        },
        checkUsageBasedPrice: {
          name: "CheckUsageBasedPrice",
          I: JA,
          O: KA,
          kind: Aa.Unary
        },
        doThisForMeCheck: {
          name: "DoThisForMeCheck",
          I: Mw,
          O: bw,
          kind: Aa.Unary
        },
        streamDoThisForMe: {
          name: "StreamDoThisForMe",
          I: Fw,
          O: xw,
          kind: Aa.ServerStreaming
        },
        streamChatToolformer: {
          name: "StreamChatToolformer",
          I: PA,
          O: Gw,
          kind: Aa.ServerStreaming
        },
        streamChatToolformerContinue: {
          name: "StreamChatToolformerContinue",
          I: Bw,
          O: Gw,
          kind: Aa.ServerStreaming
        },
        pushAiThought: {
          name: "PushAiThought",
          I: Ww,
          O: zw,
          kind: Aa.Unary
        },
        checkDoableAsTask: {
          name: "CheckDoableAsTask",
          I: Qw,
          O: Zw,
          kind: Aa.Unary
        },
        reportGroundTruthCandidate: {
          name: "ReportGroundTruthCandidate",
          I: zF,
          O: QF,
          kind: Aa.Unary
        },
        reportCmdKFate: {
          name: "ReportCmdKFate",
          I: ZF,
          O: nL,
          kind: Aa.Unary
        },
        showWelcomeScreen: {
          name: "ShowWelcomeScreen",
          I: ub,
          O: _b,
          kind: Aa.Unary
        },
        interfaceAgentInit: {
          name: "InterfaceAgentInit",
          I: eF,
          O: nF,
          kind: Aa.Unary
        },
        streamInterfaceAgentStatus: {
          name: "StreamInterfaceAgentStatus",
          I: aF,
          O: sF,
          kind: Aa.ServerStreaming
        },
        taskGetInterfaceAgentStatus: {
          name: "TaskGetInterfaceAgentStatus",
          I: oF,
          O: rF,
          kind: Aa.ServerStreaming
        },
        updateVscodeProfile: {
          name: "UpdateVscodeProfile",
          I: LM,
          O: UM,
          kind: Aa.Unary
        },
        taskInit: {
          name: "TaskInit",
          I: iF,
          O: mF,
          kind: Aa.Unary
        },
        taskPause: {
          name: "TaskPause",
          I: kF,
          O: gF,
          kind: Aa.Unary
        },
        taskInfo: {
          name: "TaskInfo",
          I: _F,
          O: fF,
          kind: Aa.Unary
        },
        taskStreamLog: {
          name: "TaskStreamLog",
          I: lF,
          O: EF,
          kind: Aa.ServerStreaming
        },
        taskSendMessage: {
          name: "TaskSendMessage",
          I: NF,
          O: SF,
          kind: Aa.Unary
        },
        taskProvideResult: {
          name: "TaskProvideResult",
          I: hF,
          O: yF,
          kind: Aa.Unary
        },
        createExperimentalIndex: {
          name: "CreateExperimentalIndex",
          I: Gi,
          O: qi,
          kind: Aa.Unary
        },
        listExperimentalIndexFiles: {
          name: "ListExperimentalIndexFiles",
          I: Yi,
          O: Vi,
          kind: Aa.Unary
        },
        listenExperimentalIndex: {
          name: "ListenExperimentalIndex",
          I: Ji,
          O: Ki,
          kind: Aa.ServerStreaming
        },
        registerFileToIndex: {
          name: "RegisterFileToIndex",
          I: zi,
          O: _m,
          kind: Aa.Unary
        },
        setupIndexDependencies: {
          name: "SetupIndexDependencies",
          I: Zi,
          O: em,
          kind: Aa.Unary
        },
        computeIndexTopoSort: {
          name: "ComputeIndexTopoSort",
          I: nm,
          O: am,
          kind: Aa.Unary
        },
        streamChatDeepContext: {
          name: "StreamChatDeepContext",
          I: SD,
          O: ID,
          kind: Aa.ServerStreaming
        },
        chooseCodeReferences: {
          name: "ChooseCodeReferences",
          I: sm,
          O: _m,
          kind: Aa.Unary
        },
        registerCodeReferences: {
          name: "RegisterCodeReferences",
          I: lm,
          O: dm,
          kind: Aa.Unary
        },
        extractPaths: {
          name: "ExtractPaths",
          I: ym,
          O: Nm,
          kind: Aa.Unary
        },
        summarizeWithReferences: {
          name: "SummarizeWithReferences",
          I: cm,
          O: _m,
          kind: Aa.Unary
        },
        documentationQuery: {
          name: "DocumentationQuery",
          I: lu,
          O: du,
          kind: Aa.Unary
        },
        availableDocs: {
          name: "AvailableDocs",
          I: CD,
          O: OD,
          kind: Aa.Unary
        },
        runWebSearch: {
          name: "RunWebSearch",
          I: MD,
          O: DD,
          kind: Aa.Unary
        },
        runWebFetch: {
          name: "RunWebFetch",
          I: PD,
          O: FD,
          kind: Aa.Unary
        },
        runGenerateImage: {
          name: "RunGenerateImage",
          I: UD,
          O: GD,
          kind: Aa.Unary
        },
        runGenerateVideo: {
          name: "RunGenerateVideo",
          I: qD,
          O: JD,
          kind: Aa.Unary
        },
        runXSearch: {
          name: "RunXSearch",
          I: KD,
          O: XD,
          kind: Aa.Unary
        },
        classifyAgentAutoReview: {
          name: "ClassifyAgentAutoReview",
          I: $D,
          O: zD,
          kind: Aa.Unary
        },
        runDescribeImage: {
          name: "RunDescribeImage",
          I: QD,
          O: ZD,
          kind: Aa.Unary
        },
        detectShellHang: {
          name: "DetectShellHang",
          I: eP,
          O: nP,
          kind: Aa.Unary
        },
        reportFeedback: {
          name: "ReportFeedback",
          I: IF,
          O: CF,
          kind: Aa.Unary
        },
        reportBug: {
          name: "ReportBug",
          I: AF,
          O: FF,
          kind: Aa.Unary
        },
        streamChatContext: {
          name: "StreamChatContext",
          I: fD,
          O: vD,
          kind: Aa.ServerStreaming
        },
        generateTldr: {
          name: "GenerateTldr",
          I: tD,
          O: rD,
          kind: Aa.Unary
        },
        taskStreamChatContext: {
          name: "TaskStreamChatContext",
          I: iD,
          O: gD,
          kind: Aa.ServerStreaming
        },
        rerankResults: {
          name: "RerankResults",
          I: sD,
          O: oD,
          kind: Aa.Unary
        },
        modelQuery: {
          name: "ModelQuery",
          I: Wb,
          O: $b,
          kind: Aa.Unary
        },
        modelQueryV2: {
          name: "ModelQueryV2",
          I: Wb,
          O: Qb,
          kind: Aa.ServerStreaming
        },
        intentPrediction: {
          name: "IntentPrediction",
          I: wb,
          O: Fb,
          kind: Aa.Unary
        },
        getChatSuggestions: {
          name: "GetChatSuggestions",
          I: KC,
          O: jC,
          kind: Aa.Unary
        },
        getUserInstructions: {
          name: "GetUserInstructions",
          I: HC,
          O: WC,
          kind: Aa.Unary
        },
        streamCursorTutor: {
          name: "StreamCursorTutor",
          I: jb,
          O: Hb,
          kind: Aa.ServerStreaming
        },
        checkFeatureStatus: {
          name: "CheckFeatureStatus",
          I: yb,
          O: Ob,
          kind: Aa.Unary
        },
        checkFeaturesStatus: {
          name: "CheckFeaturesStatus",
          I: Nb,
          O: Sb,
          kind: Aa.Unary
        },
        checkFeatureStatusUnauthenticated: {
          name: "CheckFeatureStatusUnauthenticated",
          I: yb,
          O: Ob,
          kind: Aa.Unary
        },
        getEffectiveTokenLimit: {
          name: "GetEffectiveTokenLimit",
          I: Rb,
          O: Cb,
          kind: Aa.Unary
        },
        getContextScores: {
          name: "GetContextScores",
          I: ZM,
          O: eb,
          kind: Aa.Unary
        },
        streamCpp: {
          name: "StreamCpp",
          I: dN,
          O: TN,
          kind: Aa.ServerStreaming
        },
        cppConfig: {
          name: "CppConfig",
          I: _N,
          O: kN,
          kind: Aa.Unary
        },
        cppEditHistoryStatus: {
          name: "CppEditHistoryStatus",
          I: uI,
          O: _I,
          kind: Aa.Unary
        },
        cppAppend: {
          name: "CppAppend",
          I: lI,
          O: dI,
          kind: Aa.Unary
        },
        refreshTabContext: {
          name: "RefreshTabContext",
          I: MN,
          O: bN,
          kind: Aa.Unary
        },
        checkNumberConfig: {
          name: "CheckNumberConfig",
          I: Mb,
          O: bb,
          kind: Aa.Unary
        },
        checkNumberConfigUnauthenticated: {
          name: "CheckNumberConfigUnauthenticated",
          I: Mb,
          O: bb,
          kind: Aa.Unary
        },
        checkNumberConfigs: {
          name: "CheckNumberConfigs",
          I: Db,
          O: Pb,
          kind: Aa.Unary
        },
        streamTerminalAutocomplete: {
          name: "StreamTerminalAutocomplete",
          I: vA,
          O: RA,
          kind: Aa.ServerStreaming
        },
        streamPseudocodeGenerator: {
          name: "StreamPseudocodeGenerator",
          I: yA,
          O: NA,
          kind: Aa.ServerStreaming
        },
        streamPseudocodeMapper: {
          name: "StreamPseudocodeMapper",
          I: SA,
          O: IA,
          kind: Aa.ServerStreaming
        },
        acknowledgeGracePeriodDisclaimer: {
          name: "AcknowledgeGracePeriodDisclaimer",
          I: tO,
          O: rO,
          kind: Aa.Unary
        },
        streamAiLintBug: {
          name: "StreamAiLintBug",
          I: rA,
          O: dA,
          kind: Aa.ServerStreaming
        },
        streamAiCursorHelp: {
          name: "StreamAiCursorHelp",
          I: fA,
          O: EA,
          kind: Aa.ServerStreaming
        },
        logUserLintReply: {
          name: "LogUserLintReply",
          I: cA,
          O: TA,
          kind: Aa.Unary
        },
        logLinterExplicitUserFeedback: {
          name: "LogLinterExplicitUserFeedback",
          I: pA,
          O: _A,
          kind: Aa.Unary
        },
        streamFixMarkers: {
          name: "StreamFixMarkers",
          I: LF,
          O: WF,
          kind: Aa.ServerStreaming
        },
        reportInlineAction: {
          name: "ReportInlineAction",
          I: cx,
          O: Tx,
          kind: Aa.Unary
        },
        streamPriomptPrompt: {
          name: "StreamPriomptPrompt",
          I: vb,
          O: hb,
          kind: Aa.ServerStreaming
        },
        streamLint: {
          name: "StreamLint",
          I: $F,
          O: kw,
          kind: Aa.ServerStreaming
        },
        streamNewLintRule: {
          name: "StreamNewLintRule",
          I: kA,
          O: kw,
          kind: Aa.ServerStreaming
        },
        aiProject: {
          name: "AiProject",
          I: kb,
          O: gb,
          kind: Aa.ServerStreaming
        },
        toCamelCase: {
          name: "ToCamelCase",
          I: fb,
          O: Eb,
          kind: Aa.Unary
        },
        reportGenerationFeedback: {
          name: "ReportGenerationFeedback",
          I: nb,
          O: ob,
          kind: Aa.Unary
        },
        reportAgentFeedback: {
          name: "ReportAgentFeedback",
          I: tb,
          O: lb,
          kind: Aa.Unary
        },
        reportAgentMessageFeedback: {
          name: "ReportAgentMessageFeedback",
          I: db,
          O: cb,
          kind: Aa.Unary
        },
        reportAutoRoutingResultFeedback: {
          name: "ReportAutoRoutingResultFeedback",
          I: Tb,
          O: pb,
          kind: Aa.Unary
        },
        getThoughtAnnotation: {
          name: "GetThoughtAnnotation",
          I: FM,
          O: xM,
          kind: Aa.Unary
        },
        streamWebCmdKV1: {
          name: "StreamWebCmdKV1",
          I: zM,
          O: QM,
          kind: Aa.ServerStreaming
        },
        streamNextCursorPrediction: {
          name: "StreamNextCursorPrediction",
          I: HM,
          O: $M,
          kind: Aa.ServerStreaming
        },
        isCursorPredictionEnabled: {
          name: "IsCursorPredictionEnabled",
          I: KM,
          O: jM,
          kind: Aa.Unary
        },
        getCppEditClassification: {
          name: "GetCppEditClassification",
          I: NN,
          O: SN,
          kind: Aa.Unary
        },
        getTerminalCompletion: {
          name: "GetTerminalCompletion",
          I: lM,
          O: dM,
          kind: Aa.Unary
        },
        takeNotesOnCommitDiff: {
          name: "TakeNotesOnCommitDiff",
          I: VM,
          O: JM,
          kind: Aa.Unary
        },
        bulkEmbed: {
          name: "BulkEmbed",
          I: GM,
          O: qM,
          kind: Aa.Unary
        },
        backgroundCmdKEval: {
          name: "BackgroundCmdKEval",
          I: OM,
          O: wM,
          kind: Aa.ServerStreaming
        },
        backgroundCmdK: {
          name: "BackgroundCmdK",
          I: gM,
          O: CM,
          kind: Aa.ServerStreaming
        },
        calculateAutoSelection: {
          name: "CalculateAutoSelection",
          I: pM,
          O: kM,
          kind: Aa.Unary
        },
        getAtSymbolSuggestions: {
          name: "GetAtSymbolSuggestions",
          I: rM,
          O: iM,
          kind: Aa.Unary
        },
        getCodebaseQuestions: {
          name: "GetCodebaseQuestions",
          I: PA,
          O: sM,
          kind: Aa.Unary
        },
        cppEditHistoryAppend: {
          name: "CppEditHistoryAppend",
          I: cI,
          O: pI,
          kind: Aa.Unary
        },
        devOnlyGetPastRequestIds: {
          name: "DevOnlyGetPastRequestIds",
          I: eM,
          O: aM,
          kind: Aa.Unary
        },
        getFilesForComposer: {
          name: "GetFilesForComposer",
          I: aL,
          O: sL,
          kind: Aa.Unary
        },
        tryParseTypeScriptTreeSitter: {
          name: "TryParseTypeScriptTreeSitter",
          I: QO,
          O: ZO,
          kind: Aa.Unary
        },
        nameTab: {
          name: "NameTab",
          I: OO,
          O: MO,
          kind: Aa.Unary
        },
        keepTaskList: {
          name: "KeepTaskList",
          I: DO,
          O: AO,
          kind: Aa.Unary
        },
        isTerminalFinishedV2: {
          name: "IsTerminalFinishedV2",
          I: XC,
          O: $C,
          kind: Aa.Unary
        },
        testModelStatus: {
          name: "TestModelStatus",
          I: wO,
          O: FO,
          kind: Aa.Unary
        },
        findBugs: {
          name: "FindBugs",
          I: dL,
          O: cL,
          kind: Aa.Unary
        },
        contextReranking: {
          name: "ContextReranking",
          I: RO,
          O: CO,
          kind: Aa.Unary
        },
        autoContext: {
          name: "AutoContext",
          I: eO,
          O: aO,
          kind: Aa.Unary
        },
        writeGitCommitMessage: {
          name: "WriteGitCommitMessage",
          I: pL,
          O: uL,
          kind: Aa.Unary
        },
        writeGitBranchName: {
          name: "WriteGitBranchName",
          I: _L,
          O: kL,
          kind: Aa.Unary
        },
        streamBugBot: {
          name: "StreamBugBot",
          I: Bv,
          O: fO,
          kind: Aa.ServerStreaming
        },
        streamBugBotAgentic: {
          name: "StreamBugBotAgentic",
          I: EO,
          O: vO,
          kind: Aa.BiDiStreaming
        },
        streamBugBotAgenticSSE: {
          name: "StreamBugBotAgenticSSE",
          I: px,
          O: vO,
          kind: Aa.ServerStreaming
        },
        streamBugBotAgenticPoll: {
          name: "StreamBugBotAgenticPoll",
          I: ux,
          O: _x,
          kind: Aa.ServerStreaming
        },
        streamUiBestOfNJudge: {
          name: "StreamUiBestOfNJudge",
          I: SO,
          O: IO,
          kind: Aa.BiDiStreaming
        },
        streamUiBestOfNJudgeSSE: {
          name: "StreamUiBestOfNJudgeSSE",
          I: px,
          O: IO,
          kind: Aa.ServerStreaming
        },
        streamUiBestOfNJudgePoll: {
          name: "StreamUiBestOfNJudgePoll",
          I: ux,
          O: _x,
          kind: Aa.ServerStreaming
        },
        checkBugBotPrice: {
          name: "CheckBugBotPrice",
          I: sO,
          O: oO,
          kind: Aa.Unary
        },
        checkBugBotTelemetryHealthy: {
          name: "CheckBugBotTelemetryHealthy",
          I: iO,
          O: mO,
          kind: Aa.Unary
        },
        recordIdeBugReaction: {
          name: "RecordIdeBugReaction",
          I: lO,
          O: dO,
          kind: Aa.Unary
        },
        getSuggestedBugBotIterations: {
          name: "GetSuggestedBugBotIterations",
          I: cO,
          O: TO,
          kind: Aa.Unary
        },
        getEditorBugbotAutoRunStatus: {
          name: "GetEditorBugbotAutoRunStatus",
          I: pO,
          O: uO,
          kind: Aa.Unary
        },
        testBidi: {
          name: "TestBidi",
          I: zC,
          O: QC,
          kind: Aa.BiDiStreaming
        },
        streamDiffReview: {
          name: "StreamDiffReview",
          I: EL,
          O: yL,
          kind: Aa.ServerStreaming
        },
        streamDiffReviewByFile: {
          name: "StreamDiffReviewByFile",
          I: EL,
          O: RL,
          kind: Aa.ServerStreaming
        },
        getModelLabels: {
          name: "GetModelLabels",
          I: PL,
          O: AL,
          kind: Aa.Unary
        },
        getLastDefaultModelNudge: {
          name: "GetLastDefaultModelNudge",
          I: FL,
          O: LL,
          kind: Aa.Unary
        },
        getDefaultModelNudgeData: {
          name: "GetDefaultModelNudgeData",
          I: UL,
          O: BL,
          kind: Aa.Unary
        },
        getDefaultModel: {
          name: "GetDefaultModel",
          I: YL,
          O: VL,
          kind: Aa.Unary
        },
        reportCommitAiAnalytics: {
          name: "ReportCommitAiAnalytics",
          I: ZL,
          O: eU,
          kind: Aa.Unary
        },
        testBedrockCredentials: {
          name: "TestBedrockCredentials",
          I: WL,
          O: XL,
          kind: Aa.Unary
        },
        reportAiCodeChangeMetrics: {
          name: "ReportAiCodeChangeMetrics",
          I: nU,
          O: sU,
          kind: Aa.Unary
        },
        reportProcessMetrics: {
          name: "ReportProcessMetrics",
          I: oU,
          O: rU,
          kind: Aa.Unary
        },
        reportProcessMetricsV2: {
          name: "ReportProcessMetricsV2",
          I: iU,
          O: lU,
          kind: Aa.Unary
        },
        reportSandProcessMetrics: {
          name: "ReportSandProcessMetrics",
          I: dU,
          O: TU,
          kind: Aa.Unary
        },
        reportClientNumericMetrics: {
          name: "ReportClientNumericMetrics",
          I: pU,
          O: _U,
          kind: Aa.Unary
        },
        potentiallyGenerateMemory: {
          name: "PotentiallyGenerateMemory",
          I: kU,
          O: gU,
          kind: Aa.Unary
        },
        knowledgeBaseAdd: {
          name: "KnowledgeBaseAdd",
          I: fU,
          O: EU,
          kind: Aa.Unary
        },
        knowledgeBaseList: {
          name: "KnowledgeBaseList",
          I: SU,
          O: IU,
          kind: Aa.Unary
        },
        knowledgeBaseRemove: {
          name: "KnowledgeBaseRemove",
          I: vU,
          O: hU,
          kind: Aa.Unary
        },
        knowledgeBaseUpdate: {
          name: "KnowledgeBaseUpdate",
          I: yU,
          O: NU,
          kind: Aa.Unary
        },
        fetchRelevantKnowledgeForConversation: {
          name: "FetchRelevantKnowledgeForConversation",
          I: CU,
          O: OU,
          kind: Aa.Unary
        },
        inferBackgroundComposerScripts: {
          name: "InferBackgroundComposerScripts",
          I: MU,
          O: DU,
          kind: Aa.Unary
        },
        getBackgroundComposerFeedbackLink: {
          name: "GetBackgroundComposerFeedbackLink",
          I: AU,
          O: wU,
          kind: Aa.Unary
        },
        getUsableModels: {
          name: "GetUsableModels",
          I: fx,
          O: Ex,
          kind: Aa.Unary
        },
        getDefaultModelForCli: {
          name: "GetDefaultModelForCli",
          I: vx,
          O: hx,
          kind: Aa.Unary
        },
        streamComposerEnhancer: {
          name: "StreamComposerEnhancer",
          I: oL,
          O: tL,
          kind: Aa.BiDiStreaming
        },
        streamComposerEnhancerSSE: {
          name: "StreamComposerEnhancerSSE",
          I: px,
          O: tL,
          kind: Aa.ServerStreaming
        },
        streamComposerEnhancerPoll: {
          name: "StreamComposerEnhancerPoll",
          I: ux,
          O: _x,
          kind: Aa.ServerStreaming
        },
        streamStt: {
          name: "StreamStt",
          I: GU,
          O: qU,
          kind: Aa.BiDiStreaming
        },
        streamSttSSE: {
          name: "StreamSttSSE",
          I: px,
          O: qU,
          kind: Aa.ServerStreaming
        },
        streamSttPoll: {
          name: "StreamSttPoll",
          I: ux,
          O: _x,
          kind: Aa.ServerStreaming
        },
        transcribeAudio: {
          name: "TranscribeAudio",
          I: VU,
          O: JU,
          kind: Aa.Unary
        },
        llmGatewayConnectionTester: {
          name: "LlmGatewayConnectionTester",
          I: BO,
          O: GO,
          kind: Aa.Unary
        },
        testTeamInferenceHookConnection: {
          name: "TestTeamInferenceHookConnection",
          I: qO,
          O: VO,
          kind: Aa.Unary
        },
        textToSpeech: {
          name: "TextToSpeech",
          I: KU,
          O: jU,
          kind: Aa.Unary
        },
        mintRealtimeVoiceSecret: {
          name: "MintRealtimeVoiceSecret",
          I: HU,
          O: WU,
          kind: Aa.Unary
        },
        setRealtimeVoice: {
          name: "SetRealtimeVoice",
          I: XU,
          O: $U,
          kind: Aa.Unary
        },
        getRealtimeVoice: {
          name: "GetRealtimeVoice",
          I: zU,
          O: QU,
          kind: Aa.Unary
        },
        nameAgent: {
          name: "NameAgent",
          I: kx,
          O: gx,
          kind: Aa.Unary
        },
        evaluatePromptHook: {
          name: "EvaluatePromptHook",
          I: JO,
          O: KO,
          kind: Aa.Unary
        },
        computerUseDecideNextAction: {
          name: "ComputerUseDecideNextAction",
          I: XO,
          O: zO,
          kind: Aa.Unary
        },
        getCloudSetupBlockers: {
          name: "GetCloudSetupBlockers",
          I: jL,
          O: HL,
          kind: Aa.Unary
        }
      }
    },
    Nx = require("crypto"),
    Sx = Da.makeMessageType("aiserver.v1.ReportAgentSnapshotRequest", () => [{
      no: 1,
      name: "agent_request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "initial_file_snapshots",
      kind: "message",
      T: Ix,
      repeated: !0
    }, {
      no: 3,
      name: "file_snapshots",
      kind: "message",
      T: Ix,
      repeated: !0
    }, {
      no: 4,
      name: "too_big_files",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 11,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "snapshot_date_unix_milliseconds",
      kind: "scalar",
      T: 1
    }]),
    Ix = Da.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot", () => [{
      no: 1,
      name: "fs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "file_size_bytes",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "num_lines",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "kind",
      kind: "enum",
      T: Da.getEnumType(Rx)
    }, {
      no: 5,
      name: "diff_timed_out",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "git_info",
      kind: "message",
      T: Ox
    }, {
      no: 6,
      name: "diff_changes",
      kind: "message",
      T: Cx,
      repeated: !0
    }, {
      no: 7,
      name: "original_file_contents",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Rx = Da.makeEnum("aiserver.v1.RequestTrackingFileSnapshot.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_ADDED",
      localName: "ADDED"
    }, {
      no: 2,
      name: "KIND_DELETED",
      localName: "DELETED"
    }, {
      no: 3,
      name: "KIND_MODIFIED",
      localName: "MODIFIED"
    }]),
    Cx = Da.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot.DiffChange", () => [{
      no: 1,
      name: "original_start_line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "original_end_line_number_exclusive_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "modified_start_line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "modified_end_line_number_exclusive_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "tokenized_added_lines",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 5,
      name: "added_lines",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "RequestTrackingFileSnapshot_DiffChange"
    }),
    Ox = Da.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo", () => [{
      no: 1,
      name: "git_info",
      kind: "message",
      T: Mx,
      oneof: "info"
    }, {
      no: 2,
      name: "no_repo_found",
      kind: "scalar",
      T: 8,
      oneof: "info"
    }]),
    Mx = Da.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo.GitInfo", () => [{
      no: 1,
      name: "git_root",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "branch",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "commit_hash",
      kind: "scalar",
      T: 9
    }], {
      localName: "RequestTrackingFileGitInfo_GitInfo"
    }),
    bx = Da.makeMessageType("aiserver.v1.StoredRequestTrackingMetadata", () => [{
      no: 1,
      name: "agent_request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_files",
      kind: "message",
      T: Dx,
      repeated: !0
    }, {
      no: 3,
      name: "deduplicated_git_infos",
      kind: "message",
      T: Ox,
      repeated: !0
    }, {
      no: 4,
      name: "num_commits_tracked",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "start_tracking_date_unix_milliseconds",
      kind: "scalar",
      T: 1
    }, {
      no: 6,
      name: "file_size_bytes",
      kind: "scalar",
      T: 1
    }, {
      no: 7,
      name: "workspace_id",
      kind: "scalar",
      T: 9
    }]),
    Dx = Da.makeMessageType("aiserver.v1.StoredRequestTrackingMetadata.File", () => [{
      no: 1,
      name: "fs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "git_info",
      kind: "message",
      T: Ox
    }, {
      no: 4,
      name: "too_big",
      kind: "scalar",
      T: 8
    }], {
      localName: "StoredRequestTrackingMetadata_File"
    }),
    Px = Da.makeMessageType("aiserver.v1.ReportAgentSnapshotResponse", []),
    Ax = Da.makeMessageType("aiserver.v1.OnlineMetricsConfig", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "max_requests_tracked",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "max_requests_tracked_mb",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "max_request_retention_seconds",
      kind: "scalar",
      T: 1
    }, {
      no: 5,
      name: "send_original_file_contents_for_initial_snapshot",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "send_full_added_lines_in_diff_changes",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "num_commits_tracked",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "time_intervals_tracked_minutes",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 9,
      name: "too_big_file_size_bytes",
      kind: "scalar",
      T: 5
    }]),
    wx = {
      typeName: "aiserver.v1.OnlineMetricsService",
      methods: {
        reportAgentSnapshot: {
          name: "ReportAgentSnapshot",
          I: Sx,
          O: Px,
          kind: Aa.Unary
        }
      }
    };
  async function Fx(e, n) {
    const a = Date.now();
    for (; !(e() && n() || Date.now() - a > 2e3);) await new Promise(e => setTimeout(e, 200));
  }