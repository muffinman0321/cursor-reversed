"use strict";

    init_esm2();
    init_agent_pb();
    init_agent_skills_pb();
    init_requested_model_pb();
    init_cursor_rules_pb();
    init_request_context_exec_pb();
    init_selected_context_pb();
    init_privacy_mode_pb();
    init_utils_pb2();
    init_system_prompt_pb();
    init_compact();
    __protoPackage128 = "agent.v1.";
    __protoMessage3124 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage128;
      }
    };
    SubagentInteractionPolicy = enumType2(proto3, __protoPackage128, "SubagentInteractionPolicy", [[0, "UNSPECIFIED"], [1, "AUTO_REJECT"], [2, "BUBBLE_TO_PARENT"], [3, "SURFACE_TO_USER"]], 1);
    AgentHostSessionStatus = enumType2(proto3, __protoPackage128, "AgentHostSessionStatus", [[0, "UNSPECIFIED"], [1, "IDLE"], [2, "RUNNING"], [3, "AWAITING_INPUT"]], 1);
    AgentHostSkillSource = enumType2(proto3, __protoPackage128, "AgentHostSkillSource", [[0, "UNSPECIFIED"], [1, "USER"], [2, "WORKSPACE"], [3, "NESTED_WORKSPACE"], [4, "TEAM"], [5, "BUILT_IN"], [6, "PLUGIN"]], 1);
    AgentHostSendDelivery = enumType2(proto3, __protoPackage128, "AgentHostSendDelivery", [[0, "UNSPECIFIED"], [1, "QUEUE"], [2, "NOW"], [3, "STEERED"], [4, "INTERRUPTED"]], 1);
    AgentHostApprovalBlockReason = enumType2(proto3, __protoPackage128, "AgentHostApprovalBlockReason", [[0, "UNSPECIFIED"], [1, "OUT_OF_WORKSPACE"], [2, "PROTECTED_CONFIG"], [3, "WORKSPACE_WRITE"]], 1);
    AgentHostApprovalHookSource = enumType2(proto3, __protoPackage128, "AgentHostApprovalHookSource", [[0, "UNSPECIFIED"], [1, "USER"], [2, "PROJECT"], [3, "ENTERPRISE"], [4, "TEAM"]], 1);
    AgentHostApprovalOperationType = enumType2(proto3, __protoPackage128, "AgentHostApprovalOperationType", [[0, "UNSPECIFIED"], [1, "WRITE"], [2, "READ"], [3, "SHELL"], [4, "DELETE"], [5, "MCP"]], 1);
    AgentHostInteractionResponseStatus = enumType2(proto3, __protoPackage128, "AgentHostInteractionResponseStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "ALREADY_RESOLVED"], [3, "NOT_FOUND"]], 1);
    AgentHostBackgroundWorkKind = enumType2(proto3, __protoPackage128, "AgentHostBackgroundWorkKind", [[0, "UNSPECIFIED"], [1, "SHELL"], [2, "SUBAGENT"]], 1);
    AgentHostBackgroundWorkState = enumType2(proto3, __protoPackage128, "AgentHostBackgroundWorkState", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "QUEUED"]], 1);
    AgentHostShellLifecycleState = enumType2(proto3, __protoPackage128, "AgentHostShellLifecycleState", [[0, "UNSPECIFIED"], [1, "STARTING"], [2, "RUNNING"], [3, "EXITED"], [4, "ABORTED"]], 1);
    AgentHostGatewayRequestOutcome = enumType2(proto3, __protoPackage128, "AgentHostGatewayRequestOutcome", [[0, "UNSPECIFIED"], [1, "OK"], [2, "HTTP_ERROR"], [3, "ERROR"], [4, "ABORTED"]], 1);
    AgentHostTurnOutcome = enumType2(proto3, __protoPackage128, "AgentHostTurnOutcome", [[0, "UNSPECIFIED"], [1, "COMPLETED"], [2, "INTERRUPTED"], [3, "FAILED"]], 1);
    AgentHostTurnInterruptInitiator = enumType2(proto3, __protoPackage128, "AgentHostTurnInterruptInitiator", [[0, "UNSPECIFIED"], [1, "USER_STOP"], [2, "FOLLOW_UP"], [3, "CLIENT_ERROR"], [4, "HOST"]], 1);
    AgentHostTurnStopReason = enumType2(proto3, __protoPackage128, "AgentHostTurnStopReason", [[0, "UNSPECIFIED"], [1, "MAX_STEPS_REACHED"]], 1);
    CreateAgentHostSessionRequest = class _CreateAgentHostSessionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.clientInstanceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentHostSessionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentHostSessionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentHostSessionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentHostSessionRequest, a, b2);
      }
      static $() {
        return ["CreateAgentHostSessionRequest|1 session_id 9|2 initial_history #0?|3 session_options #1?|4 client_instance_id 9", ConversationStateStructure, AgentHostSessionOptions];
      }
    };
    AgentHostSessionOptions = class _AgentHostSessionOptions extends __protoMessage3124 {
      constructor(data) {
        super();
        this.workspacePaths = [];
        this.hostedMcpLocalGrantIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionOptions, a, b2);
      }
      static $() {
        return ["AgentHostSessionOptions|1 workspace_paths 9*|2 worktree_main_path 9?|3 is_glass_root 8?|4 interaction_policy #0?|5 owning_project #1?|6 local_subagent_limits #2?|7 hosted_mcp_routing_enabled 8?|8 hosted_mcp_local_grant_identifiers 9*", SubagentInteractionPolicy, AgentHostOwningProject, AgentHostLocalSubagentLimits];
      }
    };
    AgentHostLocalSubagentLimits = class _AgentHostLocalSubagentLimits extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostLocalSubagentLimits().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostLocalSubagentLimits().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostLocalSubagentLimits().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostLocalSubagentLimits, a, b2);
      }
      static $() {
        return ["AgentHostLocalSubagentLimits|1 max_running 13?"];
      }
    };
    AgentHostOwningProject = class _AgentHostOwningProject extends __protoMessage3124 {
      constructor(data) {
        super();
        this.projectAgentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostOwningProject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostOwningProject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostOwningProject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostOwningProject, a, b2);
      }
      static $() {
        return ["AgentHostOwningProject|1 project_agent_id 9|2 project_name 9?"];
      }
    };
    CreateAgentHostSessionResponse = class _CreateAgentHostSessionResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentHostSessionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentHostSessionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentHostSessionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentHostSessionResponse, a, b2);
      }
      static $() {
        return ["CreateAgentHostSessionResponse"];
      }
    };
    ForkAgentHostSessionRequest = class _ForkAgentHostSessionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ForkAgentHostSessionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ForkAgentHostSessionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ForkAgentHostSessionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForkAgentHostSessionRequest, a, b2);
      }
      static $() {
        return ["ForkAgentHostSessionRequest|1 session_id 9|2 through_turn_id 9?|3 workspace #0?", AgentHostWorkspace];
      }
    };
    ForkAgentHostSessionResponse = class _ForkAgentHostSessionResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ForkAgentHostSessionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ForkAgentHostSessionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ForkAgentHostSessionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForkAgentHostSessionResponse, a, b2);
      }
      static $() {
        return ["ForkAgentHostSessionResponse|1 session_id 9"];
      }
    };
    ListAgentHostSessionsRequest = class _ListAgentHostSessionsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.workspacePathsFilter = [];
        this.matchAnyWorkspaceRoot = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostSessionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostSessionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostSessionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostSessionsRequest, a, b2);
      }
      static $() {
        return ["ListAgentHostSessionsRequest|1 include_children 8?|2 parent_session_id 9?|3 limit 13?|4 workspace_paths_filter 9*|5 match_any_workspace_root 8|6 owner_client_instance_id 9?|7 include_owner_unrooted_sessions 8?"];
      }
    };
    ListAgentHostSessionsResponse = class _ListAgentHostSessionsResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostSessionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostSessionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostSessionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostSessionsResponse, a, b2);
      }
      static $() {
        return ["ListAgentHostSessionsResponse|1 sessions #0*", AgentHostSession];
      }
    };
    WatchAgentHostSessionsRequest = class _WatchAgentHostSessionsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.workspacePathsFilter = [];
        this.matchAnyWorkspaceRoot = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionsRequest, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionsRequest|1 workspace_paths_filter 9*|2 match_any_workspace_root 8|3 owner_client_instance_id 9?|4 include_owner_unrooted_sessions 8?"];
      }
    };
    HasAgentHostSessionRequest = class _HasAgentHostSessionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HasAgentHostSessionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HasAgentHostSessionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HasAgentHostSessionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HasAgentHostSessionRequest, a, b2);
      }
      static $() {
        return ["HasAgentHostSessionRequest|1 session_id 9"];
      }
    };
    HasAgentHostSessionResponse = class _HasAgentHostSessionResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.exists = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HasAgentHostSessionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HasAgentHostSessionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HasAgentHostSessionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HasAgentHostSessionResponse, a, b2);
      }
      static $() {
        return ["HasAgentHostSessionResponse|1 exists 8"];
      }
    };
    SessionParent = class _SessionParent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.parentSessionId = "";
        this.parentToolCallId = "";
        this.rootSessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SessionParent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SessionParent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SessionParent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SessionParent, a, b2);
      }
      static $() {
        return ["SessionParent|1 parent_session_id 9|2 parent_tool_call_id 9|3 root_session_id 9"];
      }
    };
    AgentHostSession = class _AgentHostSession extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.status = AgentHostSessionStatus.UNSPECIFIED;
        this.lastEventId = protoInt64.zero;
        this.queuedTurnIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSession().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSession().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSession().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSession, a, b2);
      }
      static $() {
        return ["AgentHostSession|1 session_id 9|2 status #0|3 last_event_id 4|4 forked_from_session_id 9?|5 parent #1?|6 title 9?|7 updated_at #2?|8 model_id 9?|11 running_turn_id 9?|12 queued_turn_ids 9*|13 workspace #3?|15 requested_model #4?", AgentHostSessionStatus, SessionParent, Timestamp, AgentHostWorkspace, AgentHostRequestedModel];
      }
    };
    WatchAgentHostSessionsEvent = class _WatchAgentHostSessionsEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionsEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionsEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionsEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionsEvent, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionsEvent|1 snapshot #0 event|2 added #1 event|3 updated #2 event|4 deleted #3 event|5 keepalive 8?", AgentHostSessionsSnapshot, AgentHostSessionAdded, AgentHostSessionUpdated, AgentHostSessionDeleted];
      }
    };
    AgentHostSessionsSnapshot = class _AgentHostSessionsSnapshot extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionsSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionsSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionsSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionsSnapshot, a, b2);
      }
      static $() {
        return ["AgentHostSessionsSnapshot|1 sessions #0*", AgentHostSession];
      }
    };
    AgentHostSessionAdded = class _AgentHostSessionAdded extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionAdded().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionAdded().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionAdded().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionAdded, a, b2);
      }
      static $() {
        return ["AgentHostSessionAdded|1 session #0", AgentHostSession];
      }
    };
    AgentHostSessionUpdated = class _AgentHostSessionUpdated extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionUpdated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionUpdated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionUpdated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionUpdated, a, b2);
      }
      static $() {
        return ["AgentHostSessionUpdated|1 session #0", AgentHostSession];
      }
    };
    AgentHostSessionDeleted = class _AgentHostSessionDeleted extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionDeleted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionDeleted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionDeleted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionDeleted, a, b2);
      }
      static $() {
        return ["AgentHostSessionDeleted|1 session_id 9"];
      }
    };
    ListAgentHostWorkspacesRequest = class _ListAgentHostWorkspacesRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostWorkspacesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostWorkspacesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostWorkspacesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostWorkspacesRequest, a, b2);
      }
      static $() {
        return ["ListAgentHostWorkspacesRequest"];
      }
    };
    ListAgentHostWorkspacesResponse = class _ListAgentHostWorkspacesResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.workspaces = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostWorkspacesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostWorkspacesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostWorkspacesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostWorkspacesResponse, a, b2);
      }
      static $() {
        return ["ListAgentHostWorkspacesResponse|1 workspaces #0*", AgentHostWorkspace];
      }
    };
    AgentHostWorkspace = class _AgentHostWorkspace extends __protoMessage3124 {
      constructor(data) {
        super();
        this.workspacePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostWorkspace().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostWorkspace().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostWorkspace().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostWorkspace, a, b2);
      }
      static $() {
        return ["AgentHostWorkspace|1 workspace_paths 9*|2 worktree_main_path 9?|3 display_path 9?"];
      }
    };
    ListAgentHostSkillsRequest = class _ListAgentHostSkillsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.workspacePaths = [];
        this.refresh = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostSkillsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostSkillsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostSkillsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostSkillsRequest, a, b2);
      }
      static $() {
        return ["ListAgentHostSkillsRequest|1 session_id 9|2 workspace_paths 9*|3 refresh 8"];
      }
    };
    ListAgentHostSkillsResponse = class _ListAgentHostSkillsResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.skills = [];
        this.scanErrors = [];
        this.workspacePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostSkillsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostSkillsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostSkillsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostSkillsResponse, a, b2);
      }
      static $() {
        return ["ListAgentHostSkillsResponse|1 skills #0*|2 scan_errors #1*|3 workspace_paths 9*", AgentHostSkill, AgentHostSkillScanError];
      }
    };
    AgentHostSkill = class _AgentHostSkill extends __protoMessage3124 {
      constructor(data) {
        super();
        this.qualifiedName = "";
        this.isDefault = false;
        this.source = AgentHostSkillSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSkill().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSkill().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSkill().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSkill, a, b2);
      }
      static $() {
        return ["AgentHostSkill|1 skill #0|2 qualified_name 9|3 is_default 8|4 source #1", AgentSkillMetadata, AgentHostSkillSource];
      }
    };
    AgentHostSkillScanError = class _AgentHostSkillScanError extends __protoMessage3124 {
      constructor(data) {
        super();
        this.path = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSkillScanError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSkillScanError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSkillScanError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSkillScanError, a, b2);
      }
      static $() {
        return ["AgentHostSkillScanError|1 path 9|2 message 9"];
      }
    };
    ListAgentHostModelsRequest = class _ListAgentHostModelsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.refresh = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostModelsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostModelsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostModelsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostModelsRequest, a, b2);
      }
      static $() {
        return ["ListAgentHostModelsRequest|1 refresh 8"];
      }
    };
    ListAgentHostModelsResponse = class _ListAgentHostModelsResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.models = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentHostModelsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentHostModelsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentHostModelsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentHostModelsResponse, a, b2);
      }
      static $() {
        return ["ListAgentHostModelsResponse|1 models #0*|2 default_model_id 9?", AgentHostModel];
      }
    };
    AgentHostModel = class _AgentHostModel extends __protoMessage3124 {
      constructor(data) {
        super();
        this.modelId = "";
        this.displayName = "";
        this.parameters = [];
        this.variants = [];
        this.maxModeOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostModel, a, b2);
      }
      static $() {
        return ["AgentHostModel|1 model_id 9|2 display_name 9|3 context_token_limit 13?|4 parameters #0*|5 variants #1*|6 max_mode_only 8", AgentHostModelParameter, AgentHostModelVariant];
      }
    };
    AgentHostModelParameter = class _AgentHostModelParameter extends __protoMessage3124 {
      constructor(data) {
        super();
        this.id = "";
        this.displayName = "";
        this.isCycleable = false;
        this.isBoolean = false;
        this.options = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostModelParameter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostModelParameter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostModelParameter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostModelParameter, a, b2);
      }
      static $() {
        return ["AgentHostModelParameter|1 id 9|2 display_name 9|3 is_cycleable 8|4 is_boolean 8|5 options #0*", AgentHostModelParameterOption];
      }
    };
    AgentHostModelParameterOption = class _AgentHostModelParameterOption extends __protoMessage3124 {
      constructor(data) {
        super();
        this.value = "";
        this.displayName = "";
        this.increasesModelCost = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostModelParameterOption().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostModelParameterOption().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostModelParameterOption().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostModelParameterOption, a, b2);
      }
      static $() {
        return ["AgentHostModelParameterOption|1 value 9|2 display_name 9|3 increases_model_cost 8"];
      }
    };
    AgentHostModelVariant = class _AgentHostModelVariant extends __protoMessage3124 {
      constructor(data) {
        super();
        this.parameters = [];
        this.isMaxMode = false;
        this.isDefaultNonMax = false;
        this.isDefaultMax = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostModelVariant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostModelVariant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostModelVariant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostModelVariant, a, b2);
      }
      static $() {
        return ["AgentHostModelVariant|1 parameters #0*|2 is_max_mode 8|3 is_default_non_max 8|4 is_default_max 8", RequestedModel_ModelParameterValue];
      }
    };
    AgentHostRequestedModel = class _AgentHostRequestedModel extends __protoMessage3124 {
      constructor(data) {
        super();
        this.modelId = "";
        this.maxMode = false;
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostRequestedModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostRequestedModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostRequestedModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostRequestedModel, a, b2);
      }
      static $() {
        return ["AgentHostRequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*", RequestedModel_ModelParameterValue];
      }
    };
    ResolveAgentHostModelRequest = class _ResolveAgentHostModelRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.modelId = "";
        this.currentParameters = [];
        this.changedParameters = [];
        this.maxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveAgentHostModelRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveAgentHostModelRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveAgentHostModelRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveAgentHostModelRequest, a, b2);
      }
      static $() {
        return ["ResolveAgentHostModelRequest|1 model_id 9|2 current_parameters #0*|3 changed_parameters #0*|4 max_mode 8", RequestedModel_ModelParameterValue];
      }
    };
    ResolveAgentHostModelResponse = class _ResolveAgentHostModelResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.unappliedParameterIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveAgentHostModelResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveAgentHostModelResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveAgentHostModelResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveAgentHostModelResponse, a, b2);
      }
      static $() {
        return ["ResolveAgentHostModelResponse|1 requested_model #0|2 unapplied_parameter_ids 9*", AgentHostRequestedModel];
      }
    };
    SendAgentHostMessageRequest = class _SendAgentHostMessageRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendAgentHostMessageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendAgentHostMessageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendAgentHostMessageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendAgentHostMessageRequest, a, b2);
      }
      static $() {
        return ["SendAgentHostMessageRequest|1 session_id 9|2 text 9|3 model_id 9?|4 model_details #0?|5 turn_options #1?|6 requested_model #2?|7 message_id 9?|8 client_instance_id 9?", ModelDetails2, AgentHostTurnOptions, RequestedModel];
      }
    };