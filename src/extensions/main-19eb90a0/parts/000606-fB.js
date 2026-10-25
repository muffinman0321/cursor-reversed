class fB extends T {
        constructor(e) {
          super(), this.githubUsername = "", this.firstReviewTimestamp = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fB, e, t);
        }
        static $() {
          return ["BugbotLicenseUsage|1 github_username 9|2 first_review_timestamp 3|3 github_user_node_id 9?"];
        }
      }
      class gB extends T {
        constructor(e) {
          super(), this.bugbotLicensesHardLimit = 0, this.bugbotPlanEnabled = !1, this.allowlist = [], this.currentCycleUniqueUsers = 0, this.bugbotLicenseCount = 0, this.allowlistConfig = At.UNSPECIFIED, this.bugbotWasEnabledInThisBillingCycle = !1, this.licenseUsage = [], this.bugbotUsageTier = Bt.UNSPECIFIED, this.bugbotGloballyDisabled = !1, this.mcpServerNames = [], this.bugbotBillingMode = Mt.UNSPECIFIED, this.bugbotUsageBasedOnEnable = !1, this.canMigrateToUsageBased = !1, this.seatLicenseCount = 0, this.bugbotMigrationCreditAlreadyGranted = !1, this.isIncrementalReviewEnabled = !1, this.mergedPrScanOptedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gB, e, t);
        }
        static $() {
          return ["GetTeamBugbotSettingsResponse|1 bugbot_licenses_hard_limit 5|2 bugbot_plan_enabled 8|3 allowlist 9*|4 current_cycle_unique_users 5|5 bugbot_license_count 5|6 allowlist_config #0|7 bugbot_was_enabled_in_this_billing_cycle 8|8 license_usage #1*|9 bugbot_usage_tier #2|10 bugbot_globally_disabled 8|11 mcp_server_names 9*|12 bugbot_billing_mode #3|13 bugbot_usage_based_on_enable 8|14 can_migrate_to_usage_based 8|15 seat_license_count 5|16 bugbot_migration_credit_already_granted 8|17 is_incremental_review_enabled 8|18 merged_pr_scan_opted_out 8", At, fB, Bt, Mt];
        }
      }
      class yB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.allowlist = [], this.mcpServerNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yB, e, t);
        }
        static $() {
          return ["UpdateTeamBugbotSettingsRequest|1 team_id 5|2 bugbot_licenses_hard_limit 5?|3 bugbot_plan_enabled 8?|4 allowlist 9*|5 allowlist_config #0?|6 bugbot_globally_disabled 8?|7 mcp_server_names 9*|8 is_incremental_review_enabled 8?|9 merged_pr_scan_opt_out 8?|10 apply_onboarding_high_effort_learning_defaults 8?", At];
        }
      }
      class wB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wB, e, t);
        }
        static $() {
          return ["UpdateTeamBugbotSettingsResponse"];
        }
      }
      class vB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vB, e, t);
        }
        static $() {
          return ["MigrateTeamBugbotToUsageBasedBillingRequest|1 team_id 5|2 keep_high_effort_default 8?"];
        }
      }
      class _B extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_B, e, t);
        }
        static $() {
          return ["MigrateTeamBugbotToUsageBasedBillingResponse"];
        }
      }
      class bB extends T {
        constructor(e) {
          super(), this.values = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bB, e, t);
        }
        static $() {
          return ["TeamCustomerTelemetryDestinationHeaders|1 values 9,9"];
        }
      }
      class SB extends T {
        constructor(e) {
          super(), this.ids = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SB, e, t);
        }
        static $() {
          return ["TeamCustomerTelemetryDestinationFamilyList|1 ids 9*"];
        }
      }
      class kB extends T {
        constructor(e) {
          super(), this.id = "", this.displayName = "", this.description = "", this.metrics = !1, this.logs = !1, this.requiresExplicitEnable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kB, e, t);
        }
        static $() {
          return ["TeamCustomerTelemetryDestinationFamily|1 id 9|2 display_name 9|3 description 9|4 metrics 8|5 logs 8|6 requires_explicit_enable 8"];
        }
      }
      class IB extends T {
        constructor(e) {
          super(), this.id = "", this.kind = ar.UNSPECIFIED, this.endpointUrl = "", this.enabled = !1, this.metricsEnabled = !1, this.logsEnabled = !1, this.hasCredentials = !1, this.activatedAtEpochMillis = n.protoInt64.zero, this.createdAtEpochMillis = n.protoInt64.zero, this.updatedAtEpochMillis = n.protoInt64.zero, this.credentialHeaderNames = [], this.disabledFamilies = [], this.enabledFamilies = [], this.autoEnableNewFamilies = !1, this.contentPromptsEnabled = !1, this.contentResponsesEnabled = !1, this.contentToolIoEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IB, e, t);
        }
        static $() {
          return ["TeamCustomerTelemetryDestination|1 id 9|2 kind #0|3 endpoint_url 9|4 enabled 8|5 metrics_enabled 8|6 logs_enabled 8|7 has_credentials 8|8 activated_at_epoch_millis 3|9 created_at_epoch_millis 3|10 updated_at_epoch_millis 3|11 credential_header_names 9*|12 disabled_families 9*|13 enabled_families 9*|14 auto_enable_new_families 8|15 content_prompts_enabled 8|16 content_responses_enabled 8|17 content_tool_io_enabled 8", ar];
        }
      }
      class xB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xB, e, t);
        }
        static $() {
          return ["GetTeamCustomerTelemetryDestinationsRequest|1 team_id 5"];
        }
      }
      class EB extends T {
        constructor(e) {
          super(), this.destinations = [], this.availableFamilies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EB, e, t);
        }
        static $() {
          return ["GetTeamCustomerTelemetryDestinationsResponse|1 destinations #0*|2 available_families #1*", IB, kB];
        }
      }
      class CB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.endpointUrl = "", this.metricsEnabled = !1, this.logsEnabled = !1, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CB, e, t);
        }
        static $() {
          return ["CreateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 metrics_enabled 8|5 logs_enabled 8|6 enabled 8|7 disabled_families #1?|8 enabled_families #1?|9 auto_enable_new_families 8?|10 content_prompts_enabled 8?|11 content_responses_enabled 8?|12 content_tool_io_enabled 8?", bB, SB];
        }
      }
      class TB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TB, e, t);
        }
        static $() {
          return ["CreateTeamCustomerTelemetryDestinationResponse|1 destination #0", IB];
        }
      }
      class PB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.destinationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PB, e, t);
        }
        static $() {
          return ["UpdateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9|3 endpoint_url 9?|4 headers #0?|5 metrics_enabled 8?|6 logs_enabled 8?|7 enabled 8?|8 disabled_families #1?|9 enabled_families #1?|10 auto_enable_new_families 8?|11 content_prompts_enabled 8?|12 content_responses_enabled 8?|13 content_tool_io_enabled 8?", bB, SB];
        }
      }
      class AB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AB, e, t);
        }
        static $() {
          return ["UpdateTeamCustomerTelemetryDestinationResponse|1 destination #0", IB];
        }
      }
      class JB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.destinationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JB, e, t);
        }
        static $() {
          return ["DeleteTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9"];
        }
      }
      class RB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RB, e, t);
        }
        static $() {
          return ["DeleteTeamCustomerTelemetryDestinationResponse"];
        }
      }
      class BB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.endpointUrl = "", this.signal = cr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BB, e, t);
        }
        static $() {
          return ["TestTeamCustomerTelemetryDestinationConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 signal #1", bB, cr];
        }
      }
      class MB extends T {
        constructor(e) {
          super(), this.ok = !1, this.outcome = lr.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MB, e, t);
        }
        static $() {
          return ["TestTeamCustomerTelemetryDestinationConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9", lr];
        }
      }
      class qB extends T {
        constructor(e) {
          super(), this.bucketStartEpochMillis = n.protoInt64.zero, this.exported = n.protoInt64.zero, this.failed = n.protoInt64.zero, this.dropped = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qB, e, t);
        }
        static $() {
          return ["TeamCustomerTelemetryDestinationHealthBucket|1 bucket_start_epoch_millis 3|2 exported 3|3 failed 3|4 dropped 3"];
        }
      }
      class OB extends T {
        constructor(e) {
          super(), this.atEpochMillis = n.protoInt64.zero, this.errorClass = "", this.signal = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OB, e, t);
        }
        static $() {
          return ["TeamCustomerTelemetryDestinationRecentError|1 at_epoch_millis 3|2 error_class 9|3 status_code 5?|4 signal 9"];
        }
      }
      class DB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.destinationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DB, e, t);
        }
        static $() {
          return ["GetTeamCustomerTelemetryDestinationHealthRequest|1 team_id 5|2 destination_id 9"];
        }
      }
      class NB extends T {
        constructor(e) {
          super(), this.status = ur.UNSPECIFIED, this.buckets = [], this.lastErrorClass = "", this.queueDepth = n.protoInt64.zero, this.breakerState = "", this.oldestBatchAgeMs = n.protoInt64.zero, this.recentErrors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NB, e, t);
        }
        static $() {
          return ["GetTeamCustomerTelemetryDestinationHealthResponse|1 status #0|2 buckets #1*|3 last_success_at_epoch_millis 3?|4 last_error_at_epoch_millis 3?|5 last_error_class 9|6 last_error_status 5?|7 queue_depth 3|8 breaker_state 9|9 oldest_batch_age_ms 3|10 recent_errors #2*", ur, qB, OB];
        }
      }
      class UB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UB, e, t);
        }
        static $() {
          return ["GetTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5"];
        }
      }
      class FB extends T {
        constructor(e) {
          super(), this.enabled = !1, this.available = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FB, e, t);
        }
        static $() {
          return ["GetTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8|2 available 8"];
        }
      }
      class $B extends T {
        constructor(e) {
          super(), this.teamId = 0, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($B, e, t);
        }
        static $() {
          return ["UpdateTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5|2 enabled 8"];
        }
      }
      class LB extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LB, e, t);
        }
        static $() {
          return ["UpdateTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8"];
        }
      }
      class jB extends T {
        constructor(e) {
          super(), this.values = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jB, e, t);
        }
        static $() {
          return ["InferenceHookHeaders|1 values 9,9"];
        }
      }
      class GB extends T {
        constructor(e) {
          super(), this.surfaces = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GB, e, t);
        }
        static $() {
          return ["InferenceHookSurfaceList|1 surfaces #0*", pr];
        }
      }
      class zB extends T {
        constructor(e) {
          super(), this.enforceVerdicts = !1, this.mode = dr.UNSPECIFIED, this.endpointUrl = "", this.headerNames = [], this.hasHeaderValues = !1, this.hasSigningSecret = !1, this.verdictTimeoutMs = 0, this.rolloutPercent = 0, this.enabledSurfaces = [], this.blockedMessageEnabled = !1, this.configVersion = n.protoInt64.zero, this.createdAtEpochMillis = n.protoInt64.zero, this.updatedAtEpochMillis = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zB, e, t);
        }
        static $() {
          return ["TeamInferenceHookConfig|1 enforce_verdicts 8|2 mode #0|3 endpoint_url 9|4 header_names 9*|5 has_header_values 8|6 has_signing_secret 8|7 signing_secret_created_at_epoch_millis 3?|8 verdict_timeout_ms 5|9 rollout_percent 5|10 enabled_surfaces #1*|11 blocked_message_enabled 8|12 blocked_message 9?|13 config_version 3|14 breaker_tripped_at_epoch_millis 3?|15 created_at_epoch_millis 3|16 updated_at_epoch_millis 3", dr, pr];
        }
      }
      class HB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HB, e, t);
        }
        static $() {
          return ["GetTeamInferenceHookConfigRequest|1 team_id 5"];
        }
      }
      class WB extends T {
        constructor(e) {
          super(), this.availableSurfaces = [], this.effectiveMode = dr.UNSPECIFIED, this.sourceIpRanges = [], this.defaultBlockedMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WB, e, t);
        }
        static $() {
          return ["GetTeamInferenceHookConfigResponse|1 config #0|2 available_surfaces #1*|3 effective_mode #2|4 source_ip_ranges 9*|5 default_blocked_message 9|6 available 8?", zB, pr, dr];
        }
      }
      class KB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KB, e, t);
        }
        static $() {
          return ["UpdateTeamInferenceHookConfigRequest|1 team_id 5|2 enforce_verdicts 8?|3 mode #0?|4 endpoint_url 9?|5 headers #1|6 verdict_timeout_ms 5?|7 rollout_percent 5?|8 enabled_surfaces #2|9 blocked_message_enabled 8?|10 blocked_message 9?|11 expected_config_version 3?", dr, jB, GB];
        }
      }
      class VB extends T {
        constructor(e) {
          super(), this.effectiveMode = dr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VB, e, t);
        }
        static $() {
          return ["UpdateTeamInferenceHookConfigResponse|1 config #0|2 effective_mode #1|3 signing_secret 9?", zB, dr];
        }
      }
      class YB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YB, e, t);
        }
        static $() {
          return ["RotateTeamInferenceHookSigningSecretRequest|1 team_id 5"];
        }
      }
      class ZB extends T {
        constructor(e) {
          super(), this.signingSecret = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZB, e, t);
        }
        static $() {
          return ["RotateTeamInferenceHookSigningSecretResponse|1 config #0|2 signing_secret 9", zB];
        }
      }
      class QB extends T {
        constructor(e) {
          super(), this.atEpochMillis = n.protoInt64.zero, this.kind = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QB, e, t);
        }
        static $() {
          return ["InferenceHookRecentError|1 at_epoch_millis 3|2 kind 9|3 message 9|4 status_code 5?"];
        }
      }
      class XB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XB, e, t);
        }
        static $() {
          return ["GetTeamInferenceHookHealthRequest|1 team_id 5"];
        }
      }
      class eM extends T {
        constructor(e) {
          super(), this.status = mr.UNSPECIFIED, this.failuresPerMinute = 0, this.recentErrors = [], this.verdictsLast24h = n.protoInt64.zero, this.allowedUninspectedLast24h = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamInferenceHookHealthResponse|1 status #0|2 failures_per_minute 1|3 block_rate 1?|4 breaker_tripped_at_epoch_millis 3?|5 recent_errors #1*|6 verdict_latency_p50_ms 3?|7 verdict_latency_p95_ms 3?|8 verdicts_last_24h 3|9 allowed_uninspected_last_24h 3", mr, QB];
        }
      }
      class tM extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["ResetTeamInferenceHookBreakerRequest|1 team_id 5"];
        }
      }
      class rM extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ResetTeamInferenceHookBreakerResponse|1 config #0", zB];
        }
      }
      class nM extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotMergedPrScanSummaryRequest|1 team_id 5"];
        }
      }
      class sM extends T {
        constructor(e) {
          super(), this.hasScan = !1, this.scannedAtEpochMillis = n.protoInt64.zero, this.windowDays = 0, this.prsSampled = 0, this.prsWithFindings = 0, this.bugsFound = 0, this.findings = [], this.totalMergedPrs = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotMergedPrScanSummaryResponse|1 has_scan 8|2 scanned_at_epoch_millis 3|3 window_days 5|4 prs_sampled 5|5 prs_with_findings 5|6 bugs_found 5|7 findings #0*|8 total_merged_prs 5", oM];
        }
      }
      class oM extends T {
        constructor(e) {
          super(), this.description = "", this.severity = "", this.category = "", this.repoOwner = "", this.repoName = "", this.prNumber = 0, this.prUrl = "", this.file = "", this.startLine = 0, this.endLine = 0, this.codeLines = [], this.installationId = "", this.repoNodeId = "", this.prMergedAtEpochMillis = n.protoInt64.zero, this.prTitle = "", this.diffHunk = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotMergedPrScanSummaryResponse.Finding|1 description 9|2 severity 9|3 category 9|4 repo_owner 9|5 repo_name 9|6 pr_number 5|7 pr_url 9|8 file 9|9 start_line 5|10 end_line 5|11 code_lines 9*|12 installation_id 9|13 repo_node_id 9|14 pr_merged_at_epoch_millis 3|15 pr_title 9|16 diff_hunk 9"];
        }
      }
      class iM extends T {
        constructor(e) {
          super(), this.content = "", this.sortOrder = 0, n.proto3.util.initPartial(e, this);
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
          return ["BugbotModePrompt|1 content 9|2 sort_order 5"];
        }
      }
      class aM extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotModeRequest"];
        }
      }
      class cM extends T {
        constructor(e) {
          super(), this.mode = hr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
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
          return ["GetBugbotModeResponse|1 mode #0|2 prompts #1*", hr, iM];
        }
      }
      class lM extends T {
        constructor(e) {
          super(), this.mode = hr.UNSPECIFIED, this.prompts = [], n.proto3.util.initPartial(e, this);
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
          return ["UpdateBugbotModeRequest|1 mode #0|2 prompts #1*|4 team_id 5?", hr, iM];
        }
      }