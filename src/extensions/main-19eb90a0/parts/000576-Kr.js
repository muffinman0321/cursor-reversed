class Kr extends T {
        constructor(e) {
          super(), this.flowId = "", this.state = "", this.githubUrl = "", this.expiresAtMs = n.protoInt64.zero, this.shouldInstall = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kr, e, t);
        }
        static $() {
          return ["PrepareGithubConnectFlowResponse|1 flow_id 9|2 state 9|3 github_url 9|4 expires_at_ms 3|5 should_install 8|6 ghe_application 9?"];
        }
      }
      class Vr extends T {
        constructor(e) {
          super(), this.state = "", this.verifier = "", this.code = "", this.installationId = "", this.setupAction = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vr, e, t);
        }
        static $() {
          return ["CompleteGithubConnectFlowRequest|1 state 9|2 verifier 9|3 code 9|4 installation_id 9|5 setup_action 9|6 ghe_application 9?"];
        }
      }
      class Yr extends T {
        constructor(e) {
          super(), this.outcome = Zr.UNSPECIFIED, this.installationId = "", this.confirmationCode = "", this.githubLogin = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yr, e, t);
        }
        static $() {
          return ["CompleteGithubConnectFlowResponse|1 outcome #0|2 installation_id 9|3 confirmation_code 9|4 github_login 9|5 ghe_application 9?", Zr];
        }
      }
      var Zr = (0, d.QT)(n.proto3, C, "CompleteGithubConnectFlowResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CONNECTED"], [2, "PENDING_APPROVAL"], [3, "NEEDS_CONFIRMATION"]], 1);
      class Qr extends T {
        constructor(e) {
          super(), this.hostname = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qr, e, t);
        }
        static $() {
          return ["PrepareSetupGithubEnterpriseAppRequest|1 hostname 9|2 external_host 9?|3 team_id 5?"];
        }
      }
      class Xr extends T {
        constructor(e) {
          super(), this.pendingAppUuid = "", this.serializedManifest = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xr, e, t);
        }
        static $() {
          return ["PrepareSetupGithubEnterpriseAppResponse|1 pending_app_uuid 9|2 serialized_manifest 9"];
        }
      }
      class en extends T {
        constructor(e) {
          super(), this.installationCode = "", this.pendingAppUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new en().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new en().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new en().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(en, e, t);
        }
        static $() {
          return ["FinishSetupGithubEnterpriseAppRequest|1 installation_code 9|2 pending_app_uuid 9"];
        }
      }
      class tn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tn, e, t);
        }
        static $() {
          return ["FinishSetupGithubEnterpriseAppResponse|1 install_url 9?"];
        }
      }
      class rn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rn, e, t);
        }
        static $() {
          return ["ListGithubEnterpriseAppsRequest|1 team_id 5?"];
        }
      }
      class nn extends T {
        constructor(e) {
          super(), this.apps = [], this.canManage = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nn, e, t);
        }
        static $() {
          return ["ListGithubEnterpriseAppsResponse|1 apps #0*|2 can_manage 8", sn];
        }
      }
      class sn extends T {
        constructor(e) {
          super(), this.uuid = "", this.slug = "", this.hostname = "", this.canDelete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sn, e, t);
        }
        static $() {
          return ["ListGithubEnterpriseAppsResponse.GithubEnterpriseApp|1 uuid 9|2 slug 9|3 hostname 9|4 can_delete 8|5 html_url 9?"];
        }
      }
      class on extends T {
        constructor(e) {
          super(), this.uuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new on().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new on().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new on().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(on, e, t);
        }
        static $() {
          return ["DeleteGithubEnterpriseAppRequest|1 uuid 9"];
        }
      }
      class an extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new an().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new an().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new an().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(an, e, t);
        }
        static $() {
          return ["DeleteGithubEnterpriseAppResponse"];
        }
      }
      class cn extends T {
        constructor(e) {
          super(), this.hostname = "", this.accessToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cn, e, t);
        }
        static $() {
          return ["SetupGitlabEnterpriseInstanceRequest|1 hostname 9|2 access_token 9|3 group_path 9?|4 slug 9?|5 client_id 9?|6 client_secret 9?|7 external_host 9?|8 team_id 5?"];
        }
      }
      class ln extends T {
        constructor(e) {
          super(), this.uuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ln, e, t);
        }
        static $() {
          return ["SetupGitlabEnterpriseInstanceResponse|1 uuid 9"];
        }
      }
      class un extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(un, e, t);
        }
        static $() {
          return ["ListGitlabEnterpriseInstancesRequest|1 team_id 5?"];
        }
      }
      class dn extends T {
        constructor(e) {
          super(), this.instances = [], this.gitlabServiceAccountTokenConfigured = !1, this.canManageGitlabServiceAccountToken = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dn, e, t);
        }
        static $() {
          return ["ListGitlabEnterpriseInstancesResponse|1 instances #0*|2 gitlab_service_account_token_configured 8|3 can_manage_gitlab_service_account_token 8", pn];
        }
      }
      class pn extends T {
        constructor(e) {
          super(), this.uuid = "", this.hostname = "", this.username = "", this.canDelete = !1, this.hostControlledWebhookUrl = "", this.hostControlledWebhookSecret = "", this.hostControlledServiceAccountTokenConfigured = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pn, e, t);
        }
        static $() {
          return ["ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance|1 uuid 9|2 hostname 9|3 username 9|4 can_delete 8|5 host_controlled_webhook_url 9|6 host_controlled_webhook_secret 9|7 host_controlled_service_account_token_configured 8|8 external_host 9?"];
        }
      }
      class mn extends T {
        constructor(e) {
          super(), this.gitEnterpriseUuid = "", this.accessToken = "", this.clearToken = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mn, e, t);
        }
        static $() {
          return ["SetGitlabEnterpriseHostControlledServiceAccountTokenRequest|1 git_enterprise_uuid 9|2 access_token 9|3 clear_token 8|4 team_id 5?"];
        }
      }
      class hn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hn, e, t);
        }
        static $() {
          return ["SetGitlabEnterpriseHostControlledServiceAccountTokenResponse"];
        }
      }
      class fn extends T {
        constructor(e) {
          super(), this.gitEnterpriseUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fn, e, t);
        }
        static $() {
          return ["RotateGitlabEnterpriseWebhookSecretRequest|1 git_enterprise_uuid 9|2 team_id 5?"];
        }
      }
      class gn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gn, e, t);
        }
        static $() {
          return ["RotateGitlabEnterpriseWebhookSecretResponse"];
        }
      }
      class yn extends T {
        constructor(e) {
          super(), this.uuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yn, e, t);
        }
        static $() {
          return ["DeleteGitlabEnterpriseInstanceRequest|1 uuid 9|2 team_id 5?"];
        }
      }
      class wn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wn, e, t);
        }
        static $() {
          return ["DeleteGitlabEnterpriseInstanceResponse"];
        }
      }
      class vn extends T {
        constructor(e) {
          super(), this.hostname = "", this.accessToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vn, e, t);
        }
        static $() {
          return ["SetupBitbucketServerInstanceRequest|1 hostname 9|2 external_host 9?|3 access_token 9"];
        }
      }
      class _n extends T {
        constructor(e) {
          super(), this.uuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_n, e, t);
        }
        static $() {
          return ["SetupBitbucketServerInstanceResponse|1 uuid 9"];
        }
      }
      class bn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bn, e, t);
        }
        static $() {
          return ["ListBitbucketServerInstancesRequest"];
        }
      }
      class Sn extends T {
        constructor(e) {
          super(), this.instances = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sn, e, t);
        }
        static $() {
          return ["ListBitbucketServerInstancesResponse|1 instances #0*", kn];
        }
      }
      class kn extends T {
        constructor(e) {
          super(), this.uuid = "", this.hostname = "", this.externalHost = "", this.canDelete = !1, this.serviceAccountTokenConfigured = !1, this.browserBaseUrl = "", this.outboundBaseUrl = "", this.oauthAppConfigured = !1, this.currentUserConnected = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kn, e, t);
        }
        static $() {
          return ["ListBitbucketServerInstancesResponse.BitbucketServerInstance|1 uuid 9|2 hostname 9|3 external_host 9|4 can_delete 8|5 service_account_token_configured 8|6 browser_base_url 9|7 outbound_base_url 9|8 oauth_app_configured 8|9 current_user_connected 8"];
        }
      }
      class In extends T {
        constructor(e) {
          super(), this.uuid = "", this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new In().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new In().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new In().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(In, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceTokenRequest|1 uuid 9|2 set_token #0 action|3 clear_token #1 action", xn, En];
        }
      }
      class xn extends T {
        constructor(e) {
          super(), this.accessToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xn, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceTokenRequest.SetToken|1 access_token 9"];
        }
      }
      class En extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new En().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new En().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new En().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(En, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceTokenRequest.ClearToken"];
        }
      }
      class Cn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cn, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceTokenResponse"];
        }
      }
      class Tn extends T {
        constructor(e) {
          super(), this.uuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tn, e, t);
        }
        static $() {
          return ["DeleteBitbucketServerInstanceRequest|1 uuid 9"];
        }
      }
      class Pn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pn, e, t);
        }
        static $() {
          return ["DeleteBitbucketServerInstanceResponse"];
        }
      }
      class An extends T {
        constructor(e) {
          super(), this.gitEnterpriseUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new An().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new An().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new An().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(An, e, t);
        }
        static $() {
          return ["SyncGitlabReposRequest|1 git_enterprise_uuid 9|2 team_id 5?"];
        }
      }
      class Jn extends T {
        constructor(e) {
          super(), this.started = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jn, e, t);
        }
        static $() {
          return ["SyncGitlabReposResponse|1 started 8|2 error_message 9"];
        }
      }
      class Rn extends T {
        constructor(e) {
          super(), this.gitEnterpriseUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rn, e, t);
        }
        static $() {
          return ["GetGitlabReposSyncStatusRequest|1 git_enterprise_uuid 9"];
        }
      }
      class Bn extends T {
        constructor(e) {
          super(), this.status = A.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bn, e, t);
        }
        static $() {
          return ["GetGitlabReposSyncStatusResponse|1 status #0|2 error_message 9?|3 repos_populated 5?", A];
        }
      }
      class Mn extends T {
        constructor(e) {
          super(), this.installationId = "", this.confirmationCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mn, e, t);
        }
        static $() {
          return ["ConfirmGithubInstallationRequest|1 installation_id 9|2 confirmation_code 9"];
        }
      }
      class qn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qn, e, t);
        }
        static $() {
          return ["ConfirmGithubInstallationResponse|1 ghe_application 9?"];
        }
      }
      class On extends T {
        constructor(e) {
          super(), this.githubRepo = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new On().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new On().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new On().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(On, e, t);
        }
        static $() {
          return ["RegisterGithubCursorCodeRequest|1 github_repo 9|3 ghe_application 9?|4 connect_target #0?|5 connect_source #1?", jr, P];
        }
      }
      class Dn extends T {
        constructor(e) {
          super(), this.cursorCode = "", this.shouldInstall = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dn, e, t);
        }
        static $() {
          return ["RegisterGithubCursorCodeResponse|1 cursor_code 9|2 should_install 8|3 ghe_hostname 9?|4 ghe_app_slug 9?|5 ghe_client_id 9?|6 github_oauth_client_id 9?|7 github_app_slug 9?|8 ghe_app_html_url 9?"];
        }
      }
      class Nn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nn, e, t);
        }
        static $() {
          return ["DisconnectGithubRequest|2 ghe_application 9?|3 user_only 8?"];
        }
      }
      class Un extends T {
        constructor(e) {
          super(), this.removedConnectionsCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Un, e, t);
        }
        static $() {
          return ["DisconnectGithubResponse|1 removed_connections_count 5"];
        }
      }
      class Fn extends T {
        constructor(e) {
          super(), this.requestQuota = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fn, e, t);
        }
        static $() {
          return ["UpdateFastRequestsRequest|1 request_quota 5"];
        }
      }
      class $n extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($n, e, t);
        }
        static $() {
          return ["UpdateFastRequestsResponse"];
        }
      }
      class Ln extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ln, e, t);
        }
        static $() {
          return ["GetFastRequestsRequest"];
        }
      }
      class jn extends T {
        constructor(e) {
          super(), this.requestQuota = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jn, e, t);
        }
        static $() {
          return ["GetFastRequestsResponse|1 request_quota 5"];
        }
      }
      class Gn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gn, e, t);
        }
        static $() {
          return ["DeleteAccountRequest"];
        }
      }
      class zn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zn, e, t);
        }
        static $() {
          return ["DeleteAccountResponse"];
        }
      }
      class Hn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hn, e, t);
        }
        static $() {
          return ["GetAccountSettingsRequest"];
        }
      }
      class Wn extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wn, e, t);
        }
        static $() {
          return ["AccountSettings|1 profile #0|2 xai_link #1|3 cursor #2", Kn, Vn, Yn];
        }
      }
      class Kn extends T {
        constructor(e) {
          super(), this.givenName = "", this.familyName = "", this.email = "", this.profileImageUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kn, e, t);
        }
        static $() {
          return ["AccountProfile|1 given_name 9|2 family_name 9|3 email 9|4 profile_image_url 9"];
        }
      }
      class Vn extends T {
        constructor(e) {
          super(), this.status = J.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vn, e, t);
        }
        static $() {
          return ["AccountXaiLink|1 status #0", J];
        }
      }
      class Yn extends T {
        constructor(e) {
          super(), this.onPaidTeam = !1, this.pricingOptedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yn, e, t);
        }
        static $() {
          return ["AccountCursorControls|1 on_paid_team 8|2 pricing_opted_out 8"];
        }
      }
      class Zn extends T {
        constructor(e) {
          super(), this.target = R.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zn, e, t);
        }
        static $() {
          return ["CreateAccountHandoffRequest|1 target #0", R];
        }
      }