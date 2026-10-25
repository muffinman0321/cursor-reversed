var init_pi_grep_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_grep_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage100 = "agent.v1.";
    __protoMessage399 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage100;
      }
    };
    PiGrepExecArgs = class _PiGrepExecArgs extends __protoMessage399 {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepExecArgs, a, b2);
      }
      static $() {
        return ["PiGrepExecArgs|1 pattern 9|2 path 9?|3 glob 9?|4 ignore_case 8?|5 literal 8?|6 context 5?|7 limit 5?"];
      }
    };
    PiGrepExecResult = class _PiGrepExecResult extends __protoMessage399 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepExecResult, a, b2);
      }
      static $() {
        return ["PiGrepExecResult|1 success #0 result|2 error #1 result", PiGrepExecSuccess, PiGrepExecError];
      }
    };
    PiGrepExecSuccess = class _PiGrepExecSuccess extends __protoMessage399 {
      constructor(data) {
        super();
        this.output = "";
        this.linesTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepExecSuccess, a, b2);
      }
      static $() {
        return ["PiGrepExecSuccess|1 output 9|2 truncation #0?|3 match_limit_reached 13?|4 lines_truncated 8", PiTruncation];
      }
    };
    PiGrepExecError = class _PiGrepExecError extends __protoMessage399 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepExecError, a, b2);
      }
      static $() {
        return ["PiGrepExecError|1 error 9"];
      }
    };
  }
});
var __protoPackage101, __protoMessage3100, PiFindExecArgs, PiFindExecResult, PiFindExecSuccess, PiFindExecError;
var init_pi_find_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_find_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage101 = "agent.v1.";
    __protoMessage3100 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage101;
      }
    };
    PiFindExecArgs = class _PiFindExecArgs extends __protoMessage3100 {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindExecArgs, a, b2);
      }
      static $() {
        return ["PiFindExecArgs|1 pattern 9|2 path 9?|3 limit 5?"];
      }
    };
    PiFindExecResult = class _PiFindExecResult extends __protoMessage3100 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindExecResult, a, b2);
      }
      static $() {
        return ["PiFindExecResult|1 success #0 result|2 error #1 result", PiFindExecSuccess, PiFindExecError];
      }
    };
    PiFindExecSuccess = class _PiFindExecSuccess extends __protoMessage3100 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindExecSuccess, a, b2);
      }
      static $() {
        return ["PiFindExecSuccess|1 output 9|2 truncation #0?|3 result_limit_reached 13?", PiTruncation];
      }
    };
    PiFindExecError = class _PiFindExecError extends __protoMessage3100 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindExecError, a, b2);
      }
      static $() {
        return ["PiFindExecError|1 error 9"];
      }
    };
  }
});
var __protoPackage102, __protoMessage3101, PiLsExecArgs, PiLsExecResult, PiLsExecSuccess, PiLsExecError;
var init_pi_ls_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_ls_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage102 = "agent.v1.";
    __protoMessage3101 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage102;
      }
    };
    PiLsExecArgs = class _PiLsExecArgs extends __protoMessage3101 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsExecArgs, a, b2);
      }
      static $() {
        return ["PiLsExecArgs|1 path 9?|2 limit 5?"];
      }
    };
    PiLsExecResult = class _PiLsExecResult extends __protoMessage3101 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsExecResult, a, b2);
      }
      static $() {
        return ["PiLsExecResult|1 success #0 result|2 error #1 result", PiLsExecSuccess, PiLsExecError];
      }
    };
    PiLsExecSuccess = class _PiLsExecSuccess extends __protoMessage3101 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsExecSuccess, a, b2);
      }
      static $() {
        return ["PiLsExecSuccess|1 output 9|2 truncation #0?|3 entry_limit_reached 13?", PiTruncation];
      }
    };
    PiLsExecError = class _PiLsExecError extends __protoMessage3101 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsExecError, a, b2);
      }
      static $() {
        return ["PiLsExecError|1 error 9"];
      }
    };
  }
});
var __protoPackage103, __protoMessage3102, AgentStoreConflictCursor, AgentStoreConflictArgs, AgentStoreConflictEvent, AgentStoreConflictResult, AgentStoreConflictSuccess, AgentStoreConflictError;
var init_agent_store_conflict_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/agent_store_conflict_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage103 = "agent.v1.";
    __protoMessage3102 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage103;
      }
    };
    AgentStoreConflictCursor = class _AgentStoreConflictCursor extends __protoMessage3102 {
      constructor(data) {
        super();
        this.journalEpoch = "";
        this.seq = protoInt64.zero;
        this.lastEventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictCursor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictCursor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictCursor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictCursor, a, b2);
      }
      static $() {
        return ["AgentStoreConflictCursor|1 journal_epoch 9|2 seq 4|3 last_event_id 9"];
      }
    };
    AgentStoreConflictArgs = class _AgentStoreConflictArgs extends __protoMessage3102 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictArgs, a, b2);
      }
      static $() {
        return ["AgentStoreConflictArgs|1 cursor #0?|2 advance 8?|3 include_quota_notices 8?", AgentStoreConflictCursor];
      }
    };
    AgentStoreConflictEvent = class _AgentStoreConflictEvent extends __protoMessage3102 {
      constructor(data) {
        super();
        this.v = 0;
        this.eventId = "";
        this.journalEpoch = "";
        this.seq = protoInt64.zero;
        this.tsMs = protoInt64.zero;
        this.kind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictEvent, a, b2);
      }
      static $() {
        return ["AgentStoreConflictEvent|1 v 13|2 event_id 9|3 journal_epoch 9|4 seq 4|5 ts_ms 4|6 kind 9|7 store_id 9?|8 original_rel_path 9?|9 conflict_rel_path 9?|10 original_abs_path 9?|11 conflict_abs_path 9?|12 preserved_bytes 4?|13 scope_kind 9?|14 limit_bytes 4?|15 usage_bytes 4?"];
      }
    };
    AgentStoreConflictResult = class _AgentStoreConflictResult extends __protoMessage3102 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictResult, a, b2);
      }
      static $() {
        return ["AgentStoreConflictResult|1 success #0 result|2 error #1 result", AgentStoreConflictSuccess, AgentStoreConflictError];
      }
    };
    AgentStoreConflictSuccess = class _AgentStoreConflictSuccess extends __protoMessage3102 {
      constructor(data) {
        super();
        this.events = [];
        this.gap = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictSuccess, a, b2);
      }
      static $() {
        return ["AgentStoreConflictSuccess|1 events #0*|2 next_cursor #1|3 gap 8", AgentStoreConflictEvent, AgentStoreConflictCursor];
      }
    };
    AgentStoreConflictError = class _AgentStoreConflictError extends __protoMessage3102 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictError, a, b2);
      }
      static $() {
        return ["AgentStoreConflictError|1 error 9"];
      }
    };
  }
});
var __protoPackage104, __protoMessage3103, PreCompactRequestQuery, PreCompactRequestResponse, SubagentStartRequestQuery, SubagentStartRequestResponse, SubagentStopRequestQuery, SubagentStopRequestResponse, BeforeSubmitPromptAttachment, BeforeSubmitPromptRequestQuery, BeforeSubmitPromptRequestResponse, AfterAgentResponseRequestQuery, AfterAgentResponseRequestResponse, AfterAgentThoughtRequestQuery, AfterAgentThoughtRequestResponse, StopRequestQuery, StopRequestResponse, PreToolUseRequestQuery, PreToolUseRequestResponse, PostToolUseRequestQuery, PostToolUseRequestResponse, PostToolUseFailureRequestQuery, PostToolUseFailureRequestResponse;