class dL extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.pluginName = "", this.mcpServerNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dL, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin|1 plugin_id 3|2 plugin_name 9|3 mcp_server_names 9*"];
        }
      }
      class pL extends R {
        constructor(e) {
          super(), this.repoUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pL, e, t);
        }
        static $() {
          return ["GetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
        }
      }
      class mL extends R {
        constructor(e) {
          super(), this.prUrl = "", this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mL, e, t);
        }
        static $() {
          return ["GetPullRequestForBranchResponse|1 pr_url 9|2 pr_urls 9*"];
        }
      }
      class hL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hL, e, t);
        }
        static $() {
          return ["GetManagedSkillsRequest"];
        }
      }
      class fL extends R {
        constructor(e) {
          super(), this.id = "", this.description = "", this.content = "", this.disableModelInvocation = !1, this.environments = [], this.disabledEnvironments = [], this.resources = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fL, e, t);
        }
        static $() {
          return ["ManagedSkill|1 id 9|2 description 9|3 content 9|4 disable_model_invocation 8|5 environments 9*|6 disabled_environments 9*|7 enabled 8?|8 custom_mode #0?|9 resources 9,9", C.o7L];
        }
      }
      class gL extends R {
        constructor(e) {
          super(), this.skills = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gL, e, t);
        }
        static $() {
          return ["GetManagedSkillsResponse|1 skills #0*", fL];
        }
      }
      class yL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yL, e, t);
        }
        static $() {
          return ["GetCursorUserStateRequest"];
        }
      }
      class wL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wL, e, t);
        }
        static $() {
          return ["GetCursorUserStateResponse|1 state #0", n.Struct];
        }
      }
      class vL extends R {
        constructor(e) {
          super(), this.jobRole = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vL, e, t);
        }
        static $() {
          return ["SetJobDataRequest|1 job_role 9|2 use_case 9?"];
        }
      }
      class _L extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_L, e, t);
        }
        static $() {
          return ["SetJobDataResponse"];
        }
      }
      class bL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bL, e, t);
        }
        static $() {
          return ["GetJiraInstallUrlRequest"];
        }
      }
      class SL extends R {
        constructor(e) {
          super(), this.installUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SL, e, t);
        }
        static $() {
          return ["GetJiraInstallUrlResponse|1 install_url 9"];
        }
      }
      class kL extends R {
        constructor(e) {
          super(), this.installationId = "", this.teamId = 0, this.installToken = "", this.setupCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kL, e, t);
        }
        static $() {
          return ["LinkJiraInstallationRequest|1 installation_id 9|2 team_id 5|3 install_token 9|4 setup_code 9"];
        }
      }
      class xL extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xL, e, t);
        }
        static $() {
          return ["LinkJiraInstallationResponse|1 success 8"];
        }
      }
      class EL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EL, e, t);
        }
        static $() {
          return ["GetJiraStatusRequest|1 team_id 5"];
        }
      }
      class IL extends R {
        constructor(e) {
          super(), this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IL, e, t);
        }
        static $() {
          return ["GetJiraStatusResponse|1 status 9|2 site_name 9?|3 base_url 9?"];
        }
      }
      class TL extends R {
        constructor(e) {
          super(), this.installationId = "", this.cloudId = "", this.siteName = "", this.baseUrl = "", this.linkedUserCount = 0, this.activeTaskCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TL, e, t);
        }
        static $() {
          return ["JiraInstallation|1 installation_id 9|2 cloud_id 9|3 site_name 9|4 base_url 9|5 linked_user_count 13|6 active_task_count 13"];
        }
      }
      class CL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CL, e, t);
        }
        static $() {
          return ["ListJiraInstallationsRequest|1 team_id 5"];
        }
      }
      class PL extends R {
        constructor(e) {
          super(), this.installations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PL, e, t);
        }
        static $() {
          return ["ListJiraInstallationsResponse|1 installations #0*", TL];
        }
      }
      class AL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AL, e, t);
        }
        static $() {
          return ["GetBitbucketForgeStatusRequest|1 team_id 5"];
        }
      }
      class RL extends R {
        constructor(e) {
          super(), this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RL, e, t);
        }
        static $() {
          return ["GetBitbucketForgeStatusResponse|1 status 9|2 workspace_name 9?|3 base_url 9?|4 workspace_settings_url 9?"];
        }
      }
      class ML extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ML().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ML().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ML().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ML, e, t);
        }
        static $() {
          return ["DisconnectJiraRequest|1 team_id 5|2 cloud_id 9?"];
        }
      }
      class JL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JL, e, t);
        }
        static $() {
          return ["DisconnectJiraResponse"];
        }
      }
      class OL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OL, e, t);
        }
        static $() {
          return ["DisconnectBitbucketForgeRequest|1 team_id 5"];
        }
      }
      class BL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BL, e, t);
        }
        static $() {
          return ["DisconnectBitbucketForgeResponse"];
        }
      }
      class DL extends R {
        constructor(e) {
          super(), this.id = "", this.key = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DL, e, t);
        }
        static $() {
          return ["JiraProject|1 id 9|2 key 9|3 name 9"];
        }
      }
      class qL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qL, e, t);
        }
        static $() {
          return ["GetJiraProjectsRequest|1 team_id 5|2 cloud_id 9?"];
        }
      }
      class NL extends R {
        constructor(e) {
          super(), this.projects = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NL, e, t);
        }
        static $() {
          return ["GetJiraProjectsResponse|1 projects #0*|2 error 9?", DL];
        }
      }
      class FL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FL, e, t);
        }
        static $() {
          return ["GetJiraTeamSettingsRequest|1 team_id 5|2 cloud_id 9?"];
        }
      }
      class UL extends R {
        constructor(e) {
          super(), this.requireUserAuth = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UL, e, t);
        }
        static $() {
          return ["GetJiraTeamSettingsResponse|1 require_user_auth 8"];
        }
      }
      class LL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LL, e, t);
        }
        static $() {
          return ["UpdateJiraTeamSettingsRequest|1 team_id 5|2 require_user_auth 8?|7 cloud_id 9?"];
        }
      }
      class $L extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($L, e, t);
        }
        static $() {
          return ["UpdateJiraTeamSettingsResponse"];
        }
      }
      class jL extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.repo = "", this.ruleText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jL, e, t);
        }
        static $() {
          return ["JiraRoutingRule|1 id 3|2 repo 9|3 rule_text 9"];
        }
      }
      class GL extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GL, e, t);
        }
        static $() {
          return ["GetJiraRoutingRulesRequest|1 team_id 5"];
        }
      }
      class zL extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zL, e, t);
        }
        static $() {
          return ["GetJiraRoutingRulesResponse|1 rules #0*", jL];
        }
      }
      class WL extends R {
        constructor(e) {
          super(), this.teamId = 0, this.repo = "", this.ruleText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WL, e, t);
        }
        static $() {
          return ["CreateJiraRoutingRuleRequest|1 team_id 5|2 repo 9|3 rule_text 9"];
        }
      }
      class HL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HL, e, t);
        }
        static $() {
          return ["CreateJiraRoutingRuleResponse|1 rule #0", jL];
        }
      }
      class KL extends R {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = n.protoInt64.zero, this.repo = "", this.ruleText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KL, e, t);
        }
        static $() {
          return ["UpdateJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3|3 repo 9|4 rule_text 9"];
        }
      }
      class VL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VL, e, t);
        }
        static $() {
          return ["UpdateJiraRoutingRuleResponse|1 rule #0", jL];
        }
      }
      class YL extends R {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YL, e, t);
        }
        static $() {
          return ["DeleteJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3"];
        }
      }
      class QL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QL, e, t);
        }
        static $() {
          return ["DeleteJiraRoutingRuleResponse"];
        }
      }
      class XL extends R {
        constructor(e) {
          super(), this.cloudId = "", this.jiraAccountId = "", this.linkToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XL, e, t);
        }
        static $() {
          return ["LinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9|3 link_token 9"];
        }
      }
      class ZL extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZL, e, t);
        }
        static $() {
          return ["LinkJiraUserResponse|1 success 8"];
        }
      }
      class e$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new e$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new e$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new e$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(e$, e, t);
        }
        static $() {
          return ["ListJiraUserLinksRequest"];
        }
      }
      class t$ extends R {
        constructor(e) {
          super(), this.links = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new t$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new t$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new t$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(t$, e, t);
        }
        static $() {
          return ["ListJiraUserLinksResponse|1 links #0*", r$];
        }
      }
      class r$ extends R {
        constructor(e) {
          super(), this.cloudId = "", this.jiraAccountId = "", this.siteName = "", this.baseUrl = "", this.linkedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new r$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new r$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new r$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(r$, e, t);
        }
        static $() {
          return ["JiraUserLink|1 cloud_id 9|2 jira_account_id 9|3 site_name 9|4 base_url 9|5 linked_at_ms 3"];
        }
      }
      class n$ extends R {
        constructor(e) {
          super(), this.cloudId = "", this.jiraAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new n$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new n$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new n$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(n$, e, t);
        }
        static $() {
          return ["UnlinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9"];
        }
      }
      class s$ extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new s$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(s$, e, t);
        }
        static $() {
          return ["UnlinkJiraUserResponse|1 success 8"];
        }
      }
      class o$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new o$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(o$, e, t);
        }
        static $() {
          return ["ListFinancialConnectionsRequest"];
        }
      }
      class i$ extends R {
        constructor(e) {
          super(), this.connectionId = "", this.provider = "", this.providerConnectionId = "", this.status = "", this.hasSynced = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i$, e, t);
        }
        static $() {
          return ["FinancialConnection|1 connection_id 9|2 provider 9|3 provider_connection_id 9|4 status 9|5 created_at #0|6 updated_at #0|7 has_synced 8|8 institution_id 9?|9 institution_name 9?|10 institution_logo 9?|11 institution_primary_color 9?|12 institution_icon_url 9?", n.Timestamp];
        }
      }
      class a$ extends R {
        constructor(e) {
          super(), this.connections = [], this.pendingLinkSessions = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a$, e, t);
        }
        static $() {
          return ["ListFinancialConnectionsResponse|1 connections #0*|2 pending_link_sessions 13|3 connect_url 9?", i$];
        }
      }
      class c$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c$, e, t);
        }
        static $() {
          return ["ListFinancialAccountsRequest"];
        }
      }
      class l$ extends R {
        constructor(e) {
          super(), this.accountId = "", this.connectionId = "", this.accountClass = "", this.connectionStatus = "", this.hasSynced = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l$, e, t);
        }
        static $() {
          return ["FinancialAccount|1 account_id 9|2 connection_id 9|3 account_class 9|4 name 9?|5 official_name 9?|6 mask 9?|7 type 9?|8 subtype 9?|9 current_balance 9?|10 available_balance 9?|11 currency 9?|12 institution_id 9?|13 institution_name 9?|14 connection_status 9|15 has_synced 8"];
        }
      }
      class u$ extends R {
        constructor(e) {
          super(), this.accounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u$, e, t);
        }
        static $() {
          return ["ListFinancialAccountsResponse|1 accounts #0*", l$];
        }
      }
      class d$ extends R {
        constructor(e) {
          super(), this.connectionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d$, e, t);
        }
        static $() {
          return ["DeleteFinancialConnectionRequest|1 connection_id 9"];
        }
      }
      class p$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p$, e, t);
        }
        static $() {
          return ["DeleteFinancialConnectionResponse"];
        }
      }
      class m$ extends R {
        constructor(e) {
          super(), this.returnTo = "", this.repairLinkedBank = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m$, e, t);
        }
        static $() {
          return ["StartFinancialLinkRequest|1 return_to 9|2 repair_linked_bank 8"];
        }
      }
      class h$ extends R {
        constructor(e) {
          super(), this.hostedLinkUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h$, e, t);
        }
        static $() {
          return ["StartFinancialLinkResponse|1 hosted_link_url 9|2 expires_at #0?", n.Timestamp];
        }
      }