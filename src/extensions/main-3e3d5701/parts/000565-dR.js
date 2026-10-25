class dR extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetSlackUserSettingsRequest|1 team_id 5"];
        }
      }
      class pR extends R {
        constructor(e) {
          super(), this.hasSlackAuth = !1, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.canShow = !1, this.openPrByDefault = !1, this.ciFailureFollowupEnabled = !1, this.branchPrefix = "", this.slackCursorTeamLocked = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetSlackUserSettingsResponse|1 has_slack_auth 8|2 default_repo 9|3 default_branch 9|4 default_model 9|5 can_show 8|6 open_pr_by_default 8|7 use_github_app_for_auto_draft_prs 8?|8 ci_failure_followup_enabled 8|9 branch_prefix 9|10 default_model_selection #0?|11 slack_cursor_team_id 5?|12 slack_effective_cursor_team_id 5?|13 slack_cursor_team_locked 8|14 default_environment_public_id 9?", p.M6];
        }
      }
      class mR extends R {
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
          return ["UnlinkSlackAccessRequest"];
        }
      }
      class hR extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["UnlinkSlackAccessResponse|1 success 8"];
        }
      }
      class fR extends R {
        constructor(e) {
          super(), this.teamId = 0, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.openPrByDefault = !1, this.ciFailureFollowupEnabled = !1, this.branchPrefix = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fR, e, t);
        }
        static $() {
          return ["UpdateSlackUserSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 open_pr_by_default 8|6 use_github_app_for_auto_draft_prs 8?|7 ci_failure_followup_enabled 8|8 branch_prefix 9|9 default_model_selection #0?|10 default_environment_public_id 9?", p.M6];
        }
      }
      class gR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gR, e, t);
        }
        static $() {
          return ["UpdateSlackUserSettingsResponse"];
        }
      }
      class yR extends R {
        constructor(e) {
          super(), this.id = 0, this.pattern = "", this.repo = "", this.isTeamRule = !1, this.targetType = Xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yR, e, t);
        }
        static $() {
          return ["SlackRepoRoutingRule|1 id 5|2 pattern 9|3 repo 9|4 is_team_rule 8|5 target_type #0|6 environment_public_id 9?", Xt];
        }
      }
      class wR extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wR, e, t);
        }
        static $() {
          return ["GetSlackRepoRoutingRulesRequest|1 team_id 5"];
        }
      }
      class vR extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vR, e, t);
        }
        static $() {
          return ["GetSlackRepoRoutingRulesResponse|1 rules #0*", yR];
        }
      }
      class _R extends R {
        constructor(e) {
          super(), this.teamId = 0, this.pattern = "", this.repo = "", this.targetType = Xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_R, e, t);
        }
        static $() {
          return ["CreateSlackRepoRoutingRuleRequest|1 team_id 5|2 pattern 9|3 repo 9|4 target_type #0|5 environment_public_id 9?", Xt];
        }
      }
      class bR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bR, e, t);
        }
        static $() {
          return ["CreateSlackRepoRoutingRuleResponse|1 rule #0", yR];
        }
      }
      class SR extends R {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SR, e, t);
        }
        static $() {
          return ["DeleteSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9"];
        }
      }
      class kR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kR, e, t);
        }
        static $() {
          return ["DeleteSlackRepoRoutingRuleResponse"];
        }
      }
      class xR extends R {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = "", this.pattern = "", this.repo = "", this.targetType = Xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xR, e, t);
        }
        static $() {
          return ["UpdateSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9|3 pattern 9|4 repo 9|5 target_type #0|6 environment_public_id 9?", Xt];
        }
      }
      class ER extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ER().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ER().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ER().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ER, e, t);
        }
        static $() {
          return ["UpdateSlackRepoRoutingRuleResponse|1 rule #0", yR];
        }
      }
      class IR extends R {
        constructor(e) {
          super(), this.id = 0, this.repo = "", this.workerName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IR, e, t);
        }
        static $() {
          return ["SlackDefaultWorkerRule|1 id 5|2 repo 9|3 worker_name 9"];
        }
      }
      class TR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TR, e, t);
        }
        static $() {
          return ["GetSlackDefaultWorkerRulesRequest"];
        }
      }
      class CR extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CR, e, t);
        }
        static $() {
          return ["GetSlackDefaultWorkerRulesResponse|1 rules #0*", IR];
        }
      }
      class PR extends R {
        constructor(e) {
          super(), this.repo = "", this.workerName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PR, e, t);
        }
        static $() {
          return ["SetSlackDefaultWorkerRuleRequest|1 repo 9|2 worker_name 9"];
        }
      }
      class AR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AR, e, t);
        }
        static $() {
          return ["SetSlackDefaultWorkerRuleResponse|1 rule #0", IR];
        }
      }
      class RR extends R {
        constructor(e) {
          super(), this.repo = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RR, e, t);
        }
        static $() {
          return ["DeleteSlackDefaultWorkerRuleRequest|1 repo 9"];
        }
      }
      class MR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MR, e, t);
        }
        static $() {
          return ["DeleteSlackDefaultWorkerRuleResponse"];
        }
      }
      class JR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JR, e, t);
        }
        static $() {
          return ["IsOnNewPricingRequest"];
        }
      }
      class OR extends R {
        constructor(e) {
          super(), this.isOnNewPricing = !1, this.isOptedOut = !1, this.hasAutoSpillover = !1, this.hasTieredSelfServeTeamSpillover = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OR, e, t);
        }
        static $() {
          return ["IsOnNewPricingResponse|1 is_on_new_pricing 8|2 is_opted_out 8|3 has_auto_spillover 8|4 dashboard_user_id 5?|5 has_tiered_self_serve_team_spillover 8"];
        }
      }
      class BR extends R {
        constructor(e) {
          super(), this.checkpoints = {}, this.isTeamAdmin = !1, this.isLoading = !1, this.isPrivacyModeLoading = !1, this.isGithubLoading = !1, this.isUsagePricingLoading = !1, this.triggeredByGithubConnect = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BR, e, t);
        }
        static $() {
          return ["LogSlackbotAuthConversionFunnelRequest|1 checkpoints 9,8|2 privacy_mode #0?|3 is_team_admin 8|4 is_loading 8|5 is_privacy_mode_loading 8|6 is_github_loading 8|7 is_usage_pricing_loading 8|8 triggered_by_github_connect 8|9 scm_provider 9?", o.Y];
        }
      }
      class DR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DR, e, t);
        }
        static $() {
          return ["LogSlackbotAuthConversionFunnelResponse"];
        }
      }
      class qR extends R {
        constructor(e) {
          super(), this.origin = NR.UNSPECIFIED, this.skipSetupFlow = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qR, e, t);
        }
        static $() {
          return ["LogClickedConnectSlackRequest|1 origin #0|2 skip_setup_flow 8", NR];
        }
      }
      var NR = (0, i.QT)(n.proto3, A, "LogClickedConnectSlackRequest.Origin", [[0, "UNSPECIFIED"], [1, "APP"], [2, "WEBSITE"], [3, "SLACK"], [4, "PUBLIC_URL"]], 1);
      class FR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FR, e, t);
        }
        static $() {
          return ["LogClickedConnectSlackResponse"];
        }
      }
      class UR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UR, e, t);
        }
        static $() {
          return ["CheckUserApiKeyAccessRequest"];
        }
      }
      class LR extends R {
        constructor(e) {
          super(), this.hasAccess = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LR, e, t);
        }
        static $() {
          return ["CheckUserApiKeyAccessResponse|1 has_access 8"];
        }
      }
      class $R extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($R, e, t);
        }
        static $() {
          return ["IsAllowedFreeTrialUsageRequest"];
        }
      }
      class jR extends R {
        constructor(e) {
          super(), this.isAllowed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jR, e, t);
        }
        static $() {
          return ["IsAllowedFreeTrialUsageResponse|1 is_allowed 8"];
        }
      }
      class GR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GR, e, t);
        }
        static $() {
          return ["IsNextSetupRunFreeRequest|1 bc_id 9?"];
        }
      }
      class zR extends R {
        constructor(e) {
          super(), this.isFree = !1, this.remainingRuns = 0, this.isPromotionEnabled = !1, this.areFollowupsFree = !1, this.remainingFollowups = 0, this.isCurrentRunFree = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zR, e, t);
        }
        static $() {
          return ["IsNextSetupRunFreeResponse|1 is_free 8|2 remaining_runs 13|3 is_promotion_enabled 8|4 are_followups_free 8|5 remaining_followups 13|6 is_current_run_free 8"];
        }
      }
      class WR extends R {
        constructor(e) {
          super(), this.name = "", this.id = 0, this.memberCount = 0, this.hardLimitPerUserDollars = 0, this.externalId = "", this.perUserMonthlyLimitDollars = 0, this.canonicalGroupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WR, e, t);
        }
        static $() {
          return ["DirectoryGroup|1 name 9|2 id 5|3 member_count 5|4 hard_limit_per_user_dollars 5|5 auto_run_controls #0|6 external_id 9|7 per_user_monthly_limit_dollars 5|8 allowed_mcp_configuration #1|9 canonical_group_public_id 9", Pw, Jw];
        }
      }
      class HR extends R {
        constructor(e) {
          super(), this.teamId = 0, this.unmigratedOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HR, e, t);
        }
        static $() {
          return ["GetDirectoryGroupsRequest|1 team_id 5|2 unmigrated_only 8"];
        }
      }
      class KR extends R {
        constructor(e) {
          super(), this.directoryGroups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KR, e, t);
        }
        static $() {
          return ["GetDirectoryGroupsResponse|1 directory_groups #0*", WR];
        }
      }
      class VR extends R {
        constructor(e) {
          super(), this.directoryGroupId = 0, this.perUserMonthlyLimitDollars = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VR, e, t);
        }
        static $() {
          return ["UpdateDirectoryGroupSettingsRequest|1 directory_group_id 5|2 hard_limit_per_user_dollars 5?|4 per_user_monthly_limit_dollars 5|3 auto_run_controls #0|5 team_id 5|6 allowed_mcp_configuration #1?", Pw, Jw];
        }
      }
      class YR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YR, e, t);
        }
        static $() {
          return ["UpdateDirectoryGroupSettingsResponse"];
        }
      }
      class QR extends R {
        constructor(e) {
          super(), this.day = n.protoInt64.zero, this.spendCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QR, e, t);
        }
        static $() {
          return ["DailySpendPoint|1 day 3|2 spend_cents 5"];
        }
      }
      class XR extends R {
        constructor(e) {
          super(), this.periodStartMs = n.protoInt64.zero, this.periodEndMs = n.protoInt64.zero, this.groupBy = er.UNSPECIFIED, this.products = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XR, e, t);
        }
        static $() {
          return ["GetDailySpendByCategoryRequest|1 team_id 5?|2 user_id 5?|3 period_start_ms 3|4 period_end_ms 3|5 group_by #0|6 spend_type #1?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 include_credit_usage 8?", er, tr];
        }
      }
      class ZR extends R {
        constructor(e) {
          super(), this.day = n.protoInt64.zero, this.category = "", this.spendCents = 0, this.totalTokens = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZR, e, t);
        }
        static $() {
          return ["DailySpendByCategory|1 day 3|2 category 9|3 spend_cents 5|4 total_tokens 3"];
        }
      }
      class eM extends R {
        constructor(e) {
          super(), this.dailySpend = [], this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eM, e, t);
        }
        static $() {
          return ["GetDailySpendByCategoryResponse|1 daily_spend #0*|2 categories 9*|3 effective_limit_cents 5?", ZR];
        }
      }
      class tM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.periodStartMs = n.protoInt64.zero, this.periodEndMs = n.protoInt64.zero, this.groupBy = er.UNSPECIFIED, this.products = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tM, e, t);
        }
        static $() {
          return ["GetOrgDailySpendByCategoryRequest|1 organization_id 9|2 period_start_ms 3|3 period_end_ms 3|4 group_by #0|5 spend_type #1?|6 team_id 5?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 user_id 5?", er, tr];
        }
      }
      class rM extends R {
        constructor(e) {
          super(), this.id = 0, this.name = "", this.teamId = 0, this.memberCount = 0, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.type = Zt.UNSPECIFIED, this.members = [], this.formerMembers = [], this.dailySpend = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rM, e, t);
        }
        static $() {
          return ["Group|1 id 5|2 name 9|3 team_id 5|4 directory_group_id 5?|5 member_count 5|6 created_at 3|7 updated_at 3|8 type #0|9 members #1*|10 spend_cents 5?|11 directory_group_name 9?|12 former_members #1*|13 daily_spend #2*", Zt, nM, QR];
        }
      }
      class nM extends R {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", this.joinedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nM, e, t);
        }
        static $() {
          return ["GroupMember|1 user_id 5|2 name 9|3 email 9|4 joined_at 3|5 spend_cents 5?|6 left_at 3?|7 effective_per_user_limit_dollars 5?"];
        }
      }
      class sM extends R {
        constructor(e) {
          super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.spendCents = 0, this.dailySpend = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sM, e, t);
        }
        static $() {
          return ["ServiceAccountSpendInfo|1 service_account_id 9|2 name 9|3 service_type 9|4 spend_cents 5|5 daily_spend #0*|6 creator_name 9?|7 created_at 3?", QR];
        }
      }
      class oM extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oM, e, t);
        }
        static $() {
          return ["GetGroupsRequest|1 team_id 5|2 type #0?|3 reference_date 3?", Zt];
        }
      }
      class iM extends R {
        constructor(e) {
          super(), this.groups = [], this.unassignedMembers = [], this.teamDailySpend = [], this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iM, e, t);
        }
        static $() {
          return ["GetGroupsResponse|1 groups #0*|2 unassigned_members #1*|3 unassigned_group #0?|4 cycle_start 3?|5 cycle_end 3?|6 team_daily_spend #2*|7 service_accounts #3*", rM, nM, QR, sM];
        }
      }
      class aM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aM, e, t);
        }
        static $() {
          return ["GetGroupMembersRequest|1 group_id 5|2 team_id 5|3 type #0?", Zt];
        }
      }
      class cM extends R {
        constructor(e) {
          super(), this.members = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cM, e, t);
        }
        static $() {
          return ["GetGroupMembersResponse|1 members #0*", nM];
        }
      }
      class lM extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lM, e, t);
        }
        static $() {
          return ["CreateGroupRequest|1 team_id 5|2 name 9|3 directory_group_id 5?|4 type #0?", Zt];
        }
      }
      class uM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uM, e, t);
        }
        static $() {
          return ["CreateGroupResponse|1 group #0", rM];
        }
      }