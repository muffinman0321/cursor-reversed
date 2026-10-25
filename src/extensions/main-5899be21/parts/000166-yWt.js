class yWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yWt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerEnvironmentVersionRequest|1 bc_id 9"];
      }
    }
    class wWt extends bDt {
      constructor(t) {
        super(), this.environmentVersionHistory = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wWt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerEnvironmentVersionResponse|1 environment_version_history #0*", _Wt];
      }
    }
    class JWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JWt, t, r);
      }
      static $() {
        return ["EnvironmentSetupRunLink|1 bc_id 9|2 status 9?|3 created_at_ms 3|4 snapshot_id 9?"];
      }
    }
    class SWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SWt, t, r);
      }
      static $() {
        return ["EnvironmentHistoryVersion|1 version #0|2 setup_run #1?", _Wt, JWt];
      }
    }
    class BWt extends bDt {
      constructor(t) {
        super(), this.publicId = "", this.eventKind = mFt.UNSPECIFIED, this.sourceKind = lFt.UNSPECIFIED, this.recordedVia = "", this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BWt, t, r);
      }
      static $() {
        return ["EnvironmentHistoryLifecycleEvent|1 public_id 9|2 event_kind #0|3 source_kind #1|4 recorded_via 9|5 created_at_ms 3|6 version #2?|7 setup_run #3?|8 restore_metadata #4?", mFt, lFt, _Wt, JWt, gWt];
      }
    }
    class qWt extends bDt {
      constructor(t) {
        super(), this.versions = [], this.lifecycleEvents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qWt, t, r);
      }
      static $() {
        return ["EnvironmentHistoryObject|1 environment #0|2 versions #1*|3 lifecycle_events #2*", IHt, SWt, BWt];
      }
    }
    class bWt extends bDt {
      constructor(t) {
        super(), this.id = "", this.createdAtMs = a.protoInt64.zero, this.scope = eFt.UNSPECIFIED, this.eventKind = mFt.UNSPECIFIED, this.title = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bWt, t, r);
      }
      static $() {
        return ["EnvironmentEffectiveHistoryEvent|1 id 9|2 created_at_ms 3|3 scope #0|4 event_kind #1|5 title 9|6 description 9|7 version #2?|8 fallback_version #2?|9 setup_run #3?|10 environment_public_id 9?|11 environment_name 9?|12 restore_metadata #4?|13 recorded_via 9?", eFt, mFt, _Wt, JWt, gWt];
      }
    }
    class vWt extends bDt {
      constructor(t) {
        super(), this.environmentPublicIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vWt, t, r);
      }
      static $() {
        return ["GetEnvironmentHistoryRequest|1 repo_config #0?|2 environment_public_ids 9*|3 limit 5?|4 dashboard_scope_id 9?", MKt];
      }
    }
    class kWt extends bDt {
      constructor(t) {
        super(), this.effectiveEvents = [], this.environmentHistories = [], this.truncated = !1, this.dashboardScopeUnavailable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kWt, t, r);
      }
      static $() {
        return ["GetEnvironmentHistoryResponse|1 effective_events #0*|2 environment_histories #1*|3 truncated 8|4 dashboard_scope_unavailable 8", bWt, qWt];
      }
    }
    class PWt extends bDt {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PWt, t, r);
      }
      static $() {
        return ["DeleteTeamEnvironmentRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", tFt];
      }
    }
    class IWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IWt, t, r);
      }
      static $() {
        return ["DeleteTeamEnvironmentResponse"];
      }
    }
    class TWt extends bDt {
      constructor(t) {
        super(), this.environmentVersionPublicId = "", this.targetScope = eFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TWt, t, r);
      }
      static $() {
        return ["RestoreEnvironmentVersionRequest|1 environment_version_public_id 9|2 target_scope #0|3 target_environment_public_id 9?|4 delete_personal_environment_public_id 9?", eFt];
      }
    }
    class xWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xWt, t, r);
      }
      static $() {
        return ["RestoreEnvironmentVersionResponse|1 environment #0?", IHt];
      }
    }
    class EWt extends bDt {
      constructor(t) {
        super(), this.environmentJson = "", this.repoUrl = "", this.scmRepoNodeId = "", this.deletePersonalEnvironment = !1, this.writeSource = tFt.UNSPECIFIED, this.createOnly = !1, this.applyRename = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EWt, t, r);
      }
      static $() {
        return ["SetTeamEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 scm_repo_node_id 9|4 git_enterprise_uuid 9?|5 delete_personal_environment 8|6 write_source #0|7 source_bc_id 9?|8 environment_name 9?|9 repo_config #1?|10 environment_id 3?|11 environment_public_id 9?|12 delete_personal_environment_public_id 9?|13 create_only 8|14 apply_rename 8", tFt, MKt];
      }
    }
    class RWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RWt, t, r);
      }
      static $() {
        return ["SetTeamEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", IHt, aHt];
      }
    }
    class CWt extends bDt {
      constructor(t) {
        super(), this.target = UWt.UNSPECIFIED, this.bcId = "", this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CWt, t, r);
      }
      static $() {
        return ["SnapshotAndSaveEnvironmentRequest|1 target #0|2 bc_id 9|3 repo_url 9|4 install_command 9?|5 existing_snapshot_id 9?|6 scm_repo_node_id 9?|7 git_enterprise_uuid 9?|8 environment_name 9?|9 repo_config #1?|10 environment_public_id 9?|11 egress_config #2?|12 start_command 9?|13 environment_build_id 9?", UWt, MKt, AWt];
      }
    }
    var UWt = (0, u.QT)(a.proto3, qDt, "SnapshotAndSaveEnvironmentRequest.Target", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1);
    class AWt extends bDt {
      constructor(t) {
        super(), this.mode = c4.UNSPECIFIED, this.allowlist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AWt, t, r);
      }
      static $() {
        return ["SnapshotAndSaveEnvironmentRequest.EgressConfig|1 mode #0|2 allowlist 9*", c4];
      }
    }
    class OWt extends bDt {
      constructor(t) {
        super(), this.snapshotId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OWt, t, r);
      }
      static $() {
        return ["SnapshotAndSaveEnvironmentResponse|1 snapshot_id 9"];
      }
    }
    class NWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NWt, t, r);
      }
      static $() {
        return ["ListReposWithLocalEnvironmentRequest"];
      }
    }
    class MWt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.fileExists = !1, this.lastSeenAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MWt, t, r);
      }
      static $() {
        return ["RepoWithLocalEnvironment|1 repo_url 9|2 file_exists 8|3 last_seen_at_ms 3"];
      }
    }
    class $Wt extends bDt {
      constructor(t) {
        super(), this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Wt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Wt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Wt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Wt, t, r);
      }
      static $() {
        return ["ListReposWithLocalEnvironmentResponse|1 repos #0*", MWt];
      }
    }
    class DWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DWt, t, r);
      }
      static $() {
        return ["MarkBackgroundComposerReadRequest|1 bc_id 9"];
      }
    }
    class FWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FWt, t, r);
      }
      static $() {
        return ["MarkBackgroundComposerReadResponse"];
      }
    }
    class LWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LWt, t, r);
      }
      static $() {
        return ["MarkBackgroundComposerUnreadRequest|1 bc_id 9"];
      }
    }
    class GWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GWt, t, r);
      }
      static $() {
        return ["MarkBackgroundComposerUnreadResponse"];
      }
    }
    class zWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.readUpToMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zWt, t, r);
      }
      static $() {
        return ["AdvanceBackgroundComposerReadCursorRequest|1 bc_id 9|2 read_up_to_ms 3"];
      }
    }
    class KWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KWt, t, r);
      }
      static $() {
        return ["AdvanceBackgroundComposerReadCursorResponse"];
      }
    }
    class jWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.startIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jWt, t, r);
      }
      static $() {
        return ["FetchBackgroundComposerRequest|1 bc_id 9|2 start_index 5|3 limit 5?"];
      }
    }
    class VWt extends bDt {
      constructor(t) {
        super(), this.responses = [], this.totalResponses = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VWt, t, r);
      }
      static $() {
        return ["FetchBackgroundComposerResponse|1 responses #0*|2 total_responses 5", Njt];
      }
    }
    class HWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HWt, t, r);
      }
      static $() {
        return ["GetTurnSummaryBackgroundComposerRequest|1 bc_id 9|2 source_type #0?", UDt];
      }
    }
    class WWt extends bDt {
      constructor(t) {
        super(), this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WWt, t, r);
      }
      static $() {
        return ["GetTurnSummaryBackgroundComposerResponse|1 summary 9"];
      }
    }
    class QWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QWt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerNameRequest|1 bc_id 9"];
      }
    }
    class YWt extends bDt {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YWt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerNameResponse|1 name 9"];
      }
    }
    class XWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XWt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerPromptRequest|1 bc_id 9"];
      }
    }
    class ZWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZWt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerPromptResponse|1 prompt #0", iN];
      }
    }
    class tQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tQt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerArtifactsRequest|1 bc_id 9"];
      }
    }
    class rQt extends bDt {
      constructor(t) {
        super(), this.absolutePath = "", this.sizeBytes = a.protoInt64.zero, this.updatedAtUnixMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rQt, t, r);
      }
      static $() {
        return ["BackgroundComposerArtifact|1 absolute_path 9|2 size_bytes 3|3 updated_at_unix_ms 3"];
      }
    }
    class eQt extends bDt {
      constructor(t) {
        super(), this.artifacts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eQt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerArtifactsResponse|1 artifacts #0*", rQt];
      }
    }
    class nQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.absolutePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nQt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9"];
      }
    }
    class sQt extends bDt {
      constructor(t) {
        super(), this.url = "", this.expiresAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sQt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerArtifactResponse|1 url 9|2 expires_at 9"];
      }
    }
    class iQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.absolutePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iQt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerArtifactBytesRequest|1 bc_id 9|2 absolute_path 9"];
      }
    }
    class oQt extends bDt {
      constructor(t) {
        super(), this.content = new Uint8Array(0), this.contentType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oQt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerArtifactBytesResponse|1 content 12|2 content_type 9"];
      }
    }
    class aQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aQt, t, r);
      }
      static $() {
        return ["ReadBinaryFileRequest|1 bc_id 9|2 path 9"];
      }
    }
    class uQt extends bDt {
      constructor(t) {
        super(), this.content = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uQt, t, r);
      }
      static $() {
        return ["ReadBinaryFileResponse|1 content 12"];
      }
    }
    class cQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.absolutePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cQt, t, r);
      }
      static $() {
        return ["StreamBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9"];
      }
    }
    class lQt extends bDt {
      constructor(t) {
        super(), this.contentChunk = new Uint8Array(0), this.contentType = "", this.totalSize = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lQt, t, r);
      }
      static $() {
        return ["StreamBackgroundComposerArtifactResponse|1 content_chunk 12|2 content_type 9|3 total_size 3"];
      }
    }
    class mQt extends bDt {
      constructor(t) {
        super(), this.artifactId = "", this.sourceBcId = "", this.sourceAbsolutePath = "", this.publicUrl = "", this.title = "", this.contentType = "", this.shareSource = "", this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mQt, t, r);
      }
      static $() {
        return ["BackgroundComposerSharedArtifact|1 artifact_id 9|2 source_bc_id 9|3 source_absolute_path 9|4 public_url 9|5 title 9|6 content_type 9|7 share_source 9|8 revoked_at_ms 3?|9 created_at_ms 3|10 updated_at_ms 3"];
      }
    }
    class dQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dQt, t, r);
      }
      static $() {
        return ["ListSharedBackgroundComposerArtifactsRequest|1 bc_id 9"];
      }
    }
    class fQt extends bDt {
      constructor(t) {
        super(), this.artifacts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fQt, t, r);
      }
      static $() {
        return ["ListSharedBackgroundComposerArtifactsResponse|1 artifacts #0*", mQt];
      }
    }
    class pQt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.absolutePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pQt, t, r);
      }
      static $() {
        return ["ShareBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9|3 title 9?"];
      }
    }
    class hQt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hQt, t, r);
      }
      static $() {
        return ["ShareBackgroundComposerArtifactResponse|1 artifact #0", mQt];
      }
    }
    class gQt extends bDt {
      constructor(t) {
        super(), this.artifactId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gQt, t, r);
      }
      static $() {
        return ["UnshareBackgroundComposerArtifactRequest|1 artifact_id 9"];
      }
    }
    class _Qt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Qt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Qt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Qt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Qt, t, r);
      }
      static $() {
        return ["UnshareBackgroundComposerArtifactResponse|1 artifact #0?", mQt];
      }
    }
    class yQt extends bDt {
      constructor(t) {
        super(), this.artifactId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yQt, t, r);
      }
      static $() {
        return ["GetPublicBackgroundComposerArtifactRequest|1 artifact_id 9"];
      }
    }
    class wQt extends bDt {
      constructor(t) {
        super(), this.url = "", this.contentType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wQt, t, r);
      }
      static $() {
        return ["GetPublicBackgroundComposerArtifactResponse|1 url 9|2 content_type 9|3 title 9?"];
      }
    }
    class JQt extends bDt {
      constructor(t) {
        super(), this.allowlist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JQt, t, r);
      }
      static $() {
        return ["BackgroundComposerUserEgressPolicy|1 allowlist 9*"];
      }
    }
    class SQt extends bDt {
      constructor(t) {
        super(), this.id = "", this.label = "", this.templateId = "", this.subagentType = "", this.enabled = !1, this.order = 0, this.executionMode = fFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SQt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SQt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SQt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SQt, t, r);
      }
      static $() {
        return ["BackgroundComposerQuickActionSubagentSlot|1 id 9|2 label 9|3 template_id 9|4 subagent_type 9|5 enabled 8|6 order 5|7 execution_mode #0", fFt];
      }
    }