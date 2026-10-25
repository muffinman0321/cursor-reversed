GetEffectiveUserPluginsResponse = class _GetEffectiveUserPluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        this.marketplaces = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveUserPluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveUserPluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveUserPluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveUserPluginsResponse, a, b2);
      }
      static $() {
        return ["GetEffectiveUserPluginsResponse|1 plugins #0*|2 marketplaces #1*", EffectivePlugin, Marketplace];
      }
    };
    PluginRef = class _PluginRef extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PluginRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PluginRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PluginRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PluginRef, a, b2);
      }
      static $() {
        return ["PluginRef|1 name 9|2 marketplace_name 9?"];
      }
    };
    ResolvePluginsByRefRequest = class _ResolvePluginsByRefRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.refs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolvePluginsByRefRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolvePluginsByRefRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolvePluginsByRefRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolvePluginsByRefRequest, a, b2);
      }
      static $() {
        return ["ResolvePluginsByRefRequest|1 refs #0*", PluginRef];
      }
    };
    ResolvePluginsByRefResponse = class _ResolvePluginsByRefResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolvePluginsByRefResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolvePluginsByRefResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolvePluginsByRefResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolvePluginsByRefResponse, a, b2);
      }
      static $() {
        return ["ResolvePluginsByRefResponse|1 plugins #0*", Plugin];
      }
    };
    ListMarketplacesRequest = class _ListMarketplacesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMarketplacesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMarketplacesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMarketplacesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMarketplacesRequest, a, b2);
      }
      static $() {
        return ["ListMarketplacesRequest"];
      }
    };
    ListMarketplacesResponse = class _ListMarketplacesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaces = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMarketplacesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMarketplacesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMarketplacesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMarketplacesResponse, a, b2);
      }
      static $() {
        return ["ListMarketplacesResponse|1 marketplaces #0*", Marketplace];
      }
    };
    AddMarketplaceRequest = class _AddMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.gitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddMarketplaceRequest, a, b2);
      }
      static $() {
        return ["AddMarketplaceRequest|1 name 9|2 git_url 9|3 git_ref 9?|4 display_name 9?|5 description 9?|6 team_id 5?|7 auto_reindex 8?"];
      }
    };
    AddMarketplaceResponse = class _AddMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddMarketplaceResponse, a, b2);
      }
      static $() {
        return ["AddMarketplaceResponse|1 marketplace #0", Marketplace];
      }
    };
    GetOrCreateDefaultTeamMarketplaceRequest = class _GetOrCreateDefaultTeamMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrCreateDefaultTeamMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrCreateDefaultTeamMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrCreateDefaultTeamMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrCreateDefaultTeamMarketplaceRequest, a, b2);
      }
      static $() {
        return ["GetOrCreateDefaultTeamMarketplaceRequest|1 team_id 5"];
      }
    };
    GetOrCreateDefaultTeamMarketplaceResponse = class _GetOrCreateDefaultTeamMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrCreateDefaultTeamMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrCreateDefaultTeamMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrCreateDefaultTeamMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrCreateDefaultTeamMarketplaceResponse, a, b2);
      }
      static $() {
        return ["GetOrCreateDefaultTeamMarketplaceResponse|1 marketplace_id 3"];
      }
    };
    UpdateMarketplaceRequest = class _UpdateMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateMarketplaceRequest, a, b2);
      }
      static $() {
        return ["UpdateMarketplaceRequest|1 marketplace_id 3|2 name 9?|3 description 9?|4 auto_reindex 8?|5 team_id 5?|6 display_name 9?|7 allow_user_publish 8?"];
      }
    };
    UpdateMarketplaceResponse = class _UpdateMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateMarketplaceResponse, a, b2);
      }
      static $() {
        return ["UpdateMarketplaceResponse|1 marketplace #0", Marketplace];
      }
    };
    RemoveMarketplaceRequest = class _RemoveMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveMarketplaceRequest, a, b2);
      }
      static $() {
        return ["RemoveMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
      }
    };
    RemoveMarketplaceResponse = class _RemoveMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveMarketplaceResponse, a, b2);
      }
      static $() {
        return ["RemoveMarketplaceResponse|1 success 8"];
      }
    };
    RefreshMarketplaceRequest = class _RefreshMarketplaceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RefreshMarketplaceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RefreshMarketplaceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RefreshMarketplaceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshMarketplaceRequest, a, b2);
      }
      static $() {
        return ["RefreshMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
      }
    };
    RefreshMarketplaceResponse = class _RefreshMarketplaceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginsIndexed = 0;
        this.pluginsUpdated = 0;
        this.pluginsDeprecated = 0;
        this.deprecatedPluginNames = [];
        this.errors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RefreshMarketplaceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RefreshMarketplaceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RefreshMarketplaceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshMarketplaceResponse, a, b2);
      }
      static $() {
        return ["RefreshMarketplaceResponse|1 marketplace #0|2 plugins_indexed 5|3 plugins_updated 5|4 plugins_deprecated 5|5 deprecated_plugin_names 9*|6 errors 9*", Marketplace];
      }
    };
    ReindexAndApplyTeamMarketplaceChangesRequest = class _ReindexAndApplyTeamMarketplaceChangesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReindexAndApplyTeamMarketplaceChangesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReindexAndApplyTeamMarketplaceChangesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReindexAndApplyTeamMarketplaceChangesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReindexAndApplyTeamMarketplaceChangesRequest, a, b2);
      }
      static $() {
        return ["ReindexAndApplyTeamMarketplaceChangesRequest|1 marketplace_id 3|2 git_ref 9?|3 commit_sha 9?|4 team_id 5?"];
      }
    };
    ReindexAndApplyTeamMarketplaceChangesResponse = class _ReindexAndApplyTeamMarketplaceChangesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.plugins = [];
        this.removedPluginNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReindexAndApplyTeamMarketplaceChangesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReindexAndApplyTeamMarketplaceChangesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReindexAndApplyTeamMarketplaceChangesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReindexAndApplyTeamMarketplaceChangesResponse, a, b2);
      }
      static $() {
        return ["ReindexAndApplyTeamMarketplaceChangesResponse|1 marketplace_id 3|2 plugins #0*|3 removed_plugin_names 9*", RegisteredPlugin];
      }
    };
    RegisterMarketplaceAndPluginsRequest = class _RegisterMarketplaceAndPluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitUrl = "";
        this.gitRef = "";
        this.marketplaceName = "";
        this.plugins = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterMarketplaceAndPluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterMarketplaceAndPluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterMarketplaceAndPluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterMarketplaceAndPluginsRequest, a, b2);
      }
      static $() {
        return ["RegisterMarketplaceAndPluginsRequest|1 git_url 9|2 git_ref 9|3 marketplace_name 9|4 plugins #0*|5 team_id 5?|6 commit_sha 9?", RegisterPluginEntry];
      }
    };
    RegisterPluginEntry = class _RegisterPluginEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        this.version = "";
        this.gitPath = "";
        this.gitUrl = "";
        this.gitRef = "";
        this.displayName = "";
        this.skills = [];
        this.subagents = [];
        this.hooks = [];
        this.rules = [];
        this.mcpServers = [];
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterPluginEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterPluginEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterPluginEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPluginEntry, a, b2);
      }
      static $() {
        return ["RegisterPluginEntry|1 name 9|2 description 9|3 version 9|4 git_path 9|5 git_url 9|6 git_ref 9|7 display_name 9|8 skills #0*|9 subagents #1*|10 hooks #2*|11 rules #3*|12 mcp_servers #4*|13 commands #5*|14 logo_url 9?|15 variables #6|16 min_client_versions #7?", SkillDescriptor2, SubagentDescriptor, HookDescriptor, RuleDescriptor, McpDescriptor2, CommandDescriptor, Struct, PluginMinClientVersions];
      }
    };
    RegisterMarketplaceAndPluginsResponse = class _RegisterMarketplaceAndPluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.plugins = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterMarketplaceAndPluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterMarketplaceAndPluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterMarketplaceAndPluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterMarketplaceAndPluginsResponse, a, b2);
      }
      static $() {
        return ["RegisterMarketplaceAndPluginsResponse|1 marketplace_id 3|2 plugins #0*", RegisteredPlugin];
      }
    };
    RegisteredPlugin = class _RegisteredPlugin extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisteredPlugin().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisteredPlugin().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisteredPlugin().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisteredPlugin, a, b2);
      }
      static $() {
        return ["RegisteredPlugin|1 plugin_id 3|2 name 9"];
      }
    };
    MarketplaceAccessGrant = class _MarketplaceAccessGrant extends __protoMessage3116 {
      constructor(data) {
        super();
        this.principalKind = MarketplaceAccessPrincipalKind.UNSPECIFIED;
        this.principalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarketplaceAccessGrant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarketplaceAccessGrant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarketplaceAccessGrant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarketplaceAccessGrant, a, b2);
      }
      static $() {
        return ["MarketplaceAccessGrant|1 principal_kind #0|2 principal_id 9", MarketplaceAccessPrincipalKind];
      }
    };
    TeamMarketplaceConfig = class _TeamMarketplaceConfig extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directoryGroupIds = [];
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.accessGrants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamMarketplaceConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamMarketplaceConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamMarketplaceConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamMarketplaceConfig, a, b2);
      }
      static $() {
        return ["TeamMarketplaceConfig|1 directory_group_ids 3*|2 configured_by 5?|3 created_at 3|4 updated_at 3|5 access_grants #0*", MarketplaceAccessGrant];
      }
    };
    UpdateTeamMarketplaceConfigRequest = class _UpdateTeamMarketplaceConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.directoryGroupIds = [];
        this.accessGrants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMarketplaceConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMarketplaceConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMarketplaceConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMarketplaceConfigRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamMarketplaceConfigRequest|1 marketplace_id 3|2 directory_group_ids 3*|3 team_id 5?|4 access_grants #0*|5 sync_access_grants 8?", MarketplaceAccessGrant];
      }
    };
    UpdateTeamMarketplaceConfigResponse = class _UpdateTeamMarketplaceConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMarketplaceConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMarketplaceConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMarketplaceConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMarketplaceConfigResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamMarketplaceConfigResponse|1 marketplace #0", Marketplace];
      }
    };
    SetTeamMarketplaceRepositoryRequest = class _SetTeamMarketplaceRepositoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.gitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplaceRepositoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplaceRepositoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplaceRepositoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplaceRepositoryRequest, a, b2);
      }
      static $() {
        return ["SetTeamMarketplaceRepositoryRequest|1 marketplace_id 3|2 git_url 9|3 git_ref 9?"];
      }
    };
    SetTeamMarketplaceRepositoryResponse = class _SetTeamMarketplaceRepositoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplaceRepositoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplaceRepositoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplaceRepositoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplaceRepositoryResponse, a, b2);
      }
      static $() {
        return ["SetTeamMarketplaceRepositoryResponse|1 marketplace #0", Marketplace];
      }
    };
    SetMarketplaceOriginDistributionRequest = class _SetMarketplaceOriginDistributionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetMarketplaceOriginDistributionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetMarketplaceOriginDistributionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetMarketplaceOriginDistributionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetMarketplaceOriginDistributionRequest, a, b2);
      }
      static $() {
        return ["SetMarketplaceOriginDistributionRequest|1 marketplace_id 3|2 team_id 5?|3 enabled 8"];
      }
    };
    SetMarketplaceOriginDistributionResponse = class _SetMarketplaceOriginDistributionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetMarketplaceOriginDistributionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetMarketplaceOriginDistributionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetMarketplaceOriginDistributionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetMarketplaceOriginDistributionResponse, a, b2);
      }
      static $() {
        return ["SetMarketplaceOriginDistributionResponse|1 enabled 8"];
      }
    };
    GetMarketplaceOriginDistributionStatusRequest = class _GetMarketplaceOriginDistributionStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMarketplaceOriginDistributionStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMarketplaceOriginDistributionStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMarketplaceOriginDistributionStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMarketplaceOriginDistributionStatusRequest, a, b2);
      }
      static $() {
        return ["GetMarketplaceOriginDistributionStatusRequest|1 marketplace_id 3|2 team_id 5?"];
      }
    };
    GetMarketplaceOriginDistributionStatusResponse = class _GetMarketplaceOriginDistributionStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.initialSyncComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMarketplaceOriginDistributionStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMarketplaceOriginDistributionStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMarketplaceOriginDistributionStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMarketplaceOriginDistributionStatusResponse, a, b2);
      }
      static $() {
        return ["GetMarketplaceOriginDistributionStatusResponse|1 enabled 8|2 initial_sync_complete 8"];
      }
    };
    TeamMarketplacePluginPolicy = class _TeamMarketplacePluginPolicy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.installMode = TeamMarketplacePluginInstallMode.OPTIONAL;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamMarketplacePluginPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamMarketplacePluginPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamMarketplacePluginPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamMarketplacePluginPolicy, a, b2);
      }
      static $() {
        return ["TeamMarketplacePluginPolicy|1 plugin_id 3|2 install_mode #0|3 configured_by 5?|4 created_at 3|5 updated_at 3", TeamMarketplacePluginInstallMode];
      }
    };
    SetTeamMarketplacePluginPoliciesRequest = class _SetTeamMarketplacePluginPoliciesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.policies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplacePluginPoliciesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplacePluginPoliciesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplacePluginPoliciesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplacePluginPoliciesRequest, a, b2);
      }
      static $() {
        return ["SetTeamMarketplacePluginPoliciesRequest|1 marketplace_id 3|2 policies #0*|3 team_id 5?|4 mcp_server_plugin_id 3?", SetTeamMarketplacePluginPoliciesRequest_Policy];
      }
    };
    SetTeamMarketplacePluginPoliciesRequest_Policy = class _SetTeamMarketplacePluginPoliciesRequest_Policy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.installMode = TeamMarketplacePluginInstallMode.OPTIONAL;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplacePluginPoliciesRequest_Policy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplacePluginPoliciesRequest_Policy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplacePluginPoliciesRequest_Policy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplacePluginPoliciesRequest_Policy, a, b2);
      }
      static $() {
        return ["SetTeamMarketplacePluginPoliciesRequest.Policy|1 plugin_id 3|2 install_mode #0", TeamMarketplacePluginInstallMode];
      }
    };
    SetTeamMarketplacePluginPoliciesResponse = class _SetTeamMarketplacePluginPoliciesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.policies = [];
        this.mcpServers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplacePluginPoliciesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplacePluginPoliciesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplacePluginPoliciesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplacePluginPoliciesResponse, a, b2);
      }
      static $() {
        return ["SetTeamMarketplacePluginPoliciesResponse|1 policies #0*|2 mcp_servers #1*", TeamMarketplacePluginPolicy, TeamPluginMcpServer];
      }
    };
    SetTeamMarketplacePluginPolicyVariablesRequest = class _SetTeamMarketplacePluginPolicyVariablesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMarketplacePluginPolicyVariablesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMarketplacePluginPolicyVariablesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMarketplacePluginPolicyVariablesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMarketplacePluginPolicyVariablesRequest, a, b2);
      }
      static $() {
        return ["SetTeamMarketplacePluginPolicyVariablesRequest|1 marketplace_id 3|2 plugin_id 3|3 variables #0|4 team_id 5?", Struct];
      }
    };
    CompleteSharepointOauthRequest = class _CompleteSharepointOauthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteSharepointOauthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteSharepointOauthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteSharepointOauthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteSharepointOauthRequest, a, b2);
      }
      static $() {
        return ["CompleteSharepointOauthRequest|1 code 9|2 state 9"];
      }
    };