GetAuditLogsRequest = class _GetAuditLogsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAuditLogsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAuditLogsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAuditLogsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAuditLogsRequest, a, b2);
      }
      static $() {
        return ["GetAuditLogsRequest|1 team_id 5?|2 start_date 3?|3 end_date 3?|4 event_type 9?|5 search 9?|6 page 5?|7 page_size 5?|8 application_type 9?"];
      }
    };
    GetAuditLogsResponse = class _GetAuditLogsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.events = [];
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAuditLogsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAuditLogsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAuditLogsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAuditLogsResponse, a, b2);
      }
      static $() {
        return ["GetAuditLogsResponse|1 events #0*|2 total_count 5", AuditLogEvent];
      }
    };
    TeamDataExportArchive = class _TeamDataExportArchive extends __protoMessage3116 {
      constructor(data) {
        super();
        this.taskHandle = "";
        this.createdAtMs = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamDataExportArchive().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamDataExportArchive().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamDataExportArchive().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamDataExportArchive, a, b2);
      }
      static $() {
        return ["TeamDataExportArchive|1 task_handle 9|2 created_at_ms 3|3 size_bytes 3"];
      }
    };
    ListTeamDataExportsRequest = class _ListTeamDataExportsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamDataExportsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamDataExportsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamDataExportsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamDataExportsRequest, a, b2);
      }
      static $() {
        return ["ListTeamDataExportsRequest|1 team_id 5?"];
      }
    };
    ListTeamDataExportsResponse = class _ListTeamDataExportsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.archives = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamDataExportsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamDataExportsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamDataExportsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamDataExportsResponse, a, b2);
      }
      static $() {
        return ["ListTeamDataExportsResponse|1 archives #0*", TeamDataExportArchive];
      }
    };
    CreateTeamDataExportDownloadUrlRequest = class _CreateTeamDataExportDownloadUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.taskHandle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamDataExportDownloadUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamDataExportDownloadUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamDataExportDownloadUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamDataExportDownloadUrlRequest, a, b2);
      }
      static $() {
        return ["CreateTeamDataExportDownloadUrlRequest|1 team_id 5?|2 task_handle 9"];
      }
    };
    CreateTeamDataExportDownloadUrlResponse = class _CreateTeamDataExportDownloadUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamDataExportDownloadUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamDataExportDownloadUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamDataExportDownloadUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamDataExportDownloadUrlResponse, a, b2);
      }
      static $() {
        return ["CreateTeamDataExportDownloadUrlResponse|1 url 9|2 expires_at_ms 3"];
      }
    };
    GetOrganizationAuditLogsRequest = class _GetOrganizationAuditLogsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationAuditLogsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationAuditLogsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationAuditLogsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationAuditLogsRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationAuditLogsRequest|1 organization_id 9|2 team_id 5?|3 start_date 3?|4 end_date 3?|5 event_type 9?|6 search 9?|7 page 5?|8 page_size 5?|9 application_type 9?"];
      }
    };
    GetOrganizationAuditLogsResponse = class _GetOrganizationAuditLogsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.events = [];
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationAuditLogsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationAuditLogsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationAuditLogsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationAuditLogsResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationAuditLogsResponse|1 events #0*|2 total_count 5", AuditLogEvent];
      }
    };
    AuditLogEvent = class _AuditLogEvent extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.createdAt = "";
        this.eventId = "";
        this.timestamp = "";
        this.requestId = "";
        this.authId = "";
        this.ghostMode = false;
        this.teamId = "";
        this.ipAddress = "";
        this.userEmail = "";
        this.eventType = "";
        this.eventData = "";
        this.orgId = "";
        this.applicationType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AuditLogEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AuditLogEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AuditLogEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AuditLogEvent, a, b2);
      }
      static $() {
        return ["AuditLogEvent|1 id 3|2 created_at 9|3 event_id 9|4 timestamp 9|5 request_id 9|6 auth_id 9|7 ghost_mode 8|8 team_id 9|9 ip_address 9|10 user_email 9|11 event_type 9|12 event_data 9|13 org_id 9|14 application_type 9"];
      }
    };
    RevokeTeamInviteLinkRequest = class _RevokeTeamInviteLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inviteCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeTeamInviteLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeTeamInviteLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeTeamInviteLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeTeamInviteLinkRequest, a, b2);
      }
      static $() {
        return ["RevokeTeamInviteLinkRequest|1 invite_code 9"];
      }
    };
    RevokeTeamInviteLinkResponse = class _RevokeTeamInviteLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeTeamInviteLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeTeamInviteLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeTeamInviteLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeTeamInviteLinkResponse, a, b2);
      }
      static $() {
        return ["RevokeTeamInviteLinkResponse"];
      }
    };
    ListTeamInviteLinksRequest = class _ListTeamInviteLinksRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamInviteLinksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamInviteLinksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamInviteLinksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamInviteLinksRequest, a, b2);
      }
      static $() {
        return ["ListTeamInviteLinksRequest|1 team_id 5"];
      }
    };
    InviteLinkInfo = class _InviteLinkInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inviteLink = "";
        this.validUntil = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InviteLinkInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InviteLinkInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InviteLinkInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InviteLinkInfo, a, b2);
      }
      static $() {
        return ["InviteLinkInfo|1 invite_link 9|2 valid_until 3"];
      }
    };
    ListTeamInviteLinksResponse = class _ListTeamInviteLinksResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inviteLinks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamInviteLinksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamInviteLinksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamInviteLinksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamInviteLinksResponse, a, b2);
      }
      static $() {
        return ["ListTeamInviteLinksResponse|1 invite_links #0*", InviteLinkInfo];
      }
    };
    TeamPendingInvite = class _TeamPendingInvite extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inviteId = "";
        this.email = "";
        this.role = TeamRole.UNSPECIFIED;
        this.expiresAt = protoInt64.zero;
        this.purchaseState = TeamPendingInvitePurchaseState.UNSPECIFIED;
        this.canResend = false;
        this.recipientJoined = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamPendingInvite().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamPendingInvite().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamPendingInvite().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamPendingInvite, a, b2);
      }
      static $() {
        return ["TeamPendingInvite|1 invite_id 9|2 email 9|3 role #0|4 billing_tier #1?|5 invited_by_email 9?|6 created_at 3?|7 expires_at 3|8 purchase_state #2|9 purchase_attempt 5?|10 can_resend 8|11 recipient_joined 8|12 merged_seat_tier #3?", TeamRole, TeamMemberBillingTier, TeamPendingInvitePurchaseState, MergedTeamSeatTier];
      }
    };
    ListTeamPendingInvitesRequest = class _ListTeamPendingInvitesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamPendingInvitesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamPendingInvitesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamPendingInvitesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamPendingInvitesRequest, a, b2);
      }
      static $() {
        return ["ListTeamPendingInvitesRequest|1 team_id 5"];
      }
    };
    ListTeamPendingInvitesResponse = class _ListTeamPendingInvitesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invites = [];
        this.membershipManaged = false;
        this.truncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamPendingInvitesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamPendingInvitesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamPendingInvitesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamPendingInvitesResponse, a, b2);
      }
      static $() {
        return ["ListTeamPendingInvitesResponse|1 invites #0*|2 membership_managed 8|3 truncated 8", TeamPendingInvite];
      }
    };
    RevokeTeamPendingInviteRequest = class _RevokeTeamPendingInviteRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.inviteId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeTeamPendingInviteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeTeamPendingInviteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeTeamPendingInviteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeTeamPendingInviteRequest, a, b2);
      }
      static $() {
        return ["RevokeTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
      }
    };
    RevokeTeamPendingInviteResponse = class _RevokeTeamPendingInviteResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeTeamPendingInviteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeTeamPendingInviteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeTeamPendingInviteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeTeamPendingInviteResponse, a, b2);
      }
      static $() {
        return ["RevokeTeamPendingInviteResponse"];
      }
    };
    ResendTeamPendingInviteRequest = class _ResendTeamPendingInviteRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.inviteId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResendTeamPendingInviteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResendTeamPendingInviteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResendTeamPendingInviteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResendTeamPendingInviteRequest, a, b2);
      }
      static $() {
        return ["ResendTeamPendingInviteRequest|1 team_id 5|2 invite_id 9"];
      }
    };
    ResendTeamPendingInviteResponse = class _ResendTeamPendingInviteResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.expiresAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResendTeamPendingInviteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResendTeamPendingInviteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResendTeamPendingInviteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResendTeamPendingInviteResponse, a, b2);
      }
      static $() {
        return ["ResendTeamPendingInviteResponse|1 expires_at 3"];
      }
    };
    UpdateUserNameRequest = class _UpdateUserNameRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.firstName = "";
        this.lastName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserNameRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserNameRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserNameRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserNameRequest, a, b2);
      }
      static $() {
        return ["UpdateUserNameRequest|1 first_name 9|2 last_name 9"];
      }
    };
    UpdateUserNameResponse = class _UpdateUserNameResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserNameResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserNameResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserNameResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserNameResponse, a, b2);
      }
      static $() {
        return ["UpdateUserNameResponse"];
      }
    };
    UploadUserProfilePictureRequest = class _UploadUserProfilePictureRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.contentType = "";
        this.bytes = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UploadUserProfilePictureRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UploadUserProfilePictureRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UploadUserProfilePictureRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UploadUserProfilePictureRequest, a, b2);
      }
      static $() {
        return ["UploadUserProfilePictureRequest|1 content_type 9|2 bytes 12"];
      }
    };
    UploadUserProfilePictureResponse = class _UploadUserProfilePictureResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.profilePictureUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UploadUserProfilePictureResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UploadUserProfilePictureResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UploadUserProfilePictureResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UploadUserProfilePictureResponse, a, b2);
      }
      static $() {
        return ["UploadUserProfilePictureResponse|1 profile_picture_url 9"];
      }
    };
    UpdateUserProfilePictureRequest = class _UpdateUserProfilePictureRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserProfilePictureRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserProfilePictureRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserProfilePictureRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserProfilePictureRequest, a, b2);
      }
      static $() {
        return ["UpdateUserProfilePictureRequest|1 profile_picture_url 9?"];
      }
    };
    UpdateUserProfilePictureResponse = class _UpdateUserProfilePictureResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserProfilePictureResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserProfilePictureResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserProfilePictureResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserProfilePictureResponse, a, b2);
      }
      static $() {
        return ["UpdateUserProfilePictureResponse|1 profile_picture_url 9?"];
      }
    };
    ListInvoicesRequest = class _ListInvoicesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListInvoicesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListInvoicesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListInvoicesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListInvoicesRequest, a, b2);
      }
      static $() {
        return ["ListInvoicesRequest|1 team_id 5?|2 page 5?|3 page_size 5?|4 status 9?"];
      }
    };
    InvoiceInfo = class _InvoiceInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invoiceId = "";
        this.date = protoInt64.zero;
        this.amountCents = 0;
        this.currency = "";
        this.status = "";
        this.hostedInvoiceUrl = "";
        this.refundAmount = 0;
        this.description = "";
        this.isMidMonthInvoice = false;
        this.invoicePdfUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvoiceInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvoiceInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvoiceInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvoiceInfo, a, b2);
      }
      static $() {
        return ["InvoiceInfo|1 invoice_id 9|2 date 3|3 amount_cents 5|4 currency 9|5 status 9|6 hosted_invoice_url 9|7 refund_amount 5|8 description 9|9 is_mid_month_invoice 8|10 invoice_pdf_url 9"];
      }
    };
    ListInvoicesResponse = class _ListInvoicesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invoices = [];
        this.total = 0;
        this.totalPages = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListInvoicesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListInvoicesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListInvoicesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListInvoicesResponse, a, b2);
      }
      static $() {
        return ["ListInvoicesResponse|1 invoices #0*|2 total 5|3 total_pages 5|4 has_more 8?", InvoiceInfo];
      }
    };
    ListUnifiedInvoicesRequest = class _ListUnifiedInvoicesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUnifiedInvoicesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUnifiedInvoicesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUnifiedInvoicesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUnifiedInvoicesRequest, a, b2);
      }
      static $() {
        return ["ListUnifiedInvoicesRequest|1 team_id 5?"];
      }
    };
    UnifiedInvoice = class _UnifiedInvoice extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invoiceId = "";
        this.invoiceReference = "";
        this.kind = UnifiedInvoiceKind.UNSPECIFIED;
        this.status = UnifiedInvoiceStatus.UNSPECIFIED;
        this.source = UnifiedInvoiceSource.UNSPECIFIED;
        this.issuedAtMs = protoInt64.zero;
        this.amountCents = protoInt64.zero;
        this.currency = "";
        this.description = "";
        this.pdfUrl = "";
        this.pdfAssetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnifiedInvoice().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnifiedInvoice().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnifiedInvoice().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnifiedInvoice, a, b2);
      }
      static $() {
        return ["UnifiedInvoice|1 invoice_id 9|2 invoice_reference 9|3 kind #0|4 status #1|5 source #2|6 issued_at_ms 3|7 period_start_ms 3?|8 period_end_ms 3?|9 amount_cents 3|10 currency 9|11 description 9|12 pdf_url 9|13 pdf_asset_key 9", UnifiedInvoiceKind, UnifiedInvoiceStatus, UnifiedInvoiceSource];
      }
    };
    ListUnifiedInvoicesResponse = class _ListUnifiedInvoicesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invoices = [];
        this.unavailableSources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUnifiedInvoicesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUnifiedInvoicesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUnifiedInvoicesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUnifiedInvoicesResponse, a, b2);
      }
      static $() {
        return ["ListUnifiedInvoicesResponse|1 invoices #0*|2 unavailable_sources #1*", UnifiedInvoice, UnifiedInvoiceSource];
      }
    };
    ListBlockingCheckoutInvoicesRequest = class _ListBlockingCheckoutInvoicesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBlockingCheckoutInvoicesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBlockingCheckoutInvoicesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBlockingCheckoutInvoicesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBlockingCheckoutInvoicesRequest, a, b2);
      }
      static $() {
        return ["ListBlockingCheckoutInvoicesRequest"];
      }
    };
    ListBlockingCheckoutInvoicesResponse = class _ListBlockingCheckoutInvoicesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invoices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBlockingCheckoutInvoicesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBlockingCheckoutInvoicesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBlockingCheckoutInvoicesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBlockingCheckoutInvoicesResponse, a, b2);
      }
      static $() {
        return ["ListBlockingCheckoutInvoicesResponse|1 invoices #0*", InvoiceInfo];
      }
    };
    ListPayableTeamInvoicesRequest = class _ListPayableTeamInvoicesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPayableTeamInvoicesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPayableTeamInvoicesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPayableTeamInvoicesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPayableTeamInvoicesRequest, a, b2);
      }
      static $() {
        return ["ListPayableTeamInvoicesRequest"];
      }
    };
    PayableTeamInvoices = class _PayableTeamInvoices extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.subscriptionStatus = "";
        this.invoices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PayableTeamInvoices().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PayableTeamInvoices().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PayableTeamInvoices().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PayableTeamInvoices, a, b2);
      }
      static $() {
        return ["PayableTeamInvoices|1 team_id 5|2 team_name 9|3 subscription_status 9|4 invoices #0*", InvoiceInfo];
      }
    };
    ListPayableTeamInvoicesResponse = class _ListPayableTeamInvoicesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPayableTeamInvoicesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPayableTeamInvoicesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPayableTeamInvoicesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPayableTeamInvoicesResponse, a, b2);
      }
      static $() {
        return ["ListPayableTeamInvoicesResponse|1 teams #0*", PayableTeamInvoices];
      }
    };
    GetUserPrivacyModeRequest = class _GetUserPrivacyModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inferredPrivacyMode = PrivacyMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserPrivacyModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserPrivacyModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserPrivacyModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserPrivacyModeRequest, a, b2);
      }
      static $() {
        return ["GetUserPrivacyModeRequest|1 inferred_privacy_mode #0|2 team_id 5?", PrivacyMode];
      }
    };