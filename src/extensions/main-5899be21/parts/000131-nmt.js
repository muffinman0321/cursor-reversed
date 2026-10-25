class nmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nmt, t, r);
      }
      static $() {
        return ["UpdateXaiManagementApiKeyResponse"];
      }
    }
    class smt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new smt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new smt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new smt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(smt, t, r);
      }
      static $() {
        return ["DeleteXaiManagementApiKeyRequest|1 team_id 5|2 api_key_id 9"];
      }
    }
    class imt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new imt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new imt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new imt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(imt, t, r);
      }
      static $() {
        return ["DeleteXaiManagementApiKeyResponse"];
      }
    }
    class omt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new omt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new omt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new omt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(omt, t, r);
      }
      static $() {
        return ["ListXaiManagementApiKeyEndpointAclsRequest|1 team_id 5"];
      }
    }
    class amt extends $2 {
      constructor(t) {
        super(), this.acls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new amt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new amt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new amt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(amt, t, r);
      }
      static $() {
        return ["ListXaiManagementApiKeyEndpointAclsResponse|1 acls #0*", Ylt];
      }
    }
    class umt extends $2 {
      constructor(t) {
        super(), this.id = "", this.maskedKey = "", this.name = "", this.createdAt = a.protoInt64.zero, this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new umt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new umt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new umt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(umt, t, r);
      }
      static $() {
        return ["OrganizationApiKey|1 id 9|2 masked_key 9|3 name 9|4 created_at 3|5 scopes 9*|6 expires_at 3?"];
      }
    }
    class cmt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.name = "", this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cmt, t, r);
      }
      static $() {
        return ["CreateOrganizationApiKeyRequest|1 organization_id 9|2 name 9|3 scopes 9*|4 expires_at 3?"];
      }
    }
    class lmt extends $2 {
      constructor(t) {
        super(), this.apiKey = "", this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lmt, t, r);
      }
      static $() {
        return ["CreateOrganizationApiKeyResponse|1 api_key 9|2 api_key_id 9"];
      }
    }
    class mmt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.apiKeyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mmt, t, r);
      }
      static $() {
        return ["RevokeOrganizationApiKeyRequest|1 organization_id 9|2 api_key_id 9"];
      }
    }
    class dmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dmt, t, r);
      }
      static $() {
        return ["RevokeOrganizationApiKeyResponse"];
      }
    }
    class fmt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fmt, t, r);
      }
      static $() {
        return ["ListOrganizationApiKeysRequest|1 organization_id 9"];
      }
    }
    class pmt extends $2 {
      constructor(t) {
        super(), this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pmt, t, r);
      }
      static $() {
        return ["ListOrganizationApiKeysResponse|1 api_keys #0*", umt];
      }
    }
    class hmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.initialRepoScope = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hmt, t, r);
      }
      static $() {
        return ["CreateTeamServiceAccountRequest|1 team_id 5|2 name 9|3 description 9?|4 initial_repo_scope 9*|5 initial_repo_scope_enabled 8?"];
      }
    }
    class gmt extends $2 {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gmt, t, r);
      }
      static $() {
        return ["CreateTeamServiceAccountResponse|1 service_account #0|2 api_key 9", wmt];
      }
    }
    class _mt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _mt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _mt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _mt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_mt, t, r);
      }
      static $() {
        return ["ListTeamServiceAccountsRequest|1 team_id 5|2 include_archived 8?"];
      }
    }
    class ymt extends $2 {
      constructor(t) {
        super(), this.serviceAccounts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ymt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ymt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ymt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ymt, t, r);
      }
      static $() {
        return ["ListTeamServiceAccountsResponse|1 service_accounts #0*", wmt];
      }
    }
    class wmt extends $2 {
      constructor(t) {
        super(), this.id = "", this.serviceType = "", this.name = "", this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.defaultScopes = [], this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wmt, t, r);
      }
      static $() {
        return ["ServiceAccountInfo|1 id 9|2 service_type 9|3 name 9|4 description 9?|5 created_by_user_id 5?|6 owning_team_id 5?|7 owning_user_id 5?|8 usage_limit_cents 5?|9 created_at 3|10 updated_at 3|11 default_scopes 9*|12 api_keys #0*|13 archived_at 3?|14 current_period_spend_cents 5?|15 suspended_at 3?", Jmt];
      }
    }
    class Jmt extends $2 {
      constructor(t) {
        super(), this.apiKeyId = 0, this.maskedApiKey = "", this.scopes = [], this.createdAt = a.protoInt64.zero, this.repoScope = [], this.repoScopeEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jmt, t, r);
      }
      static $() {
        return ["ServiceAccountKeyInfo|1 api_key_id 5|2 masked_api_key 9|3 scopes 9*|4 created_at 3|5 repo_scope 9*|6 repo_scope_enabled 8"];
      }
    }
    class Smt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Smt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Smt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Smt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Smt, t, r);
      }
      static $() {
        return ["DeleteTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    }
    class Bmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bmt, t, r);
      }
      static $() {
        return ["DeleteTeamServiceAccountResponse"];
      }
    }
    class qmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qmt, t, r);
      }
      static $() {
        return ["ArchiveTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    }
    class bmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bmt, t, r);
      }
      static $() {
        return ["ArchiveTeamServiceAccountResponse"];
      }
    }
    class vmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vmt, t, r);
      }
      static $() {
        return ["UpdateTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9|3 name 9|4 description 9?"];
      }
    }
    class kmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kmt, t, r);
      }
      static $() {
        return ["UpdateTeamServiceAccountResponse"];
      }
    }
    class Pmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pmt, t, r);
      }
      static $() {
        return ["RotateServiceAccountApiKeyRequest|1 team_id 5|2 service_account_id 9|3 old_api_key_id 5?"];
      }
    }
    class Imt extends $2 {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Imt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Imt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Imt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Imt, t, r);
      }
      static $() {
        return ["RotateServiceAccountApiKeyResponse|1 api_key 9|2 key_info #0", Jmt];
      }
    }
    class Tmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tmt, t, r);
      }
      static $() {
        return ["GetTeamRepositoriesForServiceAccountScopeRequest|1 team_id 5"];
      }
    }
    class xmt extends $2 {
      constructor(t) {
        super(), this.owner = "", this.name = "", this.htmlUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xmt, t, r);
      }
      static $() {
        return ["ServiceAccountScopeRepository|1 owner 9|2 name 9|3 html_url 9"];
      }
    }
    class Emt extends $2 {
      constructor(t) {
        super(), this.repositories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Emt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Emt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Emt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Emt, t, r);
      }
      static $() {
        return ["GetTeamRepositoriesForServiceAccountScopeResponse|1 repositories #0*", xmt];
      }
    }
    class Rmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", this.apiKeyId = 0, this.repoScope = [], this.repoScopeEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rmt, t, r);
      }
      static $() {
        return ["UpdateServiceAccountRepoScopeRequest|1 team_id 5|2 service_account_id 9|3 api_key_id 5|4 repo_scope 9*|5 repo_scope_enabled 8"];
      }
    }
    class Cmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cmt, t, r);
      }
      static $() {
        return ["UpdateServiceAccountRepoScopeResponse|1 api_key #0", Jmt];
      }
    }
    class Umt extends $2 {
      constructor(t) {
        super(), this.name = "", this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Umt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Umt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Umt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Umt, t, r);
      }
      static $() {
        return ["CreateUserApiKeyRequest|1 name 9|2 scopes 9*|3 expires_at 3?"];
      }
    }
    class Amt extends $2 {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Amt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Amt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Amt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Amt, t, r);
      }
      static $() {
        return ["CreateUserApiKeyResponse|1 api_key 9"];
      }
    }
    class Omt extends $2 {
      constructor(t) {
        super(), this.id = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Omt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Omt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Omt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Omt, t, r);
      }
      static $() {
        return ["RevokeUserApiKeyRequest|1 id 5"];
      }
    }
    class Nmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nmt, t, r);
      }
      static $() {
        return ["RevokeUserApiKeyResponse"];
      }
    }
    class Mmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mmt, t, r);
      }
      static $() {
        return ["ListUserApiKeysRequest"];
      }
    }
    class $mt extends $2 {
      constructor(t) {
        super(), this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $mt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $mt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $mt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($mt, t, r);
      }
      static $() {
        return ["ListUserApiKeysResponse|1 api_keys #0*", Oct];
      }
    }
    class Dmt extends $2 {
      constructor(t) {
        super(), this.userId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dmt, t, r);
      }
      static $() {
        return ["ServiceTokenCreator|1 user_id 9|2 name 9?"];
      }
    }
    class Fmt extends $2 {
      constructor(t) {
        super(), this.publicId = "", this.ownerType = r4.UNSPECIFIED, this.ownerId = "", this.name = "", this.maskedKey = "", this.permissionIds = [], this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fmt, t, r);
      }
      static $() {
        return ["ServiceToken|1 public_id 9|2 owner_type #0|3 owner_id 9|4 name 9|5 masked_key 9|6 permission_ids 9*|7 created_at 3|8 updated_at 3|9 expires_at 3?|10 revoked_at 3?|11 created_by #1", r4, Dmt];
      }
    }
    class Lmt extends $2 {
      constructor(t) {
        super(), this.owner = {
          case: void 0
        }, this.name = "", this.permissionIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lmt, t, r);
      }
      static $() {
        return ["CreateServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 name 9|5 permission_ids 9*|6 expires_at 3?"];
      }
    }
    class Gmt extends $2 {
      constructor(t) {
        super(), this.secret = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gmt, t, r);
      }
      static $() {
        return ["CreateServiceTokenResponse|1 secret 9|2 service_token #0", Fmt];
      }
    }
    class zmt extends $2 {
      constructor(t) {
        super(), this.owner = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zmt, t, r);
      }
      static $() {
        return ["ListServiceTokensRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner"];
      }
    }
    class Kmt extends $2 {
      constructor(t) {
        super(), this.serviceTokens = [], this.fineGrainedKeysEnabled = !1, this.teamCatalogPermissionsEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kmt, t, r);
      }
      static $() {
        return ["ListServiceTokensResponse|1 service_tokens #0*|2 fine_grained_keys_enabled 8|3 team_catalog_permissions_enabled 8", Fmt];
      }
    }
    class jmt extends $2 {
      constructor(t) {
        super(), this.owner = {
          case: void 0
        }, this.publicId = "", this.permissionIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jmt, t, r);
      }
      static $() {
        return ["UpdateServiceTokenPermissionsRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9|5 permission_ids 9*"];
      }
    }
    class Vmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vmt, t, r);
      }
      static $() {
        return ["UpdateServiceTokenPermissionsResponse|1 service_token #0", Fmt];
      }
    }
    class Hmt extends $2 {
      constructor(t) {
        super(), this.owner = {
          case: void 0
        }, this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hmt, t, r);
      }
      static $() {
        return ["RevokeServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9"];
      }
    }
    class Wmt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wmt, t, r);
      }
      static $() {
        return ["RevokeServiceTokenResponse"];
      }
    }
    class Qmt extends $2 {
      constructor(t) {
        super(), this.owner = {
          case: void 0
        }, this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qmt, t, r);
      }
      static $() {
        return ["RotateServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9"];
      }
    }
    class Ymt extends $2 {
      constructor(t) {
        super(), this.secret = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ymt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ymt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ymt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ymt, t, r);
      }
      static $() {
        return ["RotateServiceTokenResponse|1 secret 9|2 service_token #0", Fmt];
      }
    }
    class Xmt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xmt, t, r);
      }
      static $() {
        return ["CreateTeamRequest|1 name 9|2 privacy_mode_forced 8?|3 allow_domain_join 8?|4 source 9?"];
      }
    }
    class Zmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zmt, t, r);
      }
      static $() {
        return ["CreateTeamResponse|1 team_id 5"];
      }
    }
    class tdt extends $2 {
      constructor(t) {
        super(), this.includePendingInviteCode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tdt, t, r);
      }
      static $() {
        return ["GetJoinableTeamsByDomainRequest|1 include_pending_invite_code 8"];
      }
    }
    class rdt extends $2 {
      constructor(t) {
        super(), this.id = 0, this.name = "", this.memberCount = 0, this.memberNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rdt, t, r);
      }
      static $() {
        return ["JoinableTeam|1 id 5|2 name 9|3 member_count 5|4 member_names 9*"];
      }
    }
    class edt extends $2 {
      constructor(t) {
        super(), this.teams = [], this.emailDomain = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new edt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new edt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new edt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(edt, t, r);
      }
      static $() {
        return ["GetJoinableTeamsByDomainResponse|1 teams #0*|2 email_domain 9|3 pending_invite_code 9?", rdt];
      }
    }
    class ndt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ndt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ndt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ndt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ndt, t, r);
      }
      static $() {
        return ["JoinTeamByDomainRequest|1 team_id 5"];
      }
    }
    class sdt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sdt, t, r);
      }
      static $() {
        return ["JoinTeamByDomainResponse|1 success 8"];
      }
    }
    class idt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.allowDomainJoin = !1, this.enabledDomains = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new idt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new idt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new idt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(idt, t, r);
      }
      static $() {
        return ["UpdateTeamDomainJoinSettingRequest|1 team_id 5|2 allow_domain_join 8|3 enabled_domains 9*|4 enforce_invite_domain_on_accept 8?"];
      }
    }
    class odt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new odt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new odt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new odt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(odt, t, r);
      }
      static $() {
        return ["UpdateTeamDomainJoinSettingResponse"];
      }
    }
    class adt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new adt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new adt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new adt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(adt, t, r);
      }
      static $() {
        return ["GetTeamMemberDomainsRequest|1 team_id 5"];
      }
    }
    class udt extends $2 {
      constructor(t) {
        super(), this.domain = "", this.memberCount = 0, this.isEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new udt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new udt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new udt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(udt, t, r);
      }
      static $() {
        return ["TeamMemberDomain|1 domain 9|2 member_count 5|3 is_enabled 8"];
      }
    }