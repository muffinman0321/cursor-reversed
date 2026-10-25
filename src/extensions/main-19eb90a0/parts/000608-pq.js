class pq extends T {
        constructor(e) {
          super(), this.name = "", this.content = "", this.availability = wr.UNSPECIFIED, this.disabledSurfaces = [], this.requiresAllWorkspaceFoldersAreGitRepos = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pq, e, t);
        }
        static $() {
          return ["GlobalCommand|1 name 9|2 content 9|3 description 9?|4 availability #0|5 argument_hint 9?|6 disabled_surfaces #1*|7 requires_all_workspace_folders_are_git_repos 8", wr, vr];
        }
      }
      class mq extends T {
        constructor(e) {
          super(), this.surface = vr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mq, e, t);
        }
        static $() {
          return ["GetGlobalCommandsRequest|1 surface #0", vr];
        }
      }
      class hq extends T {
        constructor(e) {
          super(), this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hq, e, t);
        }
        static $() {
          return ["GetGlobalCommandsResponse|1 commands #0*", pq];
        }
      }
      class fq extends T {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fq, e, t);
        }
        static $() {
          return ["GetRepoSlashCommandsRequest|1 repo_url 9|2 git_ref 9?|3 include_project_plugin_skills 8?"];
        }
      }
      class gq extends T {
        constructor(e) {
          super(), this.skillNames = [], this.commandNames = [], this.skills = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gq, e, t);
        }
        static $() {
          return ["GetRepoSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*", uN];
        }
      }
      class yq extends T {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yq, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSlashCommandsRequest|1 bc_id 9|2 repo_url 9?|3 git_ref 9?"];
        }
      }
      class wq extends T {
        constructor(e) {
          super(), this.skillNames = [], this.commandNames = [], this.skills = [], this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wq, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSlashCommandsResponse|3 skill_names 9*|4 command_names 9*|5 skills #0*|6 commands #1*|8 machine_inventory_pending 8?", uN, fN];
        }
      }
      class vq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vq, e, t);
        }
        static $() {
          return ["GetCloudAgentPluginsSnapshotRequest|1 use_replica 8?|2 team_id 5?"];
        }
      }
      class _q extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_q, e, t);
        }
        static $() {
          return ["CloudAgentPluginSnapshot|1 effective_plugin #0|3 git_ref 9?", aF];
        }
      }
      class bq extends T {
        constructor(e) {
          super(), this.snapshotToken = "", this.plugins = [], this.warnings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bq, e, t);
        }
        static $() {
          return ["GetCloudAgentPluginsSnapshotResponse|1 snapshot_token 9|2 plugins #0*|3 warnings 9*", _q];
        }
      }
      class Sq extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.isActive = !1, this.isRequired = !1, this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sq, e, t);
        }
        static $() {
          return ["BugbotRule|1 id 9|2 name 9|3 content 9|4 is_active 8|5 is_required 8|6 created_at 9|7 updated_at 9"];
        }
      }
      class kq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kq, e, t);
        }
        static $() {
          return ["GetBugbotTeamRulesRequest|1 active_only 8?|2 team_id 5?"];
        }
      }
      class Iq extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iq, e, t);
        }
        static $() {
          return ["GetBugbotTeamRulesResponse|1 rules #0*", Sq];
        }
      }
      class xq extends T {
        constructor(e) {
          super(), this.name = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xq, e, t);
        }
        static $() {
          return ["CreateBugbotTeamRuleRequest|1 name 9|2 content 9|3 is_active 8?|4 is_required 8?|5 team_id 5?"];
        }
      }
      class Eq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eq, e, t);
        }
        static $() {
          return ["CreateBugbotTeamRuleResponse|1 rule #0", Sq];
        }
      }
      class Cq extends T {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cq, e, t);
        }
        static $() {
          return ["UpdateBugbotTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|4 is_active 8?|5 is_required 8?|6 team_id 5?"];
        }
      }
      class Tq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tq, e, t);
        }
        static $() {
          return ["UpdateBugbotTeamRuleResponse|1 rule #0", Sq];
        }
      }
      class Pq extends T {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pq, e, t);
        }
        static $() {
          return ["DeleteBugbotTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
        }
      }
      class Aq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Aq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Aq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Aq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Aq, e, t);
        }
        static $() {
          return ["DeleteBugbotTeamRuleResponse"];
        }
      }
      class Jq extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jq, e, t);
        }
        static $() {
          return ["GetBugbotLearnedRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
        }
      }
      class Rq extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rq, e, t);
        }
        static $() {
          return ["GetBugbotLearnedRulesResponse|1 rules #0*", Bq];
        }
      }
      class Bq extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.repoNodeId = "", this.repoName = "", this.status = "", this.createdAt = "", this.updatedAt = "", this.examplePrNumbers = [], this.repoOwner = "", this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bq, e, t);
        }
        static $() {
          return ["BugbotLearnedRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 example_pr_numbers 5*|11 repo_owner 9|12 scoped_paths 9*"];
        }
      }
      class Mq extends T {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mq, e, t);
        }
        static $() {
          return ["UpdateBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
        }
      }
      class qq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qq, e, t);
        }
        static $() {
          return ["UpdateBugbotLearnedRuleResponse|1 rule #0", Bq];
        }
      }
      class Oq extends T {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oq, e, t);
        }
        static $() {
          return ["DeleteBugbotLearnedRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
        }
      }
      class Dq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dq, e, t);
        }
        static $() {
          return ["DeleteBugbotLearnedRuleResponse"];
        }
      }
      class Nq extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.repoNodeId = "", this.repoName = "", this.status = "", this.createdAt = "", this.updatedAt = "", this.repoOwner = "", this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nq, e, t);
        }
        static $() {
          return ["BugbotManualRepositoryRule|1 id 9|2 name 9|3 content 9|4 repo_node_id 9|5 repo_name 9|6 status 9|7 created_at 9|8 updated_at 9|9 repo_owner 9|10 scoped_paths 9*"];
        }
      }
      class Uq extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.name = "", this.content = "", this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uq, e, t);
        }
        static $() {
          return ["CreateBugbotManualRepositoryRuleRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id 9|4 name 9|5 content 9|6 status 9?|7 scoped_paths 9*"];
        }
      }
      class Fq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fq, e, t);
        }
        static $() {
          return ["CreateBugbotManualRepositoryRuleResponse|1 rule #0", Nq];
        }
      }
      class $q extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($q, e, t);
        }
        static $() {
          return ["GetBugbotManualRepositoryRulesRequest|1 installation_id 3|2 ghe_application 9?|3 repo_node_id_filter 9?"];
        }
      }
      class Lq extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lq, e, t);
        }
        static $() {
          return ["GetBugbotManualRepositoryRulesResponse|1 rules #0*", Nq];
        }
      }
      class jq extends T {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, this.scopedPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jq, e, t);
        }
        static $() {
          return ["UpdateBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?|4 name 9?|5 content 9?|6 status 9?|7 scoped_paths 9*"];
        }
      }
      class Gq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gq, e, t);
        }
        static $() {
          return ["UpdateBugbotManualRepositoryRuleResponse|1 rule #0", Nq];
        }
      }
      class zq extends T {
        constructor(e) {
          super(), this.ruleId = "", this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zq, e, t);
        }
        static $() {
          return ["DeleteBugbotManualRepositoryRuleRequest|1 rule_id 9|2 installation_id 3|3 ghe_application 9?"];
        }
      }
      class Hq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hq, e, t);
        }
        static $() {
          return ["DeleteBugbotManualRepositoryRuleResponse"];
        }
      }
      class Wq extends T {
        constructor(e) {
          super(), this.teamId = 0, this.installationId = n.protoInt64.zero, this.graphiteWorkspaceId = "", this.mode = _r.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wq, e, t);
        }
        static $() {
          return ["RunDiamondToBugbotMigrationRequest|1 team_id 5|2 installation_id 3|3 ghe_application 9?|4 graphite_workspace_id 9|5 mode #0|6 approved_preview_hash 9?|7 extracted_settings #1", _r, n.Struct];
        }
      }
      class Kq extends T {
        constructor(e) {
          super(), this.status = "", this.previewHash = "", this.previewJson = "", this.repositoryRulesJson = "", this.applyPlanJson = "", this.auditJson = "", this.warnings = [], this.blockers = [], this.appliedOperationIds = [], this.skippedOperationIds = [], this.resolvedTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kq, e, t);
        }
        static $() {
          return ["RunDiamondToBugbotMigrationResponse|1 status 9|2 preview_hash 9|3 preview_json 9|4 repository_rules_json 9|5 apply_plan_json 9|6 audit_json 9|7 warnings 9*|8 blockers 9*|9 applied_operation_ids 9*|10 skipped_operation_ids 9*|11 resolved_team_id 5"];
        }
      }
      class Vq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vq, e, t);
        }
        static $() {
          return ["GetBugbotRuleAnalyticsRequest|1 date_range_start 9?|2 date_range_end 9?|3 team_id 5?"];
        }
      }
      class Yq extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yq, e, t);
        }
        static $() {
          return ["GetBugbotRuleAnalyticsResponse|1 rules #0*", Zq];
        }
      }
      class Zq extends T {
        constructor(e) {
          super(), this.ruleId = "", this.ruleType = "", this.name = "", this.content = "", this.repositories = [], this.issuesFound = 0, this.prsReviewed = 0, this.acceptedIssues = 0, this.acceptanceRate = 0, this.upvoteRate = 0, this.downvoteRate = 0, this.status = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zq, e, t);
        }
        static $() {
          return ["BugbotRuleAnalytics|1 rule_id 9|2 rule_type 9|3 name 9|4 content 9|5 repositories 9*|6 issues_found 5|7 prs_reviewed 5|8 accepted_issues 5|9 acceptance_rate 1|10 upvote_rate 1|11 downvote_rate 1|12 status 9|13 created_at 9"];
        }
      }
      class Qq extends T {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qq, e, t);
        }
        static $() {
          return ["GetBugbotRuleByIdRequest|1 rule_id 9|2 team_id 5?"];
        }
      }
      class Xq extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xq, e, t);
        }
        static $() {
          return ["GetBugbotRuleByIdResponse|1 team_rule #0?|2 learned_rule #1?|3 analytics #2|4 manual_rule #3?", Sq, Bq, Zq, Nq];
        }
      }
      class eO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eO, e, t);
        }
        static $() {
          return ["SharedConversationCreator|1 user_id 5?|2 first_name 9?"];
        }
      }
      class tO extends T {
        constructor(e) {
          super(), this.id = "", this.title = "", this.visibility = br.UNSPECIFIED, this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tO, e, t);
        }
        static $() {
          return ["SharedConversationMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|6 conversation_id 9?", br, eO];
        }
      }
      class rO extends T {
        constructor(e) {
          super(), this.planId = "", this.title = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rO, e, t);
        }
        static $() {
          return ["SharedConversationLatestPlan|1 plan_id 9|2 title 9|3 content 9"];
        }
      }
      class nO extends T {
        constructor(e) {
          super(), this.userId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nO, e, t);
        }
        static $() {
          return ["SharedCanvasCreator|1 user_id 9|2 first_name 9?"];
        }
      }
      class sO extends T {
        constructor(e) {
          super(), this.id = "", this.title = "", this.visibility = Sr.UNSPECIFIED, this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sO, e, t);
        }
        static $() {
          return ["SharedCanvasMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|7 updated_at 9", Sr, nO];
        }
      }
      class oO extends T {
        constructor(e) {
          super(), this.title = "", this.visibility = Sr.UNSPECIFIED, this.appJs = new Uint8Array(0), this.dataJson = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oO, e, t);
        }
        static $() {
          return ["ShareCanvasRequest|1 title 9|2 visibility #0|3 app_js 12|4 data_json 12|6 canvas_key 9?", Sr];
        }
      }
      class iO extends T {
        constructor(e) {
          super(), this.shareId = "", this.shareUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iO, e, t);
        }
        static $() {
          return ["ShareCanvasResponse|1 share_id 9|2 share_url 9"];
        }
      }
      class aO extends T {
        constructor(e) {
          super(), this.shareId = "", this.metadataOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aO, e, t);
        }
        static $() {
          return ["GetSharedCanvasRequest|1 share_id 9|2 metadata_only 8"];
        }
      }
      class cO extends T {
        constructor(e) {
          super(), this.appJs = new Uint8Array(0), this.dataJson = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cO, e, t);
        }
        static $() {
          return ["GetSharedCanvasResponse|1 metadata #0|2 app_js 12|3 data_json 12", sO];
        }
      }
      class lO extends T {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lO, e, t);
        }
        static $() {
          return ["GetPublicSharedCanvasRequest|1 share_id 9"];
        }
      }
      class uO extends T {
        constructor(e) {
          super(), this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uO, e, t);
        }
        static $() {
          return ["PublicSharedCanvasPreview|1 title 9"];
        }
      }
      class dO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dO, e, t);
        }
        static $() {
          return ["GetPublicSharedCanvasResponse|1 preview #0", uO];
        }
      }