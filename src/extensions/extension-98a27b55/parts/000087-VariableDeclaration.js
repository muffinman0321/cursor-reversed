const lW = Uu.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: G_
      }, {
        no: 6,
        name: "repositories",
        kind: "message",
        T: Gf,
        repeated: !0
      }, {
        no: 7,
        name: "context_blocks",
        kind: "message",
        T: cW,
        repeated: !0
      }, {
        no: 13,
        name: "explicit_context",
        kind: "message",
        T: X_
      }, {
        no: 14,
        name: "model_details",
        kind: "message",
        T: Y_
      }, {
        no: 15,
        name: "linter_errors",
        kind: "message",
        T: H_
      }]),
      cW = Uu.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock", () => [{
        no: 1,
        name: "context_type",
        kind: "enum",
        T: Uu.getEnumType(dW)
      }, {
        no: 2,
        name: "blocks",
        kind: "message",
        T: O_,
        repeated: !0
      }], {
        localName: "StreamInlineLongCompletionRequest_ContextBlock"
      }),
      dW = Uu.makeEnum("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
        no: 0,
        name: "CONTEXT_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CONTEXT_TYPE_RECENT_LOCATIONS",
        localName: "RECENT_LOCATIONS"
      }]),
      uW = Uu.makeMessageType("aiserver.v1.StreamAiPreviewsIntent", () => [{
        no: 1,
        name: "main_symbols_to_analyze_from_go_to_def",
        kind: "message",
        T: og,
        repeated: !0
      }, {
        no: 4,
        name: "main_symbol_hover_details",
        kind: "message",
        T: tg
      }, {
        no: 3,
        name: "related_symbols",
        kind: "message",
        T: og,
        repeated: !0
      }, {
        no: 6,
        name: "main_symbols_to_analyze_from_implementations",
        kind: "message",
        T: og,
        repeated: !0
      }]),
      pW = Uu.makeMessageType("aiserver.v1.StreamAiPreviewsRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: G_
      }, {
        no: 2,
        name: "intent",
        kind: "message",
        T: uW
      }, {
        no: 14,
        name: "model_details",
        kind: "message",
        T: Y_
      }, {
        no: 15,
        name: "is_detailed",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      TW = Uu.makeMessageType("aiserver.v1.StreamAiPreviewsResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]);
    const _W = Uu.makeMessageType("aiserver.v1.ReportInlineActionRequest", () => [{
        no: 1,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "generation_uuid",
        kind: "scalar",
        T: 9
      }]),
      gW = Uu.makeMessageType("aiserver.v1.ReportInlineActionResponse", []);
    const kW = Uu.makeMessageType("aiserver.v1.BidiRequestId", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }]),
      fW = Uu.makeMessageType("aiserver.v1.BidiPollRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "message",
        T: kW
      }, {
        no: 2,
        name: "start_request",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      hW = Uu.makeMessageType("aiserver.v1.BidiPollResponse", () => [{
        no: 1,
        name: "seqno",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "eof",
        kind: "scalar",
        T: 8,
        opt: !0
      }]);
    const vW = Uu.makeMessageType("agent.v1.NameAgentRequest", () => [{
        no: 1,
        name: "user_message",
        kind: "scalar",
        T: 9
      }]),
      yW = Uu.makeMessageType("agent.v1.NameAgentResponse", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]),
      EW = Uu.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
        no: 1,
        name: "custom_model_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      SW = Uu.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
        no: 1,
        name: "models",
        kind: "message",
        T: aC,
        repeated: !0
      }]),
      NW = Uu.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []),
      IW = Uu.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
        no: 1,
        name: "model",
        kind: "message",
        T: aC
      }]),
      RW = {
        typeName: "aiserver.v1.AiService",
        methods: {
          serverTime: {
            name: "ServerTime",
            I: xj,
            O: Uj,
            kind: Lu.Unary
          },
          healthCheck: {
            name: "HealthCheck",
            I: Fj,
            O: Lj,
            kind: Lu.Unary
          },
          privacyCheck: {
            name: "PrivacyCheck",
            I: Gj,
            O: qj,
            kind: Lu.Unary
          },
          timeLeftHealthCheck: {
            name: "TimeLeftHealthCheck",
            I: Fj,
            O: jj,
            kind: Lu.Unary
          },
          throwErrorCheck: {
            name: "ThrowErrorCheck",
            I: rj,
            O: ij,
            kind: Lu.Unary
          },
          availableModels: {
            name: "AvailableModels",
            I: mj,
            O: lj,
            kind: Lu.Unary
          },
          streamChatTryReallyHard: {
            name: "StreamChatTryReallyHard",
            I: U$,
            O: vY,
            kind: Lu.ServerStreaming
          },
          rerankDocuments: {
            name: "RerankDocuments",
            I: yC,
            O: EC,
            kind: Lu.Unary
          },
          streamComposer: {
            name: "StreamComposer",
            I: $$,
            O: vY,
            kind: Lu.ServerStreaming
          },
          streamComposerContext: {
            name: "StreamComposerContext",
            I: Eq,
            O: Nq,
            kind: Lu.ServerStreaming
          },
          warmComposerCache: {
            name: "WarmComposerCache",
            I: $$,
            O: SY,
            kind: Lu.Unary
          },
          keepComposerCacheWarm: {
            name: "KeepComposerCacheWarm",
            I: yJ,
            O: EJ,
            kind: Lu.Unary
          },
          countTokens: {
            name: "CountTokens",
            I: AJ,
            O: xJ,
            kind: Lu.Unary
          },
          streamPotentialLocs: {
            name: "StreamPotentialLocs",
            I: q$,
            O: j$,
            kind: Lu.ServerStreaming
          },
          streamPotentialLocsUnderneath: {
            name: "StreamPotentialLocsUnderneath",
            I: B$,
            O: G$,
            kind: Lu.ServerStreaming
          },
          streamPotentialLocsInitialQueries: {
            name: "StreamPotentialLocsInitialQueries",
            I: F$,
            O: L$,
            kind: Lu.ServerStreaming
          },
          getChatTitle: {
            name: "GetChatTitle",
            I: kY,
            O: fY,
            kind: Lu.Unary
          },
          getCompletion: {
            name: "GetCompletion",
            I: wY,
            O: bY,
            kind: Lu.Unary
          },
          isolatedTreesitter: {
            name: "IsolatedTreesitter",
            I: eY,
            O: nY,
            kind: Lu.Unary
          },
          getSimplePrompt: {
            name: "GetSimplePrompt",
            I: sY,
            O: oY,
            kind: Lu.Unary
          },
          getPassthroughPrompt: {
            name: "GetPassthroughPrompt",
            I: cY,
            O: dY,
            kind: Lu.Unary
          },
          suggestQuickActions: {
            name: "SuggestQuickActions",
            I: rY,
            O: mY,
            kind: Lu.Unary
          },
          checkLongFilesFit: {
            name: "CheckLongFilesFit",
            I: U$,
            O: uY,
            kind: Lu.Unary
          },
          getEvaluationPrompt: {
            name: "GetEvaluationPrompt",
            I: pY,
            O: gY,
            kind: Lu.Unary
          },
          getUserInfo: {
            name: "GetUserInfo",
            I: OY,
            O: PY,
            kind: Lu.Unary
          },
          streamChat: {
            name: "StreamChat",
            I: U$,
            O: vY,
            kind: Lu.ServerStreaming
          },
          streamChatWeb: {
            name: "StreamChatWeb",
            I: U$,
            O: vY,
            kind: Lu.ServerStreaming
          },
          warmChatCache: {
            name: "WarmChatCache",
            I: NY,
            O: IY,
            kind: Lu.Unary
          },
          streamEdit: {
            name: "StreamEdit",
            I: i$,
            O: vY,
            kind: Lu.ServerStreaming
          },
          preloadEdit: {
            name: "PreloadEdit",
            I: m$,
            O: l$,
            kind: Lu.Unary
          },
          streamFastEdit: {
            name: "StreamFastEdit",
            I: o$,
            O: r$,
            kind: Lu.ServerStreaming
          },
          streamGenerate: {
            name: "StreamGenerate",
            I: $j,
            O: vY,
            kind: Lu.ServerStreaming
          },
          streamInlineLongCompletion: {
            name: "StreamInlineLongCompletion",
            I: lW,
            O: vY,
            kind: Lu.ServerStreaming
          },
          slashEdit: {
            name: "SlashEdit",
            I: Zj,
            O: Qj,
            kind: Lu.ServerStreaming
          },
          slashEditFollowUpWithPreviousEdits: {
            name: "SlashEditFollowUpWithPreviousEdits",
            I: n$,
            O: a$,
            kind: Lu.ServerStreaming
          },
          streamAiPreviews: {
            name: "StreamAiPreviews",
            I: pW,
            O: TW,
            kind: Lu.ServerStreaming
          },
          shouldTurnOnCppOnboarding: {
            name: "ShouldTurnOnCppOnboarding",
            I: uA,
            O: pA,
            kind: Lu.Unary
          },
          getComposerAutocomplete: {
            name: "GetComposerAutocomplete",
            I: qF,
            O: jF,
            kind: Lu.Unary
          },
          streamReview: {
            name: "StreamReview",
            I: Yj,
            O: zj,
            kind: Lu.ServerStreaming
          },
          streamReviewChat: {
            name: "StreamReviewChat",
            I: Kj,
            O: Wj,
            kind: Lu.ServerStreaming
          },
          checkQueuePosition: {
            name: "CheckQueuePosition",
            I: z$,
            O: Z$,
            kind: Lu.Unary
          },
          checkUsageBasedPrice: {
            name: "CheckUsageBasedPrice",
            I: W$,
            O: H$,
            kind: Lu.Unary
          },
          doThisForMeCheck: {
            name: "DoThisForMeCheck",
            I: AY,
            O: DY,
            kind: Lu.Unary
          },
          streamDoThisForMe: {
            name: "StreamDoThisForMe",
            I: BY,
            O: jY,
            kind: Lu.ServerStreaming
          },
          streamChatToolformer: {
            name: "StreamChatToolformer",
            I: U$,
            O: YY,
            kind: Lu.ServerStreaming
          },
          streamChatToolformerContinue: {
            name: "StreamChatToolformerContinue",
            I: $Y,
            O: YY,
            kind: Lu.ServerStreaming
          },
          pushAiThought: {
            name: "PushAiThought",
            I: XY,
            O: nV,
            kind: Lu.Unary
          },
          checkDoableAsTask: {
            name: "CheckDoableAsTask",
            I: aV,
            O: tV,
            kind: Lu.Unary
          },
          reportGroundTruthCandidate: {
            name: "ReportGroundTruthCandidate",
            I: nJ,
            O: aJ,
            kind: Lu.Unary
          },
          reportCmdKFate: {
            name: "ReportCmdKFate",
            I: tJ,
            O: oJ,
            kind: Lu.Unary
          },
          showWelcomeScreen: {
            name: "ShowWelcomeScreen",
            I: fG,
            O: hG,
            kind: Lu.Unary
          },
          interfaceAgentInit: {
            name: "InterfaceAgentInit",
            I: sV,
            O: oV,
            kind: Lu.Unary
          },
          streamInterfaceAgentStatus: {
            name: "StreamInterfaceAgentStatus",
            I: rV,
            O: iV,
            kind: Lu.ServerStreaming
          },
          taskGetInterfaceAgentStatus: {
            name: "TaskGetInterfaceAgentStatus",
            I: mV,
            O: cV,
            kind: Lu.ServerStreaming
          },
          updateVscodeProfile: {
            name: "UpdateVscodeProfile",
            I: GB,
            O: qB,
            kind: Lu.Unary
          },
          taskInit: {
            name: "TaskInit",
            I: dV,
            O: uV,
            kind: Lu.Unary
          },
          taskPause: {
            name: "TaskPause",
            I: vV,
            O: yV,
            kind: Lu.Unary
          },
          taskInfo: {
            name: "TaskInfo",
            I: hV,
            O: EV,
            kind: Lu.Unary
          },
          taskStreamLog: {
            name: "TaskStreamLog",
            I: pV,
            O: SV,
            kind: Lu.ServerStreaming
          },
          taskSendMessage: {
            name: "TaskSendMessage",
            I: wV,
            O: bV,
            kind: Lu.Unary
          },
          taskProvideResult: {
            name: "TaskProvideResult",
            I: IV,
            O: RV,
            kind: Lu.Unary
          },
          createExperimentalIndex: {
            name: "CreateExperimentalIndex",
            I: Yk,
            O: Vk,
            kind: Lu.Unary
          },
          listExperimentalIndexFiles: {
            name: "ListExperimentalIndexFiles",
            I: Jk,
            O: Kk,
            kind: Lu.Unary
          },
          listenExperimentalIndex: {
            name: "ListenExperimentalIndex",
            I: Wk,
            O: Hk,
            kind: Lu.ServerStreaming
          },
          registerFileToIndex: {
            name: "RegisterFileToIndex",
            I: nf,
            O: vf,
            kind: Lu.Unary
          },
          setupIndexDependencies: {
            name: "SetupIndexDependencies",
            I: tf,
            O: sf,
            kind: Lu.Unary
          },
          computeIndexTopoSort: {
            name: "ComputeIndexTopoSort",
            I: of,
            O: rf,
            kind: Lu.Unary
          },
          streamChatDeepContext: {
            name: "StreamChatDeepContext",
            I: bq,
            O: Cq,
            kind: Lu.ServerStreaming
          },
          chooseCodeReferences: {
            name: "ChooseCodeReferences",
            I: mf,
            O: vf,
            kind: Lu.Unary
          },
          registerCodeReferences: {
            name: "RegisterCodeReferences",
            I: Tf,
            O: _f,
            kind: Lu.Unary
          },
          extractPaths: {
            name: "ExtractPaths",
            I: wf,
            O: bf,
            kind: Lu.Unary
          },
          summarizeWithReferences: {
            name: "SummarizeWithReferences",
            I: gf,
            O: vf,
            kind: Lu.Unary
          },
          documentationQuery: {
            name: "DocumentationQuery",
            I: TN,
            O: _N,
            kind: Lu.Unary
          },
          availableDocs: {
            name: "AvailableDocs",
            I: Mq,
            O: Pq,
            kind: Lu.Unary
          },
          runWebSearch: {
            name: "RunWebSearch",
            I: Aq,
            O: xq,
            kind: Lu.Unary
          },
          runWebFetch: {
            name: "RunWebFetch",
            I: Uq,
            O: Bq,
            kind: Lu.Unary
          },
          runGenerateImage: {
            name: "RunGenerateImage",
            I: qq,
            O: Yq,
            kind: Lu.Unary
          },
          runGenerateVideo: {
            name: "RunGenerateVideo",
            I: Vq,
            O: Wq,
            kind: Lu.Unary
          },
          runXSearch: {
            name: "RunXSearch",
            I: Hq,
            O: Qq,
            kind: Lu.Unary
          },
          classifyAgentAutoReview: {
            name: "ClassifyAgentAutoReview",
            I: ej,
            O: nj,
            kind: Lu.Unary
          },
          runDescribeImage: {
            name: "RunDescribeImage",
            I: aj,
            O: tj,
            kind: Lu.Unary
          },
          detectShellHang: {
            name: "DetectShellHang",
            I: sj,
            O: oj,
            kind: Lu.Unary
          },
          reportFeedback: {
            name: "ReportFeedback",
            I: CV,
            O: MV,
            kind: Lu.Unary
          },
          reportBug: {
            name: "ReportBug",
            I: FV,
            O: BV,
            kind: Lu.Unary
          },
          streamChatContext: {
            name: "StreamChatContext",
            I: Eq,
            O: Nq,
            kind: Lu.ServerStreaming
          },
          generateTldr: {
            name: "GenerateTldr",
            I: lq,
            O: cq,
            kind: Lu.Unary
          },
          taskStreamChatContext: {
            name: "TaskStreamChatContext",
            I: dq,
            O: yq,
            kind: Lu.ServerStreaming
          },
          rerankResults: {
            name: "RerankResults",
            I: iq,
            O: mq,
            kind: Lu.Unary
          },
          modelQuery: {
            name: "ModelQuery",
            I: XG,
            O: eq,
            kind: Lu.Unary
          },
          modelQueryV2: {
            name: "ModelQueryV2",
            I: XG,
            O: aq,
            kind: Lu.ServerStreaming
          },
          intentPrediction: {
            name: "IntentPrediction",
            I: LG,
            O: BG,
            kind: Lu.Unary
          },
          getChatSuggestions: {
            name: "GetChatSuggestions",
            I: HF,
            O: zF,
            kind: Lu.Unary
          },
          getUserInstructions: {
            name: "GetUserInstructions",
            I: ZF,
            O: XF,
            kind: Lu.Unary
          },
          streamCursorTutor: {
            name: "StreamCursorTutor",
            I: zG,
            O: ZG,
            kind: Lu.ServerStreaming
          },
          checkFeatureStatus: {
            name: "CheckFeatureStatus",
            I: RG,
            O: PG,
            kind: Lu.Unary
          },
          checkFeaturesStatus: {
            name: "CheckFeaturesStatus",
            I: wG,
            O: bG,
            kind: Lu.Unary
          },
          checkFeatureStatusUnauthenticated: {
            name: "CheckFeatureStatusUnauthenticated",
            I: RG,
            O: PG,
            kind: Lu.Unary
          },
          getEffectiveTokenLimit: {
            name: "GetEffectiveTokenLimit",
            I: OG,
            O: MG,
            kind: Lu.Unary
          },
          getContextScores: {
            name: "GetContextScores",
            I: tG,
            O: sG,
            kind: Lu.Unary
          },
          streamCpp: {
            name: "StreamCpp",
            I: TA,
            O: gA,
            kind: Lu.ServerStreaming
          },
          cppConfig: {
            name: "CppConfig",
            I: hA,
            O: vA,
            kind: Lu.Unary
          },
          cppEditHistoryStatus: {
            name: "CppEditHistoryStatus",
            I: fx,
            O: hx,
            kind: Lu.Unary
          },
          cppAppend: {
            name: "CppAppend",
            I: px,
            O: Tx,
            kind: Lu.Unary
          },
          refreshTabContext: {
            name: "RefreshTabContext",
            I: AA,
            O: DA,
            kind: Lu.Unary
          },
          checkNumberConfig: {
            name: "CheckNumberConfig",
            I: AG,
            O: DG,
            kind: Lu.Unary
          },
          checkNumberConfigUnauthenticated: {
            name: "CheckNumberConfigUnauthenticated",
            I: AG,
            O: DG,
            kind: Lu.Unary
          },
          checkNumberConfigs: {
            name: "CheckNumberConfigs",
            I: xG,
            O: UG,
            kind: Lu.Unary
          },
          streamTerminalAutocomplete: {
            name: "StreamTerminalAutocomplete",
            I: N$,
            O: O$,
            kind: Lu.ServerStreaming
          },
          streamPseudocodeGenerator: {
            name: "StreamPseudocodeGenerator",
            I: R$,
            O: w$,
            kind: Lu.ServerStreaming
          },
          streamPseudocodeMapper: {
            name: "StreamPseudocodeMapper",
            I: b$,
            O: C$,
            kind: Lu.ServerStreaming
          },
          acknowledgeGracePeriodDisclaimer: {
            name: "AcknowledgeGracePeriodDisclaimer",
            I: lL,
            O: cL,
            kind: Lu.Unary
          },
          streamAiLintBug: {
            name: "StreamAiLintBug",
            I: c$,
            O: T$,
            kind: Lu.ServerStreaming
          },
          streamAiCursorHelp: {
            name: "StreamAiCursorHelp",
            I: E$,
            O: S$,
            kind: Lu.ServerStreaming
          },
          logUserLintReply: {
            name: "LogUserLintReply",
            I: _$,
            O: g$,
            kind: Lu.Unary
          },
          logLinterExplicitUserFeedback: {
            name: "LogLinterExplicitUserFeedback",
            I: k$,
            O: h$,
            kind: Lu.Unary
          },
          streamFixMarkers: {
            name: "StreamFixMarkers",
            I: GV,
            O: XV,
            kind: Lu.ServerStreaming
          },
          reportInlineAction: {
            name: "ReportInlineAction",
            I: _W,
            O: gW,
            kind: Lu.Unary
          },
          streamPriomptPrompt: {
            name: "StreamPriomptPrompt",
            I: NG,
            O: IG,
            kind: Lu.ServerStreaming
          },
          streamLint: {
            name: "StreamLint",
            I: eJ,
            O: vY,
            kind: Lu.ServerStreaming
          },
          streamNewLintRule: {
            name: "StreamNewLintRule",
            I: v$,
            O: vY,
            kind: Lu.ServerStreaming
          },
          aiProject: {
            name: "AiProject",
            I: vG,
            O: yG,
            kind: Lu.ServerStreaming
          },
          toCamelCase: {
            name: "ToCamelCase",
            I: EG,
            O: SG,
            kind: Lu.Unary
          },
          reportGenerationFeedback: {
            name: "ReportGenerationFeedback",
            I: oG,
            O: mG,
            kind: Lu.Unary
          },
          reportAgentFeedback: {
            name: "ReportAgentFeedback",
            I: lG,
            O: pG,
            kind: Lu.Unary
          },
          reportAgentMessageFeedback: {
            name: "ReportAgentMessageFeedback",
            I: TG,
            O: _G,
            kind: Lu.Unary
          },
          reportAutoRoutingResultFeedback: {
            name: "ReportAutoRoutingResultFeedback",
            I: gG,
            O: kG,
            kind: Lu.Unary
          },
          getThoughtAnnotation: {
            name: "GetThoughtAnnotation",
            I: BB,
            O: jB,
            kind: Lu.Unary
          },
          streamWebCmdKV1: {
            name: "StreamWebCmdKV1",
            I: nG,
            O: aG,
            kind: Lu.ServerStreaming
          },
          streamNextCursorPrediction: {
            name: "StreamNextCursorPrediction",
            I: ZB,
            O: eG,
            kind: Lu.ServerStreaming
          },
          isCursorPredictionEnabled: {
            name: "IsCursorPredictionEnabled",
            I: HB,
            O: zB,
            kind: Lu.Unary
          },
          getCppEditClassification: {
            name: "GetCppEditClassification",
            I: wA,
            O: bA,
            kind: Lu.Unary
          },
          getTerminalCompletion: {
            name: "GetTerminalCompletion",
            I: pB,
            O: TB,
            kind: Lu.Unary
          },
          takeNotesOnCommitDiff: {
            name: "TakeNotesOnCommitDiff",
            I: KB,
            O: WB,
            kind: Lu.Unary
          },
          bulkEmbed: {
            name: "BulkEmbed",
            I: YB,
            O: VB,
            kind: Lu.Unary
          },
          backgroundCmdKEval: {
            name: "BackgroundCmdKEval",
            I: PB,
            O: LB,
            kind: Lu.ServerStreaming
          },
          backgroundCmdK: {
            name: "BackgroundCmdK",
            I: yB,
            O: MB,
            kind: Lu.ServerStreaming
          },
          calculateAutoSelection: {
            name: "CalculateAutoSelection",
            I: kB,
            O: vB,
            kind: Lu.Unary
          },
          getAtSymbolSuggestions: {
            name: "GetAtSymbolSuggestions",
            I: cB,
            O: dB,
            kind: Lu.Unary
          },
          getCodebaseQuestions: {
            name: "GetCodebaseQuestions",
            I: U$,
            O: iB,
            kind: Lu.Unary
          },
          cppEditHistoryAppend: {
            name: "CppEditHistoryAppend",
            I: _x,
            O: kx,
            kind: Lu.Unary
          },
          devOnlyGetPastRequestIds: {
            name: "DevOnlyGetPastRequestIds",
            I: sB,
            O: rB,
            kind: Lu.Unary
          },
          getFilesForComposer: {
            name: "GetFilesForComposer",
            I: rJ,
            O: iJ,
            kind: Lu.Unary
          },
          tryParseTypeScriptTreeSitter: {
            name: "TryParseTypeScriptTreeSitter",
            I: aB,
            O: tB,
            kind: Lu.Unary
          },
          nameTab: {
            name: "NameTab",
            I: PL,
            O: AL,
            kind: Lu.Unary
          },
          keepTaskList: {
            name: "KeepTaskList",
            I: xL,
            O: FL,
            kind: Lu.Unary
          },
          isTerminalFinishedV2: {
            name: "IsTerminalFinishedV2",
            I: QF,
            O: eL,
            kind: Lu.Unary
          },
          testModelStatus: {
            name: "TestModelStatus",
            I: LL,
            O: BL,
            kind: Lu.Unary
          },
          findBugs: {
            name: "FindBugs",
            I: TJ,
            O: _J,
            kind: Lu.Unary
          },
          contextReranking: {
            name: "ContextReranking",
            I: OL,
            O: ML,
            kind: Lu.Unary
          },
          autoContext: {
            name: "AutoContext",
            I: sL,
            O: rL,
            kind: Lu.Unary
          },
          writeGitCommitMessage: {
            name: "WriteGitCommitMessage",
            I: kJ,
            O: fJ,
            kind: Lu.Unary
          },
          writeGitBranchName: {
            name: "WriteGitBranchName",
            I: hJ,
            O: vJ,
            kind: Lu.Unary
          },
          streamBugBot: {
            name: "StreamBugBot",
            I: $O,
            O: EL,
            kind: Lu.ServerStreaming
          },
          streamBugBotAgentic: {
            name: "StreamBugBotAgentic",
            I: SL,
            O: NL,
            kind: Lu.BiDiStreaming
          },
          streamBugBotAgenticSSE: {
            name: "StreamBugBotAgenticSSE",
            I: kW,
            O: NL,
            kind: Lu.ServerStreaming
          },
          streamBugBotAgenticPoll: {
            name: "StreamBugBotAgenticPoll",
            I: fW,
            O: hW,
            kind: Lu.ServerStreaming
          },
          streamUiBestOfNJudge: {
            name: "StreamUiBestOfNJudge",
            I: bL,
            O: CL,
            kind: Lu.BiDiStreaming
          },
          streamUiBestOfNJudgeSSE: {
            name: "StreamUiBestOfNJudgeSSE",
            I: kW,
            O: CL,
            kind: Lu.ServerStreaming
          },
          streamUiBestOfNJudgePoll: {
            name: "StreamUiBestOfNJudgePoll",
            I: fW,
            O: hW,
            kind: Lu.ServerStreaming
          },
          checkBugBotPrice: {
            name: "CheckBugBotPrice",
            I: iL,
            O: mL,
            kind: Lu.Unary
          },
          checkBugBotTelemetryHealthy: {
            name: "CheckBugBotTelemetryHealthy",
            I: dL,
            O: uL,
            kind: Lu.Unary
          },
          recordIdeBugReaction: {
            name: "RecordIdeBugReaction",
            I: pL,
            O: TL,
            kind: Lu.Unary
          },
          getSuggestedBugBotIterations: {
            name: "GetSuggestedBugBotIterations",
            I: _L,
            O: gL,
            kind: Lu.Unary
          },
          getEditorBugbotAutoRunStatus: {
            name: "GetEditorBugbotAutoRunStatus",
            I: kL,
            O: fL,
            kind: Lu.Unary
          },
          testBidi: {
            name: "TestBidi",
            I: nL,
            O: aL,
            kind: Lu.BiDiStreaming
          },
          streamDiffReview: {
            name: "StreamDiffReview",
            I: SJ,
            O: RJ,
            kind: Lu.ServerStreaming
          },
          streamDiffReviewByFile: {
            name: "StreamDiffReviewByFile",
            I: SJ,
            O: OJ,
            kind: Lu.ServerStreaming
          },
          getModelLabels: {
            name: "GetModelLabels",
            I: UJ,
            O: FJ,
            kind: Lu.Unary
          },
          getLastDefaultModelNudge: {
            name: "GetLastDefaultModelNudge",
            I: BJ,
            O: GJ,
            kind: Lu.Unary
          },
          getDefaultModelNudgeData: {
            name: "GetDefaultModelNudgeData",
            I: qJ,
            O: $J,
            kind: Lu.Unary
          },
          getDefaultModel: {
            name: "GetDefaultModel",
            I: JJ,
            O: KJ,
            kind: Lu.Unary
          },
          reportCommitAiAnalytics: {
            name: "ReportCommitAiAnalytics",
            I: tK,
            O: sK,
            kind: Lu.Unary
          },
          testBedrockCredentials: {
            name: "TestBedrockCredentials",
            I: XJ,
            O: QJ,
            kind: Lu.Unary
          },
          reportAiCodeChangeMetrics: {
            name: "ReportAiCodeChangeMetrics",
            I: oK,
            O: iK,
            kind: Lu.Unary
          },
          reportProcessMetrics: {
            name: "ReportProcessMetrics",
            I: mK,
            O: cK,
            kind: Lu.Unary
          },
          reportProcessMetricsV2: {
            name: "ReportProcessMetricsV2",
            I: dK,
            O: pK,
            kind: Lu.Unary
          },
          reportSandProcessMetrics: {
            name: "ReportSandProcessMetrics",
            I: TK,
            O: gK,
            kind: Lu.Unary
          },
          reportClientNumericMetrics: {
            name: "ReportClientNumericMetrics",
            I: kK,
            O: hK,
            kind: Lu.Unary
          },
          potentiallyGenerateMemory: {
            name: "PotentiallyGenerateMemory",
            I: vK,
            O: yK,
            kind: Lu.Unary
          },
          knowledgeBaseAdd: {
            name: "KnowledgeBaseAdd",
            I: EK,
            O: SK,
            kind: Lu.Unary
          },
          knowledgeBaseList: {
            name: "KnowledgeBaseList",
            I: bK,
            O: CK,
            kind: Lu.Unary
          },
          knowledgeBaseRemove: {
            name: "KnowledgeBaseRemove",
            I: NK,
            O: IK,
            kind: Lu.Unary
          },
          knowledgeBaseUpdate: {
            name: "KnowledgeBaseUpdate",
            I: RK,
            O: wK,
            kind: Lu.Unary
          },
          fetchRelevantKnowledgeForConversation: {
            name: "FetchRelevantKnowledgeForConversation",
            I: MK,
            O: PK,
            kind: Lu.Unary
          },
          inferBackgroundComposerScripts: {
            name: "InferBackgroundComposerScripts",
            I: AK,
            O: xK,
            kind: Lu.Unary
          },
          getBackgroundComposerFeedbackLink: {
            name: "GetBackgroundComposerFeedbackLink",
            I: FK,
            O: LK,
            kind: Lu.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: EW,
            O: SW,
            kind: Lu.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: NW,
            O: IW,
            kind: Lu.Unary
          },
          streamComposerEnhancer: {
            name: "StreamComposerEnhancer",
            I: mJ,
            O: lJ,
            kind: Lu.BiDiStreaming
          },
          streamComposerEnhancerSSE: {
            name: "StreamComposerEnhancerSSE",
            I: kW,
            O: lJ,
            kind: Lu.ServerStreaming
          },
          streamComposerEnhancerPoll: {
            name: "StreamComposerEnhancerPoll",
            I: fW,
            O: hW,
            kind: Lu.ServerStreaming
          },
          streamStt: {
            name: "StreamStt",
            I: YK,
            O: VK,
            kind: Lu.BiDiStreaming
          },
          streamSttSSE: {
            name: "StreamSttSSE",
            I: kW,
            O: VK,
            kind: Lu.ServerStreaming
          },
          streamSttPoll: {
            name: "StreamSttPoll",
            I: fW,
            O: hW,
            kind: Lu.ServerStreaming
          },
          transcribeAudio: {
            name: "TranscribeAudio",
            I: KK,
            O: WK,
            kind: Lu.Unary
          },
          llmGatewayConnectionTester: {
            name: "LlmGatewayConnectionTester",
            I: $L,
            O: YL,
            kind: Lu.Unary
          },
          testTeamInferenceHookConnection: {
            name: "TestTeamInferenceHookConnection",
            I: VL,
            O: KL,
            kind: Lu.Unary
          },
          textToSpeech: {
            name: "TextToSpeech",
            I: HK,
            O: zK,
            kind: Lu.Unary
          },
          mintRealtimeVoiceSecret: {
            name: "MintRealtimeVoiceSecret",
            I: ZK,
            O: XK,
            kind: Lu.Unary
          },
          setRealtimeVoice: {
            name: "SetRealtimeVoice",
            I: QK,
            O: eW,
            kind: Lu.Unary
          },
          getRealtimeVoice: {
            name: "GetRealtimeVoice",
            I: nW,
            O: aW,
            kind: Lu.Unary
          },
          nameAgent: {
            name: "NameAgent",
            I: vW,
            O: yW,
            kind: Lu.Unary
          },
          evaluatePromptHook: {
            name: "EvaluatePromptHook",
            I: WL,
            O: HL,
            kind: Lu.Unary
          },
          computerUseDecideNextAction: {
            name: "ComputerUseDecideNextAction",
            I: QL,
            O: nB,
            kind: Lu.Unary
          },
          getCloudSetupBlockers: {
            name: "GetCloudSetupBlockers",
            I: zJ,
            O: ZJ,
            kind: Lu.Unary
          }
        }
      };
    function wW(e) {
      const n = new URL(e).hostname;
      return "localhost" === n || "127.0.0.1" === n || n.endsWith(".lclhst.build");
    }