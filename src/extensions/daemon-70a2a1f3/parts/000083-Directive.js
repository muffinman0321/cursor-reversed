"use strict";

    init_esm2();
    init_compact();
    __protoPackage74 = "agent.v1.";
    __protoMessage374 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage74;
      }
    };
    CreateAgentPlacementApprovalState = enumType2(proto3, __protoPackage74, "CreateAgentPlacementApprovalState", [[0, "UNSPECIFIED"], [1, "REQUIRED"], [2, "DENIED"]], 1);
    GetAgentStatusArgs = class _GetAgentStatusArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusArgs, a, b2);
      }
      static $() {
        return ["GetAgentStatusArgs|1 tool_call_id 9|2 agent_ids 9*"];
      }
    };
    GetAgentStatusWorker = class _GetAgentStatusWorker extends __protoMessage374 {
      constructor(data) {
        super();
        this.bcId = "";
        this.name = "";
        this.lifecycle = "";
        this.turnInFlight = false;
        this.lastTerminalTurnStatus = "";
        this.prUrl = "";
        this.lastActivityAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusWorker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusWorker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusWorker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusWorker, a, b2);
      }
      static $() {
        return ["GetAgentStatusWorker|1 bc_id 9|2 name 9|3 lifecycle 9|4 turn_in_flight 8|5 last_terminal_turn_status 9|6 pr_url 9|7 last_activity_at_ms 4"];
      }
    };
    GetAgentStatusSuccess = class _GetAgentStatusSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.workers = [];
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusSuccess, a, b2);
      }
      static $() {
        return ["GetAgentStatusSuccess|1 workers #0*|2 message 9", GetAgentStatusWorker];
      }
    };
    GetAgentStatusError = class _GetAgentStatusError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusError, a, b2);
      }
      static $() {
        return ["GetAgentStatusError|1 error 9"];
      }
    };
    GetAgentStatusResult = class _GetAgentStatusResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusResult, a, b2);
      }
      static $() {
        return ["GetAgentStatusResult|1 success #0 result|2 error #1 result", GetAgentStatusSuccess, GetAgentStatusError];
      }
    };
    GetAgentStatusToolCall = class _GetAgentStatusToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusToolCall, a, b2);
      }
      static $() {
        return ["GetAgentStatusToolCall|1 args #0|2 result #1", GetAgentStatusArgs, GetAgentStatusResult];
      }
    };
    SendToAgentArgs = class _SendToAgentArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentId = "";
        this.message = "";
        this.delivery = "";
        this.title = "";
        this.trackedTaskKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentArgs, a, b2);
      }
      static $() {
        return ["SendToAgentArgs|1 tool_call_id 9|2 agent_id 9|3 message 9|4 delivery 9|5 title 9|6 model 9?|7 tracked_task_keys 9*"];
      }
    };
    SendToAgentSuccess = class _SendToAgentSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.deliveredAs = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentSuccess, a, b2);
      }
      static $() {
        return ["SendToAgentSuccess|1 worker_bc_id 9|2 delivered_as 9|3 message 9|4 recipient #0?", SendToAgentRecipient];
      }
    };
    SendToAgentRecipient = class _SendToAgentRecipient extends __protoMessage374 {
      constructor(data) {
        super();
        this.kind = SendToAgentRecipient_Kind.UNSPECIFIED;
        this.id = "";
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentRecipient().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentRecipient().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentRecipient().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentRecipient, a, b2);
      }
      static $() {
        return ["SendToAgentRecipient|1 kind #0|2 id 9|3 display_name 9", SendToAgentRecipient_Kind];
      }
    };
    SendToAgentRecipient_Kind = enumType2(proto3, __protoPackage74, "SendToAgentRecipient.Kind", [[0, "UNSPECIFIED"], [1, "MAIN_BOT"]], 1);
    SendToAgentError = class _SendToAgentError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentError, a, b2);
      }
      static $() {
        return ["SendToAgentError|1 error 9"];
      }
    };
    SendToAgentResult = class _SendToAgentResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentResult, a, b2);
      }
      static $() {
        return ["SendToAgentResult|1 success #0 result|2 error #1 result", SendToAgentSuccess, SendToAgentError];
      }
    };
    SendToAgentToolCall = class _SendToAgentToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentToolCall, a, b2);
      }
      static $() {
        return ["SendToAgentToolCall|1 args #0|2 result #1", SendToAgentArgs, SendToAgentResult];
      }
    };
    ReadAgentTranscriptArgs = class _ReadAgentTranscriptArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentId = "";
        this.mode = "";
        this.maxTurns = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptArgs, a, b2);
      }
      static $() {
        return ["ReadAgentTranscriptArgs|1 tool_call_id 9|2 agent_id 9|3 mode 9|4 max_turns 13"];
      }
    };
    ReadAgentTranscriptSuccess = class _ReadAgentTranscriptSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.transcript = "";
        this.truncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptSuccess, a, b2);
      }
      static $() {
        return ["ReadAgentTranscriptSuccess|1 transcript 9|2 truncated 8"];
      }
    };
    ReadAgentTranscriptError = class _ReadAgentTranscriptError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptError, a, b2);
      }
      static $() {
        return ["ReadAgentTranscriptError|1 error 9"];
      }
    };
    ReadAgentTranscriptResult = class _ReadAgentTranscriptResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptResult, a, b2);
      }
      static $() {
        return ["ReadAgentTranscriptResult|1 success #0 result|2 error #1 result", ReadAgentTranscriptSuccess, ReadAgentTranscriptError];
      }
    };
    ReadAgentTranscriptToolCall = class _ReadAgentTranscriptToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptToolCall, a, b2);
      }
      static $() {
        return ["ReadAgentTranscriptToolCall|1 args #0|2 result #1", ReadAgentTranscriptArgs, ReadAgentTranscriptResult];
      }
    };
    CreateAgentArgs = class _CreateAgentArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.prompt = "";
        this.labels = {};
        this.trackedTaskKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentArgs, a, b2);
      }
      static $() {
        return ["CreateAgentArgs|1 tool_call_id 9|2 prompt 9|3 name 9?|4 model 9?|5 base_branch 9?|6 machine_type 9?|7 worker_id 9?|8 pool 9?|9 labels 9,9|10 environment_build_id 9?|11 environment_id 9?|12 repo_url 9?|13 tracked_task_keys 9*"];
      }
    };
    CreateAgentSuccess = class _CreateAgentSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.agentId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentSuccess, a, b2);
      }
      static $() {
        return ["CreateAgentSuccess|1 agent_id 9|2 message 9"];
      }
    };
    CreateAgentError = class _CreateAgentError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentError, a, b2);
      }
      static $() {
        return ["CreateAgentError|1 error 9|2 placement_approval_state #0?", CreateAgentPlacementApprovalState];
      }
    };
    CreateAgentResult = class _CreateAgentResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentResult, a, b2);
      }
      static $() {
        return ["CreateAgentResult|1 success #0 result|2 error #1 result", CreateAgentSuccess, CreateAgentError];
      }
    };
    CreateAgentToolCall = class _CreateAgentToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentToolCall, a, b2);
      }
      static $() {
        return ["CreateAgentToolCall|1 args #0|2 result #1", CreateAgentArgs, CreateAgentResult];
      }
    };
    StopAgentArgs = class _StopAgentArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentArgs, a, b2);
      }
      static $() {
        return ["StopAgentArgs|1 tool_call_id 9|2 agent_id 9"];
      }
    };
    StopAgentSuccess = class _StopAgentSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentSuccess, a, b2);
      }
      static $() {
        return ["StopAgentSuccess|1 worker_bc_id 9|2 message 9"];
      }
    };
    StopAgentError = class _StopAgentError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentError, a, b2);
      }
      static $() {
        return ["StopAgentError|1 error 9"];
      }
    };
    StopAgentResult = class _StopAgentResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentResult, a, b2);
      }
      static $() {
        return ["StopAgentResult|1 success #0 result|2 error #1 result", StopAgentSuccess, StopAgentError];
      }
    };
    StopAgentToolCall = class _StopAgentToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentToolCall, a, b2);
      }
      static $() {
        return ["StopAgentToolCall|1 args #0|2 result #1", StopAgentArgs, StopAgentResult];
      }
    };
    TrackedTaskDocumentInput = class _TrackedTaskDocumentInput extends __protoMessage374 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskDocumentInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskDocumentInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskDocumentInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskDocumentInput, a, b2);
      }
      static $() {
        return ["TrackedTaskDocumentInput|1 path 9|2 label 9?"];
      }
    };
    TrackedTaskUrlInput = class _TrackedTaskUrlInput extends __protoMessage374 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskUrlInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskUrlInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskUrlInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskUrlInput, a, b2);
      }
      static $() {
        return ["TrackedTaskUrlInput|1 url 9|2 label 9?"];
      }
    };
    TrackedTaskLinkInput = class _TrackedTaskLinkInput extends __protoMessage374 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskLinkInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskLinkInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskLinkInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskLinkInput, a, b2);
      }
      static $() {
        return ["TrackedTaskLinkInput|1 agent_id 9 target|2 pr_url 9 target|3 document #0 target|4 url #1 target", TrackedTaskDocumentInput, TrackedTaskUrlInput];
      }
    };
    TrackedTaskPrLinkView = class _TrackedTaskPrLinkView extends __protoMessage374 {
      constructor(data) {
        super();
        this.url = "";
        this.openedByAgentId = "";
        this.countsForCompletion = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskPrLinkView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskPrLinkView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskPrLinkView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskPrLinkView, a, b2);
      }
      static $() {
        return ["TrackedTaskPrLinkView|1 url 9|2 opened_by_agent_id 9|3 counts_for_completion 8"];
      }
    };
    TrackedTaskLinkView = class _TrackedTaskLinkView extends __protoMessage374 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskLinkView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskLinkView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskLinkView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskLinkView, a, b2);
      }
      static $() {
        return ["TrackedTaskLinkView|1 agent_id 9 target|2 pr #0 target|3 document #1 target|4 url #2 target", TrackedTaskPrLinkView, TrackedTaskDocumentInput, TrackedTaskUrlInput];
      }
    };
    TrackedTaskView = class _TrackedTaskView extends __protoMessage374 {
      constructor(data) {
        super();
        this.key = "";
        this.title = "";
        this.statusId = "";
        this.statusLabel = "";
        this.owner = "";
        this.parentKey = "";
        this.links = [];
        this.updatedAtMs = protoInt64.zero;
        this.ownerSessionId = "";
        this.version = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskView, a, b2);
      }
      static $() {
        return ["TrackedTaskView|1 key 9|2 title 9|3 status_id 9|4 status_label 9|5 owner 9|6 parent_key 9|7 links #0*|8 updated_at_ms 4|9 owner_session_id 9|10 version 4", TrackedTaskLinkView];
      }
    };
    TrackedTaskStatusView = class _TrackedTaskStatusView extends __protoMessage374 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.category = "";
        this.taskCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskStatusView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskStatusView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskStatusView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskStatusView, a, b2);
      }
      static $() {
        return ["TrackedTaskStatusView|1 id 9|2 label 9|3 category 9|4 task_count 13"];
      }
    };
    TrackedTaskMemberView = class _TrackedTaskMemberView extends __protoMessage374 {
      constructor(data) {
        super();
        this.name = "";
        this.sessionId = "";
        this.isYou = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskMemberView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskMemberView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskMemberView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskMemberView, a, b2);
      }
      static $() {
        return ["TrackedTaskMemberView|1 name 9|2 session_id 9|3 is_you 8"];
      }
    };
    ListTrackedTasksArgs = class _ListTrackedTasksArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.keys = [];
        this.statusCategories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTrackedTasksArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTrackedTasksArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTrackedTasksArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTrackedTasksArgs, a, b2);
      }
      static $() {
        return ["ListTrackedTasksArgs|1 tool_call_id 9|2 keys 9*|3 status_categories 9*|4 owner 9?|5 linked_agent_id 9?"];
      }
    };
    ListTrackedTasksSuccess = class _ListTrackedTasksSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.tasks = [];
        this.statuses = [];
        this.members = [];
        this.olderClosedCount = 0;
        this.truncated = false;
        this.matchingCount = 0;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTrackedTasksSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTrackedTasksSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTrackedTasksSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTrackedTasksSuccess, a, b2);
      }
      static $() {
        return ["ListTrackedTasksSuccess|1 tasks #0*|2 statuses #1*|3 members #2*|4 older_closed_count 13|5 truncated 8|6 matching_count 13|7 message 9", TrackedTaskView, TrackedTaskStatusView, TrackedTaskMemberView];
      }
    };
    ListTrackedTasksError = class _ListTrackedTasksError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTrackedTasksError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTrackedTasksError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTrackedTasksError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTrackedTasksError, a, b2);
      }
      static $() {
        return ["ListTrackedTasksError|1 error 9"];
      }
    };
    ListTrackedTasksResult = class _ListTrackedTasksResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTrackedTasksResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTrackedTasksResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTrackedTasksResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTrackedTasksResult, a, b2);
      }
      static $() {
        return ["ListTrackedTasksResult|1 success #0 result|2 error #1 result", ListTrackedTasksSuccess, ListTrackedTasksError];
      }
    };
    ListTrackedTasksToolCall = class _ListTrackedTasksToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTrackedTasksToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTrackedTasksToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTrackedTasksToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTrackedTasksToolCall, a, b2);
      }
      static $() {
        return ["ListTrackedTasksToolCall|1 args #0|2 result #1", ListTrackedTasksArgs, ListTrackedTasksResult];
      }
    };
    NewTrackedTask = class _NewTrackedTask extends __protoMessage374 {
      constructor(data) {
        super();
        this.title = "";
        this.links = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewTrackedTask().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewTrackedTask().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewTrackedTask().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewTrackedTask, a, b2);
      }
      static $() {
        return ["NewTrackedTask|1 client_ref 9?|2 title 9|3 status 9?|4 owner 9?|5 parent 9?|6 links #0*", TrackedTaskLinkInput];
      }
    };