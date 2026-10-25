class uA extends R {
        constructor(e) {
          super(), this.cursorUserId = 0, this.skuId = "", this.xaiUserId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberSkuSelection|1 cursor_user_id 5|2 sku_id 9|3 xai_user_id 9"];
        }
      }
      class dA extends R {
        constructor(e) {
          super(), this.cursorUserId = 0, this.xaiUserId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberRemoval|1 cursor_user_id 5|2 xai_user_id 9"];
        }
      }
      class pA extends R {
        constructor(e) {
          super(), this.cursorUserId = 0, this.xaiUserId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberPair|1 cursor_user_id 5|2 xai_user_id 9"];
        }
      }
      class mA extends R {
        constructor(e) {
          super(), this.merged = !1, this.xaiTeamId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mA, e, t);
        }
        static $() {
          return ["ConfirmXaiCursorTeamMergeResponse|1 merged 8|2 xai_team_id 9"];
        }
      }
      class hA extends R {
        constructor(e) {
          super(), this.teamId = 0, this.xaiTeamId = "", this.skuSelections = [], this.removals = [], this.pairs = [], this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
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
          return ["PrepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 marketing_opted_out 8?|5 default_sku_id 9?|6 removals #1*|7 pairs #2*|8 legacy_privacy_acknowledged 8", uA, dA, pA];
        }
      }
      class fA extends R {
        constructor(e) {
          super(), this.xaiTeamId = "", this.cart = [], this.checkoutState = jt.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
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
          return ["PrepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 cart #0*|3 checkout_state #1|4 legacy_privacy_acknowledgement_required 8", WP, jt];
        }
      }
      class gA extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["UnprepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5"];
        }
      }
      class yA extends R {
        constructor(e) {
          super(), this.xaiTeamId = "", this.checkoutState = jt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["UnprepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 checkout_state #0", jt];
        }
      }
      class wA extends R {
        constructor(e) {
          super(), this.teamId = 0, this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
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
          return ["FinalizeXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 checkout_outcome #0?|3 legacy_privacy_acknowledged 8", so];
        }
      }
      class vA extends R {
        constructor(e) {
          super(), this.checkoutState = jt.UNSPECIFIED, this.xaiTeamId = "", this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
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
          return ["FinalizeXaiCursorTeamMergeCheckoutResponse|1 checkout_state #0|2 xai_team_id 9|3 legacy_billing_settlement #1?|4 legacy_privacy_acknowledgement_required 8", jt, Cs];
        }
      }
      class _A extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["EnsureXaiCursorTeamForMergeRequest|1 team_id 5"];
        }
      }
      class bA extends R {
        constructor(e) {
          super(), this.outcome = Wt.UNSPECIFIED, this.xaiTeamId = "", this.created = !1, this.intentPublicId = "", n.proto3.util.initPartial(e, this);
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
          return ["EnsureXaiCursorTeamForMergeResponse|3 outcome #0|1 xai_team_id 9|2 created 8|4 intent_public_id 9", Wt];
        }
      }
      class SA extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetXaiCursorTeamMergePrepaidPreviewRequest|1 team_id 5"];
        }
      }
      class kA extends R {
        constructor(e) {
          super(), this.available = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetXaiCursorTeamMergePrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 grok_monthly_cap_cents 3?", fm];
        }
      }
      class xA extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["CancelXaiCursorTeamMergeProposalRequest|1 team_id 5"];
        }
      }
      class EA extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CancelXaiCursorTeamMergeProposalResponse"];
        }
      }
      class IA extends R {
        constructor(e) {
          super(), this.organizationId = "", this.amountCents = n.protoInt64.zero, this.transferId = "", n.proto3.util.initPartial(e, this);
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
          return ["TransferXaiCreditsRequest|1 organization_id 9|2 amount_cents 3|3 transfer_id 9"];
        }
      }
      class TA extends R {
        constructor(e) {
          super(), this.outcome = Ht.UNSPECIFIED, this.transferId = "", n.proto3.util.initPartial(e, this);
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
          return ["TransferXaiCreditsResponse|1 outcome #0|2 transfer_id 9", Ht];
        }
      }
      class CA extends R {
        constructor(e) {
          super(), this.organizationId = "", this.transferId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetXaiCreditTransferStatusRequest|1 organization_id 9|2 transfer_id 9"];
        }
      }
      class PA extends R {
        constructor(e) {
          super(), this.organizationId = "", this.pageSize = 0, n.proto3.util.initPartial(e, this);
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
          return ["ListXaiCreditTransfersRequest|1 organization_id 9|2 page_size 5"];
        }
      }
      class AA extends R {
        constructor(e) {
          super(), this.transferId = "", this.createdAtMs = n.protoInt64.zero, this.amountCents = n.protoInt64.zero, this.status = "", this.outcome = Ht.UNSPECIFIED, this.requestedByUserDisplayName = "", this.requestedByUserEmail = "", n.proto3.util.initPartial(e, this);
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
          return ["XaiCreditTransfer|1 transfer_id 9|2 created_at_ms 3|3 amount_cents 3|4 status 9|5 outcome #0|6 requested_by_user_id 5?|7 requested_by_user_display_name 9|8 requested_by_user_email 9", Ht];
        }
      }
      class RA extends R {
        constructor(e) {
          super(), this.transfers = [], n.proto3.util.initPartial(e, this);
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
          return ["ListXaiCreditTransfersResponse|1 transfers #0*", AA];
        }
      }
      class MA extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetLinearTeamsRequest"];
        }
      }
      class JA extends R {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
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
          return ["GetLinearTeamsResponse|1 teams #0*|2 error 9?", OA];
        }
      }
      class OA extends R {
        constructor(e) {
          super(), this.id = "", this.key = "", this.name = "", this.displayName = "", this.projects = [], this.labels = [], this.states = [], n.proto3.util.initPartial(e, this);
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
          return ["LinearTeam|1 id 9|2 key 9|3 name 9|4 display_name 9|5 description 9?|6 projects #0*|7 labels #1*|8 states #2*", DA, zA, BA];
        }
      }
      class BA extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.type = "", this.position = 0, n.proto3.util.initPartial(e, this);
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
          return ["LinearWorkflowState|1 id 9|2 name 9|3 color 9?|4 type 9|5 position 1"];
        }
      }
      class DA extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["LinearProject|1 id 9|2 name 9"];
        }
      }
      class qA extends R {
        constructor(e) {
          super(), this.projectId = "", this.runOption = Kt.UNSPECIFIED, this.conditions = "", n.proto3.util.initPartial(e, this);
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
          return ["LinearProjectSettings|1 project_id 9|2 run_option #0|3 conditions 9", Kt];
        }
      }
      class NA extends R {
        constructor(e) {
          super(), this.linearTeamId = "", this.defaultRunOption = Kt.UNSPECIFIED, this.projectSettings = [], this.defaultConditions = "", this.labelFilterMode = Vt.UNSPECIFIED, this.requiredLabelIds = [], n.proto3.util.initPartial(e, this);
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
          return ["LinearTeamSettings|1 linear_team_id 9|2 default_run_option #0|3 project_settings #1*|4 default_conditions 9|5 label_filter_mode #2|6 required_label_ids 9*|7 autorun_as_user_id 5?", Kt, qA, Vt];
        }
      }
      class FA extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetLinearSettingsRequest|1 team_id 5?"];
        }
      }
      class UA extends R {
        constructor(e) {
          super(), this.teamSettings = [], this.isTeamSettings = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetLinearSettingsResponse|1 team_settings #0*|2 is_team_settings 8", NA];
        }
      }
      class LA extends R {
        constructor(e) {
          super(), this.linearTeamId = "", this.defaultRunOption = Kt.UNSPECIFIED, this.defaultConditions = "", this.labelFilterMode = Vt.UNSPECIFIED, this.requiredLabelIds = [], n.proto3.util.initPartial(e, this);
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
          return ["UpdateLinearTeamSettingRequest|1 team_id 5?|2 linear_team_id 9|3 default_run_option #0|4 default_conditions 9|5 label_filter_mode #1|6 required_label_ids 9*|7 autorun_as_user_id 5?", Kt, Vt];
        }
      }
      class $A extends R {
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
          return ["UpdateLinearTeamSettingResponse|1 success 8"];
        }
      }
      class jA extends R {
        constructor(e) {
          super(), this.linearTeamId = "", this.projectId = "", this.runOption = Kt.UNSPECIFIED, this.conditions = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdateLinearProjectSettingRequest|1 team_id 5?|2 linear_team_id 9|3 project_id 9|4 run_option #0|5 conditions 9", Kt];
        }
      }
      class GA extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["UpdateLinearProjectSettingResponse|1 success 8"];
        }
      }
      class zA extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["LinearLabel|1 id 9|2 name 9|3 color 9?"];
        }
      }
      class WA extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetLinearLabelsRequest|1 team_id 5?"];
        }
      }
      class HA extends R {
        constructor(e) {
          super(), this.labels = [], n.proto3.util.initPartial(e, this);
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
          return ["GetLinearLabelsResponse|1 labels #0*|2 error 9?", zA];
        }
      }
      class KA extends R {
        constructor(e) {
          super(), this.orderBy = Yt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GetLinearIssuesRequest|1 team_id 5?|2 linear_team_id 9?|3 search_query 9?|4 include_completed 8?|5 include_archived 8?|6 first 5?|7 after 9?|8 order_by #0|9 assigned_to_me_only 8?", Yt];
        }
      }
      class VA extends R {
        constructor(e) {
          super(), this.issues = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetLinearIssuesResponse|1 issues #0*|2 next_cursor 9?|3 has_more 8|4 error 9?", YA];
        }
      }
      class YA extends R {
        constructor(e) {
          super(), this.id = "", this.identifier = "", this.title = "", this.labelIds = [], this.archived = !1, n.proto3.util.initPartial(e, this);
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
          return ["LinearIssue|1 id 9|2 identifier 9|3 title 9|4 description 9?|5 state_id 9?|6 state_name 9?|7 state_type 9?|8 team_id 9?|9 project_id 9?|10 project_name 9?|11 assignee_id 9?|12 assignee_name 9?|13 label_ids 9*|14 priority 5?|15 archived 8|16 created_at 3?|17 updated_at 3?|18 url 9?|19 due_date 9?"];
        }
      }
      class QA extends R {
        constructor(e) {
          super(), this.workspaceUrlKey = "", this.identifiers = [], n.proto3.util.initPartial(e, this);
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
          return ["BatchGetLinearIssueSummariesRequest|1 workspace_url_key 9|2 identifiers 9*|3 team_id 5?"];
        }
      }
      class XA extends R {
        constructor(e) {
          super(), this.identifier = "", this.title = "", this.url = "", n.proto3.util.initPartial(e, this);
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
          return ["LinearIssueSummary|1 identifier 9|2 title 9|3 url 9|4 state_name 9?|5 state_type 9?|6 state_color 9?|7 assignee_name 9?|8 assignee_avatar_url 9?|9 project_name 9?|10 team_name 9?|11 priority 5?|12 priority_label 9?|13 updated_at 3?"];
        }
      }
      class ZA extends R {
        constructor(e) {
          super(), this.issues = [], this.missingIdentifiers = [], n.proto3.util.initPartial(e, this);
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
          return ["BatchGetLinearIssueSummariesResponse|1 issues #0*|2 missing_identifiers 9*|3 unavailable_reason #1?|4 retry_after_ms 3?", XA, Qt];
        }
      }
      class eR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetPagerDutyAuthUrlRequest"];
        }
      }
      class tR extends R {
        constructor(e) {
          super(), this.authUrl = "", this.csrfToken = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPagerDutyAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
        }
      }
      class rR extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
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
          return ["ConnectPagerDutyCallbackRequest|1 code 9|2 state 9"];
        }
      }
      class nR extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConnectPagerDutyCallbackResponse|1 success 8"];
        }
      }
      class sR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetPagerDutyStatusRequest"];
        }
      }
      class oR extends R {
        constructor(e) {
          super(), this.isConnected = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetPagerDutyStatusResponse|1 is_connected 8|2 account_name 9?|3 subdomain 9?"];
        }
      }
      class iR extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetPagerDutyServicesRequest"];
        }
      }
      class aR extends R {
        constructor(e) {
          super(), this.services = [], n.proto3.util.initPartial(e, this);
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
          return ["GetPagerDutyServicesResponse|1 services #0*", cR];
        }
      }
      class cR extends R {
        constructor(e) {
          super(), this.id = "", this.name = "", this.description = "", this.status = "", n.proto3.util.initPartial(e, this);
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
          return ["PagerDutyServiceInfo|1 id 9|2 name 9|3 description 9|4 status 9"];
        }
      }
      class lR extends R {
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
          return ["DisconnectPagerDutyRequest"];
        }
      }
      class uR extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["DisconnectPagerDutyResponse|1 success 8"];
        }
      }