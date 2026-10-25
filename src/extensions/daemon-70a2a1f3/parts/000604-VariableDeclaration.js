var init_agent_host_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/agent_host_redacted.js"() {
    "use strict";

    init_dist12();
    init_agent_redacted();
    init_agent_skills_redacted();
    init_requested_model_redacted();
    init_cursor_rules_redacted();
    init_request_context_exec_redacted();
    init_selected_context_redacted();
    init_utils_redacted2();
    init_system_prompt_redacted();
  }
});
function toRedactedError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    message: createRedactedString(msg.message, DataClassification.CODE, "message", privacyMode)
  };
}
function toRedactedGetBlobArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    blobId: msg.blobId
  };
}
function fromRedactedGetBlobArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GetBlobArgs({
    blobId: msg.blobId
  });
}
function toRedactedGetBlobResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    blobData: msg.blobData !== void 0 ? createRedactedBytes(msg.blobData, DataClassification.CODE, "blob_data", privacyMode) : void 0,
    error: msg.error !== void 0 ? toRedactedError(msg.error, privacyMode) : void 0
  };
}
function toRedactedSetBlobArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    blobId: msg.blobId,
    blobData: createRedactedBytes(msg.blobData, DataClassification.CODE, "blob_data", privacyMode)
  };
}
function fromRedactedSetBlobArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SetBlobArgs({
    blobId: msg.blobId,
    blobData: msg.blobData.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSetBlobResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: msg.error !== void 0 ? toRedactedError(msg.error, privacyMode) : void 0
  };
}
function toRedactedKvServerMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    spanContext: msg.spanContext !== void 0 ? toRedactedSpanContext(msg.spanContext, privacyMode) : void 0,
    message: toRedactedKvServerMessage_message(msg.message, privacyMode)
  };
}
function toRedactedKvServerMessage_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "getBlobArgs":
      return {
        case: "getBlobArgs",
        value: toRedactedGetBlobArgs(oneof.value, privacyMode)
      };
    case "setBlobArgs":
      return {
        case: "setBlobArgs",
        value: toRedactedSetBlobArgs(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedKvServerMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new KvServerMessage({
    id: msg.id,
    spanContext: msg.spanContext !== void 0 ? fromRedactedSpanContext(msg.spanContext, purpose, opts) : void 0,
    message: fromRedactedKvServerMessage_message(msg.message, purpose, opts)
  });
}
function fromRedactedKvServerMessage_message(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "getBlobArgs":
      return {
        case: "getBlobArgs",
        value: fromRedactedGetBlobArgs(oneof.value, purpose, opts)
      };
    case "setBlobArgs":
      return {
        case: "setBlobArgs",
        value: fromRedactedSetBlobArgs(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedKvClientMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    message: toRedactedKvClientMessage_message(msg.message, privacyMode)
  };
}
function toRedactedKvClientMessage_message(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "getBlobResult":
      return {
        case: "getBlobResult",
        value: toRedactedGetBlobResult(oneof.value, privacyMode)
      };
    case "setBlobResult":
      return {
        case: "setBlobResult",
        value: toRedactedSetBlobResult(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
var init_kv_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/kv_redacted.js"() {
    "use strict";

    init_dist12();
    init_kv_pb();
    init_exec_redacted();
  }
});
var init_agent_service_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/agent_service_redacted.js"() {
    "use strict";

    init_dist12();
    init_agent_redacted();
    init_requested_model_redacted();
    init_mcp_redacted();
    init_exec_redacted();
    init_kv_redacted();
  }
});
var __protoPackage129, __protoMessage3125, AgentWebSocketProtocolVersion, AgentWebSocketConnectCode, AgentWebSocketHello, AgentWebSocketRunIdentity, AgentWebSocketHeader, AgentWebSocketRunStart, AgentWebSocketClientMessage, AgentWebSocketClientHalfClose, AgentWebSocketCancelRun, AgentWebSocketRunAccepted, AgentWebSocketServerMessage, AgentWebSocketConnectErrorDetail, AgentWebSocketConnectError, AgentWebSocketRunEnd, AgentWebSocketRunRejected, AgentWebSocketClientFrame, AgentWebSocketServerFrame;
var init_agent_websocket_pb = __esm({
  "../proto/dist/generated/agent/v1/agent_websocket_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage129 = "agent.v1.";
    __protoMessage3125 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage129;
      }
    };
    AgentWebSocketProtocolVersion = enumType2(proto3, __protoPackage129, "AgentWebSocketProtocolVersion", [[0, "UNSPECIFIED"], [1, "V1"]], 1);
    AgentWebSocketConnectCode = enumType2(proto3, __protoPackage129, "AgentWebSocketConnectCode", [[0, "UNSPECIFIED"], [1, "CANCELED"], [2, "UNKNOWN"], [3, "INVALID_ARGUMENT"], [4, "DEADLINE_EXCEEDED"], [5, "NOT_FOUND"], [6, "ALREADY_EXISTS"], [7, "PERMISSION_DENIED"], [8, "RESOURCE_EXHAUSTED"], [9, "FAILED_PRECONDITION"], [10, "ABORTED"], [11, "OUT_OF_RANGE"], [12, "UNIMPLEMENTED"], [13, "INTERNAL"], [14, "UNAVAILABLE"], [15, "DATA_LOSS"], [16, "UNAUTHENTICATED"]], 1);
    AgentWebSocketHello = class _AgentWebSocketHello extends __protoMessage3125 {
      constructor(data) {
        super();
        this.protocolVersion = AgentWebSocketProtocolVersion.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketHello().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketHello().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketHello().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketHello, a, b2);
      }
      static $() {
        return ["AgentWebSocketHello|1 protocol_version #0", AgentWebSocketProtocolVersion];
      }
    };
    AgentWebSocketRunIdentity = class _AgentWebSocketRunIdentity extends __protoMessage3125 {
      constructor(data) {
        super();
        this.runId = "";
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketRunIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketRunIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketRunIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketRunIdentity, a, b2);
      }
      static $() {
        return ["AgentWebSocketRunIdentity|1 run_id 9|2 request_id 9"];
      }
    };
    AgentWebSocketHeader = class _AgentWebSocketHeader extends __protoMessage3125 {
      constructor(data) {
        super();
        this.name = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketHeader().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketHeader().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketHeader().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketHeader, a, b2);
      }
      static $() {
        return ["AgentWebSocketHeader|1 name 9|2 value 9"];
      }
    };
    AgentWebSocketRunStart = class _AgentWebSocketRunStart extends __protoMessage3125 {
      constructor(data) {
        super();
        this.headers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketRunStart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketRunStart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketRunStart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketRunStart, a, b2);
      }
      static $() {
        return ["AgentWebSocketRunStart|1 identity #0|2 headers #1*", AgentWebSocketRunIdentity, AgentWebSocketHeader];
      }
    };
    AgentWebSocketClientMessage = class _AgentWebSocketClientMessage extends __protoMessage3125 {
      constructor(data) {
        super();
        this.runId = "";
        this.sequence = protoInt64.zero;
        this.message = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketClientMessage, a, b2);
      }
      static $() {
        return ["AgentWebSocketClientMessage|1 run_id 9|2 sequence 4|3 message 12"];
      }
    };
    AgentWebSocketClientHalfClose = class _AgentWebSocketClientHalfClose extends __protoMessage3125 {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketClientHalfClose().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketClientHalfClose().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketClientHalfClose().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketClientHalfClose, a, b2);
      }
      static $() {
        return ["AgentWebSocketClientHalfClose|1 run_id 9"];
      }
    };
    AgentWebSocketCancelRun = class _AgentWebSocketCancelRun extends __protoMessage3125 {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketCancelRun().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketCancelRun().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketCancelRun().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketCancelRun, a, b2);
      }
      static $() {
        return ["AgentWebSocketCancelRun|1 run_id 9"];
      }
    };
    AgentWebSocketRunAccepted = class _AgentWebSocketRunAccepted extends __protoMessage3125 {
      constructor(data) {
        super();
        this.headers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketRunAccepted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketRunAccepted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketRunAccepted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketRunAccepted, a, b2);
      }
      static $() {
        return ["AgentWebSocketRunAccepted|1 identity #0|2 headers #1*", AgentWebSocketRunIdentity, AgentWebSocketHeader];
      }
    };
    AgentWebSocketServerMessage = class _AgentWebSocketServerMessage extends __protoMessage3125 {
      constructor(data) {
        super();
        this.runId = "";
        this.sequence = protoInt64.zero;
        this.message = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketServerMessage, a, b2);
      }
      static $() {
        return ["AgentWebSocketServerMessage|1 run_id 9|2 sequence 4|3 message 12"];
      }
    };
    AgentWebSocketConnectErrorDetail = class _AgentWebSocketConnectErrorDetail extends __protoMessage3125 {
      constructor(data) {
        super();
        this.typeName = "";
        this.binaryValue = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketConnectErrorDetail().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketConnectErrorDetail().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketConnectErrorDetail().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketConnectErrorDetail, a, b2);
      }
      static $() {
        return ["AgentWebSocketConnectErrorDetail|1 type_name 9|2 binary_value 12"];
      }
    };
    AgentWebSocketConnectError = class _AgentWebSocketConnectError extends __protoMessage3125 {
      constructor(data) {
        super();
        this.code = AgentWebSocketConnectCode.UNSPECIFIED;
        this.rawMessage = "";
        this.metadata = [];
        this.details = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketConnectError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketConnectError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketConnectError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketConnectError, a, b2);
      }
      static $() {
        return ["AgentWebSocketConnectError|1 code #0|2 raw_message 9|3 metadata #1*|4 details #2*", AgentWebSocketConnectCode, AgentWebSocketHeader, AgentWebSocketConnectErrorDetail];
      }
    };
    AgentWebSocketRunEnd = class _AgentWebSocketRunEnd extends __protoMessage3125 {
      constructor(data) {
        super();
        this.trailers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketRunEnd().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketRunEnd().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketRunEnd().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketRunEnd, a, b2);
      }
      static $() {
        return ["AgentWebSocketRunEnd|1 identity #0|2 trailers #1*|3 error #2?", AgentWebSocketRunIdentity, AgentWebSocketHeader, AgentWebSocketConnectError];
      }
    };
    AgentWebSocketRunRejected = class _AgentWebSocketRunRejected extends __protoMessage3125 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketRunRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketRunRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketRunRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketRunRejected, a, b2);
      }
      static $() {
        return ["AgentWebSocketRunRejected|1 identity #0|2 error #1", AgentWebSocketRunIdentity, AgentWebSocketConnectError];
      }
    };
    AgentWebSocketClientFrame = class _AgentWebSocketClientFrame extends __protoMessage3125 {
      constructor(data) {
        super();
        this.frame = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketClientFrame().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketClientFrame().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketClientFrame().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketClientFrame, a, b2);
      }
      static $() {
        return ["AgentWebSocketClientFrame|1 hello #0 frame|2 run_start #1 frame|3 client_message #2 frame|4 half_close #3 frame|5 cancel_run #4 frame", AgentWebSocketHello, AgentWebSocketRunStart, AgentWebSocketClientMessage, AgentWebSocketClientHalfClose, AgentWebSocketCancelRun];
      }
    };
    AgentWebSocketServerFrame = class _AgentWebSocketServerFrame extends __protoMessage3125 {
      constructor(data) {
        super();
        this.frame = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWebSocketServerFrame().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWebSocketServerFrame().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWebSocketServerFrame().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWebSocketServerFrame, a, b2);
      }
      static $() {
        return ["AgentWebSocketServerFrame|1 hello #0 frame|2 run_accepted #1 frame|3 server_message #2 frame|4 run_end #3 frame|5 run_rejected #4 frame", AgentWebSocketHello, AgentWebSocketRunAccepted, AgentWebSocketServerMessage, AgentWebSocketRunEnd, AgentWebSocketRunRejected];
      }
    };
  }
});
var init_agent_websocket_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/agent_websocket_redacted.js"() {
    "use strict";

    init_dist12();
  }
});
var __protoPackage130, __protoMessage3126, ResourceScope, ResourcePressure, ResourceLimits, ResourceSample, GetResourceUsageResponse;
var init_control_service_pb = __esm({
  "../proto/dist/generated/agent/v1/control_service_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage130 = "agent.v1.";
    __protoMessage3126 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage130;
      }
    };
    ResourceScope = enumType2(proto3, __protoPackage130, "ResourceScope", [[0, "UNSPECIFIED"], [1, "POD_VM"], [2, "CONTAINER"], [3, "HOST"]], 1);
    ResourcePressure = enumType2(proto3, __protoPackage130, "ResourcePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1);
    ResourceLimits = class _ResourceLimits extends __protoMessage3126 {
      constructor(data) {
        super();
        this.scope = ResourceScope.UNSPECIFIED;
        this.memoryLimitBytes = protoInt64.zero;
        this.cpuLimitMcores = 0;
        this.diskLimitBytes = protoInt64.zero;
        this.workspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResourceLimits().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResourceLimits().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResourceLimits().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResourceLimits, a, b2);
      }
      static $() {
        return ["ResourceLimits|1 scope #0|2 memory_limit_bytes 4|3 cpu_limit_mcores 13|4 disk_limit_bytes 4|5 workspace_path 9|6 display_label 9?", ResourceScope];
      }
    };
    ResourceSample = class _ResourceSample extends __protoMessage3126 {
      constructor(data) {
        super();
        this.sampledAtMs = protoInt64.zero;
        this.memoryUsedBytes = protoInt64.zero;
        this.memoryAvailableBytes = protoInt64.zero;
        this.cpuUsedMcores = 0;
        this.diskUsedBytes = protoInt64.zero;
        this.pressure = ResourcePressure.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResourceSample().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResourceSample().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResourceSample().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResourceSample, a, b2);
      }
      static $() {
        return ["ResourceSample|1 sampled_at_ms 3|2 memory_used_bytes 4|3 memory_available_bytes 4|4 cpu_used_mcores 13|5 disk_used_bytes 4|6 pressure #0", ResourcePressure];
      }
    };
    GetResourceUsageResponse = class _GetResourceUsageResponse extends __protoMessage3126 {
      constructor(data) {
        super();
        this.history = [];
        this.nextCursor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetResourceUsageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetResourceUsageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetResourceUsageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetResourceUsageResponse, a, b2);
      }
      static $() {
        return ["GetResourceUsageResponse|1 limits #0|2 current #1|3 history #1*|4 next_cursor 9", ResourceLimits, ResourceSample];
      }
    };
  }
});
var init_control_service_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/control_service_redacted.js"() {
    "use strict";

    init_dist12();
    init_utils_redacted2();
  }
});
var init_exec_service_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/exec_service_redacted.js"() {
    "use strict";

    init_dist12();
    init_exec_redacted();
  }
});
var init_private_worker_api_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/private_worker_api_redacted.js"() {
    "use strict";
  }
});
var init_private_worker_bridge_external_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/private_worker_bridge_external_redacted.js"() {
    "use strict";

    init_dist12();
  }
});
var init_pty_host_service_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/pty_host_service_redacted.js"() {
    "use strict";

    init_dist12();
  }
});
var __protoPackage131, CursorType;
var init_recording_data_pb = __esm({
  "../proto/dist/generated/agent/v1/recording_data_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage131 = "agent.v1.";
    CursorType = enumType2(proto3, __protoPackage131, "CursorType", [[0, "UNSPECIFIED"], [1, "ARROW"], [2, "POINTER"], [3, "TEXT"], [4, "WAIT"], [5, "CROSSHAIR"], [6, "MOVE"], [7, "RESIZE_NS"], [8, "RESIZE_EW"], [9, "RESIZE_NWSE"], [10, "RESIZE_NESW"], [11, "NOT_ALLOWED"], [12, "GRAB"], [13, "GRABBING"]], 1);
  }
});
var init_recording_data_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/recording_data_redacted.js"() {
    "use strict";

    init_dist12();
    init_computer_use_tool_redacted();
  }
});
var init_str_replace_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/str_replace_tool_redacted.js"() {
    "use strict";

    init_dist12();
  }
});
var init_tmux_session_service_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/tmux_session_service_redacted.js"() {
    "use strict";

    init_dist12();
    init_pty_host_service_redacted();
  }
});
var init_redacted_index = __esm({
  "../redacted-protos/dist/generated/agent/v1/redacted_index.js"() {
    "use strict";

    init_utils_redacted();
    init_ai_attribution_tool_redacted();
    init_apply_agent_diff_tool_redacted();
    init_ask_question_tool_redacted();
    init_await_tool_redacted();
    init_blame_by_file_path_tool_redacted();
    init_cloud_canvas_tool_redacted();
    init_communicate_update_tool_redacted();
    init_computer_use_tool_redacted();
    init_connect_scm_tool_redacted();
    init_coordinator_tools_redacted();
    init_todo_tool_redacted();
    init_create_plan_tool_redacted();
    init_delete_exec_redacted();
    init_delete_tool_redacted();
    init_edit_pr_labels_tool_redacted();
    init_edit_tool_redacted();
    init_fetch_cloud_agent_data_tool_redacted();
    init_fetch_exec_redacted();
    init_fetch_tool_redacted();
    init_generate_image_tool_redacted();
    init_generate_video_tool_redacted();
    init_get_mcp_tools_tool_redacted();
    init_get_pr_code_tour_tool_redacted();
    init_glob_tool_redacted();
    init_goal_tool_redacted();
    init_sandbox_redacted();
    init_grep_exec_redacted();
    init_grep_tool_redacted();
    init_hook_additional_context_redacted();
    init_ls_exec_redacted();
    init_ls_tool_redacted();
    init_mcp_redacted();
    init_mcp_auth_tool_redacted();
    init_mcp_exec_redacted();
    init_mcp_resource_tool_redacted();
    init_mcp_tool_redacted();
    init_pi_common_redacted();
    init_pi_bash_tool_redacted();
    init_pi_edit_tool_redacted();
    init_pi_find_tool_redacted();
    init_pi_grep_tool_redacted();
    init_pi_ls_tool_redacted();
    init_pi_read_tool_redacted();
    init_pi_write_tool_redacted();
    init_pr_management_tool_redacted();
    init_diagnostics_exec_redacted();
    init_read_lints_tool_redacted();
    init_cursor_rules_redacted();
    init_read_tool_redacted();
    init_record_ci_investigation_findings_tool_redacted();
    init_record_screen_exec_redacted();
    init_record_screen_tool_redacted();
    init_reflect_tool_redacted();
    init_replace_env_tool_redacted();
    init_report_bug_tool_redacted();
    init_report_bugfix_results_tool_redacted();
    init_agent_skills_redacted();
    init_cursor_packages_redacted();
    init_repo_redacted();
    init_subagents_redacted();
    init_system_prompt_redacted();
    init_request_context_exec_redacted();
    init_requested_model_redacted();
    init_conversation_search_exec_redacted();
    init_search_conversations_tool_redacted();
    init_selected_context_redacted();
    init_semsearch_tool_redacted();
    init_send_final_summary_tool_redacted();
    init_send_message_tool_redacted();
    init_send_to_user_tool_redacted();
    init_setup_vm_environment_tool_redacted();
    init_shell_exec_redacted();
    init_shell_tool_redacted();
    init_start_grind_execution_tool_redacted();
    init_start_grind_planning_tool_redacted();
    init_switch_mode_tool_redacted();
    init_update_pr_code_tour_tool_redacted();
    init_web_fetch_tool_redacted();
    init_web_search_tool_redacted();
    init_background_shell_exec_redacted();
    init_write_shell_stdin_tool_redacted();
    init_x_search_tool_redacted();
    init_agent_redacted();
    init_agent_host_agent_store_redacted();
    init_agent_host_plugins_redacted();
    init_canvas_diagnostics_exec_redacted();
    init_agent_store_conflict_exec_redacted();
    init_hooks_redacted();
    init_mcp_allowlist_precheck_exec_redacted();
    init_pi_bash_exec_redacted();
    init_pi_edit_exec_redacted();
    init_pi_find_exec_redacted();
    init_pi_grep_exec_redacted();
    init_pi_ls_exec_redacted();
    init_pi_read_exec_redacted();
    init_pi_write_exec_redacted();
    init_read_exec_redacted();
    init_shell_allowlist_precheck_exec_redacted();
    init_smart_mode_classifier_exec_redacted();
    init_subagent_exec_redacted();
    init_web_fetch_allowlist_precheck_exec_redacted();
    init_write_exec_redacted();
    init_exec_redacted();
    init_agent_host_surface_redacted();
    init_agent_host_redacted();
    init_kv_redacted();
    init_agent_service_redacted();
    init_agent_websocket_redacted();
    init_control_service_redacted();
    init_exec_service_redacted();
    init_private_worker_api_redacted();
    init_private_worker_bridge_external_redacted();
    init_pty_host_service_redacted();
    init_recording_data_redacted();
    init_str_replace_tool_redacted();
    init_tmux_session_service_redacted();
  }
});
function isRedactedExecServerMessage(message) {
  return "id" in message;
}
function isRedactedExecClientMessage(message) {
  return "id" in message;
}
var init_type_guards = __esm({
  "../redacted-protos/dist/type-guards.js"() {
    "use strict";
  }
});
var init_agent_v1 = __esm({
  "../redacted-protos/dist/agent-v1.js"() {
    "use strict";

    init_redacted_index();
    init_type_guards();
  }
});
function toUnredactedInteractionListener(delegate, privacyMode) {
  return {
    async sendUpdate(ctx, update) {
      await delegate.sendUpdate(ctx, toRedactedInteractionUpdate(update, privacyMode));
    },
    async query(ctx, query) {
      const redactedResponse = await delegate.query(ctx, toRedactedInteractionQuery(query, privacyMode));
      return fromRedactedInteractionResponse(redactedResponse, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    },
    enqueuePostTurnEndedWork: delegate.enqueuePostTurnEndedWork ? work => delegate.enqueuePostTurnEndedWork(work) : void 0,
    flushPostTurnEndedWork: delegate.flushPostTurnEndedWork ? ctx => delegate.flushPostTurnEndedWork(ctx) : void 0
  };
}
function toRedactedInteractionListener(delegate, privacyMode) {
  return {
    async sendUpdate(ctx, update) {
      await delegate.sendUpdate(ctx, fromRedactedInteractionUpdate(update, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
    },
    async query(ctx, query) {
      const response = await delegate.query(ctx, fromRedactedInteractionQuery(query, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
      return toRedactedInteractionResponse(response, privacyMode);
    },
    enqueuePostTurnEndedWork: delegate.enqueuePostTurnEndedWork ? work => delegate.enqueuePostTurnEndedWork(work) : void 0,
    flushPostTurnEndedWork: delegate.flushPostTurnEndedWork ? ctx => delegate.flushPostTurnEndedWork(ctx) : void 0
  };
}
var init_redacted_interaction_listener = __esm({
  "../agent-core/dist/redacted-interaction-listener.js"() {
    "use strict";

    init_agent_v1();
    init_dist12();
  }
});
function toRedactedContextInjectionStateValue(privacyMode, state) {
  const _privacyMode = privacyMode;
  switch (state.kind) {
    case "queued":
      return {
        _privacyMode,
        state: {
          case: "queued",
          value: {
            _privacyMode
          }
        }
      };
    case "delivered":
      return {
        _privacyMode,
        state: {
          case: "delivered",
          value: {
            _privacyMode,
            step: state.step,
            deliveryBatchId: state.deliveryBatchId,
            deliveredAtMs: BigInt(state.deliveredAtMs)
          }
        }
      };
    case "queued_for_next_turn":
      return {
        _privacyMode,
        state: {
          case: "queuedForNextTurn",
          value: {
            _privacyMode
          }
        }
      };
    case "cancelled":
      return {
        _privacyMode,
        state: {
          case: "cancelled",
          value: {
            _privacyMode
          }
        }
      };
    case "rejected":
      return {
        _privacyMode,
        state: {
          case: "rejected",
          value: {
            _privacyMode,
            reason: state.reason
          }
        }
      };
  }
}
var RedactedUpdates;