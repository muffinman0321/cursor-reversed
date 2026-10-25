SendAgentHostActionRequest = class _SendAgentHostActionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendAgentHostActionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendAgentHostActionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendAgentHostActionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendAgentHostActionRequest, a, b2);
      }
      static $() {
        return ["SendAgentHostActionRequest|1 session_id 9|2 action #0|3 model_id 9?|4 model_details #1?|5 turn_options #2?|6 requested_model #3?|7 base_history #4?|8 request_context_decoration #5?|9 delivery #6?|10 replace_queued_turn_id 9?|11 client_instance_id 9?", ConversationAction, ModelDetails2, AgentHostTurnOptions, RequestedModel, ConversationStateStructure, RequestContextDecoration, AgentHostSendDelivery];
      }
    };
    RequestContextDecoration = class _RequestContextDecoration extends __protoMessage3124 {
      constructor(data) {
        super();
        this.disabledTeamRules = [];
        this.appendedRules = [];
        this.filteredBrowserMcpProviderIds = [];
        this.prefetchFileUris = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestContextDecoration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestContextDecoration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestContextDecoration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestContextDecoration, a, b2);
      }
      static $() {
        return ["RequestContextDecoration|1 smart_mode_classifier_auto_mode_enabled 8?|2 disabled_team_rules 9*|3 admin_command_denylist #0?|4 commit_attribution_message 9?|5 pr_attribution_message 9?|6 mounted_agent_stores #1?|7 web_search_enabled 8?|8 web_fetch_enabled 8?|9 read_lints_enabled 8?|10 search_conversations_enabled 8?|11 appended_rules #2*|12 filtered_browser_mcp_provider_ids 9*|13 git_repo_branch_ancestry #3?|14 admin_permissions_auto_run #4?|15 user_permissions_auto_run #4?|16 project_permissions_auto_run #4?|17 hooks_config #5?|18 hooks_additional_context 9?|19 debug_mode_config #6?|20 recently_added_plugin #7?|21 prefetch_file_uris 9*|22 sandbox_enabled 8?", StringListOverlay, MountedAgentStoreListOverlay, CursorRule, GitRepoBranchAncestry, PermissionsAutoRunInstructions, HooksConfigInfo, DebugModeConfig, RecentlyAddedPlugin];
      }
    };
    StringListOverlay = class _StringListOverlay extends __protoMessage3124 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StringListOverlay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StringListOverlay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StringListOverlay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StringListOverlay, a, b2);
      }
      static $() {
        return ["StringListOverlay|1 values 9*"];
      }
    };
    MountedAgentStoreListOverlay = class _MountedAgentStoreListOverlay extends __protoMessage3124 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MountedAgentStoreListOverlay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MountedAgentStoreListOverlay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MountedAgentStoreListOverlay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MountedAgentStoreListOverlay, a, b2);
      }
      static $() {
        return ["MountedAgentStoreListOverlay|1 values #0*", MountedAgentStore];
      }
    };
    GitRepoBranchAncestry = class _GitRepoBranchAncestry extends __protoMessage3124 {
      constructor(data) {
        super();
        this.repoPath = "";
        this.currentBranch = "";
        this.isAncestor = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GitRepoBranchAncestry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GitRepoBranchAncestry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GitRepoBranchAncestry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitRepoBranchAncestry, a, b2);
      }
      static $() {
        return ["GitRepoBranchAncestry|1 repo_path 9|2 current_branch 9|3 is_ancestor 8"];
      }
    };
    SendAgentHostMessageResponse = class _SendAgentHostMessageResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendAgentHostMessageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendAgentHostMessageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendAgentHostMessageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendAgentHostMessageResponse, a, b2);
      }
      static $() {
        return ["SendAgentHostMessageResponse|1 turn_id 9|2 delivered_as #0?", AgentHostSendDelivery];
      }
    };
    SendAgentHostActionResponse = class _SendAgentHostActionResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendAgentHostActionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendAgentHostActionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendAgentHostActionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendAgentHostActionResponse, a, b2);
      }
      static $() {
        return ["SendAgentHostActionResponse|1 turn_id 9|2 delivered_as #0?", AgentHostSendDelivery];
      }
    };
    DeleteAgentHostSessionRequest = class _DeleteAgentHostSessionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteAgentHostSessionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteAgentHostSessionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteAgentHostSessionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAgentHostSessionRequest, a, b2);
      }
      static $() {
        return ["DeleteAgentHostSessionRequest|1 session_id 9"];
      }
    };
    DeleteAgentHostSessionResponse = class _DeleteAgentHostSessionResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteAgentHostSessionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteAgentHostSessionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteAgentHostSessionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAgentHostSessionResponse, a, b2);
      }
      static $() {
        return ["DeleteAgentHostSessionResponse"];
      }
    };
    InterruptAgentHostTurnRequest = class _InterruptAgentHostTurnRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.turnId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterruptAgentHostTurnRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterruptAgentHostTurnRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterruptAgentHostTurnRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterruptAgentHostTurnRequest, a, b2);
      }
      static $() {
        return ["InterruptAgentHostTurnRequest|1 session_id 9|2 turn_id 9|3 reason 9?|4 session_tree 8?|5 initiated_by #0?", AgentHostTurnInterruptInitiator];
      }
    };
    InterruptAgentHostTurnResponse = class _InterruptAgentHostTurnResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.interrupted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterruptAgentHostTurnResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterruptAgentHostTurnResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterruptAgentHostTurnResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterruptAgentHostTurnResponse, a, b2);
      }
      static $() {
        return ["InterruptAgentHostTurnResponse|1 interrupted 8"];
      }
    };
    CancelQueuedAgentHostTurnRequest = class _CancelQueuedAgentHostTurnRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.turnId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelQueuedAgentHostTurnRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelQueuedAgentHostTurnRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelQueuedAgentHostTurnRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelQueuedAgentHostTurnRequest, a, b2);
      }
      static $() {
        return ["CancelQueuedAgentHostTurnRequest|1 session_id 9|2 turn_id 9|3 reason 9?|4 initiated_by #0?", AgentHostTurnInterruptInitiator];
      }
    };
    CancelQueuedAgentHostTurnResponse = class _CancelQueuedAgentHostTurnResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.cancelled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelQueuedAgentHostTurnResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelQueuedAgentHostTurnResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelQueuedAgentHostTurnResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelQueuedAgentHostTurnResponse, a, b2);
      }
      static $() {
        return ["CancelQueuedAgentHostTurnResponse|1 cancelled 8"];
      }
    };
    ReorderQueuedAgentHostTurnsRequest = class _ReorderQueuedAgentHostTurnsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.turnIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReorderQueuedAgentHostTurnsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReorderQueuedAgentHostTurnsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReorderQueuedAgentHostTurnsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReorderQueuedAgentHostTurnsRequest, a, b2);
      }
      static $() {
        return ["ReorderQueuedAgentHostTurnsRequest|1 session_id 9|2 turn_ids 9*"];
      }
    };
    ReorderQueuedAgentHostTurnsResponse = class _ReorderQueuedAgentHostTurnsResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReorderQueuedAgentHostTurnsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReorderQueuedAgentHostTurnsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReorderQueuedAgentHostTurnsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReorderQueuedAgentHostTurnsResponse, a, b2);
      }
      static $() {
        return ["ReorderQueuedAgentHostTurnsResponse"];
      }
    };
    EditQueuedAgentHostTurnRequest = class _EditQueuedAgentHostTurnRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.turnId = "";
        this.edit = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditQueuedAgentHostTurnRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditQueuedAgentHostTurnRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditQueuedAgentHostTurnRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditQueuedAgentHostTurnRequest, a, b2);
      }
      static $() {
        return ["EditQueuedAgentHostTurnRequest|1 session_id 9|2 turn_id 9|3 user_message #0 edit|4 shell_command #1 edit", QueuedAgentHostUserMessageEdit, QueuedAgentHostShellCommandEdit];
      }
    };
    QueuedAgentHostUserMessageEdit = class _QueuedAgentHostUserMessageEdit extends __protoMessage3124 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _QueuedAgentHostUserMessageEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _QueuedAgentHostUserMessageEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _QueuedAgentHostUserMessageEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedAgentHostUserMessageEdit, a, b2);
      }
      static $() {
        return ["QueuedAgentHostUserMessageEdit|1 text 9|2 images #0?", QueuedAgentHostImages];
      }
    };
    QueuedAgentHostImages = class _QueuedAgentHostImages extends __protoMessage3124 {
      constructor(data) {
        super();
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _QueuedAgentHostImages().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _QueuedAgentHostImages().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _QueuedAgentHostImages().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedAgentHostImages, a, b2);
      }
      static $() {
        return ["QueuedAgentHostImages|1 images #0*", SelectedImage];
      }
    };
    QueuedAgentHostShellCommandEdit = class _QueuedAgentHostShellCommandEdit extends __protoMessage3124 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _QueuedAgentHostShellCommandEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _QueuedAgentHostShellCommandEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _QueuedAgentHostShellCommandEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedAgentHostShellCommandEdit, a, b2);
      }
      static $() {
        return ["QueuedAgentHostShellCommandEdit|1 command 9"];
      }
    };
    EditQueuedAgentHostTurnResponse = class _EditQueuedAgentHostTurnResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.edited = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditQueuedAgentHostTurnResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditQueuedAgentHostTurnResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditQueuedAgentHostTurnResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditQueuedAgentHostTurnResponse, a, b2);
      }
      static $() {
        return ["EditQueuedAgentHostTurnResponse|1 edited 8"];
      }
    };
    AgentHostApprovalWriteDetails = class _AgentHostApprovalWriteDetails extends __protoMessage3124 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        this.isNewFile = false;
        this.diffString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalWriteDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalWriteDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalWriteDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalWriteDetails, a, b2);
      }
      static $() {
        return ["AgentHostApprovalWriteDetails|1 path 9|2 reason 9|3 is_new_file 8|4 diff_string 9|5 before 9?|6 after 9?|7 block_reason #0?", AgentHostApprovalBlockReason];
      }
    };
    AgentHostApprovalReadDetails = class _AgentHostApprovalReadDetails extends __protoMessage3124 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalReadDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalReadDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalReadDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalReadDetails, a, b2);
      }
      static $() {
        return ["AgentHostApprovalReadDetails|1 path 9|2 reason 9?"];
      }
    };
    AgentHostApprovalShellDetails = class _AgentHostApprovalShellDetails extends __protoMessage3124 {
      constructor(data) {
        super();
        this.command = "";
        this.workingDirectory = "";
        this.timeout = 0;
        this.notAllowedCommands = [];
        this.suggestedAllowlistEntries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalShellDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalShellDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalShellDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalShellDetails, a, b2);
      }
      static $() {
        return ["AgentHostApprovalShellDetails|1 command 9|2 working_directory 9|3 timeout 13|4 reason 9?|5 hook_source #0?|6 is_sandbox_available 8?|7 is_sandbox_enabled 8?|8 can_allowlist 8?|9 not_allowed_commands 9*|10 suggested_allowlist_entries 9*|11 smart_mode_approval_reason 9?|12 smart_mode_approval_request_id 9?", AgentHostApprovalHookSource];
      }
    };
    AgentHostApprovalDeleteDetails = class _AgentHostApprovalDeleteDetails extends __protoMessage3124 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalDeleteDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalDeleteDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalDeleteDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalDeleteDetails, a, b2);
      }
      static $() {
        return ["AgentHostApprovalDeleteDetails|1 path 9"];
      }
    };
    AgentHostApprovalMcpDetails = class _AgentHostApprovalMcpDetails extends __protoMessage3124 {
      constructor(data) {
        super();
        this.name = "";
        this.toolName = "";
        this.providerIdentifier = "";
        this.args = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalMcpDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalMcpDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalMcpDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalMcpDetails, a, b2);
      }
      static $() {
        return ["AgentHostApprovalMcpDetails|1 name 9|2 tool_name 9|3 provider_identifier 9|4 args 9,#0|5 source 9?|6 reason 9?|7 hook_source #1?|8 can_allowlist 8?|9 smart_mode_approval_reason 9?|10 smart_mode_approval_request_id 9?", Value, AgentHostApprovalHookSource];
      }
    };
    AgentHostApprovalOperation = class _AgentHostApprovalOperation extends __protoMessage3124 {
      constructor(data) {
        super();
        this.type = AgentHostApprovalOperationType.UNSPECIFIED;
        this.details = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalOperation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalOperation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalOperation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalOperation, a, b2);
      }
      static $() {
        return ["AgentHostApprovalOperation|1 type #0|2 write #1 details|3 read #2 details|4 shell #3 details|5 delete #4 details|6 mcp #5 details", AgentHostApprovalOperationType, AgentHostApprovalWriteDetails, AgentHostApprovalReadDetails, AgentHostApprovalShellDetails, AgentHostApprovalDeleteDetails, AgentHostApprovalMcpDetails];
      }
    };
    AgentHostApprovalRequest = class _AgentHostApprovalRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.offeredAllowlistEntries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalRequest, a, b2);
      }
      static $() {
        return ["AgentHostApprovalRequest|1 tool_call_id 9|2 operation #0|3 offered_allowlist_entries 9*", AgentHostApprovalOperation];
      }
    };
    AgentHostApprovalResult = class _AgentHostApprovalResult extends __protoMessage3124 {
      constructor(data) {
        super();
        this.approved = false;
        this.allowlistEntries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostApprovalResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostApprovalResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostApprovalResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostApprovalResult, a, b2);
      }
      static $() {
        return ["AgentHostApprovalResult|1 approved 8|2 reason 9?|3 allowlist_entries 9*"];
      }
    };
    McpElicitationRequest = class _McpElicitationRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.requestId = "";
        this.message = "";
        this.requestedSchemaJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpElicitationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpElicitationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpElicitationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpElicitationRequest, a, b2);
      }
      static $() {
        return ["McpElicitationRequest|1 request_id 9|2 message 9|3 requested_schema_json 9"];
      }
    };
    McpElicitationResponse = class _McpElicitationResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.action = McpElicitationResponse_Action.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpElicitationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpElicitationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpElicitationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpElicitationResponse, a, b2);
      }
      static $() {
        return ["McpElicitationResponse|1 action #0|2 content #1", McpElicitationResponse_Action, Struct];
      }
    };
    McpElicitationResponse_Action = enumType2(proto3, __protoPackage128, "McpElicitationResponse.Action", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "DECLINE"], [3, "CANCEL"]], 1);
    AgentHostMcpElicitationRequest = class _AgentHostMcpElicitationRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.serverName = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostMcpElicitationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostMcpElicitationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostMcpElicitationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostMcpElicitationRequest, a, b2);
      }
      static $() {
        return ["AgentHostMcpElicitationRequest|1 server_name 9|2 tool_name 9|3 tool_call_id 9?|4 elicitation #0", McpElicitationRequest];
      }
    };
    RespondToAgentHostInteractionRequest = class _RespondToAgentHostInteractionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.interactionId = "";
        this.answer = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RespondToAgentHostInteractionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RespondToAgentHostInteractionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RespondToAgentHostInteractionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RespondToAgentHostInteractionRequest, a, b2);
      }
      static $() {
        return ["RespondToAgentHostInteractionRequest|1 session_id 9|2 interaction_id 9|3 interaction_response #0 answer|4 exec_approval #1 answer|5 mcp_elicitation #2 answer", InteractionResponse, AgentHostApprovalResult, McpElicitationResponse];
      }
    };
    RespondToAgentHostInteractionResponse = class _RespondToAgentHostInteractionResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.status = AgentHostInteractionResponseStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RespondToAgentHostInteractionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RespondToAgentHostInteractionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RespondToAgentHostInteractionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RespondToAgentHostInteractionResponse, a, b2);
      }
      static $() {
        return ["RespondToAgentHostInteractionResponse|1 status #0", AgentHostInteractionResponseStatus];
      }
    };
    AgentHostPendingInteraction = class _AgentHostPendingInteraction extends __protoMessage3124 {
      constructor(data) {
        super();
        this.interactionId = "";
        this.turnId = "";
        this.question = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPendingInteraction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPendingInteraction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPendingInteraction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPendingInteraction, a, b2);
      }
      static $() {
        return ["AgentHostPendingInteraction|1 interaction_id 9|2 turn_id 9|3 interaction_query #0 question|4 exec_approval #1 question|5 mcp_elicitation #2 question", InteractionQuery, AgentHostApprovalRequest, AgentHostMcpElicitationRequest];
      }
    };
    WatchAgentHostSessionInteractionsRequest = class _WatchAgentHostSessionInteractionsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionInteractionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionInteractionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionInteractionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionInteractionsRequest, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionInteractionsRequest|1 session_id 9"];
      }
    };
    WatchAgentHostSessionInteractionsEvent = class _WatchAgentHostSessionInteractionsEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionInteractionsEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionInteractionsEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionInteractionsEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionInteractionsEvent, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionInteractionsEvent|1 snapshot #0 event|2 state #1 event", AgentHostSessionInteractionsSnapshot, AgentHostSessionInteractionsState];
      }
    };
    AgentHostSessionInteractionsSnapshot = class _AgentHostSessionInteractionsSnapshot extends __protoMessage3124 {
      constructor(data) {
        super();
        this.interactions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionInteractionsSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionInteractionsSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionInteractionsSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionInteractionsSnapshot, a, b2);
      }
      static $() {
        return ["AgentHostSessionInteractionsSnapshot|1 interactions #0*", AgentHostPendingInteraction];
      }
    };