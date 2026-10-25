class aE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aE, e, t);
        }
        static $() {
          return ["GetGithubInstallationsRequest|2 include_team_owned_repos 8?|3 ghe_application 9?|4 search 9?|5 team_id 5?"];
        }
      }
      class cE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cE, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusRequest|1 ghe_application 9?|2 team_id 5?|3 user_scoped 8?"];
        }
      }
      class lE extends R {
        constructor(e) {
          super(), this.connected = !1, this.grantedInstallationOwners = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lE, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusResponse|1 connected 8|2 granted_installation_owners #0*|3 connected_at_ms 3?", uE];
        }
      }
      class uE extends R {
        constructor(e) {
          super(), this.ownerTeamId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uE, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusResponse.GrantedInstallationOwner|1 owner_team_id 3|2 owner_team_name 9?"];
        }
      }
      class dE extends R {
        constructor(e) {
          super(), this.gheApplications = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dE, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusesRequest|1 ghe_applications 9*"];
        }
      }
      class pE extends R {
        constructor(e) {
          super(), this.statuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pE, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusesResponse|1 statuses #0*", mE];
        }
      }
      class mE extends R {
        constructor(e) {
          super(), this.gheApplication = "", this.connected = !1, this.failed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mE, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusesResponse.Status|1 ghe_application 9|2 connected 8|3 connected_at_ms 3?|4 failed 8"];
        }
      }
      class hE extends R {
        constructor(e) {
          super(), this.repoSlug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hE, e, t);
        }
        static $() {
          return ["GetGithubRepoAccessStatusRequest|1 repo_slug 9"];
        }
      }
      class fE extends R {
        constructor(e) {
          super(), this.granted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fE, e, t);
        }
        static $() {
          return ["GetGithubRepoAccessStatusResponse|1 granted 8"];
        }
      }
      class gE extends R {
        constructor(e) {
          super(), this.directPush = !1, this.sideBranchDelivery = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gE, e, t);
        }
        static $() {
          return ["BugbotAutofixCapabilities|1 direct_push 8|2 side_branch_delivery 8"];
        }
      }
      class yE extends R {
        constructor(e) {
          super(), this.autoEnableNewRepos = !1, this.learnedRules = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yE, e, t);
        }
        static $() {
          return ["BugbotSettingsCapabilities|1 auto_enable_new_repos 8|2 learned_rules 8"];
        }
      }
      class wE extends R {
        constructor(e) {
          super(), this.label = "", this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wE, e, t);
        }
        static $() {
          return ["BugbotSetupAction|1 label 9|2 url 9"];
        }
      }
      class vE extends R {
        constructor(e) {
          super(), this.title = "", this.description = "", this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vE, e, t);
        }
        static $() {
          return ["BugbotSetupActionRequired|1 title 9|2 description 9|3 action #0?|4 reason 9", wE];
        }
      }
      class _E extends R {
        constructor(e) {
          super(), this.installations = [], this.githubConnected = !1, this.teamHasBugbotRepos = !1, this.githubUsernames = [], this.ssoRequiredOrgs = [], this.ssoRequiredOrgDisplayNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_E, e, t);
        }
        static $() {
          return ["GetGithubInstallationsResponse|1 installations #0*|2 github_connected 8|3 team_has_bugbot_repos 8|4 github_usernames 9*|5 ghe_hostname 9?|6 ghe_app_slug 9?|7 sso_required_orgs 3*|8 sso_required_org_display_names 9*|9 github_app_slug 9?|10 repo_picker_search_debounce_ms 5?|11 reconnect_reason 9?|12 ghe_app_html_url 9?", SE];
        }
      }
      class bE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", this.htmlUrl = "", this.archived = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bE, e, t);
        }
        static $() {
          return ["GetGithubInstallationsResponse.Repository|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 settings #0|7 archived 8|8 bugbot_enabled_by_team_name 9?", OE];
        }
      }
      class SE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repos = [], this.canModify = !1, this.hasMoreRepos = !1, this.canModifyInstallationSettings = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SE, e, t);
        }
        static $() {
          return ["GetGithubInstallationsResponse.Installation|1 installation_id 3|2 repos #0*|3 settings #1|4 can_modify 8|5 has_more_repos 8|6 total_pages 5?|7 access_error 9?|9 needs_team_scope 8?|10 can_modify_installation_settings 8|11 account_login 9?|12 autofix_capabilities #2?|13 team_owned 8?|14 settings_capabilities #3?|15 azure_devops_managed 8?|16 setup_action_required #4?|17 can_share_with_other_teams 8?|18 owner_team_id 3?|19 owner_team_name 9?", bE, JE, gE, yE, vE];
        }
      }
      class kE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kE, e, t);
        }
        static $() {
          return ["GetGithubInstallationTenantGrantsRequest|1 installation_id 3|2 ghe_application 9?"];
        }
      }
      class xE extends R {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xE, e, t);
        }
        static $() {
          return ["GetGithubInstallationTenantGrantsResponse|1 teams #0*", EE];
        }
      }
      class EE extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.granted = !1, this.stale = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EE, e, t);
        }
        static $() {
          return ["GetGithubInstallationTenantGrantsResponse.Team|1 team_id 5|2 team_name 9|3 granted 8|4 stale 8"];
        }
      }
      class IE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.targetTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IE, e, t);
        }
        static $() {
          return ["GrantGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
        }
      }
      class TE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TE, e, t);
        }
        static $() {
          return ["GrantGithubInstallationTenantResponse"];
        }
      }
      class CE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.targetTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CE, e, t);
        }
        static $() {
          return ["RevokeGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
        }
      }
      class PE extends R {
        constructor(e) {
          super(), this.revoked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PE, e, t);
        }
        static $() {
          return ["RevokeGithubInstallationTenantResponse|1 revoked 8"];
        }
      }
      class AE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AE, e, t);
        }
        static $() {
          return ["GetBugbotSuggestedReposRequest|1 ghe_application 9?|2 limit 5?"];
        }
      }
      class RE extends R {
        constructor(e) {
          super(), this.repos = [], this.canEnable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RE, e, t);
        }
        static $() {
          return ["GetBugbotSuggestedReposResponse|1 repos #0*|2 can_enable 8", ME];
        }
      }
      class ME extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", this.htmlUrl = "", this.prCountLastWeek = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ME().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ME().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ME().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ME, e, t);
        }
        static $() {
          return ["GetBugbotSuggestedReposResponse.SuggestedRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 pr_count_last_week 5"];
        }
      }
      class JE extends R {
        constructor(e) {
          super(), this.allowlist = [], this.allowlistConfig = Jt.UNSPECIFIED, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.disableInlineReviews = !1, this.autoEnableNewRepos = !1, this.isPrSummaryEnabled = !1, this.prSummaryUseComment = !1, this.isLearningEnabled = !1, this.bugbotAutofixMode = Ot.UNSPECIFIED, this.enableDraft = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JE, e, t);
        }
        static $() {
          return ["InstallationSettings|1 allowlist 9*|2 allowlist_config #0|3 run_only_once 8|4 suppress_no_bugs_comments 8|5 disable_inline_reviews 8|6 auto_enable_new_repos 8|7 is_pr_summary_enabled 8|8 pr_summary_use_comment 8|9 is_learning_enabled 8|10 bugbot_autofix_mode #1|11 enable_draft 8|12 fail_github_action_on_bugbot_findings 8|13 bugbot_autofix_severity_filter 9*|14 is_pr_risk_score_enabled 8?", Jt, Ot];
        }
      }
      class OE extends R {
        constructor(e) {
          super(), this.bugBotEnabled = !1, this.bugBotManualOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OE, e, t);
        }
        static $() {
          return ["RepoSettings|1 bug_bot_enabled 8|2 bug_bot_manual_only 8|3 bug_bot_learning_enabled 8?|4 bug_bot_learning_inherit_installation_default 8?"];
        }
      }
      class BE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BE, e, t);
        }
        static $() {
          return ["RepoIdentifier|1 installation_id 3|2 repo_node_id 9"];
        }
      }
      class DE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DE, e, t);
        }
        static $() {
          return ["UpdateGithubRepoSettingsRequest|1 repo #0|2 settings #1|3 skip_write_access_check 8?|4 ghe_application 9?|5 team_id 5?", BE, OE];
        }
      }
      class qE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qE, e, t);
        }
        static $() {
          return ["UpdateGithubRepoSettingsResponse"];
        }
      }
      class NE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NE, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationSettingsRequest|1 installation_id 3|2 settings #0|4 ghe_application 9?|5 team_id 5?", JE];
        }
      }
      class FE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FE, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationSettingsResponse"];
        }
      }
      class UE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UE, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationTeamScopeRequest|1 installation_id 3|2 ghe_application 9?|3 team_id 5"];
        }
      }
      class LE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LE, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationTeamScopeResponse"];
        }
      }
      class $E extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($E, e, t);
        }
        static $() {
          return ["StartBugbotBackfillLearningRequest|1 installation_id 3|2 repo_node_id 9|3 ghe_application 9?|4 skip_write_access_check 8?"];
        }
      }
      class jE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jE, e, t);
        }
        static $() {
          return ["StartBugbotBackfillLearningResponse"];
        }
      }
      class GE extends R {
        constructor(e) {
          super(), this.workflowId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GE, e, t);
        }
        static $() {
          return ["GetBugbotBackfillStatusRequest|1 workflow_id 9"];
        }
      }
      class zE extends R {
        constructor(e) {
          super(), this.status = Bt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zE, e, t);
        }
        static $() {
          return ["GetBugbotBackfillStatusResponse|1 status #0|2 error_message 9?|3 rules_generated 5?", Bt];
        }
      }
      class WE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.bugBotEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WE, e, t);
        }
        static $() {
          return ["UpdateAllGithubRepoSettingsRequest|1 installation_id 3|2 bug_bot_enabled 8|3 total_pages 5?|5 include_all_team_owned_repos 8?|6 ghe_application 9?|7 team_id 5?"];
        }
      }
      class HE extends R {
        constructor(e) {
          super(), this.repoNodeId = "", this.reason = KE.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HE, e, t);
        }
        static $() {
          return ["UpdateAllGithubRepoSettingsFailure|1 repo_node_id 9|2 reason #0", KE];
        }
      }
      var KE = (0, i.QT)(n.proto3, A, "UpdateAllGithubRepoSettingsFailure.Reason", [[0, "UNSPECIFIED"], [1, "INTERNAL"], [2, "BITBUCKET_WORKSPACE_UNLINKED"], [3, "BITBUCKET_WORKSPACE_LINKED_TO_OTHER_TEAM"], [4, "BITBUCKET_WORKSPACE_CONNECTION_UNVERIFIABLE"], [5, "BUGBOT_ENABLED_BY_OTHER_TEAM"]], 1);
      class VE extends R {
        constructor(e) {
          super(), this.updatedCount = 0, this.asyncOperationStarted = !1, this.asyncOperationAlreadyInProgress = !1, this.failedRepoNodeIds = [], this.failures = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VE, e, t);
        }
        static $() {
          return ["UpdateAllGithubRepoSettingsResponse|1 updated_count 5|2 async_operation_started 8|3 async_operation_already_in_progress 8|4 failed_repo_node_ids 9*|5 failures #0*", HE];
        }
      }
      class YE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.operation = QE.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YE, e, t);
        }
        static $() {
          return ["UpdateSelfGithubAllowlistRequest|1 installation_id 3|2 operation #0|4 ghe_application 9?", QE];
        }
      }
      var QE = (0, i.QT)(n.proto3, A, "UpdateSelfGithubAllowlistRequest.Operation", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1);
      class XE extends R {
        constructor(e) {
          super(), this.allowlist = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XE, e, t);
        }
        static $() {
          return ["UpdateSelfGithubAllowlistResponse|1 allowlist 9*"];
        }
      }
      class ZE extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.startPage = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZE, e, t);
        }
        static $() {
          return ["GetInstallationReposRequest|1 installation_id 3|2 start_page 5|4 ghe_application 9?|5 page_size 5?|6 search 9?|7 include_all_team_owned_repos 8?"];
        }
      }
      class eI extends R {
        constructor(e) {
          super(), this.repos = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eI, e, t);
        }
        static $() {
          return ["GetInstallationReposResponse|1 repos #0*|2 has_more 8|3 access_error 9?", bE];
        }
      }
      class tI extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tI, e, t);
        }
        static $() {
          return ["FetchAllInstallationReposRequest|1 installation_id 3|2 total_pages 5?|4 include_all_team_owned_repos 8?|5 ghe_application 9?|6 skip_cache 8?"];
        }
      }
      class rI extends R {
        constructor(e) {
          super(), this.repos = [], this.hasMoreRepos = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rI, e, t);
        }
        static $() {
          return ["FetchAllInstallationReposResponse|1 repos #0*|2 access_error 9?|3 has_more_repos 8", bE];
        }
      }
      class nI extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nI, e, t);
        }
        static $() {
          return ["GetInstallationGithubUsersRequest|1 installation_id 3|4 ghe_application 9?|5 team_id 5?"];
        }
      }
      class sI extends R {
        constructor(e) {
          super(), this.login = "", this.nodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sI, e, t);
        }
        static $() {
          return ["GithubUser|1 login 9|2 node_id 9|3 hostname 9?"];
        }
      }
      class oI extends R {
        constructor(e) {
          super(), this.hasPermission = !1, this.permissionSettingsUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oI, e, t);
        }
        static $() {
          return ["GithubPermissionInfo|1 has_permission 8|2 permission_settings_url 9"];
        }
      }
      class iI extends R {
        constructor(e) {
          super(), this.githubUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iI, e, t);
        }
        static $() {
          return ["GetInstallationGithubUsersResponse|1 github_users #0*|2 permission_info #1?", sI, oI];
        }
      }