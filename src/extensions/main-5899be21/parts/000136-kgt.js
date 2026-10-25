class kgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.membershipType = "", this.outcome = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kgt, t, r);
      }
      static $() {
        return ["OrganizationEnterpriseTrialTeamApplyResult|1 team_id 5|2 membership_type 9|3 outcome 9|4 previous_expiration_ms 3?|5 membership_expiration_ms 3?"];
      }
    }
    class Pgt extends $2 {
      constructor(t) {
        super(), this.organizationId = a.protoInt64.zero, this.enterpriseTrialEndMs = a.protoInt64.zero, this.teams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pgt, t, r);
      }
      static $() {
        return ["ApplyOrganizationEnterpriseTrialEndInternalResponse|1 organization_id 3|2 enterprise_trial_end_ms 3|3 teams #0*", kgt];
      }
    }
    class Igt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Igt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Igt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Igt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Igt, t, r);
      }
      static $() {
        return ["GetXaiUserUsageSnapshotRequest|1 xai_team_id 9?"];
      }
    }
    class Tgt extends $2 {
      constructor(t) {
        super(), this.product = "", this.usagePercent = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tgt, t, r);
      }
      static $() {
        return ["XaiUsageProductShare|1 product 9|2 usage_percent 1"];
      }
    }
    class xgt extends $2 {
      constructor(t) {
        super(), this.productUsage = [], this.prepaidBalanceWithheld = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xgt, t, r);
      }
      static $() {
        return ["GetXaiUserUsageSnapshotResponse|1 current_period_start_ms 3?|2 current_period_end_ms 3?|3 usage_percent 1?|4 product_usage #0*|5 prepaid_balance_cents 3?|6 prepaid_balance_withheld 8", Tgt];
      }
    }
    class Egt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.addDelayDays = 0, this.hideAllNudges = !1, this.hideNonAdminNudges = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Egt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Egt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Egt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Egt, t, r);
      }
      static $() {
        return ["TeamOffboardingConfigInternal|1 team_id 5|2 add_delay_days 5|3 hide_all_nudges 8|4 hide_non_admin_nudges 8"];
      }
    }
    class Rgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rgt, t, r);
      }
      static $() {
        return ["GetTeamOffboardingConfigInternalRequest|1 team_id 5"];
      }
    }
    class Cgt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cgt, t, r);
      }
      static $() {
        return ["GetTeamOffboardingConfigInternalResponse|1 config #0", Egt];
      }
    }
    class Ugt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ugt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ugt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ugt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ugt, t, r);
      }
      static $() {
        return ["UpdateTeamOffboardingConfigInternalRequest|1 team_id 5|2 add_delay_days 5?|3 hide_all_nudges 8?|4 hide_non_admin_nudges 8?|5 changed_by 9?"];
      }
    }
    class Agt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Agt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Agt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Agt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Agt, t, r);
      }
      static $() {
        return ["UpdateTeamOffboardingConfigInternalResponse|1 config #0", Egt];
      }
    }
    class Ogt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.amountCents = a.protoInt64.zero, this.expiresAtMs = a.protoInt64.zero, this.allowedModelIds = [], this.subscriptionProductId = "", this.applicableProducts = [], this.entitlements = [], this.ownership = T4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ogt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ogt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ogt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ogt, t, r);
      }
      static $() {
        return ["CreateTeamCreditGrantInternalRequest|1 team_id 5|2 amount_cents 3|3 expires_at_ms 3|4 starts_at_ms 3?|5 allowed_model_ids 9*|6 subscription_product_id 9|7 applicable_products 9*|8 show_in_client 8?|9 created_by 9?|10 entitlements 9*|11 ownership #0", T4];
      }
    }
    class Ngt extends $2 {
      constructor(t) {
        super(), this.grantId = "", this.teamId = 0, this.totalCents = a.protoInt64.zero, this.usedCents = a.protoInt64.zero, this.expiresAtMs = a.protoInt64.zero, this.allowedModelIds = [], this.subscriptionProductId = "", this.applicableProducts = [], this.showInClient = !1, this.priority = 0, this.createdAtMs = a.protoInt64.zero, this.entitlements = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ngt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ngt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ngt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ngt, t, r);
      }
      static $() {
        return ["TeamCreditGrantInternal|1 grant_id 9|2 team_id 5|3 total_cents 3|4 used_cents 3|5 starts_at_ms 3?|6 expires_at_ms 3|7 allowed_model_ids 9*|8 subscription_product_id 9|9 applicable_products 9*|10 show_in_client 8|11 priority 5|12 created_at_ms 3|13 source_type 9?|14 organization_id 9?|15 entitlements 9*"];
      }
    }
    class Mgt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mgt, t, r);
      }
      static $() {
        return ["CreateTeamCreditGrantInternalResponse|1 grant #0", Ngt];
      }
    }
    class $gt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.includeExpired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $gt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $gt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $gt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($gt, t, r);
      }
      static $() {
        return ["ListTeamCreditGrantsInternalRequest|1 team_id 5|2 include_expired 8"];
      }
    }
    class Dgt extends $2 {
      constructor(t) {
        super(), this.grants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dgt, t, r);
      }
      static $() {
        return ["ListTeamCreditGrantsInternalResponse|1 grants #0*", Ngt];
      }
    }
    class Fgt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fgt, t, r);
      }
      static $() {
        return ["CreateTeamsTrialV2ReferralCodeRequest"];
      }
    }
    class Lgt extends $2 {
      constructor(t) {
        super(), this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lgt, t, r);
      }
      static $() {
        return ["CreateTeamsTrialV2ReferralCodeResponse|1 code 9"];
      }
    }
    class Ggt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ggt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ggt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ggt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ggt, t, r);
      }
      static $() {
        return ["GetTeamAnalyticsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 version 9?"];
      }
    }
    class zgt extends $2 {
      constructor(t) {
        super(), this.dailyMetrics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zgt, t, r);
      }
      static $() {
        return ["GetTeamAnalyticsResponse|1 daily_metrics #0*|2 period #1|3 active_users #2", Xgt, Ygt, Qgt];
      }
    }
    class Kgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kgt, t, r);
      }
      static $() {
        return ["GetUserAnalyticsRequest|1 team_id 5|2 user_id 5|3 start_date 3?|4 end_date 3?|5 version 9?"];
      }
    }
    class jgt extends $2 {
      constructor(t) {
        super(), this.dailyMetrics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jgt, t, r);
      }
      static $() {
        return ["GetUserAnalyticsResponse|1 daily_metrics #0*|2 period #1|3 apply_lines_rank 5?|4 tabs_accepted_rank 5?|5 total_team_members 5?|6 total_apply_lines 5?|7 team_average_apply_lines 5?|8 total_tabs_accepted 5?|9 team_average_tabs_accepted 5?|10 total_members_in_team 5?", Xgt, Ygt];
      }
    }
    class Vgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vgt, t, r);
      }
      static $() {
        return ["GetTeamRawDataRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 version 9?"];
      }
    }
    class Hgt extends $2 {
      constructor(t) {
        super(), this.data = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hgt, t, r);
      }
      static $() {
        return ["GetTeamRawDataResponse|1 data #0*|2 period #1", Wgt, Ygt];
      }
    }
    class Wgt extends $2 {
      constructor(t) {
        super(), this.date = a.protoInt64.zero, this.userId = 0, this.isActive = !1, this.totalLinesAdded = 0, this.totalLinesDeleted = 0, this.acceptedLinesAdded = 0, this.acceptedLinesDeleted = 0, this.totalApplies = 0, this.totalAccepts = 0, this.totalRejects = 0, this.totalTabsShown = 0, this.totalTabsAccepted = 0, this.composerRequests = 0, this.chatRequests = 0, this.agentRequests = 0, this.cmdkUsages = 0, this.subscriptionIncludedReqs = 0, this.apiKeyReqs = 0, this.usageBasedReqs = 0, this.bugbotUsages = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wgt, t, r);
      }
      static $() {
        return ["RawUserData|1 date 3|2 user_id 5|3 is_active 8|4 total_lines_added 5|5 total_lines_deleted 5|6 accepted_lines_added 5|7 accepted_lines_deleted 5|8 total_applies 5|9 total_accepts 5|10 total_rejects 5|11 total_tabs_shown 5|12 total_tabs_accepted 5|13 composer_requests 5|14 chat_requests 5|15 agent_requests 5|16 cmdk_usages 5|17 subscription_included_reqs 5|18 api_key_reqs 5|19 usage_based_reqs 5|20 bugbot_usages 5|21 most_used_model 9?|22 apply_most_used_extension 9?|23 tab_most_used_extension 9?|24 client_version 9?|25 email 9?"];
      }
    }
    class Qgt extends $2 {
      constructor(t) {
        super(), this.current = 0, this.previous = 0, this.percentChange = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qgt, t, r);
      }
      static $() {
        return ["ActiveUsers|1 current 5|2 previous 5|3 percent_change 5"];
      }
    }
    class Ygt extends $2 {
      constructor(t) {
        super(), this.startDate = a.protoInt64.zero, this.endDate = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ygt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ygt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ygt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ygt, t, r);
      }
      static $() {
        return ["AnalyticsPeriod|1 start_date 3|2 end_date 3"];
      }
    }
    class Xgt extends $2 {
      constructor(t) {
        super(), this.date = a.protoInt64.zero, this.activeUsers = 0, this.linesAdded = 0, this.linesDeleted = 0, this.acceptedLinesAdded = 0, this.acceptedLinesDeleted = 0, this.totalApplies = 0, this.totalAccepts = 0, this.totalRejects = 0, this.totalTabsShown = 0, this.totalTabsAccepted = 0, this.composerRequests = 0, this.chatRequests = 0, this.agentRequests = 0, this.cmdkUsages = 0, this.subscriptionIncludedReqs = 0, this.apiKeyReqs = 0, this.usageBasedReqs = 0, this.bugbotUsages = 0, this.modelUsage = [], this.extensionUsage = [], this.tabExtensionUsage = [], this.clientVersionUsage = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xgt, t, r);
      }
      static $() {
        return ["DailyMetrics|1 date 3|2 active_users 5|3 lines_added 5|4 lines_deleted 5|5 accepted_lines_added 5|6 accepted_lines_deleted 5|7 total_applies 5|8 total_accepts 5|9 total_rejects 5|10 total_tabs_shown 5|11 total_tabs_accepted 5|12 composer_requests 5|13 chat_requests 5|14 agent_requests 5|15 cmdk_usages 5|16 subscription_included_reqs 5|17 api_key_reqs 5|18 usage_based_reqs 5|19 bugbot_usages 5|20 model_usage #0*|21 extension_usage #0*|22 tab_extension_usage #0*|23 client_version_usage #0*", Zgt];
      }
    }
    class Zgt extends $2 {
      constructor(t) {
        super(), this.name = "", this.count = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zgt, t, r);
      }
      static $() {
        return ["StringCount|1 name 9|2 count 5"];
      }
    }
    class t_t extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamRepoType = "", this.repoId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t_t, t, r);
      }
      static $() {
        return ["SetTeamRepoTypeRequest|1 team_id 5|2 team_repo_type 9|3 repo_id 5"];
      }
    }
    class r_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r_t, t, r);
      }
      static $() {
        return ["SetTeamRepoTypeResponse"];
      }
    }
    class e_t extends $2 {
      constructor(t) {
        super(), this.conversationId = "", this.timestampBeforeRequest = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e_t, t, r);
      }
      static $() {
        return ["GetClientUsageDataRequest|1 conversation_id 9|2 timestamp_before_request 5"];
      }
    }
    class n_t extends $2 {
      constructor(t) {
        super(), this.itemsWithCost = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n_t, t, r);
      }
      static $() {
        return ["GetClientUsageDataResponse|1 items_with_cost #0*", s_t];
      }
    }
    class s_t extends $2 {
      constructor(t) {
        super(), this.name = "", this.costInCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s_t, t, r);
      }
      static $() {
        return ["GetClientUsageDataResponse.NameToCost|1 name 9|2 cost_in_cents 5"];
      }
    }
    class i_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i_t, t, r);
      }
      static $() {
        return ["GetCurrentPeriodUsageRequest|1 team_id 5?|2 include_pooled_usage 8?"];
      }
    }
    class o_t extends $2 {
      constructor(t) {
        super(), this.billingCycleStart = a.protoInt64.zero, this.billingCycleEnd = a.protoInt64.zero, this.enabled = !1, this.displayMessage = "", this.autoBucketModels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o_t, t, r);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse|1 billing_cycle_start 3|2 billing_cycle_end 3|3 plan_usage #0|4 spend_limit_usage #1|5 display_threshold 5?|6 enabled 8|7 display_message 9|8 free_best_of_n_promotion #2?|11 auto_model_selected_display_message 9?|12 named_model_selected_display_message 9?|13 auto_bucket_models 9*", a_t, u_t, c_t];
      }
    }
    class a_t extends $2 {
      constructor(t) {
        super(), this.totalSpend = 0, this.includedSpend = 0, this.bonusSpend = 0, this.remaining = 0, this.limit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a_t, t, r);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse.PlanUsage|1 total_spend 5|2 included_spend 5|3 bonus_spend 5|4 remaining 5|5 limit 5|6 remaining_bonus 8?|7 bonus_tooltip 9?|8 auto_spend 5?|9 api_spend 5?|10 auto_limit 5?|11 api_limit 5?|12 auto_percent_used 1?|13 api_percent_used 1?|14 total_percent_used 1?"];
      }
    }
    class u_t extends $2 {
      constructor(t) {
        super(), this.totalSpend = 0, this.individualUsed = 0, this.individualRemaining = 0, this.limitType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u_t, t, r);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse.SpendLimitUsage|1 total_spend 5|2 pooled_limit 3?|3 pooled_used 5?|4 pooled_remaining 3?|5 individual_limit 5?|6 individual_used 5|7 individual_remaining 5|8 limit_type 9|9 overall_limit 5?|10 overall_used 5?|11 overall_remaining 5?"];
      }
    }
    class c_t extends $2 {
      constructor(t) {
        super(), this.trialsUsed = 0, this.trialsRemaining = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c_t, t, r);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse.FreeBestOfNPromotion|1 trials_used 5|2 trials_remaining 5"];
      }
    }
    class l_t extends $2 {
      constructor(t) {
        super(), this.expectedCurrentPeriodStartMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l_t, t, r);
      }
      static $() {
        return ["UseSandBankedResetRequest|1 expected_current_period_start_ms 3"];
      }
    }
    class m_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m_t, t, r);
      }
      static $() {
        return ["UseSandBankedResetResponse|1 new_current_period_start #0", a.Timestamp];
      }
    }
    class d_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d_t, t, r);
      }
      static $() {
        return ["ListSandBankedResetsRequest"];
      }
    }
    class f_t extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f_t, t, r);
      }
      static $() {
        return ["SandBankedReset|1 id 3|2 created_at #0|3 expires_at #0?", a.Timestamp];
      }
    }
    class p_t extends $2 {
      constructor(t) {
        super(), this.resets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p_t, t, r);
      }
      static $() {
        return ["ListSandBankedResetsResponse|1 resets #0*", f_t];
      }
    }
    class h_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h_t, t, r);
      }
      static $() {
        return ["GetSandAccessStatusRequest"];
      }
    }
    class g_t extends $2 {
      constructor(t) {
        super(), this.amountCents = 0, this.grantTtlDays = 0, this.challenge = "", this.platform = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g_t, t, r);
      }
      static $() {
        return ["AttestedTrialOffer|1 amount_cents 5|2 grant_ttl_days 5|3 challenge 9|4 platform 9"];
      }
    }
    class __t extends $2 {
      constructor(t) {
        super(), this.state = y_t.UNSPECIFIED, this.purchaseChannel = w_t.UNSPECIFIED, this.blockReason = J_t.UNSPECIFIED, this.purchasableTiers = [], this.unpaidAdminNeedsPaidSeat = !1, this.privacyDisclaimerRequired = !1, this.canSkipOnboarding = !1, this.proAndSuperGrokPlansGrantAccess = !1, this.isUnified = !1, this.billingBrand = x4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new __t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new __t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new __t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(__t, t, r);
      }
      static $() {
        return ["GetSandAccessStatusResponse|1 state #0|2 purchase_channel #1|3 block_reason #2|4 purchasable_tiers 9*|6 is_paid_trial_plan 8?|7 unpaid_admin_needs_paid_seat 8|9 privacy_disclaimer_required 8|10 can_skip_onboarding 8|11 pro_and_super_grok_plans_grant_access 8|12 is_unified 8|13 billing_brand #3|14 attested_trial_offer #4|15 unified_access_paywall #5|16 unified_trial_plans_offer #6", y_t, w_t, J_t, x4, g_t, S_t, B_t];
      }
    }
    var y_t = (0, u.QT)(a.proto3, M2, "GetSandAccessStatusResponse.SandAccessState", [[0, "UNSPECIFIED"], [1, "GRANTED"], [2, "UNAVAILABLE"], [3, "PAYMENT_REQUIRED"]], 1),
      w_t = (0, u.QT)(a.proto3, M2, "GetSandAccessStatusResponse.SandPurchaseChannel", [[0, "UNSPECIFIED"], [1, "IN_APP"], [2, "MANAGE_IN_CURSOR"], [3, "MANAGE_ON_WEB"]], 1),
      J_t = (0, u.QT)(a.proto3, M2, "GetSandAccessStatusResponse.SandAccessBlockReason", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "TEAM_PRIVACY_MODE"], [3, "TEAM_SETUP_REQUIRED"], [4, "TEAM_ACCESS_REQUIRED"], [5, "NOT_OFFERED"], [6, "FREE_TRIAL_AVAILABLE"], [7, "PAYWALL_INDIVIDUAL"], [8, "PAYWALL_TEAM_MEMBER"], [9, "PAYWALL_TEAM_ADMIN"]], 1);
    class S_t extends $2 {
      constructor(t) {
        super(), this.title = "", this.body = "", this.actionLabel = "", this.href = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S_t, t, r);
      }
      static $() {
        return ["SandUnifiedAccessPaywall|1 title 9|2 body 9|3 action_label 9|4 href 9"];
      }
    }
    class B_t extends $2 {
      constructor(t) {
        super(), this.title = "", this.price = "", this.features = [], this.actionLabel = "", this.href = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B_t, t, r);
      }
      static $() {
        return ["SandUnifiedTrialPlansOffer|1 title 9|2 price 9|3 features 9*|4 action_label 9|5 href 9"];
      }
    }
    class q_t extends $2 {
      constructor(t) {
        super(), this.toolId = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q_t, t, r);
      }
      static $() {
        return ["SandMachineLocalTool|1 tool_id 9|2 state 9"];
      }
    }
    class b_t extends $2 {
      constructor(t) {
        super(), this.label = "", this.kind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b_t, t, r);
      }
      static $() {
        return ["RegisterSandMachineRequest|1 label 9|2 local_tool_permission 9?|3 messages_enabled 8?|4 kind 9"];
      }
    }
    class v_t extends $2 {
      constructor(t) {
        super(), this.credential = "", this.expiresAtMs = a.protoInt64.zero, this.credentialHeld = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v_t, t, r);
      }
      static $() {
        return ["RegisterSandMachineResponse|1 credential 9|2 expires_at_ms 3|3 credential_held 8"];
      }
    }
    class k_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k_t, t, r);
      }
      static $() {
        return ["ListSandMachinesRequest"];
      }
    }