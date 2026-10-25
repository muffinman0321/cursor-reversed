GetUserOrganizationsResponse_Team = class _GetUserOrganizationsResponse_Team extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.teamSlug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserOrganizationsResponse_Team().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserOrganizationsResponse_Team().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserOrganizationsResponse_Team().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserOrganizationsResponse_Team, a, b2);
      }
      static $() {
        return ["GetUserOrganizationsResponse.Team|1 team_id 5|2 team_name 9|3 team_slug 9|4 team_organization_membership_created_at_ms 3?|5 viewer_team_role #0?|6 team_deleted_at_ms 3?", TeamRole];
      }
    };
    GetUserOrganizationsResponse_Organization = class _GetUserOrganizationsResponse_Organization extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.organizationName = "";
        this.organizationSlug = "";
        this.role = UserOrganizationRole.UNSPECIFIED;
        this.teams = [];
        this.grantedPermissions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserOrganizationsResponse_Organization().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserOrganizationsResponse_Organization().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserOrganizationsResponse_Organization().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserOrganizationsResponse_Organization, a, b2);
      }
      static $() {
        return ["GetUserOrganizationsResponse.Organization|1 organization_id 9|2 organization_name 9|3 organization_slug 9|4 role #0|5 teams #1*|6 default_team_id 5?|7 effective_max_teams 5?|8 granted_permissions 9*|9 can_create_organization_teams 8?|10 root_team_id 5?|11 xai_team_linked 8?", UserOrganizationRole, GetUserOrganizationsResponse_Team];
      }
    };
    OrganizationMemberTeam = class _OrganizationMemberTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.teamSlug = "";
        this.teamRole = TeamRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationMemberTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationMemberTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationMemberTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationMemberTeam, a, b2);
      }
      static $() {
        return ["OrganizationMemberTeam|1 team_id 5|2 team_name 9|3 team_slug 9|4 team_role #0", TeamRole];
      }
    };
    OrganizationMember = class _OrganizationMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.authId = "";
        this.role = UserOrganizationRole.UNSPECIFIED;
        this.teams = [];
        this.memberPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationMember, a, b2);
      }
      static $() {
        return ["OrganizationMember|1 user_id 5|2 auth_id 9|3 email 9?|4 first_name 9?|5 last_name 9?|6 role #0|7 teams #1*|8 member_public_id 9", UserOrganizationRole, OrganizationMemberTeam];
      }
    };
    GetOrganizationMembersRequest = class _GetOrganizationMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationMembersRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationMembersRequest|1 organization_id 9|2 page 5?|3 page_size 5?|4 search_term 9?|5 sort_by 9?|6 sort_direction 9?|7 role_filter #0?", UserOrganizationRole];
      }
    };
    GetOrganizationMembersResponse = class _GetOrganizationMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.members = [];
        this.totalMembers = 0;
        this.totalPages = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationMembersResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5", OrganizationMember];
      }
    };
    OrganizationMemberGroup = class _OrganizationMemberGroup extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupPublicId = "";
        this.groupName = "";
        this.joinedAt = protoInt64.zero;
        this.isAdmin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationMemberGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationMemberGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationMemberGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationMemberGroup, a, b2);
      }
      static $() {
        return ["OrganizationMemberGroup|1 group_public_id 9|2 group_name 9|3 joined_at 3|4 is_admin 8|5 monthly_spending_limit_dollars 5?"];
      }
    };
    GetOrganizationMemberRequest = class _GetOrganizationMemberRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.memberPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationMemberRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationMemberRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationMemberRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationMemberRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationMemberRequest|1 organization_id 9|2 member_public_id 9"];
      }
    };
    GetOrganizationMemberResponse = class _GetOrganizationMemberResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationMemberResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationMemberResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationMemberResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationMemberResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationMemberResponse|1 member #0|2 groups #1*", OrganizationMember, OrganizationMemberGroup];
      }
    };
    OrganizationIdentityProviderUsedByTeam = class _OrganizationIdentityProviderUsedByTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamPublicId = "";
        this.teamName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationIdentityProviderUsedByTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationIdentityProviderUsedByTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationIdentityProviderUsedByTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationIdentityProviderUsedByTeam, a, b2);
      }
      static $() {
        return ["OrganizationIdentityProviderUsedByTeam|1 team_public_id 9|2 team_name 9"];
      }
    };
    OrganizationIdentityProviderSsoSettings = class _OrganizationIdentityProviderSsoSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connected = false;
        this.summary = "";
        this.manageLink = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationIdentityProviderSsoSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationIdentityProviderSsoSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationIdentityProviderSsoSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationIdentityProviderSsoSettings, a, b2);
      }
      static $() {
        return ["OrganizationIdentityProviderSsoSettings|1 connected 8|2 summary 9|3 manage_link 9"];
      }
    };
    OrganizationIdentityProviderDomains = class _OrganizationIdentityProviderDomains extends __protoMessage3116 {
      constructor(data) {
        super();
        this.verified = [];
        this.pending = [];
        this.verifyLink = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationIdentityProviderDomains().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationIdentityProviderDomains().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationIdentityProviderDomains().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationIdentityProviderDomains, a, b2);
      }
      static $() {
        return ["OrganizationIdentityProviderDomains|1 verified 9*|2 pending 9*|3 verify_link 9"];
      }
    };
    OrganizationIdentityProviderScimSettings = class _OrganizationIdentityProviderScimSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connected = false;
        this.summary = "";
        this.manageLink = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationIdentityProviderScimSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationIdentityProviderScimSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationIdentityProviderScimSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationIdentityProviderScimSettings, a, b2);
      }
      static $() {
        return ["OrganizationIdentityProviderScimSettings|1 connected 8|2 summary 9|3 manage_link 9"];
      }
    };
    OrganizationIdentityProviderDomainJoinSettings = class _OrganizationIdentityProviderDomainJoinSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.allowedDomains = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationIdentityProviderDomainJoinSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationIdentityProviderDomainJoinSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationIdentityProviderDomainJoinSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationIdentityProviderDomainJoinSettings, a, b2);
      }
      static $() {
        return ["OrganizationIdentityProviderDomainJoinSettings|1 enabled 8|2 allowed_domains 9*"];
      }
    };
    OrganizationIdentityProvider = class _OrganizationIdentityProvider extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicId = "";
        this.isDefault = false;
        this.status = "";
        this.usedByTeams = [];
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationIdentityProvider().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationIdentityProvider().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationIdentityProvider().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationIdentityProvider, a, b2);
      }
      static $() {
        return ["OrganizationIdentityProvider|1 public_id 9|2 is_default 8|3 status 9|4 used_by_teams #0*|5 description 9|6 sso #1|7 domains #2|8 scim #3|9 domain_join #4", OrganizationIdentityProviderUsedByTeam, OrganizationIdentityProviderSsoSettings, OrganizationIdentityProviderDomains, OrganizationIdentityProviderScimSettings, OrganizationIdentityProviderDomainJoinSettings];
      }
    };
    ListOrganizationIdentityProvidersRequest = class _ListOrganizationIdentityProvidersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationIdentityProvidersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationIdentityProvidersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationIdentityProvidersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationIdentityProvidersRequest, a, b2);
      }
      static $() {
        return ["ListOrganizationIdentityProvidersRequest|1 organization_id 9"];
      }
    };
    ListOrganizationIdentityProvidersResponse = class _ListOrganizationIdentityProvidersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.providers = [];
        this.mergeEnabled = false;
        this.scimInsideIdentityProviderEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationIdentityProvidersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationIdentityProvidersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationIdentityProvidersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationIdentityProvidersResponse, a, b2);
      }
      static $() {
        return ["ListOrganizationIdentityProvidersResponse|1 providers #0*|2 merge_enabled 8|3 scim_inside_identity_provider_enabled 8", OrganizationIdentityProvider];
      }
    };
    UpdateOrganizationIdentityProviderSsoSettingsRequest = class _UpdateOrganizationIdentityProviderSsoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.identityProviderPublicId = "";
        this.allowSso = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationIdentityProviderSsoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationIdentityProviderSsoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationIdentityProviderSsoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationIdentityProviderSsoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationIdentityProviderSsoSettingsRequest|1 organization_id 9|2 identity_provider_public_id 9|3 allow_sso 8"];
      }
    };
    SetOrganizationIdentityProviderAllowDomainJoinRequest = class _SetOrganizationIdentityProviderAllowDomainJoinRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.identityProviderPublicId = "";
        this.allowDomainJoin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationIdentityProviderAllowDomainJoinRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationIdentityProviderAllowDomainJoinRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationIdentityProviderAllowDomainJoinRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationIdentityProviderAllowDomainJoinRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationIdentityProviderAllowDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 allow_domain_join 8"];
      }
    };
    AddOrganizationIdentityProviderDomainJoinRequest = class _AddOrganizationIdentityProviderDomainJoinRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.identityProviderPublicId = "";
        this.domain = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddOrganizationIdentityProviderDomainJoinRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddOrganizationIdentityProviderDomainJoinRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddOrganizationIdentityProviderDomainJoinRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddOrganizationIdentityProviderDomainJoinRequest, a, b2);
      }
      static $() {
        return ["AddOrganizationIdentityProviderDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 domain 9"];
      }
    };
    RemoveOrganizationIdentityProviderDomainJoinRequest = class _RemoveOrganizationIdentityProviderDomainJoinRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.identityProviderPublicId = "";
        this.domain = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationIdentityProviderDomainJoinRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationIdentityProviderDomainJoinRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationIdentityProviderDomainJoinRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationIdentityProviderDomainJoinRequest, a, b2);
      }
      static $() {
        return ["RemoveOrganizationIdentityProviderDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 domain 9"];
      }
    };
    UpdateOrganizationIdentityProviderResponse = class _UpdateOrganizationIdentityProviderResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationIdentityProviderResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationIdentityProviderResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationIdentityProviderResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationIdentityProviderResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationIdentityProviderResponse|1 provider #0", OrganizationIdentityProvider];
      }
    };
    MergeOrganizationIdentityProviderRequest = class _MergeOrganizationIdentityProviderRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.sourceIdentityProviderPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergeOrganizationIdentityProviderRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergeOrganizationIdentityProviderRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergeOrganizationIdentityProviderRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergeOrganizationIdentityProviderRequest, a, b2);
      }
      static $() {
        return ["MergeOrganizationIdentityProviderRequest|1 organization_id 9|2 source_identity_provider_public_id 9"];
      }
    };
    MergeOrganizationIdentityProviderResponse = class _MergeOrganizationIdentityProviderResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requestPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergeOrganizationIdentityProviderResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergeOrganizationIdentityProviderResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergeOrganizationIdentityProviderResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergeOrganizationIdentityProviderResponse, a, b2);
      }
      static $() {
        return ["MergeOrganizationIdentityProviderResponse|1 request_public_id 9"];
      }
    };
    PreflightMergeOrganizationIdentityProviderRequest = class _PreflightMergeOrganizationIdentityProviderRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.sourceIdentityProviderPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreflightMergeOrganizationIdentityProviderRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreflightMergeOrganizationIdentityProviderRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreflightMergeOrganizationIdentityProviderRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreflightMergeOrganizationIdentityProviderRequest, a, b2);
      }
      static $() {
        return ["PreflightMergeOrganizationIdentityProviderRequest|1 organization_id 9|2 source_identity_provider_public_id 9"];
      }
    };
    OrganizationMergeIdpBlocker = class _OrganizationMergeIdpBlocker extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationMergeIdpBlocker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationMergeIdpBlocker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationMergeIdpBlocker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationMergeIdpBlocker, a, b2);
      }
      static $() {
        return ["OrganizationMergeIdpBlocker|1 code 9|2 message 9"];
      }
    };
    PreflightMergeOrganizationIdentityProviderResponse = class _PreflightMergeOrganizationIdentityProviderResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canMerge = false;
        this.blockers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreflightMergeOrganizationIdentityProviderResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreflightMergeOrganizationIdentityProviderResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreflightMergeOrganizationIdentityProviderResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreflightMergeOrganizationIdentityProviderResponse, a, b2);
      }
      static $() {
        return ["PreflightMergeOrganizationIdentityProviderResponse|1 can_merge 8|2 blockers #0*", OrganizationMergeIdpBlocker];
      }
    };
    OrganizationMergeIdpRequestInfo = class _OrganizationMergeIdpRequestInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requestPublicId = "";
        this.status = "";
        this.processedUsers = 0;
        this.movedMembershipCount = 0;
        this.skippedMembershipCount = 0;
        this.failedMembershipCount = 0;
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationMergeIdpRequestInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationMergeIdpRequestInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationMergeIdpRequestInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationMergeIdpRequestInfo, a, b2);
      }
      static $() {
        return ["OrganizationMergeIdpRequestInfo|1 request_public_id 9|2 status 9|3 current_phase 9?|4 source_identity_provider_public_id 9?|5 target_identity_provider_public_id 9?|6 total_users 5?|7 processed_users 5|8 moved_membership_count 5|9 skipped_membership_count 5|10 failed_membership_count 5|11 last_error 9?|12 created_at_ms 3|13 started_at_ms 3?|14 completed_at_ms 3?|15 source_deletion_eligible_at_ms 3?"];
      }
    };
    GetOrganizationMergeIdpRequestRequest = class _GetOrganizationMergeIdpRequestRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.requestPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationMergeIdpRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationMergeIdpRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationMergeIdpRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationMergeIdpRequestRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationMergeIdpRequestRequest|1 organization_id 9|2 request_public_id 9"];
      }
    };
    GetOrganizationMergeIdpRequestResponse = class _GetOrganizationMergeIdpRequestResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationMergeIdpRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationMergeIdpRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationMergeIdpRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationMergeIdpRequestResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationMergeIdpRequestResponse|1 request #0", OrganizationMergeIdpRequestInfo];
      }
    };
    ListOrganizationMergeIdpRequestsRequest = class _ListOrganizationMergeIdpRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationMergeIdpRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationMergeIdpRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationMergeIdpRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationMergeIdpRequestsRequest, a, b2);
      }
      static $() {
        return ["ListOrganizationMergeIdpRequestsRequest|1 organization_id 9"];
      }
    };
    ListOrganizationMergeIdpRequestsResponse = class _ListOrganizationMergeIdpRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requests = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationMergeIdpRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationMergeIdpRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationMergeIdpRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationMergeIdpRequestsResponse, a, b2);
      }
      static $() {
        return ["ListOrganizationMergeIdpRequestsResponse|1 requests #0*", OrganizationMergeIdpRequestInfo];
      }
    };
    MoveOrganizationMemberToTeamRequest = class _MoveOrganizationMemberToTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.userId = 0;
        this.destinationTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MoveOrganizationMemberToTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MoveOrganizationMemberToTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MoveOrganizationMemberToTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MoveOrganizationMemberToTeamRequest, a, b2);
      }
      static $() {
        return ["MoveOrganizationMemberToTeamRequest|1 organization_id 9|2 user_id 5|3 destination_team_id 5"];
      }
    };
    MoveOrganizationMemberToTeamResponse = class _MoveOrganizationMemberToTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.moved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MoveOrganizationMemberToTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MoveOrganizationMemberToTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MoveOrganizationMemberToTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MoveOrganizationMemberToTeamResponse, a, b2);
      }
      static $() {
        return ["MoveOrganizationMemberToTeamResponse|1 moved 8"];
      }
    };
    SetOrganizationMemberTeamsRequest = class _SetOrganizationMemberTeamsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.userId = 0;
        this.teamIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationMemberTeamsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationMemberTeamsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationMemberTeamsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationMemberTeamsRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationMemberTeamsRequest|1 organization_id 9|2 user_id 5|3 team_ids 5*"];
      }
    };