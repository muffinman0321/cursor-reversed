class aI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aI, e, t);
        }
        static $() {
          return ["GetUserAdminOrganizationsRequest|1 ghe_application_uuid 9?"];
        }
      }
      class cI extends R {
        constructor(e) {
          super(), this.organizations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cI, e, t);
        }
        static $() {
          return ["GetUserAdminOrganizationsResponse|1 organizations #0*", lI];
        }
      }
      class lI extends R {
        constructor(e) {
          super(), this.login = "", this.hostname = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lI, e, t);
        }
        static $() {
          return ["GetUserAdminOrganizationsResponse.Organization|1 login 9|2 hostname 9"];
        }
      }
      class uI extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uI, e, t);
        }
        static $() {
          return ["GetTeamGithubUsersRequest|1 team_id 5|3 ghe_application 9?"];
        }
      }
      class dI extends R {
        constructor(e) {
          super(), this.users = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dI, e, t);
        }
        static $() {
          return ["GetTeamGithubUsersResponse|1 users #0*", sI];
        }
      }
      class pI extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.githubUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pI, e, t);
        }
        static $() {
          return ["AddGithubUsersToTeamRequest|1 installation_id 3|2 github_users #0*|4 ghe_application 9?", sI];
        }
      }
      class mI extends R {
        constructor(e) {
          super(), this.addedUserCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mI, e, t);
        }
        static $() {
          return ["AddGithubUsersToTeamResponse|1 added_user_count 5"];
        }
      }
      class hI extends R {
        constructor(e) {
          super(), this.scope = {
            case: void 0
          }, this.identities = [], this.resolveLoginsViaGithub = !1, this.export = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hI, e, t);
        }
        static $() {
          return ["ResolveGithubIdentitiesRequest|1 team_id 3 scope|2 org_id 3 scope|3 identities #0*|4 resolve_logins_via_github 8|5 export 8", fI];
        }
      }
      class fI extends R {
        constructor(e) {
          super(), this.identity = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fI, e, t);
        }
        static $() {
          return ["ResolveGithubIdentitiesRequest.Identity|1 github_user_node_id 9 identity|2 github_user_database_id 3 identity|3 login 9 identity"];
        }
      }
      class gI extends R {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gI, e, t);
        }
        static $() {
          return ["ResolveGithubIdentitiesResponse|1 results #0*", vI];
        }
      }
      class yI extends R {
        constructor(e) {
          super(), this.teamPublicId = "", this.teamName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yI, e, t);
        }
        static $() {
          return ["ResolveGithubIdentitiesResponse.Team|1 team_public_id 9|2 team_name 9"];
        }
      }
      class wI extends R {
        constructor(e) {
          super(), this.publicId = "", this.displayName = "", this.email = "", this.profileHandle = "", this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wI, e, t);
        }
        static $() {
          return ["ResolveGithubIdentitiesResponse.Match|1 public_id 9|2 display_name 9|3 email 9|4 profile_handle 9|5 teams #0*", yI];
        }
      }
      class vI extends R {
        constructor(e) {
          super(), this.githubUserNodeId = "", this.matches = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vI, e, t);
        }
        static $() {
          return ["ResolveGithubIdentitiesResponse.Result|1 request #0|2 github_user_node_id 9|3 matches #1*|4 resolved_at #2", fI, wI, n.Timestamp];
        }
      }
      class _I extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_I, e, t);
        }
        static $() {
          return ["GetUserPullRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 author_filter 9?|7 state_filter 9?|8 pr_number 5?"];
        }
      }
      class bI extends R {
        constructor(e) {
          super(), this.pullRequests = [], this.hasMore = !1, this.hasGitConnection = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bI, e, t);
        }
        static $() {
          return ["GetUserPullRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", kI];
        }
      }
      class SI extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.nodeId = "", this.url = "", this.name = "", this.description = "", this.color = "", this.isDefault = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SI, e, t);
        }
        static $() {
          return ["PullRequestLabel|1 id 3|2 node_id 9|3 url 9|4 name 9|5 description 9|6 color 9|7 is_default 8"];
        }
      }
      class kI extends R {
        constructor(e) {
          super(), this.number = 0, this.title = "", this.state = "", this.url = "", this.repository = "", this.createdAt = "", this.updatedAt = "", this.isDraft = !1, this.author = "", this.description = "", this.labels = [], this.headRef = "", this.baseRef = "", this.comments = 0, this.reviewComments = 0, this.mergedAt = "", this.closedAt = "", this.descriptionRaw = "", this.headSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kI, e, t);
        }
        static $() {
          return ["UserPullRequest|1 number 5|2 title 9|3 state 9|4 url 9|5 repository 9|6 created_at 9|7 updated_at 9|8 is_draft 8|9 author 9|10 description 9|11 labels #0*|12 head_ref 9|13 base_ref 9|14 comments 5|15 review_comments 5|16 merged_at 9|17 closed_at 9|18 description_raw 9|19 head_sha 9", SI];
        }
      }
      class xI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xI, e, t);
        }
        static $() {
          return ["GetUserReviewRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 state_filter 9?"];
        }
      }
      class EI extends R {
        constructor(e) {
          super(), this.pullRequests = [], this.hasMore = !1, this.hasGitConnection = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EI, e, t);
        }
        static $() {
          return ["GetUserReviewRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", kI];
        }
      }
      class II extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new II().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new II().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new II().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(II, e, t);
        }
        static $() {
          return ["GetBugbotUserSettingsRequest|1 team_id 5?"];
        }
      }
      class TI extends R {
        constructor(e) {
          super(), this.manualTriggerOnly = !1, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.bugbotAutofixMode = Ot.UNSPECIFIED, this.enableVmRun = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], this.installationDefaultBugbotAutofixMode = Ot.UNSPECIFIED, this.installationDefaultBugbotAutofixSeverityFilter = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TI, e, t);
        }
        static $() {
          return ["GetBugbotUserSettingsResponse|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 installation_default_enable_draft 8?|11 installation_default_is_pr_summary_enabled 8?|12 installation_default_bugbot_autofix_mode #0|13 installation_default_bugbot_autofix_severity_filter 9*|14 is_incremental_review_enabled 8?|15 team_default_is_incremental_review_enabled 8?|16 is_pr_risk_score_enabled 8?|17 installation_default_is_pr_risk_score_enabled 8?", Ot];
        }
      }
      class CI extends R {
        constructor(e) {
          super(), this.manualTriggerOnly = !1, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.bugbotAutofixMode = Ot.UNSPECIFIED, this.enableVmRun = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CI, e, t);
        }
        static $() {
          return ["UpdateBugbotUserSettingsRequest|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 is_incremental_review_enabled 8?|11 is_pr_risk_score_enabled 8?", Ot];
        }
      }
      class PI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PI, e, t);
        }
        static $() {
          return ["UpdateBugbotUserSettingsResponse"];
        }
      }
      class AI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AI, e, t);
        }
        static $() {
          return ["GetFullSelfDrivingUserSettingsRequest"];
        }
      }
      class RI extends R {
        constructor(e) {
          super(), this.defaultMode = I.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, this.slackNotificationsEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RI, e, t);
        }
        static $() {
          return ["GetFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", I];
        }
      }
      class MI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MI, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingUserSettingsRequest|1 default_mode #0?|2 only_cloud_agent_prs 8?|3 globally_disabled 8?|4 auto_create_on_first_pr_push 8?|5 slack_notifications_enabled 8?|6 fsd_slack_channel_id 9?|7 default_model 9?", I];
        }
      }
      class JI extends R {
        constructor(e) {
          super(), this.defaultMode = I.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, this.slackNotificationsEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JI, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", I];
        }
      }
      class OI extends R {
        constructor(e) {
          super(), this.scmProvider = Ke.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OI, e, t);
        }
        static $() {
          return ["FullSelfDrivingRepoSetting|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", Ke];
        }
      }
      class BI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingRepoSettingsRequest"];
        }
      }
      class DI extends R {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingRepoSettingsResponse|1 repos #0*", OI];
        }
      }
      class qI extends R {
        constructor(e) {
          super(), this.scmProvider = Ke.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qI, e, t);
        }
        static $() {
          return ["SetFullSelfDrivingRepoEnabledRequest|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", Ke];
        }
      }
      class NI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NI, e, t);
        }
        static $() {
          return ["SetFullSelfDrivingRepoEnabledResponse|1 repo #0", OI];
        }
      }
      class FI extends R {
        constructor(e) {
          super(), this.teamId = 0, this.defaultMode = I.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FI, e, t);
        }
        static $() {
          return ["FullSelfDrivingTeamSettings|1 team_id 5|2 default_mode #0|3 only_cloud_agent_prs 8|4 globally_disabled 8|5 auto_create_on_first_pr_push 8", I];
        }
      }
      class UI extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UI, e, t);
        }
        static $() {
          return ["GetFullSelfDrivingTeamSettingsRequest|1 team_id 5"];
        }
      }
      class LI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LI, e, t);
        }
        static $() {
          return ["GetFullSelfDrivingTeamSettingsResponse|1 settings #0", FI];
        }
      }
      class $I extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($I, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingTeamSettingsRequest|1 team_id 5|2 default_mode #0?|3 only_cloud_agent_prs 8?|4 globally_disabled 8?|5 auto_create_on_first_pr_push 8?", I];
        }
      }
      class jI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jI, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingTeamSettingsResponse|1 settings #0", FI];
        }
      }
      class GI extends R {
        constructor(e) {
          super(), this.teamId = 0, this.scmProvider = Ke.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GI, e, t);
        }
        static $() {
          return ["FullSelfDrivingTeamRepoSetting|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", Ke];
        }
      }
      class zI extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingTeamRepoSettingsRequest|1 team_id 5"];
        }
      }
      class WI extends R {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingTeamRepoSettingsResponse|1 repos #0*", GI];
        }
      }
      class HI extends R {
        constructor(e) {
          super(), this.teamId = 0, this.scmProvider = Ke.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HI, e, t);
        }
        static $() {
          return ["SetFullSelfDrivingTeamRepoEnabledRequest|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", Ke];
        }
      }
      class KI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KI, e, t);
        }
        static $() {
          return ["SetFullSelfDrivingTeamRepoEnabledResponse|1 repo #0", GI];
        }
      }
      class VI extends R {
        constructor(e) {
          super(), this.prUrl = "", this.repoUrl = "", this.pullNumber = 0, this.bcId = "", this.enabled = !1, this.mode = I.UNSPECIFIED, this.ownerUserId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VI, e, t);
        }
        static $() {
          return ["FullSelfDrivingActiveAgent|1 pr_url 9|2 repo_url 9|3 pull_number 5|4 bc_id 9|5 enabled 8|6 mode #0|7 owner_user_id 5|8 owner_display_name 9?|9 owner_email 9?|10 mergeable_state 9?|11 is_mergeable 8?|12 visible_findings_count 5?|13 latest_status_update #1?|14 pr_title 9?", I, YI];
        }
      }
      class YI extends R {
        constructor(e) {
          super(), this.state = "", this.status = "", this.loadingMessages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YI, e, t);
        }
        static $() {
          return ["FullSelfDrivingStatusUpdate|1 state 9|2 status 9|3 loading_messages 9*|4 updated_at #0", n.Timestamp];
        }
      }
      class QI extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingActiveAgentsRequest|1 search_query 9?|2 page 5?|3 page_size 5?|4 archived 8?|5 status_visual 9?"];
        }
      }
      class XI extends R {
        constructor(e) {
          super(), this.agents = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingActiveAgentsResponse|1 agents #0*|2 total_count 5", VI];
        }
      }
      class ZI extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZI, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingTeamActiveAgentsRequest|1 team_id 5|2 search_query 9?|3 page 5?|4 page_size 5?|5 archived 8?"];
        }
      }
      class eT extends R {
        constructor(e) {
          super(), this.agents = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eT, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingTeamActiveAgentsResponse|1 agents #0*|2 total_count 5", VI];
        }
      }
      class tT extends R {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tT, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingPrConfigRequest|1 pr_url 9|2 enabled 8?|3 mode #0?|4 team_id 5?", I];
        }
      }
      class rT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rT, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingPrConfigResponse|1 agent #0", VI];
        }
      }
      class nT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nT, e, t);
        }
        static $() {
          return ["GetBugBotProUserSettingsRequest"];
        }
      }