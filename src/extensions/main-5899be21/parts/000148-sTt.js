class sTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sTt, t, r);
      }
      static $() {
        return ["UpdateTeamInferenceHookConfigRequest|1 team_id 5|2 enforce_verdicts 8?|3 mode #0?|4 endpoint_url 9?|5 headers #1|6 verdict_timeout_ms 5?|7 rollout_percent 5?|8 enabled_surfaces #2|9 blocked_message_enabled 8?|10 blocked_message 9?|11 expected_config_version 3?", B8, ZIt, tTt];
      }
    }
    class iTt extends $2 {
      constructor(t) {
        super(), this.effectiveMode = B8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iTt, t, r);
      }
      static $() {
        return ["UpdateTeamInferenceHookConfigResponse|1 config #0|2 effective_mode #1|3 signing_secret 9?", rTt, B8];
      }
    }
    class oTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oTt, t, r);
      }
      static $() {
        return ["RotateTeamInferenceHookSigningSecretRequest|1 team_id 5"];
      }
    }
    class aTt extends $2 {
      constructor(t) {
        super(), this.signingSecret = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aTt, t, r);
      }
      static $() {
        return ["RotateTeamInferenceHookSigningSecretResponse|1 config #0|2 signing_secret 9", rTt];
      }
    }
    class uTt extends $2 {
      constructor(t) {
        super(), this.atEpochMillis = a.protoInt64.zero, this.kind = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uTt, t, r);
      }
      static $() {
        return ["InferenceHookRecentError|1 at_epoch_millis 3|2 kind 9|3 message 9|4 status_code 5?"];
      }
    }
    class cTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cTt, t, r);
      }
      static $() {
        return ["GetTeamInferenceHookHealthRequest|1 team_id 5"];
      }
    }
    class lTt extends $2 {
      constructor(t) {
        super(), this.status = b8.UNSPECIFIED, this.failuresPerMinute = 0, this.recentErrors = [], this.verdictsLast24h = a.protoInt64.zero, this.allowedUninspectedLast24h = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lTt, t, r);
      }
      static $() {
        return ["GetTeamInferenceHookHealthResponse|1 status #0|2 failures_per_minute 1|3 block_rate 1?|4 breaker_tripped_at_epoch_millis 3?|5 recent_errors #1*|6 verdict_latency_p50_ms 3?|7 verdict_latency_p95_ms 3?|8 verdicts_last_24h 3|9 allowed_uninspected_last_24h 3", b8, uTt];
      }
    }
    class mTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mTt, t, r);
      }
      static $() {
        return ["ResetTeamInferenceHookBreakerRequest|1 team_id 5"];
      }
    }
    class dTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dTt, t, r);
      }
      static $() {
        return ["ResetTeamInferenceHookBreakerResponse|1 config #0", rTt];
      }
    }
    class fTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fTt, t, r);
      }
      static $() {
        return ["GetBugbotMergedPrScanSummaryRequest|1 team_id 5"];
      }
    }
    class pTt extends $2 {
      constructor(t) {
        super(), this.hasScan = !1, this.scannedAtEpochMillis = a.protoInt64.zero, this.windowDays = 0, this.prsSampled = 0, this.prsWithFindings = 0, this.bugsFound = 0, this.findings = [], this.totalMergedPrs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pTt, t, r);
      }
      static $() {
        return ["GetBugbotMergedPrScanSummaryResponse|1 has_scan 8|2 scanned_at_epoch_millis 3|3 window_days 5|4 prs_sampled 5|5 prs_with_findings 5|6 bugs_found 5|7 findings #0*|8 total_merged_prs 5", hTt];
      }
    }
    class hTt extends $2 {
      constructor(t) {
        super(), this.description = "", this.severity = "", this.category = "", this.repoOwner = "", this.repoName = "", this.prNumber = 0, this.prUrl = "", this.file = "", this.startLine = 0, this.endLine = 0, this.codeLines = [], this.installationId = "", this.repoNodeId = "", this.prMergedAtEpochMillis = a.protoInt64.zero, this.prTitle = "", this.diffHunk = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hTt, t, r);
      }
      static $() {
        return ["GetBugbotMergedPrScanSummaryResponse.Finding|1 description 9|2 severity 9|3 category 9|4 repo_owner 9|5 repo_name 9|6 pr_number 5|7 pr_url 9|8 file 9|9 start_line 5|10 end_line 5|11 code_lines 9*|12 installation_id 9|13 repo_node_id 9|14 pr_merged_at_epoch_millis 3|15 pr_title 9|16 diff_hunk 9"];
      }
    }
    class gTt extends $2 {
      constructor(t) {
        super(), this.content = "", this.sortOrder = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gTt, t, r);
      }
      static $() {
        return ["BugbotModePrompt|1 content 9|2 sort_order 5"];
      }
    }
    class _Tt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Tt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Tt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Tt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Tt, t, r);
      }
      static $() {
        return ["GetBugbotModeRequest"];
      }
    }
    class yTt extends $2 {
      constructor(t) {
        super(), this.mode = v8.UNSPECIFIED, this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yTt, t, r);
      }
      static $() {
        return ["GetBugbotModeResponse|1 mode #0|2 prompts #1*", v8, gTt];
      }
    }
    class wTt extends $2 {
      constructor(t) {
        super(), this.mode = v8.UNSPECIFIED, this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wTt, t, r);
      }
      static $() {
        return ["UpdateBugbotModeRequest|1 mode #0|2 prompts #1*|4 team_id 5?", v8, gTt];
      }
    }
    class JTt extends $2 {
      constructor(t) {
        super(), this.mode = v8.UNSPECIFIED, this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JTt, t, r);
      }
      static $() {
        return ["UpdateBugbotModeResponse|1 mode #0|2 prompts #1*", v8, gTt];
      }
    }
    class STt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new STt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new STt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new STt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(STt, t, r);
      }
      static $() {
        return ["GetBugBotProUserModeRequest"];
      }
    }
    class BTt extends $2 {
      constructor(t) {
        super(), this.mode = v8.UNSPECIFIED, this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BTt, t, r);
      }
      static $() {
        return ["GetBugBotProUserModeResponse|1 mode #0|2 prompts #1*", v8, gTt];
      }
    }
    class qTt extends $2 {
      constructor(t) {
        super(), this.mode = v8.UNSPECIFIED, this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qTt, t, r);
      }
      static $() {
        return ["UpdateBugBotProUserModeRequest|1 mode #0|2 prompts #1*", v8, gTt];
      }
    }
    class bTt extends $2 {
      constructor(t) {
        super(), this.mode = v8.UNSPECIFIED, this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bTt, t, r);
      }
      static $() {
        return ["UpdateBugBotProUserModeResponse|1 mode #0|2 prompts #1*", v8, gTt];
      }
    }
    class vTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.newNumLicenses = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vTt, t, r);
      }
      static $() {
        return ["RevokeBugBotLicensesRequest|1 team_id 5|2 new_num_licenses 5"];
      }
    }
    class kTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kTt, t, r);
      }
      static $() {
        return ["RevokeBugBotLicensesResponse"];
      }
    }
    class PTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.githubUserNodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PTt, t, r);
      }
      static $() {
        return ["RevokeUserBugbotLicenseRequest|1 team_id 5|2 github_user_node_id 9"];
      }
    }
    class ITt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ITt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ITt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ITt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ITt, t, r);
      }
      static $() {
        return ["RevokeUserBugbotLicenseResponse"];
      }
    }
    class TTt extends $2 {
      constructor(t) {
        super(), this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TTt, t, r);
      }
      static $() {
        return ["RedeemGiftCodeRequest|1 code 9"];
      }
    }
    class xTt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xTt, t, r);
      }
      static $() {
        return ["RedeemGiftCodeResponse|1 success 8|2 error_message 9?|3 credit_cents 5?|4 currency 9?"];
      }
    }
    class ETt extends $2 {
      constructor(t) {
        super(), this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ETt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ETt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ETt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ETt, t, r);
      }
      static $() {
        return ["GetEventCodeInfoRequest|1 code 9"];
      }
    }
    class RTt extends $2 {
      constructor(t) {
        super(), this.found = !1, this.eventName = "", this.creditCents = a.protoInt64.zero, this.claimState = k8.UNSPECIFIED, this.claimStartsAtMs = a.protoInt64.zero, this.claimEndsAtMs = a.protoInt64.zero, this.creditTtlDays = 0, this.creditDestination = P8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RTt, t, r);
      }
      static $() {
        return ["GetEventCodeInfoResponse|1 found 8|2 event_name 9|3 credit_cents 3|4 claim_state #0|5 claim_starts_at_ms 3|6 claim_ends_at_ms 3|7 credit_ttl_days 5|8 credit_destination #1", k8, P8];
      }
    }
    class CTt extends $2 {
      constructor(t) {
        super(), this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CTt, t, r);
      }
      static $() {
        return ["RedeemEventCodeRequest|1 code 9"];
      }
    }
    class UTt extends $2 {
      constructor(t) {
        super(), this.success = !1, this.claimState = k8.UNSPECIFIED, this.alreadyClaimed = !1, this.creditCents = a.protoInt64.zero, this.grantExpiresAtMs = a.protoInt64.zero, this.creditDestination = P8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UTt, t, r);
      }
      static $() {
        return ["RedeemEventCodeResponse|1 success 8|2 claim_state #0|3 already_claimed 8|4 credit_cents 3|5 grant_expires_at_ms 3|6 credit_destination #1", k8, P8];
      }
    }
    class ATt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ATt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ATt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ATt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ATt, t, r);
      }
      static $() {
        return ["GetActiveOffboardingBannerRequest|1 team_id 5?"];
      }
    }
    class OTt extends $2 {
      constructor(t) {
        super(), this.hasBanner = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OTt, t, r);
      }
      static $() {
        return ["GetActiveOffboardingBannerResponse|1 has_banner 8|2 banner #0?", NTt];
      }
    }
    class NTt extends $2 {
      constructor(t) {
        super(), this.id = "", this.severity = "", this.messageKey = "", this.dismissible = !1, this.flowType = "", this.phaseId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NTt, t, r);
      }
      static $() {
        return ["OffboardingBanner|1 id 9|2 severity 9|3 message_key 9|4 countdown_date_epoch_millis 3?|5 dismissible 8|6 flow_type 9|7 phase_id 9|8 action_url 9?"];
      }
    }
    class MTt extends $2 {
      constructor(t) {
        super(), this.action = "", this.args = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MTt, t, r);
      }
      static $() {
        return ["ClientActionRequest|1 action 9|2 args 9,9"];
      }
    }
    class $Tt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Tt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Tt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Tt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Tt, t, r);
      }
      static $() {
        return ["ClientActionResponse|1 success 8|2 error_message 9?|3 info_message 9?|4 open_url 9?|5 confirmation #0?", DTt];
      }
    }
    class DTt extends $2 {
      constructor(t) {
        super(), this.title = "", this.message = "", this.confirmLabel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DTt, t, r);
      }
      static $() {
        return ["ClientActionConfirmation|1 title 9|2 message 9|3 confirm_label 9|4 action #0", Au];
      }
    }
    class FTt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.content = "", this.globs = [], this.isActive = !1, this.isRequired = !1, this.agentType = I8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FTt, t, r);
      }
      static $() {
        return ["Rule|1 id 9|2 name 9|3 content 9|6 globs 9*|4 is_active 8|5 is_required 8|7 agent_type #0", I8];
      }
    }
    class LTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LTt, t, r);
      }
      static $() {
        return ["GetTeamRulesRequest|1 active_only 8?|2 team_id 5?|3 include_member_group_rules 8?"];
      }
    }
    class GTt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GTt, t, r);
      }
      static $() {
        return ["GetTeamRulesResponse|1 rules #0*", FTt];
      }
    }
    class zTt extends $2 {
      constructor(t) {
        super(), this.name = "", this.content = "", this.globs = [], this.isActive = !1, this.isRequired = !1, this.agentType = I8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zTt, t, r);
      }
      static $() {
        return ["CreateTeamRuleRequest|1 name 9|2 content 9|5 globs 9*|3 is_active 8|4 is_required 8|6 team_id 5?|7 agent_type #0", I8];
      }
    }
    class KTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KTt, t, r);
      }
      static $() {
        return ["CreateTeamRuleResponse|1 rule #0", FTt];
      }
    }
    class jTt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", this.globs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jTt, t, r);
      }
      static $() {
        return ["UpdateTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|6 globs 9*|4 is_active 8?|5 is_required 8?|7 team_id 5?|8 agent_type #0?", I8];
      }
    }
    class VTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VTt, t, r);
      }
      static $() {
        return ["UpdateTeamRuleResponse|1 rule #0", FTt];
      }
    }
    class HTt extends $2 {
      constructor(t) {
        super(), this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HTt, t, r);
      }
      static $() {
        return ["DeleteTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
      }
    }
    class WTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WTt, t, r);
      }
      static $() {
        return ["DeleteTeamRuleResponse"];
      }
    }
    class QTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QTt, t, r);
      }
      static $() {
        return ["GetTeamGroupRulesRequest|1 team_id 5|2 group_public_id 9|3 active_only 8?"];
      }
    }
    class YTt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YTt, t, r);
      }
      static $() {
        return ["GetTeamGroupRulesResponse|1 rules #0*", FTt];
      }
    }
    class XTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.name = "", this.content = "", this.globs = [], this.isActive = !1, this.isRequired = !1, this.agentType = I8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XTt, t, r);
      }
      static $() {
        return ["CreateTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 name 9|4 content 9|5 globs 9*|6 is_active 8|7 is_required 8|8 agent_type #0", I8];
      }
    }
    class ZTt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZTt, t, r);
      }
      static $() {
        return ["CreateTeamGroupRuleResponse|1 rule #0", FTt];
      }
    }
    class txt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.ruleId = "", this.globs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new txt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new txt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new txt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(txt, t, r);
      }
      static $() {
        return ["UpdateTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 rule_id 9|4 name 9?|5 content 9?|6 globs 9*|7 is_active 8?|8 is_required 8?|9 agent_type #0?", I8];
      }
    }
    class rxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rxt, t, r);
      }
      static $() {
        return ["UpdateTeamGroupRuleResponse|1 rule #0", FTt];
      }
    }
    class ext extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ext().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ext().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ext().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ext, t, r);
      }
      static $() {
        return ["DeleteTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 rule_id 9"];
      }
    }
    class nxt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nxt, t, r);
      }
      static $() {
        return ["DeleteTeamGroupRuleResponse"];
      }
    }
    class sxt extends $2 {
      constructor(t) {
        super(), this.id = 0, this.hookStep = "", this.scriptName = "", this.operatingSystems = [], this.isActive = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sxt, t, r);
      }
      static $() {
        return ["TeamHook|1 id 5|2 hook_step 9|3 script_name 9|4 operating_systems 9*|5 is_active 8|6 script_content 9?|7 hook_type 9?|8 prompt_content 9?|9 prompt_model 9?"];
      }
    }
    class ixt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ixt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ixt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ixt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ixt, t, r);
      }
      static $() {
        return ["GetTeamHooksRequest|1 active_only 8?|2 team_id 5?"];
      }
    }
    class oxt extends $2 {
      constructor(t) {
        super(), this.hooks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oxt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oxt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oxt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oxt, t, r);
      }
      static $() {
        return ["GetTeamHooksResponse|1 hooks #0*", sxt];
      }
    }