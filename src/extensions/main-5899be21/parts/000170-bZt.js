class bZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bZt, t, r);
      }
      static $() {
        return ["ListPlacementGrantsResponse|1 view #0", BZt];
      }
    }
    class vZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.allow = [], this.revoke = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vZt, t, r);
      }
      static $() {
        return ["UpdatePlacementGrantsRequest|1 bc_id 9|2 allow #0*|3 revoke #0*", hZt];
      }
    }
    class kZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kZt, t, r);
      }
      static $() {
        return ["UpdatePlacementGrantsResponse|1 view #0", BZt];
      }
    }
    class PZt extends bDt {
      constructor(t) {
        super(), this.scope = EFt.UNSPECIFIED, this.poolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PZt, t, r);
      }
      static $() {
        return ["RegisterPrivateWorkerPoolRequest|1 scope #0|2 pool_name 9|3 repo_owner 9?|4 repo_name 9?|5 repo_url 9?|6 worker_ready_timeout_seconds 5?", EFt];
      }
    }
    class IZt extends bDt {
      constructor(t) {
        super(), this.registered = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IZt, t, r);
      }
      static $() {
        return ["RegisterPrivateWorkerPoolResponse|1 registered 8"];
      }
    }
    class TZt extends bDt {
      constructor(t) {
        super(), this.scope = EFt.UNSPECIFIED, this.poolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TZt, t, r);
      }
      static $() {
        return ["DeregisterPrivateWorkerPoolRequest|1 scope #0|2 pool_name 9|3 repo_owner 9?|4 repo_name 9?", EFt];
      }
    }
    class xZt extends bDt {
      constructor(t) {
        super(), this.deregistered = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xZt, t, r);
      }
      static $() {
        return ["DeregisterPrivateWorkerPoolResponse|1 deregistered 8"];
      }
    }
    class EZt extends bDt {
      constructor(t) {
        super(), this.ownerCursorUserId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EZt, t, r);
      }
      static $() {
        return ["PrivateWorkerOwnerFilter|1 owner_cursor_user_id 5"];
      }
    }
    class RZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RZt, t, r);
      }
      static $() {
        return ["GetPrivateWorkersSummaryRequest"];
      }
    }
    class CZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CZt, t, r);
      }
      static $() {
        return ["GetPrivateWorkersSummaryResponse|1 user_summary #0?|2 team_summary #1?|3 team_limit_summary #2?", UZt, AZt, OZt];
      }
    }
    class UZt extends bDt {
      constructor(t) {
        super(), this.totalConnected = 0, this.inUse = 0, this.teamWorkersInUseByUser = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UZt, t, r);
      }
      static $() {
        return ["UserWorkerSummary|1 total_connected 5|2 in_use 5|3 team_workers_in_use_by_user 5"];
      }
    }
    class AZt extends bDt {
      constructor(t) {
        super(), this.totalConnected = 0, this.inUse = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AZt, t, r);
      }
      static $() {
        return ["TeamWorkerSummary|1 total_connected 5|2 in_use 5"];
      }
    }
    class OZt extends bDt {
      constructor(t) {
        super(), this.totalConnected = 0, this.maxWorkers = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OZt, t, r);
      }
      static $() {
        return ["TeamWorkerLimitSummary|1 total_connected 5|2 max_workers 5"];
      }
    }
    class NZt extends bDt {
      constructor(t) {
        super(), this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NZt, t, r);
      }
      static $() {
        return ["GetPrivateWorkerRequest|1 worker_id 9"];
      }
    }
    class MZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MZt, t, r);
      }
      static $() {
        return ["GetPrivateWorkerResponse|1 worker #0", cZt];
      }
    }
    class $Zt extends bDt {
      constructor(t) {
        super(), this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Zt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Zt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Zt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Zt, t, r);
      }
      static $() {
        return ["ReleasePrivateWorkerRequest|1 worker_id 9"];
      }
    }
    class DZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DZt, t, r);
      }
      static $() {
        return ["ReleasePrivateWorkerResponse"];
      }
    }
    class FZt extends bDt {
      constructor(t) {
        super(), this.bcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FZt, t, r);
      }
      static $() {
        return ["BatchRefreshPullRequestStatusRequest|1 bc_ids 9*"];
      }
    }
    class LZt extends bDt {
      constructor(t) {
        super(), this.results = {}, this.failedBcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LZt, t, r);
      }
      static $() {
        return ["BatchRefreshPullRequestStatusResponse|1 results 9,#0|2 failed_bc_ids 9*", DQt];
      }
    }
    class GZt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GZt, t, r);
      }
      static $() {
        return ["AttachAgentStartupTraceRequest|1 bc_id 9|2 last_event_id 9?"];
      }
    }
    class zZt extends bDt {
      constructor(t) {
        super(), this.eventId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zZt, t, r);
      }
      static $() {
        return ["AttachAgentStartupTraceResponse|1 event_id 9|3 trace_event #0", _Dt];
      }
    }
    class KZt extends bDt {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KZt, t, r);
      }
      static $() {
        return ["CloudCanvasDiagnostic|1 message 9|2 code 9?|3 severity 5?|4 range #0?", jZt];
      }
    }
    class jZt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jZt, t, r);
      }
      static $() {
        return ["CloudCanvasDiagnosticRange|1 start #0|2 end #0", VZt];
      }
    }
    class VZt extends bDt {
      constructor(t) {
        super(), this.line = 0, this.character = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VZt, t, r);
      }
      static $() {
        return ["CloudCanvasDiagnosticPosition|1 line 5|2 character 5"];
      }
    }
    class HZt extends bDt {
      constructor(t) {
        super(), this.source = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HZt, t, r);
      }
      static $() {
        return ["WriteCanvasRequest|1 source 9|2 canvas_id 9?|3 title 9?|4 if_match 9?"];
      }
    }
    class WZt extends bDt {
      constructor(t) {
        super(), this.canvasId = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WZt, t, r);
      }
      static $() {
        return ["WriteCanvasOk|1 canvas_id 9|2 title 9?|3 url 9|4 etag 9?"];
      }
    }
    class QZt extends bDt {
      constructor(t) {
        super(), this.reason = CFt.UNSPECIFIED, this.diagnostics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QZt, t, r);
      }
      static $() {
        return ["WriteCanvasFailure|1 reason #0|2 diagnostics #1*|3 detail 9?", CFt, KZt];
      }
    }
    class YZt extends bDt {
      constructor(t) {
        super(), this.outcome = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YZt, t, r);
      }
      static $() {
        return ["WriteCanvasResponse|1 ok #0 outcome|2 failure #1 outcome", WZt, QZt];
      }
    }
    class XZt extends bDt {
      constructor(t) {
        super(), this.canvasId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XZt, t, r);
      }
      static $() {
        return ["ReadCanvasRequest|1 canvas_id 9|2 store_id 9?"];
      }
    }
    class ZZt extends bDt {
      constructor(t) {
        super(), this.canvasId = "", this.url = "", this.source = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZZt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZZt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZZt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZZt, t, r);
      }
      static $() {
        return ["ReadCanvasOk|1 canvas_id 9|2 title 9?|3 url 9|4 source 9|5 etag 9?"];
      }
    }
    class t3t extends bDt {
      constructor(t) {
        super(), this.reason = UFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t3t, t, r);
      }
      static $() {
        return ["ReadCanvasFailure|1 reason #0|2 detail 9?", UFt];
      }
    }
    class r3t extends bDt {
      constructor(t) {
        super(), this.outcome = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r3t, t, r);
      }
      static $() {
        return ["ReadCanvasResponse|1 ok #0 outcome|2 failure #1 outcome", ZZt, t3t];
      }
    }
    class e3t extends bDt {
      constructor(t) {
        super(), this.partNumber = 0, this.url = "", this.offsetBytes = a.protoInt64.zero, this.sizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e3t, t, r);
      }
      static $() {
        return ["PromptUploadPart|1 part_number 5|2 url 9|3 offset_bytes 3|4 size_bytes 3"];
      }
    }
    class n3t extends bDt {
      constructor(t) {
        super(), this.filename = "", this.mimeType = "", this.contentLengthBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n3t, t, r);
      }
      static $() {
        return ["PresignPromptUploadRequest|1 filename 9|2 mime_type 9|3 content_length_bytes 3|4 team_id 5?"];
      }
    }
    class s3t extends bDt {
      constructor(t) {
        super(), this.uploadId = "", this.urlsExpireAtMs = a.protoInt64.zero, this.upload = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s3t, t, r);
      }
      static $() {
        return ["PresignPromptUploadResponse|1 upload_id 9|3 urls_expire_at_ms 3|5 multipart #0 upload", i3t];
      }
    }
    class i3t extends bDt {
      constructor(t) {
        super(), this.s3UploadId = "", this.parts = [], this.partSizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i3t, t, r);
      }
      static $() {
        return ["PresignPromptUploadResponse.Multipart|1 s3_upload_id 9|2 parts #0*|3 part_size_bytes 3", e3t];
      }
    }
    class o3t extends bDt {
      constructor(t) {
        super(), this.uploadId = "", this.s3UploadId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o3t, t, r);
      }
      static $() {
        return ["CompletePromptUploadRequest|1 upload_id 9|2 s3_upload_id 9"];
      }
    }
    class a3t extends bDt {
      constructor(t) {
        super(), this.status = AFt.UNSPECIFIED, this.sizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a3t, t, r);
      }
      static $() {
        return ["CompletePromptUploadResponse|1 status #0|2 size_bytes 3", AFt];
      }
    }
    class u3t extends bDt {
      constructor(t) {
        super(), this.uploadId = "", this.s3UploadId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u3t, t, r);
      }
      static $() {
        return ["AbortPromptUploadRequest|1 upload_id 9|2 s3_upload_id 9"];
      }
    }
    class c3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c3t, t, r);
      }
      static $() {
        return ["AbortPromptUploadResponse"];
      }
    }
    class l3t extends bDt {
      constructor(t) {
        super(), this.publicId = "", this.name = "", this.scope = OFt.UNSPECIFIED, this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, this.secretCount = 0, this.canManage = !1, this.canAttach = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l3t, t, r);
      }
      static $() {
        return ["Keyring|1 public_id 9|2 name 9|3 scope #0|4 owning_team 5?|5 owning_user 5?|6 created_at_ms 3|7 updated_at_ms 3|8 secret_count 5|9 created_by_user_id 5?|10 can_manage 8|11 can_attach 8", OFt];
      }
    }
    class m3t extends bDt {
      constructor(t) {
        super(), this.mode = NFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m3t, t, r);
      }
      static $() {
        return ["ListKeyringsRequest|1 mode #0", NFt];
      }
    }
    class d3t extends bDt {
      constructor(t) {
        super(), this.keyrings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d3t, t, r);
      }
      static $() {
        return ["ListKeyringsResponse|1 keyrings #0*", l3t];
      }
    }
    class f3t extends bDt {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f3t, t, r);
      }
      static $() {
        return ["GetKeyringRequest|1 public_id 9"];
      }
    }
    class p3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p3t, t, r);
      }
      static $() {
        return ["GetKeyringResponse|1 keyring #0?", l3t];
      }
    }
    class h3t extends bDt {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h3t, t, r);
      }
      static $() {
        return ["CreateKeyringRequest|1 name 9"];
      }
    }
    class g3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g3t, t, r);
      }
      static $() {
        return ["CreateKeyringResponse|1 keyring #0", l3t];
      }
    }
    class _3t extends bDt {
      constructor(t) {
        super(), this.name = "", this.secretNames = [], this.initialGrants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_3t, t, r);
      }
      static $() {
        return ["CreateKeyringFromTeamSecretsRequest|1 name 9|2 secret_names 9*|3 initial_grants #0*", U3t];
      }
    }
    class y3t extends bDt {
      constructor(t) {
        super(), this.copiedSecretCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y3t, t, r);
      }
      static $() {
        return ["CreateKeyringFromTeamSecretsResponse|1 keyring #0|2 copied_secret_count 5", l3t];
      }
    }
    class w3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.secretNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w3t, t, r);
      }
      static $() {
        return ["CopyTeamSecretsToKeyringRequest|1 keyring_public_id 9|2 secret_names 9*"];
      }
    }
    class J3t extends bDt {
      constructor(t) {
        super(), this.copiedSecretCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J3t, t, r);
      }
      static $() {
        return ["CopyTeamSecretsToKeyringResponse|1 copied_secret_count 5"];
      }
    }
    class S3t extends bDt {
      constructor(t) {
        super(), this.publicId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S3t, t, r);
      }
      static $() {
        return ["RenameKeyringRequest|1 public_id 9|2 name 9"];
      }
    }
    class B3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B3t, t, r);
      }
      static $() {
        return ["RenameKeyringResponse|1 keyring #0", l3t];
      }
    }
    class q3t extends bDt {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q3t, t, r);
      }
      static $() {
        return ["DeleteKeyringRequest|1 public_id 9"];
      }
    }
    class b3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b3t, t, r);
      }
      static $() {
        return ["DeleteKeyringResponse"];
      }
    }
    class v3t extends bDt {
      constructor(t) {
        super(), this.name = "", this.level = v5.UNSPECIFIED, this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v3t, t, r);
      }
      static $() {
        return ["KeyringSecret|1 name 9|2 level #0|3 created_at_ms 3|4 updated_at_ms 3", v5];
      }
    }
    class k3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k3t, t, r);
      }
      static $() {
        return ["ListKeyringSecretsRequest|1 keyring_public_id 9"];
      }
    }
    class P3t extends bDt {
      constructor(t) {
        super(), this.secrets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P3t, t, r);
      }
      static $() {
        return ["ListKeyringSecretsResponse|1 secrets #0*", v3t];
      }
    }
    class I3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.name = "", this.value = "", this.level = v5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I3t, t, r);
      }
      static $() {
        return ["CreateKeyringSecretRequest|1 keyring_public_id 9|2 name 9|3 value 9|4 level #0", v5];
      }
    }
    class T3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T3t, t, r);
      }
      static $() {
        return ["CreateKeyringSecretResponse"];
      }
    }
    class x3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x3t, t, r);
      }
      static $() {
        return ["UpdateKeyringSecretRequest|1 keyring_public_id 9|2 name 9|3 value 9?|4 level #0?", v5];
      }
    }