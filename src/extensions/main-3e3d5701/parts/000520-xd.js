class xd extends ct {
        constructor(e) {
          super(), this.environmentUrl = "", this.logUrl = "", this.state = tr.PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xd, e, t);
        }
        static $() {
          return ["PRDeploymentPreviewStatus|1 environment_url 9|2 log_url 9|3 state #0", tr];
        }
      }
      class Ed extends ct {
        constructor(e) {
          super(), this.environment = "", this.state = er.PR_DEPLOYMENT_STATE_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ed().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ed().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ed().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ed, e, t);
        }
        static $() {
          return ["PRDeploymentPreview|1 environment 9|2 state #0|3 latest_status #1", er, xd];
        }
      }
      class Id extends ct {
        constructor(e) {
          super(), this.isMerged = !1, this.isClosed = !1, this.mergeableState = "", this.state = "", this.isDraft = !1, this.title = "", this.baseBranch = "", this.behindBy = 0, this.canUpdateBranch = !1, this.isAutoMergeEnabled = !1, this.deploymentPreviews = [], this.reviewers = [], this.requestedReviewers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Id().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Id().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Id().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Id, e, t);
        }
        static $() {
          return ["GetDetailedPullRequestStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 check_status #0?|11 review_decision 9?|12 is_auto_merge_enabled 8|13 head_sha 9?|14 base_sha 9?|15 viewer_can_enable_auto_merge 8?|16 deployment_previews #1*|17 additions 5?|18 deletions 5?|19 commit_count 5?|20 review_count 5?|21 reviewers #2*|22 requested_reviewers #3*|23 requires_merge_queue 8?|24 is_in_merge_queue 8?|26 mergeability_verdict #4?|27 merge_queue #5?", Qe, Ed, Td, Cd, Ve, Ke];
        }
      }
      class Td extends ct {
        constructor(e) {
          super(), this.authorLogin = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Td().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Td().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Td().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Td, e, t);
        }
        static $() {
          return ["PRReviewSummary|1 author_login 9|2 author_name 9?|3 author_avatar_url 9?|4 state 9?"];
        }
      }
      class Cd extends ct {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cd, e, t);
        }
        static $() {
          return ["PRRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
        }
      }
      class Pd extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pd, e, t);
        }
        static $() {
          return ["CheckPullRequestMergeabilityRequest|1 pr_url 9"];
        }
      }
      class Ad extends ct {
        constructor(e) {
          super(), this.canMerge = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ad().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ad().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ad().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ad, e, t);
        }
        static $() {
          return ["CheckPullRequestMergeabilityResponse|1 can_merge 8|2 error 9|3 mergeable_state 9?"];
        }
      }
      class Rd extends ct {
        constructor(e) {
          super(), this.id = "", this.authorLogin = "", this.avatarUrl = "", this.body = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rd, e, t);
        }
        static $() {
          return ["PRReviewComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 diff_hunk 9?|7 body_html 9?|8 author_name 9?"];
        }
      }
      class Md extends ct {
        constructor(e) {
          super(), this.id = "", this.path = "", this.diffSide = "", this.isResolved = !1, this.isOutdated = !1, this.comments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Md().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Md().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Md().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Md, e, t);
        }
        static $() {
          return ["PRReviewThread|1 id 9|2 path 9|3 line 5?|4 start_line 5?|5 original_line 5?|6 original_start_line 5?|7 diff_side 9|8 is_resolved 8|9 is_outdated 8|10 comments #0*|11 pull_request_review_id 9?", Rd];
        }
      }
      class Jd extends ct {
        constructor(e) {
          super(), this.id = "", this.authorLogin = "", this.avatarUrl = "", this.body = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jd, e, t);
        }
        static $() {
          return ["PRTopLevelComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 body_html 9?|7 author_name 9?"];
        }
      }
      class Od extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Od().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Od().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Od().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Od, e, t);
        }
        static $() {
          return ["PRCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
        }
      }
      class Bd extends ct {
        constructor(e) {
          super(), this.sha = "", this.message = "", this.committedDate = "", this.additions = 0, this.deletions = 0, this.authors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bd, e, t);
        }
        static $() {
          return ["PRCommit|1 sha 9|2 message 9|3 committed_date 9|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0|8 committer #0|9 authors #0*", Od];
        }
      }
      class Dd extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dd, e, t);
        }
        static $() {
          return ["GetPullRequestDiscussionsRequest|1 pr_url 9|2 skip_cache 8?"];
        }
      }
      class qd extends ct {
        constructor(e) {
          super(), this.threads = [], this.topLevelComments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qd, e, t);
        }
        static $() {
          return ["GetPullRequestDiscussionsResponse|1 threads #0*|2 top_level_comments #1*|3 check_status #2?", Md, Jd, Qe];
        }
      }
      class Nd extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nd, e, t);
        }
        static $() {
          return ["GetPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?"];
        }
      }
      class Fd extends ct {
        constructor(e) {
          super(), this.commits = [], this.hasNextPage = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fd, e, t);
        }
        static $() {
          return ["GetPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", Bd];
        }
      }
      class Ud extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ud().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ud().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ud().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ud, e, t);
        }
        static $() {
          return ["GetPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?"];
        }
      }
      class Ld extends ct {
        constructor(e) {
          super(), this.events = [], this.hasNextPage = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ld().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ld().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ld().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ld, e, t);
        }
        static $() {
          return ["GetPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", $d];
        }
      }
      class $d extends ct {
        constructor(e) {
          super(), this.id = "", this.eventType = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($d, e, t);
        }
        static $() {
          return ["PRTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?", jd];
        }
      }
      class jd extends ct {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jd, e, t);
        }
        static $() {
          return ["PRTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
        }
      }
      class Gd extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.threadId = "", this.body = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gd, e, t);
        }
        static $() {
          return ["ReplyToReviewThreadRequest|1 pr_url 9|2 thread_id 9|3 body 9"];
        }
      }
      class zd extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zd, e, t);
        }
        static $() {
          return ["ReplyToReviewThreadResponse|1 thread #0?", Md];
        }
      }
      class Wd extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.threadId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wd, e, t);
        }
        static $() {
          return ["ResolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
        }
      }
      class Hd extends ct {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hd, e, t);
        }
        static $() {
          return ["ResolveReviewThreadResponse|1 success 8"];
        }
      }
      class Kd extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.threadId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kd, e, t);
        }
        static $() {
          return ["UnresolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
        }
      }
      class Vd extends ct {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vd, e, t);
        }
        static $() {
          return ["UnresolveReviewThreadResponse|1 success 8"];
        }
      }
      class Yd extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.commentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yd, e, t);
        }
        static $() {
          return ["DeletePullRequestReviewCommentRequest|1 pr_url 9|2 comment_id 9|3 comment_kind 9?"];
        }
      }
      class Qd extends ct {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qd, e, t);
        }
        static $() {
          return ["DeletePullRequestReviewCommentResponse|1 success 8"];
        }
      }
      class Xd extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.path = "", this.body = "", this.line = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xd, e, t);
        }
        static $() {
          return ["AddPullRequestReviewCommentRequest|1 pr_url 9|2 path 9|3 body 9|4 line 5|5 start_line 5?|6 diff_side 9?|7 commit_oid 9?"];
        }
      }
      class Zd extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zd, e, t);
        }
        static $() {
          return ["AddPullRequestReviewCommentResponse|1 thread #0?", Md];
        }
      }
      class ep extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.useMergeQueue = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ep().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ep().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ep().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ep, e, t);
        }
        static $() {
          return ["MergePullRequestRequest|1 pr_url 9|2 merge_method 9?|3 use_merge_queue 8"];
        }
      }
      class tp extends ct {
        constructor(e) {
          super(), this.success = !1, this.error = "", this.wasEnqueued = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tp, e, t);
        }
        static $() {
          return ["MergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", Ke];
        }
      }
      class rp extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rp, e, t);
        }
        static $() {
          return ["EnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method 9?"];
        }
      }
      class np extends ct {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new np().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new np().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new np().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(np, e, t);
        }
        static $() {
          return ["EnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
        }
      }
      class sp extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sp, e, t);
        }
        static $() {
          return ["DisablePullRequestAutoMergeRequest|1 pr_url 9"];
        }
      }
      class op extends ct {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new op().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new op().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new op().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(op, e, t);
        }
        static $() {
          return ["DisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
        }
      }
      class ip extends ct {
        constructor(e) {
          super(), this.name = "", this.port = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ip().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ip().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ip().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ip, e, t);
        }
        static $() {
          return ["EnvironmentPort|1 name 9|2 port 5"];
        }
      }
      class ap extends ct {
        constructor(e) {
          super(), this.token = "", this.platform = rr.UNSPECIFIED, this.deviceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ap().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ap().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ap().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ap, e, t);
        }
        static $() {
          return ["RegisterPushNotificationTokenRequest|1 token 9|2 platform #0|3 device_id 9|4 bundle_id 9?", rr];
        }
      }
      class cp extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cp, e, t);
        }
        static $() {
          return ["RegisterPushNotificationTokenResponse"];
        }
      }
      class lp extends ct {
        constructor(e) {
          super(), this.deviceId = "", this.platform = rr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lp, e, t);
        }
        static $() {
          return ["DeletePushNotificationTokenRequest|1 device_id 9|2 platform #0", rr];
        }
      }
      class up extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new up().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new up().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new up().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(up, e, t);
        }
        static $() {
          return ["DeletePushNotificationTokenResponse"];
        }
      }
      class dp extends ct {
        constructor(e) {
          super(), this.approvalId = "", this.resolution = nr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dp, e, t);
        }
        static $() {
          return ["ResolveOriginAgentApprovalRequest|1 approval_id 9|2 resolution #0", nr];
        }
      }
      class pp extends ct {
        constructor(e) {
          super(), this.accepted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pp, e, t);
        }
        static $() {
          return ["ResolveOriginAgentApprovalResponse|1 accepted 8"];
        }
      }
      class mp extends ct {
        constructor(e) {
          super(), this.approvalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mp, e, t);
        }
        static $() {
          return ["GetOriginAgentApprovalRequest|1 approval_id 9"];
        }
      }
      class hp extends ct {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hp, e, t);
        }
        static $() {
          return ["GetOriginAgentApprovalResponse|1 summary 9|2 approval #0?", as];
        }
      }
      class fp extends ct {
        constructor(e) {
          super(), this.bcId = "", this.title = "", this.status = gt.UNSPECIFIED, this.startedAtEpochSeconds = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fp, e, t);
        }
        static $() {
          return ["LiveActivityAgentEntry|1 bc_id 9|2 title 9|3 status #0|4 started_at_epoch_seconds 3|5 repo_label 9?|6 branch_name 9?|7 finished_at_epoch_seconds 3?|8 result_type 9?|9 lines_added 5?|10 lines_removed 5?|11 changed_files 5?|12 project_started_at_epoch_seconds 3?", gt];
        }
      }
      class gp extends ct {
        constructor(e) {
          super(), this.agents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gp, e, t);
        }
        static $() {
          return ["LiveActivityContentState|1 agents #0*", fp];
        }
      }
      class yp extends ct {
        constructor(e) {
          super(), this.deviceId = "", this.platform = rr.UNSPECIFIED, this.activityPushToken = "", this.stateVersion = n.protoInt64.zero, this.bundleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yp, e, t);
        }
        static $() {
          return ["SyncLiveActivityRequest|1 device_id 9|2 platform #0|3 activity_push_token 9|4 content_state #1|5 state_version 4|6 bundle_id 9", rr, gp];
        }
      }
      class wp extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wp, e, t);
        }
        static $() {
          return ["SyncLiveActivityResponse"];
        }
      }
      class vp extends ct {
        constructor(e) {
          super(), this.deviceId = "", this.platform = rr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vp, e, t);
        }
        static $() {
          return ["DeleteLiveActivityRequest|1 device_id 9|2 platform #0", rr];
        }
      }
      class _p extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_p, e, t);
        }
        static $() {
          return ["DeleteLiveActivityResponse"];
        }
      }
      class bp extends ct {
        constructor(e) {
          super(), this.bcId = "", this.accessType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bp, e, t);
        }
        static $() {
          return ["VerifyBackgroundComposerAccessRequest|1 bc_id 9|2 access_type 9"];
        }
      }
      class Sp extends ct {
        constructor(e) {
          super(), this.hasAccess = !1, this.denialReason = sr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sp, e, t);
        }
        static $() {
          return ["VerifyBackgroundComposerAccessResponse|1 has_access 8|2 denial_reason #0|3 owner 9?", sr];
        }
      }
      class kp extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kp, e, t);
        }
        static $() {
          return ["ConvertPullRequestFromDraftRequest|1 bc_id 9|2 pr_url 9?"];
        }
      }
      class xp extends ct {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xp, e, t);
        }
        static $() {
          return ["ConvertPullRequestFromDraftResponse|1 success 8|2 error 9"];
        }
      }