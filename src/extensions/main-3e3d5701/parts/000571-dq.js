class dq extends R {
        constructor(e) {
          super(), this.teamNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dq, e, t);
        }
        static $() {
          return ["SmartAutoMemberTeamConflict|1 model #0|2 team_names 9*", uq];
        }
      }
      class pq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pq, e, t);
        }
        static $() {
          return ["GetTeamSmartAutoSettingsRequest|1 team_id 5"];
        }
      }
      class mq extends R {
        constructor(e) {
          super(), this.canEnable = !1, this.requiredModels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mq, e, t);
        }
        static $() {
          return ["GetTeamSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 required_models #1*|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?|7 imposed_model_policy #2", oq, uq, lq];
        }
      }
      class hq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hq, e, t);
        }
        static $() {
          return ["UpdateTeamSmartAutoSettingsRequest|1 team_id 5|2 settings #0|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?|6 imposed_model_policy #1", oq, lq];
        }
      }
      class fq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fq, e, t);
        }
        static $() {
          return ["UpdateTeamSmartAutoSettingsResponse"];
        }
      }
      class gq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gq, e, t);
        }
        static $() {
          return ["GetTeamPromptCachingSettingsRequest|1 team_id 5"];
        }
      }
      class yq extends R {
        constructor(e) {
          super(), this.claudeCacheTtl = Rr.UNSPECIFIED, this.canConfigure = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yq, e, t);
        }
        static $() {
          return ["GetTeamPromptCachingSettingsResponse|1 claude_cache_ttl #0|2 can_configure 8", Rr];
        }
      }
      class wq extends R {
        constructor(e) {
          super(), this.teamId = 0, this.claudeCacheTtl = Rr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wq, e, t);
        }
        static $() {
          return ["UpdateTeamPromptCachingSettingsRequest|1 team_id 5|2 claude_cache_ttl #0", Rr];
        }
      }
      class vq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vq, e, t);
        }
        static $() {
          return ["UpdateTeamPromptCachingSettingsResponse"];
        }
      }
      class _q extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_q, e, t);
        }
        static $() {
          return ["ResetTeamAgentRunModeToAutoReviewRequest|1 team_id 5"];
        }
      }
      class bq extends R {
        constructor(e) {
          super(), this.issuedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bq, e, t);
        }
        static $() {
          return ["ResetTeamAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
        }
      }
      class Sq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sq, e, t);
        }
        static $() {
          return ["GetUserSmartAutoSettingsRequest"];
        }
      }
      class kq extends R {
        constructor(e) {
          super(), this.canEnable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kq, e, t);
        }
        static $() {
          return ["GetUserSmartAutoSettingsResponse|1 settings #0|2 can_enable 8", oq];
        }
      }
      class xq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xq, e, t);
        }
        static $() {
          return ["UpdateUserSmartAutoSettingsRequest|1 settings #0", oq];
        }
      }
      class Eq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eq, e, t);
        }
        static $() {
          return ["UpdateUserSmartAutoSettingsResponse|1 settings #0", oq];
        }
      }
      class Iq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iq, e, t);
        }
        static $() {
          return ["GetTeamSharedCanvasSettingsRequest|1 team_id 5"];
        }
      }
      class Tq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tq, e, t);
        }
        static $() {
          return ["GetTeamSharedCanvasSettingsResponse|1 settings #0", dv];
        }
      }
      class Cq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cq, e, t);
        }
        static $() {
          return ["UpdateTeamSharedCanvasSettingsRequest|1 team_id 5|2 settings #0", dv];
        }
      }
      class Pq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pq, e, t);
        }
        static $() {
          return ["UpdateTeamSharedCanvasSettingsResponse"];
        }
      }
      class Aq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Aq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Aq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Aq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Aq, e, t);
        }
        static $() {
          return ["GetTeamProjectsSettingsRequest|1 team_id 5"];
        }
      }
      class Rq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rq, e, t);
        }
        static $() {
          return ["GetTeamProjectsSettingsResponse|1 settings #0", hv];
        }
      }
      class Mq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mq, e, t);
        }
        static $() {
          return ["UpdateTeamProjectsSettingsRequest|1 team_id 5|2 settings #0", hv];
        }
      }
      class Jq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jq, e, t);
        }
        static $() {
          return ["UpdateTeamProjectsSettingsResponse"];
        }
      }
      class Oq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oq, e, t);
        }
        static $() {
          return ["GetTeamPublicProfileSettingsRequest|1 team_id 5"];
        }
      }
      class Bq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bq, e, t);
        }
        static $() {
          return ["GetTeamPublicProfileSettingsResponse|1 settings #0", pv];
        }
      }
      class Dq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dq, e, t);
        }
        static $() {
          return ["UpdateTeamPublicProfileSettingsRequest|1 team_id 5|2 settings #0", pv];
        }
      }
      class qq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qq, e, t);
        }
        static $() {
          return ["UpdateTeamPublicProfileSettingsResponse"];
        }
      }
      class Nq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nq, e, t);
        }
        static $() {
          return ["GetTeamBackgroundAgentSettingsRequest|1 team_id 5"];
        }
      }
      class Fq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fq, e, t);
        }
        static $() {
          return ["GetTeamBackgroundAgentSettingsResponse|1 settings #0", zw];
        }
      }
      class Uq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uq, e, t);
        }
        static $() {
          return ["UpdateTeamBackgroundAgentSettingsRequest|1 team_id 5|2 settings #0", zw];
        }
      }
      class Lq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lq, e, t);
        }
        static $() {
          return ["UpdateTeamBackgroundAgentSettingsResponse"];
        }
      }
      class $q extends R {
        constructor(e) {
          super(), this.id = "", this.teamId = 0, this.targetType = "", this.targetScope = "", this.thresholdCents = 0, this.notificationMode = "", this.enabled = !1, this.createdAt = n.protoInt64.zero, this.notifyAdminUserIds = [], this.notificationChannels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($q, e, t);
        }
        static $() {
          return ["UsageAlert|1 id 9|2 team_id 5|3 target_type 9|4 target_scope 9|5 threshold_cents 5|6 notification_mode 9|7 enabled 8|8 created_at 3|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 group_id 5?|13 group_name 9?|14 threshold_type 9?|15 threshold_bps 5?|16 resource_threshold_id 9?|17 resource_threshold_cents 5?|18 resource_threshold_level 9?|19 notification_channels 9*|20 spend_bucket 9?"];
        }
      }
      class jq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jq, e, t);
        }
        static $() {
          return ["ListUsageAlertsRequest|1 team_id 5"];
        }
      }
      class Gq extends R {
        constructor(e) {
          super(), this.alerts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gq, e, t);
        }
        static $() {
          return ["ListUsageAlertsResponse|1 alerts #0*", $q];
        }
      }
      class zq extends R {
        constructor(e) {
          super(), this.teamId = 0, this.targetType = "", this.targetScope = "", this.thresholdCents = [], this.notificationMode = "", this.notifyAdminUserIds = [], this.thresholdBps = [], this.notificationChannels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zq, e, t);
        }
        static $() {
          return ["CreateUsageAlertsRequest|1 team_id 5|2 target_type 9|3 target_scope 9|4 threshold_cents 5*|5 notification_mode 9|6 notify_all_admins 8?|7 notify_admin_user_ids 5*|8 notify_member 8?|9 group_id 5?|10 threshold_type 9?|11 threshold_bps 5*|12 resource_threshold_cents 5?|13 resource_threshold_id 9?|14 resource_threshold_level 9?|15 notification_channels 9*|16 spend_bucket 9?"];
        }
      }
      class Wq extends R {
        constructor(e) {
          super(), this.createdAlerts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wq, e, t);
        }
        static $() {
          return ["CreateUsageAlertsResponse|1 created_alerts #0*", $q];
        }
      }
      class Hq extends R {
        constructor(e) {
          super(), this.teamId = 0, this.alertIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hq, e, t);
        }
        static $() {
          return ["DeleteUsageAlertsRequest|1 team_id 5|2 alert_ids 9*"];
        }
      }
      class Kq extends R {
        constructor(e) {
          super(), this.deletedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kq, e, t);
        }
        static $() {
          return ["DeleteUsageAlertsResponse|1 deleted_count 5"];
        }
      }
      class Vq extends R {
        constructor(e) {
          super(), this.teamId = 0, this.alertIds = [], this.notificationMode = "", this.notifyAdminUserIds = [], this.notificationChannels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vq, e, t);
        }
        static $() {
          return ["UpdateUsageAlertsRequest|1 team_id 5|2 alert_ids 9*|3 notification_mode 9|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?|7 notification_channels 9*"];
        }
      }
      class Yq extends R {
        constructor(e) {
          super(), this.updatedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yq, e, t);
        }
        static $() {
          return ["UpdateUsageAlertsResponse|1 updated_count 5"];
        }
      }
      class Qq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qq, e, t);
        }
        static $() {
          return ["RequestIndividualLimitsOptOutRequest"];
        }
      }
      class Xq extends R {
        constructor(e) {
          super(), this.teamResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xq, e, t);
        }
        static $() {
          return ["RequestIndividualLimitsOptOutResponse|1 team_results #0*", Zq];
        }
      }
      class Zq extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.outcome = Mr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zq, e, t);
        }
        static $() {
          return ["IndividualLimitsOptOutTeamResult|1 team_id 5|2 team_name 9|3 outcome #0", Mr];
        }
      }
      class eN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListSlackConversationsRequest|1 search 9?|2 include_private 8?|3 skip_cache 8?|4 allow_partial 8?"];
        }
      }
      class tN extends R {
        constructor(e) {
          super(), this.conversations = [], this.hasSlackAuth = !1, this.isPartial = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListSlackConversationsResponse|1 conversations #0*|2 has_slack_auth 8|3 is_partial 8", aN];
        }
      }
      class rN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListMicrosoftTeamsChannelsRequest|1 search 9?"];
        }
      }
      class nN extends R {
        constructor(e) {
          super(), this.channels = [], this.hasMicrosoftTeamsAuth = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListMicrosoftTeamsChannelsResponse|1 channels #0*|2 has_microsoft_teams_auth 8", sN];
        }
      }
      class sN extends R {
        constructor(e) {
          super(), this.tenantId = "", this.teamId = "", this.teamDisplayName = "", this.channelId = "", this.displayName = "", n.proto3.util.initPartial(e, this);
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
          return ["MicrosoftTeamsChannel|1 tenant_id 9|2 team_id 9|3 team_display_name 9|4 channel_id 9|5 display_name 9|6 description 9?"];
        }
      }
      class oN extends R {
        constructor(e) {
          super(), this.conversationIds = [], n.proto3.util.initPartial(e, this);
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
          return ["GetSlackConversationsByIdsRequest|1 conversation_ids 9*"];
        }
      }
      class iN extends R {
        constructor(e) {
          super(), this.conversations = [], n.proto3.util.initPartial(e, this);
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
          return ["GetSlackConversationsByIdsResponse|1 conversations #0*", aN];
        }
      }
      class aN extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.type = Jr.UNSPECIFIED, this.isPrivate = !1, n.proto3.util.initPartial(e, this);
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
          return ["SlackConversation|1 id 9|2 name 9|3 type #0|4 is_private 8|5 is_bot_in_channel 8?", Jr];
        }
      }
      class cN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SendDownloadEmailRequest"];
        }
      }
      class lN extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["SendDownloadEmailResponse|1 success 8"];
        }
      }
      class uN extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.displayName = "", this.isUserOwned = !1, this.isVerified = !1, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["Publisher|1 id 3|2 name 9|3 display_name 9|4 description 9?|5 owner_user_id 5?|6 owner_team_id 5?|15 is_user_owned 8|7 is_verified 8|8 verified_at 3?|9 verified_domain 9?|10 logo_url 9?|11 website_url 9?|12 support_url 9?|13 created_at 3|14 updated_at 3"];
        }
      }
      class dN extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.directoryGroupIds = [], n.proto3.util.initPartial(e, this);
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
          return ["MarketplaceRequiredPluginInstall|1 plugin_id 3|2 directory_group_ids 3*"];
        }
      }
      class pN extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.gitUrl = "", this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.requiredPluginInstalls = [], this.autoReindex = !1, this.isDefault = !1, this.allowUserPublish = !1, n.proto3.util.initPartial(e, this);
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
          return ["Marketplace|1 id 3|2 name 9|3 display_name 9?|4 description 9?|5 git_url 9|6 git_ref 9?|7 user_id 5?|8 team_id 5?|9 logo_url 9?|10 created_at 3|11 updated_at 3|12 last_indexed_at 3?|13 last_indexed_commit_sha 9?|14 team_config #0?|15 required_plugin_installs #1*|16 auto_reindex 8|17 distribution_git_url 9?|18 is_default 8|19 allow_user_publish 8", OU, dN];
        }
      }