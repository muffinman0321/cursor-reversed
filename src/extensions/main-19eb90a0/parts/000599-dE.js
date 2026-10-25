class dE extends T {
        constructor(e) {
          super(), this.scope = {
            case: void 0
          }, this.identities = [], this.resolveLoginsViaGithub = !1, this.export = !1, n.proto3.util.initPartial(e, this);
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
          return ["ResolveGithubIdentitiesRequest|1 team_id 3 scope|2 org_id 3 scope|3 identities #0*|4 resolve_logins_via_github 8|5 export 8", pE];
        }
      }
      class pE extends T {
        constructor(e) {
          super(), this.identity = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["ResolveGithubIdentitiesRequest.Identity|1 github_user_node_id 9 identity|2 github_user_database_id 3 identity|3 login 9 identity"];
        }
      }
      class mE extends T {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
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
          return ["ResolveGithubIdentitiesResponse|1 results #0*", gE];
        }
      }
      class hE extends T {
        constructor(e) {
          super(), this.teamPublicId = "", this.teamName = "", n.proto3.util.initPartial(e, this);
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
          return ["ResolveGithubIdentitiesResponse.Team|1 team_public_id 9|2 team_name 9"];
        }
      }
      class fE extends T {
        constructor(e) {
          super(), this.publicId = "", this.displayName = "", this.email = "", this.profileHandle = "", this.teams = [], n.proto3.util.initPartial(e, this);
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
          return ["ResolveGithubIdentitiesResponse.Match|1 public_id 9|2 display_name 9|3 email 9|4 profile_handle 9|5 teams #0*", hE];
        }
      }
      class gE extends T {
        constructor(e) {
          super(), this.githubUserNodeId = "", this.matches = [], n.proto3.util.initPartial(e, this);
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
          return ["ResolveGithubIdentitiesResponse.Result|1 request #0|2 github_user_node_id 9|3 matches #1*|4 resolved_at #2", pE, fE, n.Timestamp];
        }
      }
      class yE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetUserPullRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 author_filter 9?|7 state_filter 9?|8 pr_number 5?"];
        }
      }
      class wE extends T {
        constructor(e) {
          super(), this.pullRequests = [], this.hasMore = !1, this.hasGitConnection = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetUserPullRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", _E];
        }
      }
      class vE extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.nodeId = "", this.url = "", this.name = "", this.description = "", this.color = "", this.isDefault = !1, n.proto3.util.initPartial(e, this);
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
          return ["PullRequestLabel|1 id 3|2 node_id 9|3 url 9|4 name 9|5 description 9|6 color 9|7 is_default 8"];
        }
      }
      class _E extends T {
        constructor(e) {
          super(), this.number = 0, this.title = "", this.state = "", this.url = "", this.repository = "", this.createdAt = "", this.updatedAt = "", this.isDraft = !1, this.author = "", this.description = "", this.labels = [], this.headRef = "", this.baseRef = "", this.comments = 0, this.reviewComments = 0, this.mergedAt = "", this.closedAt = "", this.descriptionRaw = "", this.headSha = "", n.proto3.util.initPartial(e, this);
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
          return ["UserPullRequest|1 number 5|2 title 9|3 state 9|4 url 9|5 repository 9|6 created_at 9|7 updated_at 9|8 is_draft 8|9 author 9|10 description 9|11 labels #0*|12 head_ref 9|13 base_ref 9|14 comments 5|15 review_comments 5|16 merged_at 9|17 closed_at 9|18 description_raw 9|19 head_sha 9", vE];
        }
      }
      class bE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetUserReviewRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 state_filter 9?"];
        }
      }
      class SE extends T {
        constructor(e) {
          super(), this.pullRequests = [], this.hasMore = !1, this.hasGitConnection = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetUserReviewRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", _E];
        }
      }
      class kE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotUserSettingsRequest|1 team_id 5?"];
        }
      }
      class IE extends T {
        constructor(e) {
          super(), this.manualTriggerOnly = !1, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.bugbotAutofixMode = Jt.UNSPECIFIED, this.enableVmRun = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], this.installationDefaultBugbotAutofixMode = Jt.UNSPECIFIED, this.installationDefaultBugbotAutofixSeverityFilter = [], n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotUserSettingsResponse|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 installation_default_enable_draft 8?|11 installation_default_is_pr_summary_enabled 8?|12 installation_default_bugbot_autofix_mode #0|13 installation_default_bugbot_autofix_severity_filter 9*|14 is_incremental_review_enabled 8?|15 team_default_is_incremental_review_enabled 8?|16 is_pr_risk_score_enabled 8?|17 installation_default_is_pr_risk_score_enabled 8?", Jt];
        }
      }
      class xE extends T {
        constructor(e) {
          super(), this.manualTriggerOnly = !1, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.bugbotAutofixMode = Jt.UNSPECIFIED, this.enableVmRun = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], n.proto3.util.initPartial(e, this);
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
          return ["UpdateBugbotUserSettingsRequest|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 is_incremental_review_enabled 8?|11 is_pr_risk_score_enabled 8?", Jt];
        }
      }
      class EE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateBugbotUserSettingsResponse"];
        }
      }
      class CE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetFullSelfDrivingUserSettingsRequest"];
        }
      }
      class TE extends T {
        constructor(e) {
          super(), this.defaultMode = k.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, this.slackNotificationsEnabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", k];
        }
      }
      class PE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateFullSelfDrivingUserSettingsRequest|1 default_mode #0?|2 only_cloud_agent_prs 8?|3 globally_disabled 8?|4 auto_create_on_first_pr_push 8?|5 slack_notifications_enabled 8?|6 fsd_slack_channel_id 9?|7 default_model 9?", k];
        }
      }
      class AE extends T {
        constructor(e) {
          super(), this.defaultMode = k.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, this.slackNotificationsEnabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["UpdateFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", k];
        }
      }
      class JE extends T {
        constructor(e) {
          super(), this.scmProvider = ze.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["FullSelfDrivingRepoSetting|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", ze];
        }
      }
      class RE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingRepoSettingsRequest"];
        }
      }
      class BE extends T {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingRepoSettingsResponse|1 repos #0*", JE];
        }
      }
      class ME extends T {
        constructor(e) {
          super(), this.scmProvider = ze.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["SetFullSelfDrivingRepoEnabledRequest|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", ze];
        }
      }
      class qE extends T {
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
          return ["SetFullSelfDrivingRepoEnabledResponse|1 repo #0", JE];
        }
      }
      class OE extends T {
        constructor(e) {
          super(), this.teamId = 0, this.defaultMode = k.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, n.proto3.util.initPartial(e, this);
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
          return ["FullSelfDrivingTeamSettings|1 team_id 5|2 default_mode #0|3 only_cloud_agent_prs 8|4 globally_disabled 8|5 auto_create_on_first_pr_push 8", k];
        }
      }
      class DE extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetFullSelfDrivingTeamSettingsRequest|1 team_id 5"];
        }
      }
      class NE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetFullSelfDrivingTeamSettingsResponse|1 settings #0", OE];
        }
      }
      class UE extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["UpdateFullSelfDrivingTeamSettingsRequest|1 team_id 5|2 default_mode #0?|3 only_cloud_agent_prs 8?|4 globally_disabled 8?|5 auto_create_on_first_pr_push 8?", k];
        }
      }
      class FE extends T {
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
          return ["UpdateFullSelfDrivingTeamSettingsResponse|1 settings #0", OE];
        }
      }
      class $E extends T {
        constructor(e) {
          super(), this.teamId = 0, this.scmProvider = ze.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["FullSelfDrivingTeamRepoSetting|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", ze];
        }
      }
      class LE extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingTeamRepoSettingsRequest|1 team_id 5"];
        }
      }
      class jE extends T {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingTeamRepoSettingsResponse|1 repos #0*", $E];
        }
      }
      class GE extends T {
        constructor(e) {
          super(), this.teamId = 0, this.scmProvider = ze.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["SetFullSelfDrivingTeamRepoEnabledRequest|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", ze];
        }
      }
      class zE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SetFullSelfDrivingTeamRepoEnabledResponse|1 repo #0", $E];
        }
      }
      class HE extends T {
        constructor(e) {
          super(), this.prUrl = "", this.repoUrl = "", this.pullNumber = 0, this.bcId = "", this.enabled = !1, this.mode = k.UNSPECIFIED, this.ownerUserId = 0, n.proto3.util.initPartial(e, this);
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
          return ["FullSelfDrivingActiveAgent|1 pr_url 9|2 repo_url 9|3 pull_number 5|4 bc_id 9|5 enabled 8|6 mode #0|7 owner_user_id 5|8 owner_display_name 9?|9 owner_email 9?|10 mergeable_state 9?|11 is_mergeable 8?|12 visible_findings_count 5?|13 latest_status_update #1?|14 pr_title 9?", k, WE];
        }
      }
      class WE extends T {
        constructor(e) {
          super(), this.state = "", this.status = "", this.loadingMessages = [], n.proto3.util.initPartial(e, this);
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
          return ["FullSelfDrivingStatusUpdate|1 state 9|2 status 9|3 loading_messages 9*|4 updated_at #0", n.Timestamp];
        }
      }
      class KE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KE, e, t);
        }
        static $() {
          return ["ListFullSelfDrivingActiveAgentsRequest|1 search_query 9?|2 page 5?|3 page_size 5?|4 archived 8?|5 status_visual 9?"];
        }
      }
      class VE extends T {
        constructor(e) {
          super(), this.agents = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingActiveAgentsResponse|1 agents #0*|2 total_count 5", HE];
        }
      }
      class YE extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingTeamActiveAgentsRequest|1 team_id 5|2 search_query 9?|3 page 5?|4 page_size 5?|5 archived 8?"];
        }
      }
      class ZE extends T {
        constructor(e) {
          super(), this.agents = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["ListFullSelfDrivingTeamActiveAgentsResponse|1 agents #0*|2 total_count 5", HE];
        }
      }
      class QE extends T {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QE, e, t);
        }
        static $() {
          return ["UpdateFullSelfDrivingPrConfigRequest|1 pr_url 9|2 enabled 8?|3 mode #0?|4 team_id 5?", k];
        }
      }
      class XE extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateFullSelfDrivingPrConfigResponse|1 agent #0", HE];
        }
      }
      class eC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eC, e, t);
        }
        static $() {
          return ["GetBugBotProUserSettingsRequest"];
        }
      }
      class tC extends T {
        constructor(e) {
          super(), this.enabled = !1, this.bugbotWasEnabledInThisBillingCycle = !1, this.bugbotUsageTier = Bt.UNSPECIFIED, this.bugbotBillingMode = Mt.UNSPECIFIED, this.canMigrateToUsageBased = !1, this.seatLicenseCount = 0, this.bugbotUsageBasedOnEnable = !1, this.bugbotMigrationCreditAlreadyGranted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tC, e, t);
        }
        static $() {
          return ["GetBugBotProUserSettingsResponse|1 enabled 8|2 bugbot_was_enabled_in_this_billing_cycle 8|3 bugbot_usage_tier #0|4 bugbot_billing_mode #1|5 can_migrate_to_usage_based 8|6 seat_license_count 5|7 bugbot_usage_based_on_enable 8|8 bugbot_migration_credit_already_granted 8", Bt, Mt];
        }
      }
      class rC extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rC, e, t);
        }
        static $() {
          return ["UpdateBugBotProUserSettingsRequest|1 enabled 8"];
        }
      }
      class nC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nC, e, t);
        }
        static $() {
          return ["UpdateBugBotProUserSettingsResponse"];
        }
      }
      class sC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sC, e, t);
        }
        static $() {
          return ["MigrateBugBotProUserToUsageBasedBillingRequest|1 keep_high_effort_default 8?"];
        }
      }
      class oC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oC, e, t);
        }
        static $() {
          return ["MigrateBugBotProUserToUsageBasedBillingResponse"];
        }
      }
      class iC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iC, e, t);
        }
        static $() {
          return ["GetGlassEarlyPreviewEnrollmentRequest"];
        }
      }
      class aC extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aC, e, t);
        }
        static $() {
          return ["GetGlassEarlyPreviewEnrollmentResponse|1 enabled 8|2 enterprise_glass_self_enroll_eligible 8?|3 glass_access_granted 8?"];
        }
      }