GetViewableProfileByHandleResponse = class _GetViewableProfileByHandleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.viewedAs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetViewableProfileByHandleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetViewableProfileByHandleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetViewableProfileByHandleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetViewableProfileByHandleResponse, a, b2);
      }
      static $() {
        return ["GetViewableProfileByHandleResponse|1 profile #0|2 activity_summary #1|3 viewed_as 9", UserProfile, PublicProfileActivitySummary];
      }
    };
    GetTeamMemberProfileByHandleRequest = class _GetTeamMemberProfileByHandleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMemberProfileByHandleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMemberProfileByHandleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMemberProfileByHandleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMemberProfileByHandleRequest, a, b2);
      }
      static $() {
        return ["GetTeamMemberProfileByHandleRequest|1 handle 9"];
      }
    };
    GetTeamMemberProfileByHandleResponse = class _GetTeamMemberProfileByHandleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMemberProfileByHandleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMemberProfileByHandleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMemberProfileByHandleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMemberProfileByHandleResponse, a, b2);
      }
      static $() {
        return ["GetTeamMemberProfileByHandleResponse|1 profile #0|2 activity_summary #1", UserProfile, PublicProfileActivitySummary];
      }
    };
    GetPluginRequest = class _GetPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPluginRequest, a, b2);
      }
      static $() {
        return ["GetPluginRequest|1 plugin_id 3"];
      }
    };
    GetPluginResponse = class _GetPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPluginResponse, a, b2);
      }
      static $() {
        return ["GetPluginResponse|1 plugin #0", Plugin];
      }
    };
    TeamSkill = class _TeamSkill extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        this.environments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamSkill().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamSkill().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamSkill().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamSkill, a, b2);
      }
      static $() {
        return ["TeamSkill|1 name 9|2 description 9?|3 content 9|4 source_path 9?|5 environments 9*"];
      }
    };
    TeamSubagent = class _TeamSubagent extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamSubagent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamSubagent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamSubagent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamSubagent, a, b2);
      }
      static $() {
        return ["TeamSubagent"];
      }
    };
    CreatePluginRequest = class _CreatePluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.displayName = "";
        this.description = "";
        this.tags = [];
        this.inlineRules = [];
        this.inlineHooks = [];
        this.inlineCommands = [];
        this.mcpConfigJson = "";
        this.inlineSkills = [];
        this.inlineSubagents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePluginRequest, a, b2);
      }
      static $() {
        return ["CreatePluginRequest|2 name 9|3 display_name 9|4 description 9|5 tags 9*|6 git_url 9?|7 git_ref 9?|8 repository_url 9?|9 logo_url 9?|16 inline_rules #0*|17 inline_hooks #1*|18 inline_commands #2*|19 mcp_config_json 9|20 variables #3|21 inline_skills #4*|22 inline_subagents #5*|23 marketplace_id 3?|24 team_id 5?", Rule, TeamHook, TeamCommand, Struct, TeamSkill, TeamSubagent];
      }
    };
    CreatePluginResponse = class _CreatePluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePluginResponse, a, b2);
      }
      static $() {
        return ["CreatePluginResponse|1 plugin #0", Plugin];
      }
    };
    UpdatePluginMcpConfigRequest = class _UpdatePluginMcpConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.mcpConfigJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePluginMcpConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePluginMcpConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePluginMcpConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePluginMcpConfigRequest, a, b2);
      }
      static $() {
        return ["UpdatePluginMcpConfigRequest|1 plugin_id 3|2 mcp_config_json 9|3 team_id 5?"];
      }
    };
    UpdatePluginMcpConfigResponse = class _UpdatePluginMcpConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePluginMcpConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePluginMcpConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePluginMcpConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePluginMcpConfigResponse, a, b2);
      }
      static $() {
        return ["UpdatePluginMcpConfigResponse|1 plugin #0", Plugin];
      }
    };
    PublishPluginRequest = class _PublishPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.displayName = "";
        this.description = "";
        this.pluginTarGz = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishPluginRequest, a, b2);
      }
      static $() {
        return ["PublishPluginRequest|1 team_id 5|2 name 9|3 display_name 9|4 description 9|5 plugin_tar_gz 12|6 commit_message 9?"];
      }
    };
    PublishPluginResponse = class _PublishPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.marketplaceId = protoInt64.zero;
        this.commitSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishPluginResponse, a, b2);
      }
      static $() {
        return ["PublishPluginResponse|1 plugin_id 3|2 marketplace_id 3|3 commit_sha 9"];
      }
    };
    UnpublishPluginRequest = class _UnpublishPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnpublishPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnpublishPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnpublishPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnpublishPluginRequest, a, b2);
      }
      static $() {
        return ["UnpublishPluginRequest|1 plugin_id 3|2 team_id 5?|3 commit_message 9?"];
      }
    };
    UnpublishPluginResponse = class _UnpublishPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.commitSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnpublishPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnpublishPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnpublishPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnpublishPluginResponse, a, b2);
      }
      static $() {
        return ["UnpublishPluginResponse|1 commit_sha 9"];
      }
    };
    ParseGitHubRepoForPluginRequest = class _ParseGitHubRepoForPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParseGitHubRepoForPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParseGitHubRepoForPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParseGitHubRepoForPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParseGitHubRepoForPluginRequest, a, b2);
      }
      static $() {
        return ["ParseGitHubRepoForPluginRequest|1 git_url 9|2 git_ref 9?|3 enforce_auth 8?"];
      }
    };
    ParsedPluginEntry = class _ParsedPluginEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.displayName = "";
        this.description = "";
        this.gitPath = "";
        this.skills = [];
        this.subagents = [];
        this.hooks = [];
        this.rules = [];
        this.mcpServers = [];
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParsedPluginEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParsedPluginEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParsedPluginEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParsedPluginEntry, a, b2);
      }
      static $() {
        return ["ParsedPluginEntry|1 name 9|2 display_name 9|3 description 9|4 git_path 9|5 skills #0*|6 subagents #1*|7 hooks #2*|8 rules #3*|9 mcp_servers #4*|10 commands #5*|11 logo_url 9?|12 variables #6|13 source_git_url 9?|14 source_git_ref 9?|15 parse_error 9?|16 min_client_versions #7?", SkillDescriptor2, SubagentDescriptor, HookDescriptor, RuleDescriptor, McpDescriptor2, CommandDescriptor, Struct, PluginMinClientVersions];
      }
    };
    ParseGitHubRepoForPluginsResponse = class _ParseGitHubRepoForPluginsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceName = "";
        this.marketplaceDescription = "";
        this.defaultBranch = "";
        this.repositoryUrl = "";
        this.plugins = [];
        this.commitSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParseGitHubRepoForPluginsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParseGitHubRepoForPluginsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParseGitHubRepoForPluginsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParseGitHubRepoForPluginsResponse, a, b2);
      }
      static $() {
        return ["ParseGitHubRepoForPluginsResponse|1 marketplace_name 9|2 marketplace_description 9|3 default_branch 9|4 repository_url 9|5 plugins #0*|6 commit_sha 9", ParsedPluginEntry];
      }
    };
    ParsePluginPublisherRepoInternalRequest = class _ParsePluginPublisherRepoInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParsePluginPublisherRepoInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParsePluginPublisherRepoInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParsePluginPublisherRepoInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParsePluginPublisherRepoInternalRequest, a, b2);
      }
      static $() {
        return ["ParsePluginPublisherRepoInternalRequest|1 git_url 9|2 git_ref 9?|3 release_tag 9?|4 release_asset 9?"];
      }
    };
    ParsePluginPublisherRepoInternalResponse = class _ParsePluginPublisherRepoInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParsePluginPublisherRepoInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParsePluginPublisherRepoInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParsePluginPublisherRepoInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParsePluginPublisherRepoInternalResponse, a, b2);
      }
      static $() {
        return ["ParsePluginPublisherRepoInternalResponse|1 parsed_repo #0|2 release_repo 9?|3 release_asset 9?|4 release_tag 9?", ParseGitHubRepoForPluginsResponse];
      }
    };
    ReindexComponentDiff = class _ReindexComponentDiff extends __protoMessage3116 {
      constructor(data) {
        super();
        this.type = "";
        this.added = [];
        this.removed = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReindexComponentDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReindexComponentDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReindexComponentDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReindexComponentDiff, a, b2);
      }
      static $() {
        return ["ReindexComponentDiff|1 type 9|2 added 9*|3 removed 9*"];
      }
    };
    ReindexPluginDiff = class _ReindexPluginDiff extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.displayName = "";
        this.status = "";
        this.componentChanges = [];
        this.metadataChanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReindexPluginDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReindexPluginDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReindexPluginDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReindexPluginDiff, a, b2);
      }
      static $() {
        return ["ReindexPluginDiff|1 name 9|2 display_name 9|3 status 9|4 component_changes #0*|5 metadata_changes 9*", ReindexComponentDiff];
      }
    };
    ReindexSummary = class _ReindexSummary extends __protoMessage3116 {
      constructor(data) {
        super();
        this.newPlugins = 0;
        this.removedPlugins = 0;
        this.updatedPlugins = 0;
        this.unchangedPlugins = 0;
        this.totalNewComponents = 0;
        this.totalRemovedComponents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReindexSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReindexSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReindexSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReindexSummary, a, b2);
      }
      static $() {
        return ["ReindexSummary|1 new_plugins 5|2 removed_plugins 5|3 updated_plugins 5|4 unchanged_plugins 5|5 total_new_components 5|6 total_removed_components 5"];
      }
    };
    PreviewReindexPluginRepoResponse = class _PreviewReindexPluginRepoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherName = "";
        this.gitUrl = "";
        this.gitRef = "";
        this.commitSha = "";
        this.pluginDiffs = [];
        this.newCommitCount = 0;
        this.conflictingNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewReindexPluginRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewReindexPluginRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewReindexPluginRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewReindexPluginRepoResponse, a, b2);
      }
      static $() {
        return ["PreviewReindexPluginRepoResponse|1 publisher_name 9|2 git_url 9|3 git_ref 9|4 commit_sha 9|5 plugin_diffs #0*|6 summary #1|7 new_commit_count 5|8 conflicting_names 9*", ReindexPluginDiff, ReindexSummary];
      }
    };
    PreviewReindexPluginRepoInternalRequest = class _PreviewReindexPluginRepoInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherId = protoInt64.zero;
        this.gitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewReindexPluginRepoInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewReindexPluginRepoInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewReindexPluginRepoInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewReindexPluginRepoInternalRequest, a, b2);
      }
      static $() {
        return ["PreviewReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 pinned_git_ref 9?|5 release_tag 9?"];
      }
    };
    ApplyReindexPluginRepoInternalRequest = class _ApplyReindexPluginRepoInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherId = protoInt64.zero;
        this.gitUrl = "";
        this.deprecateRemoved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyReindexPluginRepoInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyReindexPluginRepoInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyReindexPluginRepoInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyReindexPluginRepoInternalRequest, a, b2);
      }
      static $() {
        return ["ApplyReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 deprecate_removed 8|5 release_tag 9?"];
      }
    };
    ApplyReindexPluginRepoResponse = class _ApplyReindexPluginRepoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.createdCount = 0;
        this.updatedCount = 0;
        this.deprecatedCount = 0;
        this.createdPluginNames = [];
        this.updatedPluginNames = [];
        this.deprecatedPluginNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyReindexPluginRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyReindexPluginRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyReindexPluginRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyReindexPluginRepoResponse, a, b2);
      }
      static $() {
        return ["ApplyReindexPluginRepoResponse|1 created_count 5|2 updated_count 5|3 deprecated_count 5|4 created_plugin_names 9*|5 updated_plugin_names 9*|6 deprecated_plugin_names 9*"];
      }
    };
    UpdateTeamMarketplaceOriginDistributionInternalRequest = class _UpdateTeamMarketplaceOriginDistributionInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.marketplaceId = protoInt64.zero;
        this.distributionGitUrl = "";
        this.originRepoUuid = "";
        this.acknowledgeDistributionRisk = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMarketplaceOriginDistributionInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMarketplaceOriginDistributionInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMarketplaceOriginDistributionInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMarketplaceOriginDistributionInternalRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamMarketplaceOriginDistributionInternalRequest|1 marketplace_id 3|2 distribution_git_url 9|3 origin_repo_uuid 9|4 acknowledge_distribution_risk 8"];
      }
    };
    UpdateTeamMarketplaceOriginDistributionInternalResponse = class _UpdateTeamMarketplaceOriginDistributionInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.changed = false;
        this.distributionGitUrl = "";
        this.originRepoUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMarketplaceOriginDistributionInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMarketplaceOriginDistributionInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMarketplaceOriginDistributionInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMarketplaceOriginDistributionInternalResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamMarketplaceOriginDistributionInternalResponse|1 changed 8|2 distribution_git_url 9|3 origin_repo_uuid 9"];
      }
    };
    GetXaiEmailEligibilityInternalRequest = class _GetXaiEmailEligibilityInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiEmailEligibilityInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiEmailEligibilityInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiEmailEligibilityInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiEmailEligibilityInternalRequest, a, b2);
      }
      static $() {
        return ["GetXaiEmailEligibilityInternalRequest|1 cursor_user_id 3"];
      }
    };
    GetXaiEmailEligibilityInternalResponse = class _GetXaiEmailEligibilityInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.kind = XaiEmailEligibilityResultKind.UNSPECIFIED;
        this.accountExists = false;
        this.xaiUserId = "";
        this.shouldBeSuggested = false;
        this.unificationStatus = XaiEmailUnificationStatus.UNSPECIFIED;
        this.isLinkedToDifferentEmail = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiEmailEligibilityInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiEmailEligibilityInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiEmailEligibilityInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiEmailEligibilityInternalResponse, a, b2);
      }
      static $() {
        return ["GetXaiEmailEligibilityInternalResponse|1 kind #0|2 account_exists 8|3 xai_user_id 9|4 should_be_suggested 8|5 unification_status #1|6 is_linked_to_different_email 8", XaiEmailEligibilityResultKind, XaiEmailUnificationStatus];
      }
    };
    PreviewMigrateReindexPluginRepoInternalRequest = class _PreviewMigrateReindexPluginRepoInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherId = protoInt64.zero;
        this.fromGitUrl = "";
        this.toGitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewMigrateReindexPluginRepoInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewMigrateReindexPluginRepoInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewMigrateReindexPluginRepoInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewMigrateReindexPluginRepoInternalRequest, a, b2);
      }
      static $() {
        return ["PreviewMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?"];
      }
    };
    PreviewMigrateReindexPluginRepoResponse = class _PreviewMigrateReindexPluginRepoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherName = "";
        this.fromGitUrl = "";
        this.toGitUrl = "";
        this.gitUrl = "";
        this.gitRef = "";
        this.commitSha = "";
        this.pluginDiffs = [];
        this.conflictingNames = [];
        this.targetRepoNameConflicts = [];
        this.deprecatedSourceNameConflicts = [];
        this.canApply = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewMigrateReindexPluginRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewMigrateReindexPluginRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewMigrateReindexPluginRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewMigrateReindexPluginRepoResponse, a, b2);
      }
      static $() {
        return ["PreviewMigrateReindexPluginRepoResponse|1 publisher_name 9|2 from_git_url 9|3 to_git_url 9|4 git_url 9|5 git_ref 9|6 commit_sha 9|7 plugin_diffs #0*|8 summary #1|9 conflicting_names 9*|10 target_repo_name_conflicts 9*|11 deprecated_source_name_conflicts 9*|12 can_apply 8", ReindexPluginDiff, ReindexSummary];
      }
    };
    ApplyMigrateReindexPluginRepoInternalRequest = class _ApplyMigrateReindexPluginRepoInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publisherId = protoInt64.zero;
        this.fromGitUrl = "";
        this.toGitUrl = "";
        this.deprecateRemoved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyMigrateReindexPluginRepoInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyMigrateReindexPluginRepoInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyMigrateReindexPluginRepoInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyMigrateReindexPluginRepoInternalRequest, a, b2);
      }
      static $() {
        return ["ApplyMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?|6 deprecate_removed 8"];
      }
    };
    ApplyMigrateReindexPluginRepoResponse = class _ApplyMigrateReindexPluginRepoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.migratedCount = 0;
        this.createdCount = 0;
        this.updatedCount = 0;
        this.deprecatedCount = 0;
        this.createdPluginNames = [];
        this.updatedPluginNames = [];
        this.deprecatedPluginNames = [];
        this.toGitUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyMigrateReindexPluginRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyMigrateReindexPluginRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyMigrateReindexPluginRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyMigrateReindexPluginRepoResponse, a, b2);
      }
      static $() {
        return ["ApplyMigrateReindexPluginRepoResponse|1 migrated_count 5|2 created_count 5|3 updated_count 5|4 deprecated_count 5|5 created_plugin_names 9*|6 updated_plugin_names 9*|7 deprecated_plugin_names 9*|8 to_git_url 9"];
      }
    };