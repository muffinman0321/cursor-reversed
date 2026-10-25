var init_pi_edit_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_edit_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage65 = "agent.v1.";
    __protoMessage365 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage65;
      }
    };
    PiEditReplacement = class _PiEditReplacement extends __protoMessage365 {
      constructor(data) {
        super();
        this.oldText = "";
        this.newText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditReplacement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditReplacement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditReplacement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditReplacement, a, b2);
      }
      static $() {
        return ["PiEditReplacement|1 old_text 9|2 new_text 9"];
      }
    };
    PiEditToolCall = class _PiEditToolCall extends __protoMessage365 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditToolCall, a, b2);
      }
      static $() {
        return ["PiEditToolCall|1 args #0|2 result #1", PiEditToolArgs, PiEditToolResult];
      }
    };
    PiEditToolArgs = class _PiEditToolArgs extends __protoMessage365 {
      constructor(data) {
        super();
        this.path = "";
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditToolArgs, a, b2);
      }
      static $() {
        return ["PiEditToolArgs|1 path 9|2 edits #0*", PiEditReplacement];
      }
    };
    PiEditToolResult = class _PiEditToolResult extends __protoMessage365 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditToolResult, a, b2);
      }
      static $() {
        return ["PiEditToolResult|1 success #0 result|2 error #1 result|3 rejected #2 result", PiEditToolSuccess, PiEditToolError, PiEditToolRejected];
      }
    };
    PiEditToolSuccess = class _PiEditToolSuccess extends __protoMessage365 {
      constructor(data) {
        super();
        this.output = "";
        this.diff = "";
        this.patch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditToolSuccess, a, b2);
      }
      static $() {
        return ["PiEditToolSuccess|1 output 9|2 diff 9|3 patch 9|4 first_changed_line 13?"];
      }
    };
    PiEditToolError = class _PiEditToolError extends __protoMessage365 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditToolError, a, b2);
      }
      static $() {
        return ["PiEditToolError|1 error 9"];
      }
    };
    PiEditToolRejected = class _PiEditToolRejected extends __protoMessage365 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditToolRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditToolRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditToolRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditToolRejected, a, b2);
      }
      static $() {
        return ["PiEditToolRejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage66, __protoMessage366, PiWriteToolCall, PiWriteToolArgs, PiWriteToolResult, PiWriteToolSuccess, PiWriteToolError, PiWriteToolRejected;
var init_pi_write_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_write_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage66 = "agent.v1.";
    __protoMessage366 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage66;
      }
    };
    PiWriteToolCall = class _PiWriteToolCall extends __protoMessage366 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolCall, a, b2);
      }
      static $() {
        return ["PiWriteToolCall|1 args #0|2 result #1", PiWriteToolArgs, PiWriteToolResult];
      }
    };
    PiWriteToolArgs = class _PiWriteToolArgs extends __protoMessage366 {
      constructor(data) {
        super();
        this.path = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolArgs, a, b2);
      }
      static $() {
        return ["PiWriteToolArgs|1 path 9|2 content 9"];
      }
    };
    PiWriteToolResult = class _PiWriteToolResult extends __protoMessage366 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolResult, a, b2);
      }
      static $() {
        return ["PiWriteToolResult|1 success #0 result|2 error #1 result|3 rejected #2 result", PiWriteToolSuccess, PiWriteToolError, PiWriteToolRejected];
      }
    };
    PiWriteToolSuccess = class _PiWriteToolSuccess extends __protoMessage366 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolSuccess, a, b2);
      }
      static $() {
        return ["PiWriteToolSuccess|1 output 9"];
      }
    };
    PiWriteToolError = class _PiWriteToolError extends __protoMessage366 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolError, a, b2);
      }
      static $() {
        return ["PiWriteToolError|1 error 9"];
      }
    };
    PiWriteToolRejected = class _PiWriteToolRejected extends __protoMessage366 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolRejected, a, b2);
      }
      static $() {
        return ["PiWriteToolRejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage67, __protoMessage367, PiGrepToolCall, PiGrepToolArgs, PiGrepToolResult, PiGrepToolSuccess, PiGrepToolError;
var init_pi_grep_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_grep_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage67 = "agent.v1.";
    __protoMessage367 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage67;
      }
    };
    PiGrepToolCall = class _PiGrepToolCall extends __protoMessage367 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepToolCall, a, b2);
      }
      static $() {
        return ["PiGrepToolCall|1 args #0|2 result #1", PiGrepToolArgs, PiGrepToolResult];
      }
    };
    PiGrepToolArgs = class _PiGrepToolArgs extends __protoMessage367 {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepToolArgs, a, b2);
      }
      static $() {
        return ["PiGrepToolArgs|1 pattern 9|2 path 9?|3 glob 9?|4 ignore_case 8?|5 literal 8?|6 context 5?|7 limit 5?"];
      }
    };
    PiGrepToolResult = class _PiGrepToolResult extends __protoMessage367 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepToolResult, a, b2);
      }
      static $() {
        return ["PiGrepToolResult|1 success #0 result|2 error #1 result", PiGrepToolSuccess, PiGrepToolError];
      }
    };
    PiGrepToolSuccess = class _PiGrepToolSuccess extends __protoMessage367 {
      constructor(data) {
        super();
        this.output = "";
        this.linesTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepToolSuccess, a, b2);
      }
      static $() {
        return ["PiGrepToolSuccess|1 output 9|2 truncation #0?|3 match_limit_reached 13?|4 lines_truncated 8", PiTruncation];
      }
    };
    PiGrepToolError = class _PiGrepToolError extends __protoMessage367 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiGrepToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiGrepToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiGrepToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiGrepToolError, a, b2);
      }
      static $() {
        return ["PiGrepToolError|1 error 9"];
      }
    };
  }
});
var __protoPackage68, __protoMessage368, PiFindToolCall, PiFindToolArgs, PiFindToolResult, PiFindToolSuccess, PiFindToolError;
var init_pi_find_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_find_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage68 = "agent.v1.";
    __protoMessage368 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage68;
      }
    };
    PiFindToolCall = class _PiFindToolCall extends __protoMessage368 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindToolCall, a, b2);
      }
      static $() {
        return ["PiFindToolCall|1 args #0|2 result #1", PiFindToolArgs, PiFindToolResult];
      }
    };
    PiFindToolArgs = class _PiFindToolArgs extends __protoMessage368 {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindToolArgs, a, b2);
      }
      static $() {
        return ["PiFindToolArgs|1 pattern 9|2 path 9?|3 limit 5?"];
      }
    };
    PiFindToolResult = class _PiFindToolResult extends __protoMessage368 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindToolResult, a, b2);
      }
      static $() {
        return ["PiFindToolResult|1 success #0 result|2 error #1 result", PiFindToolSuccess, PiFindToolError];
      }
    };
    PiFindToolSuccess = class _PiFindToolSuccess extends __protoMessage368 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindToolSuccess, a, b2);
      }
      static $() {
        return ["PiFindToolSuccess|1 output 9|2 truncation #0?|3 result_limit_reached 13?", PiTruncation];
      }
    };
    PiFindToolError = class _PiFindToolError extends __protoMessage368 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiFindToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiFindToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiFindToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiFindToolError, a, b2);
      }
      static $() {
        return ["PiFindToolError|1 error 9"];
      }
    };
  }
});
var __protoPackage69, __protoMessage369, PiLsToolCall, PiLsToolArgs, PiLsToolResult, PiLsToolSuccess, PiLsToolError;
var init_pi_ls_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_ls_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage69 = "agent.v1.";
    __protoMessage369 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage69;
      }
    };
    PiLsToolCall = class _PiLsToolCall extends __protoMessage369 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsToolCall, a, b2);
      }
      static $() {
        return ["PiLsToolCall|1 args #0|2 result #1", PiLsToolArgs, PiLsToolResult];
      }
    };
    PiLsToolArgs = class _PiLsToolArgs extends __protoMessage369 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsToolArgs, a, b2);
      }
      static $() {
        return ["PiLsToolArgs|1 path 9?|2 limit 5?"];
      }
    };
    PiLsToolResult = class _PiLsToolResult extends __protoMessage369 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsToolResult, a, b2);
      }
      static $() {
        return ["PiLsToolResult|1 success #0 result|2 error #1 result", PiLsToolSuccess, PiLsToolError];
      }
    };
    PiLsToolSuccess = class _PiLsToolSuccess extends __protoMessage369 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsToolSuccess, a, b2);
      }
      static $() {
        return ["PiLsToolSuccess|1 output 9|2 truncation #0?|3 entry_limit_reached 13?", PiTruncation];
      }
    };
    PiLsToolError = class _PiLsToolError extends __protoMessage369 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiLsToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiLsToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiLsToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiLsToolError, a, b2);
      }
      static $() {
        return ["PiLsToolError|1 error 9"];
      }
    };
  }
});
var __protoPackage70, __protoMessage370, ConnectScmArgs, ConnectScmGitlab, ConnectScmBitbucket, ConnectScmAzureDevops, ConnectScmGithub, ConnectScmGithubRepository, ConnectScmResult, ConnectScmSuccess, ConnectScmError, ConnectScmRejected, ConnectScmToolCall, ConnectScmRequestQuery, ConnectScmRequestResponse, ConnectScmRequestResponse_Approved, ConnectScmRequestResponse_Rejected, ConnectScmRequestResponse_Failed;