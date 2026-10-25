var init_ai_attribution_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/ai_attribution_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb();
    init_compact();
    __protoPackage47 = "agent.v1.";
    __protoMessage347 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage47;
      }
    };
    AiAttributionArgs = class _AiAttributionArgs extends __protoMessage347 {
      constructor(data) {
        super();
        this.filePaths = [];
        this.commitHashes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiAttributionArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiAttributionArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiAttributionArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiAttributionArgs, a, b2);
      }
      static $() {
        return ["AiAttributionArgs|5 file_paths 9*|2 start_line 5?|3 end_line 5?|6 commit_hashes 9*|7 output_mode 9?|9 max_commits 5?|10 include_line_ranges 8?"];
      }
    };
    AiAttributionResult = class _AiAttributionResult extends __protoMessage347 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiAttributionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiAttributionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiAttributionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiAttributionResult, a, b2);
      }
      static $() {
        return ["AiAttributionResult|1 success #0 result|2 error #1 result", AiAttributionSuccess, AiAttributionError];
      }
    };
    AiAttributionSuccess = class _AiAttributionSuccess extends __protoMessage347 {
      constructor(data) {
        super();
        this.attributionText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiAttributionSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiAttributionSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiAttributionSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiAttributionSuccess, a, b2);
      }
      static $() {
        return ["AiAttributionSuccess|1 attribution_text 9|2 output_location #0?", OutputLocation];
      }
    };
    AiAttributionError = class _AiAttributionError extends __protoMessage347 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiAttributionError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiAttributionError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiAttributionError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiAttributionError, a, b2);
      }
      static $() {
        return ["AiAttributionError|1 error 9"];
      }
    };
    AiAttributionToolCall = class _AiAttributionToolCall extends __protoMessage347 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiAttributionToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiAttributionToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiAttributionToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiAttributionToolCall, a, b2);
      }
      static $() {
        return ["AiAttributionToolCall|1 args #0|2 result #1", AiAttributionArgs, AiAttributionResult];
      }
    };
  }
});
var __protoPackage48, __protoMessage348, MergePrMode, MergePrMethod, PullRequestStatus, PrManagementArgs, CreatePrAction, UpdatePrAction, PostCommentAction, ResolveCommentAction, GetCiStatusAction, SetPrStatusAction, MergePrAction, PrManagementResult, PrManagementSuccess, PrManagementError, PrManagementRejected, PrManagementRegistered, PrManagementNeedsConfirmation, PrManagementToolCall, PrManagementRequestQuery;
var init_pr_management_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/pr_management_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage48 = "agent.v1.";
    __protoMessage348 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage48;
      }
    };
    MergePrMode = enumType2(proto3, __protoPackage48, "MergePrMode", [[0, "UNSPECIFIED"], [1, "MERGE"], [2, "AUTO"], [3, "DISABLE_AUTO"]], 1);
    MergePrMethod = enumType2(proto3, __protoPackage48, "MergePrMethod", [[0, "UNSPECIFIED"], [1, "MERGE"], [2, "SQUASH"]], 1);
    PullRequestStatus = enumType2(proto3, __protoPackage48, "PullRequestStatus", [[0, "UNSPECIFIED"], [1, "OPEN"], [2, "CLOSED"]], 1);
    PrManagementArgs = class _PrManagementArgs extends __protoMessage348 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementArgs, a, b2);
      }
      static $() {
        return ["PrManagementArgs|1 tool_call_id 9|2 create_pr #0 action|3 update_pr #1 action|4 post_comment #2 action|5 resolve_comment #3 action|6 get_ci_status #4 action|7 set_pr_status #5 action|8 merge_pr #6 action", CreatePrAction, UpdatePrAction, PostCommentAction, ResolveCommentAction, GetCiStatusAction, SetPrStatusAction, MergePrAction];
      }
    };
    CreatePrAction = class _CreatePrAction extends __protoMessage348 {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.branchName = "";
        this.addLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePrAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePrAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePrAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePrAction, a, b2);
      }
      static $() {
        return ["CreatePrAction|1 title 9|2 body 9|3 base_branch 9?|4 draft 8?|5 branch_name 9|6 add_labels 9*|7 repo_url 9?|8 skip_branch_prefix_check 8?|9 stack_on_pr_number 3?"];
      }
    };
    UpdatePrAction = class _UpdatePrAction extends __protoMessage348 {
      constructor(data) {
        super();
        this.addLabels = [];
        this.removeLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrAction, a, b2);
      }
      static $() {
        return ["UpdatePrAction|1 pr_url 9?|2 title 9?|3 body 9?|4 base_branch 9?|5 branch_name 9?|6 add_labels 9*|7 remove_labels 9*|8 repo_url 9?|9 stack_on_pr_number 3?|10 clear_stack 8?|11 draft 8?"];
      }
    };
    PostCommentAction = class _PostCommentAction extends __protoMessage348 {
      constructor(data) {
        super();
        this.body = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PostCommentAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PostCommentAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PostCommentAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PostCommentAction, a, b2);
      }
      static $() {
        return ["PostCommentAction|1 pr_url 9?|2 branch_name 9?|3 body 9|4 repo_url 9?|5 in_reply_to 3?|6 path 9?|7 line 5?|8 start_line 5?|9 side 9?|10 reply_to_reference 9?"];
      }
    };
    ResolveCommentAction = class _ResolveCommentAction extends __protoMessage348 {
      constructor(data) {
        super();
        this.commentId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveCommentAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveCommentAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveCommentAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveCommentAction, a, b2);
      }
      static $() {
        return ["ResolveCommentAction|1 pr_url 9?|2 branch_name 9?|3 comment_id 3|4 repo_url 9?|5 comment_reference 9?"];
      }
    };
    GetCiStatusAction = class _GetCiStatusAction extends __protoMessage348 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCiStatusAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCiStatusAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCiStatusAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCiStatusAction, a, b2);
      }
      static $() {
        return ["GetCiStatusAction|1 pr_url 9?|2 branch_name 9?|3 repo_url 9?"];
      }
    };
    SetPrStatusAction = class _SetPrStatusAction extends __protoMessage348 {
      constructor(data) {
        super();
        this.status = PullRequestStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetPrStatusAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetPrStatusAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetPrStatusAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPrStatusAction, a, b2);
      }
      static $() {
        return ["SetPrStatusAction|1 pr_url 9?|2 branch_name 9?|3 repo_url 9?|4 status #0", PullRequestStatus];
      }
    };
    MergePrAction = class _MergePrAction extends __protoMessage348 {
      constructor(data) {
        super();
        this.mode = MergePrMode.UNSPECIFIED;
        this.method = MergePrMethod.UNSPECIFIED;
        this.expectedMemberHeadShas = {};
        this.downstack = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergePrAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergePrAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergePrAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergePrAction, a, b2);
      }
      static $() {
        return ["MergePrAction|1 pr_url 9?|2 branch_name 9?|3 repo_url 9?|4 mode #0|5 method #1|6 expected_head_sha 9?|7 expected_member_head_shas 9,9|8 downstack 8", MergePrMode, MergePrMethod];
      }
    };
    PrManagementResult = class _PrManagementResult extends __protoMessage348 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementResult, a, b2);
      }
      static $() {
        return ["PrManagementResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 registered #3 result|5 needs_confirmation #4 result", PrManagementSuccess, PrManagementError, PrManagementRejected, PrManagementRegistered, PrManagementNeedsConfirmation];
      }
    };
    PrManagementSuccess = class _PrManagementSuccess extends __protoMessage348 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.prNumber = 0;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementSuccess, a, b2);
      }
      static $() {
        return ["PrManagementSuccess|1 pr_url 9|2 pr_number 5|3 message 9"];
      }
    };
    PrManagementError = class _PrManagementError extends __protoMessage348 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementError, a, b2);
      }
      static $() {
        return ["PrManagementError|1 error 9"];
      }
    };
    PrManagementRejected = class _PrManagementRejected extends __protoMessage348 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementRejected, a, b2);
      }
      static $() {
        return ["PrManagementRejected|1 reason 9"];
      }
    };
    PrManagementRegistered = class _PrManagementRegistered extends __protoMessage348 {
      constructor(data) {
        super();
        this.message = "";
        this.title = "";
        this.body = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementRegistered().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementRegistered().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementRegistered().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementRegistered, a, b2);
      }
      static $() {
        return ["PrManagementRegistered|1 message 9|2 title 9|3 body 9|4 base_branch 9?|5 draft 8?|6 branch_name 9"];
      }
    };
    PrManagementNeedsConfirmation = class _PrManagementNeedsConfirmation extends __protoMessage348 {
      constructor(data) {
        super();
        this.message = "";
        this.discoveredPrUrl = "";
        this.discoveredPrNumber = 0;
        this.discoveredPrTitle = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementNeedsConfirmation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementNeedsConfirmation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementNeedsConfirmation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementNeedsConfirmation, a, b2);
      }
      static $() {
        return ["PrManagementNeedsConfirmation|1 message 9|2 discovered_pr_url 9|3 discovered_pr_number 5|4 discovered_pr_title 9|5 branch_name 9"];
      }
    };
    PrManagementToolCall = class _PrManagementToolCall extends __protoMessage348 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementToolCall, a, b2);
      }
      static $() {
        return ["PrManagementToolCall|1 args #0|2 result #1", PrManagementArgs, PrManagementResult];
      }
    };
    PrManagementRequestQuery = class _PrManagementRequestQuery extends __protoMessage348 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementRequestQuery, a, b2);
      }
      static $() {
        return ["PrManagementRequestQuery|1 args #0", PrManagementArgs];
      }
    };
  }
});
var __protoPackage49, __protoMessage349, McpAuthArgs, McpAuthResult, McpAuthSuccess, McpAuthError, McpAuthRejected, McpAuthToolCall, McpAuthRequestQuery, McpAuthRequestResponse, McpAuthRequestResponse_Approved, McpAuthRequestResponse_Rejected;
var init_mcp_auth_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/mcp_auth_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage49 = "agent.v1.";
    __protoMessage349 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage49;
      }
    };
    McpAuthArgs = class _McpAuthArgs extends __protoMessage349 {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthArgs, a, b2);
      }
      static $() {
        return ["McpAuthArgs|1 server_identifier 9|2 tool_call_id 9"];
      }
    };
    McpAuthResult = class _McpAuthResult extends __protoMessage349 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthResult, a, b2);
      }
      static $() {
        return ["McpAuthResult|1 success #0 result|2 error #1 result|3 rejected #2 result", McpAuthSuccess, McpAuthError, McpAuthRejected];
      }
    };
    McpAuthSuccess = class _McpAuthSuccess extends __protoMessage349 {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthSuccess, a, b2);
      }
      static $() {
        return ["McpAuthSuccess|1 server_identifier 9"];
      }
    };
    McpAuthError = class _McpAuthError extends __protoMessage349 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthError, a, b2);
      }
      static $() {
        return ["McpAuthError|1 error 9"];
      }
    };
    McpAuthRejected = class _McpAuthRejected extends __protoMessage349 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRejected, a, b2);
      }
      static $() {
        return ["McpAuthRejected|1 reason 9"];
      }
    };
    McpAuthToolCall = class _McpAuthToolCall extends __protoMessage349 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthToolCall, a, b2);
      }
      static $() {
        return ["McpAuthToolCall|1 args #0|2 result #1", McpAuthArgs, McpAuthResult];
      }
    };
    McpAuthRequestQuery = class _McpAuthRequestQuery extends __protoMessage349 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestQuery, a, b2);
      }
      static $() {
        return ["McpAuthRequestQuery|1 args #0", McpAuthArgs];
      }
    };
    McpAuthRequestResponse = class _McpAuthRequestResponse extends __protoMessage349 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestResponse, a, b2);
      }
      static $() {
        return ["McpAuthRequestResponse|1 approved #0 result|2 rejected #1 result", McpAuthRequestResponse_Approved, McpAuthRequestResponse_Rejected];
      }
    };
    McpAuthRequestResponse_Approved = class _McpAuthRequestResponse_Approved extends __protoMessage349 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestResponse_Approved, a, b2);
      }
      static $() {
        return ["McpAuthRequestResponse.Approved"];
      }
    };
    McpAuthRequestResponse_Rejected = class _McpAuthRequestResponse_Rejected extends __protoMessage349 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestResponse_Rejected, a, b2);
      }
      static $() {
        return ["McpAuthRequestResponse.Rejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage50, __protoMessage350, AwaitArgs, AwaitTaskComplete, AwaitTaskStillRunning, AwaitError, AwaitSuccess, AwaitResult, AwaitToolCall;
var init_await_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/await_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage50 = "agent.v1.";
    __protoMessage350 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage50;
      }
    };
    AwaitArgs = class _AwaitArgs extends __protoMessage350 {
      constructor(data) {
        super();
        this.taskId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitArgs, a, b2);
      }
      static $() {
        return ["AwaitArgs|1 task_id 9|2 block_until_ms 13?|3 regex 9?"];
      }
    };
    AwaitTaskComplete = class _AwaitTaskComplete extends __protoMessage350 {
      constructor(data) {
        super();
        this.taskId = "";
        this.runtimeMs = protoInt64.zero;
        this.outputFilePath = "";
        this.outputLength = protoInt64.zero;
        this.regexRequested = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskComplete().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskComplete().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskComplete().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskComplete, a, b2);
      }
      static $() {
        return ["AwaitTaskComplete|1 task_id 9|2 runtime_ms 4|3 output_file_path 9|4 output_length 4|5 regex_requested 8|6 regex_match 9?|7 exit_code 17?|8 wake_reason 9?"];
      }
    };
    AwaitTaskStillRunning = class _AwaitTaskStillRunning extends __protoMessage350 {
      constructor(data) {
        super();
        this.taskId = "";
        this.runtimeMs = protoInt64.zero;
        this.outputFilePath = "";
        this.outputLength = protoInt64.zero;
        this.regexRequested = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskStillRunning().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskStillRunning().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskStillRunning().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskStillRunning, a, b2);
      }
      static $() {
        return ["AwaitTaskStillRunning|1 task_id 9|2 runtime_ms 4|3 output_file_path 9|4 output_length 4|5 regex_requested 8|6 regex_match 9?|7 wake_reason 9?"];
      }
    };
    AwaitError = class _AwaitError extends __protoMessage350 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitError, a, b2);
      }
      static $() {
        return ["AwaitError|1 error 9"];
      }
    };
    AwaitSuccess = class _AwaitSuccess extends __protoMessage350 {
      constructor(data) {
        super();
        this.awaitResult = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitSuccess, a, b2);
      }
      static $() {
        return ["AwaitSuccess|1 complete #0 await_result|2 still_running #1 await_result", AwaitTaskComplete, AwaitTaskStillRunning];
      }
    };
    AwaitResult = class _AwaitResult extends __protoMessage350 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitResult, a, b2);
      }
      static $() {
        return ["AwaitResult|1 complete #0 result|2 still_running #1 result|3 error #2 result|4 success #3 result", AwaitTaskComplete, AwaitTaskStillRunning, AwaitError, AwaitSuccess];
      }
    };
    AwaitToolCall = class _AwaitToolCall extends __protoMessage350 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitToolCall, a, b2);
      }
      static $() {
        return ["AwaitToolCall|1 args #0|2 result #1", AwaitArgs, AwaitResult];
      }
    };
  }
});
var __protoPackage51, __protoMessage351, BlameByFilePathArgs, BlameByFilePathSuccess, BlameByFilePathError, BlameByFilePathResult, BlameByFilePathToolCall;