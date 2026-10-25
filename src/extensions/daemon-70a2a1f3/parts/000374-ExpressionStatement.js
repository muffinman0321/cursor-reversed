GetJoinableTeamsByDomainRequest = class _GetJoinableTeamsByDomainRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.includePendingInviteCode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJoinableTeamsByDomainRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJoinableTeamsByDomainRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJoinableTeamsByDomainRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJoinableTeamsByDomainRequest, a, b2);
      }
      static $() {
        return ["GetJoinableTeamsByDomainRequest|1 include_pending_invite_code 8"];
      }
    };
    JoinableTeam = class _JoinableTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.name = "";
        this.memberCount = 0;
        this.memberNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinableTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinableTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinableTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinableTeam, a, b2);
      }
      static $() {
        return ["JoinableTeam|1 id 5|2 name 9|3 member_count 5|4 member_names 9*"];
      }
    };
    GetJoinableTeamsByDomainResponse = class _GetJoinableTeamsByDomainResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teams = [];
        this.emailDomain = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJoinableTeamsByDomainResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJoinableTeamsByDomainResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJoinableTeamsByDomainResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJoinableTeamsByDomainResponse, a, b2);
      }
      static $() {
        return ["GetJoinableTeamsByDomainResponse|1 teams #0*|2 email_domain 9|3 pending_invite_code 9?", JoinableTeam];
      }
    };
    JoinTeamByDomainRequest = class _JoinTeamByDomainRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinTeamByDomainRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinTeamByDomainRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinTeamByDomainRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinTeamByDomainRequest, a, b2);
      }
      static $() {
        return ["JoinTeamByDomainRequest|1 team_id 5"];
      }
    };
    JoinTeamByDomainResponse = class _JoinTeamByDomainResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinTeamByDomainResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinTeamByDomainResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinTeamByDomainResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinTeamByDomainResponse, a, b2);
      }
      static $() {
        return ["JoinTeamByDomainResponse|1 success 8"];
      }
    };
    UpdateTeamDomainJoinSettingRequest = class _UpdateTeamDomainJoinSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.allowDomainJoin = false;
        this.enabledDomains = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamDomainJoinSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamDomainJoinSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamDomainJoinSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamDomainJoinSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamDomainJoinSettingRequest|1 team_id 5|2 allow_domain_join 8|3 enabled_domains 9*|4 enforce_invite_domain_on_accept 8?"];
      }
    };
    UpdateTeamDomainJoinSettingResponse = class _UpdateTeamDomainJoinSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamDomainJoinSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamDomainJoinSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamDomainJoinSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamDomainJoinSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamDomainJoinSettingResponse"];
      }
    };
    GetTeamMemberDomainsRequest = class _GetTeamMemberDomainsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMemberDomainsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMemberDomainsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMemberDomainsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMemberDomainsRequest, a, b2);
      }
      static $() {
        return ["GetTeamMemberDomainsRequest|1 team_id 5"];
      }
    };
    TeamMemberDomain = class _TeamMemberDomain extends __protoMessage3116 {
      constructor(data) {
        super();
        this.domain = "";
        this.memberCount = 0;
        this.isEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamMemberDomain().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamMemberDomain().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamMemberDomain().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamMemberDomain, a, b2);
      }
      static $() {
        return ["TeamMemberDomain|1 domain 9|2 member_count 5|3 is_enabled 8"];
      }
    };
    GetTeamMemberDomainsResponse = class _GetTeamMemberDomainsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.domains = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMemberDomainsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMemberDomainsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMemberDomainsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMemberDomainsResponse, a, b2);
      }
      static $() {
        return ["GetTeamMemberDomainsResponse|1 domains #0*", TeamMemberDomain];
      }
    };
    GetTeamIdForReactivationRequest = class _GetTeamIdForReactivationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamIdForReactivationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamIdForReactivationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamIdForReactivationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamIdForReactivationRequest, a, b2);
      }
      static $() {
        return ["GetTeamIdForReactivationRequest"];
      }
    };
    GetTeamIdForReactivationResponse = class _GetTeamIdForReactivationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isEligible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamIdForReactivationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamIdForReactivationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamIdForReactivationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamIdForReactivationResponse, a, b2);
      }
      static $() {
        return ["GetTeamIdForReactivationResponse|1 team_id 5?|2 is_eligible 8"];
      }
    };
    UpdateRoleRequest = class _UpdateRoleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        this.role = TeamRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateRoleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateRoleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateRoleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateRoleRequest, a, b2);
      }
      static $() {
        return ["UpdateRoleRequest|1 team_id 5|2 user_id 5|3 role #0|4 castle_request_token 9?", TeamRole];
      }
    };
    UpdateRoleResponse = class _UpdateRoleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateRoleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateRoleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateRoleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateRoleResponse, a, b2);
      }
      static $() {
        return ["UpdateRoleResponse"];
      }
    };
    RemoveMemberRequest = class _RemoveMemberRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveMemberRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveMemberRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveMemberRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveMemberRequest, a, b2);
      }
      static $() {
        return ["RemoveMemberRequest|1 team_id 5|2 user_id 5|3 castle_request_token 9?"];
      }
    };
    RemoveMemberResponse = class _RemoveMemberResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasBillingCycleUsage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveMemberResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveMemberResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveMemberResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveMemberResponse, a, b2);
      }
      static $() {
        return ["RemoveMemberResponse|1 has_billing_cycle_usage 8"];
      }
    };
    GetMemberRemovalInsightsRequest = class _GetMemberRemovalInsightsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMemberRemovalInsightsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMemberRemovalInsightsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMemberRemovalInsightsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMemberRemovalInsightsRequest, a, b2);
      }
      static $() {
        return ["GetMemberRemovalInsightsRequest|1 team_id 5|2 user_id 5"];
      }
    };
    GetMemberRemovalInsightsResponse = class _GetMemberRemovalInsightsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMemberRemovalInsightsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMemberRemovalInsightsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMemberRemovalInsightsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMemberRemovalInsightsResponse, a, b2);
      }
      static $() {
        return ["GetMemberRemovalInsightsResponse|1 last_active_at 3?|2 accepted_generated_lines_last_30_days 5?"];
      }
    };
    ChangeSeatRequest = class _ChangeSeatRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.newSeats = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeSeatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeSeatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeSeatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeSeatRequest, a, b2);
      }
      static $() {
        return ["ChangeSeatRequest|1 team_id 5|2 new_seats 5"];
      }
    };
    ChangeSeatResponse = class _ChangeSeatResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeSeatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeSeatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeSeatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeSeatResponse, a, b2);
      }
      static $() {
        return ["ChangeSeatResponse|1 success 8"];
      }
    };
    ChangeTeamSubscriptionRequest = class _ChangeTeamSubscriptionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.newNumSeats = 0;
        this.newRequestQuotaPerSeat = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeTeamSubscriptionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeTeamSubscriptionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeTeamSubscriptionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeTeamSubscriptionRequest, a, b2);
      }
      static $() {
        return ["ChangeTeamSubscriptionRequest|1 team_id 5|2 new_num_seats 5|3 new_request_quota_per_seat 5"];
      }
    };
    ChangeTeamSubscriptionResponse = class _ChangeTeamSubscriptionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeTeamSubscriptionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeTeamSubscriptionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeTeamSubscriptionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeTeamSubscriptionResponse, a, b2);
      }
      static $() {
        return ["ChangeTeamSubscriptionResponse|1 success 8"];
      }
    };
    GetSignUpTypeRequest = class _GetSignUpTypeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSignUpTypeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSignUpTypeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSignUpTypeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSignUpTypeRequest, a, b2);
      }
      static $() {
        return ["GetSignUpTypeRequest"];
      }
    };
    GetSignUpTypeResponse = class _GetSignUpTypeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.signUpType = GetSignUpTypeResponse_SignUpType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSignUpTypeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSignUpTypeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSignUpTypeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSignUpTypeResponse, a, b2);
      }
      static $() {
        return ["GetSignUpTypeResponse|1 sign_up_type #0", GetSignUpTypeResponse_SignUpType];
      }
    };
    GetSignUpTypeResponse_SignUpType = enumType2(proto3, __protoPackage120, "GetSignUpTypeResponse.SignUpType", [[0, "UNSPECIFIED"], [1, "AUTH_0"], [2, "GOOGLE"], [3, "GITHUB"], [4, "WORKOS"], [5, "GROK"], [6, "X"]], 1);
    GetDownloadLinkRequest = class _GetDownloadLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.platform = GetDownloadLinkRequest_Platform.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDownloadLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDownloadLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDownloadLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDownloadLinkRequest, a, b2);
      }
      static $() {
        return ["GetDownloadLinkRequest|1 platform #0", GetDownloadLinkRequest_Platform];
      }
    };
    GetDownloadLinkRequest_Platform = enumType2(proto3, __protoPackage120, "GetDownloadLinkRequest.Platform", [[0, "UNSPECIFIED"], [1, "MAC_APPLE_SILICON"], [2, "MAC_INTEL"], [3, "MAC_UNIVERSAL"], [4, "WINDOWS"], [5, "LINUX"]], 1);
    GetDownloadLinkResponse = class _GetDownloadLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cachedDownloadLink = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDownloadLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDownloadLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDownloadLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDownloadLinkResponse, a, b2);
      }
      static $() {
        return ["GetDownloadLinkResponse|1 cached_download_link 9"];
      }
    };
    GetCliDownloadUrlRequest = class _GetCliDownloadUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.currentVersion = "";
        this.channel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCliDownloadUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCliDownloadUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCliDownloadUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCliDownloadUrlRequest, a, b2);
      }
      static $() {
        return ["GetCliDownloadUrlRequest|1 current_version 9|2 channel 9"];
      }
    };
    GetCliDownloadUrlResponse = class _GetCliDownloadUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.version = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCliDownloadUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCliDownloadUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCliDownloadUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCliDownloadUrlResponse, a, b2);
      }
      static $() {
        return ["GetCliDownloadUrlResponse|1 url 9|2 version 9"];
      }
    };
    GetSsoConfigurationLinksRequest = class _GetSsoConfigurationLinksRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSsoConfigurationLinksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSsoConfigurationLinksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSsoConfigurationLinksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSsoConfigurationLinksRequest, a, b2);
      }
      static $() {
        return ["GetSsoConfigurationLinksRequest|1 team_id 5"];
      }
    };
    GetSsoConfigurationLinksResponse = class _GetSsoConfigurationLinksResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ssoUrl = "";
        this.domainVerificationUrl = "";
        this.ssoStatus = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSsoConfigurationLinksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSsoConfigurationLinksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSsoConfigurationLinksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSsoConfigurationLinksResponse, a, b2);
      }
      static $() {
        return ["GetSsoConfigurationLinksResponse|1 sso_url 9|2 domain_verification_url 9|3 sso_status 9"];
      }
    };
    GetScimConfigurationLinksRequest = class _GetScimConfigurationLinksRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScimConfigurationLinksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScimConfigurationLinksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScimConfigurationLinksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScimConfigurationLinksRequest, a, b2);
      }
      static $() {
        return ["GetScimConfigurationLinksRequest|1 team_id 5"];
      }
    };
    GetScimConfigurationLinksResponse = class _GetScimConfigurationLinksResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scimUrl = "";
        this.scimStatus = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScimConfigurationLinksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScimConfigurationLinksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScimConfigurationLinksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScimConfigurationLinksResponse, a, b2);
      }
      static $() {
        return ["GetScimConfigurationLinksResponse|1 scim_url 9|2 scim_status 9"];
      }
    };
    GetOrganizationScimConfigurationLinksResponse = class _GetOrganizationScimConfigurationLinksResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scimUrl = "";
        this.scimStatuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationScimConfigurationLinksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationScimConfigurationLinksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationScimConfigurationLinksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationScimConfigurationLinksResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationScimConfigurationLinksResponse|1 scim_url 9|2 scim_statuses 9*"];
      }
    };
    SetAdminOnlyUsagePricingRequest = class _SetAdminOnlyUsagePricingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.adminOnlyUsagePricing = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetAdminOnlyUsagePricingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetAdminOnlyUsagePricingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetAdminOnlyUsagePricingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetAdminOnlyUsagePricingRequest, a, b2);
      }
      static $() {
        return ["SetAdminOnlyUsagePricingRequest|1 team_id 5|2 admin_only_usage_pricing 8"];
      }
    };
    SetAdminOnlyUsagePricingResponse = class _SetAdminOnlyUsagePricingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetAdminOnlyUsagePricingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetAdminOnlyUsagePricingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetAdminOnlyUsagePricingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetAdminOnlyUsagePricingResponse, a, b2);
      }
      static $() {
        return ["SetAdminOnlyUsagePricingResponse"];
      }
    };
    GetYearlyUpgradeEligibilityRequest = class _GetYearlyUpgradeEligibilityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetYearlyUpgradeEligibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetYearlyUpgradeEligibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetYearlyUpgradeEligibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetYearlyUpgradeEligibilityRequest, a, b2);
      }
      static $() {
        return ["GetYearlyUpgradeEligibilityRequest|1 team_id 5"];
      }
    };
    GetYearlyUpgradeEligibilityResponse = class _GetYearlyUpgradeEligibilityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.eligible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetYearlyUpgradeEligibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetYearlyUpgradeEligibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetYearlyUpgradeEligibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetYearlyUpgradeEligibilityResponse, a, b2);
      }
      static $() {
        return ["GetYearlyUpgradeEligibilityResponse|1 eligible 8"];
      }
    };
    UpgradeToYearlyRequest = class _UpgradeToYearlyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpgradeToYearlyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpgradeToYearlyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpgradeToYearlyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpgradeToYearlyRequest, a, b2);
      }
      static $() {
        return ["UpgradeToYearlyRequest|1 team_id 5"];
      }
    };
    UpgradeToYearlyResponse = class _UpgradeToYearlyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpgradeToYearlyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpgradeToYearlyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpgradeToYearlyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpgradeToYearlyResponse, a, b2);
      }
      static $() {
        return ["UpgradeToYearlyResponse"];
      }
    };
    GetEnterpriseCTAEligibilityRequest = class _GetEnterpriseCTAEligibilityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnterpriseCTAEligibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnterpriseCTAEligibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnterpriseCTAEligibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnterpriseCTAEligibilityRequest, a, b2);
      }
      static $() {
        return ["GetEnterpriseCTAEligibilityRequest|1 team_id 5"];
      }
    };
    GetEnterpriseCTAEligibilityResponse = class _GetEnterpriseCTAEligibilityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.eligible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnterpriseCTAEligibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnterpriseCTAEligibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnterpriseCTAEligibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnterpriseCTAEligibilityResponse, a, b2);
      }
      static $() {
        return ["GetEnterpriseCTAEligibilityResponse|1 eligible 8"];
      }
    };