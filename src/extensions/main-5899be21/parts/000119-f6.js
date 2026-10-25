class f6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f6, t, r);
      }
      static $() {
        return ["ListGithubEnterpriseAppsRequest|1 team_id 5?"];
      }
    }
    class p6 extends $2 {
      constructor(t) {
        super(), this.apps = [], this.canManage = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p6, t, r);
      }
      static $() {
        return ["ListGithubEnterpriseAppsResponse|1 apps #0*|2 can_manage 8", h6];
      }
    }
    class h6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", this.slug = "", this.hostname = "", this.canDelete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h6, t, r);
      }
      static $() {
        return ["ListGithubEnterpriseAppsResponse.GithubEnterpriseApp|1 uuid 9|2 slug 9|3 hostname 9|4 can_delete 8|5 html_url 9?"];
      }
    }
    class g6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g6, t, r);
      }
      static $() {
        return ["DeleteGithubEnterpriseAppRequest|1 uuid 9"];
      }
    }
    class _6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_6, t, r);
      }
      static $() {
        return ["DeleteGithubEnterpriseAppResponse"];
      }
    }
    class y6 extends $2 {
      constructor(t) {
        super(), this.hostname = "", this.accessToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y6, t, r);
      }
      static $() {
        return ["SetupGitlabEnterpriseInstanceRequest|1 hostname 9|2 access_token 9|3 group_path 9?|4 slug 9?|5 client_id 9?|6 client_secret 9?|7 external_host 9?|8 team_id 5?"];
      }
    }
    class w6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w6, t, r);
      }
      static $() {
        return ["SetupGitlabEnterpriseInstanceResponse|1 uuid 9"];
      }
    }
    class J6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J6, t, r);
      }
      static $() {
        return ["ListGitlabEnterpriseInstancesRequest|1 team_id 5?"];
      }
    }
    class S6 extends $2 {
      constructor(t) {
        super(), this.instances = [], this.gitlabServiceAccountTokenConfigured = !1, this.canManageGitlabServiceAccountToken = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S6, t, r);
      }
      static $() {
        return ["ListGitlabEnterpriseInstancesResponse|1 instances #0*|2 gitlab_service_account_token_configured 8|3 can_manage_gitlab_service_account_token 8", B6];
      }
    }
    class B6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", this.hostname = "", this.username = "", this.canDelete = !1, this.hostControlledWebhookUrl = "", this.hostControlledWebhookSecret = "", this.hostControlledServiceAccountTokenConfigured = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B6, t, r);
      }
      static $() {
        return ["ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance|1 uuid 9|2 hostname 9|3 username 9|4 can_delete 8|5 host_controlled_webhook_url 9|6 host_controlled_webhook_secret 9|7 host_controlled_service_account_token_configured 8|8 external_host 9?"];
      }
    }
    class q6 extends $2 {
      constructor(t) {
        super(), this.gitEnterpriseUuid = "", this.accessToken = "", this.clearToken = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q6, t, r);
      }
      static $() {
        return ["SetGitlabEnterpriseHostControlledServiceAccountTokenRequest|1 git_enterprise_uuid 9|2 access_token 9|3 clear_token 8|4 team_id 5?"];
      }
    }
    class b6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b6, t, r);
      }
      static $() {
        return ["SetGitlabEnterpriseHostControlledServiceAccountTokenResponse"];
      }
    }
    class v6 extends $2 {
      constructor(t) {
        super(), this.gitEnterpriseUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v6, t, r);
      }
      static $() {
        return ["RotateGitlabEnterpriseWebhookSecretRequest|1 git_enterprise_uuid 9|2 team_id 5?"];
      }
    }
    class k6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k6, t, r);
      }
      static $() {
        return ["RotateGitlabEnterpriseWebhookSecretResponse"];
      }
    }
    class P6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P6, t, r);
      }
      static $() {
        return ["DeleteGitlabEnterpriseInstanceRequest|1 uuid 9|2 team_id 5?"];
      }
    }
    class I6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I6, t, r);
      }
      static $() {
        return ["DeleteGitlabEnterpriseInstanceResponse"];
      }
    }
    class T6 extends $2 {
      constructor(t) {
        super(), this.hostname = "", this.accessToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T6, t, r);
      }
      static $() {
        return ["SetupBitbucketServerInstanceRequest|1 hostname 9|2 external_host 9?|3 access_token 9"];
      }
    }
    class x6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x6, t, r);
      }
      static $() {
        return ["SetupBitbucketServerInstanceResponse|1 uuid 9"];
      }
    }
    class E6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E6, t, r);
      }
      static $() {
        return ["ListBitbucketServerInstancesRequest"];
      }
    }
    class R6 extends $2 {
      constructor(t) {
        super(), this.instances = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R6, t, r);
      }
      static $() {
        return ["ListBitbucketServerInstancesResponse|1 instances #0*", C6];
      }
    }
    class C6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", this.hostname = "", this.externalHost = "", this.canDelete = !1, this.serviceAccountTokenConfigured = !1, this.browserBaseUrl = "", this.outboundBaseUrl = "", this.oauthAppConfigured = !1, this.currentUserConnected = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C6, t, r);
      }
      static $() {
        return ["ListBitbucketServerInstancesResponse.BitbucketServerInstance|1 uuid 9|2 hostname 9|3 external_host 9|4 can_delete 8|5 service_account_token_configured 8|6 browser_base_url 9|7 outbound_base_url 9|8 oauth_app_configured 8|9 current_user_connected 8"];
      }
    }
    class U6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U6, t, r);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenRequest|1 uuid 9|2 set_token #0 action|3 clear_token #1 action", A6, O6];
      }
    }
    class A6 extends $2 {
      constructor(t) {
        super(), this.accessToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A6, t, r);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenRequest.SetToken|1 access_token 9"];
      }
    }
    class O6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O6, t, r);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenRequest.ClearToken"];
      }
    }
    class N6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N6, t, r);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceTokenResponse"];
      }
    }
    class M6 extends $2 {
      constructor(t) {
        super(), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M6, t, r);
      }
      static $() {
        return ["DeleteBitbucketServerInstanceRequest|1 uuid 9"];
      }
    }
    class $6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($6, t, r);
      }
      static $() {
        return ["DeleteBitbucketServerInstanceResponse"];
      }
    }
    class D6 extends $2 {
      constructor(t) {
        super(), this.gitEnterpriseUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D6, t, r);
      }
      static $() {
        return ["SyncGitlabReposRequest|1 git_enterprise_uuid 9|2 team_id 5?"];
      }
    }
    class F6 extends $2 {
      constructor(t) {
        super(), this.started = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F6, t, r);
      }
      static $() {
        return ["SyncGitlabReposResponse|1 started 8|2 error_message 9"];
      }
    }
    class L6 extends $2 {
      constructor(t) {
        super(), this.gitEnterpriseUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L6, t, r);
      }
      static $() {
        return ["GetGitlabReposSyncStatusRequest|1 git_enterprise_uuid 9"];
      }
    }
    class G6 extends $2 {
      constructor(t) {
        super(), this.status = F2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G6, t, r);
      }
      static $() {
        return ["GetGitlabReposSyncStatusResponse|1 status #0|2 error_message 9?|3 repos_populated 5?", F2];
      }
    }
    class z6 extends $2 {
      constructor(t) {
        super(), this.installationId = "", this.confirmationCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z6, t, r);
      }
      static $() {
        return ["ConfirmGithubInstallationRequest|1 installation_id 9|2 confirmation_code 9"];
      }
    }
    class K6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K6, t, r);
      }
      static $() {
        return ["ConfirmGithubInstallationResponse|1 ghe_application 9?"];
      }
    }
    class j6 extends $2 {
      constructor(t) {
        super(), this.githubRepo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j6, t, r);
      }
      static $() {
        return ["RegisterGithubCursorCodeRequest|1 github_repo 9|3 ghe_application 9?|4 connect_target #0?|5 connect_source #1?", t6, D2];
      }
    }
    class V6 extends $2 {
      constructor(t) {
        super(), this.cursorCode = "", this.shouldInstall = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V6, t, r);
      }
      static $() {
        return ["RegisterGithubCursorCodeResponse|1 cursor_code 9|2 should_install 8|3 ghe_hostname 9?|4 ghe_app_slug 9?|5 ghe_client_id 9?|6 github_oauth_client_id 9?|7 github_app_slug 9?|8 ghe_app_html_url 9?"];
      }
    }
    class H6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H6, t, r);
      }
      static $() {
        return ["DisconnectGithubRequest|2 ghe_application 9?|3 user_only 8?"];
      }
    }
    class W6 extends $2 {
      constructor(t) {
        super(), this.removedConnectionsCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W6, t, r);
      }
      static $() {
        return ["DisconnectGithubResponse|1 removed_connections_count 5"];
      }
    }
    class Q6 extends $2 {
      constructor(t) {
        super(), this.requestQuota = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q6, t, r);
      }
      static $() {
        return ["UpdateFastRequestsRequest|1 request_quota 5"];
      }
    }
    class Y6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y6, t, r);
      }
      static $() {
        return ["UpdateFastRequestsResponse"];
      }
    }
    class X6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X6, t, r);
      }
      static $() {
        return ["GetFastRequestsRequest"];
      }
    }
    class Z6 extends $2 {
      constructor(t) {
        super(), this.requestQuota = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z6, t, r);
      }
      static $() {
        return ["GetFastRequestsResponse|1 request_quota 5"];
      }
    }
    class t7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t7, t, r);
      }
      static $() {
        return ["DeleteAccountRequest"];
      }
    }
    class r7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r7, t, r);
      }
      static $() {
        return ["DeleteAccountResponse"];
      }
    }
    class e7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e7, t, r);
      }
      static $() {
        return ["GetAccountSettingsRequest"];
      }
    }
    class n7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n7, t, r);
      }
      static $() {
        return ["AccountSettings|1 profile #0|2 xai_link #1|3 cursor #2", s7, i7, o7];
      }
    }
    class s7 extends $2 {
      constructor(t) {
        super(), this.givenName = "", this.familyName = "", this.email = "", this.profileImageUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s7, t, r);
      }
      static $() {
        return ["AccountProfile|1 given_name 9|2 family_name 9|3 email 9|4 profile_image_url 9"];
      }
    }
    class i7 extends $2 {
      constructor(t) {
        super(), this.status = L2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i7, t, r);
      }
      static $() {
        return ["AccountXaiLink|1 status #0", L2];
      }
    }
    class o7 extends $2 {
      constructor(t) {
        super(), this.onPaidTeam = !1, this.pricingOptedOut = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o7, t, r);
      }
      static $() {
        return ["AccountCursorControls|1 on_paid_team 8|2 pricing_opted_out 8"];
      }
    }
    class a7 extends $2 {
      constructor(t) {
        super(), this.target = G2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a7, t, r);
      }
      static $() {
        return ["CreateAccountHandoffRequest|1 target #0", G2];
      }
    }
    class u7 extends $2 {
      constructor(t) {
        super(), this.url = "", this.signedIn = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u7, t, r);
      }
      static $() {
        return ["CreateAccountHandoffResponse|1 url 9|2 signed_in 8"];
      }
    }
    class c7 extends $2 {
      constructor(t) {
        super(), this.publicId = "", this.targetUserId = 0, this.status = "", this.sources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c7, t, r);
      }
      static $() {
        return ["AccountCollapseRun|1 public_id 9|2 target_user_id 5|3 status 9|4 sources #0*|5 created_at #1|6 updated_at #1", l7, a.Timestamp];
      }
    }
    class l7 extends $2 {
      constructor(t) {
        super(), this.sourceUserId = 0, this.status = "", this.steps = [], this.totalSteps = 0, this.doneSteps = 0, this.progressPercent = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l7, t, r);
      }
      static $() {
        return ["AccountCollapseRunSource|1 source_user_id 5|2 status 9|3 steps #0*|4 total_steps 5|5 done_steps 5|6 progress_percent 5", m7];
      }
    }
    class m7 extends $2 {
      constructor(t) {
        super(), this.stepKey = "", this.status = "", this.attemptCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m7, t, r);
      }
      static $() {
        return ["AccountCollapseStep|1 step_key 9|2 status 9|3 attempt_count 5"];
      }
    }
    class d7 extends $2 {
      constructor(t) {
        super(), this.targetUserId = 0, this.sourceUserIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d7, t, r);
      }
      static $() {
        return ["StartAccountCollapseRunRequest|1 target_user_id 5|2 source_user_ids 5*"];
      }
    }
    class f7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f7, t, r);
      }
      static $() {
        return ["StartAccountCollapseRunResponse|1 run #0", c7];
      }
    }
    class p7 extends $2 {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p7, t, r);
      }
      static $() {
        return ["GetAccountCollapseRunRequest|1 public_id 9"];
      }
    }
    class h7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h7, t, r);
      }
      static $() {
        return ["GetAccountCollapseRunResponse|1 run #0", c7];
      }
    }
    class g7 extends $2 {
      constructor(t) {
        super(), this.targetCursorUserId = 0, this.sourceCursorUserIds = [], this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g7, t, r);
      }
      static $() {
        return ["StartCursorAccountCollapseRequest|1 target_cursor_user_id 5|2 source_cursor_user_ids 5*|3 legacy_privacy_acknowledged 8"];
      }
    }
    class _7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_7, t, r);
      }
      static $() {
        return ["StartCursorAccountCollapseResponse|1 run #0", c7];
      }
    }
    class y7 extends $2 {
      constructor(t) {
        super(), this.targetCursorUserId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y7, t, r);
      }
      static $() {
        return ["GetCursorAccountCollapseByTargetRequest|1 target_cursor_user_id 5"];
      }
    }
    class w7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w7, t, r);
      }
      static $() {
        return ["GetCursorAccountCollapseByTargetResponse|1 run #0?", c7];
      }
    }