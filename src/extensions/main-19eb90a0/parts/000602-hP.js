class hP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hP, e, t);
        }
        static $() {
          return ["UpdateTeamDashboardAnalyticsSettingResponse"];
        }
      }
      class fP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.originDisabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fP, e, t);
        }
        static $() {
          return ["UpdateTeamOriginSettingRequest|1 team_id 5|2 origin_disabled 8|3 origin_allow_public_repos 8?"];
        }
      }
      class gP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gP, e, t);
        }
        static $() {
          return ["UpdateTeamOriginSettingResponse"];
        }
      }
      class yP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.scimRequireUserDirectory = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yP, e, t);
        }
        static $() {
          return ["UpdateTeamScimRequireUserDirectorySettingRequest|1 team_id 5|2 scim_require_user_directory 8"];
        }
      }
      class wP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wP, e, t);
        }
        static $() {
          return ["UpdateTeamScimRequireUserDirectorySettingResponse"];
        }
      }
      class vP extends T {
        constructor(e) {
          super(), this.actor = Ut.UNSPECIFIED, this.usePortalCallback = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vP, e, t);
        }
        static $() {
          return ["GetLinearAuthUrlRequest|1 actor #0|2 use_portal_callback 8", Ut];
        }
      }
      class _P extends T {
        constructor(e) {
          super(), this.authUrl = "", this.csrfToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_P, e, t);
        }
        static $() {
          return ["GetLinearAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
        }
      }
      class bP extends T {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bP, e, t);
        }
        static $() {
          return ["ConnectLinearCallbackRequest|1 code 9|2 state 9"];
        }
      }
      class SP extends T {
        constructor(e) {
          super(), this.successType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SP, e, t);
        }
        static $() {
          return ["ConnectLinearCallbackResponse|1 success_type 9"];
        }
      }
      class kP extends T {
        constructor(e) {
          super(), this.linkId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kP, e, t);
        }
        static $() {
          return ["GetMicrosoftTeamsLinkContextRequest|1 link_id 9"];
        }
      }
      class IP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IP, e, t);
        }
        static $() {
          return ["GetMicrosoftTeamsLinkContextResponse|1 team_name 9?|2 user_name 9?"];
        }
      }
      class xP extends T {
        constructor(e) {
          super(), this.linkId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xP, e, t);
        }
        static $() {
          return ["SetMicrosoftTeamsAuthRequest|1 link_id 9"];
        }
      }
      class EP extends T {
        constructor(e) {
          super(), this.successType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EP, e, t);
        }
        static $() {
          return ["SetMicrosoftTeamsAuthResponse|1 success_type 9"];
        }
      }
      class CP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CP, e, t);
        }
        static $() {
          return ["GetLinearStatusRequest"];
        }
      }
      class TP extends T {
        constructor(e) {
          super(), this.status = "", this.autodraftingEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TP, e, t);
        }
        static $() {
          return ["GetLinearStatusResponse|1 status 9|2 autodrafting_enabled 8"];
        }
      }
      class PP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PP, e, t);
        }
        static $() {
          return ["DisconnectLinearRequest"];
        }
      }
      class AP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AP, e, t);
        }
        static $() {
          return ["DisconnectLinearResponse"];
        }
      }
      class JP extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JP, e, t);
        }
        static $() {
          return ["GetXaiTeamLinkStatusRequest|1 organization_id 9"];
        }
      }
      class RP extends T {
        constructor(e) {
          super(), this.enabled = !1, this.linked = !1, this.xaiTeamId = "", this.hasPendingProposal = !1, this.proposedXaiTeamId = "", this.canConfirmProposal = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RP, e, t);
        }
        static $() {
          return ["GetXaiTeamLinkStatusResponse|1 enabled 8|2 linked 8|3 xai_team_id 9|4 linked_at_ms 3?|5 has_pending_proposal 8|6 proposed_xai_team_id 9|7 proposal_expires_at_ms 3?|8 can_confirm_proposal 8"];
        }
      }
      class BP extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BP, e, t);
        }
        static $() {
          return ["StartXaiTeamLinkRequest|1 organization_id 9"];
        }
      }
      class MP extends T {
        constructor(e) {
          super(), this.connectUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MP, e, t);
        }
        static $() {
          return ["StartXaiTeamLinkResponse|1 connect_url 9"];
        }
      }
      class qP extends T {
        constructor(e) {
          super(), this.organizationId = "", this.xaiTeamId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qP, e, t);
        }
        static $() {
          return ["ConfirmXaiTeamLinkRequest|1 organization_id 9|2 xai_team_id 9"];
        }
      }
      class OP extends T {
        constructor(e) {
          super(), this.linked = !1, this.xaiTeamId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OP, e, t);
        }
        static $() {
          return ["ConfirmXaiTeamLinkResponse|1 linked 8|2 xai_team_id 9"];
        }
      }
      class DP extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DP, e, t);
        }
        static $() {
          return ["CancelXaiTeamLinkProposalRequest|1 organization_id 9"];
        }
      }
      class NP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NP, e, t);
        }
        static $() {
          return ["CancelXaiTeamLinkProposalResponse"];
        }
      }
      class UP extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UP, e, t);
        }
        static $() {
          return ["UnlinkXaiTeamRequest|1 organization_id 9"];
        }
      }
      class FP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FP, e, t);
        }
        static $() {
          return ["UnlinkXaiTeamResponse"];
        }
      }
      class $P extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($P, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMergeStatusRequest|1 team_id 5"];
        }
      }
      class LP extends T {
        constructor(e) {
          super(), this.enabled = !1, this.merged = !1, this.xaiTeamId = "", this.hasPendingProposal = !1, this.proposedXaiTeamId = "", this.canConfirmProposal = !1, this.checkoutState = Ft.UNSPECIFIED, this.cart = [], this.hasPendingPurchase = !1, this.canCreateXaiTeam = !1, this.proposedXaiTeamName = "", this.actingAdminGrokEmail = "", this.adminReady = !1, this.legacyPrivacyAcknowledgementRequired = !1, this.intentPublicId = "", this.processingBlockCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LP, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMergeStatusResponse|1 enabled 8|2 merged 8|3 xai_team_id 9|4 merged_at_ms 3?|5 has_pending_proposal 8|6 proposed_xai_team_id 9|7 proposal_expires_at_ms 3?|8 can_confirm_proposal 8|9 checkout_state #0|10 cart #1*|11 has_pending_purchase 8|12 can_create_xai_team 8|13 proposed_xai_team_name 9|14 acting_admin_grok_linked 8?|15 legacy_billing_settlement #2?|16 acting_admin_grok_email 9|17 cursor_stripe_credit_balance_cents 3?|18 admin_ready 8|19 legacy_privacy_acknowledgement_required 8|20 wallet_ready 8?|21 intent_public_id 9|22 processing_block_code 9", Ft, jP, xs];
        }
      }
      class jP extends T {
        constructor(e) {
          super(), this.skuId = "", this.quantity = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jP, e, t);
        }
        static $() {
          return ["XaiCursorTeamCheckoutCartLine|1 sku_id 9|2 quantity 5"];
        }
      }
      class GP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pageSize = 0, this.offset = 0, this.searchQuery = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GP, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMembershipPreviewRequest|1 team_id 5|2 page_size 5|3 offset 5|4 search_query 9"];
        }
      }
      class zP extends T {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.currentRole = $t.UNSPECIFIED, this.intendedRole = $t.UNSPECIFIED, this.cursorTeamRole = xe.UNSPECIFIED, this.cursorBillingTier = Ee.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zP, e, t);
        }
        static $() {
          return ["XaiCursorTeamMembershipPreviewCursorMember|1 user_id 5|2 email 9|3 name 9|4 selected_sku_id 9?|5 current_role #0|6 intended_role #0|7 cursor_team_role #1|8 cursor_billing_tier #2|9 effective_sku_id 9?", $t, xe, Ee];
        }
      }
      class HP extends T {
        constructor(e) {
          super(), this.userId = "", this.email = "", this.givenName = "", this.familyName = "", this.previousSkuId = "", this.currentRole = $t.UNSPECIFIED, this.intendedRole = $t.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HP, e, t);
        }
        static $() {
          return ["XaiCursorTeamMembershipPreviewGrokMember|1 user_id 9|2 email 9|3 given_name 9|4 family_name 9|5 selected_sku_id 9?|6 previous_sku_id 9|7 current_role #0|8 intended_role #0|9 effective_sku_id 9?", $t];
        }
      }
      class WP extends T {
        constructor(e) {
          super(), this.email = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WP, e, t);
        }
        static $() {
          return ["XaiCursorTeamMembershipPreviewMatch|1 email 9|2 cursor_member #0|3 grok_member #1", zP, HP];
        }
      }
      class KP extends T {
        constructor(e) {
          super(), this.enabled = !1, this.xaiRosterAvailable = !1, this.matched = [], this.cursorOnly = [], this.grokOnly = [], this.xaiSeatAssignmentsAvailable = !1, this.totalMemberCount = 0, this.filteredMemberCount = 0, this.nextOffset = 0, this.hasMore = !1, this.skuCounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KP, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMembershipPreviewResponse|1 enabled 8|2 xai_roster_available 8|3 matched #0*|4 cursor_only #1*|5 grok_only #2*|6 xai_seat_assignments_available 8|7 total_member_count 5|8 filtered_member_count 5|9 next_offset 5|10 has_more 8|11 sku_counts #3*|12 monthly_total_micros 3?", WP, zP, HP, VP];
        }
      }
      class VP extends T {
        constructor(e) {
          super(), this.skuId = "", this.memberCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VP, e, t);
        }
        static $() {
          return ["XaiCursorTeamMembershipPreviewSkuCount|1 sku_id 9|2 member_count 5"];
        }
      }
      class YP extends T {
        constructor(e) {
          super(), this.cursorUserId = 0, this.xaiUserId = "", this.role = $t.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YP, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberRoleSelection|1 cursor_user_id 5|2 xai_user_id 9|3 role #0", $t];
        }
      }
      class ZP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.roleSelections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZP, e, t);
        }
        static $() {
          return ["UpdateXaiCursorTeamMemberRolesRequest|1 team_id 5|2 role_selections #0*", YP];
        }
      }
      class QP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QP, e, t);
        }
        static $() {
          return ["UpdateXaiCursorTeamMemberRolesResponse"];
        }
      }
      class XP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.redirectUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XP, e, t);
        }
        static $() {
          return ["StartXaiCursorTeamMergeRequest|1 team_id 5|2 redirect_uri 9"];
        }
      }
      class eA extends T {
        constructor(e) {
          super(), this.connectUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eA, e, t);
        }
        static $() {
          return ["StartXaiCursorTeamMergeResponse|1 connect_url 9"];
        }
      }
      class tA extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tA, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMergeGrokTeamsRequest|1 team_id 5"];
        }
      }
      class rA extends T {
        constructor(e) {
          super(), this.xaiTeamId = "", this.name = "", this.planTier = "", this.memberCount = 0, this.isBillingAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMergeGrokTeam|1 xai_team_id 9|2 name 9|3 plan_tier 9|4 member_count 5|5 is_billing_admin 8"];
        }
      }
      class nA extends T {
        constructor(e) {
          super(), this.state = Lt.UNSPECIFIED, this.signedInEmail = "", this.eligibleTeams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nA, e, t);
        }
        static $() {
          return ["GetXaiCursorTeamMergeGrokTeamsResponse|1 state #0|2 signed_in_email 9|3 eligible_teams #1*", Lt, rA];
        }
      }
      class sA extends T {
        constructor(e) {
          super(), this.teamId = 0, this.xaiTeamId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sA, e, t);
        }
        static $() {
          return ["SelectXaiCursorTeamMergeGrokTeamRequest|1 team_id 5|2 xai_team_id 9"];
        }
      }
      class oA extends T {
        constructor(e) {
          super(), this.success = !1, this.intentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oA, e, t);
        }
        static $() {
          return ["SelectXaiCursorTeamMergeGrokTeamResponse|1 success 8|2 selected_team #0|3 intent_public_id 9", rA];
        }
      }
      class iA extends T {
        constructor(e) {
          super(), this.teamId = 0, this.xaiTeamId = "", this.skuSelections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iA, e, t);
        }
        static $() {
          return ["ConfirmXaiCursorTeamMergeRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 checkout_outcome #1?", aA, to];
        }
      }
      class aA extends T {
        constructor(e) {
          super(), this.cursorUserId = 0, this.skuId = "", this.xaiUserId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberSkuSelection|1 cursor_user_id 5|2 sku_id 9|3 xai_user_id 9"];
        }
      }
      class cA extends T {
        constructor(e) {
          super(), this.cursorUserId = 0, this.xaiUserId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberRemoval|1 cursor_user_id 5|2 xai_user_id 9"];
        }
      }
      class lA extends T {
        constructor(e) {
          super(), this.cursorUserId = 0, this.xaiUserId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lA().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lA().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lA().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lA, e, t);
        }
        static $() {
          return ["XaiCursorTeamMemberPair|1 cursor_user_id 5|2 xai_user_id 9"];
        }
      }
      class uA extends T {
        constructor(e) {
          super(), this.merged = !1, this.xaiTeamId = "", n.proto3.util.initPartial(e, this);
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
          return ["ConfirmXaiCursorTeamMergeResponse|1 merged 8|2 xai_team_id 9"];
        }
      }
      class dA extends T {
        constructor(e) {
          super(), this.teamId = 0, this.xaiTeamId = "", this.skuSelections = [], this.removals = [], this.pairs = [], this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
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
          return ["PrepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 marketing_opted_out 8?|5 default_sku_id 9?|6 removals #1*|7 pairs #2*|8 legacy_privacy_acknowledged 8", aA, cA, lA];
        }
      }
      class pA extends T {
        constructor(e) {
          super(), this.xaiTeamId = "", this.cart = [], this.checkoutState = Ft.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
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
          return ["PrepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 cart #0*|3 checkout_state #1|4 legacy_privacy_acknowledgement_required 8", jP, Ft];
        }
      }
      class mA extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["UnprepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5"];
        }
      }