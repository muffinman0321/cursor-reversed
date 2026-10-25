RevokeBackgroundComposerSecretRequest = class _RevokeBackgroundComposerSecretRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.teamScope = false;
        this.id = 0;
        this.surface = BackgroundComposerSecretSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeBackgroundComposerSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeBackgroundComposerSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeBackgroundComposerSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeBackgroundComposerSecretRequest, a, b2);
      }
      static $() {
        return ["RevokeBackgroundComposerSecretRequest|1 name 9|2 team_scope 8|3 id 5|4 owner #0|5 surface #1", BackgroundComposerSecretOwner, BackgroundComposerSecretSurface];
      }
    };
    RevokeBackgroundComposerSecretResponse = class _RevokeBackgroundComposerSecretResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeBackgroundComposerSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeBackgroundComposerSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeBackgroundComposerSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeBackgroundComposerSecretResponse, a, b2);
      }
      static $() {
        return ["RevokeBackgroundComposerSecretResponse"];
      }
    };
    UpdateBackgroundComposerSecretRequest = class _UpdateBackgroundComposerSecretRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.teamScope = false;
        this.scopedToRepos = [];
        this.level = BackgroundComposerSecretLevel.UNSPECIFIED;
        this.id = 0;
        this.surface = BackgroundComposerSecretSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerSecretRequest, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerSecretRequest|1 name 9|2 team_scope 8|3 scoped_to_repos 9*|4 level #0|5 value 9?|6 id 5|7 owner #1|8 surface #2", BackgroundComposerSecretLevel, BackgroundComposerSecretOwner, BackgroundComposerSecretSurface];
      }
    };
    UpdateBackgroundComposerSecretResponse = class _UpdateBackgroundComposerSecretResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerSecretResponse, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerSecretResponse"];
      }
    };
    GetMcpConfigRequest = class _GetMcpConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamScope = false;
        this.teamId = 0;
        this.redactSecrets = false;
        this.expandPluginVariables = false;
        this.localOverrideRowsOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpConfigRequest, a, b2);
      }
      static $() {
        return ["GetMcpConfigRequest|1 team_scope 8|2 team_id 5|3 redact_secrets 8|4 expand_plugin_variables 8|5 local_override_rows_only 8"];
      }
    };
    McpServerMetadata = class _McpServerMetadata extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpServerMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpServerMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpServerMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpServerMetadata, a, b2);
      }
      static $() {
        return ["McpServerMetadata|1 plugin_id 3?|2 server_id 3|3 team_list_client_skip_reason 9?"];
      }
    };
    GetMcpConfigResponse = class _GetMcpConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configJson = "";
        this.serverMetadataByName = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpConfigResponse, a, b2);
      }
      static $() {
        return ["GetMcpConfigResponse|1 config_json 9|2 server_metadata_by_name 9,#0", McpServerMetadata];
      }
    };
    GetEffectiveMcpConfigForUserRequest = class _GetEffectiveMcpConfigForUserRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveMcpConfigForUserRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveMcpConfigForUserRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveMcpConfigForUserRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveMcpConfigForUserRequest, a, b2);
      }
      static $() {
        return ["GetEffectiveMcpConfigForUserRequest"];
      }
    };
    GetEffectiveMcpConfigForUserResponse = class _GetEffectiveMcpConfigForUserResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveMcpConfigForUserResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveMcpConfigForUserResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveMcpConfigForUserResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveMcpConfigForUserResponse, a, b2);
      }
      static $() {
        return ["GetEffectiveMcpConfigForUserResponse|1 config_json 9"];
      }
    };
    GrokBotPluginScope = class _GrokBotPluginScope extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agentId = "";
        this.sessionKind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotPluginScope().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotPluginScope().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotPluginScope().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotPluginScope, a, b2);
      }
      static $() {
        return ["GrokBotPluginScope|1 agent_id 9|2 session_kind 9"];
      }
    };
    GetAvailableMcpServersRequest = class _GetAvailableMcpServersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAvailableMcpServersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAvailableMcpServersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAvailableMcpServersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAvailableMcpServersRequest, a, b2);
      }
      static $() {
        return ["GetAvailableMcpServersRequest|1 grok_bot_plugin_scope #0?|2 grok_bot_agent_id 9?", GrokBotPluginScope];
      }
    };
    GetAvailableMcpServersResponse = class _GetAvailableMcpServersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.servers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAvailableMcpServersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAvailableMcpServersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAvailableMcpServersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAvailableMcpServersResponse, a, b2);
      }
      static $() {
        return ["GetAvailableMcpServersResponse|1 servers #0*", GetAvailableMcpServersResponse_McpServerInfo];
      }
    };
    GetAvailableMcpServersResponse_McpServerInfo = class _GetAvailableMcpServersResponse_McpServerInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.name = "";
        this.isTeamServer = false;
        this.enabled = false;
        this.type = "";
        this.args = [];
        this.isUnseen = false;
        this.isRequired = false;
        this.managedByTeamPluginPolicy = false;
        this.disabledByTeamAdminPolicy = false;
        this.accounts = [];
        this.hasStaticCredentialHeaders = false;
        this.servedBy = McpServedBy.UNSPECIFIED;
        this.needsGrant = false;
        this.credentialIsCursorAccount = false;
        this.singleAccount = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAvailableMcpServersResponse_McpServerInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAvailableMcpServersResponse_McpServerInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAvailableMcpServersResponse_McpServerInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAvailableMcpServersResponse_McpServerInfo, a, b2);
      }
      static $() {
        return ["GetAvailableMcpServersResponse.McpServerInfo|1 id 5|2 name 9|3 is_team_server 8|4 enabled 8|5 type 9|6 command 9?|7 args 9*|8 url 9?|9 plugin_id 3?|10 is_unseen 8|11 user_has_access_token 8?|12 is_required 8|13 managed_by_team_plugin_policy 8|14 disabled_by_team_admin_policy 8|15 server_identifier 9?|16 owning_team_id 5?|17 accounts #0*|18 has_static_credential_headers 8|19 served_by #1|20 cursor_scm_provider 9?|21 logo_url 9?|22 needs_grant 8|23 credential_is_cursor_account 8|24 merge_connector_id 9?|25 grok_connector_id 9?|26 single_account 8", GetAvailableMcpServersResponse_McpAccountInfo, McpServedBy];
      }
    };
    GetAvailableMcpServersResponse_McpAccountInfo = class _GetAvailableMcpServersResponse_McpAccountInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.accountKey = "";
        this.serverIdentifier = "";
        this.userHasAccessToken = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAvailableMcpServersResponse_McpAccountInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAvailableMcpServersResponse_McpAccountInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAvailableMcpServersResponse_McpAccountInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAvailableMcpServersResponse_McpAccountInfo, a, b2);
      }
      static $() {
        return ["GetAvailableMcpServersResponse.McpAccountInfo|1 account_key 9|2 server_identifier 9|3 user_has_access_token 8|4 account_email 9?"];
      }
    };
    GetMcpServerUsageSummaryRequest = class _GetMcpServerUsageSummaryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamScope = false;
        this.teamId = 0;
        this.serverIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpServerUsageSummaryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpServerUsageSummaryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpServerUsageSummaryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpServerUsageSummaryRequest, a, b2);
      }
      static $() {
        return ["GetMcpServerUsageSummaryRequest|1 team_scope 8|2 team_id 5|3 server_ids 3*"];
      }
    };
    McpServerUsageSummary = class _McpServerUsageSummary extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverId = protoInt64.zero;
        this.enabledUserCount = 0;
        this.automationCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpServerUsageSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpServerUsageSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpServerUsageSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpServerUsageSummary, a, b2);
      }
      static $() {
        return ["McpServerUsageSummary|1 server_id 3|2 enabled_user_count 5|3 automation_count 5"];
      }
    };
    GetMcpServerUsageSummaryResponse = class _GetMcpServerUsageSummaryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.summaries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpServerUsageSummaryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpServerUsageSummaryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpServerUsageSummaryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpServerUsageSummaryResponse, a, b2);
      }
      static $() {
        return ["GetMcpServerUsageSummaryResponse|1 summaries #0*", McpServerUsageSummary];
      }
    };
    SetMcpConfigRequest = class _SetMcpConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamScope = false;
        this.teamId = 0;
        this.configJson = "";
        this.serverRenames = {};
        this.serverIdsByName = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetMcpConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetMcpConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetMcpConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetMcpConfigRequest, a, b2);
      }
      static $() {
        return ["SetMcpConfigRequest|1 team_scope 8|2 team_id 5|3 config_json 9|4 server_renames 9,9|5 server_ids_by_name 9,3"];
      }
    };
    SetMcpConfigResponse = class _SetMcpConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetMcpConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetMcpConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetMcpConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetMcpConfigResponse, a, b2);
      }
      static $() {
        return ["SetMcpConfigResponse"];
      }
    };
    MoveUserMcpServerToTeamRequest = class _MoveUserMcpServerToTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverName = "";
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MoveUserMcpServerToTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MoveUserMcpServerToTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MoveUserMcpServerToTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MoveUserMcpServerToTeamRequest, a, b2);
      }
      static $() {
        return ["MoveUserMcpServerToTeamRequest|1 server_name 9|2 team_id 5"];
      }
    };
    MoveUserMcpServerToTeamResponse = class _MoveUserMcpServerToTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MoveUserMcpServerToTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MoveUserMcpServerToTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MoveUserMcpServerToTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MoveUserMcpServerToTeamResponse, a, b2);
      }
      static $() {
        return ["MoveUserMcpServerToTeamResponse"];
      }
    };
    GetTeamMcpPlacementDefaultRequest = class _GetTeamMcpPlacementDefaultRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMcpPlacementDefaultRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMcpPlacementDefaultRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMcpPlacementDefaultRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMcpPlacementDefaultRequest, a, b2);
      }
      static $() {
        return ["GetTeamMcpPlacementDefaultRequest|1 team_id 5"];
      }
    };
    GetTeamMcpPlacementDefaultResponse = class _GetTeamMcpPlacementDefaultResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.placementDefault = TeamMcpPlacementDefault.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMcpPlacementDefaultResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMcpPlacementDefaultResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMcpPlacementDefaultResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMcpPlacementDefaultResponse, a, b2);
      }
      static $() {
        return ["GetTeamMcpPlacementDefaultResponse|1 placement_default #0", TeamMcpPlacementDefault];
      }
    };
    UpdateTeamMcpPlacementDefaultRequest = class _UpdateTeamMcpPlacementDefaultRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.placementDefault = TeamMcpPlacementDefault.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMcpPlacementDefaultRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMcpPlacementDefaultRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMcpPlacementDefaultRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMcpPlacementDefaultRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamMcpPlacementDefaultRequest|1 team_id 5|2 placement_default #0", TeamMcpPlacementDefault];
      }
    };
    UpdateTeamMcpPlacementDefaultResponse = class _UpdateTeamMcpPlacementDefaultResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.placementDefault = TeamMcpPlacementDefault.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMcpPlacementDefaultResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMcpPlacementDefaultResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMcpPlacementDefaultResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMcpPlacementDefaultResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamMcpPlacementDefaultResponse|1 placement_default #0", TeamMcpPlacementDefault];
      }
    };
    MigrateTeamMcpServersToDefaultMarketplaceRequest = class _MigrateTeamMcpServersToDefaultMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateTeamMcpServersToDefaultMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateTeamMcpServersToDefaultMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateTeamMcpServersToDefaultMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateTeamMcpServersToDefaultMarketplaceRequest, a, b2);
      }
      static $() {
        return ["MigrateTeamMcpServersToDefaultMarketplaceRequest|1 team_id 5"];
      }
    };
    MigrateTeamMcpServersToDefaultMarketplaceResponse = class _MigrateTeamMcpServersToDefaultMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.migratedCount = 0;
        this.skippedCount = 0;
        this.defaultMarketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateTeamMcpServersToDefaultMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateTeamMcpServersToDefaultMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateTeamMcpServersToDefaultMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateTeamMcpServersToDefaultMarketplaceResponse, a, b2);
      }
      static $() {
        return ["MigrateTeamMcpServersToDefaultMarketplaceResponse|1 migrated_count 5|2 skipped_count 5|3 default_marketplace_id 3"];
      }
    };
    UpdateUserDefaultMcpSettingsRequest = class _UpdateUserDefaultMcpSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabledServerIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserDefaultMcpSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserDefaultMcpSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserDefaultMcpSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserDefaultMcpSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateUserDefaultMcpSettingsRequest|1 enabled_server_ids 5*"];
      }
    };
    UpdateUserDefaultMcpSettingsResponse = class _UpdateUserDefaultMcpSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserDefaultMcpSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserDefaultMcpSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserDefaultMcpSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserDefaultMcpSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateUserDefaultMcpSettingsResponse"];
      }
    };
    MarkMcpServersSeenRequest = class _MarkMcpServersSeenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkMcpServersSeenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkMcpServersSeenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkMcpServersSeenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkMcpServersSeenRequest, a, b2);
      }
      static $() {
        return ["MarkMcpServersSeenRequest|1 server_ids 5*"];
      }
    };
    MarkMcpServersSeenResponse = class _MarkMcpServersSeenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkMcpServersSeenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkMcpServersSeenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkMcpServersSeenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkMcpServersSeenResponse, a, b2);
      }
      static $() {
        return ["MarkMcpServersSeenResponse"];
      }
    };
    StoreMcpOAuthTokenRequest = class _StoreMcpOAuthTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StoreMcpOAuthTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StoreMcpOAuthTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StoreMcpOAuthTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StoreMcpOAuthTokenRequest, a, b2);
      }
      static $() {
        return ["StoreMcpOAuthTokenRequest|1 server_url 9|2 refresh_token 9?|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 access_token 9?|7 service_account_id 9?|8 client_token_created_at_ms 3?|9 source 9?|10 account_key 9"];
      }
    };
    StoreMcpOAuthTokenResponse = class _StoreMcpOAuthTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.applied = false;
        this.skippedBecauseBackendNewer = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StoreMcpOAuthTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StoreMcpOAuthTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StoreMcpOAuthTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StoreMcpOAuthTokenResponse, a, b2);
      }
      static $() {
        return ["StoreMcpOAuthTokenResponse|1 updated_at_ms 3?|2 applied 8|3 skipped_because_backend_newer 8"];
      }
    };
    GetMcpOAuthTokensRequest = class _GetMcpOAuthTokensRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrls = [];
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpOAuthTokensRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpOAuthTokensRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpOAuthTokensRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpOAuthTokensRequest, a, b2);
      }
      static $() {
        return ["GetMcpOAuthTokensRequest|1 server_urls 9*|2 service_account_id 9?|3 account_key 9"];
      }
    };
    GetMcpOAuthTokensResponse = class _GetMcpOAuthTokensResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpOAuthTokensResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpOAuthTokensResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpOAuthTokensResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpOAuthTokensResponse, a, b2);
      }
      static $() {
        return ["GetMcpOAuthTokensResponse|1 entries #0*", GetMcpOAuthTokensResponse_Entry];
      }
    };
    GetMcpOAuthTokensResponse_Entry = class _GetMcpOAuthTokensResponse_Entry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.updatedAtMs = protoInt64.zero;
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpOAuthTokensResponse_Entry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpOAuthTokensResponse_Entry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpOAuthTokensResponse_Entry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpOAuthTokensResponse_Entry, a, b2);
      }
      static $() {
        return ["GetMcpOAuthTokensResponse.Entry|1 server_url 9|2 token_data #0|3 updated_at_ms 3|4 account_key 9", McpOAuthStoredData];
      }
    };
    ListSandMcpToolsRequest = class _ListSandMcpToolsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandMcpToolsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandMcpToolsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandMcpToolsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandMcpToolsRequest, a, b2);
      }
      static $() {
        return ["ListSandMcpToolsRequest|1 server_identifiers 9*|2 mcp_config_json 9?|3 grok_bot_plugin_scope #0?", GrokBotPluginScope];
      }
    };
    ListSandMcpToolsResponse = class _ListSandMcpToolsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.servers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandMcpToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandMcpToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandMcpToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandMcpToolsResponse, a, b2);
      }
      static $() {
        return ["ListSandMcpToolsResponse|1 servers #0*", ListSandMcpToolsResponse_Server];
      }
    };