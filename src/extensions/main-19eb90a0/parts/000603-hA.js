class hA extends T {
        constructor(e) {
          super(), this.xaiTeamId = "", this.checkoutState = Ft.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hA, e, t);
        }
        static $() {
          return ["UnprepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 checkout_state #0", Ft];
        }
      }
      class fA extends T {
        constructor(e) {
          super(), this.teamId = 0, this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fA, e, t);
        }
        static $() {
          return ["FinalizeXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 checkout_outcome #0?|3 legacy_privacy_acknowledged 8", to];
        }
      }
      class gA extends T {
        constructor(e) {
          super(), this.checkoutState = Ft.UNSPECIFIED, this.xaiTeamId = "", this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gA, e, t);
        }
        static $() {
          return ["FinalizeXaiCursorTeamMergeCheckoutResponse|1 checkout_state #0|2 xai_team_id 9|3 legacy_billing_settlement #1?|4 legacy_privacy_acknowledgement_required 8", Ft, xs];
        }
      }
      class yA extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yA, e, t);
        }
        static $() {
          return ["EnsureXaiCursorTeamForMergeRequest|1 team_id 5"];
        }
      }
      class wA extends T {
        constructor(e) {
          super(), this.outcome = jt.UNSPECIFIED, this.xaiTeamId = "", this.created = !1, this.intentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wA, e, t);
        }
        static $() {
          return ["EnsureXaiCursorTeamForMergeResponse|3 outcome #0|1 xai_team_id 9|2 created 8|4 intent_public_id 9", jt];
        }
      }
      class vA extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vA, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMergePrepaidPreviewRequest|1 team_id 5"];
        }
      }
      class _A extends T {
        constructor(e) {
          super(), this.available = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_A, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMergePrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 grok_monthly_cap_cents 3?", pm];
        }
      }
      class bA extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bA, e, t);
        }
        static $() {
          return ["CancelXaiCursorTeamMergeProposalRequest|1 team_id 5"];
        }
      }
      class SA extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SA, e, t);
        }
        static $() {
          return ["CancelXaiCursorTeamMergeProposalResponse"];
        }
      }
      class kA extends T {
        constructor(e) {
          super(), this.organizationId = "", this.amountCents = n.protoInt64.zero, this.transferId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kA, e, t);
        }
        static $() {
          return ["TransferXaiCreditsRequest|1 organization_id 9|2 amount_cents 3|3 transfer_id 9"];
        }
      }
      class IA extends T {
        constructor(e) {
          super(), this.outcome = Gt.UNSPECIFIED, this.transferId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IA, e, t);
        }
        static $() {
          return ["TransferXaiCreditsResponse|1 outcome #0|2 transfer_id 9", Gt];
        }
      }
      class xA extends T {
        constructor(e) {
          super(), this.organizationId = "", this.transferId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xA, e, t);
        }
        static $() {
          return ["GetXaiCreditTransferStatusRequest|1 organization_id 9|2 transfer_id 9"];
        }
      }
      class EA extends T {
        constructor(e) {
          super(), this.organizationId = "", this.pageSize = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EA, e, t);
        }
        static $() {
          return ["ListXaiCreditTransfersRequest|1 organization_id 9|2 page_size 5"];
        }
      }
      class CA extends T {
        constructor(e) {
          super(), this.transferId = "", this.createdAtMs = n.protoInt64.zero, this.amountCents = n.protoInt64.zero, this.status = "", this.outcome = Gt.UNSPECIFIED, this.requestedByUserDisplayName = "", this.requestedByUserEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CA, e, t);
        }
        static $() {
          return ["XaiCreditTransfer|1 transfer_id 9|2 created_at_ms 3|3 amount_cents 3|4 status 9|5 outcome #0|6 requested_by_user_id 5?|7 requested_by_user_display_name 9|8 requested_by_user_email 9", Gt];
        }
      }
      class TA extends T {
        constructor(e) {
          super(), this.transfers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TA, e, t);
        }
        static $() {
          return ["ListXaiCreditTransfersResponse|1 transfers #0*", CA];
        }
      }
      class PA extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PA, e, t);
        }
        static $() {
          return ["GetLinearTeamsRequest"];
        }
      }
      class AA extends T {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AA, e, t);
        }
        static $() {
          return ["GetLinearTeamsResponse|1 teams #0*|2 error 9?", JA];
        }
      }
      class JA extends T {
        constructor(e) {
          super(), this.id = "", this.key = "", this.name = "", this.displayName = "", this.projects = [], this.labels = [], this.states = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JA, e, t);
        }
        static $() {
          return ["LinearTeam|1 id 9|2 key 9|3 name 9|4 display_name 9|5 description 9?|6 projects #0*|7 labels #1*|8 states #2*", BA, LA, RA];
        }
      }
      class RA extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", this.type = "", this.position = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RA, e, t);
        }
        static $() {
          return ["LinearWorkflowState|1 id 9|2 name 9|3 color 9?|4 type 9|5 position 1"];
        }
      }
      class BA extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BA, e, t);
        }
        static $() {
          return ["LinearProject|1 id 9|2 name 9"];
        }
      }
      class MA extends T {
        constructor(e) {
          super(), this.projectId = "", this.runOption = zt.UNSPECIFIED, this.conditions = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MA, e, t);
        }
        static $() {
          return ["LinearProjectSettings|1 project_id 9|2 run_option #0|3 conditions 9", zt];
        }
      }
      class qA extends T {
        constructor(e) {
          super(), this.linearTeamId = "", this.defaultRunOption = zt.UNSPECIFIED, this.projectSettings = [], this.defaultConditions = "", this.labelFilterMode = Ht.UNSPECIFIED, this.requiredLabelIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qA, e, t);
        }
        static $() {
          return ["LinearTeamSettings|1 linear_team_id 9|2 default_run_option #0|3 project_settings #1*|4 default_conditions 9|5 label_filter_mode #2|6 required_label_ids 9*|7 autorun_as_user_id 5?", zt, MA, Ht];
        }
      }
      class OA extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OA, e, t);
        }
        static $() {
          return ["GetLinearSettingsRequest|1 team_id 5?"];
        }
      }
      class DA extends T {
        constructor(e) {
          super(), this.teamSettings = [], this.isTeamSettings = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DA, e, t);
        }
        static $() {
          return ["GetLinearSettingsResponse|1 team_settings #0*|2 is_team_settings 8", qA];
        }
      }
      class NA extends T {
        constructor(e) {
          super(), this.linearTeamId = "", this.defaultRunOption = zt.UNSPECIFIED, this.defaultConditions = "", this.labelFilterMode = Ht.UNSPECIFIED, this.requiredLabelIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NA, e, t);
        }
        static $() {
          return ["UpdateLinearTeamSettingRequest|1 team_id 5?|2 linear_team_id 9|3 default_run_option #0|4 default_conditions 9|5 label_filter_mode #1|6 required_label_ids 9*|7 autorun_as_user_id 5?", zt, Ht];
        }
      }
      class UA extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UA, e, t);
        }
        static $() {
          return ["UpdateLinearTeamSettingResponse|1 success 8"];
        }
      }
      class FA extends T {
        constructor(e) {
          super(), this.linearTeamId = "", this.projectId = "", this.runOption = zt.UNSPECIFIED, this.conditions = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FA, e, t);
        }
        static $() {
          return ["UpdateLinearProjectSettingRequest|1 team_id 5?|2 linear_team_id 9|3 project_id 9|4 run_option #0|5 conditions 9", zt];
        }
      }
      class $A extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($A, e, t);
        }
        static $() {
          return ["UpdateLinearProjectSettingResponse|1 success 8"];
        }
      }
      class LA extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LA, e, t);
        }
        static $() {
          return ["LinearLabel|1 id 9|2 name 9|3 color 9?"];
        }
      }
      class jA extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jA, e, t);
        }
        static $() {
          return ["GetLinearLabelsRequest|1 team_id 5?"];
        }
      }
      class GA extends T {
        constructor(e) {
          super(), this.labels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GA, e, t);
        }
        static $() {
          return ["GetLinearLabelsResponse|1 labels #0*|2 error 9?", LA];
        }
      }
      class zA extends T {
        constructor(e) {
          super(), this.orderBy = Wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zA, e, t);
        }
        static $() {
          return ["GetLinearIssuesRequest|1 team_id 5?|2 linear_team_id 9?|3 search_query 9?|4 include_completed 8?|5 include_archived 8?|6 first 5?|7 after 9?|8 order_by #0|9 assigned_to_me_only 8?", Wt];
        }
      }
      class HA extends T {
        constructor(e) {
          super(), this.issues = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HA, e, t);
        }
        static $() {
          return ["GetLinearIssuesResponse|1 issues #0*|2 next_cursor 9?|3 has_more 8|4 error 9?", WA];
        }
      }
      class WA extends T {
        constructor(e) {
          super(), this.id = "", this.identifier = "", this.title = "", this.labelIds = [], this.archived = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WA, e, t);
        }
        static $() {
          return ["LinearIssue|1 id 9|2 identifier 9|3 title 9|4 description 9?|5 state_id 9?|6 state_name 9?|7 state_type 9?|8 team_id 9?|9 project_id 9?|10 project_name 9?|11 assignee_id 9?|12 assignee_name 9?|13 label_ids 9*|14 priority 5?|15 archived 8|16 created_at 3?|17 updated_at 3?|18 url 9?|19 due_date 9?"];
        }
      }
      class KA extends T {
        constructor(e) {
          super(), this.workspaceUrlKey = "", this.identifiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KA, e, t);
        }
        static $() {
          return ["BatchGetLinearIssueSummariesRequest|1 workspace_url_key 9|2 identifiers 9*|3 team_id 5?"];
        }
      }
      class VA extends T {
        constructor(e) {
          super(), this.identifier = "", this.title = "", this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VA, e, t);
        }
        static $() {
          return ["LinearIssueSummary|1 identifier 9|2 title 9|3 url 9|4 state_name 9?|5 state_type 9?|6 state_color 9?|7 assignee_name 9?|8 assignee_avatar_url 9?|9 project_name 9?|10 team_name 9?|11 priority 5?|12 priority_label 9?|13 updated_at 3?"];
        }
      }
      class YA extends T {
        constructor(e) {
          super(), this.issues = [], this.missingIdentifiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YA, e, t);
        }
        static $() {
          return ["BatchGetLinearIssueSummariesResponse|1 issues #0*|2 missing_identifiers 9*|3 unavailable_reason #1?|4 retry_after_ms 3?", VA, Kt];
        }
      }
      class ZA extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZA, e, t);
        }
        static $() {
          return ["GetPagerDutyAuthUrlRequest"];
        }
      }
      class QA extends T {
        constructor(e) {
          super(), this.authUrl = "", this.csrfToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QA, e, t);
        }
        static $() {
          return ["GetPagerDutyAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
        }
      }
      class XA extends T {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XA, e, t);
        }
        static $() {
          return ["ConnectPagerDutyCallbackRequest|1 code 9|2 state 9"];
        }
      }
      class eJ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eJ, e, t);
        }
        static $() {
          return ["ConnectPagerDutyCallbackResponse|1 success 8"];
        }
      }
      class tJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tJ, e, t);
        }
        static $() {
          return ["GetPagerDutyStatusRequest"];
        }
      }
      class rJ extends T {
        constructor(e) {
          super(), this.isConnected = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rJ, e, t);
        }
        static $() {
          return ["GetPagerDutyStatusResponse|1 is_connected 8|2 account_name 9?|3 subdomain 9?"];
        }
      }
      class nJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nJ, e, t);
        }
        static $() {
          return ["GetPagerDutyServicesRequest"];
        }
      }
      class sJ extends T {
        constructor(e) {
          super(), this.services = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sJ, e, t);
        }
        static $() {
          return ["GetPagerDutyServicesResponse|1 services #0*", oJ];
        }
      }
      class oJ extends T {
        constructor(e) {
          super(), this.id = "", this.name = "", this.description = "", this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oJ, e, t);
        }
        static $() {
          return ["PagerDutyServiceInfo|1 id 9|2 name 9|3 description 9|4 status 9"];
        }
      }
      class iJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iJ, e, t);
        }
        static $() {
          return ["DisconnectPagerDutyRequest"];
        }
      }
      class aJ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aJ, e, t);
        }
        static $() {
          return ["DisconnectPagerDutyResponse|1 success 8"];
        }
      }
      class cJ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cJ, e, t);
        }
        static $() {
          return ["GetSlackUserSettingsRequest|1 team_id 5"];
        }
      }
      class lJ extends T {
        constructor(e) {
          super(), this.hasSlackAuth = !1, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.canShow = !1, this.openPrByDefault = !1, this.ciFailureFollowupEnabled = !1, this.branchPrefix = "", this.slackCursorTeamLocked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lJ, e, t);
        }
        static $() {
          return ["GetSlackUserSettingsResponse|1 has_slack_auth 8|2 default_repo 9|3 default_branch 9|4 default_model 9|5 can_show 8|6 open_pr_by_default 8|7 use_github_app_for_auto_draft_prs 8?|8 ci_failure_followup_enabled 8|9 branch_prefix 9|10 default_model_selection #0?|11 slack_cursor_team_id 5?|12 slack_effective_cursor_team_id 5?|13 slack_cursor_team_locked 8|14 default_environment_public_id 9?", u.M6];
        }
      }
      class uJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uJ, e, t);
        }
        static $() {
          return ["UnlinkSlackAccessRequest"];
        }
      }
      class dJ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["UnlinkSlackAccessResponse|1 success 8"];
        }
      }
      class pJ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.openPrByDefault = !1, this.ciFailureFollowupEnabled = !1, this.branchPrefix = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdateSlackUserSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 open_pr_by_default 8|6 use_github_app_for_auto_draft_prs 8?|7 ci_failure_followup_enabled 8|8 branch_prefix 9|9 default_model_selection #0?|10 default_environment_public_id 9?", u.M6];
        }
      }
      class mJ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateSlackUserSettingsResponse"];
        }
      }