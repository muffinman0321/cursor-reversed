class BQt extends bDt {
      constructor(t) {
        super(), this.templateId = "", this.label = "", this.description = "", this.subagentType = "", this.scope = pFt.UNSPECIFIED, this.canEdit = !1, this.canDelete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BQt, t, r);
      }
      static $() {
        return ["BackgroundComposerQuickActionSubagentTemplate|1 template_id 9|2 label 9|3 description 9|4 subagent_type 9|5 prompt 9?|6 scope #0|7 can_edit 8|8 can_delete 8|9 icon_name 9?", pFt];
      }
    }
    class qQt extends bDt {
      constructor(t) {
        super(), this.operation = hFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qQt, t, r);
      }
      static $() {
        return ["BackgroundComposerQuickActionSubagentTemplateMutation|1 operation #0|2 template #1", hFt, BQt];
      }
    }
    class bQt extends bDt {
      constructor(t) {
        super(), this.quickActionSubagentSlots = [], this.quickActionSubagentSlotsExplicitlySet = !1, this.quickActionSubagentTemplates = [], this.quickActionSubagentTemplateMutations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bQt, t, r);
      }
      static $() {
        return ["BackgroundComposerQuickActionSettings|1 quick_action_subagent_slots #0*|2 quick_action_subagent_slots_explicitly_set 8|3 quick_action_subagent_catalog_version 13?|4 quick_action_subagent_templates #1*|5 quick_action_subagent_template_mutations #2*", SQt, BQt, qQt];
      }
    }
    class vQt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vQt, t, r);
      }
      static $() {
        return ["BackgroundComposerDefaultEnvironmentSetting|1 repo_config #0?|2 environment_public_id 9?", MKt];
      }
    }
    class kQt extends bDt {
      constructor(t) {
        super(), this.defaultEnvironmentSettings = [], this.sidebarNamedAgentIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kQt, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerUserSettingsRequest|1 model_name 9?|2 slack_notifications_for_web_enabled 8?|3 ci_failure_followup_enabled 8?|4 browser_use_enabled 8?|5 auto_create_pr_setting #0?|6 pr_review_open_destination #1?|7 github_artifact_posting #2?|8 egress_protection_mode #3?|9 egress_policy #4?|10 branch_prefix 9?|11 quick_action_settings #5?|12 allow_private_workers 8?|13 bc_id 9?|14 default_environment_public_id 9?|15 default_environment_settings #6*|16 remote_control_enabled 8?|17 pr_review_open_surface #7?|18 sidebar_named_agent_ids 9*|19 sidebar_named_agent_ids_explicitly_set 8?|20 default_model_selection #8?|21 ask_question_auto_answer_timeout_minutes 5?|22 expected_scope #9", dFt, i4, a4, c4, JQt, bQt, vQt, o4, lu, EG];
      }
    }
    class PQt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PQt, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerUserSettingsResponse"];
      }
    }
    class IQt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IQt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerUserSettingsRequest|1 expected_scope #0", EG];
      }
    }
    class TQt extends bDt {
      constructor(t) {
        super(), this.defaultEnvironmentSettings = [], this.sidebarNamedAgentIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TQt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerUserSettingsResponse|1 model_name 9?|2 slack_notifications_for_web_enabled 8?|3 ci_failure_followup_enabled 8?|4 browser_use_enabled 8?|5 auto_create_pr_setting #0?|6 pr_review_open_destination #1?|7 github_artifact_posting #2?|8 egress_protection_mode #3?|9 egress_policy #4?|10 branch_prefix 9?|11 quick_action_settings #5?|12 allow_private_workers 8?|13 default_environment_public_id 9?|14 default_environment_settings #6*|15 remote_control_enabled 8?|16 pr_review_open_surface #7?|17 sidebar_named_agent_ids 9*|18 default_model_selection #8?|19 ask_question_auto_answer_timeout_minutes 5?|22 max_multi_repo_environment_repos 5?", dFt, i4, a4, c4, JQt, bQt, vQt, o4, lu];
      }
    }
    class xQt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xQt, t, r);
      }
      static $() {
        return ["GetRepositoryBranchesRequest|1 repo_url 9|2 page 5?|3 query 9?|4 only_user_branches 8?|5 team_id 5?"];
      }
    }
    class EQt extends bDt {
      constructor(t) {
        super(), this.branches = [], this.hasMore = !1, this.page = 0, this.isEmptyRepo = !1, this.bootstrapBranch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EQt, t, r);
      }
      static $() {
        return ["GetRepositoryBranchesResponse|1 branches #0*|2 has_more 8|3 page 5|4 is_empty_repo 8|5 bootstrap_branch 9", RQt];
      }
    }
    class RQt extends bDt {
      constructor(t) {
        super(), this.name = "", this.isDefault = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RQt, t, r);
      }
      static $() {
        return ["GetRepositoryBranchesResponse.Branch|1 name 9|2 is_default 8"];
      }
    }
    class CQt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CQt, t, r);
      }
      static $() {
        return ["GetRepositoryDefaultBranchRequest|1 repo_url 9|2 team_id 5?"];
      }
    }
    class UQt extends bDt {
      constructor(t) {
        super(), this.defaultBranch = "", this.isEmptyRepo = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UQt, t, r);
      }
      static $() {
        return ["GetRepositoryDefaultBranchResponse|1 default_branch 9|2 is_empty_repo 8"];
      }
    }
    class AQt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AQt, t, r);
      }
      static $() {
        return ["GetPullRequestMergeStatusRequest|1 pr_url 9|2 include_behind_count 8?"];
      }
    }
    class OQt extends bDt {
      constructor(t) {
        super(), this.isMerged = !1, this.isClosed = !1, this.mergeableState = "", this.state = "", this.isDraft = !1, this.title = "", this.baseBranch = "", this.behindBy = 0, this.canUpdateBranch = !1, this.isAutoMergeEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OQt, t, r);
      }
      static $() {
        return ["GetPullRequestMergeStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 is_auto_merge_enabled 8|11 viewer_can_enable_auto_merge 8?"];
      }
    }
    class NQt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NQt, t, r);
      }
      static $() {
        return ["GetDetailedPullRequestStatusRequest|1 pr_url 9|2 cache_expiration_seconds 5?"];
      }
    }
    class MQt extends bDt {
      constructor(t) {
        super(), this.environmentUrl = "", this.logUrl = "", this.state = _Ft.PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MQt, t, r);
      }
      static $() {
        return ["PRDeploymentPreviewStatus|1 environment_url 9|2 log_url 9|3 state #0", _Ft];
      }
    }
    class $Qt extends bDt {
      constructor(t) {
        super(), this.environment = "", this.state = gFt.PR_DEPLOYMENT_STATE_UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Qt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Qt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Qt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Qt, t, r);
      }
      static $() {
        return ["PRDeploymentPreview|1 environment 9|2 state #0|3 latest_status #1", gFt, MQt];
      }
    }
    class DQt extends bDt {
      constructor(t) {
        super(), this.isMerged = !1, this.isClosed = !1, this.mergeableState = "", this.state = "", this.isDraft = !1, this.title = "", this.baseBranch = "", this.behindBy = 0, this.canUpdateBranch = !1, this.isAutoMergeEnabled = !1, this.deploymentPreviews = [], this.reviewers = [], this.requestedReviewers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DQt, t, r);
      }
      static $() {
        return ["GetDetailedPullRequestStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 check_status #0?|11 review_decision 9?|12 is_auto_merge_enabled 8|13 head_sha 9?|14 base_sha 9?|15 viewer_can_enable_auto_merge 8?|16 deployment_previews #1*|17 additions 5?|18 deletions 5?|19 commit_count 5?|20 review_count 5?|21 reviewers #2*|22 requested_reviewers #3*|23 requires_merge_queue 8?|24 is_in_merge_queue 8?|26 mergeability_verdict #4?|27 merge_queue #5?", w$t, $Qt, FQt, LQt, l$t, c$t];
      }
    }
    class FQt extends bDt {
      constructor(t) {
        super(), this.authorLogin = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FQt, t, r);
      }
      static $() {
        return ["PRReviewSummary|1 author_login 9|2 author_name 9?|3 author_avatar_url 9?|4 state 9?"];
      }
    }
    class LQt extends bDt {
      constructor(t) {
        super(), this.login = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LQt, t, r);
      }
      static $() {
        return ["PRRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
      }
    }
    class GQt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GQt, t, r);
      }
      static $() {
        return ["CheckPullRequestMergeabilityRequest|1 pr_url 9"];
      }
    }
    class zQt extends bDt {
      constructor(t) {
        super(), this.canMerge = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zQt, t, r);
      }
      static $() {
        return ["CheckPullRequestMergeabilityResponse|1 can_merge 8|2 error 9|3 mergeable_state 9?"];
      }
    }
    class KQt extends bDt {
      constructor(t) {
        super(), this.id = "", this.authorLogin = "", this.avatarUrl = "", this.body = "", this.createdAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KQt, t, r);
      }
      static $() {
        return ["PRReviewComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 diff_hunk 9?|7 body_html 9?|8 author_name 9?"];
      }
    }
    class jQt extends bDt {
      constructor(t) {
        super(), this.id = "", this.path = "", this.diffSide = "", this.isResolved = !1, this.isOutdated = !1, this.comments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jQt, t, r);
      }
      static $() {
        return ["PRReviewThread|1 id 9|2 path 9|3 line 5?|4 start_line 5?|5 original_line 5?|6 original_start_line 5?|7 diff_side 9|8 is_resolved 8|9 is_outdated 8|10 comments #0*|11 pull_request_review_id 9?", KQt];
      }
    }
    class VQt extends bDt {
      constructor(t) {
        super(), this.id = "", this.authorLogin = "", this.avatarUrl = "", this.body = "", this.createdAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VQt, t, r);
      }
      static $() {
        return ["PRTopLevelComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 body_html 9?|7 author_name 9?"];
      }
    }
    class HQt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HQt, t, r);
      }
      static $() {
        return ["PRCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
      }
    }
    class WQt extends bDt {
      constructor(t) {
        super(), this.sha = "", this.message = "", this.committedDate = "", this.additions = 0, this.deletions = 0, this.authors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WQt, t, r);
      }
      static $() {
        return ["PRCommit|1 sha 9|2 message 9|3 committed_date 9|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0|8 committer #0|9 authors #0*", HQt];
      }
    }
    class QQt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QQt, t, r);
      }
      static $() {
        return ["GetPullRequestDiscussionsRequest|1 pr_url 9|2 skip_cache 8?"];
      }
    }
    class YQt extends bDt {
      constructor(t) {
        super(), this.threads = [], this.topLevelComments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YQt, t, r);
      }
      static $() {
        return ["GetPullRequestDiscussionsResponse|1 threads #0*|2 top_level_comments #1*|3 check_status #2?", jQt, VQt, w$t];
      }
    }
    class XQt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XQt, t, r);
      }
      static $() {
        return ["GetPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?"];
      }
    }
    class ZQt extends bDt {
      constructor(t) {
        super(), this.commits = [], this.hasNextPage = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZQt, t, r);
      }
      static $() {
        return ["GetPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", WQt];
      }
    }
    class tYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tYt, t, r);
      }
      static $() {
        return ["GetPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?"];
      }
    }
    class rYt extends bDt {
      constructor(t) {
        super(), this.events = [], this.hasNextPage = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rYt, t, r);
      }
      static $() {
        return ["GetPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", eYt];
      }
    }
    class eYt extends bDt {
      constructor(t) {
        super(), this.id = "", this.eventType = "", this.createdAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eYt, t, r);
      }
      static $() {
        return ["PRTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?", nYt];
      }
    }
    class nYt extends bDt {
      constructor(t) {
        super(), this.login = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nYt, t, r);
      }
      static $() {
        return ["PRTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
      }
    }
    class sYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.threadId = "", this.body = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sYt, t, r);
      }
      static $() {
        return ["ReplyToReviewThreadRequest|1 pr_url 9|2 thread_id 9|3 body 9"];
      }
    }
    class iYt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iYt, t, r);
      }
      static $() {
        return ["ReplyToReviewThreadResponse|1 thread #0?", jQt];
      }
    }
    class oYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.threadId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oYt, t, r);
      }
      static $() {
        return ["ResolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
      }
    }
    class aYt extends bDt {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aYt, t, r);
      }
      static $() {
        return ["ResolveReviewThreadResponse|1 success 8"];
      }
    }
    class uYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.threadId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uYt, t, r);
      }
      static $() {
        return ["UnresolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
      }
    }
    class cYt extends bDt {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cYt, t, r);
      }
      static $() {
        return ["UnresolveReviewThreadResponse|1 success 8"];
      }
    }
    class lYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.commentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lYt, t, r);
      }
      static $() {
        return ["DeletePullRequestReviewCommentRequest|1 pr_url 9|2 comment_id 9|3 comment_kind 9?"];
      }
    }
    class mYt extends bDt {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mYt, t, r);
      }
      static $() {
        return ["DeletePullRequestReviewCommentResponse|1 success 8"];
      }
    }
    class dYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.path = "", this.body = "", this.line = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dYt, t, r);
      }
      static $() {
        return ["AddPullRequestReviewCommentRequest|1 pr_url 9|2 path 9|3 body 9|4 line 5|5 start_line 5?|6 diff_side 9?|7 commit_oid 9?"];
      }
    }
    class fYt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fYt, t, r);
      }
      static $() {
        return ["AddPullRequestReviewCommentResponse|1 thread #0?", jQt];
      }
    }
    class pYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.useMergeQueue = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pYt, t, r);
      }
      static $() {
        return ["MergePullRequestRequest|1 pr_url 9|2 merge_method 9?|3 use_merge_queue 8"];
      }
    }
    class hYt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.error = "", this.wasEnqueued = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hYt, t, r);
      }
      static $() {
        return ["MergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", c$t];
      }
    }
    class gYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gYt, t, r);
      }
      static $() {
        return ["EnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method 9?"];
      }
    }
    class _Yt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Yt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Yt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Yt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Yt, t, r);
      }
      static $() {
        return ["EnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    }
    class yYt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yYt, t, r);
      }
      static $() {
        return ["DisablePullRequestAutoMergeRequest|1 pr_url 9"];
      }
    }
    class wYt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wYt, t, r);
      }
      static $() {
        return ["DisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    }
    class JYt extends bDt {
      constructor(t) {
        super(), this.name = "", this.port = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JYt, t, r);
      }
      static $() {
        return ["EnvironmentPort|1 name 9|2 port 5"];
      }
    }
    class SYt extends bDt {
      constructor(t) {
        super(), this.token = "", this.platform = yFt.UNSPECIFIED, this.deviceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SYt, t, r);
      }
      static $() {
        return ["RegisterPushNotificationTokenRequest|1 token 9|2 platform #0|3 device_id 9|4 bundle_id 9?", yFt];
      }
    }
    class BYt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BYt, t, r);
      }
      static $() {
        return ["RegisterPushNotificationTokenResponse"];
      }
    }