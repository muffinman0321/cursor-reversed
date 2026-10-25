class SXt extends bDt {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SXt, t, r);
      }
      static $() {
        return ["AdminListTeamNamedAgentsRequest|1 team_id 5"];
      }
    }
    class BXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.sessionKey = "", this.sessionKind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BXt, t, r);
      }
      static $() {
        return ["AdminNamedAgentSession|1 bc_id 9|2 session_key 9|3 session_kind 9"];
      }
    }
    class qXt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", this.createdAt = "", this.updatedAt = "", this.sessions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qXt, t, r);
      }
      static $() {
        return ["AdminNamedAgent|1 named_agent_id 9|2 name 9?|3 profile_picture_url 9?|4 owning_user 5?|5 owning_team 5?|6 created_at 9|7 updated_at 9|8 sessions #0*", BXt];
      }
    }
    class bXt extends bDt {
      constructor(t) {
        super(), this.namedAgents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bXt, t, r);
      }
      static $() {
        return ["AdminListTeamNamedAgentsResponse|1 named_agents #0*", qXt];
      }
    }
    class vXt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vXt, t, r);
      }
      static $() {
        return ["AdminDeleteNamedAgentRequest|1 named_agent_id 9|2 team_id 5"];
      }
    }
    class kXt extends bDt {
      constructor(t) {
        super(), this.deletedBcIds = [], this.failedBcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kXt, t, r);
      }
      static $() {
        return ["AdminDeleteNamedAgentResponse|1 deleted_bc_ids 9*|2 failed_bc_ids 9*"];
      }
    }
    class PXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PXt, t, r);
      }
      static $() {
        return ["GetCloudAgentMemoryDbLogsRequest|1 bc_id 9|2 worker_index 13?|3 limit 5?"];
      }
    }
    class IXt extends bDt {
      constructor(t) {
        super(), this.entries = [], this.truncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IXt, t, r);
      }
      static $() {
        return ["GetCloudAgentMemoryDbLogsResponse|1 entries #0*|2 truncated 8", TXt];
      }
    }
    class TXt extends bDt {
      constructor(t) {
        super(), this.source = kFt.UNSPECIFIED, this.log = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TXt, t, r);
      }
      static $() {
        return ["CloudAgentMemoryDbLogEntry|2 source #0|3 worker_index 13?|4 event #1 log|5 waterfall_update #2 log", kFt, y1, n2];
      }
    }
    class xXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xXt, t, r);
      }
      static $() {
        return ["CreateAgentShareRequest|1 bc_id 9"];
      }
    }
    class EXt extends bDt {
      constructor(t) {
        super(), this.shareId = "", this.shareUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EXt, t, r);
      }
      static $() {
        return ["CreateAgentShareResponse|1 share_id 9|2 share_url 9"];
      }
    }
    class RXt extends bDt {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RXt, t, r);
      }
      static $() {
        return ["GetAgentSharePreviewRequest|1 share_id 9|2 include_preview_image 8?"];
      }
    }
    class CXt extends bDt {
      constructor(t) {
        super(), this.shareId = "", this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CXt, t, r);
      }
      static $() {
        return ["GetAgentSharePreviewResponse|1 share_id 9|2 bc_id 9|3 name 9?|4 summary 9?|5 status 9?|6 error_message 9?|7 repo_url 9?|8 branch_name 9?|9 artifact_image_url 9?|10 preview_image_png 12?"];
      }
    }
    class UXt extends bDt {
      constructor(t) {
        super(), this.statusFilter = RFt.UNSPECIFIED, this.pageSize = 0, this.listScope = PFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UXt, t, r);
      }
      static $() {
        return ["ListPrivateWorkersRequest|1 status_filter #0|2 page_size 5|3 page_token 9?|4 list_scope #1", RFt, PFt];
      }
    }
    class AXt extends bDt {
      constructor(t) {
        super(), this.workers = [], this.nextPageToken = "", this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AXt, t, r);
      }
      static $() {
        return ["ListPrivateWorkersResponse|1 workers #0*|2 next_page_token 9|3 total_count 5", cZt];
      }
    }
    class OXt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OXt, t, r);
      }
      static $() {
        return ["AdminListUserPrivateWorkersRequest|1 auth_id 9?|2 user_id 5?|3 email 9?"];
      }
    }
    class NXt extends bDt {
      constructor(t) {
        super(), this.userId = 0, this.authId = "", this.email = "", this.teamIds = [], this.privateWorkers = [], this.remoteControlEnabled = !1, this.teamRemoteControlAllowed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NXt, t, r);
      }
      static $() {
        return ["AdminListUserPrivateWorkersResponse|1 user_id 5|2 auth_id 9|3 email 9|4 team_ids 5*|5 private_workers #0*|7 remote_control_enabled 8|8 team_remote_control_allowed 8", cZt];
      }
    }
    class MXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.expectedOwningUserId = 0, this.operatorEmail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MXt, t, r);
      }
      static $() {
        return ["AdminKillBackgroundComposerRequest|1 bc_id 9|2 expected_owning_user_id 5|3 operator_email 9"];
      }
    }
    class $Xt extends bDt {
      constructor(t) {
        super(), this.signalOutcome = IFt.UNSPECIFIED, this.workerReleaseSucceeded = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Xt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Xt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Xt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Xt, t, r);
      }
      static $() {
        return ["AdminKillBackgroundComposerResponse|1 signal_outcome #0|2 worker_release_succeeded 8", IFt];
      }
    }
    class DXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.interactionId = "", this.state = qFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DXt, t, r);
      }
      static $() {
        return ["AdminSettleInteractionRequest|1 bc_id 9|2 interaction_id 9|3 state #0", qFt];
      }
    }
    class FXt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FXt, t, r);
      }
      static $() {
        return ["AdminSettleInteractionResponse"];
      }
    }
    class LXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LXt, t, r);
      }
      static $() {
        return ["AdminUnparkFollowupsRequest|1 bc_id 9"];
      }
    }
    class GXt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GXt, t, r);
      }
      static $() {
        return ["AdminUnparkFollowupsResponse"];
      }
    }
    class zXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.createdAt = "", this.source = "", this.workflowStatus = "", this.executionEnvironment = TFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zXt, t, r);
      }
      static $() {
        return ["AdminActiveBackgroundComposer|1 bc_id 9|2 created_at 9|3 source 9|4 workflow_status 9|5 execution_environment #0|6 parent_bc_id 9?", TFt];
      }
    }
    class KXt extends bDt {
      constructor(t) {
        super(), this.expectedOwningUserId = 0, this.pageSize = 0, this.pageToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KXt, t, r);
      }
      static $() {
        return ["AdminListActiveBackgroundComposersRequest|1 expected_owning_user_id 5|2 page_size 5|3 page_token 9"];
      }
    }
    class jXt extends bDt {
      constructor(t) {
        super(), this.agents = [], this.nextPageToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jXt, t, r);
      }
      static $() {
        return ["AdminListActiveBackgroundComposersResponse|1 agents #0*|2 next_page_token 9", zXt];
      }
    }
    class VXt extends bDt {
      constructor(t) {
        super(), this.expectedOwningUserId = 0, this.operatorEmail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VXt, t, r);
      }
      static $() {
        return ["AdminKillAllActiveBackgroundComposersRequest|1 expected_owning_user_id 5|2 operator_email 9"];
      }
    }
    class HXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HXt, t, r);
      }
      static $() {
        return ["AdminKillAllActiveBackgroundComposerFailure|1 bc_id 9|2 message 9"];
      }
    }
    class WXt extends bDt {
      constructor(t) {
        super(), this.matchedCount = 0, this.killedCount = 0, this.alreadyKilledCount = 0, this.partialCleanupCount = 0, this.failures = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WXt, t, r);
      }
      static $() {
        return ["AdminKillAllActiveBackgroundComposersResponse|1 matched_count 5|2 killed_count 5|3 already_killed_count 5|4 partial_cleanup_count 5|5 failures #0*", HXt];
      }
    }
    class QXt extends bDt {
      constructor(t) {
        super(), this.pageSize = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QXt, t, r);
      }
      static $() {
        return ["ListPendingPrivateWorkerRequestsRequest|1 page_size 5|2 page_token 9?|3 repository 9?|4 pool 9?"];
      }
    }
    class YXt extends bDt {
      constructor(t) {
        super(), this.requests = [], this.nextPageToken = "", this.totalCount = 0, this.streamCursor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YXt, t, r);
      }
      static $() {
        return ["ListPendingPrivateWorkerRequestsResponse|1 requests #0*|2 next_page_token 9|3 total_count 5|4 stream_cursor 9", XXt];
      }
    }
    class XXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.userId = 0, this.labels = [], this.createdAtMs = 0, this.repoUrls = [], this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XXt, t, r);
      }
      static $() {
        return ["PendingPrivateWorkerRequest|1 bc_id 9|2 user_id 5|3 service_account_id 9?|4 repo_owner 9?|5 repo_name 9?|6 repo_url 9?|7 labels #0*|8 created_at_ms 1|9 user_email 9?|10 repo_urls 9*|11 claimed_worker_id 9?|12 wake_timeout_ms 1?|13 repos #1*", lZt, ZXt];
      }
    }
    class ZXt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.primary = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZXt, t, r);
      }
      static $() {
        return ["PrivateWorkerRequestRepo|1 repo_url 9|2 ref 9?|3 primary 8"];
      }
    }
    class tZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tZt, t, r);
      }
      static $() {
        return ["StreamPendingPrivateWorkerRequestsRequest|1 repository 9?|2 cursor 9?|3 pool 9?"];
      }
    }
    class rZt extends bDt {
      constructor(t) {
        super(), this.type = xFt.UNSPECIFIED, this.cursor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rZt, t, r);
      }
      static $() {
        return ["StreamPendingPrivateWorkerRequestsResponse|1 type #0|2 request #1|3 cursor 9", xFt, XXt];
      }
    }
    class eZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eZt, t, r);
      }
      static $() {
        return ["ClaimPendingPrivateWorkerRequestRequest|1 bc_id 9|2 worker_id 9"];
      }
    }
    class nZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nZt, t, r);
      }
      static $() {
        return ["ClaimPendingPrivateWorkerRequestResponse|1 bc_id 9|2 worker_id 9"];
      }
    }
    class sZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sZt, t, r);
      }
      static $() {
        return ["ReleasePrivateWorkerClaimRequest|1 bc_id 9"];
      }
    }
    class iZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iZt, t, r);
      }
      static $() {
        return ["ReleasePrivateWorkerClaimResponse|1 bc_id 9|2 worker_id 9"];
      }
    }
    class oZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oZt, t, r);
      }
      static $() {
        return ["FailPrivateWorkerClaimRequest|1 bc_id 9|2 message 9"];
      }
    }
    class aZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aZt, t, r);
      }
      static $() {
        return ["FailPrivateWorkerClaimResponse|1 bc_id 9|2 worker_id 9"];
      }
    }
    class uZt extends bDt {
      constructor(t) {
        super(), this.owner = "", this.name = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uZt, t, r);
      }
      static $() {
        return ["PrivateWorkerRepo|1 owner 9|2 name 9|3 url 9"];
      }
    }
    class cZt extends bDt {
      constructor(t) {
        super(), this.workerId = "", this.repoOwner = "", this.repoName = "", this.workspaceRootPath = "", this.connectedAtMs = 0, this.userId = 0, this.isInUse = !1, this.labels = [], this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cZt, t, r);
      }
      static $() {
        return ["PrivateWorker|1 worker_id 9|2 repo_owner 9|3 repo_name 9|4 workspace_root_path 9|5 connected_at_ms 1|6 user_id 5|7 team_id 5?|8 service_account_id 9?|9 is_in_use 8|10 active_bc_id 9?|11 labels #0*|12 repo_url 9?|13 display_name 9?|14 machine_id 9?|15 machine_display_name 9?|16 repos #1*", lZt, uZt];
      }
    }
    class lZt extends bDt {
      constructor(t) {
        super(), this.key = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lZt, t, r);
      }
      static $() {
        return ["PrivateWorkerLabel|1 key 9|2 value 9"];
      }
    }
    class mZt extends bDt {
      constructor(t) {
        super(), this.scope = EFt.UNSPECIFIED, this.ownerId = 0, this.poolName = "", this.connectedWorkerCount = 0, this.inUseWorkerCount = 0, this.firstSeenAtMs = 0, this.lastSeenAtMs = 0, this.isStale = !1, this.workerReadyTimeoutSeconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mZt, t, r);
      }
      static $() {
        return ["PrivateWorkerPool|1 scope #0|2 owner_id 5|3 pool_name 9|4 repo_owner 9?|5 repo_name 9?|6 repo_url 9?|7 connected_worker_count 5|8 in_use_worker_count 5|9 first_seen_at_ms 1|10 last_seen_at_ms 1|11 is_stale 8|12 worker_ready_timeout_seconds 5|13 request_counts #1?", EFt, dZt];
      }
    }
    class dZt extends bDt {
      constructor(t) {
        super(), this.pending = 0, this.waking = 0, this.claimed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dZt, t, r);
      }
      static $() {
        return ["PrivateWorkerPoolRequestCounts|1 pending 5|2 waking 5|3 claimed 5"];
      }
    }
    class fZt extends bDt {
      constructor(t) {
        super(), this.listScope = PFt.UNSPECIFIED, this.includeStale = !1, this.includeRequestCounts = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fZt, t, r);
      }
      static $() {
        return ["ListPrivateWorkerPoolsRequest|1 list_scope #0|2 include_stale 8|3 include_request_counts 8", PFt];
      }
    }
    class pZt extends bDt {
      constructor(t) {
        super(), this.pools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pZt, t, r);
      }
      static $() {
        return ["ListPrivateWorkerPoolsResponse|1 pools #0*", mZt];
      }
    }
    class hZt extends bDt {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hZt, t, r);
      }
      static $() {
        return ["PlacementGrantTarget|1 worker_id 9 target|2 pool_name 9 target|3 environment_public_id 9 target|4 repo_url 9 target"];
      }
    }
    class gZt extends bDt {
      constructor(t) {
        super(), this.inUse = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gZt, t, r);
      }
      static $() {
        return ["PlacementGrantConnectedWorker|1 repo 9?|2 in_use 8"];
      }
    }
    class _Zt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Zt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Zt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Zt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Zt, t, r);
      }
      static $() {
        return ["PlacementGrantOfflineWorker"];
      }
    }
    class yZt extends bDt {
      constructor(t) {
        super(), this.connectedWorkerCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yZt, t, r);
      }
      static $() {
        return ["PlacementGrantPool|1 connected_worker_count 13"];
      }
    }
    class wZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wZt, t, r);
      }
      static $() {
        return ["PlacementGrantEnvironment"];
      }
    }
    class JZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JZt, t, r);
      }
      static $() {
        return ["PlacementGrantRepo"];
      }
    }
    class SZt extends bDt {
      constructor(t) {
        super(), this.label = "", this.allowed = !1, this.connection = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SZt, t, r);
      }
      static $() {
        return ["PlacementGrantEntry|1 target #0|2 label 9|3 allowed 8|4 connected #1 connection|5 offline #2 connection|6 pool #3 connection|7 environment #4 connection|8 repo #5 connection", hZt, gZt, _Zt, yZt, wZt, JZt];
      }
    }
    class BZt extends bDt {
      constructor(t) {
        super(), this.enabled = !1, this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BZt, t, r);
      }
      static $() {
        return ["PlacementGrantsView|1 enabled 8|2 entries #0*", SZt];
      }
    }
    class qZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qZt, t, r);
      }
      static $() {
        return ["ListPlacementGrantsRequest|1 bc_id 9"];
      }
    }