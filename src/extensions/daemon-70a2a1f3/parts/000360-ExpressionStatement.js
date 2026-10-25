StartEnterpriseGrokMigrationRequest = class _StartEnterpriseGrokMigrationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.acknowledgments = [];
        this.termsVersion = "";
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartEnterpriseGrokMigrationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartEnterpriseGrokMigrationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartEnterpriseGrokMigrationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartEnterpriseGrokMigrationRequest, a, b2);
      }
      static $() {
        return ["StartEnterpriseGrokMigrationRequest|1 organization_id 9|2 acknowledgments 9*|3 terms_version 9|4 marketing_opted_out 8?|5 legacy_privacy_acknowledged 8"];
      }
    };
    StartEnterpriseGrokMigrationResponse = class _StartEnterpriseGrokMigrationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartEnterpriseGrokMigrationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartEnterpriseGrokMigrationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartEnterpriseGrokMigrationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartEnterpriseGrokMigrationResponse, a, b2);
      }
      static $() {
        return ["StartEnterpriseGrokMigrationResponse|1 migration #0", EnterpriseGrokMigration];
      }
    };
    GetEnterpriseGrokMigrationStatusRequest = class _GetEnterpriseGrokMigrationStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnterpriseGrokMigrationStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnterpriseGrokMigrationStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnterpriseGrokMigrationStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnterpriseGrokMigrationStatusRequest, a, b2);
      }
      static $() {
        return ["GetEnterpriseGrokMigrationStatusRequest|1 organization_id 9"];
      }
    };
    GetEnterpriseGrokMigrationStatusResponse = class _GetEnterpriseGrokMigrationStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnterpriseGrokMigrationStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnterpriseGrokMigrationStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnterpriseGrokMigrationStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnterpriseGrokMigrationStatusResponse, a, b2);
      }
      static $() {
        return ["GetEnterpriseGrokMigrationStatusResponse|1 migration #0?|2 legacy_privacy_acknowledgement_required 8|3 eligibility #1?", EnterpriseGrokMigration, EnterpriseGrokMigrationEligibility];
      }
    };
    GetOrganizationTeamAdminCandidatesRequest = class _GetOrganizationTeamAdminCandidatesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationTeamAdminCandidatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationTeamAdminCandidatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationTeamAdminCandidatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationTeamAdminCandidatesRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationTeamAdminCandidatesRequest|1 organization_id 9"];
      }
    };
    OrganizationTeamAdminCandidate = class _OrganizationTeamAdminCandidate extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.email = "";
        this.firstName = "";
        this.lastName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationTeamAdminCandidate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationTeamAdminCandidate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationTeamAdminCandidate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationTeamAdminCandidate, a, b2);
      }
      static $() {
        return ["OrganizationTeamAdminCandidate|1 user_id 5|2 email 9|3 first_name 9|4 last_name 9"];
      }
    };
    GetOrganizationTeamAdminCandidatesResponse = class _GetOrganizationTeamAdminCandidatesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.candidates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationTeamAdminCandidatesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationTeamAdminCandidatesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationTeamAdminCandidatesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationTeamAdminCandidatesResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationTeamAdminCandidatesResponse|1 candidates #0*", OrganizationTeamAdminCandidate];
      }
    };
    OrganizationGroup = class _OrganizationGroup extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.name = "";
        this.organizationId = "";
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.memberCount = 0;
        this.publicId = "";
        this.antCyberApproved = false;
        this.visibility = GroupVisibility.UNSPECIFIED;
        this.anthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        this.isIdpSynced = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationGroup, a, b2);
      }
      static $() {
        return ["OrganizationGroup|1 id 3|2 name 9|3 organization_id 9|4 created_at 3|5 updated_at 3|6 member_count 5|7 public_id 9|8 monthly_spending_limit_dollars 5?|9 ant_cyber_approved 8|10 ant_cyber_verification_status #0?|11 visibility #1|12 anthropic_efs_status #2|13 is_idp_synced 8|14 slug 9?", AnthropicCyberVerificationStatus, GroupVisibility, AnthropicEfsStatus];
      }
    };
    GetOrganizationGroupsRequest = class _GetOrganizationGroupsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupsRequest|1 organization_id 9|2 page 5?|3 page_size 5?|4 search_term 9?"];
      }
    };
    GetOrganizationGroupsResponse = class _GetOrganizationGroupsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groups = [];
        this.totalGroups = 0;
        this.totalPages = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupsResponse|1 groups #0*|2 total_groups 5|3 total_pages 5", OrganizationGroup];
      }
    };
    GetOrganizationGroupRequest = class _GetOrganizationGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupRequest|1 organization_id 9|3 group_public_id 9"];
      }
    };
    GetOrganizationGroupResponse = class _GetOrganizationGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupResponse|1 group #0", OrganizationGroup];
      }
    };
    OrganizationGroupMember = class _OrganizationGroupMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.joinedAt = protoInt64.zero;
        this.isAdmin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationGroupMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationGroupMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationGroupMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationGroupMember, a, b2);
      }
      static $() {
        return ["OrganizationGroupMember|1 user_id 5|2 email 9?|3 first_name 9?|4 last_name 9?|5 joined_at 3|6 is_admin 8|7 monthly_spending_limit_dollars 5?|8 monthly_usage_cents 5?"];
      }
    };
    GetOrganizationGroupMembersRequest = class _GetOrganizationGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupMembersRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupMembersRequest|1 organization_id 9|3 group_public_id 9|4 page 5?|5 page_size 5?|6 search_term 9?|7 sort_by 9?|8 sort_direction 9?"];
      }
    };
    GetOrganizationGroupMembersResponse = class _GetOrganizationGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.members = [];
        this.totalMembers = 0;
        this.totalPages = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupMembersResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5", OrganizationGroupMember];
      }
    };
    UpdateOrganizationGroupMemberRequest = class _UpdateOrganizationGroupMemberRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        this.userId = 0;
        this.clearMonthlySpendingLimitDollars = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupMemberRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupMemberRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupMemberRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupMemberRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupMemberRequest|1 organization_id 9|2 group_id 3|3 user_id 5|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8"];
      }
    };
    UpdateOrganizationGroupMemberResponse = class _UpdateOrganizationGroupMemberResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupMemberResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupMemberResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupMemberResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupMemberResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupMemberResponse|1 member #0", OrganizationGroupMember];
      }
    };
    CreateOrganizationGroupRequest = class _CreateOrganizationGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationGroupRequest, a, b2);
      }
      static $() {
        return ["CreateOrganizationGroupRequest|1 organization_id 9|2 name 9|3 scim_mapping #0?", CreateOrganizationGroupScimMapping];
      }
    };
    CreateOrganizationGroupScimMapping = class _CreateOrganizationGroupScimMapping extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scimDirectoryId = protoInt64.zero;
        this.scimGroupExternalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationGroupScimMapping().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationGroupScimMapping().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationGroupScimMapping().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationGroupScimMapping, a, b2);
      }
      static $() {
        return ["CreateOrganizationGroupScimMapping|1 scim_directory_id 3|2 scim_group_external_id 9"];
      }
    };
    CreateOrganizationGroupResponse = class _CreateOrganizationGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationGroupResponse, a, b2);
      }
      static $() {
        return ["CreateOrganizationGroupResponse|1 group #0", OrganizationGroup];
      }
    };
    UpdateOrganizationGroupRequest = class _UpdateOrganizationGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        this.name = "";
        this.clearMonthlySpendingLimitDollars = false;
        this.visibility = GroupVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupRequest|1 organization_id 9|2 group_id 3|3 name 9|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8|6 visibility #0", GroupVisibility];
      }
    };
    UpdateOrganizationGroupResponse = class _UpdateOrganizationGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupResponse|1 group #0", OrganizationGroup];
      }
    };
    DeleteOrganizationGroupRequest = class _DeleteOrganizationGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteOrganizationGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteOrganizationGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteOrganizationGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteOrganizationGroupRequest, a, b2);
      }
      static $() {
        return ["DeleteOrganizationGroupRequest|1 organization_id 9|2 group_id 3"];
      }
    };
    DeleteOrganizationGroupResponse = class _DeleteOrganizationGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteOrganizationGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteOrganizationGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteOrganizationGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteOrganizationGroupResponse, a, b2);
      }
      static $() {
        return ["DeleteOrganizationGroupResponse"];
      }
    };
    GetOrganizationGroupAutorunSettingsRequest = class _GetOrganizationGroupAutorunSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupAutorunSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupAutorunSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupAutorunSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupAutorunSettingsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupAutorunSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    GetOrganizationGroupAutorunSettingsResponse = class _GetOrganizationGroupAutorunSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupAutorunSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupAutorunSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupAutorunSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupAutorunSettingsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupAutorunSettingsResponse|1 auto_run_controls #0|2 auto_review_run_mode_reset #1", AutoRunControls, AutoReviewRunModeReset];
      }
    };
    UpdateOrganizationGroupAutorunSettingsRequest = class _UpdateOrganizationGroupAutorunSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupAutorunSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupAutorunSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupAutorunSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupAutorunSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupAutorunSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_run_controls #0", AutoRunControls];
      }
    };
    UpdateOrganizationGroupAutorunSettingsResponse = class _UpdateOrganizationGroupAutorunSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupAutorunSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupAutorunSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupAutorunSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupAutorunSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupAutorunSettingsResponse"];
      }
    };
    GetOrganizationGroupMcpSettingsRequest = class _GetOrganizationGroupMcpSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupMcpSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupMcpSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupMcpSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupMcpSettingsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupMcpSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    GetOrganizationGroupMcpSettingsResponse = class _GetOrganizationGroupMcpSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupMcpSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupMcpSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupMcpSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupMcpSettingsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupMcpSettingsResponse|1 allowed_mcp_configuration #0", AllowedMCPConfiguration];
      }
    };
    UpdateOrganizationGroupMcpSettingsRequest = class _UpdateOrganizationGroupMcpSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupMcpSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupMcpSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupMcpSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupMcpSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupMcpSettingsRequest|1 organization_id 9|2 group_id 3|3 allowed_mcp_configuration #0", AllowedMCPConfiguration];
      }
    };
    UpdateOrganizationGroupMcpSettingsResponse = class _UpdateOrganizationGroupMcpSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationGroupMcpSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationGroupMcpSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationGroupMcpSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationGroupMcpSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationGroupMcpSettingsResponse"];
      }
    };
    ExportOrganizationGroupMcpAllowlistRequest = class _ExportOrganizationGroupMcpAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExportOrganizationGroupMcpAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExportOrganizationGroupMcpAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExportOrganizationGroupMcpAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExportOrganizationGroupMcpAllowlistRequest, a, b2);
      }
      static $() {
        return ["ExportOrganizationGroupMcpAllowlistRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    ExportOrganizationGroupMcpAllowlistResponse = class _ExportOrganizationGroupMcpAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.fileJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExportOrganizationGroupMcpAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExportOrganizationGroupMcpAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExportOrganizationGroupMcpAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExportOrganizationGroupMcpAllowlistResponse, a, b2);
      }
      static $() {
        return ["ExportOrganizationGroupMcpAllowlistResponse|1 file_json 9"];
      }
    };
    ExportTeamMcpAllowlistRequest = class _ExportTeamMcpAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExportTeamMcpAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExportTeamMcpAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExportTeamMcpAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExportTeamMcpAllowlistRequest, a, b2);
      }
      static $() {
        return ["ExportTeamMcpAllowlistRequest|1 team_id 5"];
      }
    };
    ExportTeamMcpAllowlistResponse = class _ExportTeamMcpAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.fileJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExportTeamMcpAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExportTeamMcpAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExportTeamMcpAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExportTeamMcpAllowlistResponse, a, b2);
      }
      static $() {
        return ["ExportTeamMcpAllowlistResponse|1 file_json 9"];
      }
    };
    McpAllowlistImportIssue = class _McpAllowlistImportIssue extends __protoMessage3116 {
      constructor(data) {
        super();
        this.path = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAllowlistImportIssue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAllowlistImportIssue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAllowlistImportIssue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistImportIssue, a, b2);
      }
      static $() {
        return ["McpAllowlistImportIssue|1 path 9|2 message 9"];
      }
    };