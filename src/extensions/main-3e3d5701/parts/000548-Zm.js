class Zm extends R {
        constructor(e) {
          super(), this.teamMembers = [], this.userId = 0, this.isScimSynced = !1, this.orgAdmins = [], this.mergedSeatRail = !1, this.teamLinkedToOrganization = !1, this.inviteSeatTierEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zm, e, t);
        }
        static $() {
          return ["GetTeamMembersResponse|1 team_members #0*|2 user_id 5|3 is_scim_synced 8|4 org_admins #1*|5 merged_seat_rail 8|6 team_linked_to_organization 8|7 invite_seat_tier_enabled 8|8 former_personal_owner_user_id 5?", Qm, Xm];
        }
      }
      class eh extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eh, e, t);
        }
        static $() {
          return ["GetTeamInviteLinkRequest|1 team_id 5|3 create_if_missing 8?|4 billing_tier #0?|5 role #1?|6 merged_seat_tier #2?", Pe, Ce, Ae];
        }
      }
      class th extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new th().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new th().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new th().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(th, e, t);
        }
        static $() {
          return ["GetTeamInviteLinkResponse|1 invite_link 9?"];
        }
      }
      class rh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.email = "", this.role = Ce.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rh, e, t);
        }
        static $() {
          return ["SendTeamInviteRequest|1 team_id 5|2 email 9|3 role #0|4 message 9?|5 billing_tier #1?|7 onboarding 9?|8 merged_seat_tier #2?", Ce, Pe, Ae];
        }
      }
      class nh extends R {
        constructor(e) {
          super(), this.validUntil = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nh, e, t);
        }
        static $() {
          return ["SendTeamInviteResponse|1 valid_until 3"];
        }
      }
      class sh extends R {
        constructor(e) {
          super(), this.connectionId = n.protoInt64.zero, this.provider = Ne.UNSPECIFIED, this.providerAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sh, e, t);
        }
        static $() {
          return ["ContactImportConnectionSummary|1 connection_id 3|2 provider #0|3 provider_account_id 9|4 provider_workspace_id 9?|5 provider_account_email 9?|6 last_synced_at_ms 3?|7 latest_sync_status #1?|8 latest_sync_total_contacts 5?|9 latest_sync_completed_at_ms 3?", Ne, Fe];
        }
      }
      class oh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oh, e, t);
        }
        static $() {
          return ["ListContactImportConnectionsRequest"];
        }
      }
      class ih extends R {
        constructor(e) {
          super(), this.connections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ih().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ih().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ih().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ih, e, t);
        }
        static $() {
          return ["ListContactImportConnectionsResponse|1 connections #0*", sh];
        }
      }
      class ah extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ah().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ah().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ah().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ah, e, t);
        }
        static $() {
          return ["GetGoogleContactImportAuthUrlRequest"];
        }
      }
      class ch extends R {
        constructor(e) {
          super(), this.authUrl = "", this.csrfToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ch().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ch().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ch().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ch, e, t);
        }
        static $() {
          return ["GetGoogleContactImportAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
        }
      }
      class lh extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lh, e, t);
        }
        static $() {
          return ["ConnectGoogleContactImportCallbackRequest|1 code 9|2 state 9"];
        }
      }
      class uh extends R {
        constructor(e) {
          super(), this.connectionId = n.protoInt64.zero, this.syncRunId = n.protoInt64.zero, this.totalContacts = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uh, e, t);
        }
        static $() {
          return ["ConnectGoogleContactImportCallbackResponse|1 connection_id 3|2 sync_run_id 3|3 total_contacts 5"];
        }
      }
      class dh extends R {
        constructor(e) {
          super(), this.contactId = n.protoInt64.zero, this.providerContactId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dh, e, t);
        }
        static $() {
          return ["ContactImportContactRow|1 contact_id 3|2 provider_contact_id 9|3 display_name 9?|4 given_name 9?|5 family_name 9?|6 primary_email 9?|7 normalized_email 9?|8 photo_url 9?"];
        }
      }
      class ph extends R {
        constructor(e) {
          super(), this.connectionId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ph().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ph().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ph().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ph, e, t);
        }
        static $() {
          return ["ListContactImportContactsRequest|1 connection_id 3|2 limit 5?|3 normalized_email_query 9?|4 after_contact_id 3?"];
        }
      }
      class mh extends R {
        constructor(e) {
          super(), this.contacts = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mh, e, t);
        }
        static $() {
          return ["ListContactImportContactsResponse|1 contacts #0*|2 total_count 5", dh];
        }
      }
      class hh extends R {
        constructor(e) {
          super(), this.contactId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hh, e, t);
        }
        static $() {
          return ["GetContactImportAvatarRequest|1 contact_id 3"];
        }
      }
      class fh extends R {
        constructor(e) {
          super(), this.bytes = new Uint8Array(0), this.contentType = "", this.etag = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fh, e, t);
        }
        static $() {
          return ["GetContactImportAvatarResponse|1 bytes 12|2 content_type 9|3 etag 9"];
        }
      }
      class gh extends R {
        constructor(e) {
          super(), this.connectionId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gh, e, t);
        }
        static $() {
          return ["DisconnectContactImportConnectionRequest|1 connection_id 3"];
        }
      }
      class yh extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yh, e, t);
        }
        static $() {
          return ["DisconnectContactImportConnectionResponse|1 success 8"];
        }
      }
      class wh extends R {
        constructor(e) {
          super(), this.inviteCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wh, e, t);
        }
        static $() {
          return ["AcceptInviteRequest|1 invite_code 9|2 castle_request_token 9?|3 invite_ref 9?"];
        }
      }
      class vh extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vh, e, t);
        }
        static $() {
          return ["AcceptInviteResponse|1 team_id 5"];
        }
      }
      class _h extends R {
        constructor(e) {
          super(), this.inviteCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_h, e, t);
        }
        static $() {
          return ["GetTeamInviteMetadataRequest|1 invite_code 9"];
        }
      }
      class bh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.inviterName = "", this.inviterEmail = "", this.inviteeEmailMatchesAuthenticatedUser = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bh, e, t);
        }
        static $() {
          return ["GetTeamInviteMetadataResponse|1 team_id 5|2 team_name 9|3 inviter_name 9|4 inviter_email 9|5 invitee_email_matches_authenticated_user 8|6 invite_has_bound_recipient 8?"];
        }
      }
      class Sh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sh, e, t);
        }
        static $() {
          return ["CreateTeamApiKeyRequest|1 team_id 5|2 name 9|3 scopes 9*|4 expires_at 3?"];
        }
      }
      class kh extends R {
        constructor(e) {
          super(), this.apiKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kh, e, t);
        }
        static $() {
          return ["CreateTeamApiKeyResponse|1 api_key 9"];
        }
      }
      class xh extends R {
        constructor(e) {
          super(), this.automationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xh, e, t);
        }
        static $() {
          return ["CreateAutomationWebhookApiKeyRequest|1 automation_id 9|2 name 9?"];
        }
      }
      class Eh extends R {
        constructor(e) {
          super(), this.apiKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eh, e, t);
        }
        static $() {
          return ["CreateAutomationWebhookApiKeyResponse|1 api_key 9"];
        }
      }
      class Ih extends R {
        constructor(e) {
          super(), this.teamId = 0, this.id = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ih().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ih().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ih().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ih, e, t);
        }
        static $() {
          return ["RevokeTeamApiKeyRequest|1 team_id 5|2 id 5"];
        }
      }
      class Th extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Th().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Th().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Th().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Th, e, t);
        }
        static $() {
          return ["RevokeTeamApiKeyResponse"];
        }
      }
      class Ch extends R {
        constructor(e) {
          super(), this.id = 0, this.maskedKey = "", this.name = "", this.createdAt = n.protoInt64.zero, this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ch().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ch().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ch().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ch, e, t);
        }
        static $() {
          return ["ApiKey|1 id 5|2 masked_key 9|3 name 9|4 created_at 3|5 service_account_name 9?|6 scopes 9*|7 expires_at 3?"];
        }
      }
      class Ph extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ph().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ph().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ph().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ph, e, t);
        }
        static $() {
          return ["ListTeamApiKeysRequest|1 team_id 5"];
        }
      }
      class Ah extends R {
        constructor(e) {
          super(), this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ah().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ah().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ah().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ah, e, t);
        }
        static $() {
          return ["ListTeamApiKeysResponse|1 api_keys #0*", Ch];
        }
      }
      class Rh extends R {
        constructor(e) {
          super(), this.apiKeyId = "", this.maskedKey = "", this.name = "", this.createdAt = n.protoInt64.zero, this.disabled = !1, this.acls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rh, e, t);
        }
        static $() {
          return ["GrokApiKey|1 api_key_id 9|2 masked_key 9|3 name 9|4 created_at 3|5 expires_at 3?|6 disabled 8|7 acls 9*"];
        }
      }
      class Mh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mh, e, t);
        }
        static $() {
          return ["GetPersonalGrokApiKeyTeamRequest"];
        }
      }
      class Jh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.paymentMethodRequired = !1, this.addCreditsAvailable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jh, e, t);
        }
        static $() {
          return ["GetPersonalGrokApiKeyTeamResponse|1 team_id 5|2 payment_method_required 8|3 add_credits_available 8"];
        }
      }
      class Oh extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oh, e, t);
        }
        static $() {
          return ["ListGrokApiKeysRequest|1 team_id 5"];
        }
      }
      class Bh extends R {
        constructor(e) {
          super(), this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bh, e, t);
        }
        static $() {
          return ["ListGrokApiKeysResponse|1 api_keys #0*|2 team_linked 8?|3 user_linked 8?", Rh];
        }
      }
      class Dh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.acls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dh, e, t);
        }
        static $() {
          return ["CreateGrokApiKeyRequest|1 team_id 5|2 name 9|3 expires_at 3?|4 acls 9*|5 requests_per_minute 5?|6 requests_per_second 5?|7 tokens_per_minute 3?"];
        }
      }
      class qh extends R {
        constructor(e) {
          super(), this.apiKey = "", this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qh, e, t);
        }
        static $() {
          return ["CreateGrokApiKeyResponse|1 api_key 9|2 api_key_id 9|3 requests_per_minute 5?|4 requests_per_second 5?|5 tokens_per_minute 3?"];
        }
      }
      class Nh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nh, e, t);
        }
        static $() {
          return ["DeleteGrokApiKeyRequest|1 team_id 5|2 api_key_id 9"];
        }
      }
      class Fh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fh, e, t);
        }
        static $() {
          return ["DeleteGrokApiKeyResponse"];
        }
      }
      class Uh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uh, e, t);
        }
        static $() {
          return ["UpdateGrokApiKeyRequest|1 team_id 5|2 api_key_id 9|3 name 9"];
        }
      }
      class Lh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lh, e, t);
        }
        static $() {
          return ["UpdateGrokApiKeyResponse"];
        }
      }
      class $h extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", this.acls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($h, e, t);
        }
        static $() {
          return ["SetGrokApiKeyAclsRequest|1 team_id 5|2 api_key_id 9|3 acls 9*"];
        }
      }
      class jh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jh, e, t);
        }
        static $() {
          return ["SetGrokApiKeyAclsResponse"];
        }
      }
      class Gh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gh, e, t);
        }
        static $() {
          return ["RotateGrokApiKeyRequest|1 team_id 5|2 api_key_id 9"];
        }
      }
      class zh extends R {
        constructor(e) {
          super(), this.apiKey = "", this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zh, e, t);
        }
        static $() {
          return ["RotateGrokApiKeyResponse|1 api_key 9|2 api_key_id 9"];
        }
      }
      class Wh extends R {
        constructor(e) {
          super(), this.outcome = Ue.UNSPECIFIED, this.reason = "", this.cursorOnlyEnterprise = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wh, e, t);
        }
        static $() {
          return ["GrokAdminCallStatus|1 outcome #0|2 reason 9|3 cursor_only_enterprise 8", Ue];
        }
      }
      class Hh extends R {
        constructor(e) {
          super(), this.enableFileUploads = !1, this.enableImageUploads = !1, this.enableWebSearch = !1, this.enableXSearch = !1, this.enableVoiceMode = !1, this.enableImagine = !1, this.enableImagineChat = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hh, e, t);
        }
        static $() {
          return ["GrokAdminFeatureControls|1 enable_file_uploads 8|2 enable_image_uploads 8|3 enable_web_search 8|4 enable_x_search 8|5 enable_voice_mode 8|6 enable_imagine 8|7 enable_imagine_chat 8|8 enable_grok_chat 8?|9 enable_dictation 8?|10 enable_bots 8?"];
        }
      }
      class Kh extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kh, e, t);
        }
        static $() {
          return ["GetGrokAdminFeatureControlsRequest|1 team_id 5"];
        }
      }
      class Vh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vh, e, t);
        }
        static $() {
          return ["GetGrokAdminFeatureControlsResponse|1 status #0|2 controls #1", Wh, Hh];
        }
      }
      class Yh extends R {
        constructor(e) {
          super(), this.teamId = 0, this.field = Le.UNSPECIFIED, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yh, e, t);
        }
        static $() {
          return ["UpdateGrokAdminFeatureControlsRequest|1 team_id 5|2 field #0|3 enabled 8", Le];
        }
      }
      class Qh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qh, e, t);
        }
        static $() {
          return ["UpdateGrokAdminFeatureControlsResponse|1 status #0|2 controls #1", Wh, Hh];
        }
      }
      class Xh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xh, e, t);
        }
        static $() {
          return ["GetGrokUserDataControlsRequest"];
        }
      }
      class Zh extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zh, e, t);
        }
        static $() {
          return ["UpdateGrokUserDataControlsRequest|1 exclude_from_training 8?|2 enable_memory 8?"];
        }
      }
      class ef extends R {
        constructor(e) {
          super(), this.status = $e.UNSPECIFIED, this.excludeFromTrainingLocked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ef().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ef().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ef().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ef, e, t);
        }
        static $() {
          return ["GetGrokUserDataControlsResponse|1 status #0|2 exclude_from_training 8?|3 enable_memory 8?|4 exclude_from_training_locked 8", $e];
        }
      }