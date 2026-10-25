class Xbt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.merged = !1, this.xaiTeamId = "", this.hasPendingProposal = !1, this.proposedXaiTeamId = "", this.canConfirmProposal = !1, this.checkoutState = Y4.UNSPECIFIED, this.cart = [], this.hasPendingPurchase = !1, this.canCreateXaiTeam = !1, this.proposedXaiTeamName = "", this.actingAdminGrokEmail = "", this.adminReady = !1, this.legacyPrivacyAcknowledgementRequired = !1, this.intentPublicId = "", this.processingBlockCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xbt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xbt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xbt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xbt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMergeStatusResponse|1 enabled 8|2 merged 8|3 xai_team_id 9|4 merged_at_ms 3?|5 has_pending_proposal 8|6 proposed_xai_team_id 9|7 proposal_expires_at_ms 3?|8 can_confirm_proposal 8|9 checkout_state #0|10 cart #1*|11 has_pending_purchase 8|12 can_create_xai_team 8|13 proposed_xai_team_name 9|14 acting_admin_grok_linked 8?|15 legacy_billing_settlement #2?|16 acting_admin_grok_email 9|17 cursor_stripe_credit_balance_cents 3?|18 admin_ready 8|19 legacy_privacy_acknowledgement_required 8|20 wallet_ready 8?|21 intent_public_id 9|22 processing_block_code 9", Y4, Zbt, A7];
      }
    }
    class Zbt extends $2 {
      constructor(t) {
        super(), this.skuId = "", this.quantity = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zbt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zbt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zbt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zbt, t, r);
      }
      static $() {
        return ["XaiCursorTeamCheckoutCartLine|1 sku_id 9|2 quantity 5"];
      }
    }
    class tvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pageSize = 0, this.offset = 0, this.searchQuery = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tvt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMembershipPreviewRequest|1 team_id 5|2 page_size 5|3 offset 5|4 search_query 9"];
      }
    }
    class rvt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.email = "", this.name = "", this.currentRole = X4.UNSPECIFIED, this.intendedRole = X4.UNSPECIFIED, this.cursorTeamRole = O5.UNSPECIFIED, this.cursorBillingTier = N5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rvt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewCursorMember|1 user_id 5|2 email 9|3 name 9|4 selected_sku_id 9?|5 current_role #0|6 intended_role #0|7 cursor_team_role #1|8 cursor_billing_tier #2|9 effective_sku_id 9?", X4, O5, N5];
      }
    }
    class evt extends $2 {
      constructor(t) {
        super(), this.userId = "", this.email = "", this.givenName = "", this.familyName = "", this.previousSkuId = "", this.currentRole = X4.UNSPECIFIED, this.intendedRole = X4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new evt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new evt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new evt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(evt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewGrokMember|1 user_id 9|2 email 9|3 given_name 9|4 family_name 9|5 selected_sku_id 9?|6 previous_sku_id 9|7 current_role #0|8 intended_role #0|9 effective_sku_id 9?", X4];
      }
    }
    class nvt extends $2 {
      constructor(t) {
        super(), this.email = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nvt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewMatch|1 email 9|2 cursor_member #0|3 grok_member #1", rvt, evt];
      }
    }
    class svt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.xaiRosterAvailable = !1, this.matched = [], this.cursorOnly = [], this.grokOnly = [], this.xaiSeatAssignmentsAvailable = !1, this.totalMemberCount = 0, this.filteredMemberCount = 0, this.nextOffset = 0, this.hasMore = !1, this.skuCounts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new svt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new svt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new svt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(svt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMembershipPreviewResponse|1 enabled 8|2 xai_roster_available 8|3 matched #0*|4 cursor_only #1*|5 grok_only #2*|6 xai_seat_assignments_available 8|7 total_member_count 5|8 filtered_member_count 5|9 next_offset 5|10 has_more 8|11 sku_counts #3*|12 monthly_total_micros 3?", nvt, rvt, evt, ivt];
      }
    }
    class ivt extends $2 {
      constructor(t) {
        super(), this.skuId = "", this.memberCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ivt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ivt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ivt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ivt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewSkuCount|1 sku_id 9|2 member_count 5"];
      }
    }
    class ovt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = 0, this.xaiUserId = "", this.role = X4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ovt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ovt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ovt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ovt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMemberRoleSelection|1 cursor_user_id 5|2 xai_user_id 9|3 role #0", X4];
      }
    }
    class avt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.roleSelections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new avt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new avt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new avt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(avt, t, r);
      }
      static $() {
        return ["UpdateXaiCursorTeamMemberRolesRequest|1 team_id 5|2 role_selections #0*", ovt];
      }
    }
    class uvt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uvt, t, r);
      }
      static $() {
        return ["UpdateXaiCursorTeamMemberRolesResponse"];
      }
    }
    class cvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.redirectUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cvt, t, r);
      }
      static $() {
        return ["StartXaiCursorTeamMergeRequest|1 team_id 5|2 redirect_uri 9"];
      }
    }
    class lvt extends $2 {
      constructor(t) {
        super(), this.connectUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lvt, t, r);
      }
      static $() {
        return ["StartXaiCursorTeamMergeResponse|1 connect_url 9"];
      }
    }
    class mvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mvt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMergeGrokTeamsRequest|1 team_id 5"];
      }
    }
    class dvt extends $2 {
      constructor(t) {
        super(), this.xaiTeamId = "", this.name = "", this.planTier = "", this.memberCount = 0, this.isBillingAdmin = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dvt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMergeGrokTeam|1 xai_team_id 9|2 name 9|3 plan_tier 9|4 member_count 5|5 is_billing_admin 8"];
      }
    }
    class fvt extends $2 {
      constructor(t) {
        super(), this.state = Z4.UNSPECIFIED, this.signedInEmail = "", this.eligibleTeams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fvt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMergeGrokTeamsResponse|1 state #0|2 signed_in_email 9|3 eligible_teams #1*", Z4, dvt];
      }
    }
    class pvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.xaiTeamId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pvt, t, r);
      }
      static $() {
        return ["SelectXaiCursorTeamMergeGrokTeamRequest|1 team_id 5|2 xai_team_id 9"];
      }
    }
    class hvt extends $2 {
      constructor(t) {
        super(), this.success = !1, this.intentPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hvt, t, r);
      }
      static $() {
        return ["SelectXaiCursorTeamMergeGrokTeamResponse|1 success 8|2 selected_team #0|3 intent_public_id 9", dvt];
      }
    }
    class gvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.xaiTeamId = "", this.skuSelections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gvt, t, r);
      }
      static $() {
        return ["ConfirmXaiCursorTeamMergeRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 checkout_outcome #1?", _vt, mtt];
      }
    }
    class _vt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = 0, this.skuId = "", this.xaiUserId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _vt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _vt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _vt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_vt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMemberSkuSelection|1 cursor_user_id 5|2 sku_id 9|3 xai_user_id 9"];
      }
    }
    class yvt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = 0, this.xaiUserId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yvt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMemberRemoval|1 cursor_user_id 5|2 xai_user_id 9"];
      }
    }
    class wvt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = 0, this.xaiUserId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wvt, t, r);
      }
      static $() {
        return ["XaiCursorTeamMemberPair|1 cursor_user_id 5|2 xai_user_id 9"];
      }
    }
    class Jvt extends $2 {
      constructor(t) {
        super(), this.merged = !1, this.xaiTeamId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jvt, t, r);
      }
      static $() {
        return ["ConfirmXaiCursorTeamMergeResponse|1 merged 8|2 xai_team_id 9"];
      }
    }
    class Svt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.xaiTeamId = "", this.skuSelections = [], this.removals = [], this.pairs = [], this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Svt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Svt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Svt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Svt, t, r);
      }
      static $() {
        return ["PrepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 marketing_opted_out 8?|5 default_sku_id 9?|6 removals #1*|7 pairs #2*|8 legacy_privacy_acknowledged 8", _vt, yvt, wvt];
      }
    }
    class Bvt extends $2 {
      constructor(t) {
        super(), this.xaiTeamId = "", this.cart = [], this.checkoutState = Y4.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bvt, t, r);
      }
      static $() {
        return ["PrepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 cart #0*|3 checkout_state #1|4 legacy_privacy_acknowledgement_required 8", Zbt, Y4];
      }
    }
    class qvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qvt, t, r);
      }
      static $() {
        return ["UnprepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5"];
      }
    }
    class bvt extends $2 {
      constructor(t) {
        super(), this.xaiTeamId = "", this.checkoutState = Y4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bvt, t, r);
      }
      static $() {
        return ["UnprepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 checkout_state #0", Y4];
      }
    }
    class vvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vvt, t, r);
      }
      static $() {
        return ["FinalizeXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 checkout_outcome #0?|3 legacy_privacy_acknowledged 8", mtt];
      }
    }
    class kvt extends $2 {
      constructor(t) {
        super(), this.checkoutState = Y4.UNSPECIFIED, this.xaiTeamId = "", this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kvt, t, r);
      }
      static $() {
        return ["FinalizeXaiCursorTeamMergeCheckoutResponse|1 checkout_state #0|2 xai_team_id 9|3 legacy_billing_settlement #1?|4 legacy_privacy_acknowledgement_required 8", Y4, A7];
      }
    }
    class Pvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pvt, t, r);
      }
      static $() {
        return ["EnsureXaiCursorTeamForMergeRequest|1 team_id 5"];
      }
    }
    class Ivt extends $2 {
      constructor(t) {
        super(), this.outcome = t8.UNSPECIFIED, this.xaiTeamId = "", this.created = !1, this.intentPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ivt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ivt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ivt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ivt, t, r);
      }
      static $() {
        return ["EnsureXaiCursorTeamForMergeResponse|3 outcome #0|1 xai_team_id 9|2 created 8|4 intent_public_id 9", t8];
      }
    }
    class Tvt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tvt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMergePrepaidPreviewRequest|1 team_id 5"];
      }
    }
    class xvt extends $2 {
      constructor(t) {
        super(), this.available = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xvt, t, r);
      }
      static $() {
        return ["GetXaiCursorTeamMergePrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 grok_monthly_cap_cents 3?", qut];
      }
    }
    class Evt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Evt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Evt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Evt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Evt, t, r);
      }
      static $() {
        return ["CancelXaiCursorTeamMergeProposalRequest|1 team_id 5"];
      }
    }
    class Rvt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rvt, t, r);
      }
      static $() {
        return ["CancelXaiCursorTeamMergeProposalResponse"];
      }
    }
    class Cvt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.amountCents = a.protoInt64.zero, this.transferId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cvt, t, r);
      }
      static $() {
        return ["TransferXaiCreditsRequest|1 organization_id 9|2 amount_cents 3|3 transfer_id 9"];
      }
    }
    class Uvt extends $2 {
      constructor(t) {
        super(), this.outcome = r8.UNSPECIFIED, this.transferId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uvt, t, r);
      }
      static $() {
        return ["TransferXaiCreditsResponse|1 outcome #0|2 transfer_id 9", r8];
      }
    }
    class Avt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.transferId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Avt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Avt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Avt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Avt, t, r);
      }
      static $() {
        return ["GetXaiCreditTransferStatusRequest|1 organization_id 9|2 transfer_id 9"];
      }
    }
    class Ovt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.pageSize = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ovt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ovt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ovt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ovt, t, r);
      }
      static $() {
        return ["ListXaiCreditTransfersRequest|1 organization_id 9|2 page_size 5"];
      }
    }
    class Nvt extends $2 {
      constructor(t) {
        super(), this.transferId = "", this.createdAtMs = a.protoInt64.zero, this.amountCents = a.protoInt64.zero, this.status = "", this.outcome = r8.UNSPECIFIED, this.requestedByUserDisplayName = "", this.requestedByUserEmail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nvt, t, r);
      }
      static $() {
        return ["XaiCreditTransfer|1 transfer_id 9|2 created_at_ms 3|3 amount_cents 3|4 status 9|5 outcome #0|6 requested_by_user_id 5?|7 requested_by_user_display_name 9|8 requested_by_user_email 9", r8];
      }
    }
    class Mvt extends $2 {
      constructor(t) {
        super(), this.transfers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mvt, t, r);
      }
      static $() {
        return ["ListXaiCreditTransfersResponse|1 transfers #0*", Nvt];
      }
    }
    class $vt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $vt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $vt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $vt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($vt, t, r);
      }
      static $() {
        return ["GetLinearTeamsRequest"];
      }
    }
    class Dvt extends $2 {
      constructor(t) {
        super(), this.teams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dvt, t, r);
      }
      static $() {
        return ["GetLinearTeamsResponse|1 teams #0*|2 error 9?", Fvt];
      }
    }
    class Fvt extends $2 {
      constructor(t) {
        super(), this.id = "", this.key = "", this.name = "", this.displayName = "", this.projects = [], this.labels = [], this.states = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fvt, t, r);
      }
      static $() {
        return ["LinearTeam|1 id 9|2 key 9|3 name 9|4 display_name 9|5 description 9?|6 projects #0*|7 labels #1*|8 states #2*", Gvt, Xvt, Lvt];
      }
    }
    class Lvt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.type = "", this.position = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lvt, t, r);
      }
      static $() {
        return ["LinearWorkflowState|1 id 9|2 name 9|3 color 9?|4 type 9|5 position 1"];
      }
    }
    class Gvt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gvt, t, r);
      }
      static $() {
        return ["LinearProject|1 id 9|2 name 9"];
      }
    }
    class zvt extends $2 {
      constructor(t) {
        super(), this.projectId = "", this.runOption = e8.UNSPECIFIED, this.conditions = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zvt, t, r);
      }
      static $() {
        return ["LinearProjectSettings|1 project_id 9|2 run_option #0|3 conditions 9", e8];
      }
    }
    class Kvt extends $2 {
      constructor(t) {
        super(), this.linearTeamId = "", this.defaultRunOption = e8.UNSPECIFIED, this.projectSettings = [], this.defaultConditions = "", this.labelFilterMode = n8.UNSPECIFIED, this.requiredLabelIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kvt, t, r);
      }
      static $() {
        return ["LinearTeamSettings|1 linear_team_id 9|2 default_run_option #0|3 project_settings #1*|4 default_conditions 9|5 label_filter_mode #2|6 required_label_ids 9*|7 autorun_as_user_id 5?", e8, zvt, n8];
      }
    }
    class jvt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jvt, t, r);
      }
      static $() {
        return ["GetLinearSettingsRequest|1 team_id 5?"];
      }
    }
    class Vvt extends $2 {
      constructor(t) {
        super(), this.teamSettings = [], this.isTeamSettings = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vvt, t, r);
      }
      static $() {
        return ["GetLinearSettingsResponse|1 team_settings #0*|2 is_team_settings 8", Kvt];
      }
    }
    class Hvt extends $2 {
      constructor(t) {
        super(), this.linearTeamId = "", this.defaultRunOption = e8.UNSPECIFIED, this.defaultConditions = "", this.labelFilterMode = n8.UNSPECIFIED, this.requiredLabelIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hvt, t, r);
      }
      static $() {
        return ["UpdateLinearTeamSettingRequest|1 team_id 5?|2 linear_team_id 9|3 default_run_option #0|4 default_conditions 9|5 label_filter_mode #1|6 required_label_ids 9*|7 autorun_as_user_id 5?", e8, n8];
      }
    }
    class Wvt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wvt, t, r);
      }
      static $() {
        return ["UpdateLinearTeamSettingResponse|1 success 8"];
      }
    }
    class Qvt extends $2 {
      constructor(t) {
        super(), this.linearTeamId = "", this.projectId = "", this.runOption = e8.UNSPECIFIED, this.conditions = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qvt, t, r);
      }
      static $() {
        return ["UpdateLinearProjectSettingRequest|1 team_id 5?|2 linear_team_id 9|3 project_id 9|4 run_option #0|5 conditions 9", e8];
      }
    }
    class Yvt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yvt, t, r);
      }
      static $() {
        return ["UpdateLinearProjectSettingResponse|1 success 8"];
      }
    }