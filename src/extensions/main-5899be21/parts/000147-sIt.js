class sIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sIt, t, r);
      }
      static $() {
        return ["CreateScimTargetMappingResponse|1 mapping #0", XPt];
      }
    }
    class iIt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimTargetMappingId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iIt, t, r);
      }
      static $() {
        return ["DeleteScimTargetMappingRequest|1 organization_id 9|2 scim_target_mapping_id 3"];
      }
    }
    class oIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oIt, t, r);
      }
      static $() {
        return ["DeleteScimTargetMappingResponse"];
      }
    }
    class aIt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aIt, t, r);
      }
      static $() {
        return ["NotifyTeamAdminsRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9"];
      }
    }
    class uIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.requestType = _8.UNSPECIFIED, this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uIt, t, r);
      }
      static $() {
        return ["NotifyTeamAdminsRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", _8, aIt];
      }
    }
    class cIt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cIt, t, r);
      }
      static $() {
        return ["NotifyTeamAdminsResponse|1 success 8|2 error_message 9?"];
      }
    }
    class lIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.requestType = _8.UNSPECIFIED, this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lIt, t, r);
      }
      static $() {
        return ["GetAdminNotificationStatusRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", _8, aIt];
      }
    }
    class mIt extends $2 {
      constructor(t) {
        super(), this.canSend = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mIt, t, r);
      }
      static $() {
        return ["GetAdminNotificationStatusResponse|1 can_send 8|2 last_sent_timestamp 3?"];
      }
    }
    class dIt extends $2 {
      constructor(t) {
        super(), this.slackTeamId = "", this.slackUserId = "", this.setupPrerequisitesComplete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dIt, t, r);
      }
      static $() {
        return ["CompletedLinkSlackAccountRequest|1 slack_team_id 9|2 slack_user_id 9|3 setup_prerequisites_complete 8"];
      }
    }
    class fIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fIt, t, r);
      }
      static $() {
        return ["CompletedLinkSlackAccountResponse"];
      }
    }
    class pIt extends $2 {
      constructor(t) {
        super(), this.optIn = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pIt, t, r);
      }
      static $() {
        return ["OptOutNewPricingRequest|1 opt_in 8"];
      }
    }
    class hIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hIt, t, r);
      }
      static $() {
        return ["OptOutNewPricingResponse"];
      }
    }
    class gIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.optOut = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gIt, t, r);
      }
      static $() {
        return ["UpdateTeamPrivacyModeMigrationOptOutRequest|1 team_id 5|2 opt_out 8"];
      }
    }
    class _It extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _It().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _It().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _It().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_It, t, r);
      }
      static $() {
        return ["UpdateTeamPrivacyModeMigrationOptOutResponse"];
      }
    }
    class yIt extends $2 {
      constructor(t) {
        super(), this.message = "", this.version = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yIt, t, r);
      }
      static $() {
        return ["SubmitFeedbackRequest|1 message 9|2 version 9|3 last_agent_req_id 9?|4 os 9?|5 terminal 9?|6 shell 9?|7 model 9?|8 update_channel 9?|9 agent_mode 9?"];
      }
    }
    class wIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wIt, t, r);
      }
      static $() {
        return ["SubmitFeedbackResponse"];
      }
    }
    class JIt extends $2 {
      constructor(t) {
        super(), this.token = "", this.remotesText = "", this.commitsText = "", this.claimantCompanyName = "", this.claimantContactEmail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JIt, t, r);
      }
      static $() {
        return ["SubmitRepositoryProtectionClaimRequest|1 token 9|2 remotes_text 9|3 commits_text 9|4 claimant_company_name 9|5 claimant_contact_email 9"];
      }
    }
    class SIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SIt, t, r);
      }
      static $() {
        return ["SubmitRepositoryProtectionClaimResponse"];
      }
    }
    class BIt extends $2 {
      constructor(t) {
        super(), this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BIt, t, r);
      }
      static $() {
        return ["ActivateRepositoryProtectionInviteRequest|1 id 9"];
      }
    }
    class qIt extends $2 {
      constructor(t) {
        super(), this.activated = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qIt, t, r);
      }
      static $() {
        return ["ActivateRepositoryProtectionInviteResponse|1 activated 5"];
      }
    }
    class bIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bIt, t, r);
      }
      static $() {
        return ["GetTeamBugbotSettingsRequest|1 team_id 5"];
      }
    }
    class vIt extends $2 {
      constructor(t) {
        super(), this.githubUsername = "", this.firstReviewTimestamp = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vIt, t, r);
      }
      static $() {
        return ["BugbotLicenseUsage|1 github_username 9|2 first_review_timestamp 3|3 github_user_node_id 9?"];
      }
    }
    class kIt extends $2 {
      constructor(t) {
        super(), this.bugbotLicensesHardLimit = 0, this.bugbotPlanEnabled = !1, this.allowlist = [], this.currentCycleUniqueUsers = 0, this.bugbotLicenseCount = 0, this.allowlistConfig = F4.UNSPECIFIED, this.bugbotWasEnabledInThisBillingCycle = !1, this.licenseUsage = [], this.bugbotUsageTier = z4.UNSPECIFIED, this.bugbotGloballyDisabled = !1, this.mcpServerNames = [], this.bugbotBillingMode = K4.UNSPECIFIED, this.bugbotUsageBasedOnEnable = !1, this.canMigrateToUsageBased = !1, this.seatLicenseCount = 0, this.bugbotMigrationCreditAlreadyGranted = !1, this.isIncrementalReviewEnabled = !1, this.mergedPrScanOptedOut = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kIt, t, r);
      }
      static $() {
        return ["GetTeamBugbotSettingsResponse|1 bugbot_licenses_hard_limit 5|2 bugbot_plan_enabled 8|3 allowlist 9*|4 current_cycle_unique_users 5|5 bugbot_license_count 5|6 allowlist_config #0|7 bugbot_was_enabled_in_this_billing_cycle 8|8 license_usage #1*|9 bugbot_usage_tier #2|10 bugbot_globally_disabled 8|11 mcp_server_names 9*|12 bugbot_billing_mode #3|13 bugbot_usage_based_on_enable 8|14 can_migrate_to_usage_based 8|15 seat_license_count 5|16 bugbot_migration_credit_already_granted 8|17 is_incremental_review_enabled 8|18 merged_pr_scan_opted_out 8", F4, vIt, z4, K4];
      }
    }
    class PIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.allowlist = [], this.mcpServerNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PIt, t, r);
      }
      static $() {
        return ["UpdateTeamBugbotSettingsRequest|1 team_id 5|2 bugbot_licenses_hard_limit 5?|3 bugbot_plan_enabled 8?|4 allowlist 9*|5 allowlist_config #0?|6 bugbot_globally_disabled 8?|7 mcp_server_names 9*|8 is_incremental_review_enabled 8?|9 merged_pr_scan_opt_out 8?|10 apply_onboarding_high_effort_learning_defaults 8?", F4];
      }
    }
    class IIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IIt, t, r);
      }
      static $() {
        return ["UpdateTeamBugbotSettingsResponse"];
      }
    }
    class TIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TIt, t, r);
      }
      static $() {
        return ["MigrateTeamBugbotToUsageBasedBillingRequest|1 team_id 5|2 keep_high_effort_default 8?"];
      }
    }
    class xIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xIt, t, r);
      }
      static $() {
        return ["MigrateTeamBugbotToUsageBasedBillingResponse"];
      }
    }
    class EIt extends $2 {
      constructor(t) {
        super(), this.values = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EIt, t, r);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationHeaders|1 values 9,9"];
      }
    }
    class RIt extends $2 {
      constructor(t) {
        super(), this.ids = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RIt, t, r);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationFamilyList|1 ids 9*"];
      }
    }
    class CIt extends $2 {
      constructor(t) {
        super(), this.id = "", this.displayName = "", this.description = "", this.metrics = !1, this.logs = !1, this.requiresExplicitEnable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CIt, t, r);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationFamily|1 id 9|2 display_name 9|3 description 9|4 metrics 8|5 logs 8|6 requires_explicit_enable 8"];
      }
    }
    class UIt extends $2 {
      constructor(t) {
        super(), this.id = "", this.kind = y8.UNSPECIFIED, this.endpointUrl = "", this.enabled = !1, this.metricsEnabled = !1, this.logsEnabled = !1, this.hasCredentials = !1, this.activatedAtEpochMillis = a.protoInt64.zero, this.createdAtEpochMillis = a.protoInt64.zero, this.updatedAtEpochMillis = a.protoInt64.zero, this.credentialHeaderNames = [], this.disabledFamilies = [], this.enabledFamilies = [], this.autoEnableNewFamilies = !1, this.contentPromptsEnabled = !1, this.contentResponsesEnabled = !1, this.contentToolIoEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UIt, t, r);
      }
      static $() {
        return ["TeamCustomerTelemetryDestination|1 id 9|2 kind #0|3 endpoint_url 9|4 enabled 8|5 metrics_enabled 8|6 logs_enabled 8|7 has_credentials 8|8 activated_at_epoch_millis 3|9 created_at_epoch_millis 3|10 updated_at_epoch_millis 3|11 credential_header_names 9*|12 disabled_families 9*|13 enabled_families 9*|14 auto_enable_new_families 8|15 content_prompts_enabled 8|16 content_responses_enabled 8|17 content_tool_io_enabled 8", y8];
      }
    }
    class AIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AIt, t, r);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationsRequest|1 team_id 5"];
      }
    }
    class OIt extends $2 {
      constructor(t) {
        super(), this.destinations = [], this.availableFamilies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OIt, t, r);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationsResponse|1 destinations #0*|2 available_families #1*", UIt, CIt];
      }
    }
    class NIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.endpointUrl = "", this.metricsEnabled = !1, this.logsEnabled = !1, this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NIt, t, r);
      }
      static $() {
        return ["CreateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 metrics_enabled 8|5 logs_enabled 8|6 enabled 8|7 disabled_families #1?|8 enabled_families #1?|9 auto_enable_new_families 8?|10 content_prompts_enabled 8?|11 content_responses_enabled 8?|12 content_tool_io_enabled 8?", EIt, RIt];
      }
    }
    class MIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MIt, t, r);
      }
      static $() {
        return ["CreateTeamCustomerTelemetryDestinationResponse|1 destination #0", UIt];
      }
    }
    class $It extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.destinationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $It().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $It().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $It().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($It, t, r);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9|3 endpoint_url 9?|4 headers #0?|5 metrics_enabled 8?|6 logs_enabled 8?|7 enabled 8?|8 disabled_families #1?|9 enabled_families #1?|10 auto_enable_new_families 8?|11 content_prompts_enabled 8?|12 content_responses_enabled 8?|13 content_tool_io_enabled 8?", EIt, RIt];
      }
    }
    class DIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DIt, t, r);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryDestinationResponse|1 destination #0", UIt];
      }
    }
    class FIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.destinationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FIt, t, r);
      }
      static $() {
        return ["DeleteTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9"];
      }
    }
    class LIt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LIt, t, r);
      }
      static $() {
        return ["DeleteTeamCustomerTelemetryDestinationResponse"];
      }
    }
    class GIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.endpointUrl = "", this.signal = w8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GIt, t, r);
      }
      static $() {
        return ["TestTeamCustomerTelemetryDestinationConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 signal #1", EIt, w8];
      }
    }
    class zIt extends $2 {
      constructor(t) {
        super(), this.ok = !1, this.outcome = J8.UNSPECIFIED, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zIt, t, r);
      }
      static $() {
        return ["TestTeamCustomerTelemetryDestinationConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9", J8];
      }
    }
    class KIt extends $2 {
      constructor(t) {
        super(), this.bucketStartEpochMillis = a.protoInt64.zero, this.exported = a.protoInt64.zero, this.failed = a.protoInt64.zero, this.dropped = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KIt, t, r);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationHealthBucket|1 bucket_start_epoch_millis 3|2 exported 3|3 failed 3|4 dropped 3"];
      }
    }
    class jIt extends $2 {
      constructor(t) {
        super(), this.atEpochMillis = a.protoInt64.zero, this.errorClass = "", this.signal = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jIt, t, r);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationRecentError|1 at_epoch_millis 3|2 error_class 9|3 status_code 5?|4 signal 9"];
      }
    }
    class VIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.destinationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VIt, t, r);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationHealthRequest|1 team_id 5|2 destination_id 9"];
      }
    }
    class HIt extends $2 {
      constructor(t) {
        super(), this.status = S8.UNSPECIFIED, this.buckets = [], this.lastErrorClass = "", this.queueDepth = a.protoInt64.zero, this.breakerState = "", this.oldestBatchAgeMs = a.protoInt64.zero, this.recentErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HIt, t, r);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationHealthResponse|1 status #0|2 buckets #1*|3 last_success_at_epoch_millis 3?|4 last_error_at_epoch_millis 3?|5 last_error_class 9|6 last_error_status 5?|7 queue_depth 3|8 breaker_state 9|9 oldest_batch_age_ms 3|10 recent_errors #2*", S8, KIt, jIt];
      }
    }
    class WIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WIt, t, r);
      }
      static $() {
        return ["GetTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5"];
      }
    }
    class QIt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.available = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QIt, t, r);
      }
      static $() {
        return ["GetTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8|2 available 8"];
      }
    }
    class YIt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YIt, t, r);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5|2 enabled 8"];
      }
    }
    class XIt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XIt, t, r);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8"];
      }
    }
    class ZIt extends $2 {
      constructor(t) {
        super(), this.values = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZIt, t, r);
      }
      static $() {
        return ["InferenceHookHeaders|1 values 9,9"];
      }
    }
    class tTt extends $2 {
      constructor(t) {
        super(), this.surfaces = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tTt, t, r);
      }
      static $() {
        return ["InferenceHookSurfaceList|1 surfaces #0*", q8];
      }
    }
    class rTt extends $2 {
      constructor(t) {
        super(), this.enforceVerdicts = !1, this.mode = B8.UNSPECIFIED, this.endpointUrl = "", this.headerNames = [], this.hasHeaderValues = !1, this.hasSigningSecret = !1, this.verdictTimeoutMs = 0, this.rolloutPercent = 0, this.enabledSurfaces = [], this.blockedMessageEnabled = !1, this.configVersion = a.protoInt64.zero, this.createdAtEpochMillis = a.protoInt64.zero, this.updatedAtEpochMillis = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rTt, t, r);
      }
      static $() {
        return ["TeamInferenceHookConfig|1 enforce_verdicts 8|2 mode #0|3 endpoint_url 9|4 header_names 9*|5 has_header_values 8|6 has_signing_secret 8|7 signing_secret_created_at_epoch_millis 3?|8 verdict_timeout_ms 5|9 rollout_percent 5|10 enabled_surfaces #1*|11 blocked_message_enabled 8|12 blocked_message 9?|13 config_version 3|14 breaker_tripped_at_epoch_millis 3?|15 created_at_epoch_millis 3|16 updated_at_epoch_millis 3", B8, q8];
      }
    }
    class eTt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eTt, t, r);
      }
      static $() {
        return ["GetTeamInferenceHookConfigRequest|1 team_id 5"];
      }
    }
    class nTt extends $2 {
      constructor(t) {
        super(), this.availableSurfaces = [], this.effectiveMode = B8.UNSPECIFIED, this.sourceIpRanges = [], this.defaultBlockedMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nTt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nTt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nTt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nTt, t, r);
      }
      static $() {
        return ["GetTeamInferenceHookConfigResponse|1 config #0|2 available_surfaces #1*|3 effective_mode #2|4 source_ip_ranges 9*|5 default_blocked_message 9|6 available 8?", rTt, q8, B8];
      }
    }