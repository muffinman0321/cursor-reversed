GetXaiTeamLinkStatusResponse = class _GetXaiTeamLinkStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.linked = false;
        this.xaiTeamId = "";
        this.hasPendingProposal = false;
        this.proposedXaiTeamId = "";
        this.canConfirmProposal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiTeamLinkStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiTeamLinkStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiTeamLinkStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiTeamLinkStatusResponse, a, b2);
      }
      static $() {
        return ["GetXaiTeamLinkStatusResponse|1 enabled 8|2 linked 8|3 xai_team_id 9|4 linked_at_ms 3?|5 has_pending_proposal 8|6 proposed_xai_team_id 9|7 proposal_expires_at_ms 3?|8 can_confirm_proposal 8"];
      }
    };
    StartXaiTeamLinkRequest = class _StartXaiTeamLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiTeamLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiTeamLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiTeamLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiTeamLinkRequest, a, b2);
      }
      static $() {
        return ["StartXaiTeamLinkRequest|1 organization_id 9"];
      }
    };
    StartXaiTeamLinkResponse = class _StartXaiTeamLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiTeamLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiTeamLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiTeamLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiTeamLinkResponse, a, b2);
      }
      static $() {
        return ["StartXaiTeamLinkResponse|1 connect_url 9"];
      }
    };
    ConfirmXaiTeamLinkRequest = class _ConfirmXaiTeamLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.xaiTeamId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfirmXaiTeamLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfirmXaiTeamLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfirmXaiTeamLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfirmXaiTeamLinkRequest, a, b2);
      }
      static $() {
        return ["ConfirmXaiTeamLinkRequest|1 organization_id 9|2 xai_team_id 9"];
      }
    };
    ConfirmXaiTeamLinkResponse = class _ConfirmXaiTeamLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.linked = false;
        this.xaiTeamId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfirmXaiTeamLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfirmXaiTeamLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfirmXaiTeamLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfirmXaiTeamLinkResponse, a, b2);
      }
      static $() {
        return ["ConfirmXaiTeamLinkResponse|1 linked 8|2 xai_team_id 9"];
      }
    };
    CancelXaiTeamLinkProposalRequest = class _CancelXaiTeamLinkProposalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelXaiTeamLinkProposalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelXaiTeamLinkProposalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelXaiTeamLinkProposalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelXaiTeamLinkProposalRequest, a, b2);
      }
      static $() {
        return ["CancelXaiTeamLinkProposalRequest|1 organization_id 9"];
      }
    };
    CancelXaiTeamLinkProposalResponse = class _CancelXaiTeamLinkProposalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelXaiTeamLinkProposalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelXaiTeamLinkProposalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelXaiTeamLinkProposalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelXaiTeamLinkProposalResponse, a, b2);
      }
      static $() {
        return ["CancelXaiTeamLinkProposalResponse"];
      }
    };
    UnlinkXaiTeamRequest = class _UnlinkXaiTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkXaiTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkXaiTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkXaiTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkXaiTeamRequest, a, b2);
      }
      static $() {
        return ["UnlinkXaiTeamRequest|1 organization_id 9"];
      }
    };
    UnlinkXaiTeamResponse = class _UnlinkXaiTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkXaiTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkXaiTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkXaiTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkXaiTeamResponse, a, b2);
      }
      static $() {
        return ["UnlinkXaiTeamResponse"];
      }
    };
    GetXaiCursorTeamMergeStatusRequest = class _GetXaiCursorTeamMergeStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMergeStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMergeStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMergeStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMergeStatusRequest, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMergeStatusRequest|1 team_id 5"];
      }
    };
    GetXaiCursorTeamMergeStatusResponse = class _GetXaiCursorTeamMergeStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.merged = false;
        this.xaiTeamId = "";
        this.hasPendingProposal = false;
        this.proposedXaiTeamId = "";
        this.canConfirmProposal = false;
        this.checkoutState = XaiCursorTeamMergeCheckoutState.UNSPECIFIED;
        this.cart = [];
        this.hasPendingPurchase = false;
        this.canCreateXaiTeam = false;
        this.proposedXaiTeamName = "";
        this.actingAdminGrokEmail = "";
        this.adminReady = false;
        this.legacyPrivacyAcknowledgementRequired = false;
        this.intentPublicId = "";
        this.processingBlockCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMergeStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMergeStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMergeStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMergeStatusResponse, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMergeStatusResponse|1 enabled 8|2 merged 8|3 xai_team_id 9|4 merged_at_ms 3?|5 has_pending_proposal 8|6 proposed_xai_team_id 9|7 proposal_expires_at_ms 3?|8 can_confirm_proposal 8|9 checkout_state #0|10 cart #1*|11 has_pending_purchase 8|12 can_create_xai_team 8|13 proposed_xai_team_name 9|14 acting_admin_grok_linked 8?|15 legacy_billing_settlement #2?|16 acting_admin_grok_email 9|17 cursor_stripe_credit_balance_cents 3?|18 admin_ready 8|19 legacy_privacy_acknowledgement_required 8|20 wallet_ready 8?|21 intent_public_id 9|22 processing_block_code 9", XaiCursorTeamMergeCheckoutState, XaiCursorTeamCheckoutCartLine, LegacyBillingSettlement];
      }
    };
    XaiCursorTeamCheckoutCartLine = class _XaiCursorTeamCheckoutCartLine extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skuId = "";
        this.quantity = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamCheckoutCartLine().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamCheckoutCartLine().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamCheckoutCartLine().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamCheckoutCartLine, a, b2);
      }
      static $() {
        return ["XaiCursorTeamCheckoutCartLine|1 sku_id 9|2 quantity 5"];
      }
    };
    GetXaiCursorTeamMembershipPreviewRequest = class _GetXaiCursorTeamMembershipPreviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pageSize = 0;
        this.offset = 0;
        this.searchQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMembershipPreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMembershipPreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMembershipPreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMembershipPreviewRequest, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMembershipPreviewRequest|1 team_id 5|2 page_size 5|3 offset 5|4 search_query 9"];
      }
    };
    XaiCursorTeamMembershipPreviewCursorMember = class _XaiCursorTeamMembershipPreviewCursorMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.email = "";
        this.name = "";
        this.currentRole = XaiCursorTeamMemberRole.UNSPECIFIED;
        this.intendedRole = XaiCursorTeamMemberRole.UNSPECIFIED;
        this.cursorTeamRole = TeamRole.UNSPECIFIED;
        this.cursorBillingTier = TeamMemberBillingTier.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMembershipPreviewCursorMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMembershipPreviewCursorMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMembershipPreviewCursorMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMembershipPreviewCursorMember, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewCursorMember|1 user_id 5|2 email 9|3 name 9|4 selected_sku_id 9?|5 current_role #0|6 intended_role #0|7 cursor_team_role #1|8 cursor_billing_tier #2|9 effective_sku_id 9?", XaiCursorTeamMemberRole, TeamRole, TeamMemberBillingTier];
      }
    };
    XaiCursorTeamMembershipPreviewGrokMember = class _XaiCursorTeamMembershipPreviewGrokMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = "";
        this.email = "";
        this.givenName = "";
        this.familyName = "";
        this.previousSkuId = "";
        this.currentRole = XaiCursorTeamMemberRole.UNSPECIFIED;
        this.intendedRole = XaiCursorTeamMemberRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMembershipPreviewGrokMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMembershipPreviewGrokMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMembershipPreviewGrokMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMembershipPreviewGrokMember, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewGrokMember|1 user_id 9|2 email 9|3 given_name 9|4 family_name 9|5 selected_sku_id 9?|6 previous_sku_id 9|7 current_role #0|8 intended_role #0|9 effective_sku_id 9?", XaiCursorTeamMemberRole];
      }
    };
    XaiCursorTeamMembershipPreviewMatch = class _XaiCursorTeamMembershipPreviewMatch extends __protoMessage3116 {
      constructor(data) {
        super();
        this.email = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMembershipPreviewMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMembershipPreviewMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMembershipPreviewMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMembershipPreviewMatch, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewMatch|1 email 9|2 cursor_member #0|3 grok_member #1", XaiCursorTeamMembershipPreviewCursorMember, XaiCursorTeamMembershipPreviewGrokMember];
      }
    };
    GetXaiCursorTeamMembershipPreviewResponse = class _GetXaiCursorTeamMembershipPreviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.xaiRosterAvailable = false;
        this.matched = [];
        this.cursorOnly = [];
        this.grokOnly = [];
        this.xaiSeatAssignmentsAvailable = false;
        this.totalMemberCount = 0;
        this.filteredMemberCount = 0;
        this.nextOffset = 0;
        this.hasMore = false;
        this.skuCounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMembershipPreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMembershipPreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMembershipPreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMembershipPreviewResponse, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMembershipPreviewResponse|1 enabled 8|2 xai_roster_available 8|3 matched #0*|4 cursor_only #1*|5 grok_only #2*|6 xai_seat_assignments_available 8|7 total_member_count 5|8 filtered_member_count 5|9 next_offset 5|10 has_more 8|11 sku_counts #3*|12 monthly_total_micros 3?", XaiCursorTeamMembershipPreviewMatch, XaiCursorTeamMembershipPreviewCursorMember, XaiCursorTeamMembershipPreviewGrokMember, XaiCursorTeamMembershipPreviewSkuCount];
      }
    };
    XaiCursorTeamMembershipPreviewSkuCount = class _XaiCursorTeamMembershipPreviewSkuCount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skuId = "";
        this.memberCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMembershipPreviewSkuCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMembershipPreviewSkuCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMembershipPreviewSkuCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMembershipPreviewSkuCount, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMembershipPreviewSkuCount|1 sku_id 9|2 member_count 5"];
      }
    };
    XaiCursorTeamMemberRoleSelection = class _XaiCursorTeamMemberRoleSelection extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = 0;
        this.xaiUserId = "";
        this.role = XaiCursorTeamMemberRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMemberRoleSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMemberRoleSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMemberRoleSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMemberRoleSelection, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMemberRoleSelection|1 cursor_user_id 5|2 xai_user_id 9|3 role #0", XaiCursorTeamMemberRole];
      }
    };
    UpdateXaiCursorTeamMemberRolesRequest = class _UpdateXaiCursorTeamMemberRolesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.roleSelections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateXaiCursorTeamMemberRolesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateXaiCursorTeamMemberRolesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateXaiCursorTeamMemberRolesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateXaiCursorTeamMemberRolesRequest, a, b2);
      }
      static $() {
        return ["UpdateXaiCursorTeamMemberRolesRequest|1 team_id 5|2 role_selections #0*", XaiCursorTeamMemberRoleSelection];
      }
    };
    UpdateXaiCursorTeamMemberRolesResponse = class _UpdateXaiCursorTeamMemberRolesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateXaiCursorTeamMemberRolesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateXaiCursorTeamMemberRolesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateXaiCursorTeamMemberRolesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateXaiCursorTeamMemberRolesResponse, a, b2);
      }
      static $() {
        return ["UpdateXaiCursorTeamMemberRolesResponse"];
      }
    };
    StartXaiCursorTeamMergeRequest = class _StartXaiCursorTeamMergeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.redirectUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiCursorTeamMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiCursorTeamMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiCursorTeamMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiCursorTeamMergeRequest, a, b2);
      }
      static $() {
        return ["StartXaiCursorTeamMergeRequest|1 team_id 5|2 redirect_uri 9"];
      }
    };
    StartXaiCursorTeamMergeResponse = class _StartXaiCursorTeamMergeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiCursorTeamMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiCursorTeamMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiCursorTeamMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiCursorTeamMergeResponse, a, b2);
      }
      static $() {
        return ["StartXaiCursorTeamMergeResponse|1 connect_url 9"];
      }
    };
    GetXaiCursorTeamMergeGrokTeamsRequest = class _GetXaiCursorTeamMergeGrokTeamsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMergeGrokTeamsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMergeGrokTeamsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMergeGrokTeamsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMergeGrokTeamsRequest, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMergeGrokTeamsRequest|1 team_id 5"];
      }
    };
    XaiCursorTeamMergeGrokTeam = class _XaiCursorTeamMergeGrokTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.xaiTeamId = "";
        this.name = "";
        this.planTier = "";
        this.memberCount = 0;
        this.isBillingAdmin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMergeGrokTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMergeGrokTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMergeGrokTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMergeGrokTeam, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMergeGrokTeam|1 xai_team_id 9|2 name 9|3 plan_tier 9|4 member_count 5|5 is_billing_admin 8"];
      }
    };
    GetXaiCursorTeamMergeGrokTeamsResponse = class _GetXaiCursorTeamMergeGrokTeamsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = XaiCursorTeamMergeGrokTeamsState.UNSPECIFIED;
        this.signedInEmail = "";
        this.eligibleTeams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMergeGrokTeamsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMergeGrokTeamsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMergeGrokTeamsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMergeGrokTeamsResponse, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMergeGrokTeamsResponse|1 state #0|2 signed_in_email 9|3 eligible_teams #1*", XaiCursorTeamMergeGrokTeamsState, XaiCursorTeamMergeGrokTeam];
      }
    };
    SelectXaiCursorTeamMergeGrokTeamRequest = class _SelectXaiCursorTeamMergeGrokTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.xaiTeamId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectXaiCursorTeamMergeGrokTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectXaiCursorTeamMergeGrokTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectXaiCursorTeamMergeGrokTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectXaiCursorTeamMergeGrokTeamRequest, a, b2);
      }
      static $() {
        return ["SelectXaiCursorTeamMergeGrokTeamRequest|1 team_id 5|2 xai_team_id 9"];
      }
    };
    SelectXaiCursorTeamMergeGrokTeamResponse = class _SelectXaiCursorTeamMergeGrokTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        this.intentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectXaiCursorTeamMergeGrokTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectXaiCursorTeamMergeGrokTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectXaiCursorTeamMergeGrokTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectXaiCursorTeamMergeGrokTeamResponse, a, b2);
      }
      static $() {
        return ["SelectXaiCursorTeamMergeGrokTeamResponse|1 success 8|2 selected_team #0|3 intent_public_id 9", XaiCursorTeamMergeGrokTeam];
      }
    };
    ConfirmXaiCursorTeamMergeRequest = class _ConfirmXaiCursorTeamMergeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.xaiTeamId = "";
        this.skuSelections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfirmXaiCursorTeamMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfirmXaiCursorTeamMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfirmXaiCursorTeamMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfirmXaiCursorTeamMergeRequest, a, b2);
      }
      static $() {
        return ["ConfirmXaiCursorTeamMergeRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 checkout_outcome #1?", XaiCursorTeamMemberSkuSelection, IndividualUnificationCheckoutOutcome];
      }
    };
    XaiCursorTeamMemberSkuSelection = class _XaiCursorTeamMemberSkuSelection extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = 0;
        this.skuId = "";
        this.xaiUserId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMemberSkuSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMemberSkuSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMemberSkuSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMemberSkuSelection, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMemberSkuSelection|1 cursor_user_id 5|2 sku_id 9|3 xai_user_id 9"];
      }
    };
    XaiCursorTeamMemberRemoval = class _XaiCursorTeamMemberRemoval extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = 0;
        this.xaiUserId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMemberRemoval().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMemberRemoval().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMemberRemoval().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMemberRemoval, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMemberRemoval|1 cursor_user_id 5|2 xai_user_id 9"];
      }
    };
    XaiCursorTeamMemberPair = class _XaiCursorTeamMemberPair extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = 0;
        this.xaiUserId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCursorTeamMemberPair().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCursorTeamMemberPair().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCursorTeamMemberPair().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCursorTeamMemberPair, a, b2);
      }
      static $() {
        return ["XaiCursorTeamMemberPair|1 cursor_user_id 5|2 xai_user_id 9"];
      }
    };
    ConfirmXaiCursorTeamMergeResponse = class _ConfirmXaiCursorTeamMergeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.merged = false;
        this.xaiTeamId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfirmXaiCursorTeamMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfirmXaiCursorTeamMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfirmXaiCursorTeamMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfirmXaiCursorTeamMergeResponse, a, b2);
      }
      static $() {
        return ["ConfirmXaiCursorTeamMergeResponse|1 merged 8|2 xai_team_id 9"];
      }
    };
    PrepareXaiCursorTeamMergeCheckoutRequest = class _PrepareXaiCursorTeamMergeCheckoutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.xaiTeamId = "";
        this.skuSelections = [];
        this.removals = [];
        this.pairs = [];
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareXaiCursorTeamMergeCheckoutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareXaiCursorTeamMergeCheckoutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareXaiCursorTeamMergeCheckoutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareXaiCursorTeamMergeCheckoutRequest, a, b2);
      }
      static $() {
        return ["PrepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 xai_team_id 9|3 sku_selections #0*|4 marketing_opted_out 8?|5 default_sku_id 9?|6 removals #1*|7 pairs #2*|8 legacy_privacy_acknowledged 8", XaiCursorTeamMemberSkuSelection, XaiCursorTeamMemberRemoval, XaiCursorTeamMemberPair];
      }
    };
    PrepareXaiCursorTeamMergeCheckoutResponse = class _PrepareXaiCursorTeamMergeCheckoutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.xaiTeamId = "";
        this.cart = [];
        this.checkoutState = XaiCursorTeamMergeCheckoutState.UNSPECIFIED;
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareXaiCursorTeamMergeCheckoutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareXaiCursorTeamMergeCheckoutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareXaiCursorTeamMergeCheckoutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareXaiCursorTeamMergeCheckoutResponse, a, b2);
      }
      static $() {
        return ["PrepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 cart #0*|3 checkout_state #1|4 legacy_privacy_acknowledgement_required 8", XaiCursorTeamCheckoutCartLine, XaiCursorTeamMergeCheckoutState];
      }
    };