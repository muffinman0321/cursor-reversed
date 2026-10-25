ScmConnectIntentTarget = class _ScmConnectIntentTarget extends __protoMessage3116 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScmConnectIntentTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScmConnectIntentTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScmConnectIntentTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScmConnectIntentTarget, a, b2);
      }
      static $() {
        return ["ScmConnectIntentTarget|1 user #0 target|2 team_id 5 target", ScmConnectIntentTarget_User];
      }
    };
    ScmConnectIntentTarget_User = class _ScmConnectIntentTarget_User extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScmConnectIntentTarget_User().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScmConnectIntentTarget_User().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScmConnectIntentTarget_User().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScmConnectIntentTarget_User, a, b2);
      }
      static $() {
        return ["ScmConnectIntentTarget.User"];
      }
    };
    PrepareGithubConnectFlowRequest = class _PrepareGithubConnectFlowRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubRepo = "";
        this.source = PrepareGithubConnectFlowRequest_Source.UNSPECIFIED;
        this.verifierHash = "";
        this.forceOauth = false;
        this.completionBinding = PrepareGithubConnectFlowRequest_CompletionBinding.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareGithubConnectFlowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareGithubConnectFlowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareGithubConnectFlowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareGithubConnectFlowRequest, a, b2);
      }
      static $() {
        return ["PrepareGithubConnectFlowRequest|1 github_repo 9|2 ghe_application 9?|3 source #0|4 verifier_hash 9|5 force_oauth 8|6 connect_target #1?|7 connect_source #2?|8 completion_binding #3|9 grok_bot_callback_url 9?", PrepareGithubConnectFlowRequest_Source, ScmConnectIntentTarget, ScmConnectIntentSource, PrepareGithubConnectFlowRequest_CompletionBinding];
      }
    };
    PrepareGithubConnectFlowRequest_Source = enumType2(proto3, __protoPackage120, "PrepareGithubConnectFlowRequest.Source", [[0, "UNSPECIFIED"], [1, "GLASS_CLOUD_AGENT"], [2, "GLASS_DIFF"], [3, "GLASS_AUTOMATIONS"], [4, "GROK_BOT"]], 1);
    PrepareGithubConnectFlowRequest_CompletionBinding = enumType2(proto3, __protoPackage120, "PrepareGithubConnectFlowRequest.CompletionBinding", [[0, "UNSPECIFIED"], [1, "CLIENT_VERIFIER"], [2, "ACCOUNT"]], 1);
    PrepareGithubConnectFlowResponse = class _PrepareGithubConnectFlowResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.flowId = "";
        this.state = "";
        this.githubUrl = "";
        this.expiresAtMs = protoInt64.zero;
        this.shouldInstall = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareGithubConnectFlowResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareGithubConnectFlowResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareGithubConnectFlowResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareGithubConnectFlowResponse, a, b2);
      }
      static $() {
        return ["PrepareGithubConnectFlowResponse|1 flow_id 9|2 state 9|3 github_url 9|4 expires_at_ms 3|5 should_install 8|6 ghe_application 9?"];
      }
    };
    CompleteGithubConnectFlowRequest = class _CompleteGithubConnectFlowRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = "";
        this.verifier = "";
        this.code = "";
        this.installationId = "";
        this.setupAction = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteGithubConnectFlowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteGithubConnectFlowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteGithubConnectFlowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteGithubConnectFlowRequest, a, b2);
      }
      static $() {
        return ["CompleteGithubConnectFlowRequest|1 state 9|2 verifier 9|3 code 9|4 installation_id 9|5 setup_action 9|6 ghe_application 9?"];
      }
    };
    CompleteGithubConnectFlowResponse = class _CompleteGithubConnectFlowResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = CompleteGithubConnectFlowResponse_Outcome.UNSPECIFIED;
        this.installationId = "";
        this.confirmationCode = "";
        this.githubLogin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteGithubConnectFlowResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteGithubConnectFlowResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteGithubConnectFlowResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteGithubConnectFlowResponse, a, b2);
      }
      static $() {
        return ["CompleteGithubConnectFlowResponse|1 outcome #0|2 installation_id 9|3 confirmation_code 9|4 github_login 9|5 ghe_application 9?", CompleteGithubConnectFlowResponse_Outcome];
      }
    };
    CompleteGithubConnectFlowResponse_Outcome = enumType2(proto3, __protoPackage120, "CompleteGithubConnectFlowResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CONNECTED"], [2, "PENDING_APPROVAL"], [3, "NEEDS_CONFIRMATION"]], 1);
    PrepareSetupGithubEnterpriseAppRequest = class _PrepareSetupGithubEnterpriseAppRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hostname = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareSetupGithubEnterpriseAppRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareSetupGithubEnterpriseAppRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareSetupGithubEnterpriseAppRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareSetupGithubEnterpriseAppRequest, a, b2);
      }
      static $() {
        return ["PrepareSetupGithubEnterpriseAppRequest|1 hostname 9|2 external_host 9?|3 team_id 5?"];
      }
    };
    PrepareSetupGithubEnterpriseAppResponse = class _PrepareSetupGithubEnterpriseAppResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pendingAppUuid = "";
        this.serializedManifest = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareSetupGithubEnterpriseAppResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareSetupGithubEnterpriseAppResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareSetupGithubEnterpriseAppResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareSetupGithubEnterpriseAppResponse, a, b2);
      }
      static $() {
        return ["PrepareSetupGithubEnterpriseAppResponse|1 pending_app_uuid 9|2 serialized_manifest 9"];
      }
    };
    FinishSetupGithubEnterpriseAppRequest = class _FinishSetupGithubEnterpriseAppRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationCode = "";
        this.pendingAppUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinishSetupGithubEnterpriseAppRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinishSetupGithubEnterpriseAppRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinishSetupGithubEnterpriseAppRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinishSetupGithubEnterpriseAppRequest, a, b2);
      }
      static $() {
        return ["FinishSetupGithubEnterpriseAppRequest|1 installation_code 9|2 pending_app_uuid 9"];
      }
    };
    FinishSetupGithubEnterpriseAppResponse = class _FinishSetupGithubEnterpriseAppResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinishSetupGithubEnterpriseAppResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinishSetupGithubEnterpriseAppResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinishSetupGithubEnterpriseAppResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinishSetupGithubEnterpriseAppResponse, a, b2);
      }
      static $() {
        return ["FinishSetupGithubEnterpriseAppResponse|1 install_url 9?"];
      }
    };
    ListGithubEnterpriseAppsRequest = class _ListGithubEnterpriseAppsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGithubEnterpriseAppsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGithubEnterpriseAppsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGithubEnterpriseAppsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGithubEnterpriseAppsRequest, a, b2);
      }
      static $() {
        return ["ListGithubEnterpriseAppsRequest|1 team_id 5?"];
      }
    };
    ListGithubEnterpriseAppsResponse = class _ListGithubEnterpriseAppsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apps = [];
        this.canManage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGithubEnterpriseAppsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGithubEnterpriseAppsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGithubEnterpriseAppsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGithubEnterpriseAppsResponse, a, b2);
      }
      static $() {
        return ["ListGithubEnterpriseAppsResponse|1 apps #0*|2 can_manage 8", ListGithubEnterpriseAppsResponse_GithubEnterpriseApp];
      }
    };
    ListGithubEnterpriseAppsResponse_GithubEnterpriseApp = class _ListGithubEnterpriseAppsResponse_GithubEnterpriseApp extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        this.slug = "";
        this.hostname = "";
        this.canDelete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGithubEnterpriseAppsResponse_GithubEnterpriseApp().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGithubEnterpriseAppsResponse_GithubEnterpriseApp().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGithubEnterpriseAppsResponse_GithubEnterpriseApp().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGithubEnterpriseAppsResponse_GithubEnterpriseApp, a, b2);
      }
      static $() {
        return ["ListGithubEnterpriseAppsResponse.GithubEnterpriseApp|1 uuid 9|2 slug 9|3 hostname 9|4 can_delete 8|5 html_url 9?"];
      }
    };
    DeleteGithubEnterpriseAppRequest = class _DeleteGithubEnterpriseAppRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGithubEnterpriseAppRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGithubEnterpriseAppRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGithubEnterpriseAppRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGithubEnterpriseAppRequest, a, b2);
      }
      static $() {
        return ["DeleteGithubEnterpriseAppRequest|1 uuid 9"];
      }
    };
    DeleteGithubEnterpriseAppResponse = class _DeleteGithubEnterpriseAppResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGithubEnterpriseAppResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGithubEnterpriseAppResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGithubEnterpriseAppResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGithubEnterpriseAppResponse, a, b2);
      }
      static $() {
        return ["DeleteGithubEnterpriseAppResponse"];
      }
    };
    SetupGitlabEnterpriseInstanceRequest = class _SetupGitlabEnterpriseInstanceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hostname = "";
        this.accessToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupGitlabEnterpriseInstanceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupGitlabEnterpriseInstanceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupGitlabEnterpriseInstanceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupGitlabEnterpriseInstanceRequest, a, b2);
      }
      static $() {
        return ["SetupGitlabEnterpriseInstanceRequest|1 hostname 9|2 access_token 9|3 group_path 9?|4 slug 9?|5 client_id 9?|6 client_secret 9?|7 external_host 9?|8 team_id 5?"];
      }
    };
    SetupGitlabEnterpriseInstanceResponse = class _SetupGitlabEnterpriseInstanceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupGitlabEnterpriseInstanceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupGitlabEnterpriseInstanceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupGitlabEnterpriseInstanceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupGitlabEnterpriseInstanceResponse, a, b2);
      }
      static $() {
        return ["SetupGitlabEnterpriseInstanceResponse|1 uuid 9"];
      }
    };
    ListGitlabEnterpriseInstancesRequest = class _ListGitlabEnterpriseInstancesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGitlabEnterpriseInstancesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGitlabEnterpriseInstancesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGitlabEnterpriseInstancesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGitlabEnterpriseInstancesRequest, a, b2);
      }
      static $() {
        return ["ListGitlabEnterpriseInstancesRequest|1 team_id 5?"];
      }
    };
    ListGitlabEnterpriseInstancesResponse = class _ListGitlabEnterpriseInstancesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.instances = [];
        this.gitlabServiceAccountTokenConfigured = false;
        this.canManageGitlabServiceAccountToken = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGitlabEnterpriseInstancesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGitlabEnterpriseInstancesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGitlabEnterpriseInstancesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGitlabEnterpriseInstancesResponse, a, b2);
      }
      static $() {
        return ["ListGitlabEnterpriseInstancesResponse|1 instances #0*|2 gitlab_service_account_token_configured 8|3 can_manage_gitlab_service_account_token 8", ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance];
      }
    };
    ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance = class _ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        this.hostname = "";
        this.username = "";
        this.canDelete = false;
        this.hostControlledWebhookUrl = "";
        this.hostControlledWebhookSecret = "";
        this.hostControlledServiceAccountTokenConfigured = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance, a, b2);
      }
      static $() {
        return ["ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance|1 uuid 9|2 hostname 9|3 username 9|4 can_delete 8|5 host_controlled_webhook_url 9|6 host_controlled_webhook_secret 9|7 host_controlled_service_account_token_configured 8|8 external_host 9?"];
      }
    };
    SetGitlabEnterpriseHostControlledServiceAccountTokenRequest = class _SetGitlabEnterpriseHostControlledServiceAccountTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitEnterpriseUuid = "";
        this.accessToken = "";
        this.clearToken = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGitlabEnterpriseHostControlledServiceAccountTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGitlabEnterpriseHostControlledServiceAccountTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGitlabEnterpriseHostControlledServiceAccountTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGitlabEnterpriseHostControlledServiceAccountTokenRequest, a, b2);
      }
      static $() {
        return ["SetGitlabEnterpriseHostControlledServiceAccountTokenRequest|1 git_enterprise_uuid 9|2 access_token 9|3 clear_token 8|4 team_id 5?"];
      }
    };
    SetGitlabEnterpriseHostControlledServiceAccountTokenResponse = class _SetGitlabEnterpriseHostControlledServiceAccountTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGitlabEnterpriseHostControlledServiceAccountTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGitlabEnterpriseHostControlledServiceAccountTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGitlabEnterpriseHostControlledServiceAccountTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGitlabEnterpriseHostControlledServiceAccountTokenResponse, a, b2);
      }
      static $() {
        return ["SetGitlabEnterpriseHostControlledServiceAccountTokenResponse"];
      }
    };
    RotateGitlabEnterpriseWebhookSecretRequest = class _RotateGitlabEnterpriseWebhookSecretRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gitEnterpriseUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateGitlabEnterpriseWebhookSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateGitlabEnterpriseWebhookSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateGitlabEnterpriseWebhookSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateGitlabEnterpriseWebhookSecretRequest, a, b2);
      }
      static $() {
        return ["RotateGitlabEnterpriseWebhookSecretRequest|1 git_enterprise_uuid 9|2 team_id 5?"];
      }
    };
    RotateGitlabEnterpriseWebhookSecretResponse = class _RotateGitlabEnterpriseWebhookSecretResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateGitlabEnterpriseWebhookSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateGitlabEnterpriseWebhookSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateGitlabEnterpriseWebhookSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateGitlabEnterpriseWebhookSecretResponse, a, b2);
      }
      static $() {
        return ["RotateGitlabEnterpriseWebhookSecretResponse"];
      }
    };
    DeleteGitlabEnterpriseInstanceRequest = class _DeleteGitlabEnterpriseInstanceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGitlabEnterpriseInstanceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGitlabEnterpriseInstanceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGitlabEnterpriseInstanceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGitlabEnterpriseInstanceRequest, a, b2);
      }
      static $() {
        return ["DeleteGitlabEnterpriseInstanceRequest|1 uuid 9|2 team_id 5?"];
      }
    };
    DeleteGitlabEnterpriseInstanceResponse = class _DeleteGitlabEnterpriseInstanceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGitlabEnterpriseInstanceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGitlabEnterpriseInstanceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGitlabEnterpriseInstanceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGitlabEnterpriseInstanceResponse, a, b2);
      }
      static $() {
        return ["DeleteGitlabEnterpriseInstanceResponse"];
      }
    };
    SetupBitbucketServerInstanceRequest = class _SetupBitbucketServerInstanceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hostname = "";
        this.accessToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupBitbucketServerInstanceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupBitbucketServerInstanceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupBitbucketServerInstanceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupBitbucketServerInstanceRequest, a, b2);
      }
      static $() {
        return ["SetupBitbucketServerInstanceRequest|1 hostname 9|2 external_host 9?|3 access_token 9"];
      }
    };
    SetupBitbucketServerInstanceResponse = class _SetupBitbucketServerInstanceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupBitbucketServerInstanceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupBitbucketServerInstanceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupBitbucketServerInstanceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupBitbucketServerInstanceResponse, a, b2);
      }
      static $() {
        return ["SetupBitbucketServerInstanceResponse|1 uuid 9"];
      }
    };
    ListBitbucketServerInstancesRequest = class _ListBitbucketServerInstancesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBitbucketServerInstancesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBitbucketServerInstancesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBitbucketServerInstancesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBitbucketServerInstancesRequest, a, b2);
      }
      static $() {
        return ["ListBitbucketServerInstancesRequest"];
      }
    };
    ListBitbucketServerInstancesResponse = class _ListBitbucketServerInstancesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.instances = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBitbucketServerInstancesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBitbucketServerInstancesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBitbucketServerInstancesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBitbucketServerInstancesResponse, a, b2);
      }
      static $() {
        return ["ListBitbucketServerInstancesResponse|1 instances #0*", ListBitbucketServerInstancesResponse_BitbucketServerInstance];
      }
    };
    ListBitbucketServerInstancesResponse_BitbucketServerInstance = class _ListBitbucketServerInstancesResponse_BitbucketServerInstance extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        this.hostname = "";
        this.externalHost = "";
        this.canDelete = false;
        this.serviceAccountTokenConfigured = false;
        this.browserBaseUrl = "";
        this.outboundBaseUrl = "";
        this.oauthAppConfigured = false;
        this.currentUserConnected = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBitbucketServerInstancesResponse_BitbucketServerInstance().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBitbucketServerInstancesResponse_BitbucketServerInstance().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBitbucketServerInstancesResponse_BitbucketServerInstance().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBitbucketServerInstancesResponse_BitbucketServerInstance, a, b2);
      }
      static $() {
        return ["ListBitbucketServerInstancesResponse.BitbucketServerInstance|1 uuid 9|2 hostname 9|3 external_host 9|4 can_delete 8|5 service_account_token_configured 8|6 browser_base_url 9|7 outbound_base_url 9|8 oauth_app_configured 8|9 current_user_connected 8"];
      }
    };
    UpdateBitbucketServerInstanceTokenRequest = class _UpdateBitbucketServerInstanceTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceTokenRequest, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenRequest|1 uuid 9|2 set_token #0 action|3 clear_token #1 action", UpdateBitbucketServerInstanceTokenRequest_SetToken, UpdateBitbucketServerInstanceTokenRequest_ClearToken];
      }
    };
    UpdateBitbucketServerInstanceTokenRequest_SetToken = class _UpdateBitbucketServerInstanceTokenRequest_SetToken extends __protoMessage3116 {
      constructor(data) {
        super();
        this.accessToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest_SetToken().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest_SetToken().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest_SetToken().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceTokenRequest_SetToken, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenRequest.SetToken|1 access_token 9"];
      }
    };
    UpdateBitbucketServerInstanceTokenRequest_ClearToken = class _UpdateBitbucketServerInstanceTokenRequest_ClearToken extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest_ClearToken().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest_ClearToken().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceTokenRequest_ClearToken().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceTokenRequest_ClearToken, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenRequest.ClearToken"];
      }
    };
    UpdateBitbucketServerInstanceTokenResponse = class _UpdateBitbucketServerInstanceTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceTokenResponse, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenResponse"];
      }
    };