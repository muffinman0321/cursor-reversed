TaskInstruction_CodeChunk = class _TaskInstruction_CodeChunk extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskInstruction_CodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskInstruction_CodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskInstruction_CodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInstruction_CodeChunk, a, b2);
      }
      static $() {
        return ["TaskInstruction.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*"];
      }
    };
    TaskUserMessage = class _TaskUserMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.attachedCodeChunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskUserMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskUserMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskUserMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskUserMessage, a, b2);
      }
      static $() {
        return ["TaskUserMessage|1 text 9|2 attached_code_chunks #0*", TaskUserMessage_CodeChunk];
      }
    };
    TaskUserMessage_CodeChunk = class _TaskUserMessage_CodeChunk extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskUserMessage_CodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskUserMessage_CodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskUserMessage_CodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskUserMessage_CodeChunk, a, b2);
      }
      static $() {
        return ["TaskUserMessage.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*"];
      }
    };
    PushAiThoughtRequest = class _PushAiThoughtRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.thought = "";
        this.automated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PushAiThoughtRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PushAiThoughtRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PushAiThoughtRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtRequest, a, b2);
      }
      static $() {
        return ["PushAiThoughtRequest|1 thought 9|2 cmd_k_debug_info #0|3 automated 8|4 metadata #1?", CmdKDebugInfo, PushAiThoughtRequest_Metadata];
      }
    };
    PushAiThoughtRequest_Metadata = class _PushAiThoughtRequest_Metadata extends __protoMessage3140 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PushAiThoughtRequest_Metadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PushAiThoughtRequest_Metadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PushAiThoughtRequest_Metadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtRequest_Metadata, a, b2);
      }
      static $() {
        return ["PushAiThoughtRequest.Metadata|1 accepted_hallucinated_function_event #0 event", PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent];
      }
    };
    PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent = class _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent extends __protoMessage3140 {
      constructor(data) {
        super();
        this.implementationUuid = "";
        this.hallucinatedFunctionUuid = "";
        this.implementation = "";
        this.source = "";
        this.implementationReqid = "";
        this.planReqid = "";
        this.reflectionReqid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent, a, b2);
      }
      static $() {
        return ["PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent|1 implementation_uuid 9|2 hallucinated_function_uuid 9|3 implementation 9|4 source 9|5 implementation_reqid 9|6 plan_reqid 9|7 reflection_reqid 9"];
      }
    };
    PushAiThoughtResponse = class _PushAiThoughtResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PushAiThoughtResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PushAiThoughtResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PushAiThoughtResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtResponse, a, b2);
      }
      static $() {
        return ["PushAiThoughtResponse"];
      }
    };
    CheckDoableAsTaskRequest = class _CheckDoableAsTaskRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.modelOutput = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckDoableAsTaskRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckDoableAsTaskRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckDoableAsTaskRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckDoableAsTaskRequest, a, b2);
      }
      static $() {
        return ["CheckDoableAsTaskRequest|1 model_output 9|2 model_details #0", ModelDetails];
      }
    };
    CheckDoableAsTaskResponse = class _CheckDoableAsTaskResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.doableAsTask = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckDoableAsTaskResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckDoableAsTaskResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckDoableAsTaskResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckDoableAsTaskResponse, a, b2);
      }
      static $() {
        return ["CheckDoableAsTaskResponse|1 doable_as_task 8"];
      }
    };
    InterfaceAgentInitRequest = class _InterfaceAgentInitRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.debuggingOnlyLiveMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterfaceAgentInitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterfaceAgentInitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterfaceAgentInitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentInitRequest, a, b2);
      }
      static $() {
        return ["InterfaceAgentInitRequest|1 model_details #0|2 debugging_only_live_mode 8|3 interface_agent_client_state #1", ModelDetails, InterfaceAgentClientState];
      }
    };
    InterfaceAgentInitResponse = class _InterfaceAgentInitResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.humanReadableTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterfaceAgentInitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterfaceAgentInitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterfaceAgentInitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentInitResponse, a, b2);
      }
      static $() {
        return ["InterfaceAgentInitResponse|1 task_uuid 9|2 human_readable_title 9"];
      }
    };
    StreamInterfaceAgentStatusRequest = class _StreamInterfaceAgentStatusRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamInterfaceAgentStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamInterfaceAgentStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamInterfaceAgentStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInterfaceAgentStatusRequest, a, b2);
      }
      static $() {
        return ["StreamInterfaceAgentStatusRequest|1 task_uuid 9"];
      }
    };
    StreamInterfaceAgentStatusResponse = class _StreamInterfaceAgentStatusResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamInterfaceAgentStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamInterfaceAgentStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamInterfaceAgentStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInterfaceAgentStatusResponse, a, b2);
      }
      static $() {
        return ["StreamInterfaceAgentStatusResponse|1 status #0", InterfaceAgentStatus];
      }
    };
    TaskGetInterfaceAgentStatusRequest = class _TaskGetInterfaceAgentStatusRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskGetInterfaceAgentStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskGetInterfaceAgentStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskGetInterfaceAgentStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskGetInterfaceAgentStatusRequest, a, b2);
      }
      static $() {
        return ["TaskGetInterfaceAgentStatusRequest|1 interface_agent_client_state #0", InterfaceAgentClientState];
      }
    };
    TaskGetInterfaceAgentStatusResponse = class _TaskGetInterfaceAgentStatusResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskGetInterfaceAgentStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskGetInterfaceAgentStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskGetInterfaceAgentStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskGetInterfaceAgentStatusResponse, a, b2);
      }
      static $() {
        return ["TaskGetInterfaceAgentStatusResponse|1 status #0", InterfaceAgentStatus];
      }
    };
    TaskGetInterfaceAgentStatusResponseWrapped = class _TaskGetInterfaceAgentStatusResponseWrapped extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskGetInterfaceAgentStatusResponseWrapped().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskGetInterfaceAgentStatusResponseWrapped().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskGetInterfaceAgentStatusResponseWrapped().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskGetInterfaceAgentStatusResponseWrapped, a, b2);
      }
      static $() {
        return ["TaskGetInterfaceAgentStatusResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", TaskGetInterfaceAgentStatusResponse];
      }
    };
    TaskInitRequest = class _TaskInitRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.debuggingOnlyLiveMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskInitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskInitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskInitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInitRequest, a, b2);
      }
      static $() {
        return ["TaskInitRequest|1 instruction #0|2 model_details #1|3 debugging_only_live_mode 8|4 engine_id 9?", TaskInstruction, ModelDetails];
      }
    };
    TaskInitResponse = class _TaskInitResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.humanReadableTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskInitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskInitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskInitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInitResponse, a, b2);
      }
      static $() {
        return ["TaskInitResponse|1 task_uuid 9|2 human_readable_title 9"];
      }
    };
    TaskStreamLogRequest = class _TaskStreamLogRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.startSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamLogRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamLogRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamLogRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamLogRequest, a, b2);
      }
      static $() {
        return ["TaskStreamLogRequest|1 task_uuid 9|2 start_sequence_number 5"];
      }
    };
    TaskLogOutput = class _TaskLogOutput extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskLogOutput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskLogOutput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskLogOutput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogOutput, a, b2);
      }
      static $() {
        return ["TaskLogOutput|1 text 9"];
      }
    };
    TaskLogToolAction = class _TaskLogToolAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.userFacingText = "";
        this.rawModelOutput = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskLogToolAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskLogToolAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskLogToolAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogToolAction, a, b2);
      }
      static $() {
        return ["TaskLogToolAction|1 user_facing_text 9|3 raw_model_output 9|2 tool_call #0", ToolCall2];
      }
    };
    TaskLogThought = class _TaskLogThought extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskLogThought().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskLogThought().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskLogThought().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogThought, a, b2);
      }
      static $() {
        return ["TaskLogThought|1 text 9"];
      }
    };
    TaskLogToolResult = class _TaskLogToolResult extends __protoMessage3140 {
      constructor(data) {
        super();
        this.actionSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskLogToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskLogToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskLogToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogToolResult, a, b2);
      }
      static $() {
        return ["TaskLogToolResult|1 tool_result #0|2 action_sequence_number 5", ToolResult];
      }
    };
    TaskLogItem = class _TaskLogItem extends __protoMessage3140 {
      constructor(data) {
        super();
        this.sequenceNumber = 0;
        this.isNotDone = false;
        this.logItem = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskLogItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskLogItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskLogItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogItem, a, b2);
      }
      static $() {
        return ["TaskLogItem|1 sequence_number 5|2 is_not_done 8|3 output #0 log_item|4 tool_action #1 log_item|5 thought #2 log_item|6 user_message #3 log_item|7 instruction #4 log_item|8 tool_result #5 log_item", TaskLogOutput, TaskLogToolAction, TaskLogThought, TaskUserMessage, TaskInstruction, TaskLogToolResult];
      }
    };
    TaskInfoRequest = class _TaskInfoRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInfoRequest, a, b2);
      }
      static $() {
        return ["TaskInfoRequest|1 task_uuid 9"];
      }
    };
    TaskPauseRequest = class _TaskPauseRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskPauseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskPauseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskPauseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskPauseRequest, a, b2);
      }
      static $() {
        return ["TaskPauseRequest|1 task_uuid 9"];
      }
    };
    TaskPauseResponse = class _TaskPauseResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskPauseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskPauseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskPauseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskPauseResponse, a, b2);
      }
      static $() {
        return ["TaskPauseResponse"];
      }
    };
    TaskInfoResponse = class _TaskInfoResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.humanReadableTitle = "";
        this.taskStatus = TaskStatus.UNSPECIFIED;
        this.lastLogSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInfoResponse, a, b2);
      }
      static $() {
        return ["TaskInfoResponse|1 human_readable_title 9|2 task_status #0|3 last_log_sequence_number 5", TaskStatus];
      }
    };
    TaskStreamLogResponse = class _TaskStreamLogResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamLogResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamLogResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamLogResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamLogResponse, a, b2);
      }
      static $() {
        return ["TaskStreamLogResponse|1 streamed_log_item #0 response|2 info_update #1 response|3 initial_task_info #2 response", TaskLogItem, TaskStreamLogResponse_InfoUpdate, TaskInfoResponse];
      }
    };
    TaskStreamLogResponse_InfoUpdate = class _TaskStreamLogResponse_InfoUpdate extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamLogResponse_InfoUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamLogResponse_InfoUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamLogResponse_InfoUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamLogResponse_InfoUpdate, a, b2);
      }
      static $() {
        return ["TaskStreamLogResponse.InfoUpdate|1 human_readable_title 9?|2 task_status #0?", TaskStatus];
      }
    };
    TaskProvideResultRequest = class _TaskProvideResultRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.actionSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskProvideResultRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskProvideResultRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskProvideResultRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskProvideResultRequest, a, b2);
      }
      static $() {
        return ["TaskProvideResultRequest|1 task_uuid 9|2 action_sequence_number 5|3 tool_result #0", ToolResult];
      }
    };
    TaskProvideResultResponse = class _TaskProvideResultResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskProvideResultResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskProvideResultResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskProvideResultResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskProvideResultResponse, a, b2);
      }
      static $() {
        return ["TaskProvideResultResponse"];
      }
    };
    TaskSendMessageRequest = class _TaskSendMessageRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.wantsAttentionRightNow = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSendMessageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSendMessageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSendMessageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSendMessageRequest, a, b2);
      }
      static $() {
        return ["TaskSendMessageRequest|1 task_uuid 9|2 user_message #0|3 wants_attention_right_now 8", TaskUserMessage];
      }
    };
    TaskSendMessageResponse = class _TaskSendMessageResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSendMessageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSendMessageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSendMessageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSendMessageResponse, a, b2);
      }
      static $() {
        return ["TaskSendMessageResponse"];
      }
    };
    ReportFeedbackRequest = class _ReportFeedbackRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.feedback = "";
        this.feedbackType = ReportFeedbackRequest_FeedbackType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportFeedbackRequest, a, b2);
      }
      static $() {
        return ["ReportFeedbackRequest|1 feedback 9|2 feedback_type #0", ReportFeedbackRequest_FeedbackType];
      }
    };
    ReportFeedbackRequest_FeedbackType = enumType2(proto3, __protoPackage149, "ReportFeedbackRequest.FeedbackType", [[0, "UNSPECIFIED"], [1, "LOW_PRIORITY"], [2, "HIGH_PRIORITY"]], 1);
    ReportFeedbackResponse = class _ReportFeedbackResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportFeedbackResponse, a, b2);
      }
      static $() {
        return ["ReportFeedbackResponse"];
      }
    };
    LogFile = class _LogFile extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativePathToCursorFolder = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogFile, a, b2);
      }
      static $() {
        return ["LogFile|1 relative_path_to_cursor_folder 9|2 contents 9"];
      }
    };
    BugReportScreenshot = class _BugReportScreenshot extends __protoMessage3140 {
      constructor(data) {
        super();
        this.data = new Uint8Array(0);
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugReportScreenshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugReportScreenshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugReportScreenshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReportScreenshot, a, b2);
      }
      static $() {
        return ["BugReportScreenshot|1 data 12|2 mime_type 9"];
      }
    };
    BugContext = class _BugContext extends __protoMessage3140 {
      constructor(data) {
        super();
        this.screenshots = [];
        this.conversation = [];
        this.logs = [];
        this.consoleLogs = "";
        this.cursorVersion = "";
        this.os = "";
        this.protoUrl = "";
        this.failingRequstId = "";
        this.connectionErrorRaw = "";
        this.binaryScreenshots = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugContext, a, b2);
      }
      static $() {
        return ["BugContext|1 screenshots 9*|2 current_file #0|3 conversation #1*|4 logs #2*|5 console_logs 9|6 cursor_version 9|7 os 9|8 proto_url 9|9 failing_requst_id 9|10 connection_error_raw 9|12 debug_info #3|13 connect_error_code 5?|14 error_detail_code #4?|15 error_detail_title 9?|16 error_detail_detail 9?|17 binary_screenshots #5*|18 agent_host_module #6", CurrentFileInfo, ConversationMessage, LogFile, CmdKDebugInfo, ErrorDetails_Error, BugReportScreenshot, BugReportAgentHostModule];
      }
    };
    BugReportAgentHostModule = class _BugReportAgentHostModule extends __protoMessage3140 {
      constructor(data) {
        super();
        this.hostLost = false;
        this.history = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugReportAgentHostModule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugReportAgentHostModule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugReportAgentHostModule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReportAgentHostModule, a, b2);
      }
      static $() {
        return ["BugReportAgentHostModule|1 current #0|2 host_lost 8|3 history #0*", BugReportAgentHostModuleServe];
      }
    };