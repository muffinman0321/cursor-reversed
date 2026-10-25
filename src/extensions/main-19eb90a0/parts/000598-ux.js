class ux extends T {
        constructor(e) {
          super(), this.gheApplication = "", this.connected = !1, this.failed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ux().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ux().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ux().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ux, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusesResponse.Status|1 ghe_application 9|2 connected 8|3 connected_at_ms 3?|4 failed 8"];
        }
      }
      class dx extends T {
        constructor(e) {
          super(), this.repoSlug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dx, e, t);
        }
        static $() {
          return ["GetGithubRepoAccessStatusRequest|1 repo_slug 9"];
        }
      }
      class px extends T {
        constructor(e) {
          super(), this.granted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new px().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new px().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new px().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(px, e, t);
        }
        static $() {
          return ["GetGithubRepoAccessStatusResponse|1 granted 8"];
        }
      }
      class mx extends T {
        constructor(e) {
          super(), this.directPush = !1, this.sideBranchDelivery = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mx, e, t);
        }
        static $() {
          return ["BugbotAutofixCapabilities|1 direct_push 8|2 side_branch_delivery 8"];
        }
      }
      class hx extends T {
        constructor(e) {
          super(), this.autoEnableNewRepos = !1, this.learnedRules = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hx, e, t);
        }
        static $() {
          return ["BugbotSettingsCapabilities|1 auto_enable_new_repos 8|2 learned_rules 8"];
        }
      }
      class fx extends T {
        constructor(e) {
          super(), this.label = "", this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fx, e, t);
        }
        static $() {
          return ["BugbotSetupAction|1 label 9|2 url 9"];
        }
      }
      class gx extends T {
        constructor(e) {
          super(), this.title = "", this.description = "", this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gx, e, t);
        }
        static $() {
          return ["BugbotSetupActionRequired|1 title 9|2 description 9|3 action #0?|4 reason 9", fx];
        }
      }
      class yx extends T {
        constructor(e) {
          super(), this.installations = [], this.githubConnected = !1, this.teamHasBugbotRepos = !1, this.githubUsernames = [], this.ssoRequiredOrgs = [], this.ssoRequiredOrgDisplayNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yx, e, t);
        }
        static $() {
          return ["GetGithubInstallationsResponse|1 installations #0*|2 github_connected 8|3 team_has_bugbot_repos 8|4 github_usernames 9*|5 ghe_hostname 9?|6 ghe_app_slug 9?|7 sso_required_orgs 3*|8 sso_required_org_display_names 9*|9 github_app_slug 9?|10 repo_picker_search_debounce_ms 5?|11 reconnect_reason 9?|12 ghe_app_html_url 9?", vx];
        }
      }
      class wx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", this.htmlUrl = "", this.archived = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wx, e, t);
        }
        static $() {
          return ["GetGithubInstallationsResponse.Repository|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 settings #0|7 archived 8|8 bugbot_enabled_by_team_name 9?", Jx];
        }
      }
      class vx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repos = [], this.canModify = !1, this.hasMoreRepos = !1, this.canModifyInstallationSettings = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vx, e, t);
        }
        static $() {
          return ["GetGithubInstallationsResponse.Installation|1 installation_id 3|2 repos #0*|3 settings #1|4 can_modify 8|5 has_more_repos 8|6 total_pages 5?|7 access_error 9?|9 needs_team_scope 8?|10 can_modify_installation_settings 8|11 account_login 9?|12 autofix_capabilities #2?|13 team_owned 8?|14 settings_capabilities #3?|15 azure_devops_managed 8?|16 setup_action_required #4?|17 can_share_with_other_teams 8?|18 owner_team_id 3?|19 owner_team_name 9?", wx, Ax, mx, hx, gx];
        }
      }
      class _x extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_x, e, t);
        }
        static $() {
          return ["GetGithubInstallationTenantGrantsRequest|1 installation_id 3|2 ghe_application 9?"];
        }
      }
      class bx extends T {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bx, e, t);
        }
        static $() {
          return ["GetGithubInstallationTenantGrantsResponse|1 teams #0*", Sx];
        }
      }
      class Sx extends T {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.granted = !1, this.stale = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sx, e, t);
        }
        static $() {
          return ["GetGithubInstallationTenantGrantsResponse.Team|1 team_id 5|2 team_name 9|3 granted 8|4 stale 8"];
        }
      }
      class kx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.targetTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kx, e, t);
        }
        static $() {
          return ["GrantGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
        }
      }
      class Ix extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ix().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ix().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ix().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ix, e, t);
        }
        static $() {
          return ["GrantGithubInstallationTenantResponse"];
        }
      }
      class xx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.targetTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xx, e, t);
        }
        static $() {
          return ["RevokeGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
        }
      }
      class Ex extends T {
        constructor(e) {
          super(), this.revoked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ex().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ex().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ex().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ex, e, t);
        }
        static $() {
          return ["RevokeGithubInstallationTenantResponse|1 revoked 8"];
        }
      }
      class Cx extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cx, e, t);
        }
        static $() {
          return ["GetBugbotSuggestedReposRequest|1 ghe_application 9?|2 limit 5?"];
        }
      }
      class Tx extends T {
        constructor(e) {
          super(), this.repos = [], this.canEnable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tx, e, t);
        }
        static $() {
          return ["GetBugbotSuggestedReposResponse|1 repos #0*|2 can_enable 8", Px];
        }
      }
      class Px extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", this.htmlUrl = "", this.prCountLastWeek = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Px().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Px().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Px().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Px, e, t);
        }
        static $() {
          return ["GetBugbotSuggestedReposResponse.SuggestedRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 pr_count_last_week 5"];
        }
      }
      class Ax extends T {
        constructor(e) {
          super(), this.allowlist = [], this.allowlistConfig = At.UNSPECIFIED, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.disableInlineReviews = !1, this.autoEnableNewRepos = !1, this.isPrSummaryEnabled = !1, this.prSummaryUseComment = !1, this.isLearningEnabled = !1, this.bugbotAutofixMode = Jt.UNSPECIFIED, this.enableDraft = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ax().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ax().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ax().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ax, e, t);
        }
        static $() {
          return ["InstallationSettings|1 allowlist 9*|2 allowlist_config #0|3 run_only_once 8|4 suppress_no_bugs_comments 8|5 disable_inline_reviews 8|6 auto_enable_new_repos 8|7 is_pr_summary_enabled 8|8 pr_summary_use_comment 8|9 is_learning_enabled 8|10 bugbot_autofix_mode #1|11 enable_draft 8|12 fail_github_action_on_bugbot_findings 8|13 bugbot_autofix_severity_filter 9*|14 is_pr_risk_score_enabled 8?", At, Jt];
        }
      }
      class Jx extends T {
        constructor(e) {
          super(), this.bugBotEnabled = !1, this.bugBotManualOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jx, e, t);
        }
        static $() {
          return ["RepoSettings|1 bug_bot_enabled 8|2 bug_bot_manual_only 8|3 bug_bot_learning_enabled 8?|4 bug_bot_learning_inherit_installation_default 8?"];
        }
      }
      class Rx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rx, e, t);
        }
        static $() {
          return ["RepoIdentifier|1 installation_id 3|2 repo_node_id 9"];
        }
      }
      class Bx extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bx, e, t);
        }
        static $() {
          return ["UpdateGithubRepoSettingsRequest|1 repo #0|2 settings #1|3 skip_write_access_check 8?|4 ghe_application 9?|5 team_id 5?", Rx, Jx];
        }
      }
      class Mx extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mx, e, t);
        }
        static $() {
          return ["UpdateGithubRepoSettingsResponse"];
        }
      }
      class qx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qx, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationSettingsRequest|1 installation_id 3|2 settings #0|4 ghe_application 9?|5 team_id 5?", Ax];
        }
      }
      class Ox extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ox().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ox().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ox().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ox, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationSettingsResponse"];
        }
      }
      class Dx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dx, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationTeamScopeRequest|1 installation_id 3|2 ghe_application 9?|3 team_id 5"];
        }
      }
      class Nx extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nx, e, t);
        }
        static $() {
          return ["UpdateGithubInstallationTeamScopeResponse"];
        }
      }
      class Ux extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ux().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ux().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ux().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ux, e, t);
        }
        static $() {
          return ["StartBugbotBackfillLearningRequest|1 installation_id 3|2 repo_node_id 9|3 ghe_application 9?|4 skip_write_access_check 8?"];
        }
      }
      class Fx extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fx, e, t);
        }
        static $() {
          return ["StartBugbotBackfillLearningResponse"];
        }
      }
      class $x extends T {
        constructor(e) {
          super(), this.workflowId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($x, e, t);
        }
        static $() {
          return ["GetBugbotBackfillStatusRequest|1 workflow_id 9"];
        }
      }
      class Lx extends T {
        constructor(e) {
          super(), this.status = Rt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lx, e, t);
        }
        static $() {
          return ["GetBugbotBackfillStatusResponse|1 status #0|2 error_message 9?|3 rules_generated 5?", Rt];
        }
      }
      class jx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.bugBotEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jx, e, t);
        }
        static $() {
          return ["UpdateAllGithubRepoSettingsRequest|1 installation_id 3|2 bug_bot_enabled 8|3 total_pages 5?|5 include_all_team_owned_repos 8?|6 ghe_application 9?|7 team_id 5?"];
        }
      }
      class Gx extends T {
        constructor(e) {
          super(), this.repoNodeId = "", this.reason = zx.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gx, e, t);
        }
        static $() {
          return ["UpdateAllGithubRepoSettingsFailure|1 repo_node_id 9|2 reason #0", zx];
        }
      }
      var zx = (0, d.QT)(n.proto3, C, "UpdateAllGithubRepoSettingsFailure.Reason", [[0, "UNSPECIFIED"], [1, "INTERNAL"], [2, "BITBUCKET_WORKSPACE_UNLINKED"], [3, "BITBUCKET_WORKSPACE_LINKED_TO_OTHER_TEAM"], [4, "BITBUCKET_WORKSPACE_CONNECTION_UNVERIFIABLE"], [5, "BUGBOT_ENABLED_BY_OTHER_TEAM"]], 1);
      class Hx extends T {
        constructor(e) {
          super(), this.updatedCount = 0, this.asyncOperationStarted = !1, this.asyncOperationAlreadyInProgress = !1, this.failedRepoNodeIds = [], this.failures = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hx, e, t);
        }
        static $() {
          return ["UpdateAllGithubRepoSettingsResponse|1 updated_count 5|2 async_operation_started 8|3 async_operation_already_in_progress 8|4 failed_repo_node_ids 9*|5 failures #0*", Gx];
        }
      }
      class Wx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.operation = Kx.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wx, e, t);
        }
        static $() {
          return ["UpdateSelfGithubAllowlistRequest|1 installation_id 3|2 operation #0|4 ghe_application 9?", Kx];
        }
      }
      var Kx = (0, d.QT)(n.proto3, C, "UpdateSelfGithubAllowlistRequest.Operation", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1);
      class Vx extends T {
        constructor(e) {
          super(), this.allowlist = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vx, e, t);
        }
        static $() {
          return ["UpdateSelfGithubAllowlistResponse|1 allowlist 9*"];
        }
      }
      class Yx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.startPage = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yx, e, t);
        }
        static $() {
          return ["GetInstallationReposRequest|1 installation_id 3|2 start_page 5|4 ghe_application 9?|5 page_size 5?|6 search 9?|7 include_all_team_owned_repos 8?"];
        }
      }
      class Zx extends T {
        constructor(e) {
          super(), this.repos = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zx, e, t);
        }
        static $() {
          return ["GetInstallationReposResponse|1 repos #0*|2 has_more 8|3 access_error 9?", wx];
        }
      }
      class Qx extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qx, e, t);
        }
        static $() {
          return ["FetchAllInstallationReposRequest|1 installation_id 3|2 total_pages 5?|4 include_all_team_owned_repos 8?|5 ghe_application 9?|6 skip_cache 8?"];
        }
      }
      class Xx extends T {
        constructor(e) {
          super(), this.repos = [], this.hasMoreRepos = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xx, e, t);
        }
        static $() {
          return ["FetchAllInstallationReposResponse|1 repos #0*|2 access_error 9?|3 has_more_repos 8", wx];
        }
      }
      class eE extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eE, e, t);
        }
        static $() {
          return ["GetInstallationGithubUsersRequest|1 installation_id 3|4 ghe_application 9?|5 team_id 5?"];
        }
      }
      class tE extends T {
        constructor(e) {
          super(), this.login = "", this.nodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tE, e, t);
        }
        static $() {
          return ["GithubUser|1 login 9|2 node_id 9|3 hostname 9?"];
        }
      }
      class rE extends T {
        constructor(e) {
          super(), this.hasPermission = !1, this.permissionSettingsUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rE, e, t);
        }
        static $() {
          return ["GithubPermissionInfo|1 has_permission 8|2 permission_settings_url 9"];
        }
      }
      class nE extends T {
        constructor(e) {
          super(), this.githubUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nE, e, t);
        }
        static $() {
          return ["GetInstallationGithubUsersResponse|1 github_users #0*|2 permission_info #1?", tE, rE];
        }
      }
      class sE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sE, e, t);
        }
        static $() {
          return ["GetUserAdminOrganizationsRequest|1 ghe_application_uuid 9?"];
        }
      }
      class oE extends T {
        constructor(e) {
          super(), this.organizations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oE, e, t);
        }
        static $() {
          return ["GetUserAdminOrganizationsResponse|1 organizations #0*", iE];
        }
      }
      class iE extends T {
        constructor(e) {
          super(), this.login = "", this.hostname = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iE, e, t);
        }
        static $() {
          return ["GetUserAdminOrganizationsResponse.Organization|1 login 9|2 hostname 9"];
        }
      }
      class aE extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamGithubUsersRequest|1 team_id 5|3 ghe_application 9?"];
        }
      }
      class cE extends T {
        constructor(e) {
          super(), this.users = [], n.proto3.util.initPartial(e, this);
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
          return ["GetTeamGithubUsersResponse|1 users #0*", tE];
        }
      }
      class lE extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.githubUsers = [], n.proto3.util.initPartial(e, this);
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
          return ["AddGithubUsersToTeamRequest|1 installation_id 3|2 github_users #0*|4 ghe_application 9?", tE];
        }
      }
      class uE extends T {
        constructor(e) {
          super(), this.addedUserCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["AddGithubUsersToTeamResponse|1 added_user_count 5"];
        }
      }