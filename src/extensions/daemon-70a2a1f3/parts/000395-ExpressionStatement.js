CheckUserApiKeyAccessRequest = class _CheckUserApiKeyAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckUserApiKeyAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckUserApiKeyAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckUserApiKeyAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckUserApiKeyAccessRequest, a, b2);
      }
      static $() {
        return ["CheckUserApiKeyAccessRequest"];
      }
    };
    CheckUserApiKeyAccessResponse = class _CheckUserApiKeyAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasAccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckUserApiKeyAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckUserApiKeyAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckUserApiKeyAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckUserApiKeyAccessResponse, a, b2);
      }
      static $() {
        return ["CheckUserApiKeyAccessResponse|1 has_access 8"];
      }
    };
    IsAllowedFreeTrialUsageRequest = class _IsAllowedFreeTrialUsageRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsAllowedFreeTrialUsageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsAllowedFreeTrialUsageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsAllowedFreeTrialUsageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsAllowedFreeTrialUsageRequest, a, b2);
      }
      static $() {
        return ["IsAllowedFreeTrialUsageRequest"];
      }
    };
    IsAllowedFreeTrialUsageResponse = class _IsAllowedFreeTrialUsageResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isAllowed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsAllowedFreeTrialUsageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsAllowedFreeTrialUsageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsAllowedFreeTrialUsageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsAllowedFreeTrialUsageResponse, a, b2);
      }
      static $() {
        return ["IsAllowedFreeTrialUsageResponse|1 is_allowed 8"];
      }
    };
    IsNextSetupRunFreeRequest = class _IsNextSetupRunFreeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsNextSetupRunFreeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsNextSetupRunFreeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsNextSetupRunFreeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsNextSetupRunFreeRequest, a, b2);
      }
      static $() {
        return ["IsNextSetupRunFreeRequest|1 bc_id 9?"];
      }
    };
    IsNextSetupRunFreeResponse = class _IsNextSetupRunFreeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isFree = false;
        this.remainingRuns = 0;
        this.isPromotionEnabled = false;
        this.areFollowupsFree = false;
        this.remainingFollowups = 0;
        this.isCurrentRunFree = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsNextSetupRunFreeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsNextSetupRunFreeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsNextSetupRunFreeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsNextSetupRunFreeResponse, a, b2);
      }
      static $() {
        return ["IsNextSetupRunFreeResponse|1 is_free 8|2 remaining_runs 13|3 is_promotion_enabled 8|4 are_followups_free 8|5 remaining_followups 13|6 is_current_run_free 8"];
      }
    };
    DirectoryGroup = class _DirectoryGroup extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.id = 0;
        this.memberCount = 0;
        this.hardLimitPerUserDollars = 0;
        this.externalId = "";
        this.perUserMonthlyLimitDollars = 0;
        this.canonicalGroupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DirectoryGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DirectoryGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DirectoryGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DirectoryGroup, a, b2);
      }
      static $() {
        return ["DirectoryGroup|1 name 9|2 id 5|3 member_count 5|4 hard_limit_per_user_dollars 5|5 auto_run_controls #0|6 external_id 9|7 per_user_monthly_limit_dollars 5|8 allowed_mcp_configuration #1|9 canonical_group_public_id 9", AutoRunControls, AllowedMCPConfiguration];
      }
    };
    GetDirectoryGroupsRequest = class _GetDirectoryGroupsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.unmigratedOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDirectoryGroupsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDirectoryGroupsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDirectoryGroupsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDirectoryGroupsRequest, a, b2);
      }
      static $() {
        return ["GetDirectoryGroupsRequest|1 team_id 5|2 unmigrated_only 8"];
      }
    };
    GetDirectoryGroupsResponse = class _GetDirectoryGroupsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directoryGroups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDirectoryGroupsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDirectoryGroupsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDirectoryGroupsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDirectoryGroupsResponse, a, b2);
      }
      static $() {
        return ["GetDirectoryGroupsResponse|1 directory_groups #0*", DirectoryGroup];
      }
    };
    UpdateDirectoryGroupSettingsRequest = class _UpdateDirectoryGroupSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directoryGroupId = 0;
        this.perUserMonthlyLimitDollars = 0;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateDirectoryGroupSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateDirectoryGroupSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateDirectoryGroupSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateDirectoryGroupSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateDirectoryGroupSettingsRequest|1 directory_group_id 5|2 hard_limit_per_user_dollars 5?|4 per_user_monthly_limit_dollars 5|3 auto_run_controls #0|5 team_id 5|6 allowed_mcp_configuration #1?", AutoRunControls, AllowedMCPConfiguration];
      }
    };
    UpdateDirectoryGroupSettingsResponse = class _UpdateDirectoryGroupSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateDirectoryGroupSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateDirectoryGroupSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateDirectoryGroupSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateDirectoryGroupSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateDirectoryGroupSettingsResponse"];
      }
    };
    DailySpendPoint = class _DailySpendPoint extends __protoMessage3116 {
      constructor(data) {
        super();
        this.day = protoInt64.zero;
        this.spendCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DailySpendPoint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DailySpendPoint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DailySpendPoint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DailySpendPoint, a, b2);
      }
      static $() {
        return ["DailySpendPoint|1 day 3|2 spend_cents 5"];
      }
    };
    GetDailySpendByCategoryRequest = class _GetDailySpendByCategoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.periodStartMs = protoInt64.zero;
        this.periodEndMs = protoInt64.zero;
        this.groupBy = SpendGroupByCategory.UNSPECIFIED;
        this.products = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDailySpendByCategoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDailySpendByCategoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDailySpendByCategoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDailySpendByCategoryRequest, a, b2);
      }
      static $() {
        return ["GetDailySpendByCategoryRequest|1 team_id 5?|2 user_id 5?|3 period_start_ms 3|4 period_end_ms 3|5 group_by #0|6 spend_type #1?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 include_credit_usage 8?", SpendGroupByCategory, SpendType];
      }
    };
    DailySpendByCategory = class _DailySpendByCategory extends __protoMessage3116 {
      constructor(data) {
        super();
        this.day = protoInt64.zero;
        this.category = "";
        this.spendCents = 0;
        this.totalTokens = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DailySpendByCategory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DailySpendByCategory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DailySpendByCategory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DailySpendByCategory, a, b2);
      }
      static $() {
        return ["DailySpendByCategory|1 day 3|2 category 9|3 spend_cents 5|4 total_tokens 3"];
      }
    };
    GetDailySpendByCategoryResponse = class _GetDailySpendByCategoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.dailySpend = [];
        this.categories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDailySpendByCategoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDailySpendByCategoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDailySpendByCategoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDailySpendByCategoryResponse, a, b2);
      }
      static $() {
        return ["GetDailySpendByCategoryResponse|1 daily_spend #0*|2 categories 9*|3 effective_limit_cents 5?", DailySpendByCategory];
      }
    };
    GetOrgDailySpendByCategoryRequest = class _GetOrgDailySpendByCategoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.periodStartMs = protoInt64.zero;
        this.periodEndMs = protoInt64.zero;
        this.groupBy = SpendGroupByCategory.UNSPECIFIED;
        this.products = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrgDailySpendByCategoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrgDailySpendByCategoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrgDailySpendByCategoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrgDailySpendByCategoryRequest, a, b2);
      }
      static $() {
        return ["GetOrgDailySpendByCategoryRequest|1 organization_id 9|2 period_start_ms 3|3 period_end_ms 3|4 group_by #0|5 spend_type #1?|6 team_id 5?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 user_id 5?", SpendGroupByCategory, SpendType];
      }
    };
    Group = class _Group extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.name = "";
        this.teamId = 0;
        this.memberCount = 0;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.type = GroupType.UNSPECIFIED;
        this.members = [];
        this.formerMembers = [];
        this.dailySpend = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Group().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Group().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Group().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Group, a, b2);
      }
      static $() {
        return ["Group|1 id 5|2 name 9|3 team_id 5|4 directory_group_id 5?|5 member_count 5|6 created_at 3|7 updated_at 3|8 type #0|9 members #1*|10 spend_cents 5?|11 directory_group_name 9?|12 former_members #1*|13 daily_spend #2*", GroupType, GroupMember, DailySpendPoint];
      }
    };
    GroupMember = class _GroupMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.name = "";
        this.email = "";
        this.joinedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GroupMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GroupMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GroupMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GroupMember, a, b2);
      }
      static $() {
        return ["GroupMember|1 user_id 5|2 name 9|3 email 9|4 joined_at 3|5 spend_cents 5?|6 left_at 3?|7 effective_per_user_limit_dollars 5?"];
      }
    };
    ServiceAccountSpendInfo = class _ServiceAccountSpendInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccountId = "";
        this.name = "";
        this.serviceType = "";
        this.spendCents = 0;
        this.dailySpend = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceAccountSpendInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceAccountSpendInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceAccountSpendInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceAccountSpendInfo, a, b2);
      }
      static $() {
        return ["ServiceAccountSpendInfo|1 service_account_id 9|2 name 9|3 service_type 9|4 spend_cents 5|5 daily_spend #0*|6 creator_name 9?|7 created_at 3?", DailySpendPoint];
      }
    };
    GetGroupsRequest = class _GetGroupsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGroupsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGroupsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGroupsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGroupsRequest, a, b2);
      }
      static $() {
        return ["GetGroupsRequest|1 team_id 5|2 type #0?|3 reference_date 3?", GroupType];
      }
    };
    GetGroupsResponse = class _GetGroupsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groups = [];
        this.unassignedMembers = [];
        this.teamDailySpend = [];
        this.serviceAccounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGroupsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGroupsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGroupsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGroupsResponse, a, b2);
      }
      static $() {
        return ["GetGroupsResponse|1 groups #0*|2 unassigned_members #1*|3 unassigned_group #0?|4 cycle_start 3?|5 cycle_end 3?|6 team_daily_spend #2*|7 service_accounts #3*", Group, GroupMember, DailySpendPoint, ServiceAccountSpendInfo];
      }
    };
    GetGroupMembersRequest = class _GetGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGroupMembersRequest, a, b2);
      }
      static $() {
        return ["GetGroupMembersRequest|1 group_id 5|2 team_id 5|3 type #0?", GroupType];
      }
    };
    GetGroupMembersResponse = class _GetGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.members = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGroupMembersResponse, a, b2);
      }
      static $() {
        return ["GetGroupMembersResponse|1 members #0*", GroupMember];
      }
    };
    CreateGroupRequest = class _CreateGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGroupRequest, a, b2);
      }
      static $() {
        return ["CreateGroupRequest|1 team_id 5|2 name 9|3 directory_group_id 5?|4 type #0?", GroupType];
      }
    };
    CreateGroupResponse = class _CreateGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGroupResponse, a, b2);
      }
      static $() {
        return ["CreateGroupResponse|1 group #0", Group];
      }
    };
    UpdateGroupRequest = class _UpdateGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGroupRequest, a, b2);
      }
      static $() {
        return ["UpdateGroupRequest|1 group_id 5|2 team_id 5|3 name 9?|4 type #0?|5 directory_group_id 5?", GroupType];
      }
    };
    UpdateGroupResponse = class _UpdateGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGroupResponse, a, b2);
      }
      static $() {
        return ["UpdateGroupResponse|1 group #0", Group];
      }
    };
    DeleteGroupRequest = class _DeleteGroupRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGroupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGroupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGroupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGroupRequest, a, b2);
      }
      static $() {
        return ["DeleteGroupRequest|1 group_id 5|2 team_id 5|3 type #0?", GroupType];
      }
    };
    DeleteGroupResponse = class _DeleteGroupResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGroupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGroupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGroupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGroupResponse, a, b2);
      }
      static $() {
        return ["DeleteGroupResponse"];
      }
    };
    AddGroupMembersRequest = class _AddGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddGroupMembersRequest, a, b2);
      }
      static $() {
        return ["AddGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", GroupType];
      }
    };
    AddGroupMembersResponse = class _AddGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddGroupMembersResponse, a, b2);
      }
      static $() {
        return ["AddGroupMembersResponse|1 group #0", Group];
      }
    };
    RemoveGroupMembersRequest = class _RemoveGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveGroupMembersRequest, a, b2);
      }
      static $() {
        return ["RemoveGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", GroupType];
      }
    };
    RemoveGroupMembersResponse = class _RemoveGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveGroupMembersResponse, a, b2);
      }
      static $() {
        return ["RemoveGroupMembersResponse|1 group #0", Group];
      }
    };
    GroupAssignment = class _GroupAssignment extends __protoMessage3116 {
      constructor(data) {
        super();
        this.email = "";
        this.groupName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GroupAssignment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GroupAssignment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GroupAssignment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GroupAssignment, a, b2);
      }
      static $() {
        return ["GroupAssignment|1 email 9|2 group_name 9"];
      }
    };
    BulkAssignGroupMembersRequest = class _BulkAssignGroupMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.assignments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkAssignGroupMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkAssignGroupMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkAssignGroupMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkAssignGroupMembersRequest, a, b2);
      }
      static $() {
        return ["BulkAssignGroupMembersRequest|1 team_id 5|2 assignments #0*|3 type #1?", GroupAssignment, GroupType];
      }
    };
    AssignmentResult = class _AssignmentResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.email = "";
        this.groupName = "";
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AssignmentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AssignmentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AssignmentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AssignmentResult, a, b2);
      }
      static $() {
        return ["AssignmentResult|1 email 9|2 group_name 9|3 success 8|4 error_message 9?"];
      }
    };
    BulkAssignGroupMembersResponse = class _BulkAssignGroupMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.createdGroups = [];
        this.results = [];
        this.successCount = 0;
        this.errorCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkAssignGroupMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkAssignGroupMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkAssignGroupMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkAssignGroupMembersResponse, a, b2);
      }
      static $() {
        return ["BulkAssignGroupMembersResponse|1 created_groups 9*|2 results #0*|3 success_count 5|4 error_count 5", AssignmentResult];
      }
    };
    PreviewAttachGroupToDirectoryRequest = class _PreviewAttachGroupToDirectoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        this.directoryGroupId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewAttachGroupToDirectoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewAttachGroupToDirectoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewAttachGroupToDirectoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewAttachGroupToDirectoryRequest, a, b2);
      }
      static $() {
        return ["PreviewAttachGroupToDirectoryRequest|1 group_id 5|2 team_id 5|3 directory_group_id 5|4 type #0?", GroupType];
      }
    };
    GroupMemberChange = class _GroupMemberChange extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.email = "";
        this.name = "";
        this.changeType = GroupMemberChangeType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GroupMemberChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GroupMemberChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GroupMemberChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GroupMemberChange, a, b2);
      }
      static $() {
        return ["GroupMemberChange|1 user_id 5|2 email 9|3 name 9|4 change_type #0", GroupMemberChangeType];
      }
    };