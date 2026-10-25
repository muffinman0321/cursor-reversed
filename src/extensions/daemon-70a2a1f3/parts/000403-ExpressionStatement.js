GetUserSmartAutoSettingsResponse = class _GetUserSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canEnable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["GetUserSmartAutoSettingsResponse|1 settings #0|2 can_enable 8", SmartAutoSettings];
      }
    };
    UpdateUserSmartAutoSettingsRequest = class _UpdateUserSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateUserSmartAutoSettingsRequest|1 settings #0", SmartAutoSettings];
      }
    };
    UpdateUserSmartAutoSettingsResponse = class _UpdateUserSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateUserSmartAutoSettingsResponse|1 settings #0", SmartAutoSettings];
      }
    };
    GetTeamSharedCanvasSettingsRequest = class _GetTeamSharedCanvasSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSharedCanvasSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSharedCanvasSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSharedCanvasSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSharedCanvasSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSharedCanvasSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamSharedCanvasSettingsResponse = class _GetTeamSharedCanvasSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSharedCanvasSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSharedCanvasSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSharedCanvasSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSharedCanvasSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSharedCanvasSettingsResponse|1 settings #0", SharedCanvasSettings];
      }
    };
    UpdateTeamSharedCanvasSettingsRequest = class _UpdateTeamSharedCanvasSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSharedCanvasSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSharedCanvasSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSharedCanvasSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSharedCanvasSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSharedCanvasSettingsRequest|1 team_id 5|2 settings #0", SharedCanvasSettings];
      }
    };
    UpdateTeamSharedCanvasSettingsResponse = class _UpdateTeamSharedCanvasSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSharedCanvasSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSharedCanvasSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSharedCanvasSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSharedCanvasSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSharedCanvasSettingsResponse"];
      }
    };
    GetTeamProjectsSettingsRequest = class _GetTeamProjectsSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamProjectsSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamProjectsSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamProjectsSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamProjectsSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamProjectsSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamProjectsSettingsResponse = class _GetTeamProjectsSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamProjectsSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamProjectsSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamProjectsSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamProjectsSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamProjectsSettingsResponse|1 settings #0", ProjectsSettings];
      }
    };
    UpdateTeamProjectsSettingsRequest = class _UpdateTeamProjectsSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamProjectsSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamProjectsSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamProjectsSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamProjectsSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamProjectsSettingsRequest|1 team_id 5|2 settings #0", ProjectsSettings];
      }
    };
    UpdateTeamProjectsSettingsResponse = class _UpdateTeamProjectsSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamProjectsSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamProjectsSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamProjectsSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamProjectsSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamProjectsSettingsResponse"];
      }
    };
    GetTeamPublicProfileSettingsRequest = class _GetTeamPublicProfileSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPublicProfileSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPublicProfileSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPublicProfileSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPublicProfileSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamPublicProfileSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamPublicProfileSettingsResponse = class _GetTeamPublicProfileSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPublicProfileSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPublicProfileSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPublicProfileSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPublicProfileSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamPublicProfileSettingsResponse|1 settings #0", PublicProfileSettings];
      }
    };
    UpdateTeamPublicProfileSettingsRequest = class _UpdateTeamPublicProfileSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPublicProfileSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPublicProfileSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPublicProfileSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPublicProfileSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamPublicProfileSettingsRequest|1 team_id 5|2 settings #0", PublicProfileSettings];
      }
    };
    UpdateTeamPublicProfileSettingsResponse = class _UpdateTeamPublicProfileSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPublicProfileSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPublicProfileSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPublicProfileSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPublicProfileSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamPublicProfileSettingsResponse"];
      }
    };
    GetTeamBackgroundAgentSettingsRequest = class _GetTeamBackgroundAgentSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamBackgroundAgentSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamBackgroundAgentSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamBackgroundAgentSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamBackgroundAgentSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamBackgroundAgentSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamBackgroundAgentSettingsResponse = class _GetTeamBackgroundAgentSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamBackgroundAgentSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamBackgroundAgentSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamBackgroundAgentSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamBackgroundAgentSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamBackgroundAgentSettingsResponse|1 settings #0", BackgroundAgentSettings];
      }
    };
    UpdateTeamBackgroundAgentSettingsRequest = class _UpdateTeamBackgroundAgentSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamBackgroundAgentSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamBackgroundAgentSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamBackgroundAgentSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamBackgroundAgentSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamBackgroundAgentSettingsRequest|1 team_id 5|2 settings #0", BackgroundAgentSettings];
      }
    };
    UpdateTeamBackgroundAgentSettingsResponse = class _UpdateTeamBackgroundAgentSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamBackgroundAgentSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamBackgroundAgentSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamBackgroundAgentSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamBackgroundAgentSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamBackgroundAgentSettingsResponse"];
      }
    };
    UsageAlert = class _UsageAlert extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.teamId = 0;
        this.targetType = "";
        this.targetScope = "";
        this.thresholdCents = 0;
        this.notificationMode = "";
        this.enabled = false;
        this.createdAt = protoInt64.zero;
        this.notifyAdminUserIds = [];
        this.notificationChannels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageAlert().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageAlert().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageAlert().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageAlert, a, b2);
      }
      static $() {
        return ["UsageAlert|1 id 9|2 team_id 5|3 target_type 9|4 target_scope 9|5 threshold_cents 5|6 notification_mode 9|7 enabled 8|8 created_at 3|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 group_id 5?|13 group_name 9?|14 threshold_type 9?|15 threshold_bps 5?|16 resource_threshold_id 9?|17 resource_threshold_cents 5?|18 resource_threshold_level 9?|19 notification_channels 9*|20 spend_bucket 9?"];
      }
    };
    ListUsageAlertsRequest = class _ListUsageAlertsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUsageAlertsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUsageAlertsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUsageAlertsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUsageAlertsRequest, a, b2);
      }
      static $() {
        return ["ListUsageAlertsRequest|1 team_id 5"];
      }
    };
    ListUsageAlertsResponse = class _ListUsageAlertsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.alerts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUsageAlertsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUsageAlertsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUsageAlertsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUsageAlertsResponse, a, b2);
      }
      static $() {
        return ["ListUsageAlertsResponse|1 alerts #0*", UsageAlert];
      }
    };
    CreateUsageAlertsRequest = class _CreateUsageAlertsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.targetType = "";
        this.targetScope = "";
        this.thresholdCents = [];
        this.notificationMode = "";
        this.notifyAdminUserIds = [];
        this.thresholdBps = [];
        this.notificationChannels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateUsageAlertsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateUsageAlertsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateUsageAlertsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateUsageAlertsRequest, a, b2);
      }
      static $() {
        return ["CreateUsageAlertsRequest|1 team_id 5|2 target_type 9|3 target_scope 9|4 threshold_cents 5*|5 notification_mode 9|6 notify_all_admins 8?|7 notify_admin_user_ids 5*|8 notify_member 8?|9 group_id 5?|10 threshold_type 9?|11 threshold_bps 5*|12 resource_threshold_cents 5?|13 resource_threshold_id 9?|14 resource_threshold_level 9?|15 notification_channels 9*|16 spend_bucket 9?"];
      }
    };
    CreateUsageAlertsResponse = class _CreateUsageAlertsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.createdAlerts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateUsageAlertsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateUsageAlertsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateUsageAlertsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateUsageAlertsResponse, a, b2);
      }
      static $() {
        return ["CreateUsageAlertsResponse|1 created_alerts #0*", UsageAlert];
      }
    };
    DeleteUsageAlertsRequest = class _DeleteUsageAlertsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.alertIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteUsageAlertsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteUsageAlertsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteUsageAlertsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteUsageAlertsRequest, a, b2);
      }
      static $() {
        return ["DeleteUsageAlertsRequest|1 team_id 5|2 alert_ids 9*"];
      }
    };
    DeleteUsageAlertsResponse = class _DeleteUsageAlertsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.deletedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteUsageAlertsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteUsageAlertsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteUsageAlertsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteUsageAlertsResponse, a, b2);
      }
      static $() {
        return ["DeleteUsageAlertsResponse|1 deleted_count 5"];
      }
    };
    UpdateUsageAlertsRequest = class _UpdateUsageAlertsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.alertIds = [];
        this.notificationMode = "";
        this.notifyAdminUserIds = [];
        this.notificationChannels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUsageAlertsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUsageAlertsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUsageAlertsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUsageAlertsRequest, a, b2);
      }
      static $() {
        return ["UpdateUsageAlertsRequest|1 team_id 5|2 alert_ids 9*|3 notification_mode 9|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?|7 notification_channels 9*"];
      }
    };
    UpdateUsageAlertsResponse = class _UpdateUsageAlertsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.updatedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUsageAlertsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUsageAlertsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUsageAlertsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUsageAlertsResponse, a, b2);
      }
      static $() {
        return ["UpdateUsageAlertsResponse|1 updated_count 5"];
      }
    };
    RequestIndividualLimitsOptOutRequest = class _RequestIndividualLimitsOptOutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestIndividualLimitsOptOutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestIndividualLimitsOptOutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestIndividualLimitsOptOutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestIndividualLimitsOptOutRequest, a, b2);
      }
      static $() {
        return ["RequestIndividualLimitsOptOutRequest"];
      }
    };
    RequestIndividualLimitsOptOutResponse = class _RequestIndividualLimitsOptOutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestIndividualLimitsOptOutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestIndividualLimitsOptOutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestIndividualLimitsOptOutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestIndividualLimitsOptOutResponse, a, b2);
      }
      static $() {
        return ["RequestIndividualLimitsOptOutResponse|1 team_results #0*", IndividualLimitsOptOutTeamResult];
      }
    };
    IndividualLimitsOptOutTeamResult = class _IndividualLimitsOptOutTeamResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.outcome = IndividualLimitsOptOutOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IndividualLimitsOptOutTeamResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IndividualLimitsOptOutTeamResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IndividualLimitsOptOutTeamResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IndividualLimitsOptOutTeamResult, a, b2);
      }
      static $() {
        return ["IndividualLimitsOptOutTeamResult|1 team_id 5|2 team_name 9|3 outcome #0", IndividualLimitsOptOutOutcome];
      }
    };
    ListSlackConversationsRequest = class _ListSlackConversationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSlackConversationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSlackConversationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSlackConversationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSlackConversationsRequest, a, b2);
      }
      static $() {
        return ["ListSlackConversationsRequest|1 search 9?|2 include_private 8?|3 skip_cache 8?|4 allow_partial 8?"];
      }
    };
    ListSlackConversationsResponse = class _ListSlackConversationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversations = [];
        this.hasSlackAuth = false;
        this.isPartial = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSlackConversationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSlackConversationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSlackConversationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSlackConversationsResponse, a, b2);
      }
      static $() {
        return ["ListSlackConversationsResponse|1 conversations #0*|2 has_slack_auth 8|3 is_partial 8", SlackConversation];
      }
    };
    ListMicrosoftTeamsChannelsRequest = class _ListMicrosoftTeamsChannelsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMicrosoftTeamsChannelsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMicrosoftTeamsChannelsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMicrosoftTeamsChannelsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMicrosoftTeamsChannelsRequest, a, b2);
      }
      static $() {
        return ["ListMicrosoftTeamsChannelsRequest|1 search 9?"];
      }
    };
    ListMicrosoftTeamsChannelsResponse = class _ListMicrosoftTeamsChannelsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.channels = [];
        this.hasMicrosoftTeamsAuth = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMicrosoftTeamsChannelsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMicrosoftTeamsChannelsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMicrosoftTeamsChannelsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMicrosoftTeamsChannelsResponse, a, b2);
      }
      static $() {
        return ["ListMicrosoftTeamsChannelsResponse|1 channels #0*|2 has_microsoft_teams_auth 8", MicrosoftTeamsChannel];
      }
    };
    MicrosoftTeamsChannel = class _MicrosoftTeamsChannel extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tenantId = "";
        this.teamId = "";
        this.teamDisplayName = "";
        this.channelId = "";
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MicrosoftTeamsChannel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MicrosoftTeamsChannel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MicrosoftTeamsChannel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MicrosoftTeamsChannel, a, b2);
      }
      static $() {
        return ["MicrosoftTeamsChannel|1 tenant_id 9|2 team_id 9|3 team_display_name 9|4 channel_id 9|5 display_name 9|6 description 9?"];
      }
    };
    GetSlackConversationsByIdsRequest = class _GetSlackConversationsByIdsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackConversationsByIdsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackConversationsByIdsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackConversationsByIdsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackConversationsByIdsRequest, a, b2);
      }
      static $() {
        return ["GetSlackConversationsByIdsRequest|1 conversation_ids 9*"];
      }
    };
    GetSlackConversationsByIdsResponse = class _GetSlackConversationsByIdsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackConversationsByIdsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackConversationsByIdsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackConversationsByIdsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackConversationsByIdsResponse, a, b2);
      }
      static $() {
        return ["GetSlackConversationsByIdsResponse|1 conversations #0*", SlackConversation];
      }
    };
    SlackConversation = class _SlackConversation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.type = SlackConversationType.UNSPECIFIED;
        this.isPrivate = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlackConversation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlackConversation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlackConversation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackConversation, a, b2);
      }
      static $() {
        return ["SlackConversation|1 id 9|2 name 9|3 type #0|4 is_private 8|5 is_bot_in_channel 8?", SlackConversationType];
      }
    };