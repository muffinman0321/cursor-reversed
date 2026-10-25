class _Rt extends $2 {
      constructor(t) {
        super(), this.modelId = "", this.displayName = "", this.severity = M8.UNSPECIFIED, this.blocked = !1, this.mcid = "", this.routerGranted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Rt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Rt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Rt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Rt, t, r);
      }
      static $() {
        return ["SmartAutoRequiredModel|1 model_id 9|2 display_name 9|3 severity #0|4 blocked 8|5 mcid 9|6 router_granted 8", M8];
      }
    }
    class yRt extends $2 {
      constructor(t) {
        super(), this.teamNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yRt, t, r);
      }
      static $() {
        return ["SmartAutoMemberTeamConflict|1 model #0|2 team_names 9*", _Rt];
      }
    }
    class wRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wRt, t, r);
      }
      static $() {
        return ["GetTeamSmartAutoSettingsRequest|1 team_id 5"];
      }
    }
    class JRt extends $2 {
      constructor(t) {
        super(), this.canEnable = !1, this.requiredModels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JRt, t, r);
      }
      static $() {
        return ["GetTeamSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 required_models #1*|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?|7 imposed_model_policy #2", dRt, _Rt, gRt];
      }
    }
    class SRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SRt, t, r);
      }
      static $() {
        return ["UpdateTeamSmartAutoSettingsRequest|1 team_id 5|2 settings #0|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?|6 imposed_model_policy #1", dRt, gRt];
      }
    }
    class BRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BRt, t, r);
      }
      static $() {
        return ["UpdateTeamSmartAutoSettingsResponse"];
      }
    }
    class qRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qRt, t, r);
      }
      static $() {
        return ["GetTeamPromptCachingSettingsRequest|1 team_id 5"];
      }
    }
    class bRt extends $2 {
      constructor(t) {
        super(), this.claudeCacheTtl = $8.UNSPECIFIED, this.canConfigure = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bRt, t, r);
      }
      static $() {
        return ["GetTeamPromptCachingSettingsResponse|1 claude_cache_ttl #0|2 can_configure 8", $8];
      }
    }
    class vRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.claudeCacheTtl = $8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vRt, t, r);
      }
      static $() {
        return ["UpdateTeamPromptCachingSettingsRequest|1 team_id 5|2 claude_cache_ttl #0", $8];
      }
    }
    class kRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kRt, t, r);
      }
      static $() {
        return ["UpdateTeamPromptCachingSettingsResponse"];
      }
    }
    class PRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PRt, t, r);
      }
      static $() {
        return ["ResetTeamAgentRunModeToAutoReviewRequest|1 team_id 5"];
      }
    }
    class IRt extends $2 {
      constructor(t) {
        super(), this.issuedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IRt, t, r);
      }
      static $() {
        return ["ResetTeamAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
      }
    }
    class TRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TRt, t, r);
      }
      static $() {
        return ["GetUserSmartAutoSettingsRequest"];
      }
    }
    class xRt extends $2 {
      constructor(t) {
        super(), this.canEnable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xRt, t, r);
      }
      static $() {
        return ["GetUserSmartAutoSettingsResponse|1 settings #0|2 can_enable 8", dRt];
      }
    }
    class ERt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ERt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ERt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ERt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ERt, t, r);
      }
      static $() {
        return ["UpdateUserSmartAutoSettingsRequest|1 settings #0", dRt];
      }
    }
    class RRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RRt, t, r);
      }
      static $() {
        return ["UpdateUserSmartAutoSettingsResponse|1 settings #0", dRt];
      }
    }
    class CRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CRt, t, r);
      }
      static $() {
        return ["GetTeamSharedCanvasSettingsRequest|1 team_id 5"];
      }
    }
    class URt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new URt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new URt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new URt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(URt, t, r);
      }
      static $() {
        return ["GetTeamSharedCanvasSettingsResponse|1 settings #0", ypt];
      }
    }
    class ARt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ARt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ARt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ARt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ARt, t, r);
      }
      static $() {
        return ["UpdateTeamSharedCanvasSettingsRequest|1 team_id 5|2 settings #0", ypt];
      }
    }
    class ORt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ORt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ORt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ORt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ORt, t, r);
      }
      static $() {
        return ["UpdateTeamSharedCanvasSettingsResponse"];
      }
    }
    class NRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NRt, t, r);
      }
      static $() {
        return ["GetTeamProjectsSettingsRequest|1 team_id 5"];
      }
    }
    class MRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MRt, t, r);
      }
      static $() {
        return ["GetTeamProjectsSettingsResponse|1 settings #0", Spt];
      }
    }
    class $Rt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Rt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Rt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Rt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Rt, t, r);
      }
      static $() {
        return ["UpdateTeamProjectsSettingsRequest|1 team_id 5|2 settings #0", Spt];
      }
    }
    class DRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DRt, t, r);
      }
      static $() {
        return ["UpdateTeamProjectsSettingsResponse"];
      }
    }
    class FRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FRt, t, r);
      }
      static $() {
        return ["GetTeamPublicProfileSettingsRequest|1 team_id 5"];
      }
    }
    class LRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LRt, t, r);
      }
      static $() {
        return ["GetTeamPublicProfileSettingsResponse|1 settings #0", wpt];
      }
    }
    class GRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GRt, t, r);
      }
      static $() {
        return ["UpdateTeamPublicProfileSettingsRequest|1 team_id 5|2 settings #0", wpt];
      }
    }
    class zRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zRt, t, r);
      }
      static $() {
        return ["UpdateTeamPublicProfileSettingsResponse"];
      }
    }
    class KRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KRt, t, r);
      }
      static $() {
        return ["GetTeamBackgroundAgentSettingsRequest|1 team_id 5"];
      }
    }
    class jRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jRt, t, r);
      }
      static $() {
        return ["GetTeamBackgroundAgentSettingsResponse|1 settings #0", Xft];
      }
    }
    class VRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VRt, t, r);
      }
      static $() {
        return ["UpdateTeamBackgroundAgentSettingsRequest|1 team_id 5|2 settings #0", Xft];
      }
    }
    class HRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HRt, t, r);
      }
      static $() {
        return ["UpdateTeamBackgroundAgentSettingsResponse"];
      }
    }
    class WRt extends $2 {
      constructor(t) {
        super(), this.id = "", this.teamId = 0, this.targetType = "", this.targetScope = "", this.thresholdCents = 0, this.notificationMode = "", this.enabled = !1, this.createdAt = a.protoInt64.zero, this.notifyAdminUserIds = [], this.notificationChannels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WRt, t, r);
      }
      static $() {
        return ["UsageAlert|1 id 9|2 team_id 5|3 target_type 9|4 target_scope 9|5 threshold_cents 5|6 notification_mode 9|7 enabled 8|8 created_at 3|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 group_id 5?|13 group_name 9?|14 threshold_type 9?|15 threshold_bps 5?|16 resource_threshold_id 9?|17 resource_threshold_cents 5?|18 resource_threshold_level 9?|19 notification_channels 9*|20 spend_bucket 9?"];
      }
    }
    class QRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QRt, t, r);
      }
      static $() {
        return ["ListUsageAlertsRequest|1 team_id 5"];
      }
    }
    class YRt extends $2 {
      constructor(t) {
        super(), this.alerts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YRt, t, r);
      }
      static $() {
        return ["ListUsageAlertsResponse|1 alerts #0*", WRt];
      }
    }
    class XRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.targetType = "", this.targetScope = "", this.thresholdCents = [], this.notificationMode = "", this.notifyAdminUserIds = [], this.thresholdBps = [], this.notificationChannels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XRt, t, r);
      }
      static $() {
        return ["CreateUsageAlertsRequest|1 team_id 5|2 target_type 9|3 target_scope 9|4 threshold_cents 5*|5 notification_mode 9|6 notify_all_admins 8?|7 notify_admin_user_ids 5*|8 notify_member 8?|9 group_id 5?|10 threshold_type 9?|11 threshold_bps 5*|12 resource_threshold_cents 5?|13 resource_threshold_id 9?|14 resource_threshold_level 9?|15 notification_channels 9*|16 spend_bucket 9?"];
      }
    }
    class ZRt extends $2 {
      constructor(t) {
        super(), this.createdAlerts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZRt, t, r);
      }
      static $() {
        return ["CreateUsageAlertsResponse|1 created_alerts #0*", WRt];
      }
    }
    class tCt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.alertIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tCt, t, r);
      }
      static $() {
        return ["DeleteUsageAlertsRequest|1 team_id 5|2 alert_ids 9*"];
      }
    }
    class rCt extends $2 {
      constructor(t) {
        super(), this.deletedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rCt, t, r);
      }
      static $() {
        return ["DeleteUsageAlertsResponse|1 deleted_count 5"];
      }
    }
    class eCt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.alertIds = [], this.notificationMode = "", this.notifyAdminUserIds = [], this.notificationChannels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eCt, t, r);
      }
      static $() {
        return ["UpdateUsageAlertsRequest|1 team_id 5|2 alert_ids 9*|3 notification_mode 9|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?|7 notification_channels 9*"];
      }
    }
    class nCt extends $2 {
      constructor(t) {
        super(), this.updatedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nCt, t, r);
      }
      static $() {
        return ["UpdateUsageAlertsResponse|1 updated_count 5"];
      }
    }
    class sCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sCt, t, r);
      }
      static $() {
        return ["RequestIndividualLimitsOptOutRequest"];
      }
    }
    class iCt extends $2 {
      constructor(t) {
        super(), this.teamResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iCt, t, r);
      }
      static $() {
        return ["RequestIndividualLimitsOptOutResponse|1 team_results #0*", oCt];
      }
    }
    class oCt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.outcome = D8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oCt, t, r);
      }
      static $() {
        return ["IndividualLimitsOptOutTeamResult|1 team_id 5|2 team_name 9|3 outcome #0", D8];
      }
    }
    class aCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aCt, t, r);
      }
      static $() {
        return ["ListSlackConversationsRequest|1 search 9?|2 include_private 8?|3 skip_cache 8?|4 allow_partial 8?"];
      }
    }
    class uCt extends $2 {
      constructor(t) {
        super(), this.conversations = [], this.hasSlackAuth = !1, this.isPartial = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uCt, t, r);
      }
      static $() {
        return ["ListSlackConversationsResponse|1 conversations #0*|2 has_slack_auth 8|3 is_partial 8", pCt];
      }
    }
    class cCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cCt, t, r);
      }
      static $() {
        return ["ListMicrosoftTeamsChannelsRequest|1 search 9?"];
      }
    }
    class lCt extends $2 {
      constructor(t) {
        super(), this.channels = [], this.hasMicrosoftTeamsAuth = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lCt, t, r);
      }
      static $() {
        return ["ListMicrosoftTeamsChannelsResponse|1 channels #0*|2 has_microsoft_teams_auth 8", mCt];
      }
    }
    class mCt extends $2 {
      constructor(t) {
        super(), this.tenantId = "", this.teamId = "", this.teamDisplayName = "", this.channelId = "", this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mCt, t, r);
      }
      static $() {
        return ["MicrosoftTeamsChannel|1 tenant_id 9|2 team_id 9|3 team_display_name 9|4 channel_id 9|5 display_name 9|6 description 9?"];
      }
    }
    class dCt extends $2 {
      constructor(t) {
        super(), this.conversationIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dCt, t, r);
      }
      static $() {
        return ["GetSlackConversationsByIdsRequest|1 conversation_ids 9*"];
      }
    }
    class fCt extends $2 {
      constructor(t) {
        super(), this.conversations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fCt, t, r);
      }
      static $() {
        return ["GetSlackConversationsByIdsResponse|1 conversations #0*", pCt];
      }
    }
    class pCt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.type = F8.UNSPECIFIED, this.isPrivate = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pCt, t, r);
      }
      static $() {
        return ["SlackConversation|1 id 9|2 name 9|3 type #0|4 is_private 8|5 is_bot_in_channel 8?", F8];
      }
    }
    class hCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hCt, t, r);
      }
      static $() {
        return ["SendDownloadEmailRequest"];
      }
    }
    class gCt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gCt, t, r);
      }
      static $() {
        return ["SendDownloadEmailResponse|1 success 8"];
      }
    }
    class _Ct extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.name = "", this.displayName = "", this.isUserOwned = !1, this.isVerified = !1, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Ct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Ct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Ct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Ct, t, r);
      }
      static $() {
        return ["Publisher|1 id 3|2 name 9|3 display_name 9|4 description 9?|5 owner_user_id 5?|6 owner_team_id 5?|15 is_user_owned 8|7 is_verified 8|8 verified_at 3?|9 verified_domain 9?|10 logo_url 9?|11 website_url 9?|12 support_url 9?|13 created_at 3|14 updated_at 3"];
      }
    }
    class yCt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.directoryGroupIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yCt, t, r);
      }
      static $() {
        return ["MarketplaceRequiredPluginInstall|1 plugin_id 3|2 directory_group_ids 3*"];
      }
    }
    class wCt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.name = "", this.gitUrl = "", this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.requiredPluginInstalls = [], this.autoReindex = !1, this.isDefault = !1, this.allowUserPublish = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wCt, t, r);
      }
      static $() {
        return ["Marketplace|1 id 3|2 name 9|3 display_name 9?|4 description 9?|5 git_url 9|6 git_ref 9?|7 user_id 5?|8 team_id 5?|9 logo_url 9?|10 created_at 3|11 updated_at 3|12 last_indexed_at 3?|13 last_indexed_commit_sha 9?|14 team_config #0?|15 required_plugin_installs #1*|16 auto_reindex 8|17 distribution_git_url 9?|18 is_default 8|19 allow_user_publish 8", FAt, yCt];
      }
    }
    class JCt extends $2 {
      constructor(t) {
        super(), this.name = "", this.environments = [], this.disabledEnvironments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JCt, t, r);
      }
      static $() {
        return ["SkillDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?|5 environments 9*|6 disabled_environments 9*|7 custom_mode #0?|8 display_name 9?|9 icon 9?|10 color 9?|11 content 9?", ib];
      }
    }