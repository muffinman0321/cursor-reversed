SendDownloadEmailRequest = class _SendDownloadEmailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendDownloadEmailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendDownloadEmailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendDownloadEmailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendDownloadEmailRequest, a, b2);
      }
      static $() {
        return ["SendDownloadEmailRequest"];
      }
    };
    SendDownloadEmailResponse = class _SendDownloadEmailResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendDownloadEmailResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendDownloadEmailResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendDownloadEmailResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendDownloadEmailResponse, a, b2);
      }
      static $() {
        return ["SendDownloadEmailResponse|1 success 8"];
      }
    };
    Publisher = class _Publisher extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.name = "";
        this.displayName = "";
        this.isUserOwned = false;
        this.isVerified = false;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Publisher().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Publisher().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Publisher().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Publisher, a, b2);
      }
      static $() {
        return ["Publisher|1 id 3|2 name 9|3 display_name 9|4 description 9?|5 owner_user_id 5?|6 owner_team_id 5?|15 is_user_owned 8|7 is_verified 8|8 verified_at 3?|9 verified_domain 9?|10 logo_url 9?|11 website_url 9?|12 support_url 9?|13 created_at 3|14 updated_at 3"];
      }
    };
    MarketplaceRequiredPluginInstall = class _MarketplaceRequiredPluginInstall extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.directoryGroupIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarketplaceRequiredPluginInstall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarketplaceRequiredPluginInstall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarketplaceRequiredPluginInstall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarketplaceRequiredPluginInstall, a, b2);
      }
      static $() {
        return ["MarketplaceRequiredPluginInstall|1 plugin_id 3|2 directory_group_ids 3*"];
      }
    };
    Marketplace = class _Marketplace extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.name = "";
        this.gitUrl = "";
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.requiredPluginInstalls = [];
        this.autoReindex = false;
        this.isDefault = false;
        this.allowUserPublish = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Marketplace().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Marketplace().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Marketplace().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Marketplace, a, b2);
      }
      static $() {
        return ["Marketplace|1 id 3|2 name 9|3 display_name 9?|4 description 9?|5 git_url 9|6 git_ref 9?|7 user_id 5?|8 team_id 5?|9 logo_url 9?|10 created_at 3|11 updated_at 3|12 last_indexed_at 3?|13 last_indexed_commit_sha 9?|14 team_config #0?|15 required_plugin_installs #1*|16 auto_reindex 8|17 distribution_git_url 9?|18 is_default 8|19 allow_user_publish 8", TeamMarketplaceConfig, MarketplaceRequiredPluginInstall];
      }
    };
    SkillDescriptor2 = class _SkillDescriptor extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.environments = [];
        this.disabledEnvironments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SkillDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SkillDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SkillDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SkillDescriptor, a, b2);
      }
      static $() {
        return ["SkillDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?|5 environments 9*|6 disabled_environments 9*|7 custom_mode #0?|8 display_name 9?|9 icon 9?|10 color 9?|11 content 9?", CustomModeDescriptor];
      }
    };
    SubagentDescriptor = class _SubagentDescriptor extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentDescriptor, a, b2);
      }
      static $() {
        return ["SubagentDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    };
    HookDescriptor = class _HookDescriptor extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HookDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HookDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HookDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HookDescriptor, a, b2);
      }
      static $() {
        return ["HookDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    };
    RuleDescriptor = class _RuleDescriptor extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RuleDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RuleDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RuleDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RuleDescriptor, a, b2);
      }
      static $() {
        return ["RuleDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    };
    McpDescriptor2 = class _McpDescriptor extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpDescriptor, a, b2);
      }
      static $() {
        return ["McpDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    };
    CommandDescriptor = class _CommandDescriptor extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommandDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommandDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommandDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommandDescriptor, a, b2);
      }
      static $() {
        return ["CommandDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    };
    Plugin = class _Plugin extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.name = "";
        this.displayName = "";
        this.description = "";
        this.status = PluginStatus.UNSPECIFIED;
        this.tags = [];
        this.isPublished = false;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.isDeprecated = false;
        this.gitUrl = "";
        this.fullRef = "";
        this.skills = [];
        this.subagents = [];
        this.hooks = [];
        this.rules = [];
        this.mcpServers = [];
        this.commands = [];
        this.curatedCategoryKeys = [];
        this.lifecycleState = PluginLifecycleState.UNSPECIFIED;
        this.publishedByUser = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Plugin().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Plugin().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Plugin().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Plugin, a, b2);
      }
      static $() {
        return ["Plugin|1 id 3|2 name 9|3 display_name 9|4 description 9|6 status #0|8 repository_url 9?|9 tags 9*|10 logo_url 9?|11 primary_color 9?|12 is_published 8|13 created_at 3|14 updated_at 3|16 publisher_id 3?|17 publisher #1?|18 is_deprecated 8|19 deprecation_message 9?|20 deprecated_at 3?|21 replaced_by_plugin_id 3?|22 marketplace_id 3?|23 marketplace #2?|24 git_url 9|25 git_ref 9?|26 git_path 9?|27 full_ref 9|28 skills #3*|29 subagents #4*|30 hooks #5*|31 rules #6*|32 mcp_servers #7*|33 commands #8*|34 release_repo 9?|35 release_asset 9?|36 release_tag 9?|37 curated_category_keys 9*|38 variables #9|39 team_marketplace_install_mode #10?|40 team_marketplace_configured_variables #9|41 lifecycle_state #11|42 min_client_versions #12?|43 published_by_user 8|44 popularity_rank 5?", PluginStatus, Publisher, Marketplace, SkillDescriptor2, SubagentDescriptor, HookDescriptor, RuleDescriptor, McpDescriptor2, CommandDescriptor, Struct, TeamMarketplacePluginInstallMode, PluginLifecycleState, PluginMinClientVersions];
      }
    };
    PluginMinClientVersions = class _PluginMinClientVersions extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PluginMinClientVersions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PluginMinClientVersions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PluginMinClientVersions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PluginMinClientVersions, a, b2);
      }
      static $() {
        return ["PluginMinClientVersions|1 cursor 9?|2 sand 9?"];
      }
    };
    UserPluginInstall = class _UserPluginInstall extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.pluginId = protoInt64.zero;
        this.isEnabled = false;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserPluginInstall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserPluginInstall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserPluginInstall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserPluginInstall, a, b2);
      }
      static $() {
        return ["UserPluginInstall|1 user_id 5|2 plugin_id 3|4 is_enabled 8|6 created_at 3|7 updated_at 3|8 plugin #0|10 pinned_git_ref 9?", Plugin];
      }
    };
    TeamPluginInstall = class _TeamPluginInstall extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pluginId = protoInt64.zero;
        this.isRequired = false;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamPluginInstall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamPluginInstall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamPluginInstall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamPluginInstall, a, b2);
      }
      static $() {
        return ["TeamPluginInstall|1 team_id 5|2 plugin_id 3|3 added_by_user_id 5?|4 is_required 8|6 created_at 3|7 updated_at 3|8 plugin #0|10 pinned_git_ref 9?", Plugin];
      }
    };
    ListMarketplacePluginsRequest = class _ListMarketplacePluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tags = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMarketplacePluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMarketplacePluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMarketplacePluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMarketplacePluginsRequest, a, b2);
      }
      static $() {
        return ["ListMarketplacePluginsRequest|1 search 9?|2 tags 9*|3 page_size 5?|4 page_token 9?|5 marketplace_id 3?|6 publisher_id 3?|7 skip_team_admin_filter 8?|8 exclude_cloud_agent_plugins 8?"];
      }
    };
    ListMarketplacePluginsResponse = class _ListMarketplacePluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        this.hasMore = false;
        this.supersededPluginPopularityRanks = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMarketplacePluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMarketplacePluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMarketplacePluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMarketplacePluginsResponse, a, b2);
      }
      static $() {
        return ["ListMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 superseded_plugin_popularity_ranks 9,5", Plugin];
      }
    };
    ListPublisherPublicPluginsRequest = class _ListPublisherPublicPluginsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPublisherPublicPluginsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPublisherPublicPluginsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPublisherPublicPluginsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPublisherPublicPluginsRequest, a, b2);
      }
      static $() {
        return ["ListPublisherPublicPluginsRequest|1 publisher_id 3|2 page_size 5?|3 page_token 9?"];
      }
    };
    ListPublisherPublicPluginsResponse = class _ListPublisherPublicPluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plugins = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPublisherPublicPluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPublisherPublicPluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPublisherPublicPluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPublisherPublicPluginsResponse, a, b2);
      }
      static $() {
        return ["ListPublisherPublicPluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8", Plugin];
      }
    };
    UserProfile = class _UserProfile extends __protoMessage3116 {
      constructor(data) {
        super();
        this.visibility = "";
        this.links = {};
        this.createdAt = "";
        this.updatedAt = "";
        this.badges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserProfile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserProfile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserProfile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserProfile, a, b2);
      }
      static $() {
        return ["UserProfile|1 handle 9?|2 visibility 9|3 links 9,9|4 created_at 9|5 updated_at 9|6 display_name 9?|7 avatar_url 9?|8 badges 9*|9 show_private_origin_contributions 8?"];
      }
    };
    PublicProfileDailyAgentCount = class _PublicProfileDailyAgentCount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = "";
        this.agentCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileDailyAgentCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileDailyAgentCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileDailyAgentCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileDailyAgentCount, a, b2);
      }
      static $() {
        return ["PublicProfileDailyAgentCount|1 date 9|2 agent_count 5"];
      }
    };
    PublicProfileActivityCount = class _PublicProfileActivityCount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = "";
        this.count = 0;
        this.value = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileActivityCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileActivityCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileActivityCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileActivityCount, a, b2);
      }
      static $() {
        return ["PublicProfileActivityCount|1 date 9|2 count 5|3 value 3"];
      }
    };
    PublicProfileModelUsage = class _PublicProfileModelUsage extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.agentRequests = 0;
        this.vendor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileModelUsage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileModelUsage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileModelUsage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileModelUsage, a, b2);
      }
      static $() {
        return ["PublicProfileModelUsage|1 name 9|2 agent_requests 5|3 vendor 9"];
      }
    };
    PublicProfileTokensPerDay = class _PublicProfileTokensPerDay extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = "";
        this.tokens = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileTokensPerDay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileTokensPerDay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileTokensPerDay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileTokensPerDay, a, b2);
      }
      static $() {
        return ["PublicProfileTokensPerDay|1 date 9|2 tokens 3"];
      }
    };
    PublicProfileAgentsPerDay = class _PublicProfileAgentsPerDay extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = "";
        this.localCount = 0;
        this.cloudCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileAgentsPerDay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileAgentsPerDay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileAgentsPerDay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileAgentsPerDay, a, b2);
      }
      static $() {
        return ["PublicProfileAgentsPerDay|1 date 9|2 local_count 5|3 cloud_count 5"];
      }
    };
    PublicProfileOriginContributionsPerDay = class _PublicProfileOriginContributionsPerDay extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = "";
        this.pullRequests = 0;
        this.reviews = 0;
        this.commits = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileOriginContributionsPerDay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileOriginContributionsPerDay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileOriginContributionsPerDay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileOriginContributionsPerDay, a, b2);
      }
      static $() {
        return ["PublicProfileOriginContributionsPerDay|1 date 9|2 pull_requests 5|3 reviews 5|4 commits 5"];
      }
    };
    PublicProfileOriginActivity = class _PublicProfileOriginActivity extends __protoMessage3116 {
      constructor(data) {
        super();
        this.days = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileOriginActivity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileOriginActivity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileOriginActivity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileOriginActivity, a, b2);
      }
      static $() {
        return ["PublicProfileOriginActivity|1 days #0*", PublicProfileOriginContributionsPerDay];
      }
    };
    PublicProfileActivitySummary = class _PublicProfileActivitySummary extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mostActiveMonth = "";
        this.mostActiveDay = "";
        this.longestStreak = 0;
        this.currentStreak = 0;
        this.activeDates = [];
        this.dailyAgentCounts = [];
        this.activityCounts = [];
        this.topModels = [];
        this.agentsLocal = 0;
        this.agentsCloud = 0;
        this.longestAgentSeconds = protoInt64.zero;
        this.tokensOverTime = [];
        this.agentsOverTime = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileActivitySummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileActivitySummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileActivitySummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileActivitySummary, a, b2);
      }
      static $() {
        return ["PublicProfileActivitySummary|1 most_active_month 9|2 most_active_day 9|3 longest_streak 5|4 current_streak 5|5 active_dates 9*|6 daily_agent_counts #0*|7 activity_counts #1*|8 top_models #2*|10 agents_local 5|11 agents_cloud 5|12 longest_agent_seconds 3|13 tokens_over_time #3*|14 agents_over_time #4*|16 origin_activity #5", PublicProfileDailyAgentCount, PublicProfileActivityCount, PublicProfileModelUsage, PublicProfileTokensPerDay, PublicProfileAgentsPerDay, PublicProfileOriginActivity];
      }
    };
    GetUserProfileRequest = class _GetUserProfileRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.includeActivitySummary = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserProfileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserProfileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserProfileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserProfileRequest, a, b2);
      }
      static $() {
        return ["GetUserProfileRequest|1 include_activity_summary 8"];
      }
    };
    GetUserProfileResponse = class _GetUserProfileResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserProfileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserProfileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserProfileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserProfileResponse, a, b2);
      }
      static $() {
        return ["GetUserProfileResponse|1 profile #0?|3 activity_summary #1|4 public_visibility_allowed 8?|5 max_visibility 9?", UserProfile, PublicProfileActivitySummary];
      }
    };
    UpdateUserProfileRequest = class _UpdateUserProfileRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.links = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserProfileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserProfileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserProfileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserProfileRequest, a, b2);
      }
      static $() {
        return ["UpdateUserProfileRequest|1 visibility 9?|2 links 9,9|3 metadata #0?|4 show_private_origin_contributions 8?", Struct];
      }
    };
    UpdateUserProfileResponse = class _UpdateUserProfileResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserProfileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserProfileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserProfileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserProfileResponse, a, b2);
      }
      static $() {
        return ["UpdateUserProfileResponse|1 profile #0", UserProfile];
      }
    };
    ClaimUserProfileHandleRequest = class _ClaimUserProfileHandleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimUserProfileHandleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimUserProfileHandleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimUserProfileHandleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimUserProfileHandleRequest, a, b2);
      }
      static $() {
        return ["ClaimUserProfileHandleRequest|1 handle 9"];
      }
    };
    ClaimUserProfileHandleResponse = class _ClaimUserProfileHandleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimUserProfileHandleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimUserProfileHandleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimUserProfileHandleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimUserProfileHandleResponse, a, b2);
      }
      static $() {
        return ["ClaimUserProfileHandleResponse|1 profile #0", UserProfile];
      }
    };
    GetPublicProfileByHandleRequest = class _GetPublicProfileByHandleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicProfileByHandleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicProfileByHandleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicProfileByHandleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicProfileByHandleRequest, a, b2);
      }
      static $() {
        return ["GetPublicProfileByHandleRequest|1 handle 9"];
      }
    };
    GetPublicProfileByHandleResponse = class _GetPublicProfileByHandleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicProfileByHandleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicProfileByHandleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicProfileByHandleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicProfileByHandleResponse, a, b2);
      }
      static $() {
        return ["GetPublicProfileByHandleResponse|1 profile #0|2 activity_summary #1", UserProfile, PublicProfileActivitySummary];
      }
    };
    GetViewableProfileByHandleRequest = class _GetViewableProfileByHandleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetViewableProfileByHandleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetViewableProfileByHandleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetViewableProfileByHandleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetViewableProfileByHandleRequest, a, b2);
      }
      static $() {
        return ["GetViewableProfileByHandleRequest|1 handle 9"];
      }
    };