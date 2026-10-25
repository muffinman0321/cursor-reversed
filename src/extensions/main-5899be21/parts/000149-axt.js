class axt extends $2 {
      constructor(t) {
        super(), this.hookStep = "", this.scriptName = "", this.operatingSystems = [], this.isActive = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new axt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new axt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new axt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(axt, t, r);
      }
      static $() {
        return ["CreateTeamHookRequest|1 hook_step 9|2 script_name 9|3 operating_systems 9*|4 is_active 8|5 script_content 9?|6 hook_type 9?|7 prompt_content 9?|8 prompt_model 9?|9 team_id 5?"];
      }
    }
    class uxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uxt, t, r);
      }
      static $() {
        return ["CreateTeamHookResponse|1 hook #0", sxt];
      }
    }
    class cxt extends $2 {
      constructor(t) {
        super(), this.hookId = "", this.operatingSystems = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cxt, t, r);
      }
      static $() {
        return ["UpdateTeamHookRequest|1 hook_id 9|2 script_name 9?|3 operating_systems 9*|4 is_active 8?|5 script_content 9?|6 hook_type 9?|7 prompt_content 9?|8 prompt_model 9?|9 team_id 5?"];
      }
    }
    class lxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lxt, t, r);
      }
      static $() {
        return ["UpdateTeamHookResponse|1 hook #0", sxt];
      }
    }
    class mxt extends $2 {
      constructor(t) {
        super(), this.hookId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mxt, t, r);
      }
      static $() {
        return ["DeleteTeamHookRequest|1 hook_id 9|2 team_id 5?"];
      }
    }
    class dxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dxt, t, r);
      }
      static $() {
        return ["DeleteTeamHookResponse"];
      }
    }
    class fxt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.content = "", this.isActive = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fxt, t, r);
      }
      static $() {
        return ["TeamCommand|1 id 9|2 name 9|3 content 9|4 description 9?|5 is_active 8"];
      }
    }
    class pxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pxt, t, r);
      }
      static $() {
        return ["GetTeamCommandsRequest|1 active_only 8?|2 team_id 5?"];
      }
    }
    class hxt extends $2 {
      constructor(t) {
        super(), this.commands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hxt, t, r);
      }
      static $() {
        return ["GetTeamCommandsResponse|1 commands #0*", fxt];
      }
    }
    class gxt extends $2 {
      constructor(t) {
        super(), this.name = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gxt, t, r);
      }
      static $() {
        return ["CreateTeamCommandRequest|1 name 9|2 content 9|3 description 9?|4 is_active 8?|5 team_id 5?"];
      }
    }
    class _xt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _xt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _xt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _xt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_xt, t, r);
      }
      static $() {
        return ["CreateTeamCommandResponse|1 command #0", fxt];
      }
    }
    class yxt extends $2 {
      constructor(t) {
        super(), this.commandId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yxt, t, r);
      }
      static $() {
        return ["UpdateTeamCommandRequest|1 command_id 9|2 name 9?|3 content 9?|4 description 9?|5 is_active 8?|6 team_id 5?"];
      }
    }
    class wxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wxt, t, r);
      }
      static $() {
        return ["UpdateTeamCommandResponse|1 command #0", fxt];
      }
    }
    class Jxt extends $2 {
      constructor(t) {
        super(), this.commandId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jxt, t, r);
      }
      static $() {
        return ["DeleteTeamCommandRequest|1 command_id 9|2 team_id 5?"];
      }
    }
    class Sxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sxt, t, r);
      }
      static $() {
        return ["DeleteTeamCommandResponse"];
      }
    }
    class Bxt extends $2 {
      constructor(t) {
        super(), this.name = "", this.content = "", this.availability = T8.UNSPECIFIED, this.disabledSurfaces = [], this.requiresAllWorkspaceFoldersAreGitRepos = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bxt, t, r);
      }
      static $() {
        return ["GlobalCommand|1 name 9|2 content 9|3 description 9?|4 availability #0|5 argument_hint 9?|6 disabled_surfaces #1*|7 requires_all_workspace_folders_are_git_repos 8", T8, x8];
      }
    }
    class qxt extends $2 {
      constructor(t) {
        super(), this.surface = x8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qxt, t, r);
      }
      static $() {
        return ["GetGlobalCommandsRequest|1 surface #0", x8];
      }
    }
    class bxt extends $2 {
      constructor(t) {
        super(), this.commands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bxt, t, r);
      }
      static $() {
        return ["GetGlobalCommandsResponse|1 commands #0*", Bxt];
      }
    }
    class vxt extends $2 {
      constructor(t) {
        super(), this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vxt, t, r);
      }
      static $() {
        return ["GetRepoSlashCommandsRequest|1 repo_url 9|2 git_ref 9?|3 include_project_plugin_skills 8?"];
      }
    }
    class kxt extends $2 {
      constructor(t) {
        super(), this.skillNames = [], this.commandNames = [], this.skills = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kxt, t, r);
      }
      static $() {
        return ["GetRepoSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*", JCt];
      }
    }
    class Pxt extends $2 {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pxt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerSlashCommandsRequest|1 bc_id 9|2 repo_url 9?|3 git_ref 9?"];
      }
    }
    class Ixt extends $2 {
      constructor(t) {
        super(), this.skillNames = [], this.commandNames = [], this.skills = [], this.commands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ixt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ixt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ixt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ixt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*|6 commands #1*|8 machine_inventory_pending 8?", JCt, vCt];
      }
    }
    class Txt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Txt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Txt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Txt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Txt, t, r);
      }
      static $() {
        return ["GetCloudAgentPluginsSnapshotRequest|1 use_replica 8?|2 team_id 5?"];
      }
    }
    class xxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xxt, t, r);
      }
      static $() {
        return ["CloudAgentPluginSnapshot|1 effective_plugin #0|3 git_ref 9?", _At];
      }
    }
    class Ext extends $2 {
      constructor(t) {
        super(), this.snapshotToken = "", this.plugins = [], this.warnings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ext().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ext().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ext().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ext, t, r);
      }
      static $() {
        return ["GetCloudAgentPluginsSnapshotResponse|1 snapshot_token 9|2 plugins #0*|3 warnings 9*", xxt];
      }
    }
    class Rxt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.content = "", this.isActive = !1, this.isRequired = !1, this.createdAt = "", this.updatedAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rxt, t, r);
      }
      static $() {
        return ["BugbotRule|1 id 9|2 name 9|3 content 9|4 is_active 8|5 is_required 8|6 created_at 9|7 updated_at 9"];
      }
    }
    class Cxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cxt, t, r);
      }
      static $() {
        return ["GetBugbotTeamRulesRequest|1 active_only 8?|2 team_id 5?"];
      }
    }
    class Uxt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uxt, t, r);
      }
      static $() {
        return ["GetBugbotTeamRulesResponse|1 rules #0*", Rxt];
      }
    }
    class Axt extends $2 {
      constructor(t) {
        super(), this.name = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Axt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Axt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Axt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Axt, t, r);
      }
      static $() {
        return ["CreateBugbotTeamRuleRequest|1 name 9|2 content 9|3 is_active 8?|4 is_required 8?|5 team_id 5?"];
      }
    }
    class Oxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oxt, t, r);
      }
      static $() {
        return ["CreateBugbotTeamRuleResponse|1 rule #0", Rxt];
      }
    }
    class Nxt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nxt, t, r);
      }
      static $() {
        return ["UpdateBugbotTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|4 is_active 8?|5 is_required 8?|6 team_id 5?"];
      }
    }
    class Mxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mxt, t, r);
      }
      static $() {
        return ["UpdateBugbotTeamRuleResponse|1 rule #0", Rxt];
      }
    }
    class $xt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $xt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $xt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $xt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($xt, t, r);
      }
      static $() {
        return ["DeleteBugbotTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
      }
    }
    class Dxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dxt, t, r);
      }
      static $() {
        return ["DeleteBugbotTeamRuleResponse"];
      }
    }
    class Fxt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fxt, t, r);
      }
      static $() {
        return ["GetBugbotLearnedRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
      }
    }
    class Lxt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lxt, t, r);
      }
      static $() {
        return ["GetBugbotLearnedRulesResponse|1 rules #0*", Gxt];
      }
    }
    class Gxt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.content = "", this.repoNodeId = "", this.repoName = "", this.status = "", this.createdAt = "", this.updatedAt = "", this.examplePrNumbers = [], this.repoOwner = "", this.scopedPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gxt, t, r);
      }
      static $() {
        return ["BugbotLearnedRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 example_pr_numbers 5*|11 repo_owner 9|12 scoped_paths 9*"];
      }
    }
    class zxt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", this.installationId = a.protoInt64.zero, this.scopedPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zxt, t, r);
      }
      static $() {
        return ["UpdateBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
      }
    }
    class Kxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kxt, t, r);
      }
      static $() {
        return ["UpdateBugbotLearnedRuleResponse|1 rule #0", Gxt];
      }
    }
    class jxt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jxt, t, r);
      }
      static $() {
        return ["DeleteBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
      }
    }
    class Vxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vxt, t, r);
      }
      static $() {
        return ["DeleteBugbotLearnedRuleResponse"];
      }
    }
    class Hxt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.content = "", this.repoNodeId = "", this.repoName = "", this.status = "", this.createdAt = "", this.updatedAt = "", this.repoOwner = "", this.scopedPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hxt, t, r);
      }
      static $() {
        return ["BugbotManualRepositoryRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 repo_owner 9|10 scoped_paths 9*"];
      }
    }
    class Wxt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repoNodeId = "", this.name = "", this.content = "", this.scopedPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wxt, t, r);
      }
      static $() {
        return ["CreateBugbotManualRepositoryRuleRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id 9|4 name 9|5 content 9|6 status 9?|7 scoped_paths 9*"];
      }
    }
    class Qxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qxt, t, r);
      }
      static $() {
        return ["CreateBugbotManualRepositoryRuleResponse|1 rule #0", Hxt];
      }
    }
    class Yxt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yxt, t, r);
      }
      static $() {
        return ["GetBugbotManualRepositoryRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
      }
    }
    class Xxt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xxt, t, r);
      }
      static $() {
        return ["GetBugbotManualRepositoryRulesResponse|1 rules #0*", Hxt];
      }
    }
    class Zxt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", this.installationId = a.protoInt64.zero, this.scopedPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zxt, t, r);
      }
      static $() {
        return ["UpdateBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
      }
    }
    class tEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tEt, t, r);
      }
      static $() {
        return ["UpdateBugbotManualRepositoryRuleResponse|1 rule #0", Hxt];
      }
    }
    class rEt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rEt, t, r);
      }
      static $() {
        return ["DeleteBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
      }
    }
    class eEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eEt, t, r);
      }
      static $() {
        return ["DeleteBugbotManualRepositoryRuleResponse"];
      }
    }
    class nEt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.installationId = a.protoInt64.zero, this.graphiteWorkspaceId = "", this.mode = E8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nEt, t, r);
      }
      static $() {
        return ["RunDiamondToBugbotMigrationRequest|1 team_id 5|2 installation_id 3|3 ghe_application 9?|4 graphite_workspace_id 9|5 mode #0|6 approved_preview_hash 9?|7 extracted_settings #1", E8, a.Struct];
      }
    }
    class sEt extends $2 {
      constructor(t) {
        super(), this.status = "", this.previewHash = "", this.previewJson = "", this.repositoryRulesJson = "", this.applyPlanJson = "", this.auditJson = "", this.warnings = [], this.blockers = [], this.appliedOperationIds = [], this.skippedOperationIds = [], this.resolvedTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sEt, t, r);
      }
      static $() {
        return ["RunDiamondToBugbotMigrationResponse|1 status 9|2 preview_hash 9|3 preview_json 9|4 repository_rules_json 9|5 apply_plan_json 9|6 audit_json 9|7 warnings 9*|8 blockers 9*|9 applied_operation_ids 9*|10 skipped_operation_ids 9*|11 resolved_team_id 5"];
      }
    }
    class iEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iEt, t, r);
      }
      static $() {
        return ["GetBugbotRuleAnalyticsRequest|1 date_range_start 9?|2 date_range_end 9?|3 team_id 5?"];
      }
    }
    class oEt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oEt, t, r);
      }
      static $() {
        return ["GetBugbotRuleAnalyticsResponse|1 rules #0*", aEt];
      }
    }
    class aEt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", this.ruleType = "", this.name = "", this.content = "", this.repositories = [], this.issuesFound = 0, this.prsReviewed = 0, this.acceptedIssues = 0, this.acceptanceRate = 0, this.upvoteRate = 0, this.downvoteRate = 0, this.status = "", this.createdAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aEt, t, r);
      }
      static $() {
        return ["BugbotRuleAnalytics|1 rule_id 9|2 rule_type 9|3 name 9|4 content 9|5 repositories 9*|6 issues_found 5|7 prs_reviewed 5|8 accepted_issues 5|9 acceptance_rate 1|10 upvote_rate 1|11 downvote_rate 1|12 status 9|13 created_at 9"];
      }
    }
    class uEt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uEt, t, r);
      }
      static $() {
        return ["GetBugbotRuleByIdRequest|1 rule_id 9|2 team_id 5?"];
      }
    }
    class cEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cEt, t, r);
      }
      static $() {
        return ["GetBugbotRuleByIdResponse|1 team_rule #0?|2 learned_rule #1?|3 analytics #2|4 manual_rule #3?", Rxt, Gxt, aEt, Hxt];
      }
    }
    class lEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lEt, t, r);
      }
      static $() {
        return ["SharedConversationCreator|1 user_id 5?|2 first_name 9?"];
      }
    }