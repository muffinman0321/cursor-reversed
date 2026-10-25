class Wut extends $2 {
      constructor(t) {
        super(), this.available = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wut, t, r);
      }
      static $() {
        return ["GetSlackSettingsResponse|1 available 8"];
      }
    }
    class Qut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qut, t, r);
      }
      static $() {
        return ["GetSlackInstallUrlRequest|1 team_id 5|2 repo_url 9?|3 source #0?|4 attempt_id 9?|5 grok_bot_callback_url 9?|6 site #1?", z5, K5];
      }
    }
    class Yut extends $2 {
      constructor(t) {
        super(), this.url = "", this.source = z5.UNSPECIFIED, this.attemptId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yut, t, r);
      }
      static $() {
        return ["GetSlackInstallUrlResponse|1 url 9|2 source #0|3 attempt_id 9", z5];
      }
    }
    class Xut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xut, t, r);
      }
      static $() {
        return ["GetPublicSlackInstallUrlRequest|1 source #0?|2 attempt_id 9?", z5];
      }
    }
    class Zut extends $2 {
      constructor(t) {
        super(), this.url = "", this.source = z5.UNSPECIFIED, this.attemptId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zut, t, r);
      }
      static $() {
        return ["GetPublicSlackInstallUrlResponse|1 url 9|2 source #0|3 attempt_id 9", z5];
      }
    }
    class tct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tct, t, r);
      }
      static $() {
        return ["GetPublicSlackInstallUrlWithUserScopesRequest|1 source #0?|2 attempt_id 9?", z5];
      }
    }
    class rct extends $2 {
      constructor(t) {
        super(), this.url = "", this.source = z5.UNSPECIFIED, this.attemptId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rct, t, r);
      }
      static $() {
        return ["GetPublicSlackInstallUrlWithUserScopesResponse|1 url 9|2 source #0|3 attempt_id 9", z5];
      }
    }
    class ect extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ect().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ect().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ect().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ect, t, r);
      }
      static $() {
        return ["GetSlackModelOptionsRequest"];
      }
    }
    class nct extends $2 {
      constructor(t) {
        super(), this.modelOptions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nct, t, r);
      }
      static $() {
        return ["GetSlackModelOptionsResponse|1 model_options 9*"];
      }
    }
    class sct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sct, t, r);
      }
      static $() {
        return ["GetTeamMembersRequest|1 team_id 5|2 include_org_admins 8?"];
      }
    }
    class ict extends $2 {
      constructor(t) {
        super(), this.name = "", this.email = "", this.id = 0, this.role = O5.UNSPECIFIED, this.isRemoved = !1, this.billingTier = N5.UNSPECIFIED, this.pendingBillingTier = N5.UNSPECIFIED, this.roleIsManaged = !1, this.isOrgAdmin = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ict().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ict().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ict().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ict, t, r);
      }
      static $() {
        return ["TeamMember|1 name 9|4 email 9|2 id 5|3 role #0|5 is_removed 8|6 billing_tier #1|7 pending_billing_tier #1|8 role_is_managed 8|10 is_org_admin 8|11 merged_seat_tier #2?|12 profile_picture_url 9?", O5, N5, M5];
      }
    }
    class oct extends $2 {
      constructor(t) {
        super(), this.name = "", this.id = 0, this.email = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oct, t, r);
      }
      static $() {
        return ["TeamOrgAdmin|1 name 9|2 id 5|3 email 9"];
      }
    }
    class act extends $2 {
      constructor(t) {
        super(), this.teamMembers = [], this.userId = 0, this.isScimSynced = !1, this.orgAdmins = [], this.mergedSeatRail = !1, this.teamLinkedToOrganization = !1, this.inviteSeatTierEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new act().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new act().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new act().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(act, t, r);
      }
      static $() {
        return ["GetTeamMembersResponse|1 team_members #0*|2 user_id 5|3 is_scim_synced 8|4 org_admins #1*|5 merged_seat_rail 8|6 team_linked_to_organization 8|7 invite_seat_tier_enabled 8|8 former_personal_owner_user_id 5?", ict, oct];
      }
    }
    class uct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uct, t, r);
      }
      static $() {
        return ["GetTeamInviteLinkRequest|1 team_id 5|3 create_if_missing 8?|4 billing_tier #0?|5 role #1?|6 merged_seat_tier #2?", N5, O5, M5];
      }
    }
    class cct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cct, t, r);
      }
      static $() {
        return ["GetTeamInviteLinkResponse|1 invite_link 9?"];
      }
    }
    class lct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.email = "", this.role = O5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lct, t, r);
      }
      static $() {
        return ["SendTeamInviteRequest|1 team_id 5|2 email 9|3 role #0|4 message 9?|5 billing_tier #1?|7 onboarding 9?|8 merged_seat_tier #2?", O5, N5, M5];
      }
    }
    class mct extends $2 {
      constructor(t) {
        super(), this.validUntil = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mct, t, r);
      }
      static $() {
        return ["SendTeamInviteResponse|1 valid_until 3"];
      }
    }
    class dct extends $2 {
      constructor(t) {
        super(), this.connectionId = a.protoInt64.zero, this.provider = j5.UNSPECIFIED, this.providerAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dct, t, r);
      }
      static $() {
        return ["ContactImportConnectionSummary|1 connection_id 3|2 provider #0|3 provider_account_id 9|4 provider_workspace_id 9?|5 provider_account_email 9?|6 last_synced_at_ms 3?|7 latest_sync_status #1?|8 latest_sync_total_contacts 5?|9 latest_sync_completed_at_ms 3?", j5, V5];
      }
    }
    class fct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fct, t, r);
      }
      static $() {
        return ["ListContactImportConnectionsRequest"];
      }
    }
    class pct extends $2 {
      constructor(t) {
        super(), this.connections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pct, t, r);
      }
      static $() {
        return ["ListContactImportConnectionsResponse|1 connections #0*", dct];
      }
    }
    class hct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hct, t, r);
      }
      static $() {
        return ["GetGoogleContactImportAuthUrlRequest"];
      }
    }
    class gct extends $2 {
      constructor(t) {
        super(), this.authUrl = "", this.csrfToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gct, t, r);
      }
      static $() {
        return ["GetGoogleContactImportAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
      }
    }
    class _ct extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _ct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _ct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _ct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_ct, t, r);
      }
      static $() {
        return ["ConnectGoogleContactImportCallbackRequest|1 code 9|2 state 9"];
      }
    }
    class yct extends $2 {
      constructor(t) {
        super(), this.connectionId = a.protoInt64.zero, this.syncRunId = a.protoInt64.zero, this.totalContacts = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yct, t, r);
      }
      static $() {
        return ["ConnectGoogleContactImportCallbackResponse|1 connection_id 3|2 sync_run_id 3|3 total_contacts 5"];
      }
    }
    class wct extends $2 {
      constructor(t) {
        super(), this.contactId = a.protoInt64.zero, this.providerContactId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wct, t, r);
      }
      static $() {
        return ["ContactImportContactRow|1 contact_id 3|2 provider_contact_id 9|3 display_name 9?|4 given_name 9?|5 family_name 9?|6 primary_email 9?|7 normalized_email 9?|8 photo_url 9?"];
      }
    }
    class Jct extends $2 {
      constructor(t) {
        super(), this.connectionId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jct, t, r);
      }
      static $() {
        return ["ListContactImportContactsRequest|1 connection_id 3|2 limit 5?|3 normalized_email_query 9?|4 after_contact_id 3?"];
      }
    }
    class Sct extends $2 {
      constructor(t) {
        super(), this.contacts = [], this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sct, t, r);
      }
      static $() {
        return ["ListContactImportContactsResponse|1 contacts #0*|2 total_count 5", wct];
      }
    }
    class Bct extends $2 {
      constructor(t) {
        super(), this.contactId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bct, t, r);
      }
      static $() {
        return ["GetContactImportAvatarRequest|1 contact_id 3"];
      }
    }
    class qct extends $2 {
      constructor(t) {
        super(), this.bytes = new Uint8Array(0), this.contentType = "", this.etag = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qct, t, r);
      }
      static $() {
        return ["GetContactImportAvatarResponse|1 bytes 12|2 content_type 9|3 etag 9"];
      }
    }
    class bct extends $2 {
      constructor(t) {
        super(), this.connectionId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bct, t, r);
      }
      static $() {
        return ["DisconnectContactImportConnectionRequest|1 connection_id 3"];
      }
    }
    class vct extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vct, t, r);
      }
      static $() {
        return ["DisconnectContactImportConnectionResponse|1 success 8"];
      }
    }
    class kct extends $2 {
      constructor(t) {
        super(), this.inviteCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kct, t, r);
      }
      static $() {
        return ["AcceptInviteRequest|1 invite_code 9|2 castle_request_token 9?|3 invite_ref 9?"];
      }
    }
    class Pct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pct, t, r);
      }
      static $() {
        return ["AcceptInviteResponse|1 team_id 5"];
      }
    }
    class Ict extends $2 {
      constructor(t) {
        super(), this.inviteCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ict().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ict().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ict().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ict, t, r);
      }
      static $() {
        return ["GetTeamInviteMetadataRequest|1 invite_code 9"];
      }
    }
    class Tct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.inviterName = "", this.inviterEmail = "", this.inviteeEmailMatchesAuthenticatedUser = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tct, t, r);
      }
      static $() {
        return ["GetTeamInviteMetadataResponse|1 team_id 5|2 team_name 9|3 inviter_name 9|4 inviter_email 9|5 invitee_email_matches_authenticated_user 8|6 invite_has_bound_recipient 8?"];
      }
    }
    class xct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xct, t, r);
      }
      static $() {
        return ["CreateTeamApiKeyRequest|1 team_id 5|2 name 9|3 scopes 9*|4 expires_at 3?"];
      }
    }
    class Ect extends $2 {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ect().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ect().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ect().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ect, t, r);
      }
      static $() {
        return ["CreateTeamApiKeyResponse|1 api_key 9"];
      }
    }
    class Rct extends $2 {
      constructor(t) {
        super(), this.automationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rct, t, r);
      }
      static $() {
        return ["CreateAutomationWebhookApiKeyRequest|1 automation_id 9|2 name 9?"];
      }
    }
    class Cct extends $2 {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cct, t, r);
      }
      static $() {
        return ["CreateAutomationWebhookApiKeyResponse|1 api_key 9"];
      }
    }
    class Uct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.id = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uct, t, r);
      }
      static $() {
        return ["RevokeTeamApiKeyRequest|1 team_id 5|2 id 5"];
      }
    }
    class Act extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Act().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Act().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Act().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Act, t, r);
      }
      static $() {
        return ["RevokeTeamApiKeyResponse"];
      }
    }
    class Oct extends $2 {
      constructor(t) {
        super(), this.id = 0, this.maskedKey = "", this.name = "", this.createdAt = a.protoInt64.zero, this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oct, t, r);
      }
      static $() {
        return ["ApiKey|1 id 5|2 masked_key 9|3 name 9|4 created_at 3|5 service_account_name 9?|6 scopes 9*|7 expires_at 3?"];
      }
    }
    class Nct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nct, t, r);
      }
      static $() {
        return ["ListTeamApiKeysRequest|1 team_id 5"];
      }
    }
    class Mct extends $2 {
      constructor(t) {
        super(), this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mct, t, r);
      }
      static $() {
        return ["ListTeamApiKeysResponse|1 api_keys #0*", Oct];
      }
    }
    class $ct extends $2 {
      constructor(t) {
        super(), this.apiKeyId = "", this.maskedKey = "", this.name = "", this.createdAt = a.protoInt64.zero, this.disabled = !1, this.acls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $ct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $ct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $ct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($ct, t, r);
      }
      static $() {
        return ["GrokApiKey|1 api_key_id 9|2 masked_key 9|3 name 9|4 created_at 3|5 expires_at 3?|6 disabled 8|7 acls 9*"];
      }
    }
    class Dct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dct, t, r);
      }
      static $() {
        return ["GetPersonalGrokApiKeyTeamRequest"];
      }
    }
    class Fct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.paymentMethodRequired = !1, this.addCreditsAvailable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fct, t, r);
      }
      static $() {
        return ["GetPersonalGrokApiKeyTeamResponse|1 team_id 5|2 payment_method_required 8|3 add_credits_available 8"];
      }
    }
    class Lct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lct, t, r);
      }
      static $() {
        return ["ListGrokApiKeysRequest|1 team_id 5"];
      }
    }
    class Gct extends $2 {
      constructor(t) {
        super(), this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gct, t, r);
      }
      static $() {
        return ["ListGrokApiKeysResponse|1 api_keys #0*|2 team_linked 8?|3 user_linked 8?", $ct];
      }
    }
    class zct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.acls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zct, t, r);
      }
      static $() {
        return ["CreateGrokApiKeyRequest|1 team_id 5|2 name 9|3 expires_at 3?|4 acls 9*|5 requests_per_minute 5?|6 requests_per_second 5?|7 tokens_per_minute 3?"];
      }
    }
    class Kct extends $2 {
      constructor(t) {
        super(), this.apiKey = "", this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kct, t, r);
      }
      static $() {
        return ["CreateGrokApiKeyResponse|1 api_key 9|2 api_key_id 9|3 requests_per_minute 5?|4 requests_per_second 5?|5 tokens_per_minute 3?"];
      }
    }
    class jct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jct, t, r);
      }
      static $() {
        return ["DeleteGrokApiKeyRequest|1 team_id 5|2 api_key_id 9"];
      }
    }
    class Vct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vct, t, r);
      }
      static $() {
        return ["DeleteGrokApiKeyResponse"];
      }
    }
    class Hct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.apiKeyId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hct, t, r);
      }
      static $() {
        return ["UpdateGrokApiKeyRequest|1 team_id 5|2 api_key_id 9|3 name 9"];
      }
    }
    class Wct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wct, t, r);
      }
      static $() {
        return ["UpdateGrokApiKeyResponse"];
      }
    }
    class Qct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.apiKeyId = "", this.acls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qct, t, r);
      }
      static $() {
        return ["SetGrokApiKeyAclsRequest|1 team_id 5|2 api_key_id 9|3 acls 9*"];
      }
    }
    class Yct extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yct, t, r);
      }
      static $() {
        return ["SetGrokApiKeyAclsResponse"];
      }
    }
    class Xct extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xct, t, r);
      }
      static $() {
        return ["RotateGrokApiKeyRequest|1 team_id 5|2 api_key_id 9"];
      }
    }
    class Zct extends $2 {
      constructor(t) {
        super(), this.apiKey = "", this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zct, t, r);
      }
      static $() {
        return ["RotateGrokApiKeyResponse|1 api_key 9|2 api_key_id 9"];
      }
    }