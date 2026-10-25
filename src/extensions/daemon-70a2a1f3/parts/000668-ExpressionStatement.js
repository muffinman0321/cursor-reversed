UiBestOfNJudgeFinalResult = class _UiBestOfNJudgeFinalResult extends __protoMessage3140 {
      constructor(data) {
        super();
        this.winnerComposerId = "";
        this.reasoning = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UiBestOfNJudgeFinalResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UiBestOfNJudgeFinalResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UiBestOfNJudgeFinalResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UiBestOfNJudgeFinalResult, a, b2);
      }
      static $() {
        return ["UiBestOfNJudgeFinalResult|1 winner_composer_id 9|2 reasoning 9"];
      }
    };
    StreamUiBestOfNJudgeClientMessage = class _StreamUiBestOfNJudgeClientMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUiBestOfNJudgeClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUiBestOfNJudgeClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUiBestOfNJudgeClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUiBestOfNJudgeClientMessage, a, b2);
      }
      static $() {
        return ["StreamUiBestOfNJudgeClientMessage|1 start #0 message|2 exec_client_message #1 message|3 exec_client_control_message #2 message", StreamUiBestOfNJudgeStartRequest, ExecClientMessage, ExecClientControlMessage];
      }
    };
    StreamUiBestOfNJudgeServerMessage = class _StreamUiBestOfNJudgeServerMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUiBestOfNJudgeServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUiBestOfNJudgeServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUiBestOfNJudgeServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUiBestOfNJudgeServerMessage, a, b2);
      }
      static $() {
        return ["StreamUiBestOfNJudgeServerMessage|1 final_result #0 message|2 exec_server_message #1 message|3 exec_server_control_message #2 message", UiBestOfNJudgeFinalResult, ExecServerMessage, ExecServerControlMessage];
      }
    };
    ContextRerankingRequest = class _ContextRerankingRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chatConversationHistory = [];
        this.cppDiffTrajectories = [];
        this.candidateFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextRerankingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextRerankingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextRerankingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextRerankingRequest, a, b2);
      }
      static $() {
        return ["ContextRerankingRequest|1 current_file #0?|2 chat_conversation_history #1*|3 cpp_diff_trajectories #2*|4 candidate_files #3*", CurrentFileInfo, ConversationMessage, CppFileDiffHistory, ContextRerankingCandidateFile];
      }
    };
    ContextRerankingResponse = class _ContextRerankingResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.rerankingScores = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextRerankingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextRerankingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextRerankingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextRerankingResponse, a, b2);
      }
      static $() {
        return ["ContextRerankingResponse|1 reranking_scores 2*"];
      }
    };
    NameTabRequest = class _NameTabRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.messages = [];
        this.isProject = false;
        this.credentials = {
          case: void 0
        };
        this.conversationId = "";
        this.isSideChat = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NameTabRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NameTabRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NameTabRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NameTabRequest, a, b2);
      }
      static $() {
        return ["NameTabRequest|1 messages #0*|2 is_project 8|3 api_key_credentials #1 credentials|4 azure_credentials #2 credentials|5 bedrock_credentials #3 credentials|6 conversation_id 9|7 is_side_chat 8", ConversationMessage, ApiKeyCredentials, AzureCredentials, BedrockCredentials];
      }
    };
    NameTabResponse = class _NameTabResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.reason = "";
        this.icon = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NameTabResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NameTabResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NameTabResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NameTabResponse, a, b2);
      }
      static $() {
        return ["NameTabResponse|1 name 9|2 reason 9|3 icon 9"];
      }
    };
    TaskListItem = class _TaskListItem extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.title = "";
        this.state = TaskListItemState.UNSPECIFIED;
        this.note = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskListItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskListItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskListItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskListItem, a, b2);
      }
      static $() {
        return ["TaskListItem|1 id 9|2 title 9|3 state #0|4 note 9", TaskListItemState];
      }
    };
    KeepTaskListRequest = class _KeepTaskListRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.items = [];
        this.messages = [];
        this.conversationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeepTaskListRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeepTaskListRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeepTaskListRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeepTaskListRequest, a, b2);
      }
      static $() {
        return ["KeepTaskListRequest|1 items #0*|2 messages #1*|3 conversation_id 9", TaskListItem, ConversationMessage];
      }
    };
    TaskListChange = class _TaskListChange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.title = "";
        this.state = TaskListItemState.UNSPECIFIED;
        this.isRemoved = false;
        this.note = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskListChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskListChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskListChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskListChange, a, b2);
      }
      static $() {
        return ["TaskListChange|1 id 9|2 title 9|3 state #0|4 is_removed 8|5 note 9", TaskListItemState];
      }
    };
    KeepTaskListResponse = class _KeepTaskListResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.changes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeepTaskListResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeepTaskListResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeepTaskListResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeepTaskListResponse, a, b2);
      }
      static $() {
        return ["KeepTaskListResponse|1 changes #0*", TaskListChange];
      }
    };
    TestModelStatusRequest = class _TestModelStatusRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestModelStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestModelStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestModelStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestModelStatusRequest, a, b2);
      }
      static $() {
        return ["TestModelStatusRequest|1 model_name 9"];
      }
    };
    TestModelStatusResponse = class _TestModelStatusResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.latency = 0;
        this.ttft = 0;
        this.maxTimeBetweenChunks = 0;
        this.serverTiming = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestModelStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestModelStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestModelStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestModelStatusResponse, a, b2);
      }
      static $() {
        return ["TestModelStatusResponse|1 text 9|2 latency 2|3 ttft 2|4 max_time_between_chunks 2|5 server_timing 9"];
      }
    };
    LlmGatewayModelTestStage = class _LlmGatewayModelTestStage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayModelTestStage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayModelTestStage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayModelTestStage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayModelTestStage, a, b2);
      }
      static $() {
        return ["LlmGatewayModelTestStage|1 name 9|2 status 9?|3 error_class 9?"];
      }
    };
    LlmGatewayModelTestInspect = class _LlmGatewayModelTestInspect extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayModelTestInspect().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayModelTestInspect().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayModelTestInspect().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayModelTestInspect, a, b2);
      }
      static $() {
        return ["LlmGatewayModelTestInspect|1 http_status 5?|2 request 9?|3 response 9?|4 latency_ms 5?"];
      }
    };
    LlmGatewayModelTestUsage = class _LlmGatewayModelTestUsage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.billed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayModelTestUsage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayModelTestUsage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayModelTestUsage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayModelTestUsage, a, b2);
      }
      static $() {
        return ["LlmGatewayModelTestUsage|1 billed 8"];
      }
    };
    LlmGatewayConnectionTesterRequest = class _LlmGatewayConnectionTesterRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.modelId = "";
        this.prompt = "";
        this.headerOverrides = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayConnectionTesterRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayConnectionTesterRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayConnectionTesterRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayConnectionTesterRequest, a, b2);
      }
      static $() {
        return ["LlmGatewayConnectionTesterRequest|1 team_id 5|2 model_id 9|3 prompt 9|4 auth_token_override 9?|5 header_overrides 9,9"];
      }
    };
    LlmGatewayConnectionTesterResponse = class _LlmGatewayConnectionTesterResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.stages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayConnectionTesterResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayConnectionTesterResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayConnectionTesterResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayConnectionTesterResponse, a, b2);
      }
      static $() {
        return ["LlmGatewayConnectionTesterResponse|1 stages #0*|2 inspect #1|3 usage #2", LlmGatewayModelTestStage, LlmGatewayModelTestInspect, LlmGatewayModelTestUsage];
      }
    };
    TestTeamInferenceHookConnectionRequest = class _TestTeamInferenceHookConnectionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.endpointUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestTeamInferenceHookConnectionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestTeamInferenceHookConnectionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestTeamInferenceHookConnectionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestTeamInferenceHookConnectionRequest, a, b2);
      }
      static $() {
        return ["TestTeamInferenceHookConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0|4 verdict_timeout_ms 5?", TestTeamInferenceHookConnectionRequest_Headers];
      }
    };
    TestTeamInferenceHookConnectionRequest_Headers = class _TestTeamInferenceHookConnectionRequest_Headers extends __protoMessage3140 {
      constructor(data) {
        super();
        this.values = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestTeamInferenceHookConnectionRequest_Headers().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestTeamInferenceHookConnectionRequest_Headers().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestTeamInferenceHookConnectionRequest_Headers().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestTeamInferenceHookConnectionRequest_Headers, a, b2);
      }
      static $() {
        return ["TestTeamInferenceHookConnectionRequest.Headers|1 values 9,9"];
      }
    };
    TestTeamInferenceHookConnectionResponse = class _TestTeamInferenceHookConnectionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.ok = false;
        this.outcome = InferenceHookTestOutcome.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestTeamInferenceHookConnectionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestTeamInferenceHookConnectionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestTeamInferenceHookConnectionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestTeamInferenceHookConnectionResponse, a, b2);
      }
      static $() {
        return ["TestTeamInferenceHookConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9|6 deny_reason 9?|7 reference_id 9?", InferenceHookTestOutcome];
      }
    };
    EvaluatePromptHookRequest = class _EvaluatePromptHookRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.prompt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EvaluatePromptHookRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EvaluatePromptHookRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EvaluatePromptHookRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EvaluatePromptHookRequest, a, b2);
      }
      static $() {
        return ["EvaluatePromptHookRequest|1 prompt 9|2 hook_input_json #0|3 model_name 9?", Value];
      }
    };
    EvaluatePromptHookResponse = class _EvaluatePromptHookResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.ok = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EvaluatePromptHookResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EvaluatePromptHookResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EvaluatePromptHookResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EvaluatePromptHookResponse, a, b2);
      }
      static $() {
        return ["EvaluatePromptHookResponse|1 ok 8|2 reason 9?"];
      }
    };
    ComputerUseAxElement = class _ComputerUseAxElement extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = 0;
        this.role = "";
        this.name = "";
        this.flags = [];
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseAxElement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseAxElement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseAxElement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseAxElement, a, b2);
      }
      static $() {
        return ["ComputerUseAxElement|1 id 13|2 role 9|3 name 9|4 value 9?|5 flags 9*|6 actions 9*"];
      }
    };
    ComputerUsePastAction = class _ComputerUsePastAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.kind = "";
        this.treeChanged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUsePastAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUsePastAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUsePastAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUsePastAction, a, b2);
      }
      static $() {
        return ["ComputerUsePastAction|1 kind 9|2 element #0?|3 key 9?|4 tree_changed 8", ComputerUseAxElement];
      }
    };
    ComputerUseTreeDiff = class _ComputerUseTreeDiff extends __protoMessage3140 {
      constructor(data) {
        super();
        this.valueChanges = [];
        this.added = [];
        this.removed = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseTreeDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseTreeDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseTreeDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseTreeDiff, a, b2);
      }
      static $() {
        return ["ComputerUseTreeDiff|1 value_changes 9*|2 added 9*|3 removed 9*"];
      }
    };
    ComputerUseDecideNextActionRequest = class _ComputerUseDecideNextActionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.attemptId = "";
        this.stepIndex = 0;
        this.iteration = 0;
        this.goal = "";
        this.candidates = [];
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseDecideNextActionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseDecideNextActionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseDecideNextActionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseDecideNextActionRequest, a, b2);
      }
      static $() {
        return ["ComputerUseDecideNextActionRequest|1 attempt_id 9|2 step_index 13|3 iteration 13|4 goal 9|5 expect 9?|6 candidates #0*|7 actions #1*|8 changed_since_last_action #2?", ComputerUseAxElement, ComputerUsePastAction, ComputerUseTreeDiff];
      }
    };
    ComputerUseActionChoice = class _ComputerUseActionChoice extends __protoMessage3140 {
      constructor(data) {
        super();
        this.label = "";
        this.probabilities = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseActionChoice().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseActionChoice().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseActionChoice().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseActionChoice, a, b2);
      }
      static $() {
        return ["ComputerUseActionChoice|1 label 9|2 probabilities 9,1"];
      }
    };
    ComputerUseDecideNextActionResponse = class _ComputerUseDecideNextActionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.present = 0;
        this.goalReached = 0;
        this.unreachable = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseDecideNextActionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseDecideNextActionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseDecideNextActionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseDecideNextActionResponse, a, b2);
      }
      static $() {
        return ["ComputerUseDecideNextActionResponse|1 kind #0|2 item #0|3 key #0|4 present 1|5 goal_reached 1|6 unreachable 1|7 last_landed 1?|8 expect 1?", ComputerUseActionChoice];
      }
    };
    TryParseTypeScriptTreeSitterRequest = class _TryParseTypeScriptTreeSitterRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.workspaceRelativePath = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TryParseTypeScriptTreeSitterRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TryParseTypeScriptTreeSitterRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TryParseTypeScriptTreeSitterRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TryParseTypeScriptTreeSitterRequest, a, b2);
      }
      static $() {
        return ["TryParseTypeScriptTreeSitterRequest|1 workspace_relative_path 9|2 text 9"];
      }
    };
    TryParseTypeScriptTreeSitterResponse = class _TryParseTypeScriptTreeSitterResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TryParseTypeScriptTreeSitterResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TryParseTypeScriptTreeSitterResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TryParseTypeScriptTreeSitterResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TryParseTypeScriptTreeSitterResponse, a, b2);
      }
      static $() {
        return ["TryParseTypeScriptTreeSitterResponse|1 text 9"];
      }
    };
    DevOnlyGetPastRequestIdsRequest = class _DevOnlyGetPastRequestIdsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DevOnlyGetPastRequestIdsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DevOnlyGetPastRequestIdsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DevOnlyGetPastRequestIdsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevOnlyGetPastRequestIdsRequest, a, b2);
      }
      static $() {
        return ["DevOnlyGetPastRequestIdsRequest|1 count 5?|2 page 5?"];
      }
    };
    DevOnlyPastRequest = class _DevOnlyPastRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.dateTime = "";
        this.modelName = "";
        this.featureName = "";
        this.s3Uri = "";
        this.status = "";
        this.numPromptTokens = 0;
        this.numCompletionTokens = 0;
        this.apiCallMethod = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DevOnlyPastRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DevOnlyPastRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DevOnlyPastRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevOnlyPastRequest, a, b2);
      }
      static $() {
        return ["DevOnlyPastRequest|1 request_id 9|2 date_time 9|3 model_name 9|4 feature_name 9|5 s3_uri 9|6 status 9|7 num_prompt_tokens 5|8 num_completion_tokens 5|9 api_call_method 9"];
      }
    };
    DevOnlyGetPastRequestIdsResponse = class _DevOnlyGetPastRequestIdsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pastRequests = [];
        this.totalCount = 0;
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DevOnlyGetPastRequestIdsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DevOnlyGetPastRequestIdsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DevOnlyGetPastRequestIdsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevOnlyGetPastRequestIdsResponse, a, b2);
      }
      static $() {
        return ["DevOnlyGetPastRequestIdsResponse|1 past_requests #0*|10 total_count 5|11 has_more 8", DevOnlyPastRequest];
      }
    };
    GetCodebaseQuestionsResponse = class _GetCodebaseQuestionsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.questions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCodebaseQuestionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCodebaseQuestionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCodebaseQuestionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCodebaseQuestionsResponse, a, b2);
      }
      static $() {
        return ["GetCodebaseQuestionsResponse|1 questions 9*"];
      }
    };
    AtSymbolOption = class _AtSymbolOption extends __protoMessage3140 {
      constructor(data) {
        super();
        this.index = 0;
        this.text = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AtSymbolOption().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AtSymbolOption().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AtSymbolOption().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AtSymbolOption, a, b2);
      }
      static $() {
        return ["AtSymbolOption|1 index 5|2 text 9|3 type 9"];
      }
    };
    AtSymbolDependencyInformation = class _AtSymbolDependencyInformation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.fromFile = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AtSymbolDependencyInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AtSymbolDependencyInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AtSymbolDependencyInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AtSymbolDependencyInformation, a, b2);
      }
      static $() {
        return ["AtSymbolDependencyInformation|1 name 9|2 from_file 9"];
      }
    };
    GetAtSymbolSuggestionsRequest = class _GetAtSymbolSuggestionsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.atSymbolDependencies = [];
        this.atSymbolOptions = [];
        this.userQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAtSymbolSuggestionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAtSymbolSuggestionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAtSymbolSuggestionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAtSymbolSuggestionsRequest, a, b2);
      }
      static $() {
        return ["GetAtSymbolSuggestionsRequest|1 current_file_info #0|2 at_symbol_dependencies #1*|3 at_symbol_options #2*|4 user_query 9|5 model_details #3", CurrentFileInfo, AtSymbolDependencyInformation, AtSymbolOption, ModelDetails];
      }
    };
    GetAtSymbolSuggestionsResponse = class _GetAtSymbolSuggestionsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.indices = [];
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAtSymbolSuggestionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAtSymbolSuggestionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAtSymbolSuggestionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAtSymbolSuggestionsResponse, a, b2);
      }
      static $() {
        return ["GetAtSymbolSuggestionsResponse|1 indices 5*|2 explanation 9"];
      }
    };