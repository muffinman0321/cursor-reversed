"use strict";

      r.d(t, {
        $5: () => de,
        $s: () => W,
        $z: () => Pe,
        BM: () => Ee,
        Br: () => ee,
        Dg: () => ue,
        Di: () => xe,
        E6: () => Be,
        FH: () => je,
        Fh: () => ve,
        Gj: () => me,
        Gs: () => Ie,
        HW: () => Ne,
        I2: () => Me,
        I5: () => Re,
        IK: () => be,
        Iu: () => pe,
        Jm: () => z,
        KR: () => B,
        L3: () => Oe,
        Lj: () => te,
        ME: () => M,
        QM: () => x,
        RS: () => J,
        Sb: () => Te,
        TG: () => R,
        Vc: () => se,
        Wg: () => E,
        Wn: () => G,
        XX: () => Z,
        Y2: () => fe,
        YW: () => _,
        Zl: () => Y,
        aH: () => v,
        aL: () => Ce,
        dn: () => L,
        f: () => Ae,
        gg: () => w,
        gw: () => Le,
        hQ: () => _e,
        jI: () => H,
        k4: () => D,
        n3: () => oe,
        nl: () => N,
        o$: () => ke,
        oM: () => j,
        q$: () => ye,
        sJ: () => Ue,
        uC: () => Je,
        uk: () => C,
        w4: () => Se,
        xo: () => qe
      });
      var n = r(13342),
        s = r(3617),
        o = r(8592);
      const i = "aiserver.v1.";
      class a extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return i;
        }
      }
      var c = (0, o.QT)(n.proto3, i, "SCMPullRequestState", [[0, "SCM_PULL_REQUEST_STATE_UNSPECIFIED"], [1, "SCM_PULL_REQUEST_STATE_OPEN"], [2, "SCM_PULL_REQUEST_STATE_CLOSED"], [3, "SCM_PULL_REQUEST_STATE_MERGED"]]),
        l = (0, o.QT)(n.proto3, i, "SCMMergeability", [[0, "SCM_MERGEABILITY_UNSPECIFIED"], [1, "SCM_MERGEABILITY_UNKNOWN"], [2, "SCM_MERGEABILITY_MERGEABLE"], [3, "SCM_MERGEABILITY_CONFLICTING"]]),
        u = (0, o.QT)(n.proto3, i, "SCMCiStatus", [[0, "SCM_CI_STATUS_UNSPECIFIED"], [1, "SCM_CI_STATUS_UNKNOWN"], [2, "SCM_CI_STATUS_SUCCESS"], [3, "SCM_CI_STATUS_FAILURE"], [4, "SCM_CI_STATUS_PENDING"]]),
        d = (0, o.QT)(n.proto3, i, "SCMPullRequestDiffFileStatus", [[0, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED"], [1, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED"], [2, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED"], [3, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED"], [4, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED"]]),
        p = (0, o.QT)(n.proto3, i, "SCMMergeMethod", [[0, "SCM_MERGE_METHOD_UNSPECIFIED"], [1, "SCM_MERGE_METHOD_MERGE"], [2, "SCM_MERGE_METHOD_SQUASH"], [3, "SCM_MERGE_METHOD_REBASE"]]),
        m = (0, o.QT)(n.proto3, i, "PrAgentForge", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1),
        h = (0, o.QT)(n.proto3, i, "PrAgentLaunchUnavailableReason", [[0, "UNSPECIFIED"], [1, "CLOSED"], [2, "MERGED"], [3, "MISSING_HEAD"], [4, "WRITE_ACCESS_REQUIRED"], [5, "PERMISSION_UNAVAILABLE"], [6, "FORK_TARGET_UNSUPPORTED"], [7, "MIRROR_TARGET_UNSUPPORTED"], [8, "STATE_UNAVAILABLE"]], 1),
        f = (0, o.QT)(n.proto3, i, "SCMPullRequestStackSource", [[0, "SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED"], [1, "SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN"], [2, "SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE"], [3, "SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE"]]),
        g = (0, o.QT)(n.proto3, i, "PullRequestFileContentsStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_FOUND"], [3, "TOO_LARGE"], [4, "NOT_SUPPORTED"], [5, "ERROR"]], 1),
        y = (0, o.QT)(n.proto3, i, "CheckLogExcerptStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_SUPPORTED"], [3, "NOT_FOUND"], [4, "INSUFFICIENT_PERMISSIONS"], [5, "AUTH_REQUIRED"], [6, "ERROR"]], 1);
      class w extends a {
        constructor(e) {
          super(), this.prUrl = "", this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["GetPullRequestRequest|1 pr_url 9|2 skip_cache 8"];
        }
      }
      class v extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["GetPullRequestResponse|1 pull_request #0", O];
        }
      }
      class _ extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["GetPrAgentContextRequest|1 pr_url 9|2 expected_scope #0?", s.Y];
        }
      }
      class b extends a {
        constructor(e) {
          super(), this.host = "", this.owner = "", this.name = "", this.id = "", this.cloneUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["PrAgentRepository|1 host 9|2 owner 9|3 name 9|4 id 9|5 clone_url 9"];
        }
      }
      class S extends a {
        constructor(e) {
          super(), this.ref = "", this.sha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["PrAgentRef|1 repository #0|2 ref 9|3 sha 9", b];
        }
      }
      class k extends a {
        constructor(e) {
          super(), this.id = "", this.login = "", this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["PrAgentAuthor|1 id 9|2 login 9|3 display_name 9"];
        }
      }
      class I extends a {
        constructor(e) {
          super(), this.forge = m.UNSPECIFIED, this.prUrl = "", this.number = 0, this.id = "", this.title = "", this.body = "", this.state = c.SCM_PULL_REQUEST_STATE_UNSPECIFIED, this.isDraft = !1, this.launchUnavailableReason = h.UNSPECIFIED, this.headBranchMissing = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["PrAgentContext|1 forge #0|2 pr_url 9|3 number 5|4 id 9|5 title 9|6 body 9|7 author #1|8 state #2|9 is_draft 8|10 base #3|11 head #3|12 viewer_can_write_head 8?|13 launch_unavailable_reason #4|14 git_enterprise_uuid 9?|15 head_branch_missing 8", m, k, c, S, h];
        }
      }
      class x extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x, e, t);
        }
        static $() {
          return ["GetPrAgentContextResponse|1 context #0", I];
        }
      }
      class E extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E, e, t);
        }
        static $() {
          return ["GetPullRequestStackRequest|1 pr_url 9"];
        }
      }
      class C extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C, e, t);
        }
        static $() {
          return ["GetPullRequestStackResponse|1 stack #0?", T];
        }
      }
      class T extends a {
        constructor(e) {
          super(), this.source = f.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED, this.members = [], this.edges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T, e, t);
        }
        static $() {
          return ["SCMPullRequestStack|1 source #0|2 members #1*|3 edges #2*|4 base_ref_name 9?", f, P, A];
        }
      }
      class P extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P, e, t);
        }
        static $() {
          return ["SCMPullRequestStackMember|1 pull_request #0|2 position 5?", O];
        }
      }
      class A extends a {
        constructor(e) {
          super(), this.parentPrUrl = "", this.childPrUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A, e, t);
        }
        static $() {
          return ["SCMPullRequestStackEdge|1 parent_pr_url 9|2 child_pr_url 9"];
        }
      }
      class J extends a {
        constructor(e) {
          super(), this.prUrls = [], this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J, e, t);
        }
        static $() {
          return ["BatchGetPullRequestsRequest|1 pr_urls 9*|2 skip_cache 8"];
        }
      }
      class R extends a {
        constructor(e) {
          super(), this.pullRequests = {}, this.failedPrUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R, e, t);
        }
        static $() {
          return ["BatchGetPullRequestsResponse|1 pull_requests 9,#0|2 failed_pr_urls 9*", O];
        }
      }
      class B extends a {
        constructor(e) {
          super(), this.prUrls = [], this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B, e, t);
        }
        static $() {
          return ["BatchGetPullRequestStatusRequest|1 pr_urls 9*|2 skip_cache 8"];
        }
      }
      class M extends a {
        constructor(e) {
          super(), this.statuses = {}, this.failedPrUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M, e, t);
        }
        static $() {
          return ["BatchGetPullRequestStatusResponse|1 statuses 9,#0|2 failed_pr_urls 9*", q];
        }
      }
      class q extends a {
        constructor(e) {
          super(), this.title = "", this.state = c.SCM_PULL_REQUEST_STATE_UNSPECIFIED, this.isMerged = !1, this.isDraft = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q, e, t);
        }
        static $() {
          return ["SCMPullRequestStatus|1 title 9|2 state #0|3 is_merged 8|4 is_draft 8|5 degraded_by_rate_limit 8?|6 updated_at 9?", c];
        }
      }
      class O extends a {
        constructor(e) {
          super(), this.id = "", this.prUrl = "", this.number = 0, this.title = "", this.state = c.SCM_PULL_REQUEST_STATE_UNSPECIFIED, this.isMerged = !1, this.isDraft = !1, this.repository = "", this.mergeable = l.SCM_MERGEABILITY_UNSPECIFIED, this.mergeStateStatus = "", this.ciStatus = u.SCM_CI_STATUS_UNSPECIFIED, this.isAutoMergeEnabled = !1, this.reviewers = [], this.requestedReviewers = [], this.stackSource = f.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED, this.ciFailuresAwaitAction = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O, e, t);
        }
        static $() {
          return ["SCMPullRequest|1 id 9|2 pr_url 9|3 number 5|4 title 9|5 state #0|6 is_merged 8|7 is_draft 8|8 repository 9|9 head_ref_name 9?|10 base_ref_name 9?|11 mergeable #1|12 merge_state_status 9|13 review_decision 9?|14 ci_status #2|15 author_login 9?|16 created_at 9?|17 updated_at 9?|18 merged_at 9?|19 closed_at 9?|20 is_auto_merge_enabled 8|21 viewer_can_enable_auto_merge 8?|22 body 9?|23 commit_count 5?|24 review_count 5?|25 reviewers #3*|26 requested_reviewers #4*|27 merge_status_degraded_by_rate_limit 8?|28 requires_merge_queue 8?|29 is_in_merge_queue 8?|30 author_avatar_url 9?|31 stack_parent_id 9?|32 stack_id 9?|33 stack_source #5|34 stack_position 13?|35 ci_failures_await_action 8|37 mergeability_verdict #6?|38 additions 5?|39 deletions 5?|40 changed_files 5?|41 head_sha 9?|42 merge_queue #7?", c, l, u, F, $, f, N, D];
        }
      }
      class D extends a {
        constructor(e) {
          super(), this.state = "", this.stackPrNumbers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D, e, t);
        }
        static $() {
          return ["SCMMergeQueueStatus|1 state 9|2 position 13?|3 reason 9?|4 blocking_pr_number 5?|5 stack_pr_numbers 5*"];
        }
      }
      class N extends a {
        constructor(e) {
          super(), this.verdict = "", this.blockers = [], this.landedPullRequestNumbers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N, e, t);
        }
        static $() {
          return ["SCMPullRequestMergeabilityVerdict|1 verdict 9|2 blockers #0*|3 landed_pull_request_numbers 5*|4 default_merge_method #1?|5 evaluated_head_sha 9?", U, p];
        }
      }
      class U extends a {
        constructor(e) {
          super(), this.kind = "", this.message = "", this.pullRequestNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U, e, t);
        }
        static $() {
          return ["SCMPullRequestMergeabilityBlocker|1 kind 9|2 message 9|3 pull_request_number 5|4 required_checks_state 9?|5 required_approval_count 5?|6 approved_count 5?|7 conflict_inherited_from_downstack 8?|8 invalid_stack_reason 9?"];
        }
      }
      class F extends a {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F, e, t);
        }
        static $() {
          return ["SCMPullRequestReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 state 9?"];
        }
      }
      class $ extends a {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($, e, t);
        }
        static $() {
          return ["SCMPullRequestRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
        }
      }
      class L extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L, e, t);
        }
        static $() {
          return ["GetPullRequestDiffRequest|1 pr_url 9"];
        }
      }
      class j extends a {
        constructor(e) {
          super(), this.prUrl = "", this.path = "", this.ref = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j, e, t);
        }
        static $() {
          return ["GetPullRequestFileContentsRequest|1 pr_url 9|2 path 9|3 ref 9|4 max_bytes 13?"];
        }
      }
      class G extends a {
        constructor(e) {
          super(), this.status = g.UNSPECIFIED, this.contentBase64 = "", this.sizeBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(G, e, t);
        }
        static $() {
          return ["GetPullRequestFileContentsResponse|1 status #0|2 content_base64 9|3 size_bytes 4", g];
        }
      }
      class z extends a {
        constructor(e) {
          super(), this.prUrl = "", this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z, e, t);
        }
        static $() {
          return ["GetPullRequestChecksRequest|1 pr_url 9|2 skip_cache 8"];
        }
      }
      class H extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H, e, t);
        }
        static $() {
          return ["GetPullRequestChecksResponse|1 check_status #0?", W];
        }
      }
      class W extends a {
        constructor(e) {
          super(), this.overallState = "", this.successCount = 0, this.failureCount = 0, this.pendingCount = 0, this.neutralCount = 0, this.skippedCount = 0, this.totalCount = 0, this.checks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W, e, t);
        }
        static $() {
          return ["PRCheckStatus|1 overall_state 9|2 success_count 5|3 failure_count 5|4 pending_count 5|5 neutral_count 5|6 skipped_count 5|7 total_count 5|8 checks #0*|9 required_failure_count 5?|10 required_pending_count 5?|11 action_required_count 5?", V];
        }
      }
      class K extends a {
        constructor(e) {
          super(), this.path = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K, e, t);
        }
        static $() {
          return ["PRCheckAnnotation|1 path 9|2 start_line 5?|3 end_line 5?|4 annotation_level 9?|5 title 9?|6 message 9"];
        }
      }
      class V extends a {
        constructor(e) {
          super(), this.name = "", this.status = "", this.canRerun = !1, this.annotations = [], this.annotationsTruncated = !1, this.isRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V, e, t);
        }
        static $() {
          return ["PRCheck|1 name 9|2 status 9|3 details_url 9?|4 summary 9?|5 started_at 9?|6 completed_at 9?|7 provider 9?|8 provider_check_id 9?|9 can_rerun 8|10 rerun_disabled_reason 9?|11 annotations #0*|12 annotations_truncated 8|13 is_required 8", K];
        }
      }
      class Y extends a {
        constructor(e) {
          super(), this.prUrl = "", this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["GetSCMPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?|3 skip_cache 8"];
        }
      }
      class Z extends a {
        constructor(e) {
          super(), this.commits = [], this.hasNextPage = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["GetSCMPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", Q];
        }
      }
      class Q extends a {
        constructor(e) {
          super(), this.sha = "", this.message = "", this.additions = 0, this.deletions = 0, this.authors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["SCMPullRequestCommit|1 sha 9|2 message 9|3 committed_date 9?|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0?|8 committer #0?|9 authors #0*", X];
        }
      }
      class X extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X, e, t);
        }
        static $() {
          return ["SCMPullRequestCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
        }
      }
      class ee extends a {
        constructor(e) {
          super(), this.prUrl = "", this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ee, e, t);
        }
        static $() {
          return ["GetSCMPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?|3 skip_cache 8"];
        }
      }
      class te extends a {
        constructor(e) {
          super(), this.events = [], this.hasNextPage = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(te, e, t);
        }
        static $() {
          return ["GetSCMPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", re];
        }
      }
      class re extends a {
        constructor(e) {
          super(), this.id = "", this.eventType = "", this.createdAt = "", this.systemActor = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(re, e, t);
        }
        static $() {
          return ["SCMPullRequestTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?|7 system_actor 8", ne];
        }
      }
      class ne extends a {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ne, e, t);
        }
        static $() {
          return ["SCMPullRequestTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
        }
      }
      class se extends a {
        constructor(e) {
          super(), this.files = [], this.baseSha = "", this.headSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(se, e, t);
        }
        static $() {
          return ["GetPullRequestDiffResponse|1 files #0*|2 base_sha 9|3 head_sha 9|4 base_ref_name 9?|5 head_ref_name 9?", we];
        }
      }
      class oe extends a {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oe, e, t);
        }
        static $() {
          return ["StreamPullRequestDiffResponse|1 start #0 event|2 files #1 event|3 end #2 event|4 patch_append #3 event", ie, ae, ce, le];
        }
      }
      class ie extends a {
        constructor(e) {
          super(), this.baseSha = "", this.headSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ie, e, t);
        }
        static $() {
          return ["StreamPullRequestDiffStart|1 base_sha 9|2 head_sha 9|3 base_ref_name 9?|4 head_ref_name 9?"];
        }
      }
      class ae extends a {
        constructor(e) {
          super(), this.files = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ae, e, t);
        }
        static $() {
          return ["StreamPullRequestDiffFiles|1 files #0*", we];
        }
      }
      class ce extends a {
        constructor(e) {
          super(), this.fileCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ce, e, t);
        }
        static $() {
          return ["StreamPullRequestDiffEnd|1 file_count 13"];
        }
      }
      class le extends a {
        constructor(e) {
          super(), this.patch = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(le, e, t);
        }
        static $() {
          return ["StreamPullRequestDiffPatchAppend|1 patch 9"];
        }
      }
      class ue extends a {
        constructor(e) {
          super(), this.repoUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ue, e, t);
        }
        static $() {
          return ["GetBranchComparisonRequest|1 repo_url 9|2 branch_name 9|3 base_branch 9?"];
        }
      }