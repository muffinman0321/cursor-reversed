class UJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UJt, t, r);
      }
      static $() {
        return ["GrantGithubInstallationTenantResponse"];
      }
    }
    class AJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.targetTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AJt, t, r);
      }
      static $() {
        return ["RevokeGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
      }
    }
    class OJt extends $2 {
      constructor(t) {
        super(), this.revoked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OJt, t, r);
      }
      static $() {
        return ["RevokeGithubInstallationTenantResponse|1 revoked 8"];
      }
    }
    class NJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NJt, t, r);
      }
      static $() {
        return ["GetBugbotSuggestedReposRequest|1 ghe_application 9?|2 limit 5?"];
      }
    }
    class MJt extends $2 {
      constructor(t) {
        super(), this.repos = [], this.canEnable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MJt, t, r);
      }
      static $() {
        return ["GetBugbotSuggestedReposResponse|1 repos #0*|2 can_enable 8", $Jt];
      }
    }
    class $Jt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", this.htmlUrl = "", this.prCountLastWeek = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Jt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Jt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Jt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Jt, t, r);
      }
      static $() {
        return ["GetBugbotSuggestedReposResponse.SuggestedRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 pr_count_last_week 5"];
      }
    }
    class DJt extends $2 {
      constructor(t) {
        super(), this.allowlist = [], this.allowlistConfig = F4.UNSPECIFIED, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.disableInlineReviews = !1, this.autoEnableNewRepos = !1, this.isPrSummaryEnabled = !1, this.prSummaryUseComment = !1, this.isLearningEnabled = !1, this.bugbotAutofixMode = L4.UNSPECIFIED, this.enableDraft = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DJt, t, r);
      }
      static $() {
        return ["InstallationSettings|1 allowlist 9*|2 allowlist_config #0|3 run_only_once 8|4 suppress_no_bugs_comments 8|5 disable_inline_reviews 8|6 auto_enable_new_repos 8|7 is_pr_summary_enabled 8|8 pr_summary_use_comment 8|9 is_learning_enabled 8|10 bugbot_autofix_mode #1|11 enable_draft 8|12 fail_github_action_on_bugbot_findings 8|13 bugbot_autofix_severity_filter 9*|14 is_pr_risk_score_enabled 8?", F4, L4];
      }
    }
    class FJt extends $2 {
      constructor(t) {
        super(), this.bugBotEnabled = !1, this.bugBotManualOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FJt, t, r);
      }
      static $() {
        return ["RepoSettings|1 bug_bot_enabled 8|2 bug_bot_manual_only 8|3 bug_bot_learning_enabled 8?|4 bug_bot_learning_inherit_installation_default 8?"];
      }
    }
    class LJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repoNodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LJt, t, r);
      }
      static $() {
        return ["RepoIdentifier|1 installation_id 3|2 repo_node_id 9"];
      }
    }
    class GJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GJt, t, r);
      }
      static $() {
        return ["UpdateGithubRepoSettingsRequest|1 repo #0|2 settings #1|3 skip_write_access_check 8?|4 ghe_application 9?|5 team_id 5?", LJt, FJt];
      }
    }
    class zJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zJt, t, r);
      }
      static $() {
        return ["UpdateGithubRepoSettingsResponse"];
      }
    }
    class KJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KJt, t, r);
      }
      static $() {
        return ["UpdateGithubInstallationSettingsRequest|1 installation_id 3|2 settings #0|4 ghe_application 9?|5 team_id 5?", DJt];
      }
    }
    class jJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jJt, t, r);
      }
      static $() {
        return ["UpdateGithubInstallationSettingsResponse"];
      }
    }
    class VJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VJt, t, r);
      }
      static $() {
        return ["UpdateGithubInstallationTeamScopeRequest|1 installation_id 3|2 ghe_application 9?|3 team_id 5"];
      }
    }
    class HJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HJt, t, r);
      }
      static $() {
        return ["UpdateGithubInstallationTeamScopeResponse"];
      }
    }
    class WJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repoNodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WJt, t, r);
      }
      static $() {
        return ["StartBugbotBackfillLearningRequest|1 installation_id 3|2 repo_node_id 9|3 ghe_application 9?|4 skip_write_access_check 8?"];
      }
    }
    class QJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QJt, t, r);
      }
      static $() {
        return ["StartBugbotBackfillLearningResponse"];
      }
    }
    class YJt extends $2 {
      constructor(t) {
        super(), this.workflowId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YJt, t, r);
      }
      static $() {
        return ["GetBugbotBackfillStatusRequest|1 workflow_id 9"];
      }
    }
    class XJt extends $2 {
      constructor(t) {
        super(), this.status = G4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XJt, t, r);
      }
      static $() {
        return ["GetBugbotBackfillStatusResponse|1 status #0|2 error_message 9?|3 rules_generated 5?", G4];
      }
    }
    class ZJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.bugBotEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZJt, t, r);
      }
      static $() {
        return ["UpdateAllGithubRepoSettingsRequest|1 installation_id 3|2 bug_bot_enabled 8|3 total_pages 5?|5 include_all_team_owned_repos 8?|6 ghe_application 9?|7 team_id 5?"];
      }
    }
    class tSt extends $2 {
      constructor(t) {
        super(), this.repoNodeId = "", this.reason = rSt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tSt, t, r);
      }
      static $() {
        return ["UpdateAllGithubRepoSettingsFailure|1 repo_node_id 9|2 reason #0", rSt];
      }
    }
    var rSt = (0, u.QT)(a.proto3, M2, "UpdateAllGithubRepoSettingsFailure.Reason", [[0, "UNSPECIFIED"], [1, "INTERNAL"], [2, "BITBUCKET_WORKSPACE_UNLINKED"], [3, "BITBUCKET_WORKSPACE_LINKED_TO_OTHER_TEAM"], [4, "BITBUCKET_WORKSPACE_CONNECTION_UNVERIFIABLE"], [5, "BUGBOT_ENABLED_BY_OTHER_TEAM"]], 1);
    class eSt extends $2 {
      constructor(t) {
        super(), this.updatedCount = 0, this.asyncOperationStarted = !1, this.asyncOperationAlreadyInProgress = !1, this.failedRepoNodeIds = [], this.failures = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eSt, t, r);
      }
      static $() {
        return ["UpdateAllGithubRepoSettingsResponse|1 updated_count 5|2 async_operation_started 8|3 async_operation_already_in_progress 8|4 failed_repo_node_ids 9*|5 failures #0*", tSt];
      }
    }
    class nSt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.operation = sSt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nSt, t, r);
      }
      static $() {
        return ["UpdateSelfGithubAllowlistRequest|1 installation_id 3|2 operation #0|4 ghe_application 9?", sSt];
      }
    }
    var sSt = (0, u.QT)(a.proto3, M2, "UpdateSelfGithubAllowlistRequest.Operation", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1);
    class iSt extends $2 {
      constructor(t) {
        super(), this.allowlist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iSt, t, r);
      }
      static $() {
        return ["UpdateSelfGithubAllowlistResponse|1 allowlist 9*"];
      }
    }
    class oSt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.startPage = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oSt, t, r);
      }
      static $() {
        return ["GetInstallationReposRequest|1 installation_id 3|2 start_page 5|4 ghe_application 9?|5 page_size 5?|6 search 9?|7 include_all_team_owned_repos 8?"];
      }
    }
    class aSt extends $2 {
      constructor(t) {
        super(), this.repos = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aSt, t, r);
      }
      static $() {
        return ["GetInstallationReposResponse|1 repos #0*|2 has_more 8|3 access_error 9?", IJt];
      }
    }
    class uSt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uSt, t, r);
      }
      static $() {
        return ["FetchAllInstallationReposRequest|1 installation_id 3|2 total_pages 5?|4 include_all_team_owned_repos 8?|5 ghe_application 9?|6 skip_cache 8?"];
      }
    }
    class cSt extends $2 {
      constructor(t) {
        super(), this.repos = [], this.hasMoreRepos = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cSt, t, r);
      }
      static $() {
        return ["FetchAllInstallationReposResponse|1 repos #0*|2 access_error 9?|3 has_more_repos 8", IJt];
      }
    }
    class lSt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lSt, t, r);
      }
      static $() {
        return ["GetInstallationGithubUsersRequest|1 installation_id 3|4 ghe_application 9?|5 team_id 5?"];
      }
    }
    class mSt extends $2 {
      constructor(t) {
        super(), this.login = "", this.nodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mSt, t, r);
      }
      static $() {
        return ["GithubUser|1 login 9|2 node_id 9|3 hostname 9?"];
      }
    }
    class dSt extends $2 {
      constructor(t) {
        super(), this.hasPermission = !1, this.permissionSettingsUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dSt, t, r);
      }
      static $() {
        return ["GithubPermissionInfo|1 has_permission 8|2 permission_settings_url 9"];
      }
    }
    class fSt extends $2 {
      constructor(t) {
        super(), this.githubUsers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fSt, t, r);
      }
      static $() {
        return ["GetInstallationGithubUsersResponse|1 github_users #0*|2 permission_info #1?", mSt, dSt];
      }
    }
    class pSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pSt, t, r);
      }
      static $() {
        return ["GetUserAdminOrganizationsRequest|1 ghe_application_uuid 9?"];
      }
    }
    class hSt extends $2 {
      constructor(t) {
        super(), this.organizations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hSt, t, r);
      }
      static $() {
        return ["GetUserAdminOrganizationsResponse|1 organizations #0*", gSt];
      }
    }
    class gSt extends $2 {
      constructor(t) {
        super(), this.login = "", this.hostname = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gSt, t, r);
      }
      static $() {
        return ["GetUserAdminOrganizationsResponse.Organization|1 login 9|2 hostname 9"];
      }
    }
    class _St extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _St().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _St().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _St().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_St, t, r);
      }
      static $() {
        return ["GetTeamGithubUsersRequest|1 team_id 5|3 ghe_application 9?"];
      }
    }
    class ySt extends $2 {
      constructor(t) {
        super(), this.users = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ySt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ySt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ySt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ySt, t, r);
      }
      static $() {
        return ["GetTeamGithubUsersResponse|1 users #0*", mSt];
      }
    }
    class wSt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.githubUsers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wSt, t, r);
      }
      static $() {
        return ["AddGithubUsersToTeamRequest|1 installation_id 3|2 github_users #0*|4 ghe_application 9?", mSt];
      }
    }
    class JSt extends $2 {
      constructor(t) {
        super(), this.addedUserCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JSt, t, r);
      }
      static $() {
        return ["AddGithubUsersToTeamResponse|1 added_user_count 5"];
      }
    }
    class SSt extends $2 {
      constructor(t) {
        super(), this.scope = {
          case: void 0
        }, this.identities = [], this.resolveLoginsViaGithub = !1, this.export = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SSt, t, r);
      }
      static $() {
        return ["ResolveGithubIdentitiesRequest|1 team_id 3 scope|2 org_id 3 scope|3 identities #0*|4 resolve_logins_via_github 8|5 export 8", BSt];
      }
    }
    class BSt extends $2 {
      constructor(t) {
        super(), this.identity = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BSt, t, r);
      }
      static $() {
        return ["ResolveGithubIdentitiesRequest.Identity|1 github_user_node_id 9 identity|2 github_user_database_id 3 identity|3 login 9 identity"];
      }
    }
    class qSt extends $2 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qSt, t, r);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse|1 results #0*", kSt];
      }
    }
    class bSt extends $2 {
      constructor(t) {
        super(), this.teamPublicId = "", this.teamName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bSt, t, r);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse.Team|1 team_public_id 9|2 team_name 9"];
      }
    }
    class vSt extends $2 {
      constructor(t) {
        super(), this.publicId = "", this.displayName = "", this.email = "", this.profileHandle = "", this.teams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vSt, t, r);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse.Match|1 public_id 9|2 display_name 9|3 email 9|4 profile_handle 9|5 teams #0*", bSt];
      }
    }
    class kSt extends $2 {
      constructor(t) {
        super(), this.githubUserNodeId = "", this.matches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kSt, t, r);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse.Result|1 request #0|2 github_user_node_id 9|3 matches #1*|4 resolved_at #2", BSt, vSt, a.Timestamp];
      }
    }
    class PSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PSt, t, r);
      }
      static $() {
        return ["GetUserPullRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 author_filter 9?|7 state_filter 9?|8 pr_number 5?"];
      }
    }
    class ISt extends $2 {
      constructor(t) {
        super(), this.pullRequests = [], this.hasMore = !1, this.hasGitConnection = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ISt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ISt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ISt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ISt, t, r);
      }
      static $() {
        return ["GetUserPullRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", xSt];
      }
    }
    class TSt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.nodeId = "", this.url = "", this.name = "", this.description = "", this.color = "", this.isDefault = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TSt, t, r);
      }
      static $() {
        return ["PullRequestLabel|1 id 3|2 node_id 9|3 url 9|4 name 9|5 description 9|6 color 9|7 is_default 8"];
      }
    }
    class xSt extends $2 {
      constructor(t) {
        super(), this.number = 0, this.title = "", this.state = "", this.url = "", this.repository = "", this.createdAt = "", this.updatedAt = "", this.isDraft = !1, this.author = "", this.description = "", this.labels = [], this.headRef = "", this.baseRef = "", this.comments = 0, this.reviewComments = 0, this.mergedAt = "", this.closedAt = "", this.descriptionRaw = "", this.headSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xSt, t, r);
      }
      static $() {
        return ["UserPullRequest|1 number 5|2 title 9|3 state 9|4 url 9|5 repository 9|6 created_at 9|7 updated_at 9|8 is_draft 8|9 author 9|10 description 9|11 labels #0*|12 head_ref 9|13 base_ref 9|14 comments 5|15 review_comments 5|16 merged_at 9|17 closed_at 9|18 description_raw 9|19 head_sha 9", TSt];
      }
    }
    class ESt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ESt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ESt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ESt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ESt, t, r);
      }
      static $() {
        return ["GetUserReviewRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 state_filter 9?"];
      }
    }
    class RSt extends $2 {
      constructor(t) {
        super(), this.pullRequests = [], this.hasMore = !1, this.hasGitConnection = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RSt, t, r);
      }
      static $() {
        return ["GetUserReviewRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", xSt];
      }
    }
    class CSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CSt, t, r);
      }
      static $() {
        return ["GetBugbotUserSettingsRequest|1 team_id 5?"];
      }
    }
    class USt extends $2 {
      constructor(t) {
        super(), this.manualTriggerOnly = !1, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.bugbotAutofixMode = L4.UNSPECIFIED, this.enableVmRun = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], this.installationDefaultBugbotAutofixMode = L4.UNSPECIFIED, this.installationDefaultBugbotAutofixSeverityFilter = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new USt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new USt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new USt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(USt, t, r);
      }
      static $() {
        return ["GetBugbotUserSettingsResponse|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 installation_default_enable_draft 8?|11 installation_default_is_pr_summary_enabled 8?|12 installation_default_bugbot_autofix_mode #0|13 installation_default_bugbot_autofix_severity_filter 9*|14 is_incremental_review_enabled 8?|15 team_default_is_incremental_review_enabled 8?|16 is_pr_risk_score_enabled 8?|17 installation_default_is_pr_risk_score_enabled 8?", L4];
      }
    }