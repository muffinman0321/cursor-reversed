McpAllowlistImportRow = class _McpAllowlistImportRow extends __protoMessage3116 {
      constructor(data) {
        super();
        this.key = "";
        this.list = McpAllowlistImportList.UNSPECIFIED;
        this.status = McpAllowlistImportRowStatus.UNSPECIFIED;
        this.existingList = McpAllowlistImportList.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAllowlistImportRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAllowlistImportRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAllowlistImportRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistImportRow, a, b2);
      }
      static $() {
        return ["McpAllowlistImportRow|1 key 9|2 list #0|3 status #1|4 incoming #2|5 existing #2?|6 existing_list #0", McpAllowlistImportList, McpAllowlistImportRowStatus, AllowedMCPServer];
      }
    };
    McpAllowlistImportPlan = class _McpAllowlistImportPlan extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rows = [];
        this.baseFingerprint = "";
        this.targetInheritsTeamPolicy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAllowlistImportPlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAllowlistImportPlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAllowlistImportPlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistImportPlan, a, b2);
      }
      static $() {
        return ["McpAllowlistImportPlan|1 rows #0*|2 base_fingerprint 9|3 target_inherits_team_policy 8", McpAllowlistImportRow];
      }
    };
    McpAllowlistImportResult = class _McpAllowlistImportResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issues = [];
        this.applied = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAllowlistImportResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAllowlistImportResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAllowlistImportResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistImportResult, a, b2);
      }
      static $() {
        return ["McpAllowlistImportResult|1 issues #0*|2 plan #1|3 applied 8", McpAllowlistImportIssue, McpAllowlistImportPlan];
      }
    };
    ImportOrganizationGroupMcpAllowlistRequest = class _ImportOrganizationGroupMcpAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        this.fileJson = "";
        this.dryRun = false;
        this.baseFingerprint = "";
        this.useFileRowKeys = [];
        this.acknowledgeReplacesTeamPolicy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImportOrganizationGroupMcpAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImportOrganizationGroupMcpAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImportOrganizationGroupMcpAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImportOrganizationGroupMcpAllowlistRequest, a, b2);
      }
      static $() {
        return ["ImportOrganizationGroupMcpAllowlistRequest|1 organization_id 9|2 group_public_id 9|3 file_json 9|4 dry_run 8|5 base_fingerprint 9|6 use_file_row_keys 9*|7 acknowledge_replaces_team_policy 8"];
      }
    };
    ImportOrganizationGroupMcpAllowlistResponse = class _ImportOrganizationGroupMcpAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImportOrganizationGroupMcpAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImportOrganizationGroupMcpAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImportOrganizationGroupMcpAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImportOrganizationGroupMcpAllowlistResponse, a, b2);
      }
      static $() {
        return ["ImportOrganizationGroupMcpAllowlistResponse|1 result #0", McpAllowlistImportResult];
      }
    };
    ImportTeamMcpAllowlistRequest = class _ImportTeamMcpAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.fileJson = "";
        this.dryRun = false;
        this.baseFingerprint = "";
        this.useFileRowKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImportTeamMcpAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImportTeamMcpAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImportTeamMcpAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImportTeamMcpAllowlistRequest, a, b2);
      }
      static $() {
        return ["ImportTeamMcpAllowlistRequest|1 team_id 5|2 file_json 9|3 dry_run 8|4 base_fingerprint 9|5 use_file_row_keys 9*"];
      }
    };
    ImportTeamMcpAllowlistResponse = class _ImportTeamMcpAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImportTeamMcpAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImportTeamMcpAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImportTeamMcpAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImportTeamMcpAllowlistResponse, a, b2);
      }
      static $() {
        return ["ImportTeamMcpAllowlistResponse|1 result #0", McpAllowlistImportResult];
      }
    };
    ResetOrganizationGroupAgentRunModeToAutoReviewRequest = class _ResetOrganizationGroupAgentRunModeToAutoReviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetOrganizationGroupAgentRunModeToAutoReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetOrganizationGroupAgentRunModeToAutoReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetOrganizationGroupAgentRunModeToAutoReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetOrganizationGroupAgentRunModeToAutoReviewRequest, a, b2);
      }
      static $() {
        return ["ResetOrganizationGroupAgentRunModeToAutoReviewRequest|1 organization_id 9|2 group_id 3"];
      }
    };
    ResetOrganizationGroupAgentRunModeToAutoReviewResponse = class _ResetOrganizationGroupAgentRunModeToAutoReviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issuedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetOrganizationGroupAgentRunModeToAutoReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetOrganizationGroupAgentRunModeToAutoReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetOrganizationGroupAgentRunModeToAutoReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetOrganizationGroupAgentRunModeToAutoReviewResponse, a, b2);
      }
      static $() {
        return ["ResetOrganizationGroupAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
      }
    };
    GetOrganizationGroupModelAllowlistRequest = class _GetOrganizationGroupModelAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupModelAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupModelAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupModelAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupModelAllowlistRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupModelAllowlistRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    GetOrganizationGroupModelAllowlistResponse = class _GetOrganizationGroupModelAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupModelAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupModelAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupModelAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupModelAllowlistResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupModelAllowlistResponse|1 model_allowlist #0?", ModelAllowlist];
      }
    };
    UpdateOrganizationGroupModelAllowlistRequest = class _UpdateOrganizationGroupModelAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupModelAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupModelAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupModelAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupModelAllowlistRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupModelAllowlistRequest|1 organization_id 9|2 group_id 3|3 model_allowlist #0?", ModelAllowlist];
      }
    };
    UpdateOrganizationGroupModelAllowlistResponse = class _UpdateOrganizationGroupModelAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupModelAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupModelAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupModelAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupModelAllowlistResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupModelAllowlistResponse"];
      }
    };
    GetOrganizationGroupAutoReviewSettingsRequest = class _GetOrganizationGroupAutoReviewSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupAutoReviewSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupAutoReviewSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupAutoReviewSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupAutoReviewSettingsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    GetOrganizationGroupAutoReviewSettingsResponse = class _GetOrganizationGroupAutoReviewSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupAutoReviewSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupAutoReviewSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupAutoReviewSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupAutoReviewSettingsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupAutoReviewSettingsResponse|1 auto_review #0", AutoReviewInstructions];
      }
    };
    UpdateOrganizationGroupAutoReviewSettingsRequest = class _UpdateOrganizationGroupAutoReviewSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupAutoReviewSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupAutoReviewSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupAutoReviewSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupAutoReviewSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_review #0", AutoReviewInstructions];
      }
    };
    UpdateOrganizationGroupAutoReviewSettingsResponse = class _UpdateOrganizationGroupAutoReviewSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupAutoReviewSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupAutoReviewSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupAutoReviewSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupAutoReviewSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupAutoReviewSettingsResponse"];
      }
    };
    GetOrganizationGroupSmartAutoSettingsRequest = class _GetOrganizationGroupSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupSmartAutoSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    GetOrganizationGroupSmartAutoSettingsResponse = class _GetOrganizationGroupSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canEnable = false;
        this.memberTeamConflicts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 new_chat_nudge_all_to_smart_auto 8?|4 member_team_conflicts #1*|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", SmartAutoSettings, SmartAutoMemberTeamConflict];
      }
    };
    UpdateOrganizationGroupSmartAutoSettingsRequest = class _UpdateOrganizationGroupSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupSmartAutoSettingsRequest|1 organization_id 9|2 group_id 3|3 settings #0|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", SmartAutoSettings];
      }
    };
    UpdateOrganizationGroupSmartAutoSettingsResponse = class _UpdateOrganizationGroupSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupSmartAutoSettingsResponse"];
      }
    };
    CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest = class _CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest, a, b2);
      }
      static $() {
        return ["CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest|1 organization_id 9|2 group_id 3"];
      }
    };
    CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse = class _CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enrollmentUrl = "";
        this.userProfileId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse, a, b2);
      }
      static $() {
        return ["CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse|1 enrollment_url 9|2 user_profile_id 9"];
      }
    };
    RequestOrganizationGroupAnthropicEfsRequest = class _RequestOrganizationGroupAnthropicEfsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestOrganizationGroupAnthropicEfsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestOrganizationGroupAnthropicEfsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestOrganizationGroupAnthropicEfsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestOrganizationGroupAnthropicEfsRequest, a, b2);
      }
      static $() {
        return ["RequestOrganizationGroupAnthropicEfsRequest|1 organization_id 9|2 group_id 3"];
      }
    };
    RequestOrganizationGroupAnthropicEfsResponse = class _RequestOrganizationGroupAnthropicEfsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.anthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestOrganizationGroupAnthropicEfsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestOrganizationGroupAnthropicEfsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestOrganizationGroupAnthropicEfsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestOrganizationGroupAnthropicEfsResponse, a, b2);
      }
      static $() {
        return ["RequestOrganizationGroupAnthropicEfsResponse|1 anthropic_efs_status #0", AnthropicEfsStatus];
      }
    };
    RequestOrganizationAnthropicEfsRequest = class _RequestOrganizationAnthropicEfsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestOrganizationAnthropicEfsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestOrganizationAnthropicEfsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestOrganizationAnthropicEfsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestOrganizationAnthropicEfsRequest, a, b2);
      }
      static $() {
        return ["RequestOrganizationAnthropicEfsRequest|1 organization_id 9"];
      }
    };
    RequestOrganizationAnthropicEfsResponse = class _RequestOrganizationAnthropicEfsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.anthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestOrganizationAnthropicEfsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestOrganizationAnthropicEfsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestOrganizationAnthropicEfsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestOrganizationAnthropicEfsResponse, a, b2);
      }
      static $() {
        return ["RequestOrganizationAnthropicEfsResponse|1 anthropic_efs_status #0", AnthropicEfsStatus];
      }
    };
    GetOrganizationAnthropicEfsStatusRequest = class _GetOrganizationAnthropicEfsStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationAnthropicEfsStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationAnthropicEfsStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationAnthropicEfsStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationAnthropicEfsStatusRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationAnthropicEfsStatusRequest|1 organization_id 9"];
      }
    };
    GetOrganizationAnthropicEfsStatusResponse = class _GetOrganizationAnthropicEfsStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.anthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        this.canRequestAnthropicEfs = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationAnthropicEfsStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationAnthropicEfsStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationAnthropicEfsStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationAnthropicEfsStatusResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationAnthropicEfsStatusResponse|1 anthropic_efs_status #0|2 can_request_anthropic_efs 8", AnthropicEfsStatus];
      }
    };
    ReviewAnthropicEfsRequestInternalRequest = class _ReviewAnthropicEfsRequestInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        this.decision = AnthropicEfsReviewDecision.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewAnthropicEfsRequestInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewAnthropicEfsRequestInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewAnthropicEfsRequestInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewAnthropicEfsRequestInternalRequest, a, b2);
      }
      static $() {
        return ["ReviewAnthropicEfsRequestInternalRequest|1 group_id 3 target|3 organization_id 3 target|2 decision #0", AnthropicEfsReviewDecision];
      }
    };
    ReviewAnthropicEfsRequestInternalResponse = class _ReviewAnthropicEfsRequestInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.anthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewAnthropicEfsRequestInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewAnthropicEfsRequestInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewAnthropicEfsRequestInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewAnthropicEfsRequestInternalResponse, a, b2);
      }
      static $() {
        return ["ReviewAnthropicEfsRequestInternalResponse|1 anthropic_efs_status #0", AnthropicEfsStatus];
      }
    };
    AddOrganizationGroupMembersRequest = class _AddOrganizationGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddOrganizationGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddOrganizationGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddOrganizationGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddOrganizationGroupMembersRequest, a, b2);
      }
      static $() {
        return ["AddOrganizationGroupMembersRequest|1 organization_id 9|2 group_id 3|3 user_ids 5*"];
      }
    };
    AddOrganizationGroupMembersResponse = class _AddOrganizationGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddOrganizationGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddOrganizationGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddOrganizationGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddOrganizationGroupMembersResponse, a, b2);
      }
      static $() {
        return ["AddOrganizationGroupMembersResponse|1 added_count 5"];
      }
    };
    RemoveOrganizationGroupMembersRequest = class _RemoveOrganizationGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationGroupMembersRequest, a, b2);
      }
      static $() {
        return ["RemoveOrganizationGroupMembersRequest|1 organization_id 9|2 group_id 3|3 user_ids 5*"];
      }
    };
    RemoveOrganizationGroupMembersResponse = class _RemoveOrganizationGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationGroupMembersResponse, a, b2);
      }
      static $() {
        return ["RemoveOrganizationGroupMembersResponse|1 removed_count 5"];
      }
    };