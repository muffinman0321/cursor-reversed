class sT extends R {
        constructor(e) {
          super(), this.enabled = !1, this.bugbotWasEnabledInThisBillingCycle = !1, this.bugbotUsageTier = Dt.UNSPECIFIED, this.bugbotBillingMode = qt.UNSPECIFIED, this.canMigrateToUsageBased = !1, this.seatLicenseCount = 0, this.bugbotUsageBasedOnEnable = !1, this.bugbotMigrationCreditAlreadyGranted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sT, e, t);
        }
        static $() {
          return ["GetBugBotProUserSettingsResponse|1 enabled 8|2 bugbot_was_enabled_in_this_billing_cycle 8|3 bugbot_usage_tier #0|4 bugbot_billing_mode #1|5 can_migrate_to_usage_based 8|6 seat_license_count 5|7 bugbot_usage_based_on_enable 8|8 bugbot_migration_credit_already_granted 8", Dt, qt];
        }
      }
      class oT extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oT, e, t);
        }
        static $() {
          return ["UpdateBugBotProUserSettingsRequest|1 enabled 8"];
        }
      }
      class iT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iT, e, t);
        }
        static $() {
          return ["UpdateBugBotProUserSettingsResponse"];
        }
      }
      class aT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aT, e, t);
        }
        static $() {
          return ["MigrateBugBotProUserToUsageBasedBillingRequest|1 keep_high_effort_default 8?"];
        }
      }
      class cT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cT, e, t);
        }
        static $() {
          return ["MigrateBugBotProUserToUsageBasedBillingResponse"];
        }
      }
      class lT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lT, e, t);
        }
        static $() {
          return ["GetGlassEarlyPreviewEnrollmentRequest"];
        }
      }
      class uT extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uT, e, t);
        }
        static $() {
          return ["GetGlassEarlyPreviewEnrollmentResponse|1 enabled 8|2 enterprise_glass_self_enroll_eligible 8?|3 glass_access_granted 8?"];
        }
      }
      class dT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dT, e, t);
        }
        static $() {
          return ["EnrollInGlassEarlyPreviewRequest"];
        }
      }
      class pT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pT, e, t);
        }
        static $() {
          return ["EnrollInGlassEarlyPreviewResponse"];
        }
      }
      class mT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mT, e, t);
        }
        static $() {
          return ["UnenrollFromGlassEarlyPreviewRequest"];
        }
      }
      class hT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hT, e, t);
        }
        static $() {
          return ["UnenrollFromGlassEarlyPreviewResponse"];
        }
      }
      class fT extends R {
        constructor(e) {
          super(), this.bugId = "", this.event = gT.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fT, e, t);
        }
        static $() {
          return ["RecordBugbotDeeplinkEventRequest|1 bug_id 9|2 event #0|3 comment_id 9?", gT];
        }
      }
      var gT = (0, i.QT)(n.proto3, A, "RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [[0, "UNSPECIFIED"], [1, "CLICKED"], [2, "HANDLED_DIALOG_SHOWN"], [3, "HANDLED_CHAT_CREATED"], [4, "ERROR"], [5, "HANDLED_FIX_IN_WEB"]], 1);
      class yT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yT, e, t);
        }
        static $() {
          return ["RecordBugbotDeeplinkEventResponse"];
        }
      }
      class wT extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wT, e, t);
        }
        static $() {
          return ["GetFilteredUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?|5 model_id 9?|6 page 5?|7 page_size 5?|8 service_account_id 9?|9 cloud_agent_id 9?|10 automation_id 9?|11 automation_managed_type 9?|12 client_type 9?"];
        }
      }
      class vT extends R {
        constructor(e) {
          super(), this.usageEvents = [], this.totalUsageEventsCount = 0, this.usageEventsDisplay = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vT, e, t);
        }
        static $() {
          return ["GetFilteredUsageEventsResponse|1 usage_events #0*|2 total_usage_events_count 5|3 usage_events_display #1*", d.aq, d.GF];
        }
      }
      class _T extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_T, e, t);
        }
        static $() {
          return ["GetAggregatedUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?"];
        }
      }
      class bT extends R {
        constructor(e) {
          super(), this.aggregations = [], this.totalInputTokens = n.protoInt64.zero, this.totalOutputTokens = n.protoInt64.zero, this.totalCacheWriteTokens = n.protoInt64.zero, this.totalCacheReadTokens = n.protoInt64.zero, this.totalCostCents = 0, this.percentOfBurstUsed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bT, e, t);
        }
        static $() {
          return ["GetAggregatedUsageEventsResponse|1 aggregations #0*|2 total_input_tokens 3|3 total_output_tokens 3|4 total_cache_write_tokens 3|5 total_cache_read_tokens 3|6 total_cost_cents 1|7 percent_of_burst_used 1|8 total_request_cost 1?", ST];
        }
      }
      class ST extends R {
        constructor(e) {
          super(), this.modelIntent = "", this.inputTokens = n.protoInt64.zero, this.outputTokens = n.protoInt64.zero, this.cacheWriteTokens = n.protoInt64.zero, this.cacheReadTokens = n.protoInt64.zero, this.totalCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ST().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ST().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ST().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ST, e, t);
        }
        static $() {
          return ["GetAggregatedUsageEventsResponse.ModelUsageAggregation|1 model_intent 9|2 input_tokens 3|3 output_tokens 3|4 cache_write_tokens 3|5 cache_read_tokens 3|6 total_cents 1|7 request_cost 1?|8 tier 5?"];
        }
      }
      class kT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kT, e, t);
        }
        static $() {
          return ["GetAuditLogsRequest|1 team_id 5?|2 start_date 3?|3 end_date 3?|4 event_type 9?|5 search 9?|6 page 5?|7 page_size 5?|8 application_type 9?"];
        }
      }
      class xT extends R {
        constructor(e) {
          super(), this.events = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xT, e, t);
        }
        static $() {
          return ["GetAuditLogsResponse|1 events #0*|2 total_count 5", MT];
        }
      }
      class ET extends R {
        constructor(e) {
          super(), this.taskHandle = "", this.createdAtMs = n.protoInt64.zero, this.sizeBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ET().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ET().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ET().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ET, e, t);
        }
        static $() {
          return ["TeamDataExportArchive|1 task_handle 9|2 created_at_ms 3|3 size_bytes 3"];
        }
      }
      class IT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IT, e, t);
        }
        static $() {
          return ["ListTeamDataExportsRequest|1 team_id 5?"];
        }
      }
      class TT extends R {
        constructor(e) {
          super(), this.archives = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TT, e, t);
        }
        static $() {
          return ["ListTeamDataExportsResponse|1 archives #0*", ET];
        }
      }
      class CT extends R {
        constructor(e) {
          super(), this.taskHandle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CT, e, t);
        }
        static $() {
          return ["CreateTeamDataExportDownloadUrlRequest|1 team_id 5?|2 task_handle 9"];
        }
      }
      class PT extends R {
        constructor(e) {
          super(), this.url = "", this.expiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PT, e, t);
        }
        static $() {
          return ["CreateTeamDataExportDownloadUrlResponse|1 url 9|2 expires_at_ms 3"];
        }
      }
      class AT extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AT, e, t);
        }
        static $() {
          return ["GetOrganizationAuditLogsRequest|1 organization_id 9|2 team_id 5?|3 start_date 3?|4 end_date 3?|5 event_type 9?|6 search 9?|7 page 5?|8 page_size 5?|9 application_type 9?"];
        }
      }
      class RT extends R {
        constructor(e) {
          super(), this.events = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RT, e, t);
        }
        static $() {
          return ["GetOrganizationAuditLogsResponse|1 events #0*|2 total_count 5", MT];
        }
      }
      class MT extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.createdAt = "", this.eventId = "", this.timestamp = "", this.requestId = "", this.authId = "", this.ghostMode = !1, this.teamId = "", this.ipAddress = "", this.userEmail = "", this.eventType = "", this.eventData = "", this.orgId = "", this.applicationType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MT, e, t);
        }
        static $() {
          return ["AuditLogEvent|1 id 3|2 created_at 9|3 event_id 9|4 timestamp 9|5 request_id 9|6 auth_id 9|7 ghost_mode 8|8 team_id 9|9 ip_address 9|10 user_email 9|11 event_type 9|12 event_data 9|13 org_id 9|14 application_type 9"];
        }
      }
      class JT extends R {
        constructor(e) {
          super(), this.inviteCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JT, e, t);
        }
        static $() {
          return ["RevokeTeamInviteLinkRequest|1 invite_code 9"];
        }
      }
      class OT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OT, e, t);
        }
        static $() {
          return ["RevokeTeamInviteLinkResponse"];
        }
      }
      class BT extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BT, e, t);
        }
        static $() {
          return ["ListTeamInviteLinksRequest|1 team_id 5"];
        }
      }
      class DT extends R {
        constructor(e) {
          super(), this.inviteLink = "", this.validUntil = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DT, e, t);
        }
        static $() {
          return ["InviteLinkInfo|1 invite_link 9|2 valid_until 3"];
        }
      }
      class qT extends R {
        constructor(e) {
          super(), this.inviteLinks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qT, e, t);
        }
        static $() {
          return ["ListTeamInviteLinksResponse|1 invite_links #0*", DT];
        }
      }
      class NT extends R {
        constructor(e) {
          super(), this.inviteId = "", this.email = "", this.role = Ce.UNSPECIFIED, this.expiresAt = n.protoInt64.zero, this.purchaseState = Nt.UNSPECIFIED, this.canResend = !1, this.recipientJoined = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NT, e, t);
        }
        static $() {
          return ["TeamPendingInvite|1 invite_id 9|2 email 9|3 role #0|4 billing_tier #1?|5 invited_by_email 9?|6 created_at 3?|7 expires_at 3|8 purchase_state #2|9 purchase_attempt 5?|10 can_resend 8|11 recipient_joined 8|12 merged_seat_tier #3?", Ce, Pe, Nt, Ae];
        }
      }
      class FT extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FT, e, t);
        }
        static $() {
          return ["ListTeamPendingInvitesRequest|1 team_id 5"];
        }
      }
      class UT extends R {
        constructor(e) {
          super(), this.invites = [], this.membershipManaged = !1, this.truncated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UT, e, t);
        }
        static $() {
          return ["ListTeamPendingInvitesResponse|1 invites #0*|2 membership_managed 8|3 truncated 8", NT];
        }
      }
      class LT extends R {
        constructor(e) {
          super(), this.teamId = 0, this.inviteId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LT, e, t);
        }
        static $() {
          return ["RevokeTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
        }
      }
      class $T extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($T, e, t);
        }
        static $() {
          return ["RevokeTeamPendingInviteResponse"];
        }
      }
      class jT extends R {
        constructor(e) {
          super(), this.teamId = 0, this.inviteId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jT, e, t);
        }
        static $() {
          return ["ResendTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
        }
      }
      class GT extends R {
        constructor(e) {
          super(), this.expiresAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GT, e, t);
        }
        static $() {
          return ["ResendTeamPendingInviteResponse|1 expires_at 3"];
        }
      }
      class zT extends R {
        constructor(e) {
          super(), this.firstName = "", this.lastName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zT, e, t);
        }
        static $() {
          return ["UpdateUserNameRequest|1 first_name 9|2 last_name 9"];
        }
      }
      class WT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WT, e, t);
        }
        static $() {
          return ["UpdateUserNameResponse"];
        }
      }
      class HT extends R {
        constructor(e) {
          super(), this.contentType = "", this.bytes = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HT, e, t);
        }
        static $() {
          return ["UploadUserProfilePictureRequest|1 content_type 9|2 bytes 12"];
        }
      }
      class KT extends R {
        constructor(e) {
          super(), this.profilePictureUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KT, e, t);
        }
        static $() {
          return ["UploadUserProfilePictureResponse|1 profile_picture_url 9"];
        }
      }
      class VT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VT, e, t);
        }
        static $() {
          return ["UpdateUserProfilePictureRequest|1 profile_picture_url 9?"];
        }
      }
      class YT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YT, e, t);
        }
        static $() {
          return ["UpdateUserProfilePictureResponse|1 profile_picture_url 9?"];
        }
      }
      class QT extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QT, e, t);
        }
        static $() {
          return ["ListInvoicesRequest|1 team_id 5?|2 page 5?|3 page_size 5?|4 status 9?"];
        }
      }
      class XT extends R {
        constructor(e) {
          super(), this.invoiceId = "", this.date = n.protoInt64.zero, this.amountCents = 0, this.currency = "", this.status = "", this.hostedInvoiceUrl = "", this.refundAmount = 0, this.description = "", this.isMidMonthInvoice = !1, this.invoicePdfUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XT, e, t);
        }
        static $() {
          return ["InvoiceInfo|1 invoice_id 9|2 date 3|3 amount_cents 5|4 currency 9|5 status 9|6 hosted_invoice_url 9|7 refund_amount 5|8 description 9|9 is_mid_month_invoice 8|10 invoice_pdf_url 9"];
        }
      }
      class ZT extends R {
        constructor(e) {
          super(), this.invoices = [], this.total = 0, this.totalPages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZT, e, t);
        }
        static $() {
          return ["ListInvoicesResponse|1 invoices #0*|2 total 5|3 total_pages 5|4 has_more 8?", XT];
        }
      }
      class eC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eC, e, t);
        }
        static $() {
          return ["ListUnifiedInvoicesRequest|1 team_id 5?"];
        }
      }
      class tC extends R {
        constructor(e) {
          super(), this.invoiceId = "", this.invoiceReference = "", this.kind = Ft.UNSPECIFIED, this.status = Ut.UNSPECIFIED, this.source = Lt.UNSPECIFIED, this.issuedAtMs = n.protoInt64.zero, this.amountCents = n.protoInt64.zero, this.currency = "", this.description = "", this.pdfUrl = "", this.pdfAssetKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tC, e, t);
        }
        static $() {
          return ["UnifiedInvoice|1 invoice_id 9|2 invoice_reference 9|3 kind #0|4 status #1|5 source #2|6 issued_at_ms 3|7 period_start_ms 3?|8 period_end_ms 3?|9 amount_cents 3|10 currency 9|11 description 9|12 pdf_url 9|13 pdf_asset_key 9", Ft, Ut, Lt];
        }
      }
      class rC extends R {
        constructor(e) {
          super(), this.invoices = [], this.unavailableSources = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rC, e, t);
        }
        static $() {
          return ["ListUnifiedInvoicesResponse|1 invoices #0*|2 unavailable_sources #1*", tC, Lt];
        }
      }
      class nC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nC, e, t);
        }
        static $() {
          return ["ListBlockingCheckoutInvoicesRequest"];
        }
      }
      class sC extends R {
        constructor(e) {
          super(), this.invoices = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sC, e, t);
        }
        static $() {
          return ["ListBlockingCheckoutInvoicesResponse|1 invoices #0*", XT];
        }
      }