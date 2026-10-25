UpdateTeamCommandResponse = class _UpdateTeamCommandResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamCommandResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamCommandResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamCommandResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamCommandResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamCommandResponse|1 command #0", TeamCommand];
      }
    };
    DeleteTeamCommandRequest = class _DeleteTeamCommandRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.commandId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamCommandRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamCommandRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamCommandRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamCommandRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamCommandRequest|1 command_id 9|2 team_id 5?"];
      }
    };
    DeleteTeamCommandResponse = class _DeleteTeamCommandResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamCommandResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamCommandResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamCommandResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamCommandResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamCommandResponse"];
      }
    };
    GlobalCommand = class _GlobalCommand extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        this.availability = GlobalCommandAvailability.UNSPECIFIED;
        this.disabledSurfaces = [];
        this.requiresAllWorkspaceFoldersAreGitRepos = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobalCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobalCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobalCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobalCommand, a, b2);
      }
      static $() {
        return ["GlobalCommand|1 name 9|2 content 9|3 description 9?|4 availability #0|5 argument_hint 9?|6 disabled_surfaces #1*|7 requires_all_workspace_folders_are_git_repos 8", GlobalCommandAvailability, GlobalCommandSurface];
      }
    };
    GetGlobalCommandsRequest = class _GetGlobalCommandsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.surface = GlobalCommandSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGlobalCommandsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGlobalCommandsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGlobalCommandsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGlobalCommandsRequest, a, b2);
      }
      static $() {
        return ["GetGlobalCommandsRequest|1 surface #0", GlobalCommandSurface];
      }
    };
    GetGlobalCommandsResponse = class _GetGlobalCommandsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGlobalCommandsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGlobalCommandsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGlobalCommandsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGlobalCommandsResponse, a, b2);
      }
      static $() {
        return ["GetGlobalCommandsResponse|1 commands #0*", GlobalCommand];
      }
    };
    GetRepoSlashCommandsRequest = class _GetRepoSlashCommandsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepoSlashCommandsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepoSlashCommandsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepoSlashCommandsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepoSlashCommandsRequest, a, b2);
      }
      static $() {
        return ["GetRepoSlashCommandsRequest|1 repo_url 9|2 git_ref 9?|3 include_project_plugin_skills 8?"];
      }
    };
    GetRepoSlashCommandsResponse = class _GetRepoSlashCommandsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skillNames = [];
        this.commandNames = [];
        this.skills = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepoSlashCommandsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepoSlashCommandsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepoSlashCommandsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepoSlashCommandsResponse, a, b2);
      }
      static $() {
        return ["GetRepoSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*", SkillDescriptor2];
      }
    };
    GetBackgroundComposerSlashCommandsRequest = class _GetBackgroundComposerSlashCommandsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerSlashCommandsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerSlashCommandsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerSlashCommandsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSlashCommandsRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerSlashCommandsRequest|1 bc_id 9|2 repo_url 9?|3 git_ref 9?"];
      }
    };
    GetBackgroundComposerSlashCommandsResponse = class _GetBackgroundComposerSlashCommandsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skillNames = [];
        this.commandNames = [];
        this.skills = [];
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerSlashCommandsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerSlashCommandsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerSlashCommandsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSlashCommandsResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*|6 commands #1*|8 machine_inventory_pending 8?", SkillDescriptor2, CommandDescriptor];
      }
    };
    GetCloudAgentPluginsSnapshotRequest = class _GetCloudAgentPluginsSnapshotRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentPluginsSnapshotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentPluginsSnapshotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentPluginsSnapshotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentPluginsSnapshotRequest, a, b2);
      }
      static $() {
        return ["GetCloudAgentPluginsSnapshotRequest|1 use_replica 8?|2 team_id 5?"];
      }
    };
    CloudAgentPluginSnapshot = class _CloudAgentPluginSnapshot extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentPluginSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentPluginSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentPluginSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentPluginSnapshot, a, b2);
      }
      static $() {
        return ["CloudAgentPluginSnapshot|1 effective_plugin #0|3 git_ref 9?", EffectivePlugin];
      }
    };
    GetCloudAgentPluginsSnapshotResponse = class _GetCloudAgentPluginsSnapshotResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.snapshotToken = "";
        this.plugins = [];
        this.warnings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentPluginsSnapshotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentPluginsSnapshotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentPluginsSnapshotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentPluginsSnapshotResponse, a, b2);
      }
      static $() {
        return ["GetCloudAgentPluginsSnapshotResponse|1 snapshot_token 9|2 plugins #0*|3 warnings 9*", CloudAgentPluginSnapshot];
      }
    };
    BugbotRule = class _BugbotRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.content = "";
        this.isActive = false;
        this.isRequired = false;
        this.createdAt = "";
        this.updatedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotRule, a, b2);
      }
      static $() {
        return ["BugbotRule|1 id 9|2 name 9|3 content 9|4 is_active 8|5 is_required 8|6 created_at 9|7 updated_at 9"];
      }
    };
    GetBugbotTeamRulesRequest = class _GetBugbotTeamRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotTeamRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotTeamRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotTeamRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotTeamRulesRequest, a, b2);
      }
      static $() {
        return ["GetBugbotTeamRulesRequest|1 active_only 8?|2 team_id 5?"];
      }
    };
    GetBugbotTeamRulesResponse = class _GetBugbotTeamRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotTeamRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotTeamRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotTeamRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotTeamRulesResponse, a, b2);
      }
      static $() {
        return ["GetBugbotTeamRulesResponse|1 rules #0*", BugbotRule];
      }
    };
    CreateBugbotTeamRuleRequest = class _CreateBugbotTeamRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBugbotTeamRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBugbotTeamRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBugbotTeamRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBugbotTeamRuleRequest, a, b2);
      }
      static $() {
        return ["CreateBugbotTeamRuleRequest|1 name 9|2 content 9|3 is_active 8?|4 is_required 8?|5 team_id 5?"];
      }
    };
    CreateBugbotTeamRuleResponse = class _CreateBugbotTeamRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBugbotTeamRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBugbotTeamRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBugbotTeamRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBugbotTeamRuleResponse, a, b2);
      }
      static $() {
        return ["CreateBugbotTeamRuleResponse|1 rule #0", BugbotRule];
      }
    };
    UpdateBugbotTeamRuleRequest = class _UpdateBugbotTeamRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotTeamRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotTeamRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotTeamRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotTeamRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateBugbotTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|4 is_active 8?|5 is_required 8?|6 team_id 5?"];
      }
    };
    UpdateBugbotTeamRuleResponse = class _UpdateBugbotTeamRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotTeamRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotTeamRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotTeamRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotTeamRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateBugbotTeamRuleResponse|1 rule #0", BugbotRule];
      }
    };
    DeleteBugbotTeamRuleRequest = class _DeleteBugbotTeamRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBugbotTeamRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBugbotTeamRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBugbotTeamRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBugbotTeamRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteBugbotTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
      }
    };
    DeleteBugbotTeamRuleResponse = class _DeleteBugbotTeamRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBugbotTeamRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBugbotTeamRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBugbotTeamRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBugbotTeamRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteBugbotTeamRuleResponse"];
      }
    };
    GetBugbotLearnedRulesRequest = class _GetBugbotLearnedRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotLearnedRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotLearnedRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotLearnedRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotLearnedRulesRequest, a, b2);
      }
      static $() {
        return ["GetBugbotLearnedRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
      }
    };
    GetBugbotLearnedRulesResponse = class _GetBugbotLearnedRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotLearnedRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotLearnedRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotLearnedRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotLearnedRulesResponse, a, b2);
      }
      static $() {
        return ["GetBugbotLearnedRulesResponse|1 rules #0*", BugbotLearnedRule];
      }
    };
    BugbotLearnedRule = class _BugbotLearnedRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.content = "";
        this.repoNodeId = "";
        this.repoName = "";
        this.status = "";
        this.createdAt = "";
        this.updatedAt = "";
        this.examplePrNumbers = [];
        this.repoOwner = "";
        this.scopedPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotLearnedRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotLearnedRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotLearnedRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotLearnedRule, a, b2);
      }
      static $() {
        return ["BugbotLearnedRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 example_pr_numbers 5*|11 repo_owner 9|12 scoped_paths 9*"];
      }
    };
    UpdateBugbotLearnedRuleRequest = class _UpdateBugbotLearnedRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        this.installationId = protoInt64.zero;
        this.scopedPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotLearnedRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotLearnedRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotLearnedRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotLearnedRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
      }
    };
    UpdateBugbotLearnedRuleResponse = class _UpdateBugbotLearnedRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotLearnedRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotLearnedRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotLearnedRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotLearnedRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateBugbotLearnedRuleResponse|1 rule #0", BugbotLearnedRule];
      }
    };
    DeleteBugbotLearnedRuleRequest = class _DeleteBugbotLearnedRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBugbotLearnedRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBugbotLearnedRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBugbotLearnedRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBugbotLearnedRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
      }
    };
    DeleteBugbotLearnedRuleResponse = class _DeleteBugbotLearnedRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBugbotLearnedRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBugbotLearnedRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBugbotLearnedRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBugbotLearnedRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteBugbotLearnedRuleResponse"];
      }
    };
    BugbotManualRepositoryRule = class _BugbotManualRepositoryRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.content = "";
        this.repoNodeId = "";
        this.repoName = "";
        this.status = "";
        this.createdAt = "";
        this.updatedAt = "";
        this.repoOwner = "";
        this.scopedPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotManualRepositoryRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotManualRepositoryRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotManualRepositoryRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotManualRepositoryRule, a, b2);
      }
      static $() {
        return ["BugbotManualRepositoryRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 repo_owner 9|10 scoped_paths 9*"];
      }
    };
    CreateBugbotManualRepositoryRuleRequest = class _CreateBugbotManualRepositoryRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repoNodeId = "";
        this.name = "";
        this.content = "";
        this.scopedPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBugbotManualRepositoryRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBugbotManualRepositoryRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBugbotManualRepositoryRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBugbotManualRepositoryRuleRequest, a, b2);
      }
      static $() {
        return ["CreateBugbotManualRepositoryRuleRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id 9|4 name 9|5 content 9|6 status 9?|7 scoped_paths 9*"];
      }
    };
    CreateBugbotManualRepositoryRuleResponse = class _CreateBugbotManualRepositoryRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBugbotManualRepositoryRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBugbotManualRepositoryRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBugbotManualRepositoryRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBugbotManualRepositoryRuleResponse, a, b2);
      }
      static $() {
        return ["CreateBugbotManualRepositoryRuleResponse|1 rule #0", BugbotManualRepositoryRule];
      }
    };
    GetBugbotManualRepositoryRulesRequest = class _GetBugbotManualRepositoryRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotManualRepositoryRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotManualRepositoryRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotManualRepositoryRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotManualRepositoryRulesRequest, a, b2);
      }
      static $() {
        return ["GetBugbotManualRepositoryRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
      }
    };
    GetBugbotManualRepositoryRulesResponse = class _GetBugbotManualRepositoryRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotManualRepositoryRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotManualRepositoryRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotManualRepositoryRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotManualRepositoryRulesResponse, a, b2);
      }
      static $() {
        return ["GetBugbotManualRepositoryRulesResponse|1 rules #0*", BugbotManualRepositoryRule];
      }
    };
    UpdateBugbotManualRepositoryRuleRequest = class _UpdateBugbotManualRepositoryRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        this.installationId = protoInt64.zero;
        this.scopedPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotManualRepositoryRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotManualRepositoryRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotManualRepositoryRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotManualRepositoryRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
      }
    };
    UpdateBugbotManualRepositoryRuleResponse = class _UpdateBugbotManualRepositoryRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotManualRepositoryRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotManualRepositoryRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotManualRepositoryRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotManualRepositoryRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateBugbotManualRepositoryRuleResponse|1 rule #0", BugbotManualRepositoryRule];
      }
    };
    DeleteBugbotManualRepositoryRuleRequest = class _DeleteBugbotManualRepositoryRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBugbotManualRepositoryRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBugbotManualRepositoryRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBugbotManualRepositoryRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBugbotManualRepositoryRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
      }
    };
    DeleteBugbotManualRepositoryRuleResponse = class _DeleteBugbotManualRepositoryRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBugbotManualRepositoryRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBugbotManualRepositoryRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBugbotManualRepositoryRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBugbotManualRepositoryRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteBugbotManualRepositoryRuleResponse"];
      }
    };
    RunDiamondToBugbotMigrationRequest = class _RunDiamondToBugbotMigrationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.installationId = protoInt64.zero;
        this.graphiteWorkspaceId = "";
        this.mode = DiamondToBugbotMigrationMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunDiamondToBugbotMigrationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunDiamondToBugbotMigrationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunDiamondToBugbotMigrationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunDiamondToBugbotMigrationRequest, a, b2);
      }
      static $() {
        return ["RunDiamondToBugbotMigrationRequest|1 team_id 5|2 installation_id 3|3 ghe_application 9?|4 graphite_workspace_id 9|5 mode #0|6 approved_preview_hash 9?|7 extracted_settings #1", DiamondToBugbotMigrationMode, Struct];
      }
    };