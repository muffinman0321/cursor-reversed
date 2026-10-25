DeleteBitbucketServerInstanceRequest = class _DeleteBitbucketServerInstanceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBitbucketServerInstanceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBitbucketServerInstanceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBitbucketServerInstanceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBitbucketServerInstanceRequest, a, b2);
      }
      static $() {
        return ["DeleteBitbucketServerInstanceRequest|1 uuid 9"];
      }
    };
    DeleteBitbucketServerInstanceResponse = class _DeleteBitbucketServerInstanceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBitbucketServerInstanceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBitbucketServerInstanceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBitbucketServerInstanceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBitbucketServerInstanceResponse, a, b2);
      }
      static $() {
        return ["DeleteBitbucketServerInstanceResponse"];
      }
    };
    SyncGitlabReposRequest = class _SyncGitlabReposRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitEnterpriseUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncGitlabReposRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncGitlabReposRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncGitlabReposRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncGitlabReposRequest, a, b2);
      }
      static $() {
        return ["SyncGitlabReposRequest|1 git_enterprise_uuid 9|2 team_id 5?"];
      }
    };
    SyncGitlabReposResponse = class _SyncGitlabReposResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.started = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncGitlabReposResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncGitlabReposResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncGitlabReposResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncGitlabReposResponse, a, b2);
      }
      static $() {
        return ["SyncGitlabReposResponse|1 started 8|2 error_message 9"];
      }
    };
    GetGitlabReposSyncStatusRequest = class _GetGitlabReposSyncStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitEnterpriseUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGitlabReposSyncStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGitlabReposSyncStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGitlabReposSyncStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGitlabReposSyncStatusRequest, a, b2);
      }
      static $() {
        return ["GetGitlabReposSyncStatusRequest|1 git_enterprise_uuid 9"];
      }
    };
    GetGitlabReposSyncStatusResponse = class _GetGitlabReposSyncStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = GitlabReposSyncStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGitlabReposSyncStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGitlabReposSyncStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGitlabReposSyncStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGitlabReposSyncStatusResponse, a, b2);
      }
      static $() {
        return ["GetGitlabReposSyncStatusResponse|1 status #0|2 error_message 9?|3 repos_populated 5?", GitlabReposSyncStatus];
      }
    };
    ConfirmGithubInstallationRequest = class _ConfirmGithubInstallationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = "";
        this.confirmationCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfirmGithubInstallationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfirmGithubInstallationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfirmGithubInstallationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfirmGithubInstallationRequest, a, b2);
      }
      static $() {
        return ["ConfirmGithubInstallationRequest|1 installation_id 9|2 confirmation_code 9"];
      }
    };
    ConfirmGithubInstallationResponse = class _ConfirmGithubInstallationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfirmGithubInstallationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfirmGithubInstallationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfirmGithubInstallationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfirmGithubInstallationResponse, a, b2);
      }
      static $() {
        return ["ConfirmGithubInstallationResponse|1 ghe_application 9?"];
      }
    };
    RegisterGithubCursorCodeRequest = class _RegisterGithubCursorCodeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubRepo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterGithubCursorCodeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterGithubCursorCodeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterGithubCursorCodeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterGithubCursorCodeRequest, a, b2);
      }
      static $() {
        return ["RegisterGithubCursorCodeRequest|1 github_repo 9|3 ghe_application 9?|4 connect_target #0?|5 connect_source #1?", ScmConnectIntentTarget, ScmConnectIntentSource];
      }
    };
    RegisterGithubCursorCodeResponse = class _RegisterGithubCursorCodeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorCode = "";
        this.shouldInstall = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterGithubCursorCodeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterGithubCursorCodeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterGithubCursorCodeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterGithubCursorCodeResponse, a, b2);
      }
      static $() {
        return ["RegisterGithubCursorCodeResponse|1 cursor_code 9|2 should_install 8|3 ghe_hostname 9?|4 ghe_app_slug 9?|5 ghe_client_id 9?|6 github_oauth_client_id 9?|7 github_app_slug 9?|8 ghe_app_html_url 9?"];
      }
    };
    DisconnectGithubRequest = class _DisconnectGithubRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectGithubRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectGithubRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectGithubRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectGithubRequest, a, b2);
      }
      static $() {
        return ["DisconnectGithubRequest|2 ghe_application 9?|3 user_only 8?"];
      }
    };
    DisconnectGithubResponse = class _DisconnectGithubResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removedConnectionsCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectGithubResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectGithubResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectGithubResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectGithubResponse, a, b2);
      }
      static $() {
        return ["DisconnectGithubResponse|1 removed_connections_count 5"];
      }
    };
    UpdateFastRequestsRequest = class _UpdateFastRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requestQuota = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFastRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFastRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFastRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFastRequestsRequest, a, b2);
      }
      static $() {
        return ["UpdateFastRequestsRequest|1 request_quota 5"];
      }
    };
    UpdateFastRequestsResponse = class _UpdateFastRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFastRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFastRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFastRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFastRequestsResponse, a, b2);
      }
      static $() {
        return ["UpdateFastRequestsResponse"];
      }
    };
    GetFastRequestsRequest = class _GetFastRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFastRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFastRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFastRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFastRequestsRequest, a, b2);
      }
      static $() {
        return ["GetFastRequestsRequest"];
      }
    };
    GetFastRequestsResponse = class _GetFastRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requestQuota = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFastRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFastRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFastRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFastRequestsResponse, a, b2);
      }
      static $() {
        return ["GetFastRequestsResponse|1 request_quota 5"];
      }
    };
    DeleteAccountRequest = class _DeleteAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAccountRequest, a, b2);
      }
      static $() {
        return ["DeleteAccountRequest"];
      }
    };
    DeleteAccountResponse = class _DeleteAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAccountResponse, a, b2);
      }
      static $() {
        return ["DeleteAccountResponse"];
      }
    };
    GetAccountSettingsRequest = class _GetAccountSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAccountSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAccountSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAccountSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAccountSettingsRequest, a, b2);
      }
      static $() {
        return ["GetAccountSettingsRequest"];
      }
    };
    AccountSettings = class _AccountSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountSettings, a, b2);
      }
      static $() {
        return ["AccountSettings|1 profile #0|2 xai_link #1|3 cursor #2", AccountProfile, AccountXaiLink, AccountCursorControls];
      }
    };
    AccountProfile = class _AccountProfile extends __protoMessage3116 {
      constructor(data) {
        super();
        this.givenName = "";
        this.familyName = "";
        this.email = "";
        this.profileImageUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountProfile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountProfile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountProfile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountProfile, a, b2);
      }
      static $() {
        return ["AccountProfile|1 given_name 9|2 family_name 9|3 email 9|4 profile_image_url 9"];
      }
    };
    AccountXaiLink = class _AccountXaiLink extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = AccountSectionStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountXaiLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountXaiLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountXaiLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountXaiLink, a, b2);
      }
      static $() {
        return ["AccountXaiLink|1 status #0", AccountSectionStatus];
      }
    };
    AccountCursorControls = class _AccountCursorControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.onPaidTeam = false;
        this.pricingOptedOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountCursorControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountCursorControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountCursorControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountCursorControls, a, b2);
      }
      static $() {
        return ["AccountCursorControls|1 on_paid_team 8|2 pricing_opted_out 8"];
      }
    };
    CreateAccountHandoffRequest = class _CreateAccountHandoffRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.target = AccountHandoffTarget.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAccountHandoffRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAccountHandoffRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAccountHandoffRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAccountHandoffRequest, a, b2);
      }
      static $() {
        return ["CreateAccountHandoffRequest|1 target #0", AccountHandoffTarget];
      }
    };
    CreateAccountHandoffResponse = class _CreateAccountHandoffResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.signedIn = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAccountHandoffResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAccountHandoffResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAccountHandoffResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAccountHandoffResponse, a, b2);
      }
      static $() {
        return ["CreateAccountHandoffResponse|1 url 9|2 signed_in 8"];
      }
    };
    AccountCollapseRun = class _AccountCollapseRun extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicId = "";
        this.targetUserId = 0;
        this.status = "";
        this.sources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountCollapseRun().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountCollapseRun().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountCollapseRun().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountCollapseRun, a, b2);
      }
      static $() {
        return ["AccountCollapseRun|1 public_id 9|2 target_user_id 5|3 status 9|4 sources #0*|5 created_at #1|6 updated_at #1", AccountCollapseRunSource, Timestamp];
      }
    };
    AccountCollapseRunSource = class _AccountCollapseRunSource extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sourceUserId = 0;
        this.status = "";
        this.steps = [];
        this.totalSteps = 0;
        this.doneSteps = 0;
        this.progressPercent = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountCollapseRunSource().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountCollapseRunSource().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountCollapseRunSource().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountCollapseRunSource, a, b2);
      }
      static $() {
        return ["AccountCollapseRunSource|1 source_user_id 5|2 status 9|3 steps #0*|4 total_steps 5|5 done_steps 5|6 progress_percent 5", AccountCollapseStep];
      }
    };
    AccountCollapseStep = class _AccountCollapseStep extends __protoMessage3116 {
      constructor(data) {
        super();
        this.stepKey = "";
        this.status = "";
        this.attemptCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AccountCollapseStep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AccountCollapseStep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AccountCollapseStep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AccountCollapseStep, a, b2);
      }
      static $() {
        return ["AccountCollapseStep|1 step_key 9|2 status 9|3 attempt_count 5"];
      }
    };
    StartAccountCollapseRunRequest = class _StartAccountCollapseRunRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.targetUserId = 0;
        this.sourceUserIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartAccountCollapseRunRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartAccountCollapseRunRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartAccountCollapseRunRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartAccountCollapseRunRequest, a, b2);
      }
      static $() {
        return ["StartAccountCollapseRunRequest|1 target_user_id 5|2 source_user_ids 5*"];
      }
    };
    StartAccountCollapseRunResponse = class _StartAccountCollapseRunResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartAccountCollapseRunResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartAccountCollapseRunResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartAccountCollapseRunResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartAccountCollapseRunResponse, a, b2);
      }
      static $() {
        return ["StartAccountCollapseRunResponse|1 run #0", AccountCollapseRun];
      }
    };
    GetAccountCollapseRunRequest = class _GetAccountCollapseRunRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAccountCollapseRunRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAccountCollapseRunRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAccountCollapseRunRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAccountCollapseRunRequest, a, b2);
      }
      static $() {
        return ["GetAccountCollapseRunRequest|1 public_id 9"];
      }
    };
    GetAccountCollapseRunResponse = class _GetAccountCollapseRunResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAccountCollapseRunResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAccountCollapseRunResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAccountCollapseRunResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAccountCollapseRunResponse, a, b2);
      }
      static $() {
        return ["GetAccountCollapseRunResponse|1 run #0", AccountCollapseRun];
      }
    };
    StartCursorAccountCollapseRequest = class _StartCursorAccountCollapseRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.targetCursorUserId = 0;
        this.sourceCursorUserIds = [];
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCursorAccountCollapseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCursorAccountCollapseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCursorAccountCollapseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCursorAccountCollapseRequest, a, b2);
      }
      static $() {
        return ["StartCursorAccountCollapseRequest|1 target_cursor_user_id 5|2 source_cursor_user_ids 5*|3 legacy_privacy_acknowledged 8"];
      }
    };
    StartCursorAccountCollapseResponse = class _StartCursorAccountCollapseResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCursorAccountCollapseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCursorAccountCollapseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCursorAccountCollapseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCursorAccountCollapseResponse, a, b2);
      }
      static $() {
        return ["StartCursorAccountCollapseResponse|1 run #0", AccountCollapseRun];
      }
    };
    GetCursorAccountCollapseByTargetRequest = class _GetCursorAccountCollapseByTargetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.targetCursorUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorAccountCollapseByTargetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorAccountCollapseByTargetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorAccountCollapseByTargetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorAccountCollapseByTargetRequest, a, b2);
      }
      static $() {
        return ["GetCursorAccountCollapseByTargetRequest|1 target_cursor_user_id 5"];
      }
    };
    GetCursorAccountCollapseByTargetResponse = class _GetCursorAccountCollapseByTargetResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorAccountCollapseByTargetResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorAccountCollapseByTargetResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorAccountCollapseByTargetResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorAccountCollapseByTargetResponse, a, b2);
      }
      static $() {
        return ["GetCursorAccountCollapseByTargetResponse|1 run #0?", AccountCollapseRun];
      }
    };
    StartCursorSessionAccountCollapseRequest = class _StartCursorSessionAccountCollapseRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sourceCursorUserIds = [];
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCursorSessionAccountCollapseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCursorSessionAccountCollapseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCursorSessionAccountCollapseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCursorSessionAccountCollapseRequest, a, b2);
      }
      static $() {
        return ["StartCursorSessionAccountCollapseRequest|1 source_cursor_user_ids 5*|2 legacy_privacy_acknowledged 8"];
      }
    };
    GetCursorSessionAccountCollapseRequest = class _GetCursorSessionAccountCollapseRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorSessionAccountCollapseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorSessionAccountCollapseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorSessionAccountCollapseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorSessionAccountCollapseRequest, a, b2);
      }
      static $() {
        return ["GetCursorSessionAccountCollapseRequest"];
      }
    };
    ListCursorSessionAccountCollapseCandidatesRequest = class _ListCursorSessionAccountCollapseCandidatesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCursorSessionAccountCollapseCandidatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCursorSessionAccountCollapseCandidatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCursorSessionAccountCollapseCandidatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCursorSessionAccountCollapseCandidatesRequest, a, b2);
      }
      static $() {
        return ["ListCursorSessionAccountCollapseCandidatesRequest"];
      }
    };
    StartCursorSessionAccountCollapseProofRequest = class _StartCursorSessionAccountCollapseProofRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redirectUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCursorSessionAccountCollapseProofRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCursorSessionAccountCollapseProofRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCursorSessionAccountCollapseProofRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCursorSessionAccountCollapseProofRequest, a, b2);
      }
      static $() {
        return ["StartCursorSessionAccountCollapseProofRequest|1 redirect_uri 9|2 candidate_reference 9?"];
      }
    };
    CompleteCursorSessionAccountCollapseProofRequest = class _CompleteCursorSessionAccountCollapseProofRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteCursorSessionAccountCollapseProofRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteCursorSessionAccountCollapseProofRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteCursorSessionAccountCollapseProofRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteCursorSessionAccountCollapseProofRequest, a, b2);
      }
      static $() {
        return ["CompleteCursorSessionAccountCollapseProofRequest|1 code 9|2 state 9"];
      }
    };