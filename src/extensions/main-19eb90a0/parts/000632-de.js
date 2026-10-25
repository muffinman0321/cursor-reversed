class de extends a {
        constructor(e) {
          super(), this.files = [], this.baseSha = "", this.headSha = "", this.baseBranch = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new de().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new de().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new de().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(de, e, t);
        }
        static $() {
          return ["GetBranchComparisonResponse|1 files #0*|2 base_sha 9|3 head_sha 9|4 base_branch 9", we];
        }
      }
      class pe extends a {
        constructor(e) {
          super(), this.repoUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pe, e, t);
        }
        static $() {
          return ["SCMGetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
        }
      }
      class me extends a {
        constructor(e) {
          super(), this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(me, e, t);
        }
        static $() {
          return ["SCMGetPullRequestForBranchResponse|1 pr_urls 9*"];
        }
      }
      class he extends a {
        constructor(e) {
          super(), this.repoUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new he().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new he().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new he().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(he, e, t);
        }
        static $() {
          return ["SCMBranchRef|1 repo_url 9|2 branch_name 9"];
        }
      }
      class fe extends a {
        constructor(e) {
          super(), this.branches = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fe, e, t);
        }
        static $() {
          return ["SCMBatchGetPullRequestForBranchRequest|1 branches #0*|2 skip_cache 8?", he];
        }
      }
      class ge extends a {
        constructor(e) {
          super(), this.repoUrl = "", this.branchName = "", this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ge, e, t);
        }
        static $() {
          return ["SCMBranchPullRequests|1 repo_url 9|2 branch_name 9|3 pr_urls 9*"];
        }
      }
      class ye extends a {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ye, e, t);
        }
        static $() {
          return ["SCMBatchGetPullRequestForBranchResponse|1 results #0*", ge];
        }
      }
      class we extends a {
        constructor(e) {
          super(), this.filename = "", this.status = d.SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new we().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new we().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new we().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(we, e, t);
        }
        static $() {
          return ["SCMPullRequestDiffFile|1 filename 9|2 previous_filename 9?|3 status #0|4 original_contents 9?|5 modified_contents 9?|6 patch 9?|7 is_generated 8?", d];
        }
      }
      class ve extends a {
        constructor(e) {
          super(), this.prUrl = "", this.mergeMethod = p.SCM_MERGE_METHOD_UNSPECIFIED, this.useMergeQueue = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ve, e, t);
        }
        static $() {
          return ["SCMMergePullRequestRequest|1 pr_url 9|2 merge_method #0|3 use_merge_queue 8", p];
        }
      }
      class _e extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", this.wasEnqueued = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_e, e, t);
        }
        static $() {
          return ["SCMMergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", D];
        }
      }
      class be extends a {
        constructor(e) {
          super(), this.prUrl = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(be, e, t);
        }
        static $() {
          return ["SCMUpdatePullRequestTitleRequest|1 pr_url 9|2 title 9"];
        }
      }
      class Se extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Se, e, t);
        }
        static $() {
          return ["SCMUpdatePullRequestTitleResponse|1 success 8|2 error 9"];
        }
      }
      class ke extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ke, e, t);
        }
        static $() {
          return ["SCMMakePullRequestReadyRequest|1 pr_url 9"];
        }
      }
      class Ie extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ie, e, t);
        }
        static $() {
          return ["SCMMakePullRequestReadyResponse|1 success 8|2 error 9"];
        }
      }
      class xe extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xe, e, t);
        }
        static $() {
          return ["SCMClosePullRequestRequest|1 pr_url 9"];
        }
      }
      class Ee extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ee, e, t);
        }
        static $() {
          return ["SCMClosePullRequestResponse|1 success 8|2 error 9"];
        }
      }
      class Ce extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ce, e, t);
        }
        static $() {
          return ["SCMReopenPullRequestRequest|1 pr_url 9"];
        }
      }
      class Te extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Te, e, t);
        }
        static $() {
          return ["SCMReopenPullRequestResponse|1 success 8|2 error 9"];
        }
      }
      class Pe extends a {
        constructor(e) {
          super(), this.prUrl = "", this.mergeMethod = p.SCM_MERGE_METHOD_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pe, e, t);
        }
        static $() {
          return ["SCMEnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method #0", p];
        }
      }
      class Ae extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ae, e, t);
        }
        static $() {
          return ["SCMEnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
        }
      }
      class Je extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Je, e, t);
        }
        static $() {
          return ["SCMDisablePullRequestAutoMergeRequest|1 pr_url 9"];
        }
      }
      class Re extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Re, e, t);
        }
        static $() {
          return ["SCMDisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
        }
      }
      class Be extends a {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Be, e, t);
        }
        static $() {
          return ["SCMRemovePullRequestFromMergeQueueRequest|1 pr_url 9"];
        }
      }
      class Me extends a {
        constructor(e) {
          super(), this.success = !1, this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Me, e, t);
        }
        static $() {
          return ["SCMRemovePullRequestFromMergeQueueResponse|1 success 8|2 error 9|3 merge_queue #0?", D];
        }
      }
      class qe extends a {
        constructor(e) {
          super(), this.prUrl = "", this.provider = "", this.providerCheckId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qe, e, t);
        }
        static $() {
          return ["GetPullRequestCheckLogExcerptRequest|1 pr_url 9|2 provider 9|3 provider_check_id 9|4 max_bytes 13?"];
        }
      }
      class Oe extends a {
        constructor(e) {
          super(), this.prUrl = "", this.paths = [], this.skipCache = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oe, e, t);
        }
        static $() {
          return ["GetPullRequestCodeownersRequest|1 pr_url 9|2 paths 9*|3 skip_cache 8"];
        }
      }
      class De extends a {
        constructor(e) {
          super(), this.path = "", this.owners = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new De().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new De().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new De().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(De, e, t);
        }
        static $() {
          return ["PullRequestPathCodeowners|1 path 9|2 owners 9*"];
        }
      }
      class Ne extends a {
        constructor(e) {
          super(), this.entries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ne, e, t);
        }
        static $() {
          return ["GetPullRequestCodeownersResponse|1 entries #0*", De];
        }
      }
      class Ue extends a {
        constructor(e) {
          super(), this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ue, e, t);
        }
        static $() {
          return ["StreamPullRequestUpdatesRequest|1 pr_urls 9*"];
        }
      }
      class Fe extends a {
        constructor(e) {
          super(), this.prUrl = "", this.metadataChanged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fe, e, t);
        }
        static $() {
          return ["PullRequestUpdatedNotification|1 pr_url 9|2 metadata_changed 8"];
        }
      }
      class $e extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($e, e, t);
        }
        static $() {
          return ["PullRequestUpdatesHeartbeat"];
        }
      }
      class Le extends a {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Le, e, t);
        }
        static $() {
          return ["PullRequestUpdatedEvent|1 updated #0 event|2 heartbeat #1 event", Fe, $e];
        }
      }
      class je extends a {
        constructor(e) {
          super(), this.status = y.UNSPECIFIED, this.excerpt = "", this.totalBytes = n.protoInt64.zero, this.truncated = !1, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(je, e, t);
        }
        static $() {
          return ["GetPullRequestCheckLogExcerptResponse|1 status #0|2 excerpt 9|3 total_bytes 4|4 truncated 8|5 message 9", y];
        }
      }