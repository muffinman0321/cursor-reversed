CreateSupportImpersonationSessionInternalRequest = class _CreateSupportImpersonationSessionInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.targetUserId = protoInt64.zero;
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateSupportImpersonationSessionInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateSupportImpersonationSessionInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateSupportImpersonationSessionInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateSupportImpersonationSessionInternalRequest, a, b2);
      }
      static $() {
        return ["CreateSupportImpersonationSessionInternalRequest|1 target_user_id 3|2 reason 9"];
      }
    };
    CreateSupportImpersonationSessionInternalResponse = class _CreateSupportImpersonationSessionInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redemptionCode = "";
        this.targetEmail = "";
        this.targetAuthId = "";
        this.redemptionExpiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateSupportImpersonationSessionInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateSupportImpersonationSessionInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateSupportImpersonationSessionInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateSupportImpersonationSessionInternalResponse, a, b2);
      }
      static $() {
        return ["CreateSupportImpersonationSessionInternalResponse|1 redemption_code 9|2 target_email 9|3 target_auth_id 9|4 redemption_expires_at_ms 3"];
      }
    };
    RemoveOrganizationMemberInternalRequest = class _RemoveOrganizationMemberInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationPublicId = "";
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationMemberInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationMemberInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationMemberInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationMemberInternalRequest, a, b2);
      }
      static $() {
        return ["RemoveOrganizationMemberInternalRequest|1 organization_public_id 9|2 user_id 5"];
      }
    };
    RemoveOrganizationMemberInternalResponse = class _RemoveOrganizationMemberInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removed = false;
        this.removedTeamIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationMemberInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationMemberInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationMemberInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationMemberInternalResponse, a, b2);
      }
      static $() {
        return ["RemoveOrganizationMemberInternalResponse|1 removed 8|2 removed_team_ids 5*"];
      }
    };
    SubmitPluginForApprovalRequest = class _SubmitPluginForApprovalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitPluginForApprovalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitPluginForApprovalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitPluginForApprovalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitPluginForApprovalRequest, a, b2);
      }
      static $() {
        return ["SubmitPluginForApprovalRequest|1 plugin_id 3"];
      }
    };
    SubmitPluginForApprovalResponse = class _SubmitPluginForApprovalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitPluginForApprovalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitPluginForApprovalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitPluginForApprovalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitPluginForApprovalResponse, a, b2);
      }
      static $() {
        return ["SubmitPluginForApprovalResponse|1 plugin #0", Plugin];
      }
    };
    ApprovePluginRequest = class _ApprovePluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApprovePluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApprovePluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApprovePluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApprovePluginRequest, a, b2);
      }
      static $() {
        return ["ApprovePluginRequest|1 plugin_id 3"];
      }
    };
    ApprovePluginResponse = class _ApprovePluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApprovePluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApprovePluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApprovePluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApprovePluginResponse, a, b2);
      }
      static $() {
        return ["ApprovePluginResponse|1 plugin #0", Plugin];
      }
    };
    RejectPluginRequest = class _RejectPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RejectPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RejectPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RejectPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RejectPluginRequest, a, b2);
      }
      static $() {
        return ["RejectPluginRequest|1 plugin_id 3|2 reason 9?"];
      }
    };
    RejectPluginResponse = class _RejectPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RejectPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RejectPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RejectPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RejectPluginResponse, a, b2);
      }
      static $() {
        return ["RejectPluginResponse|1 plugin #0", Plugin];
      }
    };
    ListUserPluginInstallsRequest = class _ListUserPluginInstallsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUserPluginInstallsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUserPluginInstallsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUserPluginInstallsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUserPluginInstallsRequest, a, b2);
      }
      static $() {
        return ["ListUserPluginInstallsRequest|1 use_replica 8?"];
      }
    };
    ListUserPluginInstallsResponse = class _ListUserPluginInstallsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUserPluginInstallsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUserPluginInstallsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUserPluginInstallsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUserPluginInstallsResponse, a, b2);
      }
      static $() {
        return ["ListUserPluginInstallsResponse|1 installs #0*", UserPluginInstall];
      }
    };
    InstallUserPluginRequest = class _InstallUserPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InstallUserPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InstallUserPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InstallUserPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallUserPluginRequest, a, b2);
      }
      static $() {
        return ["InstallUserPluginRequest|1 plugin_id 3|4 pinned_git_ref 9?|5 variables #0", Struct];
      }
    };
    InstallUserPluginResponse = class _InstallUserPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InstallUserPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InstallUserPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InstallUserPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallUserPluginResponse, a, b2);
      }
      static $() {
        return ["InstallUserPluginResponse|1 install #0", UserPluginInstall];
      }
    };
    UpdateUserPluginInstallRequest = class _UpdateUserPluginInstallRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserPluginInstallRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserPluginInstallRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserPluginInstallRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserPluginInstallRequest, a, b2);
      }
      static $() {
        return ["UpdateUserPluginInstallRequest|1 plugin_id 3|3 is_enabled 8?|5 pinned_git_ref 9?|6 variables #0", Struct];
      }
    };
    UpdateUserPluginInstallResponse = class _UpdateUserPluginInstallResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserPluginInstallResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserPluginInstallResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserPluginInstallResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserPluginInstallResponse, a, b2);
      }
      static $() {
        return ["UpdateUserPluginInstallResponse|1 install #0", UserPluginInstall];
      }
    };
    UninstallUserPluginRequest = class _UninstallUserPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UninstallUserPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UninstallUserPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UninstallUserPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UninstallUserPluginRequest, a, b2);
      }
      static $() {
        return ["UninstallUserPluginRequest|1 plugin_id 3"];
      }
    };
    UninstallUserPluginResponse = class _UninstallUserPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UninstallUserPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UninstallUserPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UninstallUserPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UninstallUserPluginResponse, a, b2);
      }
      static $() {
        return ["UninstallUserPluginResponse|1 success 8"];
      }
    };
    TeamPluginPopularityCount = class _TeamPluginPopularityCount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.memberInstallCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamPluginPopularityCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamPluginPopularityCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamPluginPopularityCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamPluginPopularityCount, a, b2);
      }
      static $() {
        return ["TeamPluginPopularityCount|1 plugin_id 3|2 member_install_count 5"];
      }
    };
    GetTeamPluginPopularityRequest = class _GetTeamPluginPopularityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPluginPopularityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPluginPopularityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPluginPopularityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPluginPopularityRequest, a, b2);
      }
      static $() {
        return ["GetTeamPluginPopularityRequest|1 team_id 5|2 use_replica 8?"];
      }
    };
    GetTeamPluginPopularityResponse = class _GetTeamPluginPopularityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.counts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPluginPopularityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPluginPopularityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPluginPopularityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPluginPopularityResponse, a, b2);
      }
      static $() {
        return ["GetTeamPluginPopularityResponse|1 counts #0*", TeamPluginPopularityCount];
      }
    };
    GetTeamPluginPrimitiveUsageRequest = class _GetTeamPluginPrimitiveUsageRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.primitiveType = PluginPrimitiveType.UNSPECIFIED;
        this.interval = PluginPrimitiveUsageInterval.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPluginPrimitiveUsageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPluginPrimitiveUsageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPluginPrimitiveUsageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPluginPrimitiveUsageRequest, a, b2);
      }
      static $() {
        return ["GetTeamPluginPrimitiveUsageRequest|1 team_id 5|2 primitive_type #0|3 interval #1|4 limit 5?|5 page_number 5?", PluginPrimitiveType, PluginPrimitiveUsageInterval];
      }
    };
    TeamPluginPrimitiveUsageRow = class _TeamPluginPrimitiveUsageRow extends __protoMessage3116 {
      constructor(data) {
        super();
        this.primitiveName = "";
        this.pluginId = protoInt64.zero;
        this.primitiveType = PluginPrimitiveType.UNSPECIFIED;
        this.usageCount = protoInt64.zero;
        this.humanUsageCount = protoInt64.zero;
        this.agentUsageCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamPluginPrimitiveUsageRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamPluginPrimitiveUsageRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamPluginPrimitiveUsageRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamPluginPrimitiveUsageRow, a, b2);
      }
      static $() {
        return ["TeamPluginPrimitiveUsageRow|1 primitive_name 9|2 plugin_id 3|3 primitive_type #0|4 usage_count 4|5 human_usage_count 4|6 agent_usage_count 4", PluginPrimitiveType];
      }
    };
    GetTeamPluginPrimitiveUsageResponse = class _GetTeamPluginPrimitiveUsageResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rows = [];
        this.hasMore = false;
        this.pageSize = 0;
        this.pageNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPluginPrimitiveUsageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPluginPrimitiveUsageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPluginPrimitiveUsageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPluginPrimitiveUsageResponse, a, b2);
      }
      static $() {
        return ["GetTeamPluginPrimitiveUsageResponse|1 rows #0*|2 has_more 8|3 page_size 5|4 page_number 5", TeamPluginPrimitiveUsageRow];
      }
    };
    ListTeamAvailableMarketplacePluginsRequest = class _ListTeamAvailableMarketplacePluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamAvailableMarketplacePluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamAvailableMarketplacePluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamAvailableMarketplacePluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamAvailableMarketplacePluginsRequest, a, b2);
      }
      static $() {
        return ["ListTeamAvailableMarketplacePluginsRequest|1 team_id 5|2 search 9?|3 page_size 5?|4 page_token 9?|5 sort_by_team_popularity 8?|6 offset 5?"];
      }
    };
    ListTeamAvailableMarketplacePluginsResponse = class _ListTeamAvailableMarketplacePluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamAvailableMarketplacePluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamAvailableMarketplacePluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamAvailableMarketplacePluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamAvailableMarketplacePluginsResponse, a, b2);
      }
      static $() {
        return ["ListTeamAvailableMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 total_count 5?", Plugin];
      }
    };
    GetTeamPinnedMarketplacePluginsRequest = class _GetTeamPinnedMarketplacePluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPinnedMarketplacePluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPinnedMarketplacePluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPinnedMarketplacePluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPinnedMarketplacePluginsRequest, a, b2);
      }
      static $() {
        return ["GetTeamPinnedMarketplacePluginsRequest|1 team_id 5"];
      }
    };
    GetTeamPinnedMarketplacePluginsResponse = class _GetTeamPinnedMarketplacePluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPinnedMarketplacePluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPinnedMarketplacePluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPinnedMarketplacePluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPinnedMarketplacePluginsResponse, a, b2);
      }
      static $() {
        return ["GetTeamPinnedMarketplacePluginsResponse|1 plugins #0*", Plugin];
      }
    };
    UpdateTeamPinnedMarketplacePluginsRequest = class _UpdateTeamPinnedMarketplacePluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pluginIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPinnedMarketplacePluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPinnedMarketplacePluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPinnedMarketplacePluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPinnedMarketplacePluginsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamPinnedMarketplacePluginsRequest|1 team_id 5|2 plugin_ids 3*"];
      }
    };
    UpdateTeamPinnedMarketplacePluginsResponse = class _UpdateTeamPinnedMarketplacePluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPinnedMarketplacePluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPinnedMarketplacePluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPinnedMarketplacePluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPinnedMarketplacePluginsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamPinnedMarketplacePluginsResponse|1 plugins #0*", Plugin];
      }
    };
    InstallTeamPluginRequest = class _InstallTeamPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InstallTeamPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InstallTeamPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InstallTeamPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallTeamPluginRequest, a, b2);
      }
      static $() {
        return ["InstallTeamPluginRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
      }
    };
    TeamPluginMcpServer = class _TeamPluginMcpServer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverId = protoInt64.zero;
        this.name = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamPluginMcpServer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamPluginMcpServer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamPluginMcpServer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamPluginMcpServer, a, b2);
      }
      static $() {
        return ["TeamPluginMcpServer|1 server_id 3|2 name 9|3 type 9"];
      }
    };
    InstallTeamPluginResponse = class _InstallTeamPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mcpServers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InstallTeamPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InstallTeamPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InstallTeamPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallTeamPluginResponse, a, b2);
      }
      static $() {
        return ["InstallTeamPluginResponse|1 install #0|2 mcp_servers #1*", TeamPluginInstall, TeamPluginMcpServer];
      }
    };
    UpdateTeamPluginInstallRequest = class _UpdateTeamPluginInstallRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPluginInstallRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPluginInstallRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPluginInstallRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPluginInstallRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamPluginInstallRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
      }
    };
    UpdateTeamPluginInstallResponse = class _UpdateTeamPluginInstallResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPluginInstallResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPluginInstallResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPluginInstallResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPluginInstallResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamPluginInstallResponse|1 install #0", TeamPluginInstall];
      }
    };
    UninstallTeamPluginRequest = class _UninstallTeamPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UninstallTeamPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UninstallTeamPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UninstallTeamPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UninstallTeamPluginRequest, a, b2);
      }
      static $() {
        return ["UninstallTeamPluginRequest|1 team_id 5|2 plugin_id 3"];
      }
    };
    UninstallTeamPluginResponse = class _UninstallTeamPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UninstallTeamPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UninstallTeamPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UninstallTeamPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UninstallTeamPluginResponse, a, b2);
      }
      static $() {
        return ["UninstallTeamPluginResponse|1 success 8"];
      }
    };
    GetEffectiveUserPluginsRequest = class _GetEffectiveUserPluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.excludeConfiguredVariables = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveUserPluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveUserPluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveUserPluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveUserPluginsRequest, a, b2);
      }
      static $() {
        return ["GetEffectiveUserPluginsRequest|1 use_replica 8?|2 team_id 5?|4 exclude_configured_variables 8"];
      }
    };
    EffectivePlugin = class _EffectivePlugin extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isTeamRequired = false;
        this.isEnabled = false;
        this.hasTeamConfiguredVariables = false;
        this.installMode = EffectivePluginInstallMode.UNSPECIFIED;
        this.configuredVariableKeys = [];
        this.servedBy = McpServedBy.UNSPECIFIED;
        this.viewerCanUnpublish = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EffectivePlugin().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EffectivePlugin().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EffectivePlugin().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EffectivePlugin, a, b2);
      }
      static $() {
        return ["EffectivePlugin|1 plugin #0|3 is_team_required 8|4 is_enabled 8|6 pinned_git_ref 9?|7 configured_variables #1|8 has_team_configured_variables 8|9 inline_content_json 9?|10 install_mode #2|11 configured_variable_keys 9*|12 served_by #3|13 viewer_can_unpublish 8", Plugin, Struct, EffectivePluginInstallMode, McpServedBy];
      }
    };