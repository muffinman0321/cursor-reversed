class dJ extends R {
        constructor(e) {
          super(), this.message = "", this.version = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dJ, e, t);
        }
        static $() {
          return ["SubmitFeedbackRequest|1 message 9|2 version 9|3 last_agent_req_id 9?|4 os 9?|5 terminal 9?|6 shell 9?|7 model 9?|8 update_channel 9?|9 agent_mode 9?"];
        }
      }
      class pJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pJ, e, t);
        }
        static $() {
          return ["SubmitFeedbackResponse"];
        }
      }
      class mJ extends R {
        constructor(e) {
          super(), this.token = "", this.remotesText = "", this.commitsText = "", this.claimantCompanyName = "", this.claimantContactEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mJ, e, t);
        }
        static $() {
          return ["SubmitRepositoryProtectionClaimRequest|1 token 9|2 remotes_text 9|3 commits_text 9|4 claimant_company_name 9|5 claimant_contact_email 9"];
        }
      }
      class hJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SubmitRepositoryProtectionClaimResponse"];
        }
      }
      class fJ extends R {
        constructor(e) {
          super(), this.id = "", n.proto3.util.initPartial(e, this);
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
          return ["ActivateRepositoryProtectionInviteRequest|1 id 9"];
        }
      }
      class gJ extends R {
        constructor(e) {
          super(), this.activated = 0, n.proto3.util.initPartial(e, this);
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
          return ["ActivateRepositoryProtectionInviteResponse|1 activated 5"];
        }
      }
      class yJ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamBugbotSettingsRequest|1 team_id 5"];
        }
      }
      class wJ extends R {
        constructor(e) {
          super(), this.githubUsername = "", this.firstReviewTimestamp = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["BugbotLicenseUsage|1 github_username 9|2 first_review_timestamp 3|3 github_user_node_id 9?"];
        }
      }
      class vJ extends R {
        constructor(e) {
          super(), this.bugbotLicensesHardLimit = 0, this.bugbotPlanEnabled = !1, this.allowlist = [], this.currentCycleUniqueUsers = 0, this.bugbotLicenseCount = 0, this.allowlistConfig = Jt.UNSPECIFIED, this.bugbotWasEnabledInThisBillingCycle = !1, this.licenseUsage = [], this.bugbotUsageTier = Dt.UNSPECIFIED, this.bugbotGloballyDisabled = !1, this.mcpServerNames = [], this.bugbotBillingMode = qt.UNSPECIFIED, this.bugbotUsageBasedOnEnable = !1, this.canMigrateToUsageBased = !1, this.seatLicenseCount = 0, this.bugbotMigrationCreditAlreadyGranted = !1, this.isIncrementalReviewEnabled = !1, this.mergedPrScanOptedOut = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamBugbotSettingsResponse|1 bugbot_licenses_hard_limit 5|2 bugbot_plan_enabled 8|3 allowlist 9*|4 current_cycle_unique_users 5|5 bugbot_license_count 5|6 allowlist_config #0|7 bugbot_was_enabled_in_this_billing_cycle 8|8 license_usage #1*|9 bugbot_usage_tier #2|10 bugbot_globally_disabled 8|11 mcp_server_names 9*|12 bugbot_billing_mode #3|13 bugbot_usage_based_on_enable 8|14 can_migrate_to_usage_based 8|15 seat_license_count 5|16 bugbot_migration_credit_already_granted 8|17 is_incremental_review_enabled 8|18 merged_pr_scan_opted_out 8", Jt, wJ, Dt, qt];
        }
      }
      class _J extends R {
        constructor(e) {
          super(), this.teamId = 0, this.allowlist = [], this.mcpServerNames = [], n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamBugbotSettingsRequest|1 team_id 5|2 bugbot_licenses_hard_limit 5?|3 bugbot_plan_enabled 8?|4 allowlist 9*|5 allowlist_config #0?|6 bugbot_globally_disabled 8?|7 mcp_server_names 9*|8 is_incremental_review_enabled 8?|9 merged_pr_scan_opt_out 8?|10 apply_onboarding_high_effort_learning_defaults 8?", Jt];
        }
      }
      class bJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamBugbotSettingsResponse"];
        }
      }
      class SJ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["MigrateTeamBugbotToUsageBasedBillingRequest|1 team_id 5|2 keep_high_effort_default 8?"];
        }
      }
      class kJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["MigrateTeamBugbotToUsageBasedBillingResponse"];
        }
      }
      class xJ extends R {
        constructor(e) {
          super(), this.values = {}, n.proto3.util.initPartial(e, this);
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
          return ["TeamCustomerTelemetryDestinationHeaders|1 values 9,9"];
        }
      }
      class EJ extends R {
        constructor(e) {
          super(), this.ids = [], n.proto3.util.initPartial(e, this);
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
          return ["TeamCustomerTelemetryDestinationFamilyList|1 ids 9*"];
        }
      }
      class IJ extends R {
        constructor(e) {
          super(), this.id = "", this.displayName = "", this.description = "", this.metrics = !1, this.logs = !1, this.requiresExplicitEnable = !1, n.proto3.util.initPartial(e, this);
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
          return ["TeamCustomerTelemetryDestinationFamily|1 id 9|2 display_name 9|3 description 9|4 metrics 8|5 logs 8|6 requires_explicit_enable 8"];
        }
      }
      class TJ extends R {
        constructor(e) {
          super(), this.id = "", this.kind = ur.UNSPECIFIED, this.endpointUrl = "", this.enabled = !1, this.metricsEnabled = !1, this.logsEnabled = !1, this.hasCredentials = !1, this.activatedAtEpochMillis = n.protoInt64.zero, this.createdAtEpochMillis = n.protoInt64.zero, this.updatedAtEpochMillis = n.protoInt64.zero, this.credentialHeaderNames = [], this.disabledFamilies = [], this.enabledFamilies = [], this.autoEnableNewFamilies = !1, this.contentPromptsEnabled = !1, this.contentResponsesEnabled = !1, this.contentToolIoEnabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["TeamCustomerTelemetryDestination|1 id 9|2 kind #0|3 endpoint_url 9|4 enabled 8|5 metrics_enabled 8|6 logs_enabled 8|7 has_credentials 8|8 activated_at_epoch_millis 3|9 created_at_epoch_millis 3|10 updated_at_epoch_millis 3|11 credential_header_names 9*|12 disabled_families 9*|13 enabled_families 9*|14 auto_enable_new_families 8|15 content_prompts_enabled 8|16 content_responses_enabled 8|17 content_tool_io_enabled 8", ur];
        }
      }
      class CJ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamCustomerTelemetryDestinationsRequest|1 team_id 5"];
        }
      }
      class PJ extends R {
        constructor(e) {
          super(), this.destinations = [], this.availableFamilies = [], n.proto3.util.initPartial(e, this);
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
          return ["GetTeamCustomerTelemetryDestinationsResponse|1 destinations #0*|2 available_families #1*", TJ, IJ];
        }
      }
      class AJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.endpointUrl = "", this.metricsEnabled = !1, this.logsEnabled = !1, this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["CreateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 metrics_enabled 8|5 logs_enabled 8|6 enabled 8|7 disabled_families #1?|8 enabled_families #1?|9 auto_enable_new_families 8?|10 content_prompts_enabled 8?|11 content_responses_enabled 8?|12 content_tool_io_enabled 8?", xJ, EJ];
        }
      }
      class RJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CreateTeamCustomerTelemetryDestinationResponse|1 destination #0", TJ];
        }
      }
      class MJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.destinationId = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9|3 endpoint_url 9?|4 headers #0?|5 metrics_enabled 8?|6 logs_enabled 8?|7 enabled 8?|8 disabled_families #1?|9 enabled_families #1?|10 auto_enable_new_families 8?|11 content_prompts_enabled 8?|12 content_responses_enabled 8?|13 content_tool_io_enabled 8?", xJ, EJ];
        }
      }
      class JJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamCustomerTelemetryDestinationResponse|1 destination #0", TJ];
        }
      }
      class OJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.destinationId = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9"];
        }
      }
      class BJ extends R {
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
          return ["DeleteTeamCustomerTelemetryDestinationResponse"];
        }
      }
      class DJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.endpointUrl = "", this.signal = dr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["TestTeamCustomerTelemetryDestinationConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 signal #1", xJ, dr];
        }
      }
      class qJ extends R {
        constructor(e) {
          super(), this.ok = !1, this.outcome = pr.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qJ, e, t);
        }
        static $() {
          return ["TestTeamCustomerTelemetryDestinationConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9", pr];
        }
      }
      class NJ extends R {
        constructor(e) {
          super(), this.bucketStartEpochMillis = n.protoInt64.zero, this.exported = n.protoInt64.zero, this.failed = n.protoInt64.zero, this.dropped = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["TeamCustomerTelemetryDestinationHealthBucket|1 bucket_start_epoch_millis 3|2 exported 3|3 failed 3|4 dropped 3"];
        }
      }
      class FJ extends R {
        constructor(e) {
          super(), this.atEpochMillis = n.protoInt64.zero, this.errorClass = "", this.signal = "", n.proto3.util.initPartial(e, this);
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
          return ["TeamCustomerTelemetryDestinationRecentError|1 at_epoch_millis 3|2 error_class 9|3 status_code 5?|4 signal 9"];
        }
      }
      class UJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.destinationId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetTeamCustomerTelemetryDestinationHealthRequest|1 team_id 5|2 destination_id 9"];
        }
      }
      class LJ extends R {
        constructor(e) {
          super(), this.status = mr.UNSPECIFIED, this.buckets = [], this.lastErrorClass = "", this.queueDepth = n.protoInt64.zero, this.breakerState = "", this.oldestBatchAgeMs = n.protoInt64.zero, this.recentErrors = [], n.proto3.util.initPartial(e, this);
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
          return ["GetTeamCustomerTelemetryDestinationHealthResponse|1 status #0|2 buckets #1*|3 last_success_at_epoch_millis 3?|4 last_error_at_epoch_millis 3?|5 last_error_class 9|6 last_error_status 5?|7 queue_depth 3|8 breaker_state 9|9 oldest_batch_age_ms 3|10 recent_errors #2*", mr, NJ, FJ];
        }
      }
      class $J extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5"];
        }
      }
      class jJ extends R {
        constructor(e) {
          super(), this.enabled = !1, this.available = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8|2 available 8"];
        }
      }
      class GJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5|2 enabled 8"];
        }
      }
      class zJ extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8"];
        }
      }
      class WJ extends R {
        constructor(e) {
          super(), this.values = {}, n.proto3.util.initPartial(e, this);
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
          return ["InferenceHookHeaders|1 values 9,9"];
        }
      }
      class HJ extends R {
        constructor(e) {
          super(), this.surfaces = [], n.proto3.util.initPartial(e, this);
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
          return ["InferenceHookSurfaceList|1 surfaces #0*", fr];
        }
      }
      class KJ extends R {
        constructor(e) {
          super(), this.enforceVerdicts = !1, this.mode = hr.UNSPECIFIED, this.endpointUrl = "", this.headerNames = [], this.hasHeaderValues = !1, this.hasSigningSecret = !1, this.verdictTimeoutMs = 0, this.rolloutPercent = 0, this.enabledSurfaces = [], this.blockedMessageEnabled = !1, this.configVersion = n.protoInt64.zero, this.createdAtEpochMillis = n.protoInt64.zero, this.updatedAtEpochMillis = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["TeamInferenceHookConfig|1 enforce_verdicts 8|2 mode #0|3 endpoint_url 9|4 header_names 9*|5 has_header_values 8|6 has_signing_secret 8|7 signing_secret_created_at_epoch_millis 3?|8 verdict_timeout_ms 5|9 rollout_percent 5|10 enabled_surfaces #1*|11 blocked_message_enabled 8|12 blocked_message 9?|13 config_version 3|14 breaker_tripped_at_epoch_millis 3?|15 created_at_epoch_millis 3|16 updated_at_epoch_millis 3", hr, fr];
        }
      }
      class VJ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamInferenceHookConfigRequest|1 team_id 5"];
        }
      }
      class YJ extends R {
        constructor(e) {
          super(), this.availableSurfaces = [], this.effectiveMode = hr.UNSPECIFIED, this.sourceIpRanges = [], this.defaultBlockedMessage = "", n.proto3.util.initPartial(e, this);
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
          return ["GetTeamInferenceHookConfigResponse|1 config #0|2 available_surfaces #1*|3 effective_mode #2|4 source_ip_ranges 9*|5 default_blocked_message 9|6 available 8?", KJ, fr, hr];
        }
      }
      class QJ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamInferenceHookConfigRequest|1 team_id 5|2 enforce_verdicts 8?|3 mode #0?|4 endpoint_url 9?|5 headers #1|6 verdict_timeout_ms 5?|7 rollout_percent 5?|8 enabled_surfaces #2|9 blocked_message_enabled 8?|10 blocked_message 9?|11 expected_config_version 3?", hr, WJ, HJ];
        }
      }
      class XJ extends R {
        constructor(e) {
          super(), this.effectiveMode = hr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamInferenceHookConfigResponse|1 config #0|2 effective_mode #1|3 signing_secret 9?", KJ, hr];
        }
      }
      class ZJ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["RotateTeamInferenceHookSigningSecretRequest|1 team_id 5"];
        }
      }
      class eO extends R {
        constructor(e) {
          super(), this.signingSecret = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eO, e, t);
        }
        static $() {
          return ["RotateTeamInferenceHookSigningSecretResponse|1 config #0|2 signing_secret 9", KJ];
        }
      }
      class tO extends R {
        constructor(e) {
          super(), this.atEpochMillis = n.protoInt64.zero, this.kind = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tO, e, t);
        }
        static $() {
          return ["InferenceHookRecentError|1 at_epoch_millis 3|2 kind 9|3 message 9|4 status_code 5?"];
        }
      }
      class rO extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rO, e, t);
        }
        static $() {
          return ["GetTeamInferenceHookHealthRequest|1 team_id 5"];
        }
      }
      class nO extends R {
        constructor(e) {
          super(), this.status = gr.UNSPECIFIED, this.failuresPerMinute = 0, this.recentErrors = [], this.verdictsLast24h = n.protoInt64.zero, this.allowedUninspectedLast24h = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nO, e, t);
        }
        static $() {
          return ["GetTeamInferenceHookHealthResponse|1 status #0|2 failures_per_minute 1|3 block_rate 1?|4 breaker_tripped_at_epoch_millis 3?|5 recent_errors #1*|6 verdict_latency_p50_ms 3?|7 verdict_latency_p95_ms 3?|8 verdicts_last_24h 3|9 allowed_uninspected_last_24h 3", gr, tO];
        }
      }
      class sO extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sO, e, t);
        }
        static $() {
          return ["ResetTeamInferenceHookBreakerRequest|1 team_id 5"];
        }
      }
      class oO extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oO, e, t);
        }
        static $() {
          return ["ResetTeamInferenceHookBreakerResponse|1 config #0", KJ];
        }
      }
      class iO extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iO, e, t);
        }
        static $() {
          return ["GetBugbotMergedPrScanSummaryRequest|1 team_id 5"];
        }
      }