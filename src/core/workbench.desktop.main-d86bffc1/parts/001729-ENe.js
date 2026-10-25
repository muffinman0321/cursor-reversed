ENe = W({
    "aiserver_connectweb.js"() {
      "use strict";

      I(), RA(), yi(), Nu(), Hk_(), Wk_(), J$(), APu(), qGi(), rzt(), KGt(), szt(), _7e(), tEe = {
        typeName: "aiserver.v1.AiService",
        methods: {
          serverTime: {
            name: "ServerTime",
            I: Rnd,
            O: Mnd,
            kind: se.Unary
          },
          healthCheck: {
            name: "HealthCheck",
            I: Pro,
            O: Dnd,
            kind: se.Unary
          },
          privacyCheck: {
            name: "PrivacyCheck",
            I: Lnd,
            O: Nnd,
            kind: se.Unary
          },
          timeLeftHealthCheck: {
            name: "TimeLeftHealthCheck",
            I: Pro,
            O: Ond,
            kind: se.Unary
          },
          throwErrorCheck: {
            name: "ThrowErrorCheck",
            I: cnd,
            O: lnd,
            kind: se.Unary
          },
          availableModels: {
            name: "AvailableModels",
            I: Qji,
            O: und,
            kind: se.Unary
          },
          streamChatTryReallyHard: {
            name: "StreamChatTryReallyHard",
            I: Ctt,
            O: xLe,
            kind: se.ServerStreaming
          },
          rerankDocuments: {
            name: "RerankDocuments",
            I: bto,
            O: yto,
            kind: se.Unary
          },
          streamComposer: {
            name: "StreamComposer",
            I: nVi,
            O: xLe,
            kind: se.ServerStreaming
          },
          streamComposerContext: {
            name: "StreamComposerContext",
            I: Rro,
            O: Mro,
            kind: se.ServerStreaming
          },
          warmComposerCache: {
            name: "WarmComposerCache",
            I: nVi,
            O: nrd,
            kind: se.Unary
          },
          keepComposerCacheWarm: {
            name: "KeepComposerCacheWarm",
            I: Hsd,
            O: Wsd,
            kind: se.Unary
          },
          countTokens: {
            name: "CountTokens",
            I: Qsd,
            O: eod,
            kind: se.Unary
          },
          streamPotentialLocs: {
            name: "StreamPotentialLocs",
            I: Iid,
            O: xid,
            kind: se.ServerStreaming
          },
          streamPotentialLocsUnderneath: {
            name: "StreamPotentialLocsUnderneath",
            I: Tid,
            O: Eid,
            kind: se.ServerStreaming
          },
          streamPotentialLocsInitialQueries: {
            name: "StreamPotentialLocsInitialQueries",
            I: wid,
            O: Cid,
            kind: se.ServerStreaming
          },
          getChatTitle: {
            name: "GetChatTitle",
            I: Zid,
            O: Qid,
            kind: se.Unary
          },
          getCompletion: {
            name: "GetCompletion",
            I: ord,
            O: ard,
            kind: se.Unary
          },
          isolatedTreesitter: {
            name: "IsolatedTreesitter",
            I: Bid,
            O: Uid,
            kind: se.Unary
          },
          getSimplePrompt: {
            name: "GetSimplePrompt",
            I: Wro,
            O: Hid,
            kind: se.Unary
          },
          getPassthroughPrompt: {
            name: "GetPassthroughPrompt",
            I: jid,
            O: Vid,
            kind: se.Unary
          },
          suggestQuickActions: {
            name: "SuggestQuickActions",
            I: Gro,
            O: Wid,
            kind: se.Unary
          },
          checkLongFilesFit: {
            name: "CheckLongFilesFit",
            I: Ctt,
            O: qid,
            kind: se.Unary
          },
          getEvaluationPrompt: {
            name: "GetEvaluationPrompt",
            I: zid,
            O: Xid,
            kind: se.Unary
          },
          getUserInfo: {
            name: "GetUserInfo",
            I: lrd,
            O: drd,
            kind: se.Unary
          },
          streamChat: {
            name: "StreamChat",
            I: Ctt,
            O: xLe,
            kind: se.ServerStreaming
          },
          streamChatWeb: {
            name: "StreamChatWeb",
            I: Ctt,
            O: xLe,
            kind: se.ServerStreaming
          },
          warmChatCache: {
            name: "WarmChatCache",
            I: ird,
            O: rrd,
            kind: se.Unary
          },
          streamEdit: {
            name: "StreamEdit",
            I: tVi,
            O: xLe,
            kind: se.ServerStreaming
          },
          preloadEdit: {
            name: "PreloadEdit",
            I: Znd,
            O: Qnd,
            kind: se.Unary
          },
          streamFastEdit: {
            name: "StreamFastEdit",
            I: Ynd,
            O: Xnd,
            kind: se.ServerStreaming
          },
          streamGenerate: {
            name: "StreamGenerate",
            I: Lro,
            O: xLe,
            kind: se.ServerStreaming
          },
          streamInlineLongCompletion: {
            name: "StreamInlineLongCompletion",
            I: nEh,
            O: xLe,
            kind: se.ServerStreaming
          },
          slashEdit: {
            name: "SlashEdit",
            I: Gnd,
            O: jnd,
            kind: se.ServerStreaming
          },
          slashEditFollowUpWithPreviousEdits: {
            name: "SlashEditFollowUpWithPreviousEdits",
            I: Vnd,
            O: qnd,
            kind: se.ServerStreaming
          },
          streamAiPreviews: {
            name: "StreamAiPreviews",
            I: oEh,
            O: aEh,
            kind: se.ServerStreaming
          },
          shouldTurnOnCppOnboarding: {
            name: "ShouldTurnOnCppOnboarding",
            I: vKu,
            O: _Ku,
            kind: se.Unary
          },
          getComposerAutocomplete: {
            name: "GetComposerAutocomplete",
            I: lro,
            O: uro,
            kind: se.Unary
          },
          streamReview: {
            name: "StreamReview",
            I: Fnd,
            O: Wnd,
            kind: se.ServerStreaming
          },
          streamReviewChat: {
            name: "StreamReviewChat",
            I: Und,
            O: $nd,
            kind: se.ServerStreaming
          },
          checkQueuePosition: {
            name: "CheckQueuePosition",
            I: $ro,
            O: Nid,
            kind: se.Unary
          },
          checkUsageBasedPrice: {
            name: "CheckUsageBasedPrice",
            I: Pid,
            O: Lid,
            kind: se.Unary
          },
          doThisForMeCheck: {
            name: "DoThisForMeCheck",
            I: hrd,
            O: Vro,
            kind: se.Unary
          },
          streamDoThisForMe: {
            name: "StreamDoThisForMe",
            I: vrd,
            O: yrd,
            kind: se.ServerStreaming
          },
          streamChatToolformer: {
            name: "StreamChatToolformer",
            I: Ctt,
            O: qro,
            kind: se.ServerStreaming
          },
          streamChatToolformerContinue: {
            name: "StreamChatToolformerContinue",
            I: Srd,
            O: qro,
            kind: se.ServerStreaming
          },
          pushAiThought: {
            name: "PushAiThought",
            I: Ird,
            O: Rrd,
            kind: se.Unary
          },
          checkDoableAsTask: {
            name: "CheckDoableAsTask",
            I: Mrd,
            O: Drd,
            kind: se.Unary
          },
          reportGroundTruthCandidate: {
            name: "ReportGroundTruthCandidate",
            I: Csd,
            O: Tsd,
            kind: se.Unary
          },
          reportCmdKFate: {
            name: "ReportCmdKFate",
            I: Esd,
            O: xsd,
            kind: se.Unary
          },
          showWelcomeScreen: {
            name: "ShowWelcomeScreen",
            I: Med,
            O: Ded,
            kind: se.Unary
          },
          interfaceAgentInit: {
            name: "InterfaceAgentInit",
            I: Prd,
            O: Lrd,
            kind: se.Unary
          },
          streamInterfaceAgentStatus: {
            name: "StreamInterfaceAgentStatus",
            I: Nrd,
            O: Ord,
            kind: se.ServerStreaming
          },
          taskGetInterfaceAgentStatus: {
            name: "TaskGetInterfaceAgentStatus",
            I: Frd,
            O: Urd,
            kind: se.ServerStreaming
          },
          updateVscodeProfile: {
            name: "UpdateVscodeProfile",
            I: yro,
            O: aed,
            kind: se.Unary
          },
          taskInit: {
            name: "TaskInit",
            I: $rd,
            O: Hrd,
            kind: se.Unary
          },
          taskPause: {
            name: "TaskPause",
            I: Yrd,
            O: Xrd,
            kind: se.Unary
          },
          taskInfo: {
            name: "TaskInfo",
            I: Krd,
            O: Yro,
            kind: se.Unary
          },
          taskStreamLog: {
            name: "TaskStreamLog",
            I: Wrd,
            O: Zrd,
            kind: se.ServerStreaming
          },
          taskSendMessage: {
            name: "TaskSendMessage",
            I: tsd,
            O: nsd,
            kind: se.Unary
          },
          taskProvideResult: {
            name: "TaskProvideResult",
            I: Jrd,
            O: esd,
            kind: se.Unary
          },
          createExperimentalIndex: {
            name: "CreateExperimentalIndex",
            I: ZDu,
            O: QDu,
            kind: se.Unary
          },
          listExperimentalIndexFiles: {
            name: "ListExperimentalIndexFiles",
            I: JDu,
            O: ePu,
            kind: se.Unary
          },
          listenExperimentalIndex: {
            name: "ListenExperimentalIndex",
            I: DHs,
            O: tPu,
            kind: se.ServerStreaming
          },
          registerFileToIndex: {
            name: "RegisterFileToIndex",
            I: KUi,
            O: ZUi,
            kind: se.Unary
          },
          setupIndexDependencies: {
            name: "SetupIndexDependencies",
            I: cPu,
            O: lPu,
            kind: se.Unary
          },
          computeIndexTopoSort: {
            name: "ComputeIndexTopoSort",
            I: uPu,
            O: dPu,
            kind: se.Unary
          },
          streamChatDeepContext: {
            name: "StreamChatDeepContext",
            I: Mtd,
            O: Dtd,
            kind: se.ServerStreaming
          },
          chooseCodeReferences: {
            name: "ChooseCodeReferences",
            I: YUi,
            O: ZUi,
            kind: se.Unary
          },
          registerCodeReferences: {
            name: "RegisterCodeReferences",
            I: fPu,
            O: vPu,
            kind: se.Unary
          },
          extractPaths: {
            name: "ExtractPaths",
            I: wPu,
            O: CPu,
            kind: se.Unary
          },
          summarizeWithReferences: {
            name: "SummarizeWithReferences",
            I: XUi,
            O: ZUi,
            kind: se.Unary
          },
          documentationQuery: {
            name: "DocumentationQuery",
            I: eVu,
            O: tVu,
            kind: se.Unary
          },
          availableDocs: {
            name: "AvailableDocs",
            I: Ltd,
            O: Ntd,
            kind: se.Unary
          },
          runWebSearch: {
            name: "RunWebSearch",
            I: Otd,
            O: Btd,
            kind: se.Unary
          },
          runWebFetch: {
            name: "RunWebFetch",
            I: Utd,
            O: Wtd,
            kind: se.Unary
          },
          runGenerateImage: {
            name: "RunGenerateImage",
            I: Gtd,
            O: qtd,
            kind: se.Unary
          },
          runGenerateVideo: {
            name: "RunGenerateVideo",
            I: ztd,
            O: Xtd,
            kind: se.Unary
          },
          runXSearch: {
            name: "RunXSearch",
            I: Ztd,
            O: tnd,
            kind: se.Unary
          },
          classifyAgentAutoReview: {
            name: "ClassifyAgentAutoReview",
            I: nnd,
            O: ind,
            kind: se.Unary
          },
          runDescribeImage: {
            name: "RunDescribeImage",
            I: rnd,
            O: snd,
            kind: se.Unary
          },
          detectShellHang: {
            name: "DetectShellHang",
            I: ond,
            O: and,
            kind: se.Unary
          },
          reportFeedback: {
            name: "ReportFeedback",
            I: isd,
            O: ssd,
            kind: se.Unary
          },
          reportBug: {
            name: "ReportBug",
            I: asd,
            O: csd,
            kind: se.Unary
          },
          streamChatContext: {
            name: "StreamChatContext",
            I: Rro,
            O: Mro,
            kind: se.ServerStreaming
          },
          generateTldr: {
            name: "GenerateTldr",
            I: mtd,
            O: gtd,
            kind: se.Unary
          },
          taskStreamChatContext: {
            name: "TaskStreamChatContext",
            I: ftd,
            O: Etd,
            kind: se.ServerStreaming
          },
          rerankResults: {
            name: "RerankResults",
            I: htd,
            O: ptd,
            kind: se.Unary
          },
          modelQuery: {
            name: "ModelQuery",
            I: Aro,
            O: atd,
            kind: se.Unary
          },
          modelQueryV2: {
            name: "ModelQueryV2",
            I: Aro,
            O: ltd,
            kind: se.ServerStreaming
          },
          intentPrediction: {
            name: "IntentPrediction",
            I: zed,
            O: Ked,
            kind: se.Unary
          },
          getChatSuggestions: {
            name: "GetChatSuggestions",
            I: IQu,
            O: xQu,
            kind: se.Unary
          },
          getUserInstructions: {
            name: "GetUserInstructions",
            I: AQu,
            O: RQu,
            kind: se.Unary
          },
          streamCursorTutor: {
            name: "StreamCursorTutor",
            I: rtd,
            O: std,
            kind: se.ServerStreaming
          },
          checkFeatureStatus: {
            name: "CheckFeatureStatus",
            I: Cro,
            O: Tro,
            kind: se.Unary
          },
          checkFeaturesStatus: {
            name: "CheckFeaturesStatus",
            I: Ued,
            O: $ed,
            kind: se.Unary
          },
          checkFeatureStatusUnauthenticated: {
            name: "CheckFeatureStatusUnauthenticated",
            I: Cro,
            O: Tro,
            kind: se.Unary
          },
          getEffectiveTokenLimit: {
            name: "GetEffectiveTokenLimit",
            I: Wed,
            O: Ged,
            kind: se.Unary
          },
          getContextScores: {
            name: "GetContextScores",
            I: Sed,
            O: ked,
            kind: se.Unary
          },
          streamCpp: {
            name: "StreamCpp",
            I: xji,
            O: bKu,
            kind: se.ServerStreaming
          },
          cppConfig: {
            name: "CppConfig",
            I: Aji,
            O: kKu,
            kind: se.Unary
          },
          cppEditHistoryStatus: {
            name: "CppEditHistoryStatus",
            I: Aio,
            O: Rio,
            kind: se.Unary
          },
          cppAppend: {
            name: "CppAppend",
            I: iXu,
            O: rXu,
            kind: se.Unary
          },
          refreshTabContext: {
            name: "RefreshTabContext",
            I: LKu,
            O: NKu,
            kind: se.Unary
          },
          checkNumberConfig: {
            name: "CheckNumberConfig",
            I: Ero,
            O: Iro,
            kind: se.Unary
          },
          checkNumberConfigUnauthenticated: {
            name: "CheckNumberConfigUnauthenticated",
            I: Ero,
            O: Iro,
            kind: se.Unary
          },
          checkNumberConfigs: {
            name: "CheckNumberConfigs",
            I: jed,
            O: Ved,
            kind: se.Unary
          },
          streamTerminalAutocomplete: {
            name: "StreamTerminalAutocomplete",
            I: hid,
            O: vid,
            kind: se.ServerStreaming
          },
          streamPseudocodeGenerator: {
            name: "StreamPseudocodeGenerator",
            I: pid,
            O: mid,
            kind: se.ServerStreaming
          },
          streamPseudocodeMapper: {
            name: "StreamPseudocodeMapper",
            I: gid,
            O: fid,
            kind: se.ServerStreaming
          },
          acknowledgeGracePeriodDisclaimer: {
            name: "AcknowledgeGracePeriodDisclaimer",
            I: HQu,
            O: WQu,
            kind: se.Unary
          },
          streamAiLintBug: {
            name: "StreamAiLintBug",
            I: Jnd,
            O: nid,
            kind: se.ServerStreaming
          },
          streamAiCursorHelp: {
            name: "StreamAiCursorHelp",
            I: uid,
            O: did,
            kind: se.ServerStreaming
          },
          logUserLintReply: {
            name: "LogUserLintReply",
            I: iid,
            O: rid,
            kind: se.Unary
          },
          logLinterExplicitUserFeedback: {
            name: "LogLinterExplicitUserFeedback",
            I: sid,
            O: aid,
            kind: se.Unary
          },
          streamFixMarkers: {
            name: "StreamFixMarkers",
            I: lsd,
            O: Ssd,
            kind: se.ServerStreaming
          },
          reportInlineAction: {
            name: "ReportInlineAction",
            I: uEh,
            O: dEh,
            kind: se.Unary
          },
          streamPriomptPrompt: {
            name: "StreamPriomptPrompt",
            I: Fed,
            O: Bed,
            kind: se.ServerStreaming
          },
          streamLint: {
            name: "StreamLint",
            I: wsd,
            O: xLe,
            kind: se.ServerStreaming
          },
          streamNewLintRule: {
            name: "StreamNewLintRule",
            I: cid,
            O: xLe,
            kind: se.ServerStreaming
          },
          aiProject: {
            name: "AiProject",
            I: Ped,
            O: Led,
            kind: se.ServerStreaming
          },
          toCamelCase: {
            name: "ToCamelCase",
            I: Ned,
            O: Oed,
            kind: se.Unary
          },
          reportGenerationFeedback: {
            name: "ReportGenerationFeedback",
            I: wed,
            O: Ced,
            kind: se.Unary
          },
          reportAgentFeedback: {
            name: "ReportAgentFeedback",
            I: Ted,
            O: Eed,
            kind: se.Unary
          },
          reportAgentMessageFeedback: {
            name: "ReportAgentMessageFeedback",
            I: Ied,
            O: xed,
            kind: se.Unary
          },
          reportAutoRoutingResultFeedback: {
            name: "ReportAutoRoutingResultFeedback",
            I: Aed,
            O: Red,
            kind: se.Unary
          },
          getThoughtAnnotation: {
            name: "GetThoughtAnnotation",
            I: oed,
            O: ced,
            kind: se.Unary
          },
          streamWebCmdKV1: {
            name: "StreamWebCmdKV1",
            I: bed,
            O: yed,
            kind: se.ServerStreaming
          },
          streamNextCursorPrediction: {
            name: "StreamNextCursorPrediction",
            I: ved,
            O: _ed,
            kind: se.ServerStreaming
          },
          isCursorPredictionEnabled: {
            name: "IsCursorPredictionEnabled",
            I: ged,
            O: fed,
            kind: se.Unary
          },
          getCppEditClassification: {
            name: "GetCppEditClassification",
            I: kio,
            O: IKu,
            kind: se.Unary
          },
          getTerminalCompletion: {
            name: "GetTerminalCompletion",
            I: NJu,
            O: OJu,
            kind: se.Unary
          },
          takeNotesOnCommitDiff: {
            name: "TakeNotesOnCommitDiff",
            I: ped,
            O: med,
            kind: se.Unary
          },
          bulkEmbed: {
            name: "BulkEmbed",
            I: ued,
            O: ded,
            kind: se.Unary
          },
          backgroundCmdKEval: {
            name: "BackgroundCmdKEval",
            I: JJu,
            O: sed,
            kind: se.ServerStreaming
          },
          backgroundCmdK: {
            name: "BackgroundCmdK",
            I: GJu,
            O: QJu,
            kind: se.ServerStreaming
          },
          calculateAutoSelection: {
            name: "CalculateAutoSelection",
            I: UJu,
            O: WJu,
            kind: se.Unary
          },
          getAtSymbolSuggestions: {
            name: "GetAtSymbolSuggestions",
            I: DJu,
            O: PJu,
            kind: se.Unary
          },
          getCodebaseQuestions: {
            name: "GetCodebaseQuestions",
            I: Ctt,
            O: AJu,
            kind: se.Unary
          },
          cppEditHistoryAppend: {
            name: "CppEditHistoryAppend",
            I: I2n,
            O: sXu,
            kind: se.Unary
          },
          devOnlyGetPastRequestIds: {
            name: "DevOnlyGetPastRequestIds",
            I: EJu,
            O: xJu,
            kind: se.Unary
          },
          getFilesForComposer: {
            name: "GetFilesForComposer",
            I: Asd,
            O: Rsd,
            kind: se.Unary
          },
          tryParseTypeScriptTreeSitter: {
            name: "TryParseTypeScriptTreeSitter",
            I: CJu,
            O: TJu,
            kind: se.Unary
          },
          nameTab: {
            name: "NameTab",
            I: gro,
            O: fro,
            kind: se.Unary
          },
          keepTaskList: {
            name: "KeepTaskList",
            I: oJu,
            O: cJu,
            kind: se.Unary
          },
          isTerminalFinishedV2: {
            name: "IsTerminalFinishedV2",
            I: MQu,
            O: DQu,
            kind: se.Unary
          },
          testModelStatus: {
            name: "TestModelStatus",
            I: lJu,
            O: uJu,
            kind: se.Unary
          },
          findBugs: {
            name: "FindBugs",
            I: Osd,
            O: Fsd,
            kind: se.Unary
          },
          contextReranking: {
            name: "ContextReranking",
            I: iJu,
            O: rJu,
            kind: se.Unary
          },
          autoContext: {
            name: "AutoContext",
            I: OQu,
            O: BQu,
            kind: se.Unary
          },
          writeGitCommitMessage: {
            name: "WriteGitCommitMessage",
            I: eso,
            O: Usd,
            kind: se.Unary
          },
          writeGitBranchName: {
            name: "WriteGitBranchName",
            I: tso,
            O: $sd,
            kind: se.Unary
          },
          streamBugBot: {
            name: "StreamBugBot",
            I: _ji,
            O: hro,
            kind: se.ServerStreaming
          },
          streamBugBotAgentic: {
            name: "StreamBugBotAgentic",
            I: F2n,
            O: pro,
            kind: se.BiDiStreaming
          },
          streamBugBotAgenticSSE: {
            name: "StreamBugBotAgenticSSE",
            I: Qbe,
            O: pro,
            kind: se.ServerStreaming
          },
          streamBugBotAgenticPoll: {
            name: "StreamBugBotAgenticPoll",
            I: CNe,
            O: TNe,
            kind: se.ServerStreaming
          },
          streamUiBestOfNJudge: {
            name: "StreamUiBestOfNJudge",
            I: nJu,
            O: mro,
            kind: se.BiDiStreaming
          },
          streamUiBestOfNJudgeSSE: {
            name: "StreamUiBestOfNJudgeSSE",
            I: Qbe,
            O: mro,
            kind: se.ServerStreaming
          },
          streamUiBestOfNJudgePoll: {
            name: "StreamUiBestOfNJudgePoll",
            I: CNe,
            O: TNe,
            kind: se.ServerStreaming
          },
          checkBugBotPrice: {
            name: "CheckBugBotPrice",
            I: UQu,
            O: $Qu,
            kind: se.Unary
          },
          checkBugBotTelemetryHealthy: {
            name: "CheckBugBotTelemetryHealthy",
            I: GQu,
            O: jQu,
            kind: se.Unary
          },
          recordIdeBugReaction: {
            name: "RecordIdeBugReaction",
            I: VQu,
            O: qQu,
            kind: se.Unary
          },
          getSuggestedBugBotIterations: {
            name: "GetSuggestedBugBotIterations",
            I: zQu,
            O: KQu,
            kind: se.Unary
          },
          getEditorBugbotAutoRunStatus: {
            name: "GetEditorBugbotAutoRunStatus",
            I: YQu,
            O: XQu,
            kind: se.Unary
          },
          testBidi: {
            name: "TestBidi",
            I: PQu,
            O: LQu,
            kind: se.BiDiStreaming
          },
          streamDiffReview: {
            name: "StreamDiffReview",
            I: nso,
            O: Vsd,
            kind: se.ServerStreaming
          },
          streamDiffReviewByFile: {
            name: "StreamDiffReviewByFile",
            I: nso,
            O: Ysd,
            kind: se.ServerStreaming
          },
          getModelLabels: {
            name: "GetModelLabels",
            I: tod,
            O: nod,
            kind: se.Unary
          },
          getLastDefaultModelNudge: {
            name: "GetLastDefaultModelNudge",
            I: rod,
            O: sod,
            kind: se.Unary
          },
          getDefaultModelNudgeData: {
            name: "GetDefaultModelNudgeData",
            I: iso,
            O: ood,
            kind: se.Unary
          },
          getDefaultModel: {
            name: "GetDefaultModel",
            I: sso,
            O: cod,
            kind: se.Unary
          },
          reportCommitAiAnalytics: {
            name: "ReportCommitAiAnalytics",
            I: mod,
            O: god,
            kind: se.Unary
          },
          testBedrockCredentials: {
            name: "TestBedrockCredentials",
            I: hod,
            O: pod,
            kind: se.Unary
          },
          reportAiCodeChangeMetrics: {
            name: "ReportAiCodeChangeMetrics",
            I: fod,
            O: vod,
            kind: se.Unary
          },
          reportProcessMetrics: {
            name: "ReportProcessMetrics",
            I: _od,
            O: yod,
            kind: se.Unary
          },
          reportProcessMetricsV2: {
            name: "ReportProcessMetricsV2",
            I: uso,
            O: Sod,
            kind: se.Unary
          },
          reportSandProcessMetrics: {
            name: "ReportSandProcessMetrics",
            I: kod,
            O: Cod,
            kind: se.Unary
          },
          reportClientNumericMetrics: {
            name: "ReportClientNumericMetrics",
            I: Tod,
            O: Eod,
            kind: se.Unary
          },
          potentiallyGenerateMemory: {
            name: "PotentiallyGenerateMemory",
            I: Iod,
            O: xod,
            kind: se.Unary
          },
          knowledgeBaseAdd: {
            name: "KnowledgeBaseAdd",
            I: Aod,
            O: Rod,
            kind: se.Unary
          },
          knowledgeBaseList: {
            name: "KnowledgeBaseList",
            I: Nod,
            O: Ood,
            kind: se.Unary
          },
          knowledgeBaseRemove: {
            name: "KnowledgeBaseRemove",
            I: Mod,
            O: Dod,
            kind: se.Unary
          },
          knowledgeBaseUpdate: {
            name: "KnowledgeBaseUpdate",
            I: Pod,
            O: Lod,
            kind: se.Unary
          },
          fetchRelevantKnowledgeForConversation: {
            name: "FetchRelevantKnowledgeForConversation",
            I: Bod,
            O: Uod,
            kind: se.Unary
          },
          inferBackgroundComposerScripts: {
            name: "InferBackgroundComposerScripts",
            I: $od,
            O: Wod,
            kind: se.Unary
          },
          getBackgroundComposerFeedbackLink: {
            name: "GetBackgroundComposerFeedbackLink",
            I: jod,
            O: Vod,
            kind: se.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: vbo,
            O: _bo,
            kind: se.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: bbo,
            O: ybo,
            kind: se.Unary
          },
          streamComposerEnhancer: {
            name: "StreamComposerEnhancer",
            I: Msd,
            O: Jro,
            kind: se.BiDiStreaming
          },
          streamComposerEnhancerSSE: {
            name: "StreamComposerEnhancerSSE",
            I: Qbe,
            O: Jro,
            kind: se.ServerStreaming
          },
          streamComposerEnhancerPoll: {
            name: "StreamComposerEnhancerPoll",
            I: CNe,
            O: TNe,
            kind: se.ServerStreaming
          },
          streamStt: {
            name: "StreamStt",
            I: H2n,
            O: gso,
            kind: se.BiDiStreaming
          },
          streamSttSSE: {
            name: "StreamSttSSE",
            I: Qbe,
            O: gso,
            kind: se.ServerStreaming
          },
          streamSttPoll: {
            name: "StreamSttPoll",
            I: CNe,
            O: TNe,
            kind: se.ServerStreaming
          },
          transcribeAudio: {
            name: "TranscribeAudio",
            I: Yod,
            O: Xod,
            kind: se.Unary
          },
          llmGatewayConnectionTester: {
            name: "LlmGatewayConnectionTester",
            I: mJu,
            O: gJu,
            kind: se.Unary
          },
          testTeamInferenceHookConnection: {
            name: "TestTeamInferenceHookConnection",
            I: fJu,
            O: _Ju,
            kind: se.Unary
          },
          textToSpeech: {
            name: "TextToSpeech",
            I: fso,
            O: Zod,
            kind: se.Unary
          },
          mintRealtimeVoiceSecret: {
            name: "MintRealtimeVoiceSecret",
            I: Qod,
            O: Jod,
            kind: se.Unary
          },
          setRealtimeVoice: {
            name: "SetRealtimeVoice",
            I: ead,
            O: tad,
            kind: se.Unary
          },
          getRealtimeVoice: {
            name: "GetRealtimeVoice",
            I: nad,
            O: iad,
            kind: se.Unary
          },
          nameAgent: {
            name: "NameAgent",
            I: hbo,
            O: pbo,
            kind: se.Unary
          },
          evaluatePromptHook: {
            name: "EvaluatePromptHook",
            I: vro,
            O: bJu,
            kind: se.Unary
          },
          computerUseDecideNextAction: {
            name: "ComputerUseDecideNextAction",
            I: kJu,
            O: wJu,
            kind: se.Unary
          },
          getCloudSetupBlockers: {
            name: "GetCloudSetupBlockers",
            I: uod,
            O: dod,
            kind: se.Unary
          }
        }
      };
    }
  })