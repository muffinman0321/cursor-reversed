class hJ extends T {
        constructor(e) {
          super(), this.id = 0, this.pattern = "", this.repo = "", this.isTeamRule = !1, this.targetType = Vt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hJ, e, t);
        }
        static $() {
          return ["SlackRepoRoutingRule|1 id 5|2 pattern 9|3 repo 9|4 is_team_rule 8|5 target_type #0|6 environment_public_id 9?", Vt];
        }
      }
      class fJ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fJ, e, t);
        }
        static $() {
          return ["GetSlackRepoRoutingRulesRequest|1 team_id 5"];
        }
      }
      class gJ extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gJ, e, t);
        }
        static $() {
          return ["GetSlackRepoRoutingRulesResponse|1 rules #0*", hJ];
        }
      }
      class yJ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pattern = "", this.repo = "", this.targetType = Vt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yJ, e, t);
        }
        static $() {
          return ["CreateSlackRepoRoutingRuleRequest|1 team_id 5|2 pattern 9|3 repo 9|4 target_type #0|5 environment_public_id 9?", Vt];
        }
      }
      class wJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wJ, e, t);
        }
        static $() {
          return ["CreateSlackRepoRoutingRuleResponse|1 rule #0", hJ];
        }
      }
      class vJ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vJ, e, t);
        }
        static $() {
          return ["DeleteSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9"];
        }
      }
      class _J extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_J, e, t);
        }
        static $() {
          return ["DeleteSlackRepoRoutingRuleResponse"];
        }
      }
      class bJ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = "", this.pattern = "", this.repo = "", this.targetType = Vt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bJ, e, t);
        }
        static $() {
          return ["UpdateSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9|3 pattern 9|4 repo 9|5 target_type #0|6 environment_public_id 9?", Vt];
        }
      }
      class SJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SJ, e, t);
        }
        static $() {
          return ["UpdateSlackRepoRoutingRuleResponse|1 rule #0", hJ];
        }
      }
      class kJ extends T {
        constructor(e) {
          super(), this.id = 0, this.repo = "", this.workerName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kJ, e, t);
        }
        static $() {
          return ["SlackDefaultWorkerRule|1 id 5|2 repo 9|3 worker_name 9"];
        }
      }
      class IJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IJ, e, t);
        }
        static $() {
          return ["GetSlackDefaultWorkerRulesRequest"];
        }
      }
      class xJ extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xJ, e, t);
        }
        static $() {
          return ["GetSlackDefaultWorkerRulesResponse|1 rules #0*", kJ];
        }
      }
      class EJ extends T {
        constructor(e) {
          super(), this.repo = "", this.workerName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EJ, e, t);
        }
        static $() {
          return ["SetSlackDefaultWorkerRuleRequest|1 repo 9|2 worker_name 9"];
        }
      }
      class CJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CJ, e, t);
        }
        static $() {
          return ["SetSlackDefaultWorkerRuleResponse|1 rule #0", kJ];
        }
      }
      class TJ extends T {
        constructor(e) {
          super(), this.repo = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TJ, e, t);
        }
        static $() {
          return ["DeleteSlackDefaultWorkerRuleRequest|1 repo 9"];
        }
      }
      class PJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PJ, e, t);
        }
        static $() {
          return ["DeleteSlackDefaultWorkerRuleResponse"];
        }
      }
      class AJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AJ, e, t);
        }
        static $() {
          return ["IsOnNewPricingRequest"];
        }
      }
      class JJ extends T {
        constructor(e) {
          super(), this.isOnNewPricing = !1, this.isOptedOut = !1, this.hasAutoSpillover = !1, this.hasTieredSelfServeTeamSpillover = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JJ, e, t);
        }
        static $() {
          return ["IsOnNewPricingResponse|1 is_on_new_pricing 8|2 is_opted_out 8|3 has_auto_spillover 8|4 dashboard_user_id 5?|5 has_tiered_self_serve_team_spillover 8"];
        }
      }
      class RJ extends T {
        constructor(e) {
          super(), this.checkpoints = {}, this.isTeamAdmin = !1, this.isLoading = !1, this.isPrivacyModeLoading = !1, this.isGithubLoading = !1, this.isUsagePricingLoading = !1, this.triggeredByGithubConnect = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RJ, e, t);
        }
        static $() {
          return ["LogSlackbotAuthConversionFunnelRequest|1 checkpoints 9,8|2 privacy_mode #0?|3 is_team_admin 8|4 is_loading 8|5 is_privacy_mode_loading 8|6 is_github_loading 8|7 is_usage_pricing_loading 8|8 triggered_by_github_connect 8|9 scm_provider 9?", o.Y];
        }
      }
      class BJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BJ, e, t);
        }
        static $() {
          return ["LogSlackbotAuthConversionFunnelResponse"];
        }
      }
      class MJ extends T {
        constructor(e) {
          super(), this.origin = qJ.UNSPECIFIED, this.skipSetupFlow = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MJ, e, t);
        }
        static $() {
          return ["LogClickedConnectSlackRequest|1 origin #0|2 skip_setup_flow 8", qJ];
        }
      }
      var qJ = (0, d.QT)(n.proto3, C, "LogClickedConnectSlackRequest.Origin", [[0, "UNSPECIFIED"], [1, "APP"], [2, "WEBSITE"], [3, "SLACK"], [4, "PUBLIC_URL"]], 1);
      class OJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OJ, e, t);
        }
        static $() {
          return ["LogClickedConnectSlackResponse"];
        }
      }
      class DJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DJ, e, t);
        }
        static $() {
          return ["CheckUserApiKeyAccessRequest"];
        }
      }
      class NJ extends T {
        constructor(e) {
          super(), this.hasAccess = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NJ, e, t);
        }
        static $() {
          return ["CheckUserApiKeyAccessResponse|1 has_access 8"];
        }
      }
      class UJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UJ, e, t);
        }
        static $() {
          return ["IsAllowedFreeTrialUsageRequest"];
        }
      }
      class FJ extends T {
        constructor(e) {
          super(), this.isAllowed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FJ, e, t);
        }
        static $() {
          return ["IsAllowedFreeTrialUsageResponse|1 is_allowed 8"];
        }
      }
      class $J extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($J, e, t);
        }
        static $() {
          return ["IsNextSetupRunFreeRequest|1 bc_id 9?"];
        }
      }
      class LJ extends T {
        constructor(e) {
          super(), this.isFree = !1, this.remainingRuns = 0, this.isPromotionEnabled = !1, this.areFollowupsFree = !1, this.remainingFollowups = 0, this.isCurrentRunFree = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LJ, e, t);
        }
        static $() {
          return ["IsNextSetupRunFreeResponse|1 is_free 8|2 remaining_runs 13|3 is_promotion_enabled 8|4 are_followups_free 8|5 remaining_followups 13|6 is_current_run_free 8"];
        }
      }
      class jJ extends T {
        constructor(e) {
          super(), this.name = "", this.id = 0, this.memberCount = 0, this.hardLimitPerUserDollars = 0, this.externalId = "", this.perUserMonthlyLimitDollars = 0, this.canonicalGroupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jJ, e, t);
        }
        static $() {
          return ["DirectoryGroup|1 name 9|2 id 5|3 member_count 5|4 hard_limit_per_user_dollars 5|5 auto_run_controls #0|6 external_id 9|7 per_user_monthly_limit_dollars 5|8 allowed_mcp_configuration #1|9 canonical_group_public_id 9", Ew, Aw];
        }
      }
      class GJ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.unmigratedOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GJ, e, t);
        }
        static $() {
          return ["GetDirectoryGroupsRequest|1 team_id 5|2 unmigrated_only 8"];
        }
      }
      class zJ extends T {
        constructor(e) {
          super(), this.directoryGroups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zJ, e, t);
        }
        static $() {
          return ["GetDirectoryGroupsResponse|1 directory_groups #0*", jJ];
        }
      }
      class HJ extends T {
        constructor(e) {
          super(), this.directoryGroupId = 0, this.perUserMonthlyLimitDollars = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HJ, e, t);
        }
        static $() {
          return ["UpdateDirectoryGroupSettingsRequest|1 directory_group_id 5|2 hard_limit_per_user_dollars 5?|4 per_user_monthly_limit_dollars 5|3 auto_run_controls #0|5 team_id 5|6 allowed_mcp_configuration #1?", Ew, Aw];
        }
      }
      class WJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WJ, e, t);
        }
        static $() {
          return ["UpdateDirectoryGroupSettingsResponse"];
        }
      }
      class KJ extends T {
        constructor(e) {
          super(), this.day = n.protoInt64.zero, this.spendCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KJ, e, t);
        }
        static $() {
          return ["DailySpendPoint|1 day 3|2 spend_cents 5"];
        }
      }
      class VJ extends T {
        constructor(e) {
          super(), this.periodStartMs = n.protoInt64.zero, this.periodEndMs = n.protoInt64.zero, this.groupBy = Zt.UNSPECIFIED, this.products = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VJ, e, t);
        }
        static $() {
          return ["GetDailySpendByCategoryRequest|1 team_id 5?|2 user_id 5?|3 period_start_ms 3|4 period_end_ms 3|5 group_by #0|6 spend_type #1?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 include_credit_usage 8?", Zt, Qt];
        }
      }
      class YJ extends T {
        constructor(e) {
          super(), this.day = n.protoInt64.zero, this.category = "", this.spendCents = 0, this.totalTokens = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YJ, e, t);
        }
        static $() {
          return ["DailySpendByCategory|1 day 3|2 category 9|3 spend_cents 5|4 total_tokens 3"];
        }
      }
      class ZJ extends T {
        constructor(e) {
          super(), this.dailySpend = [], this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZJ, e, t);
        }
        static $() {
          return ["GetDailySpendByCategoryResponse|1 daily_spend #0*|2 categories 9*|3 effective_limit_cents 5?", YJ];
        }
      }
      class QJ extends T {
        constructor(e) {
          super(), this.organizationId = "", this.periodStartMs = n.protoInt64.zero, this.periodEndMs = n.protoInt64.zero, this.groupBy = Zt.UNSPECIFIED, this.products = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QJ, e, t);
        }
        static $() {
          return ["GetOrgDailySpendByCategoryRequest|1 organization_id 9|2 period_start_ms 3|3 period_end_ms 3|4 group_by #0|5 spend_type #1?|6 team_id 5?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 user_id 5?", Zt, Qt];
        }
      }
      class XJ extends T {
        constructor(e) {
          super(), this.id = 0, this.name = "", this.teamId = 0, this.memberCount = 0, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.type = Yt.UNSPECIFIED, this.members = [], this.formerMembers = [], this.dailySpend = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XJ, e, t);
        }
        static $() {
          return ["Group|1 id 5|2 name 9|3 team_id 5|4 directory_group_id 5?|5 member_count 5|6 created_at 3|7 updated_at 3|8 type #0|9 members #1*|10 spend_cents 5?|11 directory_group_name 9?|12 former_members #1*|13 daily_spend #2*", Yt, eR, KJ];
        }
      }
      class eR extends T {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", this.joinedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eR, e, t);
        }
        static $() {
          return ["GroupMember|1 user_id 5|2 name 9|3 email 9|4 joined_at 3|5 spend_cents 5?|6 left_at 3?|7 effective_per_user_limit_dollars 5?"];
        }
      }
      class tR extends T {
        constructor(e) {
          super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.spendCents = 0, this.dailySpend = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tR, e, t);
        }
        static $() {
          return ["ServiceAccountSpendInfo|1 service_account_id 9|2 name 9|3 service_type 9|4 spend_cents 5|5 daily_spend #0*|6 creator_name 9?|7 created_at 3?", KJ];
        }
      }
      class rR extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rR, e, t);
        }
        static $() {
          return ["GetGroupsRequest|1 team_id 5|2 type #0?|3 reference_date 3?", Yt];
        }
      }
      class nR extends T {
        constructor(e) {
          super(), this.groups = [], this.unassignedMembers = [], this.teamDailySpend = [], this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nR, e, t);
        }
        static $() {
          return ["GetGroupsResponse|1 groups #0*|2 unassigned_members #1*|3 unassigned_group #0?|4 cycle_start 3?|5 cycle_end 3?|6 team_daily_spend #2*|7 service_accounts #3*", XJ, eR, KJ, tR];
        }
      }
      class sR extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sR, e, t);
        }
        static $() {
          return ["GetGroupMembersRequest|1 group_id 5|2 team_id 5|3 type #0?", Yt];
        }
      }
      class oR extends T {
        constructor(e) {
          super(), this.members = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oR, e, t);
        }
        static $() {
          return ["GetGroupMembersResponse|1 members #0*", eR];
        }
      }
      class iR extends T {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iR, e, t);
        }
        static $() {
          return ["CreateGroupRequest|1 team_id 5|2 name 9|3 directory_group_id 5?|4 type #0?", Yt];
        }
      }
      class aR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aR, e, t);
        }
        static $() {
          return ["CreateGroupResponse|1 group #0", XJ];
        }
      }
      class cR extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cR, e, t);
        }
        static $() {
          return ["UpdateGroupRequest|1 group_id 5|2 team_id 5|3 name 9?|4 type #0?|5 directory_group_id 5?", Yt];
        }
      }
      class lR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lR, e, t);
        }
        static $() {
          return ["UpdateGroupResponse|1 group #0", XJ];
        }
      }
      class uR extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uR, e, t);
        }
        static $() {
          return ["DeleteGroupRequest|1 group_id 5|2 team_id 5|3 type #0?", Yt];
        }
      }
      class dR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dR, e, t);
        }
        static $() {
          return ["DeleteGroupResponse"];
        }
      }
      class pR extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pR, e, t);
        }
        static $() {
          return ["AddGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", Yt];
        }
      }
      class mR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mR, e, t);
        }
        static $() {
          return ["AddGroupMembersResponse|1 group #0", XJ];
        }
      }
      class hR extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hR, e, t);
        }
        static $() {
          return ["RemoveGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", Yt];
        }
      }