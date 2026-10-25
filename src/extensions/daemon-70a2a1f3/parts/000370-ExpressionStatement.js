GetTeamMembersResponse = class _GetTeamMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamMembers = [];
        this.userId = 0;
        this.isScimSynced = false;
        this.orgAdmins = [];
        this.mergedSeatRail = false;
        this.teamLinkedToOrganization = false;
        this.inviteSeatTierEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMembersResponse, a, b2);
      }
      static $() {
        return ["GetTeamMembersResponse|1 team_members #0*|2 user_id 5|3 is_scim_synced 8|4 org_admins #1*|5 merged_seat_rail 8|6 team_linked_to_organization 8|7 invite_seat_tier_enabled 8|8 former_personal_owner_user_id 5?", TeamMember, TeamOrgAdmin];
      }
    };
    GetTeamInviteLinkRequest = class _GetTeamInviteLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInviteLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInviteLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInviteLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInviteLinkRequest, a, b2);
      }
      static $() {
        return ["GetTeamInviteLinkRequest|1 team_id 5|3 create_if_missing 8?|4 billing_tier #0?|5 role #1?|6 merged_seat_tier #2?", TeamMemberBillingTier, TeamRole, MergedTeamSeatTier];
      }
    };
    GetTeamInviteLinkResponse = class _GetTeamInviteLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInviteLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInviteLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInviteLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInviteLinkResponse, a, b2);
      }
      static $() {
        return ["GetTeamInviteLinkResponse|1 invite_link 9?"];
      }
    };
    SendTeamInviteRequest = class _SendTeamInviteRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.email = "";
        this.role = TeamRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendTeamInviteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendTeamInviteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendTeamInviteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendTeamInviteRequest, a, b2);
      }
      static $() {
        return ["SendTeamInviteRequest|1 team_id 5|2 email 9|3 role #0|4 message 9?|5 billing_tier #1?|7 onboarding 9?|8 merged_seat_tier #2?", TeamRole, TeamMemberBillingTier, MergedTeamSeatTier];
      }
    };
    SendTeamInviteResponse = class _SendTeamInviteResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.validUntil = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendTeamInviteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendTeamInviteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendTeamInviteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendTeamInviteResponse, a, b2);
      }
      static $() {
        return ["SendTeamInviteResponse|1 valid_until 3"];
      }
    };
    ContactImportConnectionSummary = class _ContactImportConnectionSummary extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectionId = protoInt64.zero;
        this.provider = ContactImportProvider.UNSPECIFIED;
        this.providerAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContactImportConnectionSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContactImportConnectionSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContactImportConnectionSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContactImportConnectionSummary, a, b2);
      }
      static $() {
        return ["ContactImportConnectionSummary|1 connection_id 3|2 provider #0|3 provider_account_id 9|4 provider_workspace_id 9?|5 provider_account_email 9?|6 last_synced_at_ms 3?|7 latest_sync_status #1?|8 latest_sync_total_contacts 5?|9 latest_sync_completed_at_ms 3?", ContactImportProvider, ContactImportSyncRunStatus];
      }
    };
    ListContactImportConnectionsRequest = class _ListContactImportConnectionsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListContactImportConnectionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListContactImportConnectionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListContactImportConnectionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListContactImportConnectionsRequest, a, b2);
      }
      static $() {
        return ["ListContactImportConnectionsRequest"];
      }
    };
    ListContactImportConnectionsResponse = class _ListContactImportConnectionsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListContactImportConnectionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListContactImportConnectionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListContactImportConnectionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListContactImportConnectionsResponse, a, b2);
      }
      static $() {
        return ["ListContactImportConnectionsResponse|1 connections #0*", ContactImportConnectionSummary];
      }
    };
    GetGoogleContactImportAuthUrlRequest = class _GetGoogleContactImportAuthUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGoogleContactImportAuthUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGoogleContactImportAuthUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGoogleContactImportAuthUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGoogleContactImportAuthUrlRequest, a, b2);
      }
      static $() {
        return ["GetGoogleContactImportAuthUrlRequest"];
      }
    };
    GetGoogleContactImportAuthUrlResponse = class _GetGoogleContactImportAuthUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authUrl = "";
        this.csrfToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGoogleContactImportAuthUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGoogleContactImportAuthUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGoogleContactImportAuthUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGoogleContactImportAuthUrlResponse, a, b2);
      }
      static $() {
        return ["GetGoogleContactImportAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
      }
    };
    ConnectGoogleContactImportCallbackRequest = class _ConnectGoogleContactImportCallbackRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectGoogleContactImportCallbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectGoogleContactImportCallbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectGoogleContactImportCallbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectGoogleContactImportCallbackRequest, a, b2);
      }
      static $() {
        return ["ConnectGoogleContactImportCallbackRequest|1 code 9|2 state 9"];
      }
    };
    ConnectGoogleContactImportCallbackResponse = class _ConnectGoogleContactImportCallbackResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectionId = protoInt64.zero;
        this.syncRunId = protoInt64.zero;
        this.totalContacts = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectGoogleContactImportCallbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectGoogleContactImportCallbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectGoogleContactImportCallbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectGoogleContactImportCallbackResponse, a, b2);
      }
      static $() {
        return ["ConnectGoogleContactImportCallbackResponse|1 connection_id 3|2 sync_run_id 3|3 total_contacts 5"];
      }
    };
    ContactImportContactRow = class _ContactImportContactRow extends __protoMessage3116 {
      constructor(data) {
        super();
        this.contactId = protoInt64.zero;
        this.providerContactId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContactImportContactRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContactImportContactRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContactImportContactRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContactImportContactRow, a, b2);
      }
      static $() {
        return ["ContactImportContactRow|1 contact_id 3|2 provider_contact_id 9|3 display_name 9?|4 given_name 9?|5 family_name 9?|6 primary_email 9?|7 normalized_email 9?|8 photo_url 9?"];
      }
    };
    ListContactImportContactsRequest = class _ListContactImportContactsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectionId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListContactImportContactsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListContactImportContactsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListContactImportContactsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListContactImportContactsRequest, a, b2);
      }
      static $() {
        return ["ListContactImportContactsRequest|1 connection_id 3|2 limit 5?|3 normalized_email_query 9?|4 after_contact_id 3?"];
      }
    };
    ListContactImportContactsResponse = class _ListContactImportContactsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.contacts = [];
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListContactImportContactsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListContactImportContactsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListContactImportContactsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListContactImportContactsResponse, a, b2);
      }
      static $() {
        return ["ListContactImportContactsResponse|1 contacts #0*|2 total_count 5", ContactImportContactRow];
      }
    };
    GetContactImportAvatarRequest = class _GetContactImportAvatarRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.contactId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetContactImportAvatarRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetContactImportAvatarRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetContactImportAvatarRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetContactImportAvatarRequest, a, b2);
      }
      static $() {
        return ["GetContactImportAvatarRequest|1 contact_id 3"];
      }
    };
    GetContactImportAvatarResponse = class _GetContactImportAvatarResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.bytes = new Uint8Array(0);
        this.contentType = "";
        this.etag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetContactImportAvatarResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetContactImportAvatarResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetContactImportAvatarResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetContactImportAvatarResponse, a, b2);
      }
      static $() {
        return ["GetContactImportAvatarResponse|1 bytes 12|2 content_type 9|3 etag 9"];
      }
    };
    DisconnectContactImportConnectionRequest = class _DisconnectContactImportConnectionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectionId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectContactImportConnectionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectContactImportConnectionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectContactImportConnectionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectContactImportConnectionRequest, a, b2);
      }
      static $() {
        return ["DisconnectContactImportConnectionRequest|1 connection_id 3"];
      }
    };
    DisconnectContactImportConnectionResponse = class _DisconnectContactImportConnectionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectContactImportConnectionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectContactImportConnectionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectContactImportConnectionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectContactImportConnectionResponse, a, b2);
      }
      static $() {
        return ["DisconnectContactImportConnectionResponse|1 success 8"];
      }
    };
    AcceptInviteRequest = class _AcceptInviteRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inviteCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcceptInviteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcceptInviteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcceptInviteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcceptInviteRequest, a, b2);
      }
      static $() {
        return ["AcceptInviteRequest|1 invite_code 9|2 castle_request_token 9?|3 invite_ref 9?"];
      }
    };
    AcceptInviteResponse = class _AcceptInviteResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcceptInviteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcceptInviteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcceptInviteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcceptInviteResponse, a, b2);
      }
      static $() {
        return ["AcceptInviteResponse|1 team_id 5"];
      }
    };
    GetTeamInviteMetadataRequest = class _GetTeamInviteMetadataRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inviteCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInviteMetadataRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInviteMetadataRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInviteMetadataRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInviteMetadataRequest, a, b2);
      }
      static $() {
        return ["GetTeamInviteMetadataRequest|1 invite_code 9"];
      }
    };
    GetTeamInviteMetadataResponse = class _GetTeamInviteMetadataResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.inviterName = "";
        this.inviterEmail = "";
        this.inviteeEmailMatchesAuthenticatedUser = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInviteMetadataResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInviteMetadataResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInviteMetadataResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInviteMetadataResponse, a, b2);
      }
      static $() {
        return ["GetTeamInviteMetadataResponse|1 team_id 5|2 team_name 9|3 inviter_name 9|4 inviter_email 9|5 invitee_email_matches_authenticated_user 8|6 invite_has_bound_recipient 8?"];
      }
    };
    CreateTeamApiKeyRequest = class _CreateTeamApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamApiKeyRequest, a, b2);
      }
      static $() {
        return ["CreateTeamApiKeyRequest|1 team_id 5|2 name 9|3 scopes 9*|4 expires_at 3?"];
      }
    };
    CreateTeamApiKeyResponse = class _CreateTeamApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamApiKeyResponse, a, b2);
      }
      static $() {
        return ["CreateTeamApiKeyResponse|1 api_key 9"];
      }
    };
    CreateAutomationWebhookApiKeyRequest = class _CreateAutomationWebhookApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.automationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAutomationWebhookApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAutomationWebhookApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAutomationWebhookApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAutomationWebhookApiKeyRequest, a, b2);
      }
      static $() {
        return ["CreateAutomationWebhookApiKeyRequest|1 automation_id 9|2 name 9?"];
      }
    };
    CreateAutomationWebhookApiKeyResponse = class _CreateAutomationWebhookApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAutomationWebhookApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAutomationWebhookApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAutomationWebhookApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAutomationWebhookApiKeyResponse, a, b2);
      }
      static $() {
        return ["CreateAutomationWebhookApiKeyResponse|1 api_key 9"];
      }
    };
    RevokeTeamApiKeyRequest = class _RevokeTeamApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.id = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeTeamApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeTeamApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeTeamApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeTeamApiKeyRequest, a, b2);
      }
      static $() {
        return ["RevokeTeamApiKeyRequest|1 team_id 5|2 id 5"];
      }
    };
    RevokeTeamApiKeyResponse = class _RevokeTeamApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeTeamApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeTeamApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeTeamApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeTeamApiKeyResponse, a, b2);
      }
      static $() {
        return ["RevokeTeamApiKeyResponse"];
      }
    };
    ApiKey = class _ApiKey extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.maskedKey = "";
        this.name = "";
        this.createdAt = protoInt64.zero;
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApiKey().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApiKey().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApiKey().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApiKey, a, b2);
      }
      static $() {
        return ["ApiKey|1 id 5|2 masked_key 9|3 name 9|4 created_at 3|5 service_account_name 9?|6 scopes 9*|7 expires_at 3?"];
      }
    };
    ListTeamApiKeysRequest = class _ListTeamApiKeysRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamApiKeysRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamApiKeysRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamApiKeysRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamApiKeysRequest, a, b2);
      }
      static $() {
        return ["ListTeamApiKeysRequest|1 team_id 5"];
      }
    };
    ListTeamApiKeysResponse = class _ListTeamApiKeysResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamApiKeysResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamApiKeysResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamApiKeysResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamApiKeysResponse, a, b2);
      }
      static $() {
        return ["ListTeamApiKeysResponse|1 api_keys #0*", ApiKey];
      }
    };
    GrokApiKey = class _GrokApiKey extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeyId = "";
        this.maskedKey = "";
        this.name = "";
        this.createdAt = protoInt64.zero;
        this.disabled = false;
        this.acls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokApiKey().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokApiKey().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokApiKey().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokApiKey, a, b2);
      }
      static $() {
        return ["GrokApiKey|1 api_key_id 9|2 masked_key 9|3 name 9|4 created_at 3|5 expires_at 3?|6 disabled 8|7 acls 9*"];
      }
    };
    GetPersonalGrokApiKeyTeamRequest = class _GetPersonalGrokApiKeyTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPersonalGrokApiKeyTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPersonalGrokApiKeyTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPersonalGrokApiKeyTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPersonalGrokApiKeyTeamRequest, a, b2);
      }
      static $() {
        return ["GetPersonalGrokApiKeyTeamRequest"];
      }
    };
    GetPersonalGrokApiKeyTeamResponse = class _GetPersonalGrokApiKeyTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.paymentMethodRequired = false;
        this.addCreditsAvailable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPersonalGrokApiKeyTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPersonalGrokApiKeyTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPersonalGrokApiKeyTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPersonalGrokApiKeyTeamResponse, a, b2);
      }
      static $() {
        return ["GetPersonalGrokApiKeyTeamResponse|1 team_id 5|2 payment_method_required 8|3 add_credits_available 8"];
      }
    };
    ListGrokApiKeysRequest = class _ListGrokApiKeysRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokApiKeysRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokApiKeysRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokApiKeysRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokApiKeysRequest, a, b2);
      }
      static $() {
        return ["ListGrokApiKeysRequest|1 team_id 5"];
      }
    };
    ListGrokApiKeysResponse = class _ListGrokApiKeysResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokApiKeysResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokApiKeysResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokApiKeysResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokApiKeysResponse, a, b2);
      }
      static $() {
        return ["ListGrokApiKeysResponse|1 api_keys #0*|2 team_linked 8?|3 user_linked 8?", GrokApiKey];
      }
    };
    CreateGrokApiKeyRequest = class _CreateGrokApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.acls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokApiKeyRequest, a, b2);
      }
      static $() {
        return ["CreateGrokApiKeyRequest|1 team_id 5|2 name 9|3 expires_at 3?|4 acls 9*|5 requests_per_minute 5?|6 requests_per_second 5?|7 tokens_per_minute 3?"];
      }
    };
    CreateGrokApiKeyResponse = class _CreateGrokApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokApiKeyResponse, a, b2);
      }
      static $() {
        return ["CreateGrokApiKeyResponse|1 api_key 9|2 api_key_id 9|3 requests_per_minute 5?|4 requests_per_second 5?|5 tokens_per_minute 3?"];
      }
    };
    DeleteGrokApiKeyRequest = class _DeleteGrokApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGrokApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGrokApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGrokApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGrokApiKeyRequest, a, b2);
      }
      static $() {
        return ["DeleteGrokApiKeyRequest|1 team_id 5|2 api_key_id 9"];
      }
    };