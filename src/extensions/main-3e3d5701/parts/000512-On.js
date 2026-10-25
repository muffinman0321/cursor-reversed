class On extends ct {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new On().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new On().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new On().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(On, e, t);
        }
        static $() {
          return ["GetProjectTrackedTasksResponse|1 snapshot #0 result|2 not_available #1 result", Bn, Dn];
        }
      }
      class Bn extends ct {
        constructor(e) {
          super(), this.asOfSeq = n.protoInt64.zero, this.full = !1, this.keyPrefix = "", this.statuses = [], this.members = [], this.tasks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bn, e, t);
        }
        static $() {
          return ["ProjectTrackedTasks|1 as_of_seq 3|2 full 8|3 key_prefix 9|4 statuses #0*|5 members #1*|6 tasks #2*", jn, Gn, Nn];
        }
      }
      class Dn extends ct {
        constructor(e) {
          super(), this.reason = qn.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dn, e, t);
        }
        static $() {
          return ["TrackedTasksNotAvailable|1 reason #0", qn];
        }
      }
      var qn = (0, i.QT)(n.proto3, at, "TrackedTasksNotAvailable.Reason", [[0, "UNSPECIFIED"], [1, "NOT_ENABLED"]], 1);
      class Nn extends ct {
        constructor(e) {
          super(), this.key = "", this.number = 0, this.title = "", this.statusId = "", this.orderKey = "", this.links = [], this.statusChangedAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.updatedSeq = n.protoInt64.zero, this.deleted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nn, e, t);
        }
        static $() {
          return ["TrackedTask|1 key 9|2 number 5|3 title 9|4 status_id 9|5 owner_user_id 3?|6 parent_number 5?|7 order_key 9|8 links #0*|9 status_changed_at_ms 3|10 updated_at_ms 3|11 updated_seq 3|12 deleted 8", Fn];
        }
      }
      class Fn extends ct {
        constructor(e) {
          super(), this.target = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fn, e, t);
        }
        static $() {
          return ["TrackedTaskLink|1 agent_bc_id 9 target|2 pr #0 target|3 document #1 target|4 url #2 target", Un, Ln, $n];
        }
      }
      class Un extends ct {
        constructor(e) {
          super(), this.url = "", this.source = "", this.openedByAgentBcId = "", this.countsForCompletion = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Un, e, t);
        }
        static $() {
          return ["TrackedTaskPrLink|1 url 9|2 source 9|3 opened_by_agent_bc_id 9|4 counts_for_completion 8|5 number 5?"];
        }
      }
      class Ln extends ct {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ln, e, t);
        }
        static $() {
          return ["TrackedTaskDocumentLink|1 path 9|2 label 9?"];
        }
      }
      class $n extends ct {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($n, e, t);
        }
        static $() {
          return ["TrackedTaskUrlLink|1 url 9|2 label 9?"];
        }
      }
      class jn extends ct {
        constructor(e) {
          super(), this.id = "", this.label = "", this.icon = "", this.category = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jn, e, t);
        }
        static $() {
          return ["TrackedTaskStatus|1 id 9|2 label 9|3 icon 9|4 category 9"];
        }
      }
      class Gn extends ct {
        constructor(e) {
          super(), this.userId = n.protoInt64.zero, this.displayName = "", this.isProjectOwner = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gn, e, t);
        }
        static $() {
          return ["TrackedTaskMember|1 user_id 3|2 display_name 9|3 avatar_url 9?|4 is_project_owner 8"];
        }
      }
      class zn extends ct {
        constructor(e) {
          super(), this.projectBcId = "", this.edits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zn, e, t);
        }
        static $() {
          return ["MutateProjectTrackedTasksRequest|1 project_bc_id 9|3 edits #0*", Wn];
        }
      }
      class Wn extends ct {
        constructor(e) {
          super(), this.number = 0, this.statusId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wn, e, t);
        }
        static $() {
          return ["TrackedTaskEdit|1 number 5|2 status_id 9"];
        }
      }
      class Hn extends ct {
        constructor(e) {
          super(), this.asOfSeq = n.protoInt64.zero, this.tasks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hn, e, t);
        }
        static $() {
          return ["MutateProjectTrackedTasksResponse|1 as_of_seq 3|2 tasks #0*", Nn];
        }
      }
      class Kn extends ct {
        constructor(e) {
          super(), this.workerBcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kn, e, t);
        }
        static $() {
          return ["ClearWorkerManagerRequest|1 worker_bc_id 9"];
        }
      }
      class Vn extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vn, e, t);
        }
        static $() {
          return ["ClearWorkerManagerResponse"];
        }
      }
      class Yn extends ct {
        constructor(e) {
          super(), this.managerBcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yn, e, t);
        }
        static $() {
          return ["ListWorkersForManagerRequest|1 manager_bc_id 9"];
        }
      }
      class Qn extends ct {
        constructor(e) {
          super(), this.workerBcId = "", this.managerBcId = "", this.spawnKind = lt.UNSPECIFIED, this.status = gt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qn, e, t);
        }
        static $() {
          return ["WorkerManagerMembership|1 worker_bc_id 9|2 manager_bc_id 9|3 spawn_kind #0|4 tool_call_id 9?|5 status #1", lt, gt];
        }
      }
      class Xn extends ct {
        constructor(e) {
          super(), this.memberships = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xn, e, t);
        }
        static $() {
          return ["ListWorkersForManagerResponse|1 memberships #0*", Qn];
        }
      }
      class Zn extends ct {
        constructor(e) {
          super(), this.rootBcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zn, e, t);
        }
        static $() {
          return ["ListProjectSubtreesRequest|1 root_bc_ids 9*"];
        }
      }
      class es extends ct {
        constructor(e) {
          super(), this.status = gt.UNSPECIFIED, this.count = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(es, e, t);
        }
        static $() {
          return ["ProjectSubtreeStatusCount|1 status #0|2 count 5", gt];
        }
      }
      class ts extends ct {
        constructor(e) {
          super(), this.bcId = "", this.managerBcId = "", this.name = "", this.status = gt.UNSPECIFIED, this.prUrl = "", this.lastActivityAtMs = 0, this.depth = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ts, e, t);
        }
        static $() {
          return ["ProjectSubtreeNode|1 bc_id 9|2 manager_bc_id 9|3 name 9|4 status #0|5 pr_url 9|6 last_activity_at_ms 1|7 depth 5|8 subagents_status #0?", gt];
        }
      }
      class rs extends ct {
        constructor(e) {
          super(), this.rootBcId = "", this.statusCounts = [], this.nodes = [], this.omittedCount = 0, this.prUrls = [], this.truncated = !1, this.omittedActiveCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rs, e, t);
        }
        static $() {
          return ["ProjectSubtree|1 root_bc_id 9|2 status_counts #0*|3 nodes #1*|4 omitted_count 5|5 pr_urls 9*|6 truncated 8|7 subagents_status #2?|8 omitted_active_count 5", es, ts, gt];
        }
      }
      class ns extends ct {
        constructor(e) {
          super(), this.subtrees = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ns, e, t);
        }
        static $() {
          return ["ListProjectSubtreesResponse|1 subtrees #0*", rs];
        }
      }
      class ss extends ct {
        constructor(e) {
          super(), this.path = "", this.additions = 0, this.deletions = 0, this.hasStats = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ss, e, t);
        }
        static $() {
          return ["BackgroundComposerApprovalPullRequestFile|1 path 9|2 additions 5|3 deletions 5|4 has_stats 8"];
        }
      }
      class os extends ct {
        constructor(e) {
          super(), this.login = "", this.displayName = "", this.avatarUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(os, e, t);
        }
        static $() {
          return ["BackgroundComposerApprovalPullRequestAuthor|1 login 9|2 display_name 9|3 avatar_url 9"];
        }
      }
      class is extends ct {
        constructor(e) {
          super(), this.title = "", this.summary = "", this.baseRef = "", this.headRef = "", this.additions = 0, this.deletions = 0, this.changedFiles = 0, this.url = "", this.number = 0, this.repository = "", this.fileEntries = [], this.mergeMethod = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(is, e, t);
        }
        static $() {
          return ["BackgroundComposerApprovalPullRequest|1 title 9|2 summary 9|3 base_ref 9|4 head_ref 9|5 additions 5|6 deletions 5|7 changed_files 5|9 url 9|10 number 5|11 repository 9|12 author #0?|13 file_entries #1*|14 merge_method 9", os, ss];
        }
      }
      class as extends ct {
        constructor(e) {
          super(), this.approvalId = "", this.state = mt.UNSPECIFIED, this.kind = ht.UNSPECIFIED, this.headline = "", this.operation = "", this.target = "", this.expiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new as().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new as().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new as().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(as, e, t);
        }
        static $() {
          return ["BackgroundComposerApprovalUpdate|1 approval_id 9|2 state #0|3 kind #1|4 headline 9|5 operation 9|6 target 9|7 expires_at_ms 3|8 pull_request #2?", mt, ht, is];
        }
      }
      class cs extends ct {
        constructor(e) {
          super(), this.bcId = "", this.kind = dt.UNSPECIFIED, this.workflowStatus = yt.UNSPECIFIED, this.isArchived = !1, this.isUnread = !1, this.updatedAtMs = n.protoInt64.zero, this.source = wt.UNSPECIFIED, this.hasPendingInteraction = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cs, e, t);
        }
        static $() {
          return ["BackgroundComposerUpdateEvent|1 bc_id 9|2 kind #0|3 workflow_status #1|4 is_archived 8|5 is_unread 8|6 updated_at_ms 3|7 last_message_activity_at_ms 3?|8 source #2|9 manager_bc_id 9?|10 parent_bc_id 9?|11 owning_user_id 3?|12 owning_team_id 5?|13 has_pending_interaction 8|14 manager_spawn_kind 9?|15 approval #3?|16 last_read_at_ms 3?|17 machine_pressure #4?|18 is_subtree_rollup 8?", dt, yt, wt, as, pt];
        }
      }
      class ls extends ct {
        constructor(e) {
          super(), this.snapshotIncludeHiddenSources = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ls, e, t);
        }
        static $() {
          return ["StreamBackgroundComposerUpdatesRequest|1 resume_cursor 9?|2 team_id 5?|3 snapshot_n 5?|4 snapshot_include_archived 8?|5 snapshot_include_hidden_sources #0*|6 snapshot_include_pinned_state 8?|7 snapshot_include_workers 8?|8 snapshot_include_subagents 8?", wt];
        }
      }
      class us extends ct {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(us, e, t);
        }
        static $() {
          return ["StreamBackgroundComposerUpdatesResponse|1 snapshot #0 response|2 event #1 response|3 heartbeat #2 response", ds, ps, ms];
        }
      }
      class ds extends ct {
        constructor(e) {
          super(), this.resumeCursor = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ds, e, t);
        }
        static $() {
          return ["BackgroundComposerUpdatesSnapshot|1 list #0|2 resume_cursor 9", bi];
        }
      }
      class ps extends ct {
        constructor(e) {
          super(), this.resumeCursor = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ps, e, t);
        }
        static $() {
          return ["BackgroundComposerUpdateEventWithCursor|1 event #0|2 resume_cursor 9", cs];
        }
      }
      class ms extends ct {
        constructor(e) {
          super(), this.resumeCursor = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ms, e, t);
        }
        static $() {
          return ["BackgroundComposerUpdatesHeartbeat|1 resume_cursor 9"];
        }
      }
      class hs extends ct {
        constructor(e) {
          super(), this.bcId = "", this.useExperimentalModelOptOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hs, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerExperimentalModelOptOutRequest|1 bc_id 9|2 use_experimental_model_opt_out 8"];
        }
      }
      class fs extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fs, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerExperimentalModelOptOutResponse"];
        }
      }
      class gs extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gs, e, t);
        }
        static $() {
          return ["RefreshGithubAccessTokenInBackgroundComposerRequest|1 bc_id 9"];
        }
      }
      class ys extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ys, e, t);
        }
        static $() {
          return ["RefreshGithubAccessTokenInBackgroundComposerResponse"];
        }
      }
      class ws extends ct {
        constructor(e) {
          super(), this.includeSecrets = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ws, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerPodRequest|1 devcontainer_starting_point #0|2 include_secrets 8|3 force_cluster 9?|4 force_machine_template 9?|32 client_ip 9?", Ii];
        }
      }
      class vs extends ct {
        constructor(e) {
          super(), this.podId = "", this.workspaceRootPath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vs, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerPodResponse|1 pod_id 9|2 workspace_root_path 9"];
        }
      }
      class _s extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_s, e, t);
        }
        static $() {
          return ["PreWarmPodRequest|1 start_request #0", Ri];
        }
      }
      class bs extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bs, e, t);
        }
        static $() {
          return ["PreWarmPodResponse"];
        }
      }
      class Ss extends ct {
        constructor(e) {
          super(), this.bcId = "", this.reason = ft.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ss, e, t);
        }
        static $() {
          return ["WakeBackgroundComposerRequest|1 bc_id 9|2 reason #0", ft];
        }
      }
      class ks extends ct {
        constructor(e) {
          super(), this.signaled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ks, e, t);
        }
        static $() {
          return ["WakeBackgroundComposerResponse|1 signaled 8"];
        }
      }
      class xs extends ct {
        constructor(e) {
          super(), this.podId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xs, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerPodRequest|1 pod_id 9|2 last_event_id 9?"];
        }
      }
      class Es extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Es, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerPodResponse|1 event #0|2 updated_status #1", Is, H];
        }
      }
      class Is extends ct {
        constructor(e) {
          super(), this.eventId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Is, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerPodResponse.Event|1 event_id 9|2 event #0", h];
        }
      }
      class Ts extends ct {
        constructor(e) {
          super(), this.podId = "", this.visibility = As.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ts, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerPodSnapshotRequest|1 pod_id 9|2 visibility #0|3 bc_id 9?", As];
        }
      }
      class Cs extends ct {
        constructor(e) {
          super(), this.snapshotId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cs, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerPodSnapshotResponse|1 snapshot_id 9"];
        }
      }
      class Ps extends ct {
        constructor(e) {
          super(), this.snapshotId = "", this.visibility = As.UNSPECIFIED, this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ps, e, t);
        }
        static $() {
          return ["ChangeBackgroundComposerSnapshotVisibilityRequest|1 snapshot_id 9|2 visibility #0|3 repo_url 9", As];
        }
      }
      var As = (0, i.QT)(n.proto3, at, "ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [[0, "UNSPECIFIED"], [1, "USER"], [2, "REPO_READ_WRITE"], [4, "PUBLIC"], [5, "TEAM"]], 1);
      class Rs extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rs, e, t);
        }
        static $() {
          return ["ChangeBackgroundComposerSnapshotVisibilityResponse"];
        }
      }
      class Ms extends ct {
        constructor(e) {
          super(), this.snapshotId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ms, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSnapshotInfoRequest|1 snapshot_id 9"];
        }
      }
      class Js extends ct {
        constructor(e) {
          super(), this.snapshotId = "", this.visibility = As.UNSPECIFIED, this.repoUrl = "", this.createdAtMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Js().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Js().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Js().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Js, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSnapshotInfoResponse|1 snapshot_id 9|2 visibility #0|3 repo_url 9|4 created_at_ms 1", As];
        }
      }
      class Os extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Os, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSnapshotsByBcIdRequest|1 bc_id 9|2 use_primary 8?|3 limit 13?"];
        }
      }