GetOrganizationRemoteControlSettingsRequest = class _GetOrganizationRemoteControlSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationRemoteControlSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationRemoteControlSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationRemoteControlSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationRemoteControlSettingsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationRemoteControlSettingsRequest|1 organization_id 9"];
      }
    };
    GetOrganizationRemoteControlSettingsResponse = class _GetOrganizationRemoteControlSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isEnterprise = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationRemoteControlSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationRemoteControlSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationRemoteControlSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationRemoteControlSettingsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationRemoteControlSettingsResponse|1 settings #0|2 is_enterprise 8", RemoteControlV2AdminSettings];
      }
    };
    UpdateOrganizationRemoteControlSettingsRequest = class _UpdateOrganizationRemoteControlSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationRemoteControlSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationRemoteControlSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationRemoteControlSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationRemoteControlSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationRemoteControlSettingsRequest|1 organization_id 9|2 enabled 8?|3 automatic_registration_enabled 8?"];
      }
    };
    UpdateOrganizationRemoteControlSettingsResponse = class _UpdateOrganizationRemoteControlSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isEnterprise = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationRemoteControlSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationRemoteControlSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationRemoteControlSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationRemoteControlSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationRemoteControlSettingsResponse|1 settings #0|2 is_enterprise 8", RemoteControlV2AdminSettings];
      }
    };
    SetUserNoZdrModelConsentRequest = class _SetUserNoZdrModelConsentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelId = "";
        this.enabled = false;
        this.acknowledged = false;
        this.consentVersion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserNoZdrModelConsentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserNoZdrModelConsentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserNoZdrModelConsentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserNoZdrModelConsentRequest, a, b2);
      }
      static $() {
        return ["SetUserNoZdrModelConsentRequest|1 model_id 9|2 enabled 8|3 acknowledged 8|4 consent_version 9"];
      }
    };
    SetUserNoZdrModelConsentResponse = class _SetUserNoZdrModelConsentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.consented = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserNoZdrModelConsentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserNoZdrModelConsentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserNoZdrModelConsentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserNoZdrModelConsentResponse, a, b2);
      }
      static $() {
        return ["SetUserNoZdrModelConsentResponse|1 consented 8"];
      }
    };
    SetTeamMemberNoZdrModelConsentRequest = class _SetTeamMemberNoZdrModelConsentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.modelId = "";
        this.enabled = false;
        this.acknowledged = false;
        this.consentVersion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMemberNoZdrModelConsentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMemberNoZdrModelConsentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMemberNoZdrModelConsentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMemberNoZdrModelConsentRequest, a, b2);
      }
      static $() {
        return ["SetTeamMemberNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
      }
    };
    SetTeamMemberNoZdrModelConsentResponse = class _SetTeamMemberNoZdrModelConsentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.consented = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamMemberNoZdrModelConsentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamMemberNoZdrModelConsentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamMemberNoZdrModelConsentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamMemberNoZdrModelConsentResponse, a, b2);
      }
      static $() {
        return ["SetTeamMemberNoZdrModelConsentResponse|1 consented 8"];
      }
    };
    GetNoZdrModelConsentStatusRequest = class _GetNoZdrModelConsentStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scope = GetNoZdrModelConsentStatusRequest_Scope.UNSPECIFIED;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetNoZdrModelConsentStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetNoZdrModelConsentStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetNoZdrModelConsentStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetNoZdrModelConsentStatusRequest, a, b2);
      }
      static $() {
        return ["GetNoZdrModelConsentStatusRequest|1 scope #0|2 team_id 5", GetNoZdrModelConsentStatusRequest_Scope];
      }
    };
    GetNoZdrModelConsentStatusRequest_Scope = enumType2(proto3, __protoPackage120, "GetNoZdrModelConsentStatusRequest.Scope", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "TEAM_MEMBER"], [3, "USER"]], 1);
    NoZdrModelConsentStatusEntry = class _NoZdrModelConsentStatusEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelId = "";
        this.consentVersion = "";
        this.acceptedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NoZdrModelConsentStatusEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NoZdrModelConsentStatusEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NoZdrModelConsentStatusEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NoZdrModelConsentStatusEntry, a, b2);
      }
      static $() {
        return ["NoZdrModelConsentStatusEntry|1 model_id 9|2 consent_version 9|3 accepted_at 9"];
      }
    };
    GetNoZdrModelConsentStatusResponse = class _GetNoZdrModelConsentStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.consents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetNoZdrModelConsentStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetNoZdrModelConsentStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetNoZdrModelConsentStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetNoZdrModelConsentStatusResponse, a, b2);
      }
      static $() {
        return ["GetNoZdrModelConsentStatusResponse|1 consents #0*", NoZdrModelConsentStatusEntry];
      }
    };
    ToggleMarketingEmailOptRequest = class _ToggleMarketingEmailOptRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.optOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToggleMarketingEmailOptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToggleMarketingEmailOptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToggleMarketingEmailOptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToggleMarketingEmailOptRequest, a, b2);
      }
      static $() {
        return ["ToggleMarketingEmailOptRequest|1 opt_out 8"];
      }
    };
    ToggleMarketingEmailOptResponse = class _ToggleMarketingEmailOptResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.optedOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToggleMarketingEmailOptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToggleMarketingEmailOptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToggleMarketingEmailOptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToggleMarketingEmailOptResponse, a, b2);
      }
      static $() {
        return ["ToggleMarketingEmailOptResponse|1 opted_out 8"];
      }
    };
    GetMarketingEmailOptRequest = class _GetMarketingEmailOptRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMarketingEmailOptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMarketingEmailOptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMarketingEmailOptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMarketingEmailOptRequest, a, b2);
      }
      static $() {
        return ["GetMarketingEmailOptRequest"];
      }
    };
    GetMarketingEmailOptResponse = class _GetMarketingEmailOptResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.optedOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMarketingEmailOptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMarketingEmailOptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMarketingEmailOptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMarketingEmailOptResponse, a, b2);
      }
      static $() {
        return ["GetMarketingEmailOptResponse|1 opted_out 8"];
      }
    };
    GetGlobalLeaderboardOptInRequest = class _GetGlobalLeaderboardOptInRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGlobalLeaderboardOptInRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGlobalLeaderboardOptInRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGlobalLeaderboardOptInRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGlobalLeaderboardOptInRequest, a, b2);
      }
      static $() {
        return ["GetGlobalLeaderboardOptInRequest"];
      }
    };
    GetGlobalLeaderboardOptInResponse = class _GetGlobalLeaderboardOptInResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGlobalLeaderboardOptInResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGlobalLeaderboardOptInResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGlobalLeaderboardOptInResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGlobalLeaderboardOptInResponse, a, b2);
      }
      static $() {
        return ["GetGlobalLeaderboardOptInResponse|1 opted_in 8?"];
      }
    };
    SetGlobalLeaderboardOptInRequest = class _SetGlobalLeaderboardOptInRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.optedIn = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGlobalLeaderboardOptInRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGlobalLeaderboardOptInRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGlobalLeaderboardOptInRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGlobalLeaderboardOptInRequest, a, b2);
      }
      static $() {
        return ["SetGlobalLeaderboardOptInRequest|1 opted_in 8"];
      }
    };
    SetGlobalLeaderboardOptInResponse = class _SetGlobalLeaderboardOptInResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGlobalLeaderboardOptInResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGlobalLeaderboardOptInResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGlobalLeaderboardOptInResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGlobalLeaderboardOptInResponse, a, b2);
      }
      static $() {
        return ["SetGlobalLeaderboardOptInResponse"];
      }
    };
    UpdateTeamNameRequest = class _UpdateTeamNameRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.newName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamNameRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamNameRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamNameRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamNameRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamNameRequest|1 team_id 5|2 new_name 9"];
      }
    };
    UpdateTeamNameResponse = class _UpdateTeamNameResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamNameResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamNameResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamNameResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamNameResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamNameResponse"];
      }
    };
    UpdateTeamDashboardAnalyticsSettingRequest = class _UpdateTeamDashboardAnalyticsSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.dashboardAnalyticsRequiresAdmin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamDashboardAnalyticsSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamDashboardAnalyticsSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamDashboardAnalyticsSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamDashboardAnalyticsSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamDashboardAnalyticsSettingRequest|1 team_id 5|2 dashboard_analytics_requires_admin 8"];
      }
    };
    UpdateTeamDashboardAnalyticsSettingResponse = class _UpdateTeamDashboardAnalyticsSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamDashboardAnalyticsSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamDashboardAnalyticsSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamDashboardAnalyticsSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamDashboardAnalyticsSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamDashboardAnalyticsSettingResponse"];
      }
    };
    UpdateTeamOriginSettingRequest = class _UpdateTeamOriginSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.originDisabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamOriginSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamOriginSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamOriginSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamOriginSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamOriginSettingRequest|1 team_id 5|2 origin_disabled 8|3 origin_allow_public_repos 8?"];
      }
    };
    UpdateTeamOriginSettingResponse = class _UpdateTeamOriginSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamOriginSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamOriginSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamOriginSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamOriginSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamOriginSettingResponse"];
      }
    };
    UpdateTeamScimRequireUserDirectorySettingRequest = class _UpdateTeamScimRequireUserDirectorySettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scimRequireUserDirectory = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamScimRequireUserDirectorySettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamScimRequireUserDirectorySettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamScimRequireUserDirectorySettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamScimRequireUserDirectorySettingRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamScimRequireUserDirectorySettingRequest|1 team_id 5|2 scim_require_user_directory 8"];
      }
    };
    UpdateTeamScimRequireUserDirectorySettingResponse = class _UpdateTeamScimRequireUserDirectorySettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamScimRequireUserDirectorySettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamScimRequireUserDirectorySettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamScimRequireUserDirectorySettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamScimRequireUserDirectorySettingResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamScimRequireUserDirectorySettingResponse"];
      }
    };
    GetLinearAuthUrlRequest = class _GetLinearAuthUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.actor = LinearActor.UNSPECIFIED;
        this.usePortalCallback = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearAuthUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearAuthUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearAuthUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearAuthUrlRequest, a, b2);
      }
      static $() {
        return ["GetLinearAuthUrlRequest|1 actor #0|2 use_portal_callback 8", LinearActor];
      }
    };
    GetLinearAuthUrlResponse = class _GetLinearAuthUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authUrl = "";
        this.csrfToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearAuthUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearAuthUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearAuthUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearAuthUrlResponse, a, b2);
      }
      static $() {
        return ["GetLinearAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
      }
    };
    ConnectLinearCallbackRequest = class _ConnectLinearCallbackRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectLinearCallbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectLinearCallbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectLinearCallbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectLinearCallbackRequest, a, b2);
      }
      static $() {
        return ["ConnectLinearCallbackRequest|1 code 9|2 state 9"];
      }
    };
    ConnectLinearCallbackResponse = class _ConnectLinearCallbackResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.successType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectLinearCallbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectLinearCallbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectLinearCallbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectLinearCallbackResponse, a, b2);
      }
      static $() {
        return ["ConnectLinearCallbackResponse|1 success_type 9"];
      }
    };
    GetMicrosoftTeamsLinkContextRequest = class _GetMicrosoftTeamsLinkContextRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.linkId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMicrosoftTeamsLinkContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMicrosoftTeamsLinkContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMicrosoftTeamsLinkContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMicrosoftTeamsLinkContextRequest, a, b2);
      }
      static $() {
        return ["GetMicrosoftTeamsLinkContextRequest|1 link_id 9"];
      }
    };
    GetMicrosoftTeamsLinkContextResponse = class _GetMicrosoftTeamsLinkContextResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMicrosoftTeamsLinkContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMicrosoftTeamsLinkContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMicrosoftTeamsLinkContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMicrosoftTeamsLinkContextResponse, a, b2);
      }
      static $() {
        return ["GetMicrosoftTeamsLinkContextResponse|1 team_name 9?|2 user_name 9?"];
      }
    };
    SetMicrosoftTeamsAuthRequest = class _SetMicrosoftTeamsAuthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.linkId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetMicrosoftTeamsAuthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetMicrosoftTeamsAuthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetMicrosoftTeamsAuthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetMicrosoftTeamsAuthRequest, a, b2);
      }
      static $() {
        return ["SetMicrosoftTeamsAuthRequest|1 link_id 9"];
      }
    };
    SetMicrosoftTeamsAuthResponse = class _SetMicrosoftTeamsAuthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.successType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetMicrosoftTeamsAuthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetMicrosoftTeamsAuthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetMicrosoftTeamsAuthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetMicrosoftTeamsAuthResponse, a, b2);
      }
      static $() {
        return ["SetMicrosoftTeamsAuthResponse|1 success_type 9"];
      }
    };
    GetLinearStatusRequest = class _GetLinearStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearStatusRequest, a, b2);
      }
      static $() {
        return ["GetLinearStatusRequest"];
      }
    };
    GetLinearStatusResponse = class _GetLinearStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = "";
        this.autodraftingEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearStatusResponse, a, b2);
      }
      static $() {
        return ["GetLinearStatusResponse|1 status 9|2 autodrafting_enabled 8"];
      }
    };
    DisconnectLinearRequest = class _DisconnectLinearRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectLinearRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectLinearRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectLinearRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectLinearRequest, a, b2);
      }
      static $() {
        return ["DisconnectLinearRequest"];
      }
    };
    DisconnectLinearResponse = class _DisconnectLinearResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectLinearResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectLinearResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectLinearResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectLinearResponse, a, b2);
      }
      static $() {
        return ["DisconnectLinearResponse"];
      }
    };
    GetXaiTeamLinkStatusRequest = class _GetXaiTeamLinkStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiTeamLinkStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiTeamLinkStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiTeamLinkStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiTeamLinkStatusRequest, a, b2);
      }
      static $() {
        return ["GetXaiTeamLinkStatusRequest|1 organization_id 9"];
      }
    };