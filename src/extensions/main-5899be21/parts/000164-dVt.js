class dVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.followupId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dVt, t, r);
      }
      static $() {
        return ["SubmitPendingFollowupNowRequest|1 bc_id 9|2 followup_id 9|3 expected_scope #0", EG];
      }
    }
    class fVt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fVt, t, r);
      }
      static $() {
        return ["SubmitPendingFollowupNowResponse|1 success 8|2 error_message 9"];
      }
    }
    class pVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.followupId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pVt, t, r);
      }
      static $() {
        return ["MarkFollowupEditingRequest|1 bc_id 9|2 followup_id 9|3 editing 8?|4 expected_scope #0", EG];
      }
    }
    class hVt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hVt, t, r);
      }
      static $() {
        return ["MarkFollowupEditingResponse|1 success 8|2 error_message 9"];
      }
    }
    class gVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gVt, t, r);
      }
      static $() {
        return ["StartSlackStreamingForFollowupRequest|1 bc_id 9"];
      }
    }
    class _Vt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Vt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Vt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Vt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Vt, t, r);
      }
      static $() {
        return ["StartSlackStreamingForFollowupResponse"];
      }
    }
    class yVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yVt, t, r);
      }
      static $() {
        return ["StartGithubStreamingForFollowupRequest|1 bc_id 9"];
      }
    }
    class wVt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wVt, t, r);
      }
      static $() {
        return ["StartGithubStreamingForFollowupResponse"];
      }
    }
    class JVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JVt, t, r);
      }
      static $() {
        return ["StartLinearStreamingForFollowupRequest|1 bc_id 9"];
      }
    }
    class SVt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SVt, t, r);
      }
      static $() {
        return ["StartLinearStreamingForFollowupResponse"];
      }
    }
    class BVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.includeDiff = !1, this.doNotThrowIfSetupNotFinished = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BVt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerInfoRequest|1 bc_id 9|2 include_diff 8|3 do_not_throw_if_setup_not_finished 8|4 expected_scope #0|5 descendant_prs_as_refs 8?", EG];
      }
    }
    class qVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qVt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerTimingsRequest|1 bc_id 9"];
      }
    }
    class bVt extends bDt {
      constructor(t) {
        super(), this.timestampMs = 0, this.event = YDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bVt, t, r);
      }
      static $() {
        return ["CloudAgentTimingEvent|1 timestamp_ms 1|2 event #0|3 turn_number 13?", YDt];
      }
    }
    class vVt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vVt, t, r);
      }
      static $() {
        return ["UsedEnvironmentBuildInfo|1 boot_info #0?", z1];
      }
    }
    class kVt extends bDt {
      constructor(t) {
        super(), this.startingCommit = "", this.baseBranch = "", this.status = RDt.UNSPECIFIED, this.unread = !1, this.environmentPorts = [], this.videoAnnotations = [], this.prs = [], this.vmProvisionedSkills = [], this.labels = [], this.startupWarnings = [], this.canvasStoreRoots = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kVt, t, r);
      }
      static $() {
        return ["DetailedBackgroundComposer|1 composer #0|2 starting_commit 9|3 base_branch 9|4 prompt #1|5 status #2|6 diff_since_start #3|7 start_error #4|8 model_details #5|9 unread 8|10 summary 9?|11 environment_ports #6*|12 auto_create_pr 8?|13 open_as_cursor_github_app 8?|14 skip_reviewer_request 8?|15 local_state_branch 9?|16 permanent_error #4?|18 video_annotations #7*|19 auto_branch 8?|20 prs #8*|21 vm_provisioned_skills #9*|22 original_conversation_action #10?|23 repo_config #11?|24 environment_name 9?|25 use_private_worker 8?|26 labels #12*|27 used_environment_version #13?|28 requested_model #14?|29 cloud_subagent_parent #15?|30 startup_warnings #16*|31 used_environment_build #17?|34 use_experimental_model_opt_out 8?|36 canvas_store_roots #18*|37 full_details_version 9?", aKt, zjt, RDt, Oa, Pu, cu, JYt, CVt, TVt, IVt, qq, MKt, lZt, _Wt, NB, kKt, YYt, vVt, PVt];
      }
    }
    class PVt extends bDt {
      constructor(t) {
        super(), this.canvasesRoot = "", this.storeId = "", this.storeKind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PVt, t, r);
      }
      static $() {
        return ["CanvasStoreRoot|1 canvases_root 9|2 store_id 9|3 store_kind 9"];
      }
    }
    class IVt extends bDt {
      constructor(t) {
        super(), this.skillId = "", this.description = "", this.environments = [], this.disabledEnvironments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IVt, t, r);
      }
      static $() {
        return ["VmProvisionedSkill|1 skill_id 9|2 description 9|3 environments 9*|4 disabled_environments 9*|5 custom_mode #0?|6 display_name 9?|7 icon 9?|8 color 9?", ib];
      }
    }
    class TVt extends bDt {
      constructor(t) {
        super(), this.branchName = "", this.baseBranch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TVt, t, r);
      }
      static $() {
        return ["BackgroundComposerPr|1 branch_name 9|2 base_branch 9|3 scm_repo_node_id 9?|4 pull_number 5?|5 pr_status #0?|6 pr_url 9?|7 scm_provider 9?|8 worker_bc_id 9?", FDt];
      }
    }
    class xVt extends bDt {
      constructor(t) {
        super(), this.minutes = 0, this.seconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xVt, t, r);
      }
      static $() {
        return ["VideoTimestamp|1 minutes 5|2 seconds 1"];
      }
    }
    class EVt extends bDt {
      constructor(t) {
        super(), this.label = "", this.shouldHide = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EVt, t, r);
      }
      static $() {
        return ["VideoChapter|1 start_time #0|3 label 9|4 should_hide 8", xVt];
      }
    }
    class RVt extends bDt {
      constructor(t) {
        super(), this.labeledChapters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RVt, t, r);
      }
      static $() {
        return ["VideoAnnotation|1 labeled_chapters #0*|2 thumbnail_timestamp #1|3 trim_start_seconds 1?|4 trim_end_seconds 1?", EVt, xVt];
      }
    }
    class CVt extends bDt {
      constructor(t) {
        super(), this.artifactPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CVt, t, r);
      }
      static $() {
        return ["VideoAnnotationEntry|1 artifact_path 9|2 annotation #0", RVt];
      }
    }
    class UVt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UVt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerInfoResponse|1 composer #0", kVt];
      }
    }
    class AVt extends bDt {
      constructor(t) {
        super(), this.events = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AVt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerTimingsResponse|1 events #0*", bVt];
      }
    }
    class OVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OVt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerRepositoryInfoRequest|1 bc_id 9"];
      }
    }
    class NVt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NVt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerRepositoryInfoResponse|1 repository_info #0|2 path_encryption_key 9?|3 query_only_repo_access #1", mm, em];
      }
    }
    class MVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.mintDesktopTicket = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MVt, t, r);
      }
      static $() {
        return ["GetMachineRequest|1 bc_id 9|2 mint_desktop_ticket 8"];
      }
    }
    class $Vt extends bDt {
      constructor(t) {
        super(), this.podId = "", this.tenantId = "", this.networkToken = "", this.cluster = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Vt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Vt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Vt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Vt, t, r);
      }
      static $() {
        return ["PodReference|1 pod_id 9|2 tenant_id 9|3 network_token 9|4 cluster 9|5 exec_daemon_auth_token 9?|6 pty_auth_token 9?"];
      }
    }
    class DVt extends bDt {
      constructor(t) {
        super(), this.workerId = "", this.workspaceRootPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DVt, t, r);
      }
      static $() {
        return ["WorkerReference|1 worker_id 9|2 workspace_root_path 9|3 desktop #0?|4 cursor_server #1?", LVt, FVt];
      }
    }
    class FVt extends bDt {
      constructor(t) {
        super(), this.available = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FVt, t, r);
      }
      static $() {
        return ["WorkerCursorServerCapability|1 available 8|2 unavailable_reason 9?"];
      }
    }
    class LVt extends bDt {
      constructor(t) {
        super(), this.available = !1, this.controlAllowed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LVt, t, r);
      }
      static $() {
        return ["WorkerDesktopCapability|1 available 8|2 ws_url 9?|3 session_id 9?|4 session_secret 9?|5 protocol 9?|6 display_kind 9?|7 auth_scheme 9?|8 control_allowed 8|9 unavailable_reason 9?"];
      }
    }
    class GVt extends bDt {
      constructor(t) {
        super(), this.reference = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GVt, t, r);
      }
      static $() {
        return ["MachineReference|1 pod #0 reference|2 worker #1 reference", $Vt, DVt];
      }
    }
    class zVt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zVt, t, r);
      }
      static $() {
        return ["GetMachineResponse|1 machine #0", GVt];
      }
    }
    class KVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KVt, t, r);
      }
      static $() {
        return ["ListWorkspaceFilesRequest|1 bc_id 9"];
      }
    }
    class jVt extends bDt {
      constructor(t) {
        super(), this.relativePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jVt, t, r);
      }
      static $() {
        return ["ListWorkspaceFilesResponse|1 relative_paths 9*"];
      }
    }
    class VVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.cursor = "", this.omitHistory = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VVt, t, r);
      }
      static $() {
        return ["GetMachineResourceUsageRequest|1 bc_id 9|2 cursor 9|3 omit_history 8"];
      }
    }
    class HVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.action = XDt.UNSPECIFIED, this.surfaceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HVt, t, r);
      }
      static $() {
        return ["BackgroundComposerDesktopLeaseRequest|1 bc_id 9|2 action #0|3 surface_id 9", XDt];
      }
    }
    class WVt extends bDt {
      constructor(t) {
        super(), this.held = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WVt, t, r);
      }
      static $() {
        return ["BackgroundComposerDesktopLeaseResponse|1 held 8"];
      }
    }
    class QVt extends bDt {
      constructor(t) {
        super(), this.mandatoryRepoUrls = [], this.optionalRepoUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QVt, t, r);
      }
      static $() {
        return ["GetGithubAccessTokenForReposRequest|1 mandatory_repo_urls 9*|2 optional_repo_urls 9*|3 skip_cache 8?"];
      }
    }
    class YVt extends bDt {
      constructor(t) {
        super(), this.repoUrlStatuses = [], this.errorType = ZDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YVt, t, r);
      }
      static $() {
        return ["GetGithubAccessTokenForReposResponse|1 has_access 8?|2 error 9?|3 repo_url_statuses #0*|4 error_type #1|5 github_redirect_url 9?", XVt, ZDt];
      }
    }
    class XVt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.hasAccess = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XVt, t, r);
      }
      static $() {
        return ["GetGithubAccessTokenForReposResponse.Status|1 repo_url 9|2 has_access 8|3 error 9?"];
      }
    }
    class ZVt extends bDt {
      constructor(t) {
        super(), this.method = "", this.path = "", this.githubUserToken = "", this.caller = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZVt, t, r);
      }
      static $() {
        return ["MakeGithubRequestRequest|1 method 9|2 path 9|3 body_json 9?|4 github_user_token 9|5 caller 9|6 host 9?|7 path_template 9?|8 accept_header 9?"];
      }
    }
    class tHt extends bDt {
      constructor(t) {
        super(), this.status = 0, this.statusText = "", this.headers = {}, this.body = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tHt, t, r);
      }
      static $() {
        return ["MakeGithubRequestResponse|1 status 5|4 status_text 9|2 headers 9,9|3 body 9"];
      }
    }
    class rHt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rHt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerConversationRequest|1 bc_id 9|2 exchange_only 8?"];
      }
    }
    class eHt extends bDt {
      constructor(t) {
        super(), this.conversation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eHt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerConversationResponse|1 conversation #0*", iN];
      }
    }
    class nHt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nHt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerPullRequestRequest|1 bc_id 9"];
      }
    }
    class sHt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sHt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerPullRequestResponse|1 pr_url 9"];
      }
    }
    class iHt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.commitMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iHt, t, r);
      }
      static $() {
        return ["CommitBackgroundComposerRequest|1 bc_id 9|2 commit_message 9"];
      }
    }
    class oHt extends bDt {
      constructor(t) {
        super(), this.commitHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oHt, t, r);
      }
      static $() {
        return ["CommitBackgroundComposerResponse|1 commit_hash 9"];
      }
    }
    class aHt extends bDt {
      constructor(t) {
        super(), this.outcome = uHt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aHt, t, r);
      }
      static $() {
        return ["LiveEgressReapplyResult|1 outcome #0", uHt];
      }
    }
    var uHt = (0, u.QT)(a.proto3, qDt, "LiveEgressReapplyResult.Outcome", [[0, "UNSPECIFIED"], [1, "APPLIED"], [2, "NOT_APPLICABLE"], [3, "STORED_NOT_APPLIED"], [4, "FAILED"]], 1);
    class cHt extends bDt {
      constructor(t) {
        super(), this.environmentJson = "", this.repoUrl = "", this.writeSource = tFt.UNSPECIFIED, this.createOnly = !1, this.applyRename = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cHt, t, r);
      }
      static $() {
        return ["SetPersonalEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 write_source #0|4 source_bc_id 9?|5 environment_name 9?|6 repo_config #1?|7 environment_id 3?|8 environment_public_id 9?|9 create_only 8|10 apply_rename 8", tFt, MKt];
      }
    }
    class lHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lHt, t, r);
      }
      static $() {
        return ["SetPersonalEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", IHt, aHt];
      }
    }
    class mHt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mHt, t, r);
      }
      static $() {
        return ["GetPersonalEnvironmentJsonRequest|1 repo_url 9"];
      }
    }
    class dHt extends bDt {
      constructor(t) {
        super(), this.environmentJson = "", this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dHt, t, r);
      }
      static $() {
        return ["GetPersonalEnvironmentJsonResponse|1 environment_json 9|2 repo_url 9"];
      }
    }
    class fHt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.ref = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fHt, t, r);
      }
      static $() {
        return ["GetEnvironmentJsonCandidatesRequest|1 repo_url 9|2 ref 9"];
      }
    }
    class pHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pHt, t, r);
      }
      static $() {
        return ["GetEnvironmentJsonCandidatesResponse|1 repo_environment_json 9?|2 personal_environment_json 9?|3 team_environment_json 9?"];
      }
    }
    class hHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hHt, t, r);
      }
      static $() {
        return ["ListPersonalEnvironmentsRequest|1 limit 5?"];
      }
    }