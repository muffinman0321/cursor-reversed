class cB extends R {
        constructor(e) {
          super(), this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cB, e, t);
        }
        static $() {
          return ["GetTeamCommandsResponse|1 commands #0*", iB];
        }
      }
      class lB extends R {
        constructor(e) {
          super(), this.name = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lB, e, t);
        }
        static $() {
          return ["CreateTeamCommandRequest|1 name 9|2 content 9|3 description 9?|4 is_active 8?|5 team_id 5?"];
        }
      }
      class uB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uB, e, t);
        }
        static $() {
          return ["CreateTeamCommandResponse|1 command #0", iB];
        }
      }
      class dB extends R {
        constructor(e) {
          super(), this.commandId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dB, e, t);
        }
        static $() {
          return ["UpdateTeamCommandRequest|1 command_id 9|2 name 9?|3 content 9?|4 description 9?|5 is_active 8?|6 team_id 5?"];
        }
      }
      class pB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pB, e, t);
        }
        static $() {
          return ["UpdateTeamCommandResponse|1 command #0", iB];
        }
      }
      class mB extends R {
        constructor(e) {
          super(), this.commandId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mB, e, t);
        }
        static $() {
          return ["DeleteTeamCommandRequest|1 command_id 9|2 team_id 5?"];
        }
      }
      class hB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hB, e, t);
        }
        static $() {
          return ["DeleteTeamCommandResponse"];
        }
      }
      class fB extends R {
        constructor(e) {
          super(), this.name = "", this.content = "", this.availability = br.UNSPECIFIED, this.disabledSurfaces = [], this.requiresAllWorkspaceFoldersAreGitRepos = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fB, e, t);
        }
        static $() {
          return ["GlobalCommand|1 name 9|2 content 9|3 description 9?|4 availability #0|5 argument_hint 9?|6 disabled_surfaces #1*|7 requires_all_workspace_folders_are_git_repos 8", br, Sr];
        }
      }
      class gB extends R {
        constructor(e) {
          super(), this.surface = Sr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gB, e, t);
        }
        static $() {
          return ["GetGlobalCommandsRequest|1 surface #0", Sr];
        }
      }
      class yB extends R {
        constructor(e) {
          super(), this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yB, e, t);
        }
        static $() {
          return ["GetGlobalCommandsResponse|1 commands #0*", fB];
        }
      }
      class wB extends R {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wB, e, t);
        }
        static $() {
          return ["GetRepoSlashCommandsRequest|1 repo_url 9|2 git_ref 9?|3 include_project_plugin_skills 8?"];
        }
      }
      class vB extends R {
        constructor(e) {
          super(), this.skillNames = [], this.commandNames = [], this.skills = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vB, e, t);
        }
        static $() {
          return ["GetRepoSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*", mN];
        }
      }
      class _B extends R {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_B, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSlashCommandsRequest|1 bc_id 9|2 repo_url 9?|3 git_ref 9?"];
        }
      }
      class bB extends R {
        constructor(e) {
          super(), this.skillNames = [], this.commandNames = [], this.skills = [], this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bB, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*|6 commands #1*|8 machine_inventory_pending 8?", mN, wN];
        }
      }
      class SB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SB, e, t);
        }
        static $() {
          return ["GetCloudAgentPluginsSnapshotRequest|1 use_replica 8?|2 team_id 5?"];
        }
      }
      class kB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kB, e, t);
        }
        static $() {
          return ["CloudAgentPluginSnapshot|1 effective_plugin #0|3 git_ref 9?", uU];
        }
      }
      class xB extends R {
        constructor(e) {
          super(), this.snapshotToken = "", this.plugins = [], this.warnings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xB, e, t);
        }
        static $() {
          return ["GetCloudAgentPluginsSnapshotResponse|1 snapshot_token 9|2 plugins #0*|3 warnings 9*", kB];
        }
      }
      class EB extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.isActive = !1, this.isRequired = !1, this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EB, e, t);
        }
        static $() {
          return ["BugbotRule|1 id 9|2 name 9|3 content 9|4 is_active 8|5 is_required 8|6 created_at 9|7 updated_at 9"];
        }
      }
      class IB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IB, e, t);
        }
        static $() {
          return ["GetBugbotTeamRulesRequest|1 active_only 8?|2 team_id 5?"];
        }
      }
      class TB extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TB, e, t);
        }
        static $() {
          return ["GetBugbotTeamRulesResponse|1 rules #0*", EB];
        }
      }
      class CB extends R {
        constructor(e) {
          super(), this.name = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CB, e, t);
        }
        static $() {
          return ["CreateBugbotTeamRuleRequest|1 name 9|2 content 9|3 is_active 8?|4 is_required 8?|5 team_id 5?"];
        }
      }
      class PB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PB, e, t);
        }
        static $() {
          return ["CreateBugbotTeamRuleResponse|1 rule #0", EB];
        }
      }
      class AB extends R {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AB, e, t);
        }
        static $() {
          return ["UpdateBugbotTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|4 is_active 8?|5 is_required 8?|6 team_id 5?"];
        }
      }
      class RB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RB, e, t);
        }
        static $() {
          return ["UpdateBugbotTeamRuleResponse|1 rule #0", EB];
        }
      }
      class MB extends R {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MB, e, t);
        }
        static $() {
          return ["DeleteBugbotTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
        }
      }
      class JB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JB, e, t);
        }
        static $() {
          return ["DeleteBugbotTeamRuleResponse"];
        }
      }
      class OB extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OB, e, t);
        }
        static $() {
          return ["GetBugbotLearnedRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
        }
      }
      class BB extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BB, e, t);
        }
        static $() {
          return ["GetBugbotLearnedRulesResponse|1 rules #0*", DB];
        }
      }
      class DB extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.repoNodeId = "", this.repoName = "", this.status = "", this.createdAt = "", this.updatedAt = "", this.examplePrNumbers = [], this.repoOwner = "", this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DB, e, t);
        }
        static $() {
          return ["BugbotLearnedRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 example_pr_numbers 5*|11 repo_owner 9|12 scoped_paths 9*"];
        }
      }
      class qB extends R {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qB, e, t);
        }
        static $() {
          return ["UpdateBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
        }
      }
      class NB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NB, e, t);
        }
        static $() {
          return ["UpdateBugbotLearnedRuleResponse|1 rule #0", DB];
        }
      }
      class FB extends R {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FB, e, t);
        }
        static $() {
          return ["DeleteBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
        }
      }
      class UB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UB, e, t);
        }
        static $() {
          return ["DeleteBugbotLearnedRuleResponse"];
        }
      }
      class LB extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.repoNodeId = "", this.repoName = "", this.status = "", this.createdAt = "", this.updatedAt = "", this.repoOwner = "", this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LB, e, t);
        }
        static $() {
          return ["BugbotManualRepositoryRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 repo_owner 9|10 scoped_paths 9*"];
        }
      }
      class $B extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.name = "", this.content = "", this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($B, e, t);
        }
        static $() {
          return ["CreateBugbotManualRepositoryRuleRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id 9|4 name 9|5 content 9|6 status 9?|7 scoped_paths 9*"];
        }
      }
      class jB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jB, e, t);
        }
        static $() {
          return ["CreateBugbotManualRepositoryRuleResponse|1 rule #0", LB];
        }
      }
      class GB extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GB, e, t);
        }
        static $() {
          return ["GetBugbotManualRepositoryRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
        }
      }
      class zB extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zB, e, t);
        }
        static $() {
          return ["GetBugbotManualRepositoryRulesResponse|1 rules #0*", LB];
        }
      }
      class WB extends R {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WB, e, t);
        }
        static $() {
          return ["UpdateBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
        }
      }
      class HB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HB, e, t);
        }
        static $() {
          return ["UpdateBugbotManualRepositoryRuleResponse|1 rule #0", LB];
        }
      }
      class KB extends R {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KB, e, t);
        }
        static $() {
          return ["DeleteBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
        }
      }
      class VB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VB, e, t);
        }
        static $() {
          return ["DeleteBugbotManualRepositoryRuleResponse"];
        }
      }
      class YB extends R {
        constructor(e) {
          super(), this.teamId = 0, this.installationId = n.protoInt64.zero, this.graphiteWorkspaceId = "", this.mode = kr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YB, e, t);
        }
        static $() {
          return ["RunDiamondToBugbotMigrationRequest|1 team_id 5|2 installation_id 3|3 ghe_application 9?|4 graphite_workspace_id 9|5 mode #0|6 approved_preview_hash 9?|7 extracted_settings #1", kr, n.Struct];
        }
      }
      class QB extends R {
        constructor(e) {
          super(), this.status = "", this.previewHash = "", this.previewJson = "", this.repositoryRulesJson = "", this.applyPlanJson = "", this.auditJson = "", this.warnings = [], this.blockers = [], this.appliedOperationIds = [], this.skippedOperationIds = [], this.resolvedTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QB, e, t);
        }
        static $() {
          return ["RunDiamondToBugbotMigrationResponse|1 status 9|2 preview_hash 9|3 preview_json 9|4 repository_rules_json 9|5 apply_plan_json 9|6 audit_json 9|7 warnings 9*|8 blockers 9*|9 applied_operation_ids 9*|10 skipped_operation_ids 9*|11 resolved_team_id 5"];
        }
      }
      class XB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XB, e, t);
        }
        static $() {
          return ["GetBugbotRuleAnalyticsRequest|1 date_range_start 9?|2 date_range_end 9?|3 team_id 5?"];
        }
      }
      class ZB extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZB, e, t);
        }
        static $() {
          return ["GetBugbotRuleAnalyticsResponse|1 rules #0*", eD];
        }
      }
      class eD extends R {
        constructor(e) {
          super(), this.ruleId = "", this.ruleType = "", this.name = "", this.content = "", this.repositories = [], this.issuesFound = 0, this.prsReviewed = 0, this.acceptedIssues = 0, this.acceptanceRate = 0, this.upvoteRate = 0, this.downvoteRate = 0, this.status = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eD, e, t);
        }
        static $() {
          return ["BugbotRuleAnalytics|1 rule_id 9|2 rule_type 9|3 name 9|4 content 9|5 repositories 9*|6 issues_found 5|7 prs_reviewed 5|8 accepted_issues 5|9 acceptance_rate 1|10 upvote_rate 1|11 downvote_rate 1|12 status 9|13 created_at 9"];
        }
      }
      class tD extends R {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tD, e, t);
        }
        static $() {
          return ["GetBugbotRuleByIdRequest|1 rule_id 9|2 team_id 5?"];
        }
      }
      class rD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rD, e, t);
        }
        static $() {
          return ["GetBugbotRuleByIdResponse|1 team_rule #0?|2 learned_rule #1?|3 analytics #2|4 manual_rule #3?", EB, DB, eD, LB];
        }
      }
      class nD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nD, e, t);
        }
        static $() {
          return ["SharedConversationCreator|1 user_id 5?|2 first_name 9?"];
        }
      }
      class sD extends R {
        constructor(e) {
          super(), this.id = "", this.title = "", this.visibility = xr.UNSPECIFIED, this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sD, e, t);
        }
        static $() {
          return ["SharedConversationMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|6 conversation_id 9?", xr, nD];
        }
      }
      class oD extends R {
        constructor(e) {
          super(), this.planId = "", this.title = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oD, e, t);
        }
        static $() {
          return ["SharedConversationLatestPlan|1 plan_id 9|2 title 9|3 content 9"];
        }
      }
      class iD extends R {
        constructor(e) {
          super(), this.userId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iD, e, t);
        }
        static $() {
          return ["SharedCanvasCreator|1 user_id 9|2 first_name 9?"];
        }
      }
      class aD extends R {
        constructor(e) {
          super(), this.id = "", this.title = "", this.visibility = Er.UNSPECIFIED, this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aD, e, t);
        }
        static $() {
          return ["SharedCanvasMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|7 updated_at 9", Er, iD];
        }
      }