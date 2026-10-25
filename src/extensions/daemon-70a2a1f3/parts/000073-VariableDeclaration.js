var init_connect_scm_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/connect_scm_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage70 = "agent.v1.";
    __protoMessage370 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage70;
      }
    };
    ConnectScmArgs = class _ConnectScmArgs extends __protoMessage370 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.target = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmArgs, a, b2);
      }
      static $() {
        return ["ConnectScmArgs|1 tool_call_id 9|2 github #0 target|3 gitlab #1 target|4 bitbucket #2 target|5 azure_devops #3 target|6 reconnect 8?|7 repo_url 9?|8 instance_host 9?", ConnectScmGithub, ConnectScmGitlab, ConnectScmBitbucket, ConnectScmAzureDevops];
      }
    };
    ConnectScmGitlab = class _ConnectScmGitlab extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGitlab().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGitlab().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGitlab().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGitlab, a, b2);
      }
      static $() {
        return ["ConnectScmGitlab|1 instance_id 9?"];
      }
    };
    ConnectScmBitbucket = class _ConnectScmBitbucket extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmBitbucket().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmBitbucket().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmBitbucket().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmBitbucket, a, b2);
      }
      static $() {
        return ["ConnectScmBitbucket|1 instance_id 9?"];
      }
    };
    ConnectScmAzureDevops = class _ConnectScmAzureDevops extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmAzureDevops().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmAzureDevops().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmAzureDevops().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmAzureDevops, a, b2);
      }
      static $() {
        return ["ConnectScmAzureDevops"];
      }
    };
    ConnectScmGithub = class _ConnectScmGithub extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithub().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithub().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithub().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithub, a, b2);
      }
      static $() {
        return ["ConnectScmGithub|1 repository #0|2 ghe_application 9?", ConnectScmGithubRepository];
      }
    };
    ConnectScmGithubRepository = class _ConnectScmGithubRepository extends __protoMessage370 {
      constructor(data) {
        super();
        this.owner = "";
        this.repo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithubRepository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithubRepository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithubRepository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithubRepository, a, b2);
      }
      static $() {
        return ["ConnectScmGithubRepository|1 owner 9|2 repo 9"];
      }
    };
    ConnectScmResult = class _ConnectScmResult extends __protoMessage370 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmResult, a, b2);
      }
      static $() {
        return ["ConnectScmResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 scm_target 9?", ConnectScmSuccess, ConnectScmError, ConnectScmRejected];
      }
    };
    ConnectScmSuccess = class _ConnectScmSuccess extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmSuccess, a, b2);
      }
      static $() {
        return ["ConnectScmSuccess"];
      }
    };
    ConnectScmError = class _ConnectScmError extends __protoMessage370 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmError, a, b2);
      }
      static $() {
        return ["ConnectScmError|1 error 9"];
      }
    };
    ConnectScmRejected = class _ConnectScmRejected extends __protoMessage370 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRejected, a, b2);
      }
      static $() {
        return ["ConnectScmRejected|1 reason 9"];
      }
    };
    ConnectScmToolCall = class _ConnectScmToolCall extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmToolCall, a, b2);
      }
      static $() {
        return ["ConnectScmToolCall|1 args #0|2 result #1", ConnectScmArgs, ConnectScmResult];
      }
    };
    ConnectScmRequestQuery = class _ConnectScmRequestQuery extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestQuery, a, b2);
      }
      static $() {
        return ["ConnectScmRequestQuery|1 args #0", ConnectScmArgs];
      }
    };
    ConnectScmRequestResponse = class _ConnectScmRequestResponse extends __protoMessage370 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse, a, b2);
      }
      static $() {
        return ["ConnectScmRequestResponse|1 approved #0 result|2 rejected #1 result|3 failed #2 result", ConnectScmRequestResponse_Approved, ConnectScmRequestResponse_Rejected, ConnectScmRequestResponse_Failed];
      }
    };
    ConnectScmRequestResponse_Approved = class _ConnectScmRequestResponse_Approved extends __protoMessage370 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse_Approved, a, b2);
      }
      static $() {
        return ["ConnectScmRequestResponse.Approved|1 scm_target 9?"];
      }
    };
    ConnectScmRequestResponse_Rejected = class _ConnectScmRequestResponse_Rejected extends __protoMessage370 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse_Rejected, a, b2);
      }
      static $() {
        return ["ConnectScmRequestResponse.Rejected|1 reason 9|2 recorded_args #0?", ConnectScmArgs];
      }
    };
    ConnectScmRequestResponse_Failed = class _ConnectScmRequestResponse_Failed extends __protoMessage370 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse_Failed().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse_Failed().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse_Failed().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse_Failed, a, b2);
      }
      static $() {
        return ["ConnectScmRequestResponse.Failed|1 error 9"];
      }
    };
  }
});
var __protoPackage71, __protoMessage371, ConversationSearchSource, ConversationSearchArgs, ConversationSearchResult, ConversationSearchSuccess, ConversationSearchHit, ConversationSearchError;
var init_conversation_search_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/conversation_search_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage71 = "agent.v1.";
    __protoMessage371 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage71;
      }
    };
    ConversationSearchSource = enumType2(proto3, __protoPackage71, "ConversationSearchSource", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD_CACHE"]], 1);
    ConversationSearchArgs = class _ConversationSearchArgs extends __protoMessage371 {
      constructor(data) {
        super();
        this.query = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchArgs, a, b2);
      }
      static $() {
        return ["ConversationSearchArgs|1 query 9|2 tool_call_id 9|3 limit 5?"];
      }
    };
    ConversationSearchResult = class _ConversationSearchResult extends __protoMessage371 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchResult, a, b2);
      }
      static $() {
        return ["ConversationSearchResult|1 success #0 result|2 error #1 result", ConversationSearchSuccess, ConversationSearchError];
      }
    };
    ConversationSearchSuccess = class _ConversationSearchSuccess extends __protoMessage371 {
      constructor(data) {
        super();
        this.hits = [];
        this.truncated = false;
        this.partial = false;
        this.rebuilding = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchSuccess, a, b2);
      }
      static $() {
        return ["ConversationSearchSuccess|1 hits #0*|2 truncated 8|3 partial 8|4 rebuilding 8", ConversationSearchHit];
      }
    };
    ConversationSearchHit = class _ConversationSearchHit extends __protoMessage371 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.title = "";
        this.source = ConversationSearchSource.UNSPECIFIED;
        this.updatedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchHit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchHit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchHit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchHit, a, b2);
      }
      static $() {
        return ["ConversationSearchHit|1 conversation_id 9|2 title 9|3 source #0|4 updated_at_ms 3|5 snippet 9?", ConversationSearchSource];
      }
    };
    ConversationSearchError = class _ConversationSearchError extends __protoMessage371 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchError, a, b2);
      }
      static $() {
        return ["ConversationSearchError|1 error 9"];
      }
    };
  }
});
var __protoPackage72, __protoMessage372, SearchConversationsToolCall;
var init_search_conversations_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/search_conversations_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_conversation_search_exec_pb();
    init_compact();
    __protoPackage72 = "agent.v1.";
    __protoMessage372 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage72;
      }
    };
    SearchConversationsToolCall = class _SearchConversationsToolCall extends __protoMessage372 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchConversationsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchConversationsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchConversationsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchConversationsToolCall, a, b2);
      }
      static $() {
        return ["SearchConversationsToolCall|1 args #0|2 result #1", ConversationSearchArgs, ConversationSearchResult];
      }
    };
  }
});
var __protoPackage73, __protoMessage373, GoalStatus, CreateGoalArgs, CreateGoalSuccess, GoalError, CreateGoalResult, CreateGoalToolCall, UpdateGoalArgs, UpdateGoalSuccess, UpdateGoalResult, UpdateGoalToolCall;
var init_goal_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/goal_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage73 = "agent.v1.";
    __protoMessage373 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage73;
      }
    };
    GoalStatus = enumType2(proto3, __protoPackage73, "GoalStatus", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PAUSED"], [3, "COMPLETE"], [4, "CLEARED"]], 1);
    CreateGoalArgs = class _CreateGoalArgs extends __protoMessage373 {
      constructor(data) {
        super();
        this.objective = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGoalArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGoalArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGoalArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGoalArgs, a, b2);
      }
      static $() {
        return ["CreateGoalArgs|1 objective 9"];
      }
    };
    CreateGoalSuccess = class _CreateGoalSuccess extends __protoMessage373 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGoalSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGoalSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGoalSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGoalSuccess, a, b2);
      }
      static $() {
        return ["CreateGoalSuccess"];
      }
    };
    GoalError = class _GoalError extends __protoMessage373 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GoalError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GoalError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GoalError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GoalError, a, b2);
      }
      static $() {
        return ["GoalError|1 error 9"];
      }
    };
    CreateGoalResult = class _CreateGoalResult extends __protoMessage373 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGoalResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGoalResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGoalResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGoalResult, a, b2);
      }
      static $() {
        return ["CreateGoalResult|1 success #0 result|2 error #1 result", CreateGoalSuccess, GoalError];
      }
    };
    CreateGoalToolCall = class _CreateGoalToolCall extends __protoMessage373 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGoalToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGoalToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGoalToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGoalToolCall, a, b2);
      }
      static $() {
        return ["CreateGoalToolCall|1 args #0|2 result #1", CreateGoalArgs, CreateGoalResult];
      }
    };
    UpdateGoalArgs = class _UpdateGoalArgs extends __protoMessage373 {
      constructor(data) {
        super();
        this.status = GoalStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGoalArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGoalArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGoalArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGoalArgs, a, b2);
      }
      static $() {
        return ["UpdateGoalArgs|1 status #0", GoalStatus];
      }
    };
    UpdateGoalSuccess = class _UpdateGoalSuccess extends __protoMessage373 {
      constructor(data) {
        super();
        this.status = GoalStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGoalSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGoalSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGoalSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGoalSuccess, a, b2);
      }
      static $() {
        return ["UpdateGoalSuccess|1 status #0", GoalStatus];
      }
    };
    UpdateGoalResult = class _UpdateGoalResult extends __protoMessage373 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGoalResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGoalResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGoalResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGoalResult, a, b2);
      }
      static $() {
        return ["UpdateGoalResult|1 success #0 result|2 error #1 result", UpdateGoalSuccess, GoalError];
      }
    };
    UpdateGoalToolCall = class _UpdateGoalToolCall extends __protoMessage373 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGoalToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGoalToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGoalToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGoalToolCall, a, b2);
      }
      static $() {
        return ["UpdateGoalToolCall|1 args #0|2 result #1", UpdateGoalArgs, UpdateGoalResult];
      }
    };
  }
});
var __protoPackage74, __protoMessage374, CreateAgentPlacementApprovalState, GetAgentStatusArgs, GetAgentStatusWorker, GetAgentStatusSuccess, GetAgentStatusError, GetAgentStatusResult, GetAgentStatusToolCall, SendToAgentArgs, SendToAgentSuccess, SendToAgentRecipient, SendToAgentRecipient_Kind, SendToAgentError, SendToAgentResult, SendToAgentToolCall, ReadAgentTranscriptArgs, ReadAgentTranscriptSuccess, ReadAgentTranscriptError, ReadAgentTranscriptResult, ReadAgentTranscriptToolCall, CreateAgentArgs, CreateAgentSuccess, CreateAgentError, CreateAgentResult, CreateAgentToolCall, StopAgentArgs, StopAgentSuccess, StopAgentError, StopAgentResult, StopAgentToolCall, TrackedTaskDocumentInput, TrackedTaskUrlInput, TrackedTaskLinkInput, TrackedTaskPrLinkView, TrackedTaskLinkView, TrackedTaskView, TrackedTaskStatusView, TrackedTaskMemberView, ListTrackedTasksArgs, ListTrackedTasksSuccess, ListTrackedTasksError, ListTrackedTasksResult, ListTrackedTasksToolCall, NewTrackedTask, CreateTrackedTasksArgs, TrackedTaskCreated, CreateTrackedTasksSuccess, CreateTrackedTasksError, CreateTrackedTasksResult, CreateTrackedTasksToolCall, TrackedTaskPosition, TrackedTaskUpdate, UpdateTrackedTasksArgs, TrackedTaskConflict, TrackedTaskUpdated, UpdateTrackedTasksSuccess, UpdateTrackedTasksError, UpdateTrackedTasksResult, UpdateTrackedTasksToolCall, DeleteTrackedTasksArgs, DeleteTrackedTasksSuccess, DeleteTrackedTasksError, DeleteTrackedTasksResult, DeleteTrackedTasksToolCall, TrackedTaskStatusInput, UpdateTrackedTaskStatusesArgs, UpdateTrackedTaskStatusesSuccess, UpdateTrackedTaskStatusesError, UpdateTrackedTaskStatusesResult, UpdateTrackedTaskStatusesToolCall;