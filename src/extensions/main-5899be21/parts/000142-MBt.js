class MBt extends $2 {
      constructor(t) {
        super(), this.events = [], this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MBt, t, r);
      }
      static $() {
        return ["GetOrganizationAuditLogsResponse|1 events #0*|2 total_count 5", $Bt];
      }
    }
    class $Bt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.createdAt = "", this.eventId = "", this.timestamp = "", this.requestId = "", this.authId = "", this.ghostMode = !1, this.teamId = "", this.ipAddress = "", this.userEmail = "", this.eventType = "", this.eventData = "", this.orgId = "", this.applicationType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Bt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Bt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Bt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Bt, t, r);
      }
      static $() {
        return ["AuditLogEvent|1 id 3|2 created_at 9|3 event_id 9|4 timestamp 9|5 request_id 9|6 auth_id 9|7 ghost_mode 8|8 team_id 9|9 ip_address 9|10 user_email 9|11 event_type 9|12 event_data 9|13 org_id 9|14 application_type 9"];
      }
    }
    class DBt extends $2 {
      constructor(t) {
        super(), this.inviteCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DBt, t, r);
      }
      static $() {
        return ["RevokeTeamInviteLinkRequest|1 invite_code 9"];
      }
    }
    class FBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FBt, t, r);
      }
      static $() {
        return ["RevokeTeamInviteLinkResponse"];
      }
    }
    class LBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LBt, t, r);
      }
      static $() {
        return ["ListTeamInviteLinksRequest|1 team_id 5"];
      }
    }
    class GBt extends $2 {
      constructor(t) {
        super(), this.inviteLink = "", this.validUntil = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GBt, t, r);
      }
      static $() {
        return ["InviteLinkInfo|1 invite_link 9|2 valid_until 3"];
      }
    }
    class zBt extends $2 {
      constructor(t) {
        super(), this.inviteLinks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zBt, t, r);
      }
      static $() {
        return ["ListTeamInviteLinksResponse|1 invite_links #0*", GBt];
      }
    }
    class KBt extends $2 {
      constructor(t) {
        super(), this.inviteId = "", this.email = "", this.role = O5.UNSPECIFIED, this.expiresAt = a.protoInt64.zero, this.purchaseState = j4.UNSPECIFIED, this.canResend = !1, this.recipientJoined = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KBt, t, r);
      }
      static $() {
        return ["TeamPendingInvite|1 invite_id 9|2 email 9|3 role #0|4 billing_tier #1?|5 invited_by_email 9?|6 created_at 3?|7 expires_at 3|8 purchase_state #2|9 purchase_attempt 5?|10 can_resend 8|11 recipient_joined 8|12 merged_seat_tier #3?", O5, N5, j4, M5];
      }
    }
    class jBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jBt, t, r);
      }
      static $() {
        return ["ListTeamPendingInvitesRequest|1 team_id 5"];
      }
    }
    class VBt extends $2 {
      constructor(t) {
        super(), this.invites = [], this.membershipManaged = !1, this.truncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VBt, t, r);
      }
      static $() {
        return ["ListTeamPendingInvitesResponse|1 invites #0*|2 membership_managed 8|3 truncated 8", KBt];
      }
    }
    class HBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.inviteId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HBt, t, r);
      }
      static $() {
        return ["RevokeTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
      }
    }
    class WBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WBt, t, r);
      }
      static $() {
        return ["RevokeTeamPendingInviteResponse"];
      }
    }
    class QBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.inviteId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QBt, t, r);
      }
      static $() {
        return ["ResendTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
      }
    }
    class YBt extends $2 {
      constructor(t) {
        super(), this.expiresAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YBt, t, r);
      }
      static $() {
        return ["ResendTeamPendingInviteResponse|1 expires_at 3"];
      }
    }
    class XBt extends $2 {
      constructor(t) {
        super(), this.firstName = "", this.lastName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XBt, t, r);
      }
      static $() {
        return ["UpdateUserNameRequest|1 first_name 9|2 last_name 9"];
      }
    }
    class ZBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZBt, t, r);
      }
      static $() {
        return ["UpdateUserNameResponse"];
      }
    }
    class tqt extends $2 {
      constructor(t) {
        super(), this.contentType = "", this.bytes = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tqt, t, r);
      }
      static $() {
        return ["UploadUserProfilePictureRequest|1 content_type 9|2 bytes 12"];
      }
    }
    class rqt extends $2 {
      constructor(t) {
        super(), this.profilePictureUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rqt, t, r);
      }
      static $() {
        return ["UploadUserProfilePictureResponse|1 profile_picture_url 9"];
      }
    }
    class eqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eqt, t, r);
      }
      static $() {
        return ["UpdateUserProfilePictureRequest|1 profile_picture_url 9?"];
      }
    }
    class nqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nqt, t, r);
      }
      static $() {
        return ["UpdateUserProfilePictureResponse|1 profile_picture_url 9?"];
      }
    }
    class sqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sqt, t, r);
      }
      static $() {
        return ["ListInvoicesRequest|1 team_id 5?|2 page 5?|3 page_size 5?|4 status 9?"];
      }
    }
    class iqt extends $2 {
      constructor(t) {
        super(), this.invoiceId = "", this.date = a.protoInt64.zero, this.amountCents = 0, this.currency = "", this.status = "", this.hostedInvoiceUrl = "", this.refundAmount = 0, this.description = "", this.isMidMonthInvoice = !1, this.invoicePdfUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iqt, t, r);
      }
      static $() {
        return ["InvoiceInfo|1 invoice_id 9|2 date 3|3 amount_cents 5|4 currency 9|5 status 9|6 hosted_invoice_url 9|7 refund_amount 5|8 description 9|9 is_mid_month_invoice 8|10 invoice_pdf_url 9"];
      }
    }
    class oqt extends $2 {
      constructor(t) {
        super(), this.invoices = [], this.total = 0, this.totalPages = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oqt, t, r);
      }
      static $() {
        return ["ListInvoicesResponse|1 invoices #0*|2 total 5|3 total_pages 5|4 has_more 8?", iqt];
      }
    }
    class aqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aqt, t, r);
      }
      static $() {
        return ["ListUnifiedInvoicesRequest|1 team_id 5?"];
      }
    }
    class uqt extends $2 {
      constructor(t) {
        super(), this.invoiceId = "", this.invoiceReference = "", this.kind = V4.UNSPECIFIED, this.status = H4.UNSPECIFIED, this.source = W4.UNSPECIFIED, this.issuedAtMs = a.protoInt64.zero, this.amountCents = a.protoInt64.zero, this.currency = "", this.description = "", this.pdfUrl = "", this.pdfAssetKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uqt, t, r);
      }
      static $() {
        return ["UnifiedInvoice|1 invoice_id 9|2 invoice_reference 9|3 kind #0|4 status #1|5 source #2|6 issued_at_ms 3|7 period_start_ms 3?|8 period_end_ms 3?|9 amount_cents 3|10 currency 9|11 description 9|12 pdf_url 9|13 pdf_asset_key 9", V4, H4, W4];
      }
    }
    class cqt extends $2 {
      constructor(t) {
        super(), this.invoices = [], this.unavailableSources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cqt, t, r);
      }
      static $() {
        return ["ListUnifiedInvoicesResponse|1 invoices #0*|2 unavailable_sources #1*", uqt, W4];
      }
    }
    class lqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lqt, t, r);
      }
      static $() {
        return ["ListBlockingCheckoutInvoicesRequest"];
      }
    }
    class mqt extends $2 {
      constructor(t) {
        super(), this.invoices = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mqt, t, r);
      }
      static $() {
        return ["ListBlockingCheckoutInvoicesResponse|1 invoices #0*", iqt];
      }
    }
    class dqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dqt, t, r);
      }
      static $() {
        return ["ListPayableTeamInvoicesRequest"];
      }
    }
    class fqt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.subscriptionStatus = "", this.invoices = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fqt, t, r);
      }
      static $() {
        return ["PayableTeamInvoices|1 team_id 5|2 team_name 9|3 subscription_status 9|4 invoices #0*", iqt];
      }
    }
    class pqt extends $2 {
      constructor(t) {
        super(), this.teams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pqt, t, r);
      }
      static $() {
        return ["ListPayableTeamInvoicesResponse|1 teams #0*", fqt];
      }
    }
    class hqt extends $2 {
      constructor(t) {
        super(), this.inferredPrivacyMode = Ye.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hqt, t, r);
      }
      static $() {
        return ["GetUserPrivacyModeRequest|1 inferred_privacy_mode #0|2 team_id 5?", Ye];
      }
    }
    class gqt extends $2 {
      constructor(t) {
        super(), this.privacyMode = Ye.UNSPECIFIED, this.hoursRemainingInGracePeriod = 0, this.isEnforcedByTeam = !1, this.isNotMigratedToServerSourceOfTruth = !1, this.partnerDataShare = !1, this.hasAcknowledgedGracePeriodDisclaimer = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gqt, t, r);
      }
      static $() {
        return ["GetUserPrivacyModeResponse|1 privacy_mode #0|2 hours_remaining_in_grace_period 5|3 is_enforced_by_team 8|4 is_not_migrated_to_server_source_of_truth 8|5 partner_data_share 8|6 has_acknowledged_grace_period_disclaimer 8|7 account_privacy_mode #0?", Ye];
      }
    }
    class _qt extends $2 {
      constructor(t) {
        super(), this.privacyMode = Ye.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _qt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _qt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _qt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_qt, t, r);
      }
      static $() {
        return ["SetUserPrivacyModeRequest|1 privacy_mode #0", Ye];
      }
    }
    class yqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yqt, t, r);
      }
      static $() {
        return ["SetUserPrivacyModeResponse"];
      }
    }
    class wqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wqt, t, r);
      }
      static $() {
        return ["WebAcknowledgeGracePeriodDisclaimerRequest"];
      }
    }
    class Jqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jqt, t, r);
      }
      static $() {
        return ["WebAcknowledgeGracePeriodDisclaimerResponse"];
      }
    }
    class Sqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sqt, t, r);
      }
      static $() {
        return ["SkipPrivacyModeGracePeriodRequest"];
      }
    }
    class Bqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bqt, t, r);
      }
      static $() {
        return ["SkipPrivacyModeGracePeriodResponse"];
      }
    }
    class qqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qqt, t, r);
      }
      static $() {
        return ["NeedsPrivacyModeMigrationRequest"];
      }
    }
    class bqt extends $2 {
      constructor(t) {
        super(), this.needsMigration = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bqt, t, r);
      }
      static $() {
        return ["NeedsPrivacyModeMigrationResponse|1 needs_migration 8"];
      }
    }
    class vqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vqt, t, r);
      }
      static $() {
        return ["GetRemainingRefundsRequest"];
      }
    }
    class kqt extends $2 {
      constructor(t) {
        super(), this.remainingRefunds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kqt, t, r);
      }
      static $() {
        return ["GetRemainingRefundsResponse|1 remaining_refunds 5"];
      }
    }
    class Pqt extends $2 {
      constructor(t) {
        super(), this.serviceType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pqt, t, r);
      }
      static $() {
        return ["GetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 service_account_id 9?"];
      }
    }
    class Iqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iqt, t, r);
      }
      static $() {
        return ["GetServiceAccountSpendLimitResponse|1 spend_limit_cents 5?|2 current_spend_cents 5?|3 is_in_free_trial 8?|4 free_trial_expires_at 3?"];
      }
    }
    class Tqt extends $2 {
      constructor(t) {
        super(), this.serviceType = "", this.spendLimitCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tqt, t, r);
      }
      static $() {
        return ["SetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 spend_limit_cents 5|4 service_account_id 9?|5 clear_spend_limit 8?"];
      }
    }
    class xqt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xqt, t, r);
      }
      static $() {
        return ["SetServiceAccountSpendLimitResponse|1 success 8"];
      }
    }
    class Eqt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, this.hardLimitDollars = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eqt, t, r);
      }
      static $() {
        return ["SetUserHardLimitRequest|1 team_id 5|2 user_id 5|3 hard_limit_dollars 5"];
      }
    }
    class Rqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rqt, t, r);
      }
      static $() {
        return ["SetUserHardLimitResponse"];
      }
    }
    class Cqt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, this.monthlyLimitDollars = 0, this.clearFirstPartyModelsAdditionalBudgetDollars = !1, this.clearFirstPartyModelsAdditionalBudgetUnlimited = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cqt, t, r);
      }
      static $() {
        return ["SetUserMonthlyLimitRequest|1 team_id 5|2 user_id 5|3 monthly_limit_dollars 5|4 first_party_models_additional_budget_dollars 5?|5 clear_first_party_models_additional_budget_dollars 8|6 first_party_models_additional_budget_unlimited 8?|7 clear_first_party_models_additional_budget_unlimited 8"];
      }
    }
    class Uqt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uqt, t, r);
      }
      static $() {
        return ["SetUserMonthlyLimitResponse"];
      }
    }
    class Aqt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aqt, t, r);
      }
      static $() {
        return ["SetTeamNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
      }
    }
    class Oqt extends $2 {
      constructor(t) {
        super(), this.consented = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oqt, t, r);
      }
      static $() {
        return ["SetTeamNoZdrModelConsentResponse|1 consented 8"];
      }
    }
    class Nqt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nqt, t, r);
      }
      static $() {
        return ["SetOrganizationNoZdrModelConsentRequest|1 organization_id 9|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
      }
    }
    class Mqt extends $2 {
      constructor(t) {
        super(), this.consented = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mqt, t, r);
      }
      static $() {
        return ["SetOrganizationNoZdrModelConsentResponse|1 consented 8"];
      }
    }
    class $qt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $qt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $qt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $qt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($qt, t, r);
      }
      static $() {
        return ["GetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9"];
      }
    }
    class Dqt extends $2 {
      constructor(t) {
        super(), this.disabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dqt, t, r);
      }
      static $() {
        return ["GetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
      }
    }
    class Fqt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.disabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fqt, t, r);
      }
      static $() {
        return ["SetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9|2 disabled 8"];
      }
    }
    class Lqt extends $2 {
      constructor(t) {
        super(), this.disabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lqt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lqt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lqt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lqt, t, r);
      }
      static $() {
        return ["SetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
      }
    }