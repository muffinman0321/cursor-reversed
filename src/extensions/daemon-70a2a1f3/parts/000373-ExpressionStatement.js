ListOrganizationApiKeysResponse = class _ListOrganizationApiKeysResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationApiKeysResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationApiKeysResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationApiKeysResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationApiKeysResponse, a, b2);
      }
      static $() {
        return ["ListOrganizationApiKeysResponse|1 api_keys #0*", OrganizationApiKey];
      }
    };
    CreateTeamServiceAccountRequest = class _CreateTeamServiceAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.initialRepoScope = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamServiceAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamServiceAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamServiceAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamServiceAccountRequest, a, b2);
      }
      static $() {
        return ["CreateTeamServiceAccountRequest|1 team_id 5|2 name 9|3 description 9?|4 initial_repo_scope 9*|5 initial_repo_scope_enabled 8?"];
      }
    };
    CreateTeamServiceAccountResponse = class _CreateTeamServiceAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamServiceAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamServiceAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamServiceAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamServiceAccountResponse, a, b2);
      }
      static $() {
        return ["CreateTeamServiceAccountResponse|1 service_account #0|2 api_key 9", ServiceAccountInfo];
      }
    };
    ListTeamServiceAccountsRequest = class _ListTeamServiceAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["ListTeamServiceAccountsRequest|1 team_id 5|2 include_archived 8?"];
      }
    };
    ListTeamServiceAccountsResponse = class _ListTeamServiceAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["ListTeamServiceAccountsResponse|1 service_accounts #0*", ServiceAccountInfo];
      }
    };
    ServiceAccountInfo = class _ServiceAccountInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.serviceType = "";
        this.name = "";
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.defaultScopes = [];
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceAccountInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceAccountInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceAccountInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceAccountInfo, a, b2);
      }
      static $() {
        return ["ServiceAccountInfo|1 id 9|2 service_type 9|3 name 9|4 description 9?|5 created_by_user_id 5?|6 owning_team_id 5?|7 owning_user_id 5?|8 usage_limit_cents 5?|9 created_at 3|10 updated_at 3|11 default_scopes 9*|12 api_keys #0*|13 archived_at 3?|14 current_period_spend_cents 5?|15 suspended_at 3?", ServiceAccountKeyInfo];
      }
    };
    ServiceAccountKeyInfo = class _ServiceAccountKeyInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeyId = 0;
        this.maskedApiKey = "";
        this.scopes = [];
        this.createdAt = protoInt64.zero;
        this.repoScope = [];
        this.repoScopeEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceAccountKeyInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceAccountKeyInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceAccountKeyInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceAccountKeyInfo, a, b2);
      }
      static $() {
        return ["ServiceAccountKeyInfo|1 api_key_id 5|2 masked_api_key 9|3 scopes 9*|4 created_at 3|5 repo_scope 9*|6 repo_scope_enabled 8"];
      }
    };
    DeleteTeamServiceAccountRequest = class _DeleteTeamServiceAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamServiceAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamServiceAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamServiceAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamServiceAccountRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    };
    DeleteTeamServiceAccountResponse = class _DeleteTeamServiceAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamServiceAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamServiceAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamServiceAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamServiceAccountResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamServiceAccountResponse"];
      }
    };
    ArchiveTeamServiceAccountRequest = class _ArchiveTeamServiceAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ArchiveTeamServiceAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ArchiveTeamServiceAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ArchiveTeamServiceAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveTeamServiceAccountRequest, a, b2);
      }
      static $() {
        return ["ArchiveTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    };
    ArchiveTeamServiceAccountResponse = class _ArchiveTeamServiceAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ArchiveTeamServiceAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ArchiveTeamServiceAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ArchiveTeamServiceAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveTeamServiceAccountResponse, a, b2);
      }
      static $() {
        return ["ArchiveTeamServiceAccountResponse"];
      }
    };
    UpdateTeamServiceAccountRequest = class _UpdateTeamServiceAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamServiceAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamServiceAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamServiceAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamServiceAccountRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9|3 name 9|4 description 9?"];
      }
    };
    UpdateTeamServiceAccountResponse = class _UpdateTeamServiceAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamServiceAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamServiceAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamServiceAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamServiceAccountResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamServiceAccountResponse"];
      }
    };
    RotateServiceAccountApiKeyRequest = class _RotateServiceAccountApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateServiceAccountApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateServiceAccountApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateServiceAccountApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateServiceAccountApiKeyRequest, a, b2);
      }
      static $() {
        return ["RotateServiceAccountApiKeyRequest|1 team_id 5|2 service_account_id 9|3 old_api_key_id 5?"];
      }
    };
    RotateServiceAccountApiKeyResponse = class _RotateServiceAccountApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateServiceAccountApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateServiceAccountApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateServiceAccountApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateServiceAccountApiKeyResponse, a, b2);
      }
      static $() {
        return ["RotateServiceAccountApiKeyResponse|1 api_key 9|2 key_info #0", ServiceAccountKeyInfo];
      }
    };
    GetTeamRepositoriesForServiceAccountScopeRequest = class _GetTeamRepositoriesForServiceAccountScopeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamRepositoriesForServiceAccountScopeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamRepositoriesForServiceAccountScopeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamRepositoriesForServiceAccountScopeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamRepositoriesForServiceAccountScopeRequest, a, b2);
      }
      static $() {
        return ["GetTeamRepositoriesForServiceAccountScopeRequest|1 team_id 5"];
      }
    };
    ServiceAccountScopeRepository = class _ServiceAccountScopeRepository extends __protoMessage3116 {
      constructor(data) {
        super();
        this.owner = "";
        this.name = "";
        this.htmlUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceAccountScopeRepository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceAccountScopeRepository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceAccountScopeRepository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceAccountScopeRepository, a, b2);
      }
      static $() {
        return ["ServiceAccountScopeRepository|1 owner 9|2 name 9|3 html_url 9"];
      }
    };
    GetTeamRepositoriesForServiceAccountScopeResponse = class _GetTeamRepositoriesForServiceAccountScopeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repositories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamRepositoriesForServiceAccountScopeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamRepositoriesForServiceAccountScopeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamRepositoriesForServiceAccountScopeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamRepositoriesForServiceAccountScopeResponse, a, b2);
      }
      static $() {
        return ["GetTeamRepositoriesForServiceAccountScopeResponse|1 repositories #0*", ServiceAccountScopeRepository];
      }
    };
    UpdateServiceAccountRepoScopeRequest = class _UpdateServiceAccountRepoScopeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        this.apiKeyId = 0;
        this.repoScope = [];
        this.repoScopeEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateServiceAccountRepoScopeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateServiceAccountRepoScopeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateServiceAccountRepoScopeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateServiceAccountRepoScopeRequest, a, b2);
      }
      static $() {
        return ["UpdateServiceAccountRepoScopeRequest|1 team_id 5|2 service_account_id 9|3 api_key_id 5|4 repo_scope 9*|5 repo_scope_enabled 8"];
      }
    };
    UpdateServiceAccountRepoScopeResponse = class _UpdateServiceAccountRepoScopeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateServiceAccountRepoScopeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateServiceAccountRepoScopeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateServiceAccountRepoScopeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateServiceAccountRepoScopeResponse, a, b2);
      }
      static $() {
        return ["UpdateServiceAccountRepoScopeResponse|1 api_key #0", ServiceAccountKeyInfo];
      }
    };
    CreateUserApiKeyRequest = class _CreateUserApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateUserApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateUserApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateUserApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateUserApiKeyRequest, a, b2);
      }
      static $() {
        return ["CreateUserApiKeyRequest|1 name 9|2 scopes 9*|3 expires_at 3?"];
      }
    };
    CreateUserApiKeyResponse = class _CreateUserApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateUserApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateUserApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateUserApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateUserApiKeyResponse, a, b2);
      }
      static $() {
        return ["CreateUserApiKeyResponse|1 api_key 9"];
      }
    };
    RevokeUserApiKeyRequest = class _RevokeUserApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeUserApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeUserApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeUserApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeUserApiKeyRequest, a, b2);
      }
      static $() {
        return ["RevokeUserApiKeyRequest|1 id 5"];
      }
    };
    RevokeUserApiKeyResponse = class _RevokeUserApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeUserApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeUserApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeUserApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeUserApiKeyResponse, a, b2);
      }
      static $() {
        return ["RevokeUserApiKeyResponse"];
      }
    };
    ListUserApiKeysRequest = class _ListUserApiKeysRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUserApiKeysRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUserApiKeysRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUserApiKeysRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUserApiKeysRequest, a, b2);
      }
      static $() {
        return ["ListUserApiKeysRequest"];
      }
    };
    ListUserApiKeysResponse = class _ListUserApiKeysResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUserApiKeysResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUserApiKeysResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUserApiKeysResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUserApiKeysResponse, a, b2);
      }
      static $() {
        return ["ListUserApiKeysResponse|1 api_keys #0*", ApiKey];
      }
    };
    ServiceTokenCreator = class _ServiceTokenCreator extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceTokenCreator().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceTokenCreator().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceTokenCreator().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceTokenCreator, a, b2);
      }
      static $() {
        return ["ServiceTokenCreator|1 user_id 9|2 name 9?"];
      }
    };
    ServiceToken = class _ServiceToken extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicId = "";
        this.ownerType = ServiceTokenOwnerType.UNSPECIFIED;
        this.ownerId = "";
        this.name = "";
        this.maskedKey = "";
        this.permissionIds = [];
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceToken().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceToken().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceToken().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceToken, a, b2);
      }
      static $() {
        return ["ServiceToken|1 public_id 9|2 owner_type #0|3 owner_id 9|4 name 9|5 masked_key 9|6 permission_ids 9*|7 created_at 3|8 updated_at 3|9 expires_at 3?|10 revoked_at 3?|11 created_by #1", ServiceTokenOwnerType, ServiceTokenCreator];
      }
    };
    CreateServiceTokenRequest = class _CreateServiceTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.owner = {
          case: void 0
        };
        this.name = "";
        this.permissionIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateServiceTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateServiceTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateServiceTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateServiceTokenRequest, a, b2);
      }
      static $() {
        return ["CreateServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 name 9|5 permission_ids 9*|6 expires_at 3?"];
      }
    };
    CreateServiceTokenResponse = class _CreateServiceTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.secret = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateServiceTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateServiceTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateServiceTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateServiceTokenResponse, a, b2);
      }
      static $() {
        return ["CreateServiceTokenResponse|1 secret 9|2 service_token #0", ServiceToken];
      }
    };
    ListServiceTokensRequest = class _ListServiceTokensRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.owner = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListServiceTokensRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListServiceTokensRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListServiceTokensRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListServiceTokensRequest, a, b2);
      }
      static $() {
        return ["ListServiceTokensRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner"];
      }
    };
    ListServiceTokensResponse = class _ListServiceTokensResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceTokens = [];
        this.fineGrainedKeysEnabled = false;
        this.teamCatalogPermissionsEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListServiceTokensResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListServiceTokensResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListServiceTokensResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListServiceTokensResponse, a, b2);
      }
      static $() {
        return ["ListServiceTokensResponse|1 service_tokens #0*|2 fine_grained_keys_enabled 8|3 team_catalog_permissions_enabled 8", ServiceToken];
      }
    };
    UpdateServiceTokenPermissionsRequest = class _UpdateServiceTokenPermissionsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.owner = {
          case: void 0
        };
        this.publicId = "";
        this.permissionIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateServiceTokenPermissionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateServiceTokenPermissionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateServiceTokenPermissionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateServiceTokenPermissionsRequest, a, b2);
      }
      static $() {
        return ["UpdateServiceTokenPermissionsRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9|5 permission_ids 9*"];
      }
    };
    UpdateServiceTokenPermissionsResponse = class _UpdateServiceTokenPermissionsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateServiceTokenPermissionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateServiceTokenPermissionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateServiceTokenPermissionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateServiceTokenPermissionsResponse, a, b2);
      }
      static $() {
        return ["UpdateServiceTokenPermissionsResponse|1 service_token #0", ServiceToken];
      }
    };
    RevokeServiceTokenRequest = class _RevokeServiceTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.owner = {
          case: void 0
        };
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeServiceTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeServiceTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeServiceTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeServiceTokenRequest, a, b2);
      }
      static $() {
        return ["RevokeServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9"];
      }
    };
    RevokeServiceTokenResponse = class _RevokeServiceTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeServiceTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeServiceTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeServiceTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeServiceTokenResponse, a, b2);
      }
      static $() {
        return ["RevokeServiceTokenResponse"];
      }
    };
    RotateServiceTokenRequest = class _RotateServiceTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.owner = {
          case: void 0
        };
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateServiceTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateServiceTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateServiceTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateServiceTokenRequest, a, b2);
      }
      static $() {
        return ["RotateServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9"];
      }
    };
    RotateServiceTokenResponse = class _RotateServiceTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.secret = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateServiceTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateServiceTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateServiceTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateServiceTokenResponse, a, b2);
      }
      static $() {
        return ["RotateServiceTokenResponse|1 secret 9|2 service_token #0", ServiceToken];
      }
    };
    CreateTeamRequest = class _CreateTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamRequest, a, b2);
      }
      static $() {
        return ["CreateTeamRequest|1 name 9|2 privacy_mode_forced 8?|3 allow_domain_join 8?|4 source 9?"];
      }
    };
    CreateTeamResponse = class _CreateTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamResponse, a, b2);
      }
      static $() {
        return ["CreateTeamResponse|1 team_id 5"];
      }
    };