CompleteSharepointOauthResponse = class _CompleteSharepointOauthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteSharepointOauthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteSharepointOauthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteSharepointOauthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteSharepointOauthResponse, a, b2);
      }
      static $() {
        return ["CompleteSharepointOauthResponse"];
      }
    };
    GetTeamSharepointConnectorRequest = class _GetTeamSharepointConnectorRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSharepointConnectorRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSharepointConnectorRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSharepointConnectorRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSharepointConnectorRequest, a, b2);
      }
      static $() {
        return ["GetTeamSharepointConnectorRequest|1 team_id 5?"];
      }
    };
    GetTeamSharepointConnectorResponse = class _GetTeamSharepointConnectorResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connected = false;
        this.signedIn = false;
        this.applicationPermissions = false;
        this.connectorId = "";
        this.writeExists = false;
        this.writeConnectorId = "";
        this.writeNeedsSignIn = false;
        this.writeConnected = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSharepointConnectorResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSharepointConnectorResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSharepointConnectorResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSharepointConnectorResponse, a, b2);
      }
      static $() {
        return ["GetTeamSharepointConnectorResponse|1 connected 8|2 signed_in 8|3 application_permissions 8|4 connector_id 9|5 write_exists 8|6 write_connector_id 9|7 write_needs_sign_in 8|8 write_connected 8"];
      }
    };
    SetTeamSharepointAllowedSitesRequest = class _SetTeamSharepointAllowedSitesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectorId = "";
        this.allowedSiteIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamSharepointAllowedSitesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamSharepointAllowedSitesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamSharepointAllowedSitesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamSharepointAllowedSitesRequest, a, b2);
      }
      static $() {
        return ["SetTeamSharepointAllowedSitesRequest|1 team_id 5?|2 connector_id 9|3 allowed_site_ids 9*"];
      }
    };
    SetTeamSharepointAllowedSitesResponse = class _SetTeamSharepointAllowedSitesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamSharepointAllowedSitesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamSharepointAllowedSitesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamSharepointAllowedSitesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamSharepointAllowedSitesResponse, a, b2);
      }
      static $() {
        return ["SetTeamSharepointAllowedSitesResponse"];
      }
    };
    DisconnectTeamSharepointRequest = class _DisconnectTeamSharepointRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectTeamSharepointRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectTeamSharepointRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectTeamSharepointRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectTeamSharepointRequest, a, b2);
      }
      static $() {
        return ["DisconnectTeamSharepointRequest|1 team_id 5?"];
      }
    };
    DisconnectTeamSharepointResponse = class _DisconnectTeamSharepointResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectTeamSharepointResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectTeamSharepointResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectTeamSharepointResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectTeamSharepointResponse, a, b2);
      }
      static $() {
        return ["DisconnectTeamSharepointResponse"];
      }
    };
    SetTeamMarketplacePluginPolicyVariablesResponse = class _SetTeamMarketplacePluginPolicyVariablesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplacePluginPolicyVariablesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplacePluginPolicyVariablesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplacePluginPolicyVariablesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplacePluginPolicyVariablesResponse, a, b2);
      }
      static $() {
        return ["SetTeamMarketplacePluginPolicyVariablesResponse|1 auth_url 9?|2 admin_consent_url 9?|3 connector_id 9?"];
      }
    };
    LinkPluginsToTeamMarketplaceRequest = class _LinkPluginsToTeamMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginIds = [];
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkPluginsToTeamMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkPluginsToTeamMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkPluginsToTeamMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkPluginsToTeamMarketplaceRequest, a, b2);
      }
      static $() {
        return ["LinkPluginsToTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
      }
    };
    LinkPluginsToTeamMarketplaceResponse = class _LinkPluginsToTeamMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkPluginsToTeamMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkPluginsToTeamMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkPluginsToTeamMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkPluginsToTeamMarketplaceResponse, a, b2);
      }
      static $() {
        return ["LinkPluginsToTeamMarketplaceResponse|1 success 8"];
      }
    };
    UnlinkPluginsFromTeamMarketplaceRequest = class _UnlinkPluginsFromTeamMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginIds = [];
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkPluginsFromTeamMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkPluginsFromTeamMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkPluginsFromTeamMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkPluginsFromTeamMarketplaceRequest, a, b2);
      }
      static $() {
        return ["UnlinkPluginsFromTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
      }
    };
    UnlinkPluginsFromTeamMarketplaceResponse = class _UnlinkPluginsFromTeamMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkPluginsFromTeamMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkPluginsFromTeamMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkPluginsFromTeamMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkPluginsFromTeamMarketplaceResponse, a, b2);
      }
      static $() {
        return ["UnlinkPluginsFromTeamMarketplaceResponse|1 success 8"];
      }
    };
    PreviewTeamMarketplaceMcpImpactRequest = class _PreviewTeamMarketplaceMcpImpactRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMarketplaceMcpImpactRequest, a, b2);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactRequest|1 marketplace_id 3|2 team_id 5?|3 set_policies #0 action|4 remove_marketplace #1 action", PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview, PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview];
      }
    };
    PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview = class _PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview extends __protoMessage3116 {
      constructor(data) {
        super();
        this.policies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview, a, b2);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview|1 policies #0*", SetTeamMarketplacePluginPoliciesRequest_Policy];
      }
    };
    PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview = class _PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview, a, b2);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview"];
      }
    };
    PreviewTeamMarketplaceMcpImpactResponse = class _PreviewTeamMarketplaceMcpImpactResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.impactedPlugins = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMarketplaceMcpImpactResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMarketplaceMcpImpactResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMarketplaceMcpImpactResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMarketplaceMcpImpactResponse, a, b2);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactResponse|1 impacted_plugins #0*", PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin];
      }
    };
    PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin = class _PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.pluginName = "";
        this.mcpServerNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin, a, b2);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin|1 plugin_id 3|2 plugin_name 9|3 mcp_server_names 9*"];
      }
    };
    GetPullRequestForBranchRequest = class _GetPullRequestForBranchRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestForBranchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestForBranchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestForBranchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestForBranchRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
      }
    };
    GetPullRequestForBranchResponse = class _GetPullRequestForBranchResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestForBranchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestForBranchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestForBranchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestForBranchResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestForBranchResponse|1 pr_url 9|2 pr_urls 9*"];
      }
    };
    GetManagedSkillsRequest = class _GetManagedSkillsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetManagedSkillsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetManagedSkillsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetManagedSkillsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetManagedSkillsRequest, a, b2);
      }
      static $() {
        return ["GetManagedSkillsRequest"];
      }
    };
    ManagedSkill = class _ManagedSkill extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.description = "";
        this.content = "";
        this.disableModelInvocation = false;
        this.environments = [];
        this.disabledEnvironments = [];
        this.resources = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ManagedSkill().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ManagedSkill().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ManagedSkill().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ManagedSkill, a, b2);
      }
      static $() {
        return ["ManagedSkill|1 id 9|2 description 9|3 content 9|4 disable_model_invocation 8|5 environments 9*|6 disabled_environments 9*|7 enabled 8?|8 custom_mode #0?|9 resources 9,9", CustomModeDescriptor];
      }
    };
    GetManagedSkillsResponse = class _GetManagedSkillsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skills = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetManagedSkillsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetManagedSkillsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetManagedSkillsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetManagedSkillsResponse, a, b2);
      }
      static $() {
        return ["GetManagedSkillsResponse|1 skills #0*", ManagedSkill];
      }
    };
    GetCursorUserStateRequest = class _GetCursorUserStateRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorUserStateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorUserStateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorUserStateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorUserStateRequest, a, b2);
      }
      static $() {
        return ["GetCursorUserStateRequest"];
      }
    };
    GetCursorUserStateResponse = class _GetCursorUserStateResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorUserStateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorUserStateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorUserStateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorUserStateResponse, a, b2);
      }
      static $() {
        return ["GetCursorUserStateResponse|1 state #0", Struct];
      }
    };
    SetJobDataRequest = class _SetJobDataRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.jobRole = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetJobDataRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetJobDataRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetJobDataRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetJobDataRequest, a, b2);
      }
      static $() {
        return ["SetJobDataRequest|1 job_role 9|2 use_case 9?"];
      }
    };
    SetJobDataResponse = class _SetJobDataResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetJobDataResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetJobDataResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetJobDataResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetJobDataResponse, a, b2);
      }
      static $() {
        return ["SetJobDataResponse"];
      }
    };
    GetJiraInstallUrlRequest = class _GetJiraInstallUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraInstallUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraInstallUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraInstallUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraInstallUrlRequest, a, b2);
      }
      static $() {
        return ["GetJiraInstallUrlRequest"];
      }
    };
    GetJiraInstallUrlResponse = class _GetJiraInstallUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraInstallUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraInstallUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraInstallUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraInstallUrlResponse, a, b2);
      }
      static $() {
        return ["GetJiraInstallUrlResponse|1 install_url 9"];
      }
    };
    LinkJiraInstallationRequest = class _LinkJiraInstallationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = "";
        this.teamId = 0;
        this.installToken = "";
        this.setupCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkJiraInstallationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkJiraInstallationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkJiraInstallationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkJiraInstallationRequest, a, b2);
      }
      static $() {
        return ["LinkJiraInstallationRequest|1 installation_id 9|2 team_id 5|3 install_token 9|4 setup_code 9"];
      }
    };
    LinkJiraInstallationResponse = class _LinkJiraInstallationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkJiraInstallationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkJiraInstallationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkJiraInstallationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkJiraInstallationResponse, a, b2);
      }
      static $() {
        return ["LinkJiraInstallationResponse|1 success 8"];
      }
    };
    GetJiraStatusRequest = class _GetJiraStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraStatusRequest, a, b2);
      }
      static $() {
        return ["GetJiraStatusRequest|1 team_id 5"];
      }
    };
    GetJiraStatusResponse = class _GetJiraStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraStatusResponse, a, b2);
      }
      static $() {
        return ["GetJiraStatusResponse|1 status 9|2 site_name 9?|3 base_url 9?"];
      }
    };
    JiraInstallation = class _JiraInstallation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = "";
        this.cloudId = "";
        this.siteName = "";
        this.baseUrl = "";
        this.linkedUserCount = 0;
        this.activeTaskCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JiraInstallation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JiraInstallation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JiraInstallation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JiraInstallation, a, b2);
      }
      static $() {
        return ["JiraInstallation|1 installation_id 9|2 cloud_id 9|3 site_name 9|4 base_url 9|5 linked_user_count 13|6 active_task_count 13"];
      }
    };
    ListJiraInstallationsRequest = class _ListJiraInstallationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListJiraInstallationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListJiraInstallationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListJiraInstallationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListJiraInstallationsRequest, a, b2);
      }
      static $() {
        return ["ListJiraInstallationsRequest|1 team_id 5"];
      }
    };
    ListJiraInstallationsResponse = class _ListJiraInstallationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListJiraInstallationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListJiraInstallationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListJiraInstallationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListJiraInstallationsResponse, a, b2);
      }
      static $() {
        return ["ListJiraInstallationsResponse|1 installations #0*", JiraInstallation];
      }
    };
    GetBitbucketForgeStatusRequest = class _GetBitbucketForgeStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBitbucketForgeStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBitbucketForgeStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBitbucketForgeStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBitbucketForgeStatusRequest, a, b2);
      }
      static $() {
        return ["GetBitbucketForgeStatusRequest|1 team_id 5"];
      }
    };
    GetBitbucketForgeStatusResponse = class _GetBitbucketForgeStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBitbucketForgeStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBitbucketForgeStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBitbucketForgeStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBitbucketForgeStatusResponse, a, b2);
      }
      static $() {
        return ["GetBitbucketForgeStatusResponse|1 status 9|2 workspace_name 9?|3 base_url 9?|4 workspace_settings_url 9?"];
      }
    };
    DisconnectJiraRequest = class _DisconnectJiraRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectJiraRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectJiraRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectJiraRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectJiraRequest, a, b2);
      }
      static $() {
        return ["DisconnectJiraRequest|1 team_id 5|2 cloud_id 9?"];
      }
    };
    DisconnectJiraResponse = class _DisconnectJiraResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectJiraResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectJiraResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectJiraResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectJiraResponse, a, b2);
      }
      static $() {
        return ["DisconnectJiraResponse"];
      }
    };
    DisconnectBitbucketForgeRequest = class _DisconnectBitbucketForgeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectBitbucketForgeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectBitbucketForgeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectBitbucketForgeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectBitbucketForgeRequest, a, b2);
      }
      static $() {
        return ["DisconnectBitbucketForgeRequest|1 team_id 5"];
      }
    };