class lGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lGt, t, r);
      }
      static $() {
        return ["ClearWorkerManagerResponse"];
      }
    }
    class mGt extends bDt {
      constructor(t) {
        super(), this.managerBcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mGt, t, r);
      }
      static $() {
        return ["ListWorkersForManagerRequest|1 manager_bc_id 9"];
      }
    }
    class dGt extends bDt {
      constructor(t) {
        super(), this.workerBcId = "", this.managerBcId = "", this.spawnKind = vDt.UNSPECIFIED, this.status = RDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dGt, t, r);
      }
      static $() {
        return ["WorkerManagerMembership|1 worker_bc_id 9|2 manager_bc_id 9|3 spawn_kind #0|4 tool_call_id 9?|5 status #1", vDt, RDt];
      }
    }
    class fGt extends bDt {
      constructor(t) {
        super(), this.memberships = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fGt, t, r);
      }
      static $() {
        return ["ListWorkersForManagerResponse|1 memberships #0*", dGt];
      }
    }
    class pGt extends bDt {
      constructor(t) {
        super(), this.rootBcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pGt, t, r);
      }
      static $() {
        return ["ListProjectSubtreesRequest|1 root_bc_ids 9*"];
      }
    }
    class hGt extends bDt {
      constructor(t) {
        super(), this.status = RDt.UNSPECIFIED, this.count = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hGt, t, r);
      }
      static $() {
        return ["ProjectSubtreeStatusCount|1 status #0|2 count 5", RDt];
      }
    }
    class gGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.managerBcId = "", this.name = "", this.status = RDt.UNSPECIFIED, this.prUrl = "", this.lastActivityAtMs = 0, this.depth = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gGt, t, r);
      }
      static $() {
        return ["ProjectSubtreeNode|1 bc_id 9|2 manager_bc_id 9|3 name 9|4 status #0|5 pr_url 9|6 last_activity_at_ms 1|7 depth 5|8 subagents_status #0?", RDt];
      }
    }
    class _Gt extends bDt {
      constructor(t) {
        super(), this.rootBcId = "", this.statusCounts = [], this.nodes = [], this.omittedCount = 0, this.prUrls = [], this.truncated = !1, this.omittedActiveCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Gt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Gt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Gt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Gt, t, r);
      }
      static $() {
        return ["ProjectSubtree|1 root_bc_id 9|2 status_counts #0*|3 nodes #1*|4 omitted_count 5|5 pr_urls 9*|6 truncated 8|7 subagents_status #2?|8 omitted_active_count 5", hGt, gGt, RDt];
      }
    }
    class yGt extends bDt {
      constructor(t) {
        super(), this.subtrees = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yGt, t, r);
      }
      static $() {
        return ["ListProjectSubtreesResponse|1 subtrees #0*", _Gt];
      }
    }
    class wGt extends bDt {
      constructor(t) {
        super(), this.path = "", this.additions = 0, this.deletions = 0, this.hasStats = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wGt, t, r);
      }
      static $() {
        return ["BackgroundComposerApprovalPullRequestFile|1 path 9|2 additions 5|3 deletions 5|4 has_stats 8"];
      }
    }
    class JGt extends bDt {
      constructor(t) {
        super(), this.login = "", this.displayName = "", this.avatarUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JGt, t, r);
      }
      static $() {
        return ["BackgroundComposerApprovalPullRequestAuthor|1 login 9|2 display_name 9|3 avatar_url 9"];
      }
    }
    class SGt extends bDt {
      constructor(t) {
        super(), this.title = "", this.summary = "", this.baseRef = "", this.headRef = "", this.additions = 0, this.deletions = 0, this.changedFiles = 0, this.url = "", this.number = 0, this.repository = "", this.fileEntries = [], this.mergeMethod = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SGt, t, r);
      }
      static $() {
        return ["BackgroundComposerApprovalPullRequest|1 title 9|2 summary 9|3 base_ref 9|4 head_ref 9|5 additions 5|6 deletions 5|7 changed_files 5|9 url 9|10 number 5|11 repository 9|12 author #0?|13 file_entries #1*|14 merge_method 9", JGt, wGt];
      }
    }
    class BGt extends bDt {
      constructor(t) {
        super(), this.approvalId = "", this.state = TDt.UNSPECIFIED, this.kind = xDt.UNSPECIFIED, this.headline = "", this.operation = "", this.target = "", this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BGt, t, r);
      }
      static $() {
        return ["BackgroundComposerApprovalUpdate|1 approval_id 9|2 state #0|3 kind #1|4 headline 9|5 operation 9|6 target 9|7 expires_at_ms 3|8 pull_request #2?", TDt, xDt, SGt];
      }
    }
    class qGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.kind = PDt.UNSPECIFIED, this.workflowStatus = CDt.UNSPECIFIED, this.isArchived = !1, this.isUnread = !1, this.updatedAtMs = a.protoInt64.zero, this.source = UDt.UNSPECIFIED, this.hasPendingInteraction = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qGt, t, r);
      }
      static $() {
        return ["BackgroundComposerUpdateEvent|1 bc_id 9|2 kind #0|3 workflow_status #1|4 is_archived 8|5 is_unread 8|6 updated_at_ms 3|7 last_message_activity_at_ms 3?|8 source #2|9 manager_bc_id 9?|10 parent_bc_id 9?|11 owning_user_id 3?|12 owning_team_id 5?|13 has_pending_interaction 8|14 manager_spawn_kind 9?|15 approval #3?|16 last_read_at_ms 3?|17 machine_pressure #4?|18 is_subtree_rollup 8?", PDt, CDt, UDt, BGt, IDt];
      }
    }
    class bGt extends bDt {
      constructor(t) {
        super(), this.snapshotIncludeHiddenSources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bGt, t, r);
      }
      static $() {
        return ["StreamBackgroundComposerUpdatesRequest|1 resume_cursor 9?|2 team_id 5?|3 snapshot_n 5?|4 snapshot_include_archived 8?|5 snapshot_include_hidden_sources #0*|6 snapshot_include_pinned_state 8?|7 snapshot_include_workers 8?|8 snapshot_include_subagents 8?", UDt];
      }
    }
    class vGt extends bDt {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vGt, t, r);
      }
      static $() {
        return ["StreamBackgroundComposerUpdatesResponse|1 snapshot #0 response|2 event #1 response|3 heartbeat #2 response", kGt, PGt, IGt];
      }
    }
    class kGt extends bDt {
      constructor(t) {
        super(), this.resumeCursor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kGt, t, r);
      }
      static $() {
        return ["BackgroundComposerUpdatesSnapshot|1 list #0|2 resume_cursor 9", AKt];
      }
    }
    class PGt extends bDt {
      constructor(t) {
        super(), this.resumeCursor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PGt, t, r);
      }
      static $() {
        return ["BackgroundComposerUpdateEventWithCursor|1 event #0|2 resume_cursor 9", qGt];
      }
    }
    class IGt extends bDt {
      constructor(t) {
        super(), this.resumeCursor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IGt, t, r);
      }
      static $() {
        return ["BackgroundComposerUpdatesHeartbeat|1 resume_cursor 9"];
      }
    }
    class TGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.useExperimentalModelOptOut = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TGt, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerExperimentalModelOptOutRequest|1 bc_id 9|2 use_experimental_model_opt_out 8"];
      }
    }
    class xGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xGt, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerExperimentalModelOptOutResponse"];
      }
    }
    class EGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EGt, t, r);
      }
      static $() {
        return ["RefreshGithubAccessTokenInBackgroundComposerRequest|1 bc_id 9"];
      }
    }
    class RGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RGt, t, r);
      }
      static $() {
        return ["RefreshGithubAccessTokenInBackgroundComposerResponse"];
      }
    }
    class CGt extends bDt {
      constructor(t) {
        super(), this.includeSecrets = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CGt, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerPodRequest|1 devcontainer_starting_point #0|2 include_secrets 8|3 force_cluster 9?|4 force_machine_template 9?|32 client_ip 9?", DKt];
      }
    }
    class UGt extends bDt {
      constructor(t) {
        super(), this.podId = "", this.workspaceRootPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UGt, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerPodResponse|1 pod_id 9|2 workspace_root_path 9"];
      }
    }
    class AGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AGt, t, r);
      }
      static $() {
        return ["PreWarmPodRequest|1 start_request #0", KKt];
      }
    }
    class OGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OGt, t, r);
      }
      static $() {
        return ["PreWarmPodResponse"];
      }
    }
    class NGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.reason = EDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NGt, t, r);
      }
      static $() {
        return ["WakeBackgroundComposerRequest|1 bc_id 9|2 reason #0", EDt];
      }
    }
    class MGt extends bDt {
      constructor(t) {
        super(), this.signaled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MGt, t, r);
      }
      static $() {
        return ["WakeBackgroundComposerResponse|1 signaled 8"];
      }
    }
    class $Gt extends bDt {
      constructor(t) {
        super(), this.podId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Gt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Gt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Gt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Gt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerPodRequest|1 pod_id 9|2 last_event_id 9?"];
      }
    }
    class DGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DGt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerPodResponse|1 event #0|2 updated_status #1", FGt, Y1];
      }
    }
    class FGt extends bDt {
      constructor(t) {
        super(), this.eventId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FGt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerPodResponse.Event|1 event_id 9|2 event #0", y1];
      }
    }
    class LGt extends bDt {
      constructor(t) {
        super(), this.podId = "", this.visibility = KGt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LGt, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerPodSnapshotRequest|1 pod_id 9|2 visibility #0|3 bc_id 9?", KGt];
      }
    }
    class GGt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GGt, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerPodSnapshotResponse|1 snapshot_id 9"];
      }
    }
    class zGt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", this.visibility = KGt.UNSPECIFIED, this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zGt, t, r);
      }
      static $() {
        return ["ChangeBackgroundComposerSnapshotVisibilityRequest|1 snapshot_id 9|2 visibility #0|3 repo_url 9", KGt];
      }
    }
    var KGt = (0, u.QT)(a.proto3, qDt, "ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [[0, "UNSPECIFIED"], [1, "USER"], [2, "REPO_READ_WRITE"], [4, "PUBLIC"], [5, "TEAM"]], 1);
    class jGt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jGt, t, r);
      }
      static $() {
        return ["ChangeBackgroundComposerSnapshotVisibilityResponse"];
      }
    }
    class VGt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VGt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotInfoRequest|1 snapshot_id 9"];
      }
    }
    class HGt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", this.visibility = KGt.UNSPECIFIED, this.repoUrl = "", this.createdAtMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HGt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotInfoResponse|1 snapshot_id 9|2 visibility #0|3 repo_url 9|4 created_at_ms 1", KGt];
      }
    }
    class WGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WGt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotsByBcIdRequest|1 bc_id 9|2 use_primary 8?|3 limit 13?"];
      }
    }
    class QGt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", this.visibility = KGt.UNSPECIFIED, this.createdAtMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QGt, t, r);
      }
      static $() {
        return ["BackgroundComposerSnapshotSummary|1 snapshot_id 9|2 visibility #0|3 created_at_ms 1", KGt];
      }
    }
    class YGt extends bDt {
      constructor(t) {
        super(), this.snapshots = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YGt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotsByBcIdResponse|1 snapshots #0*", QGt];
      }
    }
    class XGt extends bDt {
      constructor(t) {
        super(), this.bcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XGt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotStatusesByBcIdsRequest|1 bc_ids 9*|2 use_primary 8?"];
      }
    }
    class ZGt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZGt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZGt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZGt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZGt, t, r);
      }
      static $() {
        return ["BackgroundComposerSnapshotStatusByBcId|1 bc_id 9|2 snapshot_id 9?|3 visibility #0?|4 created_at_ms 1?", KGt];
      }
    }
    class tzt extends bDt {
      constructor(t) {
        super(), this.snapshotStatuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tzt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotStatusesByBcIdsResponse|1 snapshot_statuses #0*", ZGt];
      }
    }
    class rzt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rzt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotStateRequest|1 snapshot_id 9"];
      }
    }
    class ezt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", this.state = u0.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ezt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ezt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ezt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ezt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotStateResponse|1 snapshot_id 9|2 state #0|3 error_message 9?", u0];
      }
    }
    class nzt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nzt, t, r);
      }
      static $() {
        return ["WatchBackgroundComposerSnapshotStateRequest|1 snapshot_id 9"];
      }
    }
    class szt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", this.state = u0.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new szt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new szt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new szt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(szt, t, r);
      }
      static $() {
        return ["WatchBackgroundComposerSnapshotStateResponse|1 snapshot_id 9|2 state #0|3 error_message 9?", u0];
      }
    }
    class izt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new izt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new izt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new izt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(izt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerChangesHashRequest|1 bc_id 9|2 branch_name 9?"];
      }
    }
    class ozt extends bDt {
      constructor(t) {
        super(), this.hash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ozt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ozt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ozt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ozt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerChangesHashResponse|1 hash 9"];
      }
    }
    class azt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new azt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new azt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new azt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(azt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerDiffDetailsRequest|1 bc_id 9|2 branch_name 9?|3 repo_url 9?"];
      }
    }
    class uzt extends bDt {
      constructor(t) {
        super(), this.path = "", this.originalContent = "", this.modifiedContent = "", this.fullPath = "", this.baseRef = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uzt, t, r);
      }
      static $() {
        return ["BackgroundComposerFullDiff|1 path 9|2 original_content 9|3 modified_content 9|4 submodule_path 9?|5 git_diff #0|6 full_path 9|7 base_ref 9", Oa];
      }
    }
    class czt extends bDt {
      constructor(t) {
        super(), this.branchName = "", this.baseBranch = "", this.diffs = [], this.gitDiffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new czt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new czt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new czt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(czt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerDiffDetailsResponse|1 branch_name 9|2 base_branch 9|3 diffs #0*|4 git_diffs #1*", uzt, Oa];
      }
    }
    class lzt extends bDt {
      constructor(t) {
        super(), this.parentBcId = "", this.seedTurnCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lzt, t, r);
      }
      static $() {
        return ["SideChatInfo|1 parent_bc_id 9|2 seed_turn_count 5"];
      }
    }
    class mzt extends bDt {
      constructor(t) {
        super(), this.parentBcId = "", this.creationSource = UDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mzt, t, r);
      }
      static $() {
        return ["StartSideChatBackgroundComposerRequest|1 parent_bc_id 9|2 name 9?|3 creation_source #0|4 creation_id 9?", UDt];
      }
    }
    class dzt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dzt, t, r);
      }
      static $() {
        return ["StartSideChatBackgroundComposerResponse|1 composer #0", aKt];
      }
    }
    class fzt extends bDt {
      constructor(t) {
        super(), this.parentBcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fzt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerChildrenRequest|1 parent_bc_id 9"];
      }
    }