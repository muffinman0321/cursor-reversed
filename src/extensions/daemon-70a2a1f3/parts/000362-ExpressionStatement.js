OrganizationGroupServiceAccountMember = class _OrganizationGroupServiceAccountMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccountId = "";
        this.name = "";
        this.serviceType = "";
        this.joinedAt = protoInt64.zero;
        this.archived = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationGroupServiceAccountMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationGroupServiceAccountMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationGroupServiceAccountMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationGroupServiceAccountMember, a, b2);
      }
      static $() {
        return ["OrganizationGroupServiceAccountMember|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5?|5 owning_team_name 9?|6 joined_at 3|7 archived 8"];
      }
    };
    GetOrganizationGroupServiceAccountMembersRequest = class _GetOrganizationGroupServiceAccountMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupServiceAccountMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupServiceAccountMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupServiceAccountMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupServiceAccountMembersRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupServiceAccountMembersRequest|1 organization_id 9|2 group_public_id 9"];
      }
    };
    GetOrganizationGroupServiceAccountMembersResponse = class _GetOrganizationGroupServiceAccountMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationGroupServiceAccountMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationGroupServiceAccountMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationGroupServiceAccountMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationGroupServiceAccountMembersResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationGroupServiceAccountMembersResponse|1 service_accounts #0*", OrganizationGroupServiceAccountMember];
      }
    };
    OrganizationServiceAccount = class _OrganizationServiceAccount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccountId = "";
        this.name = "";
        this.serviceType = "";
        this.owningTeamId = 0;
        this.createdAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationServiceAccount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationServiceAccount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationServiceAccount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationServiceAccount, a, b2);
      }
      static $() {
        return ["OrganizationServiceAccount|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5|5 owning_team_name 9?|6 created_at 3"];
      }
    };
    GetOrganizationServiceAccountsRequest = class _GetOrganizationServiceAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationServiceAccountsRequest|1 organization_id 9"];
      }
    };
    GetOrganizationServiceAccountsResponse = class _GetOrganizationServiceAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationServiceAccountsResponse|1 service_accounts #0*", OrganizationServiceAccount];
      }
    };
    AddOrganizationGroupServiceAccountsRequest = class _AddOrganizationGroupServiceAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        this.serviceAccountIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddOrganizationGroupServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddOrganizationGroupServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddOrganizationGroupServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddOrganizationGroupServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["AddOrganizationGroupServiceAccountsRequest|1 organization_id 9|2 group_id 3|3 service_account_ids 9*"];
      }
    };
    AddOrganizationGroupServiceAccountsResponse = class _AddOrganizationGroupServiceAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddOrganizationGroupServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddOrganizationGroupServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddOrganizationGroupServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddOrganizationGroupServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["AddOrganizationGroupServiceAccountsResponse|1 added_count 5"];
      }
    };
    RemoveOrganizationGroupServiceAccountsRequest = class _RemoveOrganizationGroupServiceAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.groupId = protoInt64.zero;
        this.serviceAccountIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationGroupServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationGroupServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationGroupServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationGroupServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["RemoveOrganizationGroupServiceAccountsRequest|1 organization_id 9|2 group_id 3|3 service_account_ids 9*"];
      }
    };
    RemoveOrganizationGroupServiceAccountsResponse = class _RemoveOrganizationGroupServiceAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationGroupServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationGroupServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationGroupServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationGroupServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["RemoveOrganizationGroupServiceAccountsResponse|1 removed_count 5"];
      }
    };
    TeamGroup = class _TeamGroup extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.name = "";
        this.teamId = 0;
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
        return new _TeamGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGroup, a, b2);
      }
      static $() {
        return ["TeamGroup|1 id 3|2 name 9|3 team_id 5|4 created_at 3|5 updated_at 3|6 member_count 5|7 public_id 9|8 monthly_spending_limit_dollars 5?|9 ant_cyber_approved 8|10 ant_cyber_verification_status #0?|11 visibility #1|12 grok_bot_enabled 8?|15 cloud_agent_enabled 8?|13 anthropic_efs_status #2|14 is_idp_synced 8|16 slug 9?", AnthropicCyberVerificationStatus, GroupVisibility, AnthropicEfsStatus];
      }
    };
    GetTeamGroupsRequest = class _GetTeamGroupsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupsRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 search_term 9?"];
      }
    };
    GetTeamGroupsResponse = class _GetTeamGroupsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groups = [];
        this.totalGroups = 0;
        this.totalPages = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupsResponse|1 groups #0*|2 total_groups 5|3 total_pages 5", TeamGroup];
      }
    };
    GetTeamGroupRequest = class _GetTeamGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupResponse = class _GetTeamGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupResponse|1 group #0", TeamGroup];
      }
    };
    TeamGroupMember = class _TeamGroupMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.joinedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGroupMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGroupMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGroupMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGroupMember, a, b2);
      }
      static $() {
        return ["TeamGroupMember|1 user_id 5|2 email 9?|3 first_name 9?|4 last_name 9?|5 joined_at 3|6 monthly_spending_limit_dollars 5?|7 spend_cents 5?|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 fast_premium_requests 5?"];
      }
    };
    GetTeamGroupMembersRequest = class _GetTeamGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupMembersRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupMembersRequest|1 team_id 5|2 group_public_id 9|3 page 5?|4 page_size 5?|5 search_term 9?|6 sort_by 9?|7 sort_direction 9?"];
      }
    };
    GetTeamGroupMembersResponse = class _GetTeamGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.members = [];
        this.totalMembers = 0;
        this.totalPages = 0;
        this.isPooledPlan = false;
        this.hasTokenBasedPricing = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupMembersResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5|4 is_pooled_plan 8|5 has_token_based_pricing 8", TeamGroupMember];
      }
    };
    CreateTeamGroupRequest = class _CreateTeamGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.visibility = GroupVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupRequest, a, b2);
      }
      static $() {
        return ["CreateTeamGroupRequest|1 team_id 5|2 name 9|3 scim_mapping #0?|4 visibility #1", CreateOrganizationGroupScimMapping, GroupVisibility];
      }
    };
    CreateTeamGroupResponse = class _CreateTeamGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupResponse, a, b2);
      }
      static $() {
        return ["CreateTeamGroupResponse|1 group #0", TeamGroup];
      }
    };
    UpdateTeamGroupRequest = class _UpdateTeamGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.name = "";
        this.clearMonthlySpendingLimitDollars = false;
        this.visibility = GroupVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupRequest|1 team_id 5|2 group_id 3|3 name 9|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8|6 visibility #0|7 grok_bot_enabled 8?|8 cloud_agent_enabled 8?", GroupVisibility];
      }
    };
    UpdateTeamGroupResponse = class _UpdateTeamGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupResponse|1 group #0", TeamGroup];
      }
    };
    DeleteTeamGroupRequest = class _DeleteTeamGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamGroupRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamGroupRequest|1 team_id 5|2 group_id 3"];
      }
    };
    DeleteTeamGroupResponse = class _DeleteTeamGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamGroupResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamGroupResponse"];
      }
    };
    AddTeamGroupMembersRequest = class _AddTeamGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTeamGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTeamGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTeamGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTeamGroupMembersRequest, a, b2);
      }
      static $() {
        return ["AddTeamGroupMembersRequest|1 team_id 5|2 group_id 3|3 user_ids 5*"];
      }
    };
    AddTeamGroupMembersResponse = class _AddTeamGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTeamGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTeamGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTeamGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTeamGroupMembersResponse, a, b2);
      }
      static $() {
        return ["AddTeamGroupMembersResponse|1 added_count 5"];
      }
    };
    RemoveTeamGroupMembersRequest = class _RemoveTeamGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveTeamGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveTeamGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveTeamGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveTeamGroupMembersRequest, a, b2);
      }
      static $() {
        return ["RemoveTeamGroupMembersRequest|1 team_id 5|2 group_id 3|3 user_ids 5*"];
      }
    };
    RemoveTeamGroupMembersResponse = class _RemoveTeamGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveTeamGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveTeamGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveTeamGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveTeamGroupMembersResponse, a, b2);
      }
      static $() {
        return ["RemoveTeamGroupMembersResponse|1 removed_count 5"];
      }
    };
    UpdateTeamGroupMemberRequest = class _UpdateTeamGroupMemberRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.userId = 0;
        this.clearMonthlySpendingLimitDollars = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupMemberRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupMemberRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupMemberRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupMemberRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupMemberRequest|1 team_id 5|2 group_id 3|3 user_id 5|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8"];
      }
    };
    UpdateTeamGroupMemberResponse = class _UpdateTeamGroupMemberResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupMemberResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupMemberResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupMemberResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupMemberResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupMemberResponse|1 member #0", TeamGroupMember];
      }
    };
    GetTeamGroupAutorunSettingsRequest = class _GetTeamGroupAutorunSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupAutorunSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupAutorunSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupAutorunSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupAutorunSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupAutorunSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupAutorunSettingsResponse = class _GetTeamGroupAutorunSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupAutorunSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupAutorunSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupAutorunSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupAutorunSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupAutorunSettingsResponse|1 auto_run_controls #0|2 auto_review_run_mode_reset #1", AutoRunControls, AutoReviewRunModeReset];
      }
    };
    UpdateTeamGroupAutorunSettingsRequest = class _UpdateTeamGroupAutorunSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupAutorunSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupAutorunSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupAutorunSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupAutorunSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupAutorunSettingsRequest|1 team_id 5|2 group_id 3|3 auto_run_controls #0", AutoRunControls];
      }
    };
    UpdateTeamGroupAutorunSettingsResponse = class _UpdateTeamGroupAutorunSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupAutorunSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupAutorunSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupAutorunSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupAutorunSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupAutorunSettingsResponse"];
      }
    };
    GetTeamGroupMcpSettingsRequest = class _GetTeamGroupMcpSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupMcpSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupMcpSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupMcpSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupMcpSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupMcpSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupMcpSettingsResponse = class _GetTeamGroupMcpSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupMcpSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupMcpSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupMcpSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupMcpSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupMcpSettingsResponse|1 allowed_mcp_configuration #0", AllowedMCPConfiguration];
      }
    };
    UpdateTeamGroupMcpSettingsRequest = class _UpdateTeamGroupMcpSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupMcpSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupMcpSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupMcpSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupMcpSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupMcpSettingsRequest|1 team_id 5|2 group_id 3|3 allowed_mcp_configuration #0", AllowedMCPConfiguration];
      }
    };
    UpdateTeamGroupMcpSettingsResponse = class _UpdateTeamGroupMcpSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupMcpSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupMcpSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupMcpSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupMcpSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupMcpSettingsResponse"];
      }
    };