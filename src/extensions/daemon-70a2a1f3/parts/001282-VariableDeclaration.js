var ChatService, ReplayChatService;
var init_chat_connect = __esm({
  "../proto/dist/generated/aiserver/v1/chat_connect.js"() {
    "use strict";

    init_chat_pb();
    init_esm2();
    init_bidi_pb();
    ChatService = {
      typeName: "aiserver.v1.ChatService",
      methods: {
        streamUnifiedChat: {
          name: "StreamUnifiedChat",
          I: StreamUnifiedChatRequest,
          O: StreamUnifiedChatResponse,
          kind: MethodKind.ServerStreaming
        },
        streamUnifiedChatWithTools: {
          name: "StreamUnifiedChatWithTools",
          I: StreamUnifiedChatRequestWithTools,
          O: StreamUnifiedChatResponseWithTools,
          kind: MethodKind.BiDiStreaming
        },
        streamUnifiedChatWithToolsSSE: {
          name: "StreamUnifiedChatWithToolsSSE",
          I: BidiRequestId,
          O: StreamUnifiedChatResponseWithTools,
          kind: MethodKind.ServerStreaming
        },
        streamUnifiedChatWithToolsPoll: {
          name: "StreamUnifiedChatWithToolsPoll",
          I: BidiPollRequest,
          O: BidiPollResponse,
          kind: MethodKind.ServerStreaming
        },
        streamUnifiedChatWithToolsIdempotent: {
          name: "StreamUnifiedChatWithToolsIdempotent",
          I: StreamUnifiedChatRequestWithToolsIdempotent,
          O: StreamUnifiedChatResponseWithToolsIdempotent,
          kind: MethodKind.BiDiStreaming
        },
        streamUnifiedChatWithToolsIdempotentSSE: {
          name: "StreamUnifiedChatWithToolsIdempotentSSE",
          I: BidiRequestId,
          O: StreamUnifiedChatResponseWithToolsIdempotent,
          kind: MethodKind.ServerStreaming
        },
        streamUnifiedChatWithToolsIdempotentPoll: {
          name: "StreamUnifiedChatWithToolsIdempotentPoll",
          I: BidiPollRequest,
          O: BidiPollResponse,
          kind: MethodKind.ServerStreaming
        },
        getConversationSummary: {
          name: "GetConversationSummary",
          I: StreamUnifiedChatRequest,
          O: ConversationSummary2,
          kind: MethodKind.Unary
        },
        streamSpeculativeSummaries: {
          name: "StreamSpeculativeSummaries",
          I: StreamUnifiedChatRequest,
          O: ConversationSummary2,
          kind: MethodKind.ServerStreaming
        },
        warmStreamUnifiedChatWithTools: {
          name: "WarmStreamUnifiedChatWithTools",
          I: StreamUnifiedChatRequest,
          O: WarmStreamUnifiedChatWithToolsResponse,
          kind: MethodKind.Unary
        },
        getPromptDryRun: {
          name: "GetPromptDryRun",
          I: StreamUnifiedChatRequest,
          O: GetPromptDryRunResponse,
          kind: MethodKind.Unary
        },
        streamFullFileCmdK: {
          name: "StreamFullFileCmdK",
          I: StreamUnifiedChatRequest,
          O: StreamUnifiedChatResponseWithTools,
          kind: MethodKind.ServerStreaming
        },
        warmFullFileCmdK: {
          name: "WarmFullFileCmdK",
          I: StreamUnifiedChatRequest,
          O: WarmStreamUnifiedChatWithToolsResponse,
          kind: MethodKind.Unary
        },
        convertOALToNAL: {
          name: "ConvertOALToNAL",
          I: ConvertOALToNALRequest,
          O: ConvertOALToNALResponse,
          kind: MethodKind.Unary
        }
      }
    };
    ReplayChatService = {
      typeName: "aiserver.v1.ReplayChatService",
      methods: {
        streamReplayChat: {
          name: "StreamReplayChat",
          I: StreamReplayChatRequest,
          O: StreamUnifiedChatResponseWithTools,
          kind: MethodKind.ServerStreaming
        }
      }
    };
  }
});
var CmdKService;
var init_cmdk_connect = __esm({
  "../proto/dist/generated/aiserver/v1/cmdk_connect.js"() {
    "use strict";

    init_cmdk_pb();
    init_esm2();
    CmdKService = {
      typeName: "aiserver.v1.CmdKService",
      methods: {
        streamCmdK: {
          name: "StreamCmdK",
          I: StreamCmdKRequest,
          O: StreamCmdKResponseContextWrapped,
          kind: MethodKind.ServerStreaming
        },
        streamHypermode: {
          name: "StreamHypermode",
          I: StreamHypermodeRequest,
          O: StreamCmdKResponseContextWrapped,
          kind: MethodKind.ServerStreaming
        },
        rerankCmdKContext: {
          name: "RerankCmdKContext",
          I: RerankCmdKContextRequest,
          O: RerankCmdKContextResponse,
          kind: MethodKind.Unary
        },
        streamTerminalCmdK: {
          name: "StreamTerminalCmdK",
          I: StreamTerminalCmdKRequest,
          O: StreamTerminalCmdKResponseContextWrapped,
          kind: MethodKind.ServerStreaming
        },
        rerankTerminalCmdKContext: {
          name: "RerankTerminalCmdKContext",
          I: RerankTerminalCmdKContextRequest,
          O: RerankTerminalCmdKContextResponse,
          kind: MethodKind.Unary
        },
        getRelevantChunks: {
          name: "GetRelevantChunks",
          I: GetRelevantChunksRequest,
          O: StreamGetRelevantChunksResponseContextWrapped,
          kind: MethodKind.ServerStreaming
        }
      }
    };
  }
});
var FileSyncService;
var init_filesyncserver_connect = __esm({
  "../proto/dist/generated/aiserver/v1/filesyncserver_connect.js"() {
    "use strict";

    init_filesyncserver_pb();
    init_esm2();
    FileSyncService = {
      typeName: "aiserver.v1.FileSyncService",
      methods: {
        fSUploadFile: {
          name: "FSUploadFile",
          I: FSUploadFileRequest,
          O: FSUploadFileResponse,
          kind: MethodKind.Unary
        },
        fSSyncFile: {
          name: "FSSyncFile",
          I: FSSyncFileRequest,
          O: FSSyncFileResponse,
          kind: MethodKind.Unary
        },
        fSIsEnabledForUser: {
          name: "FSIsEnabledForUser",
          I: FSIsEnabledForUserRequest,
          O: FSIsEnabledForUserResponse,
          kind: MethodKind.Unary
        },
        fSConfig: {
          name: "FSConfig",
          I: FSConfigRequest,
          O: FSConfigResponse,
          kind: MethodKind.Unary
        },
        fSGetFileContents: {
          name: "FSGetFileContents",
          I: FSGetFileContentsRequest,
          O: FSGetFileContentsResponse,
          kind: MethodKind.Unary
        },
        fSGetMultiFileContents: {
          name: "FSGetMultiFileContents",
          I: FSGetMultiFileContentsRequest,
          O: FSGetMultiFileContentsResponse,
          kind: MethodKind.Unary
        },
        fSInternalSyncFile: {
          name: "FSInternalSyncFile",
          I: FSSyncFileRequest,
          O: FSSyncFileResponse,
          kind: MethodKind.Unary
        },
        fSInternalUploadFile: {
          name: "FSInternalUploadFile",
          I: FSUploadFileRequest,
          O: FSUploadFileResponse,
          kind: MethodKind.Unary
        },
        fSInternalHealthCheck: {
          name: "FSInternalHealthCheck",
          I: FSInternalHealthCheckRequest,
          O: FSInternalHealthCheckResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});
var __protoPackage161, __protoMessage3152, HealthEmptyRequest, HealthRequest, HealthResponse;
var init_health_pb = __esm({
  "../proto/dist/generated/aiserver/v1/health_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage161 = "aiserver.v1.";
    __protoMessage3152 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage161;
      }
    };
    HealthEmptyRequest = class _HealthEmptyRequest extends __protoMessage3152 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HealthEmptyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HealthEmptyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HealthEmptyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthEmptyRequest, a, b2);
      }
      static $() {
        return ["HealthEmptyRequest"];
      }
    };
    HealthRequest = class _HealthRequest extends __protoMessage3152 {
      constructor(data) {
        super();
        this.payload = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HealthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HealthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HealthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthRequest, a, b2);
      }
      static $() {
        return ["HealthRequest|1 payload 9|2 simulate_error 8?"];
      }
    };
    HealthResponse = class _HealthResponse extends __protoMessage3152 {
      constructor(data) {
        super();
        this.payload = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HealthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HealthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HealthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthResponse, a, b2);
      }
      static $() {
        return ["HealthResponse|1 payload 9"];
      }
    };
  }
});
var HealthService;
var init_health_connect = __esm({
  "../proto/dist/generated/aiserver/v1/health_connect.js"() {
    "use strict";

    init_health_pb();
    init_esm2();
    init_bidi_pb();
    HealthService = {
      typeName: "aiserver.v1.HealthService",
      methods: {
        ping: {
          name: "Ping",
          I: HealthRequest,
          O: HealthResponse,
          kind: MethodKind.Unary
        },
        unary: {
          name: "Unary",
          I: HealthEmptyRequest,
          O: HealthResponse,
          kind: MethodKind.Unary
        },
        stream: {
          name: "Stream",
          I: HealthRequest,
          O: HealthResponse,
          kind: MethodKind.ServerStreaming
        },
        streamSSE: {
          name: "StreamSSE",
          I: HealthRequest,
          O: HealthResponse,
          kind: MethodKind.ServerStreaming
        },
        streamBidi: {
          name: "StreamBidi",
          I: HealthRequest,
          O: HealthResponse,
          kind: MethodKind.BiDiStreaming
        },
        streamBidiSSE: {
          name: "StreamBidiSSE",
          I: BidiRequestId,
          O: HealthResponse,
          kind: MethodKind.ServerStreaming
        },
        streamBidiPoll: {
          name: "StreamBidiPoll",
          I: BidiPollRequest,
          O: BidiPollResponse,
          kind: MethodKind.ServerStreaming
        }
      }
    };
  }
});
var __protoPackage162, __protoMessage3153, InferenceReason, InferenceAssistantPartKind, InferenceMessageRole, InferenceStreamErrorType, RunInferenceAgentModuleSource, RunInferenceRoutingRole, RunInferenceInvocationPurpose, InferenceStreamRequest, InferenceRequestedModel, InferenceModelParameterValue, InferenceCoreMessage, InferenceReasoningPart, InferenceContentParts, InferenceContentPart, InferenceTextPart, InferenceImagePart, InferenceFilePart, InferenceToolCall, InferenceAgentTool, InferenceCustomToolFormat, InferenceNamedProviderDefinedTool, InferenceModelConfig, InferenceStreamResponse, InferenceLineageTagsInfo, InferenceLineageTag, InferenceImageDescriptionsInfo, InferenceImageDescription, InferenceTextStreamPart, InferenceThinkingStreamPart, InferenceToolCallStreamPart, InferenceUsageInfo, InferenceExtendedUsageInfo, InferenceResponseInfo, InferenceResponseMessage, InferenceToolResultContent, InferenceToolResultPart, InferenceExtraData, InferenceTokenLogprobs, InferenceTokenIds, InferenceRoutingRow, InferenceProviderMetadataInfo, InferenceInvocationIdInfo, InferenceStreamError, InferenceProviderOptions, InferenceCursorOptions, InferenceAnthropicOptions, InferenceCacheControl, AgentFollowupCategorizationRequest, AgentPostTurnLabelingRequest, AgentPostTurnExternalSend, RunInferenceClientMessage, RunInferenceClientHeartbeat, RunInferenceRunRequestLog, RunInferenceResolveSubagentModels, RunInferenceAgentEvent, RunInferenceRunRequest, RunInferenceExecutePlan, RunInferenceAgentModule, RunInferenceSubagentModelOverride, RunInferenceRoutingMessage, RunInferenceInvokeModel, RunInferenceToolCallBatch, RunInferenceToolCallEvent, RunInferenceCancelInvocation, RunInferenceFinishRun, RunInferenceServerMessage, RunInferenceHeartbeat, RunInferenceSubagentModelsResolved, RunInferenceResolvedSubagentModel, RunInferenceRunReady, RunInferenceSummarizationConfig, RunInferenceBackgroundSummarizationConfig, RunInferencePromptModelMetadata, RunInferencePostToolReminder, RunInferenceLongReasoningReminderConfig, RunInferenceSubagentModelConfig, RunInferenceSubagentModelPolicy, RunInferenceResolvedSubagentModelOverride, RunInferenceAskQuestionConfig, RunInferenceAgentModeConfig, RunInferenceSwitchModeToolConfig, RunInferenceFlagValue, RunInferenceLoopNudgeConfig, RunInferenceInvocationResponse, RunInferenceInvocationEnd, RunInferenceInvocationError, RunInferenceErrorDetail;