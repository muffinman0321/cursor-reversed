class pb extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pb, e, t);
        }
        static $() {
          return ["GetOrganizationEnterpriseTrialExtendContextInternalRequest|1 team_id 5"];
        }
      }
      class mb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.membershipType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mb, e, t);
        }
        static $() {
          return ["OrganizationEnterpriseTrialTeam|1 team_id 5|2 membership_type 9|3 membership_expiration_ms 3?|4 subscription_status 9?|5 customer_id 9?"];
        }
      }
      class hb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.teams = [], this.convertSelfServeEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hb, e, t);
        }
        static $() {
          return ["GetOrganizationEnterpriseTrialExtendContextInternalResponse|1 team_id 5|2 organization_id 3?|3 organization_name 9?|4 enterprise_trial_end_ms 3?|5 teams #0*|6 convert_self_serve_enabled 8", mb];
        }
      }
      class fb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.enterpriseTrialEndMs = n.protoInt64.zero, this.denormTeamIds = [], this.convertTeamIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fb, e, t);
        }
        static $() {
          return ["ApplyOrganizationEnterpriseTrialEndInternalRequest|1 team_id 5|2 enterprise_trial_end_ms 3|3 changed_by 9?|4 denorm_team_ids 5*|5 convert_team_ids 5*|6 convert_membership_type 9?"];
        }
      }
      class gb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.membershipType = "", this.outcome = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gb, e, t);
        }
        static $() {
          return ["OrganizationEnterpriseTrialTeamApplyResult|1 team_id 5|2 membership_type 9|3 outcome 9|4 previous_expiration_ms 3?|5 membership_expiration_ms 3?"];
        }
      }
      class yb extends T {
        constructor(e) {
          super(), this.organizationId = n.protoInt64.zero, this.enterpriseTrialEndMs = n.protoInt64.zero, this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yb, e, t);
        }
        static $() {
          return ["ApplyOrganizationEnterpriseTrialEndInternalResponse|1 organization_id 3|2 enterprise_trial_end_ms 3|3 teams #0*", gb];
        }
      }
      class wb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wb, e, t);
        }
        static $() {
          return ["GetXaiUserUsageSnapshotRequest|1 xai_team_id 9?"];
        }
      }
      class vb extends T {
        constructor(e) {
          super(), this.product = "", this.usagePercent = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vb, e, t);
        }
        static $() {
          return ["XaiUsageProductShare|1 product 9|2 usage_percent 1"];
        }
      }
      class _b extends T {
        constructor(e) {
          super(), this.productUsage = [], this.prepaidBalanceWithheld = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_b, e, t);
        }
        static $() {
          return ["GetXaiUserUsageSnapshotResponse|1 current_period_start_ms 3?|2 current_period_end_ms 3?|3 usage_percent 1?|4 product_usage #0*|5 prepaid_balance_cents 3?|6 prepaid_balance_withheld 8", vb];
        }
      }
      class bb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.addDelayDays = 0, this.hideAllNudges = !1, this.hideNonAdminNudges = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bb, e, t);
        }
        static $() {
          return ["TeamOffboardingConfigInternal|1 team_id 5|2 add_delay_days 5|3 hide_all_nudges 8|4 hide_non_admin_nudges 8"];
        }
      }
      class Sb extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sb, e, t);
        }
        static $() {
          return ["GetTeamOffboardingConfigInternalRequest|1 team_id 5"];
        }
      }
      class kb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kb, e, t);
        }
        static $() {
          return ["GetTeamOffboardingConfigInternalResponse|1 config #0", bb];
        }
      }
      class Ib extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ib().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ib().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ib().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ib, e, t);
        }
        static $() {
          return ["UpdateTeamOffboardingConfigInternalRequest|1 team_id 5|2 add_delay_days 5?|3 hide_all_nudges 8?|4 hide_non_admin_nudges 8?|5 changed_by 9?"];
        }
      }
      class xb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xb, e, t);
        }
        static $() {
          return ["UpdateTeamOffboardingConfigInternalResponse|1 config #0", bb];
        }
      }
      class Eb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.amountCents = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.allowedModelIds = [], this.subscriptionProductId = "", this.applicableProducts = [], this.entitlements = [], this.ownership = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eb, e, t);
        }
        static $() {
          return ["CreateTeamCreditGrantInternalRequest|1 team_id 5|2 amount_cents 3|3 expires_at_ms 3|4 starts_at_ms 3?|5 allowed_model_ids 9*|6 subscription_product_id 9|7 applicable_products 9*|8 show_in_client 8?|9 created_by 9?|10 entitlements 9*|11 ownership #0", wt];
        }
      }
      class Cb extends T {
        constructor(e) {
          super(), this.grantId = "", this.teamId = 0, this.totalCents = n.protoInt64.zero, this.usedCents = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.allowedModelIds = [], this.subscriptionProductId = "", this.applicableProducts = [], this.showInClient = !1, this.priority = 0, this.createdAtMs = n.protoInt64.zero, this.entitlements = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cb, e, t);
        }
        static $() {
          return ["TeamCreditGrantInternal|1 grant_id 9|2 team_id 5|3 total_cents 3|4 used_cents 3|5 starts_at_ms 3?|6 expires_at_ms 3|7 allowed_model_ids 9*|8 subscription_product_id 9|9 applicable_products 9*|10 show_in_client 8|11 priority 5|12 created_at_ms 3|13 source_type 9?|14 organization_id 9?|15 entitlements 9*"];
        }
      }
      class Tb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tb, e, t);
        }
        static $() {
          return ["CreateTeamCreditGrantInternalResponse|1 grant #0", Cb];
        }
      }
      class Pb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.includeExpired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pb, e, t);
        }
        static $() {
          return ["ListTeamCreditGrantsInternalRequest|1 team_id 5|2 include_expired 8"];
        }
      }
      class Ab extends T {
        constructor(e) {
          super(), this.grants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ab().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ab().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ab().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ab, e, t);
        }
        static $() {
          return ["ListTeamCreditGrantsInternalResponse|1 grants #0*", Cb];
        }
      }
      class Jb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jb, e, t);
        }
        static $() {
          return ["CreateTeamsTrialV2ReferralCodeRequest"];
        }
      }
      class Rb extends T {
        constructor(e) {
          super(), this.code = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rb, e, t);
        }
        static $() {
          return ["CreateTeamsTrialV2ReferralCodeResponse|1 code 9"];
        }
      }
      class Bb extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bb, e, t);
        }
        static $() {
          return ["GetTeamAnalyticsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 version 9?"];
        }
      }
      class Mb extends T {
        constructor(e) {
          super(), this.dailyMetrics = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mb, e, t);
        }
        static $() {
          return ["GetTeamAnalyticsResponse|1 daily_metrics #0*|2 period #1|3 active_users #2", Lb, $b, Fb];
        }
      }
      class qb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qb, e, t);
        }
        static $() {
          return ["GetUserAnalyticsRequest|1 team_id 5|2 user_id 5|3 start_date 3?|4 end_date 3?|5 version 9?"];
        }
      }
      class Ob extends T {
        constructor(e) {
          super(), this.dailyMetrics = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ob().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ob().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ob().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ob, e, t);
        }
        static $() {
          return ["GetUserAnalyticsResponse|1 daily_metrics #0*|2 period #1|3 apply_lines_rank 5?|4 tabs_accepted_rank 5?|5 total_team_members 5?|6 total_apply_lines 5?|7 team_average_apply_lines 5?|8 total_tabs_accepted 5?|9 team_average_tabs_accepted 5?|10 total_members_in_team 5?", Lb, $b];
        }
      }
      class Db extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Db().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Db().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Db().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Db, e, t);
        }
        static $() {
          return ["GetTeamRawDataRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 version 9?"];
        }
      }
      class Nb extends T {
        constructor(e) {
          super(), this.data = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nb, e, t);
        }
        static $() {
          return ["GetTeamRawDataResponse|1 data #0*|2 period #1", Ub, $b];
        }
      }
      class Ub extends T {
        constructor(e) {
          super(), this.date = n.protoInt64.zero, this.userId = 0, this.isActive = !1, this.totalLinesAdded = 0, this.totalLinesDeleted = 0, this.acceptedLinesAdded = 0, this.acceptedLinesDeleted = 0, this.totalApplies = 0, this.totalAccepts = 0, this.totalRejects = 0, this.totalTabsShown = 0, this.totalTabsAccepted = 0, this.composerRequests = 0, this.chatRequests = 0, this.agentRequests = 0, this.cmdkUsages = 0, this.subscriptionIncludedReqs = 0, this.apiKeyReqs = 0, this.usageBasedReqs = 0, this.bugbotUsages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ub().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ub().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ub().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ub, e, t);
        }
        static $() {
          return ["RawUserData|1 date 3|2 user_id 5|3 is_active 8|4 total_lines_added 5|5 total_lines_deleted 5|6 accepted_lines_added 5|7 accepted_lines_deleted 5|8 total_applies 5|9 total_accepts 5|10 total_rejects 5|11 total_tabs_shown 5|12 total_tabs_accepted 5|13 composer_requests 5|14 chat_requests 5|15 agent_requests 5|16 cmdk_usages 5|17 subscription_included_reqs 5|18 api_key_reqs 5|19 usage_based_reqs 5|20 bugbot_usages 5|21 most_used_model 9?|22 apply_most_used_extension 9?|23 tab_most_used_extension 9?|24 client_version 9?|25 email 9?"];
        }
      }
      class Fb extends T {
        constructor(e) {
          super(), this.current = 0, this.previous = 0, this.percentChange = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fb, e, t);
        }
        static $() {
          return ["ActiveUsers|1 current 5|2 previous 5|3 percent_change 5"];
        }
      }
      class $b extends T {
        constructor(e) {
          super(), this.startDate = n.protoInt64.zero, this.endDate = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($b, e, t);
        }
        static $() {
          return ["AnalyticsPeriod|1 start_date 3|2 end_date 3"];
        }
      }
      class Lb extends T {
        constructor(e) {
          super(), this.date = n.protoInt64.zero, this.activeUsers = 0, this.linesAdded = 0, this.linesDeleted = 0, this.acceptedLinesAdded = 0, this.acceptedLinesDeleted = 0, this.totalApplies = 0, this.totalAccepts = 0, this.totalRejects = 0, this.totalTabsShown = 0, this.totalTabsAccepted = 0, this.composerRequests = 0, this.chatRequests = 0, this.agentRequests = 0, this.cmdkUsages = 0, this.subscriptionIncludedReqs = 0, this.apiKeyReqs = 0, this.usageBasedReqs = 0, this.bugbotUsages = 0, this.modelUsage = [], this.extensionUsage = [], this.tabExtensionUsage = [], this.clientVersionUsage = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lb, e, t);
        }
        static $() {
          return ["DailyMetrics|1 date 3|2 active_users 5|3 lines_added 5|4 lines_deleted 5|5 accepted_lines_added 5|6 accepted_lines_deleted 5|7 total_applies 5|8 total_accepts 5|9 total_rejects 5|10 total_tabs_shown 5|11 total_tabs_accepted 5|12 composer_requests 5|13 chat_requests 5|14 agent_requests 5|15 cmdk_usages 5|16 subscription_included_reqs 5|17 api_key_reqs 5|18 usage_based_reqs 5|19 bugbot_usages 5|20 model_usage #0*|21 extension_usage #0*|22 tab_extension_usage #0*|23 client_version_usage #0*", jb];
        }
      }
      class jb extends T {
        constructor(e) {
          super(), this.name = "", this.count = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jb, e, t);
        }
        static $() {
          return ["StringCount|1 name 9|2 count 5"];
        }
      }
      class Gb extends T {
        constructor(e) {
          super(), this.teamId = 0, this.teamRepoType = "", this.repoId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gb, e, t);
        }
        static $() {
          return ["SetTeamRepoTypeRequest|1 team_id 5|2 team_repo_type 9|3 repo_id 5"];
        }
      }
      class zb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zb, e, t);
        }
        static $() {
          return ["SetTeamRepoTypeResponse"];
        }
      }
      class Hb extends T {
        constructor(e) {
          super(), this.conversationId = "", this.timestampBeforeRequest = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hb, e, t);
        }
        static $() {
          return ["GetClientUsageDataRequest|1 conversation_id 9|2 timestamp_before_request 5"];
        }
      }
      class Wb extends T {
        constructor(e) {
          super(), this.itemsWithCost = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wb, e, t);
        }
        static $() {
          return ["GetClientUsageDataResponse|1 items_with_cost #0*", Kb];
        }
      }
      class Kb extends T {
        constructor(e) {
          super(), this.name = "", this.costInCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kb, e, t);
        }
        static $() {
          return ["GetClientUsageDataResponse.NameToCost|1 name 9|2 cost_in_cents 5"];
        }
      }
      class Vb extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vb, e, t);
        }
        static $() {
          return ["GetCurrentPeriodUsageRequest|1 team_id 5?|2 include_pooled_usage 8?"];
        }
      }
      class Yb extends T {
        constructor(e) {
          super(), this.billingCycleStart = n.protoInt64.zero, this.billingCycleEnd = n.protoInt64.zero, this.enabled = !1, this.displayMessage = "", this.autoBucketModels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yb, e, t);
        }
        static $() {
          return ["GetCurrentPeriodUsageResponse|1 billing_cycle_start 3|2 billing_cycle_end 3|3 plan_usage #0|4 spend_limit_usage #1|5 display_threshold 5?|6 enabled 8|7 display_message 9|8 free_best_of_n_promotion #2?|11 auto_model_selected_display_message 9?|12 named_model_selected_display_message 9?|13 auto_bucket_models 9*", Zb, Qb, Xb];
        }
      }
      class Zb extends T {
        constructor(e) {
          super(), this.totalSpend = 0, this.includedSpend = 0, this.bonusSpend = 0, this.remaining = 0, this.limit = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zb, e, t);
        }
        static $() {
          return ["GetCurrentPeriodUsageResponse.PlanUsage|1 total_spend 5|2 included_spend 5|3 bonus_spend 5|4 remaining 5|5 limit 5|6 remaining_bonus 8?|7 bonus_tooltip 9?|8 auto_spend 5?|9 api_spend 5?|10 auto_limit 5?|11 api_limit 5?|12 auto_percent_used 1?|13 api_percent_used 1?|14 total_percent_used 1?"];
        }
      }
      class Qb extends T {
        constructor(e) {
          super(), this.totalSpend = 0, this.individualUsed = 0, this.individualRemaining = 0, this.limitType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qb, e, t);
        }
        static $() {
          return ["GetCurrentPeriodUsageResponse.SpendLimitUsage|1 total_spend 5|2 pooled_limit 3?|3 pooled_used 5?|4 pooled_remaining 3?|5 individual_limit 5?|6 individual_used 5|7 individual_remaining 5|8 limit_type 9|9 overall_limit 5?|10 overall_used 5?|11 overall_remaining 5?"];
        }
      }
      class Xb extends T {
        constructor(e) {
          super(), this.trialsUsed = 0, this.trialsRemaining = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xb, e, t);
        }
        static $() {
          return ["GetCurrentPeriodUsageResponse.FreeBestOfNPromotion|1 trials_used 5|2 trials_remaining 5"];
        }
      }
      class eS extends T {
        constructor(e) {
          super(), this.expectedCurrentPeriodStartMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eS, e, t);
        }
        static $() {
          return ["UseSandBankedResetRequest|1 expected_current_period_start_ms 3"];
        }
      }
      class tS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tS, e, t);
        }
        static $() {
          return ["UseSandBankedResetResponse|1 new_current_period_start #0", n.Timestamp];
        }
      }
      class rS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rS, e, t);
        }
        static $() {
          return ["ListSandBankedResetsRequest"];
        }
      }
      class nS extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nS, e, t);
        }
        static $() {
          return ["SandBankedReset|1 id 3|2 created_at #0|3 expires_at #0?", n.Timestamp];
        }
      }
      class sS extends T {
        constructor(e) {
          super(), this.resets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sS, e, t);
        }
        static $() {
          return ["ListSandBankedResetsResponse|1 resets #0*", nS];
        }
      }
      class oS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oS, e, t);
        }
        static $() {
          return ["GetSandAccessStatusRequest"];
        }
      }
      class iS extends T {
        constructor(e) {
          super(), this.amountCents = 0, this.grantTtlDays = 0, this.challenge = "", this.platform = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iS, e, t);
        }
        static $() {
          return ["AttestedTrialOffer|1 amount_cents 5|2 grant_ttl_days 5|3 challenge 9|4 platform 9"];
        }
      }
      class aS extends T {
        constructor(e) {
          super(), this.state = cS.UNSPECIFIED, this.purchaseChannel = lS.UNSPECIFIED, this.blockReason = uS.UNSPECIFIED, this.purchasableTiers = [], this.unpaidAdminNeedsPaidSeat = !1, this.privacyDisclaimerRequired = !1, this.canSkipOnboarding = !1, this.proAndSuperGrokPlansGrantAccess = !1, this.isUnified = !1, this.billingBrand = vt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aS, e, t);
        }
        static $() {
          return ["GetSandAccessStatusResponse|1 state #0|2 purchase_channel #1|3 block_reason #2|4 purchasable_tiers 9*|6 is_paid_trial_plan 8?|7 unpaid_admin_needs_paid_seat 8|9 privacy_disclaimer_required 8|10 can_skip_onboarding 8|11 pro_and_super_grok_plans_grant_access 8|12 is_unified 8|13 billing_brand #3|14 attested_trial_offer #4|15 unified_access_paywall #5|16 unified_trial_plans_offer #6", cS, lS, uS, vt, iS, dS, pS];
        }
      }