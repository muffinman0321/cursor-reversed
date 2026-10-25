class XMt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XMt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XMt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XMt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XMt, t, r);
      }
      static $() {
        return ["GetPullRequestStackRequest|1 pr_url 9"];
      }
    }
    class ZMt extends CMt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZMt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZMt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZMt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZMt, t, r);
      }
      static $() {
        return ["GetPullRequestStackResponse|1 stack #0?", t$t];
      }
    }
    class t$t extends CMt {
      constructor(t) {
        super(), this.source = FMt.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED, this.members = [], this.edges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t$t, t, r);
      }
      static $() {
        return ["SCMPullRequestStack|1 source #0|2 members #1*|3 edges #2*|4 base_ref_name 9?", FMt, r$t, e$t];
      }
    }
    class r$t extends CMt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r$t, t, r);
      }
      static $() {
        return ["SCMPullRequestStackMember|1 pull_request #0|2 position 5?", u$t];
      }
    }
    class e$t extends CMt {
      constructor(t) {
        super(), this.parentPrUrl = "", this.childPrUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e$t, t, r);
      }
      static $() {
        return ["SCMPullRequestStackEdge|1 parent_pr_url 9|2 child_pr_url 9"];
      }
    }
    class n$t extends CMt {
      constructor(t) {
        super(), this.prUrls = [], this.skipCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n$t, t, r);
      }
      static $() {
        return ["BatchGetPullRequestsRequest|1 pr_urls 9*|2 skip_cache 8"];
      }
    }
    class s$t extends CMt {
      constructor(t) {
        super(), this.pullRequests = {}, this.failedPrUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s$t, t, r);
      }
      static $() {
        return ["BatchGetPullRequestsResponse|1 pull_requests 9,#0|2 failed_pr_urls 9*", u$t];
      }
    }
    class i$t extends CMt {
      constructor(t) {
        super(), this.prUrls = [], this.skipCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i$t, t, r);
      }
      static $() {
        return ["BatchGetPullRequestStatusRequest|1 pr_urls 9*|2 skip_cache 8"];
      }
    }
    class o$t extends CMt {
      constructor(t) {
        super(), this.statuses = {}, this.failedPrUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o$t, t, r);
      }
      static $() {
        return ["BatchGetPullRequestStatusResponse|1 statuses 9,#0|2 failed_pr_urls 9*", a$t];
      }
    }
    class a$t extends CMt {
      constructor(t) {
        super(), this.title = "", this.state = UMt.SCM_PULL_REQUEST_STATE_UNSPECIFIED, this.isMerged = !1, this.isDraft = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a$t, t, r);
      }
      static $() {
        return ["SCMPullRequestStatus|1 title 9|2 state #0|3 is_merged 8|4 is_draft 8|5 degraded_by_rate_limit 8?|6 updated_at 9?", UMt];
      }
    }
    class u$t extends CMt {
      constructor(t) {
        super(), this.id = "", this.prUrl = "", this.number = 0, this.title = "", this.state = UMt.SCM_PULL_REQUEST_STATE_UNSPECIFIED, this.isMerged = !1, this.isDraft = !1, this.repository = "", this.mergeable = AMt.SCM_MERGEABILITY_UNSPECIFIED, this.mergeStateStatus = "", this.ciStatus = OMt.SCM_CI_STATUS_UNSPECIFIED, this.isAutoMergeEnabled = !1, this.reviewers = [], this.requestedReviewers = [], this.stackSource = FMt.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED, this.ciFailuresAwaitAction = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u$t, t, r);
      }
      static $() {
        return ["SCMPullRequest|1 id 9|2 pr_url 9|3 number 5|4 title 9|5 state #0|6 is_merged 8|7 is_draft 8|8 repository 9|9 head_ref_name 9?|10 base_ref_name 9?|11 mergeable #1|12 merge_state_status 9|13 review_decision 9?|14 ci_status #2|15 author_login 9?|16 created_at 9?|17 updated_at 9?|18 merged_at 9?|19 closed_at 9?|20 is_auto_merge_enabled 8|21 viewer_can_enable_auto_merge 8?|22 body 9?|23 commit_count 5?|24 review_count 5?|25 reviewers #3*|26 requested_reviewers #4*|27 merge_status_degraded_by_rate_limit 8?|28 requires_merge_queue 8?|29 is_in_merge_queue 8?|30 author_avatar_url 9?|31 stack_parent_id 9?|32 stack_id 9?|33 stack_source #5|34 stack_position 13?|35 ci_failures_await_action 8|37 mergeability_verdict #6?|38 additions 5?|39 deletions 5?|40 changed_files 5?|41 head_sha 9?|42 merge_queue #7?", UMt, AMt, OMt, d$t, f$t, FMt, l$t, c$t];
      }
    }
    class c$t extends CMt {
      constructor(t) {
        super(), this.state = "", this.stackPrNumbers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c$t, t, r);
      }
      static $() {
        return ["SCMMergeQueueStatus|1 state 9|2 position 13?|3 reason 9?|4 blocking_pr_number 5?|5 stack_pr_numbers 5*"];
      }
    }
    class l$t extends CMt {
      constructor(t) {
        super(), this.verdict = "", this.blockers = [], this.landedPullRequestNumbers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l$t, t, r);
      }
      static $() {
        return ["SCMPullRequestMergeabilityVerdict|1 verdict 9|2 blockers #0*|3 landed_pull_request_numbers 5*|4 default_merge_method #1?|5 evaluated_head_sha 9?", m$t, MMt];
      }
    }
    class m$t extends CMt {
      constructor(t) {
        super(), this.kind = "", this.message = "", this.pullRequestNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m$t, t, r);
      }
      static $() {
        return ["SCMPullRequestMergeabilityBlocker|1 kind 9|2 message 9|3 pull_request_number 5|4 required_checks_state 9?|5 required_approval_count 5?|6 approved_count 5?|7 conflict_inherited_from_downstack 8?|8 invalid_stack_reason 9?"];
      }
    }
    class d$t extends CMt {
      constructor(t) {
        super(), this.login = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d$t, t, r);
      }
      static $() {
        return ["SCMPullRequestReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 state 9?"];
      }
    }
    class f$t extends CMt {
      constructor(t) {
        super(), this.login = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f$t, t, r);
      }
      static $() {
        return ["SCMPullRequestRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
      }
    }
    class p$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p$t, t, r);
      }
      static $() {
        return ["GetPullRequestDiffRequest|1 pr_url 9"];
      }
    }
    class h$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.path = "", this.ref = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h$t, t, r);
      }
      static $() {
        return ["GetPullRequestFileContentsRequest|1 pr_url 9|2 path 9|3 ref 9|4 max_bytes 13?"];
      }
    }
    class g$t extends CMt {
      constructor(t) {
        super(), this.status = LMt.UNSPECIFIED, this.contentBase64 = "", this.sizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g$t, t, r);
      }
      static $() {
        return ["GetPullRequestFileContentsResponse|1 status #0|2 content_base64 9|3 size_bytes 4", LMt];
      }
    }
    class _$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.skipCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_$t, t, r);
      }
      static $() {
        return ["GetPullRequestChecksRequest|1 pr_url 9|2 skip_cache 8"];
      }
    }
    class y$t extends CMt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y$t, t, r);
      }
      static $() {
        return ["GetPullRequestChecksResponse|1 check_status #0?", w$t];
      }
    }
    class w$t extends CMt {
      constructor(t) {
        super(), this.overallState = "", this.successCount = 0, this.failureCount = 0, this.pendingCount = 0, this.neutralCount = 0, this.skippedCount = 0, this.totalCount = 0, this.checks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w$t, t, r);
      }
      static $() {
        return ["PRCheckStatus|1 overall_state 9|2 success_count 5|3 failure_count 5|4 pending_count 5|5 neutral_count 5|6 skipped_count 5|7 total_count 5|8 checks #0*|9 required_failure_count 5?|10 required_pending_count 5?|11 action_required_count 5?", S$t];
      }
    }
    class J$t extends CMt {
      constructor(t) {
        super(), this.path = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J$t, t, r);
      }
      static $() {
        return ["PRCheckAnnotation|1 path 9|2 start_line 5?|3 end_line 5?|4 annotation_level 9?|5 title 9?|6 message 9"];
      }
    }
    class S$t extends CMt {
      constructor(t) {
        super(), this.name = "", this.status = "", this.canRerun = !1, this.annotations = [], this.annotationsTruncated = !1, this.isRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S$t, t, r);
      }
      static $() {
        return ["PRCheck|1 name 9|2 status 9|3 details_url 9?|4 summary 9?|5 started_at 9?|6 completed_at 9?|7 provider 9?|8 provider_check_id 9?|9 can_rerun 8|10 rerun_disabled_reason 9?|11 annotations #0*|12 annotations_truncated 8|13 is_required 8", J$t];
      }
    }
    class B$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.skipCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B$t, t, r);
      }
      static $() {
        return ["GetSCMPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?|3 skip_cache 8"];
      }
    }
    class q$t extends CMt {
      constructor(t) {
        super(), this.commits = [], this.hasNextPage = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q$t, t, r);
      }
      static $() {
        return ["GetSCMPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", b$t];
      }
    }
    class b$t extends CMt {
      constructor(t) {
        super(), this.sha = "", this.message = "", this.additions = 0, this.deletions = 0, this.authors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b$t, t, r);
      }
      static $() {
        return ["SCMPullRequestCommit|1 sha 9|2 message 9|3 committed_date 9?|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0?|8 committer #0?|9 authors #0*", v$t];
      }
    }
    class v$t extends CMt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v$t, t, r);
      }
      static $() {
        return ["SCMPullRequestCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
      }
    }
    class k$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.skipCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k$t, t, r);
      }
      static $() {
        return ["GetSCMPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?|3 skip_cache 8"];
      }
    }
    class P$t extends CMt {
      constructor(t) {
        super(), this.events = [], this.hasNextPage = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P$t, t, r);
      }
      static $() {
        return ["GetSCMPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", I$t];
      }
    }
    class I$t extends CMt {
      constructor(t) {
        super(), this.id = "", this.eventType = "", this.createdAt = "", this.systemActor = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I$t, t, r);
      }
      static $() {
        return ["SCMPullRequestTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?|7 system_actor 8", T$t];
      }
    }
    class T$t extends CMt {
      constructor(t) {
        super(), this.login = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T$t, t, r);
      }
      static $() {
        return ["SCMPullRequestTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
      }
    }
    class x$t extends CMt {
      constructor(t) {
        super(), this.files = [], this.baseSha = "", this.headSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x$t, t, r);
      }
      static $() {
        return ["GetPullRequestDiffResponse|1 files #0*|2 base_sha 9|3 head_sha 9|4 base_ref_name 9?|5 head_ref_name 9?", z$t];
      }
    }
    class E$t extends CMt {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E$t, t, r);
      }
      static $() {
        return ["StreamPullRequestDiffResponse|1 start #0 event|2 files #1 event|3 end #2 event|4 patch_append #3 event", R$t, C$t, U$t, A$t];
      }
    }
    class R$t extends CMt {
      constructor(t) {
        super(), this.baseSha = "", this.headSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R$t, t, r);
      }
      static $() {
        return ["StreamPullRequestDiffStart|1 base_sha 9|2 head_sha 9|3 base_ref_name 9?|4 head_ref_name 9?"];
      }
    }
    class C$t extends CMt {
      constructor(t) {
        super(), this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C$t, t, r);
      }
      static $() {
        return ["StreamPullRequestDiffFiles|1 files #0*", z$t];
      }
    }
    class U$t extends CMt {
      constructor(t) {
        super(), this.fileCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U$t, t, r);
      }
      static $() {
        return ["StreamPullRequestDiffEnd|1 file_count 13"];
      }
    }
    class A$t extends CMt {
      constructor(t) {
        super(), this.patch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A$t, t, r);
      }
      static $() {
        return ["StreamPullRequestDiffPatchAppend|1 patch 9"];
      }
    }
    class O$t extends CMt {
      constructor(t) {
        super(), this.repoUrl = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O$t, t, r);
      }
      static $() {
        return ["GetBranchComparisonRequest|1 repo_url 9|2 branch_name 9|3 base_branch 9?"];
      }
    }
    class N$t extends CMt {
      constructor(t) {
        super(), this.files = [], this.baseSha = "", this.headSha = "", this.baseBranch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N$t, t, r);
      }
      static $() {
        return ["GetBranchComparisonResponse|1 files #0*|2 base_sha 9|3 head_sha 9|4 base_branch 9", z$t];
      }
    }
    class M$t extends CMt {
      constructor(t) {
        super(), this.repoUrl = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M$t, t, r);
      }
      static $() {
        return ["SCMGetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
      }
    }
    class $$t extends CMt {
      constructor(t) {
        super(), this.prUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($$t, t, r);
      }
      static $() {
        return ["SCMGetPullRequestForBranchResponse|1 pr_urls 9*"];
      }
    }
    class D$t extends CMt {
      constructor(t) {
        super(), this.repoUrl = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D$t, t, r);
      }
      static $() {
        return ["SCMBranchRef|1 repo_url 9|2 branch_name 9"];
      }
    }
    class F$t extends CMt {
      constructor(t) {
        super(), this.branches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F$t, t, r);
      }
      static $() {
        return ["SCMBatchGetPullRequestForBranchRequest|1 branches #0*|2 skip_cache 8?", D$t];
      }
    }
    class L$t extends CMt {
      constructor(t) {
        super(), this.repoUrl = "", this.branchName = "", this.prUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L$t, t, r);
      }
      static $() {
        return ["SCMBranchPullRequests|1 repo_url 9|2 branch_name 9|3 pr_urls 9*"];
      }
    }
    class G$t extends CMt {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G$t, t, r);
      }
      static $() {
        return ["SCMBatchGetPullRequestForBranchResponse|1 results #0*", L$t];
      }
    }
    class z$t extends CMt {
      constructor(t) {
        super(), this.filename = "", this.status = NMt.SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z$t, t, r);
      }
      static $() {
        return ["SCMPullRequestDiffFile|1 filename 9|2 previous_filename 9?|3 status #0|4 original_contents 9?|5 modified_contents 9?|6 patch 9?|7 is_generated 8?", NMt];
      }
    }
    class K$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.mergeMethod = MMt.SCM_MERGE_METHOD_UNSPECIFIED, this.useMergeQueue = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K$t, t, r);
      }
      static $() {
        return ["SCMMergePullRequestRequest|1 pr_url 9|2 merge_method #0|3 use_merge_queue 8", MMt];
      }
    }
    class j$t extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", this.wasEnqueued = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j$t, t, r);
      }
      static $() {
        return ["SCMMergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", c$t];
      }
    }
    class V$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V$t, t, r);
      }
      static $() {
        return ["SCMUpdatePullRequestTitleRequest|1 pr_url 9|2 title 9"];
      }
    }
    class H$t extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H$t, t, r);
      }
      static $() {
        return ["SCMUpdatePullRequestTitleResponse|1 success 8|2 error 9"];
      }
    }
    class W$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W$t, t, r);
      }
      static $() {
        return ["SCMMakePullRequestReadyRequest|1 pr_url 9"];
      }
    }
    class Q$t extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q$t, t, r);
      }
      static $() {
        return ["SCMMakePullRequestReadyResponse|1 success 8|2 error 9"];
      }
    }
    class Y$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y$t, t, r);
      }
      static $() {
        return ["SCMClosePullRequestRequest|1 pr_url 9"];
      }
    }
    class X$t extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X$t, t, r);
      }
      static $() {
        return ["SCMClosePullRequestResponse|1 success 8|2 error 9"];
      }
    }
    class Z$t extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z$t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z$t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z$t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z$t, t, r);
      }
      static $() {
        return ["SCMReopenPullRequestRequest|1 pr_url 9"];
      }
    }