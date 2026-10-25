class Id extends et {
        constructor(e) {
          super(), this.id = "", this.path = "", this.diffSide = "", this.isResolved = !1, this.isOutdated = !1, this.comments = [], n.proto3.util.initPartial(e, this);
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
          return ["PRReviewThread|1 id 9|2 path 9|3 line 5?|4 start_line 5?|5 original_line 5?|6 original_start_line 5?|7 diff_side 9|8 is_resolved 8|9 is_outdated 8|10 comments #0*|11 pull_request_review_id 9?", kd];
        }
      }
      class xd extends et {
        constructor(e) {
          super(), this.id = "", this.authorLogin = "", this.avatarUrl = "", this.body = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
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
          return ["PRTopLevelComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 body_html 9?|7 author_name 9?"];
        }
      }
      class Ed extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["PRCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
        }
      }
      class Cd extends et {
        constructor(e) {
          super(), this.sha = "", this.message = "", this.committedDate = "", this.additions = 0, this.deletions = 0, this.authors = [], n.proto3.util.initPartial(e, this);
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
          return ["PRCommit|1 sha 9|2 message 9|3 committed_date 9|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0|8 committer #0|9 authors #0*", Ed];
        }
      }
      class Td extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPullRequestDiscussionsRequest|1 pr_url 9|2 skip_cache 8?"];
        }
      }
      class Pd extends et {
        constructor(e) {
          super(), this.threads = [], this.topLevelComments = [], n.proto3.util.initPartial(e, this);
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
          return ["GetPullRequestDiscussionsResponse|1 threads #0*|2 top_level_comments #1*|3 check_status #2?", Id, xd, ze.$s];
        }
      }
      class Ad extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?"];
        }
      }
      class Jd extends et {
        constructor(e) {
          super(), this.commits = [], this.hasNextPage = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", Cd];
        }
      }
      class Rd extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?"];
        }
      }
      class Bd extends et {
        constructor(e) {
          super(), this.events = [], this.hasNextPage = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", Md];
        }
      }
      class Md extends et {
        constructor(e) {
          super(), this.id = "", this.eventType = "", this.createdAt = "", n.proto3.util.initPartial(e, this);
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
          return ["PRTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?", qd];
        }
      }
      class qd extends et {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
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
          return ["PRTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
        }
      }
      class Od extends et {
        constructor(e) {
          super(), this.prUrl = "", this.threadId = "", this.body = "", n.proto3.util.initPartial(e, this);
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
          return ["ReplyToReviewThreadRequest|1 pr_url 9|2 thread_id 9|3 body 9"];
        }
      }
      class Dd extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ReplyToReviewThreadResponse|1 thread #0?", Id];
        }
      }
      class Nd extends et {
        constructor(e) {
          super(), this.prUrl = "", this.threadId = "", n.proto3.util.initPartial(e, this);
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
          return ["ResolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
        }
      }
      class Ud extends et {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["ResolveReviewThreadResponse|1 success 8"];
        }
      }
      class Fd extends et {
        constructor(e) {
          super(), this.prUrl = "", this.threadId = "", n.proto3.util.initPartial(e, this);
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
          return ["UnresolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
        }
      }
      class $d extends et {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["UnresolveReviewThreadResponse|1 success 8"];
        }
      }
      class Ld extends et {
        constructor(e) {
          super(), this.prUrl = "", this.commentId = "", n.proto3.util.initPartial(e, this);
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
          return ["DeletePullRequestReviewCommentRequest|1 pr_url 9|2 comment_id 9|3 comment_kind 9?"];
        }
      }
      class jd extends et {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["DeletePullRequestReviewCommentResponse|1 success 8"];
        }
      }
      class Gd extends et {
        constructor(e) {
          super(), this.prUrl = "", this.path = "", this.body = "", this.line = 0, n.proto3.util.initPartial(e, this);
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
          return ["AddPullRequestReviewCommentRequest|1 pr_url 9|2 path 9|3 body 9|4 line 5|5 start_line 5?|6 diff_side 9?|7 commit_oid 9?"];
        }
      }
      class zd extends et {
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
          return ["AddPullRequestReviewCommentResponse|1 thread #0?", Id];
        }
      }
      class Hd extends et {
        constructor(e) {
          super(), this.prUrl = "", this.useMergeQueue = !1, n.proto3.util.initPartial(e, this);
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
          return ["MergePullRequestRequest|1 pr_url 9|2 merge_method 9?|3 use_merge_queue 8"];
        }
      }
      class Wd extends et {
        constructor(e) {
          super(), this.success = !1, this.error = "", this.wasEnqueued = !1, n.proto3.util.initPartial(e, this);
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
          return ["MergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", ze.k4];
        }
      }
      class Kd extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["EnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method 9?"];
        }
      }
      class Vd extends et {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["EnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
        }
      }
      class Yd extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["DisablePullRequestAutoMergeRequest|1 pr_url 9"];
        }
      }
      class Zd extends et {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["DisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
        }
      }
      class Qd extends et {
        constructor(e) {
          super(), this.name = "", this.port = 0, n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentPort|1 name 9|2 port 5"];
        }
      }
      class Xd extends et {
        constructor(e) {
          super(), this.token = "", this.platform = Kt.UNSPECIFIED, this.deviceId = "", n.proto3.util.initPartial(e, this);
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
          return ["RegisterPushNotificationTokenRequest|1 token 9|2 platform #0|3 device_id 9|4 bundle_id 9?", Kt];
        }
      }
      class ep extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["RegisterPushNotificationTokenResponse"];
        }
      }
      class tp extends et {
        constructor(e) {
          super(), this.deviceId = "", this.platform = Kt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["DeletePushNotificationTokenRequest|1 device_id 9|2 platform #0", Kt];
        }
      }
      class rp extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DeletePushNotificationTokenResponse"];
        }
      }
      class np extends et {
        constructor(e) {
          super(), this.approvalId = "", this.resolution = Vt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ResolveOriginAgentApprovalRequest|1 approval_id 9|2 resolution #0", Vt];
        }
      }
      class sp extends et {
        constructor(e) {
          super(), this.accepted = !1, n.proto3.util.initPartial(e, this);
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
          return ["ResolveOriginAgentApprovalResponse|1 accepted 8"];
        }
      }
      class op extends et {
        constructor(e) {
          super(), this.approvalId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetOriginAgentApprovalRequest|1 approval_id 9"];
        }
      }
      class ip extends et {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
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
          return ["GetOriginAgentApprovalResponse|1 summary 9|2 approval #0?", Xn];
        }
      }
      class ap extends et {
        constructor(e) {
          super(), this.bcId = "", this.title = "", this.status = ct.UNSPECIFIED, this.startedAtEpochSeconds = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["LiveActivityAgentEntry|1 bc_id 9|2 title 9|3 status #0|4 started_at_epoch_seconds 3|5 repo_label 9?|6 branch_name 9?|7 finished_at_epoch_seconds 3?|8 result_type 9?|9 lines_added 5?|10 lines_removed 5?|11 changed_files 5?|12 project_started_at_epoch_seconds 3?", ct];
        }
      }
      class cp extends et {
        constructor(e) {
          super(), this.agents = [], n.proto3.util.initPartial(e, this);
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
          return ["LiveActivityContentState|1 agents #0*", ap];
        }
      }
      class lp extends et {
        constructor(e) {
          super(), this.deviceId = "", this.platform = Kt.UNSPECIFIED, this.activityPushToken = "", this.stateVersion = n.protoInt64.zero, this.bundleId = "", n.proto3.util.initPartial(e, this);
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
          return ["SyncLiveActivityRequest|1 device_id 9|2 platform #0|3 activity_push_token 9|4 content_state #1|5 state_version 4|6 bundle_id 9", Kt, cp];
        }
      }
      class up extends et {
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
          return ["SyncLiveActivityResponse"];
        }
      }
      class dp extends et {
        constructor(e) {
          super(), this.deviceId = "", this.platform = Kt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["DeleteLiveActivityRequest|1 device_id 9|2 platform #0", Kt];
        }
      }
      class pp extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DeleteLiveActivityResponse"];
        }
      }
      class mp extends et {
        constructor(e) {
          super(), this.bcId = "", this.accessType = "", n.proto3.util.initPartial(e, this);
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
          return ["VerifyBackgroundComposerAccessRequest|1 bc_id 9|2 access_type 9"];
        }
      }
      class hp extends et {
        constructor(e) {
          super(), this.hasAccess = !1, this.denialReason = Yt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["VerifyBackgroundComposerAccessResponse|1 has_access 8|2 denial_reason #0|3 owner 9?", Yt];
        }
      }
      class fp extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["ConvertPullRequestFromDraftRequest|1 bc_id 9|2 pr_url 9?"];
        }
      }
      class gp extends et {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["ConvertPullRequestFromDraftResponse|1 success 8|2 error 9"];
        }
      }
      class yp extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdatePullRequestBranchRequest|1 pr_url 9"];
        }
      }
      class wp extends et {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdatePullRequestBranchResponse|1 success 8|2 error 9|3 new_head_sha 9?"];
        }
      }
      n.proto3;
      class vp extends et {
        constructor(e) {
          super(), this.numPriorInteractionUpdates = 0, this.prBody = new Uint8Array(0), this.summary = new Uint8Array(0), this.branchName = new Uint8Array(0), this.prUrl = new Uint8Array(0), this.agentName = new Uint8Array(0), this.lastInteractionUpdateOffsetKey = "", this.config = new Uint8Array(0), this.originalPromptBlobId = new Uint8Array(0), this.repositoryInfoBlobId = new Uint8Array(0), this.originalConversationActionBlobId = new Uint8Array(0), this.videoAnnotationsBlobId = new Uint8Array(0), this.turnStartTodoIds = [], this.commits = [], this.numCompletedTurns = 0, this.startRequestBlobId = new Uint8Array(0), this.commitReminderStateBlobId = new Uint8Array(0), this.grindModeTrackingStateBlobId = new Uint8Array(0), this.workflowControlStateBlobId = new Uint8Array(0), this.workerCreations = [], this.resolvedEgressPolicyBlobId = new Uint8Array(0), this.pendingPrBlobId = new Uint8Array(0), this.nextTurnSystemRemindersBlobId = new Uint8Array(0), this.cloudPluginManifestBlobId = new Uint8Array(0), this.perBranchOptimizedDiffs = {}, this.startupWarnings = [], this.pendingSummarizationStateBlobId = new Uint8Array(0), this.pendingSummarizationSnapshotBlobId = new Uint8Array(0), this.admittedCustomModeStateBlobId = new Uint8Array(0), this.suggestedRepoNames = [], this.voiceCallsBlobId = new Uint8Array(0), n.proto3.util.initPartial(e, this);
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
          return ["CloudAgentState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 pr_body 12|4 summary 12|5 branch_name 12|6 pr_url 12|8 agent_name 12|7 last_interaction_update_offset_key 9|9 starting_commit 9?|10 base_branch 9?|11 config 12|12 local_state_branch 9?|13 original_prompt_blob_id 12|14 repository_info_blob_id 12|15 original_conversation_action_blob_id 12|16 video_annotations_blob_id 12|17 last_user_turn_commit 9?|18 last_followup_source #1?|19 continue_rebase 8?|20 turn_start_todo_ids 9*|21 original_request_start_unix_ms 3?|22 initial_turn_latency_reported 8?|23 agent_session_id 9?|24 kickoff_message_id 9?|25 grind_mode_config #2?|26 commits #3*|27 commit_count 5?|28 user_facing_error_details #4?|29 initial_source #1?|30 num_completed_turns 13|31 synthesis_subagent_config #5?|32 start_request_blob_id 12|33 commit_reminder_state_blob_id 12|34 grind_mode_tracking_state_blob_id 12|35 workflow_control_state_blob_id 12|36 worker_creations #6*|37 is_time_limit_expired 8?|38 resolved_egress_policy_blob_id 12|39 optimized_diff #7?|40 pending_pr_blob_id 12|41 is_pod_finalized 8?|42 next_turn_system_reminders_blob_id 12|43 cloud_plugin_manifest_blob_id 12|44 per_branch_optimized_diffs 9,#7|45 startup_warnings #8*|46 private_workspace_identifier #9?|49 conversation_rewind_epoch 13?|50 pending_summarization_state_blob_id 12|51 pending_summarization_snapshot_blob_id 12|52 admitted_custom_mode_state_blob_id 12|53 agent_store_artifacts_symlink_enabled 8?|54 project_details #10?|55 uses_coordinator_membership 8?|56 suggested_repo_names 9*|57 resolved_environment_mcp_server_allowlist #11?|58 new_project_seeded_empty_root 8?|59 manager_spawn_kind #12?|60 carried_request_context #13?|61 voice_calls_blob_id 12", le.Y9z, ut, vi, Rp, Tp, xp, Ip, kp, Pp, ei, le.umU, bp, tt, _p];
        }
      }
      class _p extends et {
        constructor(e) {
          super(), this.blobId = new Uint8Array(0), this.teamOwnedHookSteps = [], n.proto3.util.initPartial(e, this);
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
          return ["CarriedRequestContext|1 blob_id 12|2 pod_id 9?|4 captured_at_unix_ms 3?|5 source #0?|6 was_complete 8?|7 conversation_rewind_epoch 13?|8 team_owned_hook_steps 9*|9 mcp_correction_streak 13?", Qt];
        }
      }
      class bp extends et {
        constructor(e) {
          super(), this.entries = [], n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentMcpServerAllowlist|1 entries #0*|2 disable_all_mcp_servers 8?", Sp];
        }
      }