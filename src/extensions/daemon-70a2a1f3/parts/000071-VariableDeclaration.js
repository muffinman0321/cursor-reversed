var init_record_ci_investigation_findings_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/record_ci_investigation_findings_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage58 = "agent.v1.";
    __protoMessage358 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage58;
      }
    };
    RecordCiInvestigationFinding = class _RecordCiInvestigationFinding extends __protoMessage358 {
      constructor(data) {
        super();
        this.checkName = "";
        this.tldr = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFinding().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFinding().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFinding().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFinding, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationFinding|1 check_name 9|2 details_url 9?|3 tldr 9|4 root_cause 9?|5 failing_signal 9?|6 suggested_next_step 9?|7 diff_relation 9?|8 diff_relation_evidence 9?|9 flake_assessment 9?|10 flake_evidence 9?|11 rerun_available 8?|12 rerun_evidence 9?|13 recommended_action 9?|14 recommended_action_evidence 9?|15 confidence 9?"];
      }
    };
    RecordCiInvestigationOverall = class _RecordCiInvestigationOverall extends __protoMessage358 {
      constructor(data) {
        super();
        this.summary = "";
        this.themes = [];
        this.checkKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationOverall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationOverall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationOverall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationOverall, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationOverall|1 summary 9|2 themes 9*|3 recommended_action 9?|4 recommended_action_evidence 9?|5 check_keys 9*"];
      }
    };
    RecordCiInvestigationFindingsArgs = class _RecordCiInvestigationFindingsArgs extends __protoMessage358 {
      constructor(data) {
        super();
        this.findings = [];
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsArgs, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationFindingsArgs|1 findings #0*|2 overall #1?|3 tool_call_id 9", RecordCiInvestigationFinding, RecordCiInvestigationOverall];
      }
    };
    RecordCiInvestigationFindingsSuccess = class _RecordCiInvestigationFindingsSuccess extends __protoMessage358 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsSuccess, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationFindingsSuccess|1 message 9"];
      }
    };
    RecordCiInvestigationFindingsError = class _RecordCiInvestigationFindingsError extends __protoMessage358 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsError, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationFindingsError|1 error 9"];
      }
    };
    RecordCiInvestigationFindingsResult = class _RecordCiInvestigationFindingsResult extends __protoMessage358 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsResult, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationFindingsResult|1 success #0 result|2 error #1 result", RecordCiInvestigationFindingsSuccess, RecordCiInvestigationFindingsError];
      }
    };
    RecordCiInvestigationFindingsToolCall = class _RecordCiInvestigationFindingsToolCall extends __protoMessage358 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsToolCall, a, b2);
      }
      static $() {
        return ["RecordCiInvestigationFindingsToolCall|1 args #0|2 result #1", RecordCiInvestigationFindingsArgs, RecordCiInvestigationFindingsResult];
      }
    };
  }
});
var __protoPackage59, __protoMessage359, SendMessageText, SendMessageAttachment, SendMessageArgs, SendMessageSuccess, SendMessageError, SendMessageResult, SendMessageToolCall;
var init_send_message_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/send_message_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage59 = "agent.v1.";
    __protoMessage359 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage59;
      }
    };
    SendMessageText = class _SendMessageText extends __protoMessage359 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageText().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageText().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageText().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageText, a, b2);
      }
      static $() {
        return ["SendMessageText|1 content 9"];
      }
    };
    SendMessageAttachment = class _SendMessageAttachment extends __protoMessage359 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageAttachment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageAttachment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageAttachment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageAttachment, a, b2);
      }
      static $() {
        return ["SendMessageAttachment|1 url 9|2 alt 9?"];
      }
    };
    SendMessageArgs = class _SendMessageArgs extends __protoMessage359 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageArgs, a, b2);
      }
      static $() {
        return ["SendMessageArgs|1 text #0 message|2 attachment #1 message|3 reply_to 9?", SendMessageText, SendMessageAttachment];
      }
    };
    SendMessageSuccess = class _SendMessageSuccess extends __protoMessage359 {
      constructor(data) {
        super();
        this.timestamp = protoInt64.zero;
        this.messageId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageSuccess, a, b2);
      }
      static $() {
        return ["SendMessageSuccess|1 timestamp 4|2 message_id 9"];
      }
    };
    SendMessageError = class _SendMessageError extends __protoMessage359 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageError, a, b2);
      }
      static $() {
        return ["SendMessageError|1 error 9"];
      }
    };
    SendMessageResult = class _SendMessageResult extends __protoMessage359 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageResult, a, b2);
      }
      static $() {
        return ["SendMessageResult|1 success #0 result|2 error #1 result", SendMessageSuccess, SendMessageError];
      }
    };
    SendMessageToolCall = class _SendMessageToolCall extends __protoMessage359 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageToolCall, a, b2);
      }
      static $() {
        return ["SendMessageToolCall|1 args #0|2 result #1", SendMessageArgs, SendMessageResult];
      }
    };
  }
});
var __protoPackage60, __protoMessage360, FetchCloudAgentDataArgs, FetchCloudAgentDataResult, FetchCloudAgentDataSuccess, FetchCloudAgentDataError, FetchCloudAgentDataToolCall;
var init_fetch_cloud_agent_data_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/fetch_cloud_agent_data_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage60 = "agent.v1.";
    __protoMessage360 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage60;
      }
    };
    FetchCloudAgentDataArgs = class _FetchCloudAgentDataArgs extends __protoMessage360 {
      constructor(data) {
        super();
        this.bcIds = [];
        this.sources = [];
        this.statuses = [];
        this.includeTeamWide = false;
        this.includeArchived = false;
        this.includeTranscript = false;
        this.activeSince = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataArgs, a, b2);
      }
      static $() {
        return ["FetchCloudAgentDataArgs|4 bc_ids 9*|6 sources 9*|7 statuses 9*|8 include_team_wide 8|9 include_archived 8|10 limit 5?|12 include_transcript 8|13 active_since 9"];
      }
    };
    FetchCloudAgentDataResult = class _FetchCloudAgentDataResult extends __protoMessage360 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataResult, a, b2);
      }
      static $() {
        return ["FetchCloudAgentDataResult|1 success #0 result|2 error #1 result", FetchCloudAgentDataSuccess, FetchCloudAgentDataError];
      }
    };
    FetchCloudAgentDataSuccess = class _FetchCloudAgentDataSuccess extends __protoMessage360 {
      constructor(data) {
        super();
        this.summary = "";
        this.agentCount = 0;
        this.writtenPaths = [];
        this.unavailableBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataSuccess, a, b2);
      }
      static $() {
        return ["FetchCloudAgentDataSuccess|1 summary 9|2 agent_count 5|3 written_paths 9*|4 unavailable_bc_ids 9*"];
      }
    };
    FetchCloudAgentDataError = class _FetchCloudAgentDataError extends __protoMessage360 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataError, a, b2);
      }
      static $() {
        return ["FetchCloudAgentDataError|1 error 9"];
      }
    };
    FetchCloudAgentDataToolCall = class _FetchCloudAgentDataToolCall extends __protoMessage360 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataToolCall, a, b2);
      }
      static $() {
        return ["FetchCloudAgentDataToolCall|1 args #0|2 result #1", FetchCloudAgentDataArgs, FetchCloudAgentDataResult];
      }
    };
  }
});
var __protoPackage61, __protoMessage361, SendToUserArgs, SendToUserSuccess, SendToUserError, SendToUserResult, SendToUserToolCall;
var init_send_to_user_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/send_to_user_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage61 = "agent.v1.";
    __protoMessage361 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage61;
      }
    };
    SendToUserArgs = class _SendToUserArgs extends __protoMessage361 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserArgs, a, b2);
      }
      static $() {
        return ["SendToUserArgs|1 message 9"];
      }
    };
    SendToUserSuccess = class _SendToUserSuccess extends __protoMessage361 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserSuccess, a, b2);
      }
      static $() {
        return ["SendToUserSuccess"];
      }
    };
    SendToUserError = class _SendToUserError extends __protoMessage361 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserError, a, b2);
      }
      static $() {
        return ["SendToUserError|1 error 9"];
      }
    };
    SendToUserResult = class _SendToUserResult extends __protoMessage361 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserResult, a, b2);
      }
      static $() {
        return ["SendToUserResult|1 success #0 result|2 error #1 result", SendToUserSuccess, SendToUserError];
      }
    };
    SendToUserToolCall = class _SendToUserToolCall extends __protoMessage361 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserToolCall, a, b2);
      }
      static $() {
        return ["SendToUserToolCall|1 args #0|2 result #1", SendToUserArgs, SendToUserResult];
      }
    };
  }
});
var __protoPackage62, __protoMessage362, PiTruncation;
var init_pi_common_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_common_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage62 = "agent.v1.";
    __protoMessage362 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage62;
      }
    };
    PiTruncation = class _PiTruncation extends __protoMessage362 {
      constructor(data) {
        super();
        this.truncated = false;
        this.truncatedBy = "";
        this.totalLines = 0;
        this.outputLines = 0;
        this.outputBytes = 0;
        this.firstLineExceedsLimit = false;
        this.lastLinePartial = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiTruncation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiTruncation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiTruncation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiTruncation, a, b2);
      }
      static $() {
        return ["PiTruncation|1 truncated 8|2 truncated_by 9|3 total_lines 13|4 output_lines 13|5 output_bytes 13|6 max_lines 13?|7 max_bytes 13?|8 first_line_exceeds_limit 8|9 last_line_partial 8"];
      }
    };
  }
});
var __protoPackage63, __protoMessage363, PiReadToolCall, PiReadToolArgs, PiReadToolResult, PiReadToolSuccess, PiReadToolError;
var init_pi_read_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_read_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage63 = "agent.v1.";
    __protoMessage363 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage63;
      }
    };
    PiReadToolCall = class _PiReadToolCall extends __protoMessage363 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadToolCall, a, b2);
      }
      static $() {
        return ["PiReadToolCall|1 args #0|2 result #1", PiReadToolArgs, PiReadToolResult];
      }
    };
    PiReadToolArgs = class _PiReadToolArgs extends __protoMessage363 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadToolArgs, a, b2);
      }
      static $() {
        return ["PiReadToolArgs|1 path 9|2 offset 5?|3 limit 5?"];
      }
    };
    PiReadToolResult = class _PiReadToolResult extends __protoMessage363 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadToolResult, a, b2);
      }
      static $() {
        return ["PiReadToolResult|1 success #0 result|2 error #1 result", PiReadToolSuccess, PiReadToolError];
      }
    };
    PiReadToolSuccess = class _PiReadToolSuccess extends __protoMessage363 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadToolSuccess, a, b2);
      }
      static $() {
        return ["PiReadToolSuccess|1 output 9|2 truncation #0?", PiTruncation];
      }
    };
    PiReadToolError = class _PiReadToolError extends __protoMessage363 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadToolError, a, b2);
      }
      static $() {
        return ["PiReadToolError|1 error 9"];
      }
    };
  }
});
var __protoPackage64, __protoMessage364, PiBashToolCall, PiBashToolArgs, PiBashToolResult, PiBashToolSuccess, PiBashToolError;
var init_pi_bash_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_bash_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage64 = "agent.v1.";
    __protoMessage364 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage64;
      }
    };
    PiBashToolCall = class _PiBashToolCall extends __protoMessage364 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolCall, a, b2);
      }
      static $() {
        return ["PiBashToolCall|1 args #0|2 result #1", PiBashToolArgs, PiBashToolResult];
      }
    };
    PiBashToolArgs = class _PiBashToolArgs extends __protoMessage364 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolArgs, a, b2);
      }
      static $() {
        return ["PiBashToolArgs|1 command 9|2 timeout 1?"];
      }
    };
    PiBashToolResult = class _PiBashToolResult extends __protoMessage364 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolResult, a, b2);
      }
      static $() {
        return ["PiBashToolResult|1 success #0 result|2 error #1 result", PiBashToolSuccess, PiBashToolError];
      }
    };
    PiBashToolSuccess = class _PiBashToolSuccess extends __protoMessage364 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolSuccess, a, b2);
      }
      static $() {
        return ["PiBashToolSuccess|1 output 9|2 truncation #0?|3 full_output_path 9?", PiTruncation];
      }
    };
    PiBashToolError = class _PiBashToolError extends __protoMessage364 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolError, a, b2);
      }
      static $() {
        return ["PiBashToolError|1 error 9|2 truncation #0?|3 full_output_path 9?", PiTruncation];
      }
    };
  }
});
var __protoPackage65, __protoMessage365, PiEditReplacement, PiEditToolCall, PiEditToolArgs, PiEditToolResult, PiEditToolSuccess, PiEditToolError, PiEditToolRejected;