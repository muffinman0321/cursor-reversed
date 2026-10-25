class cC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cC, e, t);
        }
        static $() {
          return ["EnrollInGlassEarlyPreviewRequest"];
        }
      }
      class lC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lC, e, t);
        }
        static $() {
          return ["EnrollInGlassEarlyPreviewResponse"];
        }
      }
      class uC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uC, e, t);
        }
        static $() {
          return ["UnenrollFromGlassEarlyPreviewRequest"];
        }
      }
      class dC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dC, e, t);
        }
        static $() {
          return ["UnenrollFromGlassEarlyPreviewResponse"];
        }
      }
      class pC extends T {
        constructor(e) {
          super(), this.bugId = "", this.event = mC.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pC, e, t);
        }
        static $() {
          return ["RecordBugbotDeeplinkEventRequest|1 bug_id 9|2 event #0|3 comment_id 9?", mC];
        }
      }
      var mC = (0, d.QT)(n.proto3, C, "RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [[0, "UNSPECIFIED"], [1, "CLICKED"], [2, "HANDLED_DIALOG_SHOWN"], [3, "HANDLED_CHAT_CREATED"], [4, "ERROR"], [5, "HANDLED_FIX_IN_WEB"]], 1);
      class hC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hC, e, t);
        }
        static $() {
          return ["RecordBugbotDeeplinkEventResponse"];
        }
      }
      class fC extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fC, e, t);
        }
        static $() {
          return ["GetFilteredUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?|5 model_id 9?|6 page 5?|7 page_size 5?|8 service_account_id 9?|9 cloud_agent_id 9?|10 automation_id 9?|11 automation_managed_type 9?|12 client_type 9?"];
        }
      }
      class gC extends T {
        constructor(e) {
          super(), this.usageEvents = [], this.totalUsageEventsCount = 0, this.usageEventsDisplay = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gC, e, t);
        }
        static $() {
          return ["GetFilteredUsageEventsResponse|1 usage_events #0*|2 total_usage_events_count 5|3 usage_events_display #1*", l.aq, l.GF];
        }
      }
      class yC extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yC, e, t);
        }
        static $() {
          return ["GetAggregatedUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?"];
        }
      }
      class wC extends T {
        constructor(e) {
          super(), this.aggregations = [], this.totalInputTokens = n.protoInt64.zero, this.totalOutputTokens = n.protoInt64.zero, this.totalCacheWriteTokens = n.protoInt64.zero, this.totalCacheReadTokens = n.protoInt64.zero, this.totalCostCents = 0, this.percentOfBurstUsed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wC, e, t);
        }
        static $() {
          return ["GetAggregatedUsageEventsResponse|1 aggregations #0*|2 total_input_tokens 3|3 total_output_tokens 3|4 total_cache_write_tokens 3|5 total_cache_read_tokens 3|6 total_cost_cents 1|7 percent_of_burst_used 1|8 total_request_cost 1?", vC];
        }
      }
      class vC extends T {
        constructor(e) {
          super(), this.modelIntent = "", this.inputTokens = n.protoInt64.zero, this.outputTokens = n.protoInt64.zero, this.cacheWriteTokens = n.protoInt64.zero, this.cacheReadTokens = n.protoInt64.zero, this.totalCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vC, e, t);
        }
        static $() {
          return ["GetAggregatedUsageEventsResponse.ModelUsageAggregation|1 model_intent 9|2 input_tokens 3|3 output_tokens 3|4 cache_write_tokens 3|5 cache_read_tokens 3|6 total_cents 1|7 request_cost 1?|8 tier 5?"];
        }
      }
      class _C extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_C, e, t);
        }
        static $() {
          return ["GetAuditLogsRequest|1 team_id 5?|2 start_date 3?|3 end_date 3?|4 event_type 9?|5 search 9?|6 page 5?|7 page_size 5?|8 application_type 9?"];
        }
      }
      class bC extends T {
        constructor(e) {
          super(), this.events = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bC, e, t);
        }
        static $() {
          return ["GetAuditLogsResponse|1 events #0*|2 total_count 5", PC];
        }
      }
      class SC extends T {
        constructor(e) {
          super(), this.taskHandle = "", this.createdAtMs = n.protoInt64.zero, this.sizeBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SC, e, t);
        }
        static $() {
          return ["TeamDataExportArchive|1 task_handle 9|2 created_at_ms 3|3 size_bytes 3"];
        }
      }
      class kC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kC, e, t);
        }
        static $() {
          return ["ListTeamDataExportsRequest|1 team_id 5?"];
        }
      }
      class IC extends T {
        constructor(e) {
          super(), this.archives = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IC, e, t);
        }
        static $() {
          return ["ListTeamDataExportsResponse|1 archives #0*", SC];
        }
      }
      class xC extends T {
        constructor(e) {
          super(), this.taskHandle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xC, e, t);
        }
        static $() {
          return ["CreateTeamDataExportDownloadUrlRequest|1 team_id 5?|2 task_handle 9"];
        }
      }
      class EC extends T {
        constructor(e) {
          super(), this.url = "", this.expiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EC, e, t);
        }
        static $() {
          return ["CreateTeamDataExportDownloadUrlResponse|1 url 9|2 expires_at_ms 3"];
        }
      }
      class CC extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CC, e, t);
        }
        static $() {
          return ["GetOrganizationAuditLogsRequest|1 organization_id 9|2 team_id 5?|3 start_date 3?|4 end_date 3?|5 event_type 9?|6 search 9?|7 page 5?|8 page_size 5?|9 application_type 9?"];
        }
      }
      class TC extends T {
        constructor(e) {
          super(), this.events = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TC, e, t);
        }
        static $() {
          return ["GetOrganizationAuditLogsResponse|1 events #0*|2 total_count 5", PC];
        }
      }
      class PC extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.createdAt = "", this.eventId = "", this.timestamp = "", this.requestId = "", this.authId = "", this.ghostMode = !1, this.teamId = "", this.ipAddress = "", this.userEmail = "", this.eventType = "", this.eventData = "", this.orgId = "", this.applicationType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PC, e, t);
        }
        static $() {
          return ["AuditLogEvent|1 id 3|2 created_at 9|3 event_id 9|4 timestamp 9|5 request_id 9|6 auth_id 9|7 ghost_mode 8|8 team_id 9|9 ip_address 9|10 user_email 9|11 event_type 9|12 event_data 9|13 org_id 9|14 application_type 9"];
        }
      }
      class AC extends T {
        constructor(e) {
          super(), this.inviteCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AC, e, t);
        }
        static $() {
          return ["RevokeTeamInviteLinkRequest|1 invite_code 9"];
        }
      }
      class JC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JC, e, t);
        }
        static $() {
          return ["RevokeTeamInviteLinkResponse"];
        }
      }
      class RC extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RC, e, t);
        }
        static $() {
          return ["ListTeamInviteLinksRequest|1 team_id 5"];
        }
      }
      class BC extends T {
        constructor(e) {
          super(), this.inviteLink = "", this.validUntil = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BC, e, t);
        }
        static $() {
          return ["InviteLinkInfo|1 invite_link 9|2 valid_until 3"];
        }
      }
      class MC extends T {
        constructor(e) {
          super(), this.inviteLinks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MC, e, t);
        }
        static $() {
          return ["ListTeamInviteLinksResponse|1 invite_links #0*", BC];
        }
      }
      class qC extends T {
        constructor(e) {
          super(), this.inviteId = "", this.email = "", this.role = xe.UNSPECIFIED, this.expiresAt = n.protoInt64.zero, this.purchaseState = qt.UNSPECIFIED, this.canResend = !1, this.recipientJoined = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qC, e, t);
        }
        static $() {
          return ["TeamPendingInvite|1 invite_id 9|2 email 9|3 role #0|4 billing_tier #1?|5 invited_by_email 9?|6 created_at 3?|7 expires_at 3|8 purchase_state #2|9 purchase_attempt 5?|10 can_resend 8|11 recipient_joined 8|12 merged_seat_tier #3?", xe, Ee, qt, Ce];
        }
      }
      class OC extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OC, e, t);
        }
        static $() {
          return ["ListTeamPendingInvitesRequest|1 team_id 5"];
        }
      }
      class DC extends T {
        constructor(e) {
          super(), this.invites = [], this.membershipManaged = !1, this.truncated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DC, e, t);
        }
        static $() {
          return ["ListTeamPendingInvitesResponse|1 invites #0*|2 membership_managed 8|3 truncated 8", qC];
        }
      }
      class NC extends T {
        constructor(e) {
          super(), this.teamId = 0, this.inviteId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NC, e, t);
        }
        static $() {
          return ["RevokeTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
        }
      }
      class UC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UC, e, t);
        }
        static $() {
          return ["RevokeTeamPendingInviteResponse"];
        }
      }
      class FC extends T {
        constructor(e) {
          super(), this.teamId = 0, this.inviteId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FC, e, t);
        }
        static $() {
          return ["ResendTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
        }
      }
      class $C extends T {
        constructor(e) {
          super(), this.expiresAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($C, e, t);
        }
        static $() {
          return ["ResendTeamPendingInviteResponse|1 expires_at 3"];
        }
      }
      class LC extends T {
        constructor(e) {
          super(), this.firstName = "", this.lastName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LC, e, t);
        }
        static $() {
          return ["UpdateUserNameRequest|1 first_name 9|2 last_name 9"];
        }
      }
      class jC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jC, e, t);
        }
        static $() {
          return ["UpdateUserNameResponse"];
        }
      }
      class GC extends T {
        constructor(e) {
          super(), this.contentType = "", this.bytes = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GC, e, t);
        }
        static $() {
          return ["UploadUserProfilePictureRequest|1 content_type 9|2 bytes 12"];
        }
      }
      class zC extends T {
        constructor(e) {
          super(), this.profilePictureUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zC, e, t);
        }
        static $() {
          return ["UploadUserProfilePictureResponse|1 profile_picture_url 9"];
        }
      }
      class HC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HC, e, t);
        }
        static $() {
          return ["UpdateUserProfilePictureRequest|1 profile_picture_url 9?"];
        }
      }
      class WC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WC, e, t);
        }
        static $() {
          return ["UpdateUserProfilePictureResponse|1 profile_picture_url 9?"];
        }
      }
      class KC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KC, e, t);
        }
        static $() {
          return ["ListInvoicesRequest|1 team_id 5?|2 page 5?|3 page_size 5?|4 status 9?"];
        }
      }
      class VC extends T {
        constructor(e) {
          super(), this.invoiceId = "", this.date = n.protoInt64.zero, this.amountCents = 0, this.currency = "", this.status = "", this.hostedInvoiceUrl = "", this.refundAmount = 0, this.description = "", this.isMidMonthInvoice = !1, this.invoicePdfUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VC, e, t);
        }
        static $() {
          return ["InvoiceInfo|1 invoice_id 9|2 date 3|3 amount_cents 5|4 currency 9|5 status 9|6 hosted_invoice_url 9|7 refund_amount 5|8 description 9|9 is_mid_month_invoice 8|10 invoice_pdf_url 9"];
        }
      }
      class YC extends T {
        constructor(e) {
          super(), this.invoices = [], this.total = 0, this.totalPages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YC, e, t);
        }
        static $() {
          return ["ListInvoicesResponse|1 invoices #0*|2 total 5|3 total_pages 5|4 has_more 8?", VC];
        }
      }
      class ZC extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZC, e, t);
        }
        static $() {
          return ["ListUnifiedInvoicesRequest|1 team_id 5?"];
        }
      }
      class QC extends T {
        constructor(e) {
          super(), this.invoiceId = "", this.invoiceReference = "", this.kind = Ot.UNSPECIFIED, this.status = Dt.UNSPECIFIED, this.source = Nt.UNSPECIFIED, this.issuedAtMs = n.protoInt64.zero, this.amountCents = n.protoInt64.zero, this.currency = "", this.description = "", this.pdfUrl = "", this.pdfAssetKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QC, e, t);
        }
        static $() {
          return ["UnifiedInvoice|1 invoice_id 9|2 invoice_reference 9|3 kind #0|4 status #1|5 source #2|6 issued_at_ms 3|7 period_start_ms 3?|8 period_end_ms 3?|9 amount_cents 3|10 currency 9|11 description 9|12 pdf_url 9|13 pdf_asset_key 9", Ot, Dt, Nt];
        }
      }
      class XC extends T {
        constructor(e) {
          super(), this.invoices = [], this.unavailableSources = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XC, e, t);
        }
        static $() {
          return ["ListUnifiedInvoicesResponse|1 invoices #0*|2 unavailable_sources #1*", QC, Nt];
        }
      }
      class eT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eT, e, t);
        }
        static $() {
          return ["ListBlockingCheckoutInvoicesRequest"];
        }
      }
      class tT extends T {
        constructor(e) {
          super(), this.invoices = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tT, e, t);
        }
        static $() {
          return ["ListBlockingCheckoutInvoicesResponse|1 invoices #0*", VC];
        }
      }
      class rT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rT, e, t);
        }
        static $() {
          return ["ListPayableTeamInvoicesRequest"];
        }
      }
      class nT extends T {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.subscriptionStatus = "", this.invoices = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nT, e, t);
        }
        static $() {
          return ["PayableTeamInvoices|1 team_id 5|2 team_name 9|3 subscription_status 9|4 invoices #0*", VC];
        }
      }
      class sT extends T {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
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
          return ["ListPayableTeamInvoicesResponse|1 teams #0*", nT];
        }
      }
      class oT extends T {
        constructor(e) {
          super(), this.inferredPrivacyMode = o.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GetUserPrivacyModeRequest|1 inferred_privacy_mode #0|2 team_id 5?", o.Y];
        }
      }
      class iT extends T {
        constructor(e) {
          super(), this.privacyMode = o.Y.UNSPECIFIED, this.hoursRemainingInGracePeriod = 0, this.isEnforcedByTeam = !1, this.isNotMigratedToServerSourceOfTruth = !1, this.partnerDataShare = !1, this.hasAcknowledgedGracePeriodDisclaimer = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetUserPrivacyModeResponse|1 privacy_mode #0|2 hours_remaining_in_grace_period 5|3 is_enforced_by_team 8|4 is_not_migrated_to_server_source_of_truth 8|5 partner_data_share 8|6 has_acknowledged_grace_period_disclaimer 8|7 account_privacy_mode #0?", o.Y];
        }
      }
      class aT extends T {
        constructor(e) {
          super(), this.privacyMode = o.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["SetUserPrivacyModeRequest|1 privacy_mode #0", o.Y];
        }
      }
      class cT extends T {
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
          return ["SetUserPrivacyModeResponse"];
        }
      }