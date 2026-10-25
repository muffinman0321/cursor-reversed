class _m extends ct {
        constructor(e) {
          super(), this.statusFilter = gr.UNSPECIFIED, this.pageSize = 0, this.listScope = dr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_m, e, t);
        }
        static $() {
          return ["ListPrivateWorkersRequest|1 status_filter #0|2 page_size 5|3 page_token 9?|4 list_scope #1", gr, dr];
        }
      }
      class bm extends ct {
        constructor(e) {
          super(), this.workers = [], this.nextPageToken = "", this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bm, e, t);
        }
        static $() {
          return ["ListPrivateWorkersResponse|1 workers #0*|2 next_page_token 9|3 total_count 5", Vm];
        }
      }
      class Sm extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sm, e, t);
        }
        static $() {
          return ["AdminListUserPrivateWorkersRequest|1 auth_id 9?|2 user_id 5?|3 email 9?"];
        }
      }
      class km extends ct {
        constructor(e) {
          super(), this.userId = 0, this.authId = "", this.email = "", this.teamIds = [], this.privateWorkers = [], this.remoteControlEnabled = !1, this.teamRemoteControlAllowed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new km().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new km().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new km().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(km, e, t);
        }
        static $() {
          return ["AdminListUserPrivateWorkersResponse|1 user_id 5|2 auth_id 9|3 email 9|4 team_ids 5*|5 private_workers #0*|7 remote_control_enabled 8|8 team_remote_control_allowed 8", Vm];
        }
      }
      class xm extends ct {
        constructor(e) {
          super(), this.bcId = "", this.expectedOwningUserId = 0, this.operatorEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xm, e, t);
        }
        static $() {
          return ["AdminKillBackgroundComposerRequest|1 bc_id 9|2 expected_owning_user_id 5|3 operator_email 9"];
        }
      }
      class Em extends ct {
        constructor(e) {
          super(), this.signalOutcome = pr.UNSPECIFIED, this.workerReleaseSucceeded = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Em().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Em().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Em().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Em, e, t);
        }
        static $() {
          return ["AdminKillBackgroundComposerResponse|1 signal_outcome #0|2 worker_release_succeeded 8", pr];
        }
      }
      class Im extends ct {
        constructor(e) {
          super(), this.bcId = "", this.interactionId = "", this.state = ar.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Im().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Im().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Im().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Im, e, t);
        }
        static $() {
          return ["AdminSettleInteractionRequest|1 bc_id 9|2 interaction_id 9|3 state #0", ar];
        }
      }
      class Tm extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tm, e, t);
        }
        static $() {
          return ["AdminSettleInteractionResponse"];
        }
      }
      class Cm extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cm, e, t);
        }
        static $() {
          return ["AdminUnparkFollowupsRequest|1 bc_id 9"];
        }
      }
      class Pm extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pm, e, t);
        }
        static $() {
          return ["AdminUnparkFollowupsResponse"];
        }
      }
      class Am extends ct {
        constructor(e) {
          super(), this.bcId = "", this.createdAt = "", this.source = "", this.workflowStatus = "", this.executionEnvironment = mr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Am().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Am().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Am().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Am, e, t);
        }
        static $() {
          return ["AdminActiveBackgroundComposer|1 bc_id 9|2 created_at 9|3 source 9|4 workflow_status 9|5 execution_environment #0|6 parent_bc_id 9?", mr];
        }
      }
      class Rm extends ct {
        constructor(e) {
          super(), this.expectedOwningUserId = 0, this.pageSize = 0, this.pageToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rm, e, t);
        }
        static $() {
          return ["AdminListActiveBackgroundComposersRequest|1 expected_owning_user_id 5|2 page_size 5|3 page_token 9"];
        }
      }
      class Mm extends ct {
        constructor(e) {
          super(), this.agents = [], this.nextPageToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mm, e, t);
        }
        static $() {
          return ["AdminListActiveBackgroundComposersResponse|1 agents #0*|2 next_page_token 9", Am];
        }
      }
      class Jm extends ct {
        constructor(e) {
          super(), this.expectedOwningUserId = 0, this.operatorEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jm, e, t);
        }
        static $() {
          return ["AdminKillAllActiveBackgroundComposersRequest|1 expected_owning_user_id 5|2 operator_email 9"];
        }
      }
      class Om extends ct {
        constructor(e) {
          super(), this.bcId = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Om().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Om().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Om().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Om, e, t);
        }
        static $() {
          return ["AdminKillAllActiveBackgroundComposerFailure|1 bc_id 9|2 message 9"];
        }
      }
      class Bm extends ct {
        constructor(e) {
          super(), this.matchedCount = 0, this.killedCount = 0, this.alreadyKilledCount = 0, this.partialCleanupCount = 0, this.failures = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bm, e, t);
        }
        static $() {
          return ["AdminKillAllActiveBackgroundComposersResponse|1 matched_count 5|2 killed_count 5|3 already_killed_count 5|4 partial_cleanup_count 5|5 failures #0*", Om];
        }
      }
      class Dm extends ct {
        constructor(e) {
          super(), this.pageSize = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dm, e, t);
        }
        static $() {
          return ["ListPendingPrivateWorkerRequestsRequest|1 page_size 5|2 page_token 9?|3 repository 9?|4 pool 9?"];
        }
      }
      class qm extends ct {
        constructor(e) {
          super(), this.requests = [], this.nextPageToken = "", this.totalCount = 0, this.streamCursor = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qm, e, t);
        }
        static $() {
          return ["ListPendingPrivateWorkerRequestsResponse|1 requests #0*|2 next_page_token 9|3 total_count 5|4 stream_cursor 9", Nm];
        }
      }
      class Nm extends ct {
        constructor(e) {
          super(), this.bcId = "", this.userId = 0, this.labels = [], this.createdAtMs = 0, this.repoUrls = [], this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nm, e, t);
        }
        static $() {
          return ["PendingPrivateWorkerRequest|1 bc_id 9|2 user_id 5|3 service_account_id 9?|4 repo_owner 9?|5 repo_name 9?|6 repo_url 9?|7 labels #0*|8 created_at_ms 1|9 user_email 9?|10 repo_urls 9*|11 claimed_worker_id 9?|12 wake_timeout_ms 1?|13 repos #1*", Ym, Fm];
        }
      }
      class Fm extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.primary = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fm, e, t);
        }
        static $() {
          return ["PrivateWorkerRequestRepo|1 repo_url 9|2 ref 9?|3 primary 8"];
        }
      }
      class Um extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Um().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Um().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Um().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Um, e, t);
        }
        static $() {
          return ["StreamPendingPrivateWorkerRequestsRequest|1 repository 9?|2 cursor 9?|3 pool 9?"];
        }
      }
      class Lm extends ct {
        constructor(e) {
          super(), this.type = hr.UNSPECIFIED, this.cursor = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lm, e, t);
        }
        static $() {
          return ["StreamPendingPrivateWorkerRequestsResponse|1 type #0|2 request #1|3 cursor 9", hr, Nm];
        }
      }
      class $m extends ct {
        constructor(e) {
          super(), this.bcId = "", this.workerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($m, e, t);
        }
        static $() {
          return ["ClaimPendingPrivateWorkerRequestRequest|1 bc_id 9|2 worker_id 9"];
        }
      }
      class jm extends ct {
        constructor(e) {
          super(), this.bcId = "", this.workerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jm, e, t);
        }
        static $() {
          return ["ClaimPendingPrivateWorkerRequestResponse|1 bc_id 9|2 worker_id 9"];
        }
      }
      class Gm extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gm, e, t);
        }
        static $() {
          return ["ReleasePrivateWorkerClaimRequest|1 bc_id 9"];
        }
      }
      class zm extends ct {
        constructor(e) {
          super(), this.bcId = "", this.workerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zm, e, t);
        }
        static $() {
          return ["ReleasePrivateWorkerClaimResponse|1 bc_id 9|2 worker_id 9"];
        }
      }
      class Wm extends ct {
        constructor(e) {
          super(), this.bcId = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wm, e, t);
        }
        static $() {
          return ["FailPrivateWorkerClaimRequest|1 bc_id 9|2 message 9"];
        }
      }
      class Hm extends ct {
        constructor(e) {
          super(), this.bcId = "", this.workerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hm, e, t);
        }
        static $() {
          return ["FailPrivateWorkerClaimResponse|1 bc_id 9|2 worker_id 9"];
        }
      }
      class Km extends ct {
        constructor(e) {
          super(), this.owner = "", this.name = "", this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Km().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Km().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Km().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Km, e, t);
        }
        static $() {
          return ["PrivateWorkerRepo|1 owner 9|2 name 9|3 url 9"];
        }
      }
      class Vm extends ct {
        constructor(e) {
          super(), this.workerId = "", this.repoOwner = "", this.repoName = "", this.workspaceRootPath = "", this.connectedAtMs = 0, this.userId = 0, this.isInUse = !1, this.labels = [], this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vm, e, t);
        }
        static $() {
          return ["PrivateWorker|1 worker_id 9|2 repo_owner 9|3 repo_name 9|4 workspace_root_path 9|5 connected_at_ms 1|6 user_id 5|7 team_id 5?|8 service_account_id 9?|9 is_in_use 8|10 active_bc_id 9?|11 labels #0*|12 repo_url 9?|13 display_name 9?|14 machine_id 9?|15 machine_display_name 9?|16 repos #1*", Ym, Km];
        }
      }
      class Ym extends ct {
        constructor(e) {
          super(), this.key = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ym().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ym().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ym().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ym, e, t);
        }
        static $() {
          return ["PrivateWorkerLabel|1 key 9|2 value 9"];
        }
      }
      class Qm extends ct {
        constructor(e) {
          super(), this.scope = fr.UNSPECIFIED, this.ownerId = 0, this.poolName = "", this.connectedWorkerCount = 0, this.inUseWorkerCount = 0, this.firstSeenAtMs = 0, this.lastSeenAtMs = 0, this.isStale = !1, this.workerReadyTimeoutSeconds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qm, e, t);
        }
        static $() {
          return ["PrivateWorkerPool|1 scope #0|2 owner_id 5|3 pool_name 9|4 repo_owner 9?|5 repo_name 9?|6 repo_url 9?|7 connected_worker_count 5|8 in_use_worker_count 5|9 first_seen_at_ms 1|10 last_seen_at_ms 1|11 is_stale 8|12 worker_ready_timeout_seconds 5|13 request_counts #1?", fr, Xm];
        }
      }
      class Xm extends ct {
        constructor(e) {
          super(), this.pending = 0, this.waking = 0, this.claimed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xm, e, t);
        }
        static $() {
          return ["PrivateWorkerPoolRequestCounts|1 pending 5|2 waking 5|3 claimed 5"];
        }
      }
      class Zm extends ct {
        constructor(e) {
          super(), this.listScope = dr.UNSPECIFIED, this.includeStale = !1, this.includeRequestCounts = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zm, e, t);
        }
        static $() {
          return ["ListPrivateWorkerPoolsRequest|1 list_scope #0|2 include_stale 8|3 include_request_counts 8", dr];
        }
      }
      class eh extends ct {
        constructor(e) {
          super(), this.pools = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eh, e, t);
        }
        static $() {
          return ["ListPrivateWorkerPoolsResponse|1 pools #0*", Qm];
        }
      }
      class th extends ct {
        constructor(e) {
          super(), this.target = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new th().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new th().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new th().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(th, e, t);
        }
        static $() {
          return ["PlacementGrantTarget|1 worker_id 9 target|2 pool_name 9 target|3 environment_public_id 9 target|4 repo_url 9 target"];
        }
      }
      class rh extends ct {
        constructor(e) {
          super(), this.inUse = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rh, e, t);
        }
        static $() {
          return ["PlacementGrantConnectedWorker|1 repo 9?|2 in_use 8"];
        }
      }
      class nh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nh, e, t);
        }
        static $() {
          return ["PlacementGrantOfflineWorker"];
        }
      }
      class sh extends ct {
        constructor(e) {
          super(), this.connectedWorkerCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sh, e, t);
        }
        static $() {
          return ["PlacementGrantPool|1 connected_worker_count 13"];
        }
      }
      class oh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oh, e, t);
        }
        static $() {
          return ["PlacementGrantEnvironment"];
        }
      }
      class ih extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ih().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ih().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ih().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ih, e, t);
        }
        static $() {
          return ["PlacementGrantRepo"];
        }
      }
      class ah extends ct {
        constructor(e) {
          super(), this.label = "", this.allowed = !1, this.connection = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ah().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ah().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ah().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ah, e, t);
        }
        static $() {
          return ["PlacementGrantEntry|1 target #0|2 label 9|3 allowed 8|4 connected #1 connection|5 offline #2 connection|6 pool #3 connection|7 environment #4 connection|8 repo #5 connection", th, rh, nh, sh, oh, ih];
        }
      }
      class ch extends ct {
        constructor(e) {
          super(), this.enabled = !1, this.entries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ch().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ch().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ch().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ch, e, t);
        }
        static $() {
          return ["PlacementGrantsView|1 enabled 8|2 entries #0*", ah];
        }
      }
      class lh extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lh, e, t);
        }
        static $() {
          return ["ListPlacementGrantsRequest|1 bc_id 9"];
        }
      }
      class uh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uh, e, t);
        }
        static $() {
          return ["ListPlacementGrantsResponse|1 view #0", ch];
        }
      }
      class dh extends ct {
        constructor(e) {
          super(), this.bcId = "", this.allow = [], this.revoke = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dh, e, t);
        }
        static $() {
          return ["UpdatePlacementGrantsRequest|1 bc_id 9|2 allow #0*|3 revoke #0*", th];
        }
      }
      class ph extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ph().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ph().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ph().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ph, e, t);
        }
        static $() {
          return ["UpdatePlacementGrantsResponse|1 view #0", ch];
        }
      }
      class mh extends ct {
        constructor(e) {
          super(), this.scope = fr.UNSPECIFIED, this.poolName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mh, e, t);
        }
        static $() {
          return ["RegisterPrivateWorkerPoolRequest|1 scope #0|2 pool_name 9|3 repo_owner 9?|4 repo_name 9?|5 repo_url 9?|6 worker_ready_timeout_seconds 5?", fr];
        }
      }
      class hh extends ct {
        constructor(e) {
          super(), this.registered = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hh, e, t);
        }
        static $() {
          return ["RegisterPrivateWorkerPoolResponse|1 registered 8"];
        }
      }
      class fh extends ct {
        constructor(e) {
          super(), this.scope = fr.UNSPECIFIED, this.poolName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fh, e, t);
        }
        static $() {
          return ["DeregisterPrivateWorkerPoolRequest|1 scope #0|2 pool_name 9|3 repo_owner 9?|4 repo_name 9?", fr];
        }
      }
      class gh extends ct {
        constructor(e) {
          super(), this.deregistered = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gh, e, t);
        }
        static $() {
          return ["DeregisterPrivateWorkerPoolResponse|1 deregistered 8"];
        }
      }
      class yh extends ct {
        constructor(e) {
          super(), this.ownerCursorUserId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yh, e, t);
        }
        static $() {
          return ["PrivateWorkerOwnerFilter|1 owner_cursor_user_id 5"];
        }
      }
      class wh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wh, e, t);
        }
        static $() {
          return ["GetPrivateWorkersSummaryRequest"];
        }
      }
      class vh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vh, e, t);
        }
        static $() {
          return ["GetPrivateWorkersSummaryResponse|1 user_summary #0?|2 team_summary #1?|3 team_limit_summary #2?", _h, bh, Sh];
        }
      }
      class _h extends ct {
        constructor(e) {
          super(), this.totalConnected = 0, this.inUse = 0, this.teamWorkersInUseByUser = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_h, e, t);
        }
        static $() {
          return ["UserWorkerSummary|1 total_connected 5|2 in_use 5|3 team_workers_in_use_by_user 5"];
        }
      }