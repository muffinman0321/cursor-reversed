class fD extends T {
        constructor(e) {
          super(), this.teamId = 0, this.claudeCacheTtl = Tr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fD, e, t);
        }
        static $() {
          return ["UpdateTeamPromptCachingSettingsRequest|1 team_id 5|2 claude_cache_ttl #0", Tr];
        }
      }
      class gD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gD, e, t);
        }
        static $() {
          return ["UpdateTeamPromptCachingSettingsResponse"];
        }
      }
      class yD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yD, e, t);
        }
        static $() {
          return ["ResetTeamAgentRunModeToAutoReviewRequest|1 team_id 5"];
        }
      }
      class wD extends T {
        constructor(e) {
          super(), this.issuedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wD, e, t);
        }
        static $() {
          return ["ResetTeamAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
        }
      }
      class vD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vD, e, t);
        }
        static $() {
          return ["GetUserSmartAutoSettingsRequest"];
        }
      }
      class _D extends T {
        constructor(e) {
          super(), this.canEnable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_D, e, t);
        }
        static $() {
          return ["GetUserSmartAutoSettingsResponse|1 settings #0|2 can_enable 8", rD];
        }
      }
      class bD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bD, e, t);
        }
        static $() {
          return ["UpdateUserSmartAutoSettingsRequest|1 settings #0", rD];
        }
      }
      class SD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SD, e, t);
        }
        static $() {
          return ["UpdateUserSmartAutoSettingsResponse|1 settings #0", rD];
        }
      }
      class kD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kD, e, t);
        }
        static $() {
          return ["GetTeamSharedCanvasSettingsRequest|1 team_id 5"];
        }
      }
      class ID extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ID().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ID().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ID().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ID, e, t);
        }
        static $() {
          return ["GetTeamSharedCanvasSettingsResponse|1 settings #0", cv];
        }
      }
      class xD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xD, e, t);
        }
        static $() {
          return ["UpdateTeamSharedCanvasSettingsRequest|1 team_id 5|2 settings #0", cv];
        }
      }
      class ED extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ED().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ED().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ED().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ED, e, t);
        }
        static $() {
          return ["UpdateTeamSharedCanvasSettingsResponse"];
        }
      }
      class CD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CD, e, t);
        }
        static $() {
          return ["GetTeamProjectsSettingsRequest|1 team_id 5"];
        }
      }
      class TD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TD, e, t);
        }
        static $() {
          return ["GetTeamProjectsSettingsResponse|1 settings #0", dv];
        }
      }
      class PD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PD, e, t);
        }
        static $() {
          return ["UpdateTeamProjectsSettingsRequest|1 team_id 5|2 settings #0", dv];
        }
      }
      class AD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AD, e, t);
        }
        static $() {
          return ["UpdateTeamProjectsSettingsResponse"];
        }
      }
      class JD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JD, e, t);
        }
        static $() {
          return ["GetTeamPublicProfileSettingsRequest|1 team_id 5"];
        }
      }
      class RD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RD, e, t);
        }
        static $() {
          return ["GetTeamPublicProfileSettingsResponse|1 settings #0", lv];
        }
      }
      class BD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BD, e, t);
        }
        static $() {
          return ["UpdateTeamPublicProfileSettingsRequest|1 team_id 5|2 settings #0", lv];
        }
      }
      class MD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MD, e, t);
        }
        static $() {
          return ["UpdateTeamPublicProfileSettingsResponse"];
        }
      }
      class qD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qD, e, t);
        }
        static $() {
          return ["GetTeamBackgroundAgentSettingsRequest|1 team_id 5"];
        }
      }
      class OD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OD, e, t);
        }
        static $() {
          return ["GetTeamBackgroundAgentSettingsResponse|1 settings #0", Lw];
        }
      }
      class DD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DD, e, t);
        }
        static $() {
          return ["UpdateTeamBackgroundAgentSettingsRequest|1 team_id 5|2 settings #0", Lw];
        }
      }
      class ND extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ND().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ND().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ND().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ND, e, t);
        }
        static $() {
          return ["UpdateTeamBackgroundAgentSettingsResponse"];
        }
      }
      class UD extends T {
        constructor(e) {
          super(), this.id = "", this.teamId = 0, this.targetType = "", this.targetScope = "", this.thresholdCents = 0, this.notificationMode = "", this.enabled = !1, this.createdAt = n.protoInt64.zero, this.notifyAdminUserIds = [], this.notificationChannels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UD, e, t);
        }
        static $() {
          return ["UsageAlert|1 id 9|2 team_id 5|3 target_type 9|4 target_scope 9|5 threshold_cents 5|6 notification_mode 9|7 enabled 8|8 created_at 3|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 group_id 5?|13 group_name 9?|14 threshold_type 9?|15 threshold_bps 5?|16 resource_threshold_id 9?|17 resource_threshold_cents 5?|18 resource_threshold_level 9?|19 notification_channels 9*|20 spend_bucket 9?"];
        }
      }
      class FD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FD, e, t);
        }
        static $() {
          return ["ListUsageAlertsRequest|1 team_id 5"];
        }
      }
      class $D extends T {
        constructor(e) {
          super(), this.alerts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($D, e, t);
        }
        static $() {
          return ["ListUsageAlertsResponse|1 alerts #0*", UD];
        }
      }
      class LD extends T {
        constructor(e) {
          super(), this.teamId = 0, this.targetType = "", this.targetScope = "", this.thresholdCents = [], this.notificationMode = "", this.notifyAdminUserIds = [], this.thresholdBps = [], this.notificationChannels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LD, e, t);
        }
        static $() {
          return ["CreateUsageAlertsRequest|1 team_id 5|2 target_type 9|3 target_scope 9|4 threshold_cents 5*|5 notification_mode 9|6 notify_all_admins 8?|7 notify_admin_user_ids 5*|8 notify_member 8?|9 group_id 5?|10 threshold_type 9?|11 threshold_bps 5*|12 resource_threshold_cents 5?|13 resource_threshold_id 9?|14 resource_threshold_level 9?|15 notification_channels 9*|16 spend_bucket 9?"];
        }
      }
      class jD extends T {
        constructor(e) {
          super(), this.createdAlerts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jD, e, t);
        }
        static $() {
          return ["CreateUsageAlertsResponse|1 created_alerts #0*", UD];
        }
      }
      class GD extends T {
        constructor(e) {
          super(), this.teamId = 0, this.alertIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GD, e, t);
        }
        static $() {
          return ["DeleteUsageAlertsRequest|1 team_id 5|2 alert_ids 9*"];
        }
      }
      class zD extends T {
        constructor(e) {
          super(), this.deletedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zD, e, t);
        }
        static $() {
          return ["DeleteUsageAlertsResponse|1 deleted_count 5"];
        }
      }
      class HD extends T {
        constructor(e) {
          super(), this.teamId = 0, this.alertIds = [], this.notificationMode = "", this.notifyAdminUserIds = [], this.notificationChannels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HD, e, t);
        }
        static $() {
          return ["UpdateUsageAlertsRequest|1 team_id 5|2 alert_ids 9*|3 notification_mode 9|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?|7 notification_channels 9*"];
        }
      }
      class WD extends T {
        constructor(e) {
          super(), this.updatedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WD, e, t);
        }
        static $() {
          return ["UpdateUsageAlertsResponse|1 updated_count 5"];
        }
      }
      class KD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KD, e, t);
        }
        static $() {
          return ["RequestIndividualLimitsOptOutRequest"];
        }
      }
      class VD extends T {
        constructor(e) {
          super(), this.teamResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VD, e, t);
        }
        static $() {
          return ["RequestIndividualLimitsOptOutResponse|1 team_results #0*", YD];
        }
      }
      class YD extends T {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.outcome = Pr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YD, e, t);
        }
        static $() {
          return ["IndividualLimitsOptOutTeamResult|1 team_id 5|2 team_name 9|3 outcome #0", Pr];
        }
      }
      class ZD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZD, e, t);
        }
        static $() {
          return ["ListSlackConversationsRequest|1 search 9?|2 include_private 8?|3 skip_cache 8?|4 allow_partial 8?"];
        }
      }
      class QD extends T {
        constructor(e) {
          super(), this.conversations = [], this.hasSlackAuth = !1, this.isPartial = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QD, e, t);
        }
        static $() {
          return ["ListSlackConversationsResponse|1 conversations #0*|2 has_slack_auth 8|3 is_partial 8", sN];
        }
      }
      class XD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XD, e, t);
        }
        static $() {
          return ["ListMicrosoftTeamsChannelsRequest|1 search 9?"];
        }
      }
      class eN extends T {
        constructor(e) {
          super(), this.channels = [], this.hasMicrosoftTeamsAuth = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eN, e, t);
        }
        static $() {
          return ["ListMicrosoftTeamsChannelsResponse|1 channels #0*|2 has_microsoft_teams_auth 8", tN];
        }
      }
      class tN extends T {
        constructor(e) {
          super(), this.tenantId = "", this.teamId = "", this.teamDisplayName = "", this.channelId = "", this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tN, e, t);
        }
        static $() {
          return ["MicrosoftTeamsChannel|1 tenant_id 9|2 team_id 9|3 team_display_name 9|4 channel_id 9|5 display_name 9|6 description 9?"];
        }
      }
      class rN extends T {
        constructor(e) {
          super(), this.conversationIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rN, e, t);
        }
        static $() {
          return ["GetSlackConversationsByIdsRequest|1 conversation_ids 9*"];
        }
      }
      class nN extends T {
        constructor(e) {
          super(), this.conversations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nN, e, t);
        }
        static $() {
          return ["GetSlackConversationsByIdsResponse|1 conversations #0*", sN];
        }
      }
      class sN extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", this.type = Ar.UNSPECIFIED, this.isPrivate = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sN, e, t);
        }
        static $() {
          return ["SlackConversation|1 id 9|2 name 9|3 type #0|4 is_private 8|5 is_bot_in_channel 8?", Ar];
        }
      }
      class oN extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oN, e, t);
        }
        static $() {
          return ["SendDownloadEmailRequest"];
        }
      }
      class iN extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iN, e, t);
        }
        static $() {
          return ["SendDownloadEmailResponse|1 success 8"];
        }
      }
      class aN extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.displayName = "", this.isUserOwned = !1, this.isVerified = !1, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aN, e, t);
        }
        static $() {
          return ["Publisher|1 id 3|2 name 9|3 display_name 9|4 description 9?|5 owner_user_id 5?|6 owner_team_id 5?|15 is_user_owned 8|7 is_verified 8|8 verified_at 3?|9 verified_domain 9?|10 logo_url 9?|11 website_url 9?|12 support_url 9?|13 created_at 3|14 updated_at 3"];
        }
      }
      class cN extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.directoryGroupIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cN, e, t);
        }
        static $() {
          return ["MarketplaceRequiredPluginInstall|1 plugin_id 3|2 directory_group_ids 3*"];
        }
      }
      class lN extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.gitUrl = "", this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.requiredPluginInstalls = [], this.autoReindex = !1, this.isDefault = !1, this.allowUserPublish = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lN, e, t);
        }
        static $() {
          return ["Marketplace|1 id 3|2 name 9|3 display_name 9?|4 description 9?|5 git_url 9|6 git_ref 9?|7 user_id 5?|8 team_id 5?|9 logo_url 9?|10 created_at 3|11 updated_at 3|12 last_indexed_at 3?|13 last_indexed_commit_sha 9?|14 team_config #0?|15 required_plugin_installs #1*|16 auto_reindex 8|17 distribution_git_url 9?|18 is_default 8|19 allow_user_publish 8", JF, cN];
        }
      }
      class uN extends T {
        constructor(e) {
          super(), this.name = "", this.environments = [], this.disabledEnvironments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uN, e, t);
        }
        static $() {
          return ["SkillDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?|5 environments 9*|6 disabled_environments 9*|7 custom_mode #0?|8 display_name 9?|9 icon 9?|10 color 9?|11 content 9?", x.o7L];
        }
      }
      class dN extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dN, e, t);
        }
        static $() {
          return ["SubagentDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class pN extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pN, e, t);
        }
        static $() {
          return ["HookDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class mN extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mN, e, t);
        }
        static $() {
          return ["RuleDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class hN extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hN, e, t);
        }
        static $() {
          return ["McpDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class fN extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fN, e, t);
        }
        static $() {
          return ["CommandDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }