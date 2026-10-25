class aO extends R {
        constructor(e) {
          super(), this.hasScan = !1, this.scannedAtEpochMillis = n.protoInt64.zero, this.windowDays = 0, this.prsSampled = 0, this.prsWithFindings = 0, this.bugsFound = 0, this.findings = [], this.totalMergedPrs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aO, e, t);
        }
        static $() {
          return ["GetBugbotMergedPrScanSummaryResponse|1 has_scan 8|2 scanned_at_epoch_millis 3|3 window_days 5|4 prs_sampled 5|5 prs_with_findings 5|6 bugs_found 5|7 findings #0*|8 total_merged_prs 5", cO];
        }
      }
      class cO extends R {
        constructor(e) {
          super(), this.description = "", this.severity = "", this.category = "", this.repoOwner = "", this.repoName = "", this.prNumber = 0, this.prUrl = "", this.file = "", this.startLine = 0, this.endLine = 0, this.codeLines = [], this.installationId = "", this.repoNodeId = "", this.prMergedAtEpochMillis = n.protoInt64.zero, this.prTitle = "", this.diffHunk = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cO, e, t);
        }
        static $() {
          return ["GetBugbotMergedPrScanSummaryResponse.Finding|1 description 9|2 severity 9|3 category 9|4 repo_owner 9|5 repo_name 9|6 pr_number 5|7 pr_url 9|8 file 9|9 start_line 5|10 end_line 5|11 code_lines 9*|12 installation_id 9|13 repo_node_id 9|14 pr_merged_at_epoch_millis 3|15 pr_title 9|16 diff_hunk 9"];
        }
      }
      class lO extends R {
        constructor(e) {
          super(), this.content = "", this.sortOrder = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lO, e, t);
        }
        static $() {
          return ["BugbotModePrompt|1 content 9|2 sort_order 5"];
        }
      }
      class uO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uO, e, t);
        }
        static $() {
          return ["GetBugbotModeRequest"];
        }
      }
      class dO extends R {
        constructor(e) {
          super(), this.mode = yr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dO, e, t);
        }
        static $() {
          return ["GetBugbotModeResponse|1 mode #0|2 prompts #1*", yr, lO];
        }
      }
      class pO extends R {
        constructor(e) {
          super(), this.mode = yr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pO, e, t);
        }
        static $() {
          return ["UpdateBugbotModeRequest|1 mode #0|2 prompts #1*|4 team_id 5?", yr, lO];
        }
      }
      class mO extends R {
        constructor(e) {
          super(), this.mode = yr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mO, e, t);
        }
        static $() {
          return ["UpdateBugbotModeResponse|1 mode #0|2 prompts #1*", yr, lO];
        }
      }
      class hO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hO, e, t);
        }
        static $() {
          return ["GetBugBotProUserModeRequest"];
        }
      }
      class fO extends R {
        constructor(e) {
          super(), this.mode = yr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fO, e, t);
        }
        static $() {
          return ["GetBugBotProUserModeResponse|1 mode #0|2 prompts #1*", yr, lO];
        }
      }
      class gO extends R {
        constructor(e) {
          super(), this.mode = yr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gO, e, t);
        }
        static $() {
          return ["UpdateBugBotProUserModeRequest|1 mode #0|2 prompts #1*", yr, lO];
        }
      }
      class yO extends R {
        constructor(e) {
          super(), this.mode = yr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yO, e, t);
        }
        static $() {
          return ["UpdateBugBotProUserModeResponse|1 mode #0|2 prompts #1*", yr, lO];
        }
      }
      class wO extends R {
        constructor(e) {
          super(), this.teamId = 0, this.newNumLicenses = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wO, e, t);
        }
        static $() {
          return ["RevokeBugBotLicensesRequest|1 team_id 5|2 new_num_licenses 5"];
        }
      }
      class vO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vO, e, t);
        }
        static $() {
          return ["RevokeBugBotLicensesResponse"];
        }
      }
      class _O extends R {
        constructor(e) {
          super(), this.teamId = 0, this.githubUserNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_O, e, t);
        }
        static $() {
          return ["RevokeUserBugbotLicenseRequest|1 team_id 5|2 github_user_node_id 9"];
        }
      }
      class bO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bO, e, t);
        }
        static $() {
          return ["RevokeUserBugbotLicenseResponse"];
        }
      }
      class SO extends R {
        constructor(e) {
          super(), this.code = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SO, e, t);
        }
        static $() {
          return ["RedeemGiftCodeRequest|1 code 9"];
        }
      }
      class kO extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kO, e, t);
        }
        static $() {
          return ["RedeemGiftCodeResponse|1 success 8|2 error_message 9?|3 credit_cents 5?|4 currency 9?"];
        }
      }
      class xO extends R {
        constructor(e) {
          super(), this.code = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xO, e, t);
        }
        static $() {
          return ["GetEventCodeInfoRequest|1 code 9"];
        }
      }
      class EO extends R {
        constructor(e) {
          super(), this.found = !1, this.eventName = "", this.creditCents = n.protoInt64.zero, this.claimState = wr.UNSPECIFIED, this.claimStartsAtMs = n.protoInt64.zero, this.claimEndsAtMs = n.protoInt64.zero, this.creditTtlDays = 0, this.creditDestination = vr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EO, e, t);
        }
        static $() {
          return ["GetEventCodeInfoResponse|1 found 8|2 event_name 9|3 credit_cents 3|4 claim_state #0|5 claim_starts_at_ms 3|6 claim_ends_at_ms 3|7 credit_ttl_days 5|8 credit_destination #1", wr, vr];
        }
      }
      class IO extends R {
        constructor(e) {
          super(), this.code = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IO, e, t);
        }
        static $() {
          return ["RedeemEventCodeRequest|1 code 9"];
        }
      }
      class TO extends R {
        constructor(e) {
          super(), this.success = !1, this.claimState = wr.UNSPECIFIED, this.alreadyClaimed = !1, this.creditCents = n.protoInt64.zero, this.grantExpiresAtMs = n.protoInt64.zero, this.creditDestination = vr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TO, e, t);
        }
        static $() {
          return ["RedeemEventCodeResponse|1 success 8|2 claim_state #0|3 already_claimed 8|4 credit_cents 3|5 grant_expires_at_ms 3|6 credit_destination #1", wr, vr];
        }
      }
      class CO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CO, e, t);
        }
        static $() {
          return ["GetActiveOffboardingBannerRequest|1 team_id 5?"];
        }
      }
      class PO extends R {
        constructor(e) {
          super(), this.hasBanner = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PO, e, t);
        }
        static $() {
          return ["GetActiveOffboardingBannerResponse|1 has_banner 8|2 banner #0?", AO];
        }
      }
      class AO extends R {
        constructor(e) {
          super(), this.id = "", this.severity = "", this.messageKey = "", this.dismissible = !1, this.flowType = "", this.phaseId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AO, e, t);
        }
        static $() {
          return ["OffboardingBanner|1 id 9|2 severity 9|3 message_key 9|4 countdown_date_epoch_millis 3?|5 dismissible 8|6 flow_type 9|7 phase_id 9|8 action_url 9?"];
        }
      }
      class RO extends R {
        constructor(e) {
          super(), this.action = "", this.args = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RO, e, t);
        }
        static $() {
          return ["ClientActionRequest|1 action 9|2 args 9,9"];
        }
      }
      class MO extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MO, e, t);
        }
        static $() {
          return ["ClientActionResponse|1 success 8|2 error_message 9?|3 info_message 9?|4 open_url 9?|5 confirmation #0?", JO];
        }
      }
      class JO extends R {
        constructor(e) {
          super(), this.title = "", this.message = "", this.confirmLabel = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JO, e, t);
        }
        static $() {
          return ["ClientActionConfirmation|1 title 9|2 message 9|3 confirm_label 9|4 action #0", p.bV];
        }
      }
      class OO extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.globs = [], this.isActive = !1, this.isRequired = !1, this.agentType = _r.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OO, e, t);
        }
        static $() {
          return ["Rule|1 id 9|2 name 9|3 content 9|6 globs 9*|4 is_active 8|5 is_required 8|7 agent_type #0", _r];
        }
      }
      class BO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BO, e, t);
        }
        static $() {
          return ["GetTeamRulesRequest|1 active_only 8?|2 team_id 5?|3 include_member_group_rules 8?"];
        }
      }
      class DO extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DO, e, t);
        }
        static $() {
          return ["GetTeamRulesResponse|1 rules #0*", OO];
        }
      }
      class qO extends R {
        constructor(e) {
          super(), this.name = "", this.content = "", this.globs = [], this.isActive = !1, this.isRequired = !1, this.agentType = _r.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qO, e, t);
        }
        static $() {
          return ["CreateTeamRuleRequest|1 name 9|2 content 9|5 globs 9*|3 is_active 8|4 is_required 8|6 team_id 5?|7 agent_type #0", _r];
        }
      }
      class NO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NO, e, t);
        }
        static $() {
          return ["CreateTeamRuleResponse|1 rule #0", OO];
        }
      }
      class FO extends R {
        constructor(e) {
          super(), this.ruleId = "", this.globs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FO, e, t);
        }
        static $() {
          return ["UpdateTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|6 globs 9*|4 is_active 8?|5 is_required 8?|7 team_id 5?|8 agent_type #0?", _r];
        }
      }
      class UO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UO, e, t);
        }
        static $() {
          return ["UpdateTeamRuleResponse|1 rule #0", OO];
        }
      }
      class LO extends R {
        constructor(e) {
          super(), this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LO, e, t);
        }
        static $() {
          return ["DeleteTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
        }
      }
      class $O extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($O, e, t);
        }
        static $() {
          return ["DeleteTeamRuleResponse"];
        }
      }
      class jO extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jO, e, t);
        }
        static $() {
          return ["GetTeamGroupRulesRequest|1 team_id 5|2 group_public_id 9|3 active_only 8?"];
        }
      }
      class GO extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GO, e, t);
        }
        static $() {
          return ["GetTeamGroupRulesResponse|1 rules #0*", OO];
        }
      }
      class zO extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.name = "", this.content = "", this.globs = [], this.isActive = !1, this.isRequired = !1, this.agentType = _r.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zO, e, t);
        }
        static $() {
          return ["CreateTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 name 9|4 content 9|5 globs 9*|6 is_active 8|7 is_required 8|8 agent_type #0", _r];
        }
      }
      class WO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WO, e, t);
        }
        static $() {
          return ["CreateTeamGroupRuleResponse|1 rule #0", OO];
        }
      }
      class HO extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.ruleId = "", this.globs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HO, e, t);
        }
        static $() {
          return ["UpdateTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 rule_id 9|4 name 9?|5 content 9?|6 globs 9*|7 is_active 8?|8 is_required 8?|9 agent_type #0?", _r];
        }
      }
      class KO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KO, e, t);
        }
        static $() {
          return ["UpdateTeamGroupRuleResponse|1 rule #0", OO];
        }
      }
      class VO extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VO, e, t);
        }
        static $() {
          return ["DeleteTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 rule_id 9"];
        }
      }
      class YO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YO, e, t);
        }
        static $() {
          return ["DeleteTeamGroupRuleResponse"];
        }
      }
      class QO extends R {
        constructor(e) {
          super(), this.id = 0, this.hookStep = "", this.scriptName = "", this.operatingSystems = [], this.isActive = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QO, e, t);
        }
        static $() {
          return ["TeamHook|1 id 5|2 hook_step 9|3 script_name 9|4 operating_systems 9*|5 is_active 8|6 script_content 9?|7 hook_type 9?|8 prompt_content 9?|9 prompt_model 9?"];
        }
      }
      class XO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XO, e, t);
        }
        static $() {
          return ["GetTeamHooksRequest|1 active_only 8?|2 team_id 5?"];
        }
      }
      class ZO extends R {
        constructor(e) {
          super(), this.hooks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZO, e, t);
        }
        static $() {
          return ["GetTeamHooksResponse|1 hooks #0*", QO];
        }
      }
      class eB extends R {
        constructor(e) {
          super(), this.hookStep = "", this.scriptName = "", this.operatingSystems = [], this.isActive = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eB, e, t);
        }
        static $() {
          return ["CreateTeamHookRequest|1 hook_step 9|2 script_name 9|3 operating_systems 9*|4 is_active 8|5 script_content 9?|6 hook_type 9?|7 prompt_content 9?|8 prompt_model 9?|9 team_id 5?"];
        }
      }
      class tB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tB, e, t);
        }
        static $() {
          return ["CreateTeamHookResponse|1 hook #0", QO];
        }
      }
      class rB extends R {
        constructor(e) {
          super(), this.hookId = "", this.operatingSystems = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rB, e, t);
        }
        static $() {
          return ["UpdateTeamHookRequest|1 hook_id 9|2 script_name 9?|3 operating_systems 9*|4 is_active 8?|5 script_content 9?|6 hook_type 9?|7 prompt_content 9?|8 prompt_model 9?|9 team_id 5?"];
        }
      }
      class nB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nB, e, t);
        }
        static $() {
          return ["UpdateTeamHookResponse|1 hook #0", QO];
        }
      }
      class sB extends R {
        constructor(e) {
          super(), this.hookId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sB, e, t);
        }
        static $() {
          return ["DeleteTeamHookRequest|1 hook_id 9|2 team_id 5?"];
        }
      }
      class oB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oB, e, t);
        }
        static $() {
          return ["DeleteTeamHookResponse"];
        }
      }
      class iB extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.content = "", this.isActive = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iB, e, t);
        }
        static $() {
          return ["TeamCommand|1 id 9|2 name 9|3 content 9|4 description 9?|5 is_active 8"];
        }
      }
      class aB extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aB, e, t);
        }
        static $() {
          return ["GetTeamCommandsRequest|1 active_only 8?|2 team_id 5?"];
        }
      }