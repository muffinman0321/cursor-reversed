ListBuiltinMcpServerToolsRequest = class _ListBuiltinMcpServerToolsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.builtinServer = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBuiltinMcpServerToolsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBuiltinMcpServerToolsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBuiltinMcpServerToolsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBuiltinMcpServerToolsRequest, a, b2);
      }
      static $() {
        return ["ListBuiltinMcpServerToolsRequest|1 team_id 5|2 builtin_server 9"];
      }
    };
    ListBuiltinMcpServerToolsResponse = class _ListBuiltinMcpServerToolsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBuiltinMcpServerToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBuiltinMcpServerToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBuiltinMcpServerToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBuiltinMcpServerToolsResponse, a, b2);
      }
      static $() {
        return ["ListBuiltinMcpServerToolsResponse|1 tools #0*", McpToolDefinition];
      }
    };
    ExportTeamGroupMcpAllowlistRequest = class _ExportTeamGroupMcpAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExportTeamGroupMcpAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExportTeamGroupMcpAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExportTeamGroupMcpAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExportTeamGroupMcpAllowlistRequest, a, b2);
      }
      static $() {
        return ["ExportTeamGroupMcpAllowlistRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    ExportTeamGroupMcpAllowlistResponse = class _ExportTeamGroupMcpAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.fileJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExportTeamGroupMcpAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExportTeamGroupMcpAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExportTeamGroupMcpAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExportTeamGroupMcpAllowlistResponse, a, b2);
      }
      static $() {
        return ["ExportTeamGroupMcpAllowlistResponse|1 file_json 9"];
      }
    };
    ImportTeamGroupMcpAllowlistRequest = class _ImportTeamGroupMcpAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        this.fileJson = "";
        this.dryRun = false;
        this.baseFingerprint = "";
        this.useFileRowKeys = [];
        this.acknowledgeReplacesTeamPolicy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImportTeamGroupMcpAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImportTeamGroupMcpAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImportTeamGroupMcpAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImportTeamGroupMcpAllowlistRequest, a, b2);
      }
      static $() {
        return ["ImportTeamGroupMcpAllowlistRequest|1 team_id 5|2 group_public_id 9|3 file_json 9|4 dry_run 8|5 base_fingerprint 9|6 use_file_row_keys 9*|7 acknowledge_replaces_team_policy 8"];
      }
    };
    ImportTeamGroupMcpAllowlistResponse = class _ImportTeamGroupMcpAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImportTeamGroupMcpAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImportTeamGroupMcpAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImportTeamGroupMcpAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImportTeamGroupMcpAllowlistResponse, a, b2);
      }
      static $() {
        return ["ImportTeamGroupMcpAllowlistResponse|1 result #0", McpAllowlistImportResult];
      }
    };
    ResetTeamGroupAgentRunModeToAutoReviewRequest = class _ResetTeamGroupAgentRunModeToAutoReviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetTeamGroupAgentRunModeToAutoReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetTeamGroupAgentRunModeToAutoReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetTeamGroupAgentRunModeToAutoReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetTeamGroupAgentRunModeToAutoReviewRequest, a, b2);
      }
      static $() {
        return ["ResetTeamGroupAgentRunModeToAutoReviewRequest|1 team_id 5|2 group_id 3"];
      }
    };
    ResetTeamGroupAgentRunModeToAutoReviewResponse = class _ResetTeamGroupAgentRunModeToAutoReviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issuedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetTeamGroupAgentRunModeToAutoReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetTeamGroupAgentRunModeToAutoReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetTeamGroupAgentRunModeToAutoReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetTeamGroupAgentRunModeToAutoReviewResponse, a, b2);
      }
      static $() {
        return ["ResetTeamGroupAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
      }
    };
    GetTeamGroupModelAllowlistRequest = class _GetTeamGroupModelAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupModelAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupModelAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupModelAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupModelAllowlistRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupModelAllowlistRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupModelAllowlistResponse = class _GetTeamGroupModelAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupModelAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupModelAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupModelAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupModelAllowlistResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupModelAllowlistResponse|1 model_allowlist #0?", ModelAllowlist];
      }
    };
    UpdateTeamGroupModelAllowlistRequest = class _UpdateTeamGroupModelAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupModelAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupModelAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupModelAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupModelAllowlistRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupModelAllowlistRequest|1 team_id 5|2 group_id 3|3 model_allowlist #0?", ModelAllowlist];
      }
    };
    UpdateTeamGroupModelAllowlistResponse = class _UpdateTeamGroupModelAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupModelAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupModelAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupModelAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupModelAllowlistResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupModelAllowlistResponse"];
      }
    };
    GetTeamGroupAutoReviewSettingsRequest = class _GetTeamGroupAutoReviewSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupAutoReviewSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupAutoReviewSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupAutoReviewSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupAutoReviewSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupAutoReviewSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupAutoReviewSettingsResponse = class _GetTeamGroupAutoReviewSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupAutoReviewSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupAutoReviewSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupAutoReviewSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupAutoReviewSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupAutoReviewSettingsResponse|1 auto_review #0", AutoReviewInstructions];
      }
    };
    UpdateTeamGroupAutoReviewSettingsRequest = class _UpdateTeamGroupAutoReviewSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupAutoReviewSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupAutoReviewSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupAutoReviewSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupAutoReviewSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupAutoReviewSettingsRequest|1 team_id 5|2 group_id 3|3 auto_review #0", AutoReviewInstructions];
      }
    };
    UpdateTeamGroupAutoReviewSettingsResponse = class _UpdateTeamGroupAutoReviewSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupAutoReviewSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupAutoReviewSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupAutoReviewSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupAutoReviewSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupAutoReviewSettingsResponse"];
      }
    };
    GetTeamSandNetworkSettingsRequest = class _GetTeamSandNetworkSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSandNetworkSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSandNetworkSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSandNetworkSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSandNetworkSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSandNetworkSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamSandNetworkSettingsResponse = class _GetTeamSandNetworkSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSandNetworkSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSandNetworkSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSandNetworkSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSandNetworkSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSandNetworkSettingsResponse|1 sand_network_controls #0", SandNetworkControls];
      }
    };
    GetTeamGrokBotTrialRequest = class _GetTeamGrokBotTrialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGrokBotTrialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGrokBotTrialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGrokBotTrialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGrokBotTrialRequest, a, b2);
      }
      static $() {
        return ["GetTeamGrokBotTrialRequest|1 team_id 5"];
      }
    };
    GetTeamGrokBotTrialResponse = class _GetTeamGrokBotTrialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.active = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGrokBotTrialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGrokBotTrialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGrokBotTrialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGrokBotTrialResponse, a, b2);
      }
      static $() {
        return ["GetTeamGrokBotTrialResponse|1 active 8|2 expires_at #0", Timestamp];
      }
    };
    TeamGrokBotAdminAgentFilter = class _TeamGrokBotAdminAgentFilter extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = TeamGrokBotAdminAgentFilter_State.UNSPECIFIED;
        this.shareability = TeamGrokBotAdminAgentFilter_Shareability.UNSPECIFIED;
        this.ownerUserId = 0;
        this.kind = TeamGrokBotAdminAgentFilter_Kind.UNSPECIFIED;
        this.nameQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGrokBotAdminAgentFilter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGrokBotAdminAgentFilter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGrokBotAdminAgentFilter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGrokBotAdminAgentFilter, a, b2);
      }
      static $() {
        return ["TeamGrokBotAdminAgentFilter|1 state #0|2 shareability #1|3 owner_user_id 5|4 kind #2|5 name_query 9", TeamGrokBotAdminAgentFilter_State, TeamGrokBotAdminAgentFilter_Shareability, TeamGrokBotAdminAgentFilter_Kind];
      }
    };
    TeamGrokBotAdminAgentFilter_State = enumType2(proto3, __protoPackage120, "TeamGrokBotAdminAgentFilter.State", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "DELETED"]], 1);
    TeamGrokBotAdminAgentFilter_Shareability = enumType2(proto3, __protoPackage120, "TeamGrokBotAdminAgentFilter.Shareability", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM_SHARED"]], 1);
    TeamGrokBotAdminAgentFilter_Kind = enumType2(proto3, __protoPackage120, "TeamGrokBotAdminAgentFilter.Kind", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "ROOM"]], 1);
    ListTeamGrokBotAgentsAdminRequest = class _ListTeamGrokBotAgentsAdminRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pageSize = 0;
        this.pageToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGrokBotAgentsAdminRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGrokBotAgentsAdminRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGrokBotAgentsAdminRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGrokBotAgentsAdminRequest, a, b2);
      }
      static $() {
        return ["ListTeamGrokBotAgentsAdminRequest|1 team_id 5|2 page_size 5|3 page_token 9|4 filter #0", TeamGrokBotAdminAgentFilter];
      }
    };
    TeamGrokBotAdminRoomRef = class _TeamGrokBotAdminRoomRef extends __protoMessage3116 {
      constructor(data) {
        super();
        this.roomId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGrokBotAdminRoomRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGrokBotAdminRoomRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGrokBotAdminRoomRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGrokBotAdminRoomRef, a, b2);
      }
      static $() {
        return ["TeamGrokBotAdminRoomRef|1 room_id 9|2 name 9"];
      }
    };
    TeamGrokBotAdminAgentRow = class _TeamGrokBotAdminAgentRow extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agentId = "";
        this.name = "";
        this.description = "";
        this.ownerUserEmail = "";
        this.ownerUserId = 0;
        this.isTeamAgent = false;
        this.kind = "";
        this.rooms = [];
        this.ownerDisplayName = "";
        this.avatarUrl = "";
        this.avatarShape = "";
        this.avatarColor = "";
        this.isPublished = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGrokBotAdminAgentRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGrokBotAdminAgentRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGrokBotAdminAgentRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGrokBotAdminAgentRow, a, b2);
      }
      static $() {
        return ["TeamGrokBotAdminAgentRow|1 agent_id 9|2 name 9|3 description 9|4 owner_user_email 9|5 owner_user_id 5|6 is_team_agent 8|7 kind 9|8 created_at #0|9 deleted_at #0|10 rooms #1*|11 owner_display_name 9|12 avatar_url 9|13 avatar_shape 9|14 avatar_color 9|15 audience #2|16 is_published 8", Timestamp, TeamGrokBotAdminRoomRef, TeamGrokBotDefaultAudience];
      }
    };
    ListTeamGrokBotAgentsAdminResponse = class _ListTeamGrokBotAgentsAdminResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rows = [];
        this.nextPageToken = "";
        this.teamDefaultBotsEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGrokBotAgentsAdminResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGrokBotAgentsAdminResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGrokBotAgentsAdminResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGrokBotAgentsAdminResponse, a, b2);
      }
      static $() {
        return ["ListTeamGrokBotAgentsAdminResponse|1 rows #0*|2 next_page_token 9|3 team_default_bots_enabled 8", TeamGrokBotAdminAgentRow];
      }
    };
    UpdateTeamSandNetworkSettingsRequest = class _UpdateTeamSandNetworkSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandNetworkSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandNetworkSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandNetworkSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandNetworkSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSandNetworkSettingsRequest|1 team_id 5|2 sand_network_controls #0", SandNetworkControls];
      }
    };
    UpdateTeamSandNetworkSettingsResponse = class _UpdateTeamSandNetworkSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandNetworkSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandNetworkSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandNetworkSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandNetworkSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSandNetworkSettingsResponse"];
      }
    };
    GetTeamGroupSandNetworkSettingsRequest = class _GetTeamGroupSandNetworkSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupSandNetworkSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupSandNetworkSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupSandNetworkSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupSandNetworkSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupSandNetworkSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupSandNetworkSettingsResponse = class _GetTeamGroupSandNetworkSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupSandNetworkSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupSandNetworkSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupSandNetworkSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupSandNetworkSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupSandNetworkSettingsResponse|1 sand_network_controls #0|2 team_sand_network_controls #0", SandNetworkControls];
      }
    };
    UpdateTeamGroupSandNetworkSettingsRequest = class _UpdateTeamGroupSandNetworkSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupSandNetworkSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupSandNetworkSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupSandNetworkSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupSandNetworkSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupSandNetworkSettingsRequest|1 team_id 5|2 group_id 3|3 sand_network_controls #0", SandNetworkControls];
      }
    };
    UpdateTeamGroupSandNetworkSettingsResponse = class _UpdateTeamGroupSandNetworkSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupSandNetworkSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupSandNetworkSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupSandNetworkSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupSandNetworkSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupSandNetworkSettingsResponse"];
      }
    };
    GrokBotGroupCapabilities = class _GrokBotGroupCapabilities extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cloudAgents = GrokBotGroupTriState.UNSPECIFIED;
        this.localExecutionCeiling = LocalToolPermissionCeiling.UNSPECIFIED;
        this.localEgressAllowed = GrokBotGroupTriState.UNSPECIFIED;
        this.enforceAutoReview = GrokBotGroupTriState.UNSPECIFIED;
        this.agentEmail = GrokBotGroupTriState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotGroupCapabilities().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotGroupCapabilities().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotGroupCapabilities().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotGroupCapabilities, a, b2);
      }
      static $() {
        return ["GrokBotGroupCapabilities|1 cloud_agents #0|2 local_execution_ceiling #1|3 local_egress_allowed #0|4 enforce_auto_review #0|5 auto_review_rules #2|6 agent_email #0", GrokBotGroupTriState, LocalToolPermissionCeiling, GrokBotAutoReviewRules];
      }
    };
    GrokBotTeamCapabilities = class _GrokBotTeamCapabilities extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cloudAgentsAllowed = false;
        this.localExecutionCeiling = LocalToolPermissionCeiling.UNSPECIFIED;
        this.localEgressAllowed = false;
        this.enforceAutoReview = false;
        this.agentEmailAllowed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotTeamCapabilities().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotTeamCapabilities().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotTeamCapabilities().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotTeamCapabilities, a, b2);
      }
      static $() {
        return ["GrokBotTeamCapabilities|1 cloud_agents_allowed 8|2 local_execution_ceiling #0|3 local_egress_allowed 8|4 enforce_auto_review 8|5 auto_review_rules #1|6 agent_email_allowed 8", LocalToolPermissionCeiling, GrokBotAutoReviewRules];
      }
    };
    GetTeamGroupGrokBotCapabilitiesRequest = class _GetTeamGroupGrokBotCapabilitiesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupGrokBotCapabilitiesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupGrokBotCapabilitiesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupGrokBotCapabilitiesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupGrokBotCapabilitiesRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupGrokBotCapabilitiesRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupGrokBotCapabilitiesResponse = class _GetTeamGroupGrokBotCapabilitiesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupGrokBotCapabilitiesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupGrokBotCapabilitiesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupGrokBotCapabilitiesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupGrokBotCapabilitiesResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupGrokBotCapabilitiesResponse|1 capabilities #0|2 team_capabilities #1", GrokBotGroupCapabilities, GrokBotTeamCapabilities];
      }
    };
    UpdateTeamGroupGrokBotCapabilitiesRequest = class _UpdateTeamGroupGrokBotCapabilitiesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.cloudAgents = GrokBotGroupTriState.UNSPECIFIED;
        this.localEgressAllowed = GrokBotGroupTriState.UNSPECIFIED;
        this.enforceAutoReview = GrokBotGroupTriState.UNSPECIFIED;
        this.agentEmail = GrokBotGroupTriState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupGrokBotCapabilitiesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupGrokBotCapabilitiesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupGrokBotCapabilitiesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupGrokBotCapabilitiesRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupGrokBotCapabilitiesRequest|1 team_id 5|2 group_id 3|3 cloud_agents #0|4 local_execution_ceiling #1?|5 local_egress_allowed #0|6 enforce_auto_review #0|7 auto_review_rules #2|8 agent_email #0", GrokBotGroupTriState, LocalToolPermissionCeiling, GrokBotAutoReviewRules];
      }
    };