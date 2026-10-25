class rg extends R {
        constructor(e) {
          super(), this.organizationId = "", this.name = "", this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rg, e, t);
        }
        static $() {
          return ["CreateOrganizationApiKeyRequest|1 organization_id 9|2 name 9|3 scopes 9*|4 expires_at 3?"];
        }
      }
      class ng extends R {
        constructor(e) {
          super(), this.apiKey = "", this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ng().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ng().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ng().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ng, e, t);
        }
        static $() {
          return ["CreateOrganizationApiKeyResponse|1 api_key 9|2 api_key_id 9"];
        }
      }
      class sg extends R {
        constructor(e) {
          super(), this.organizationId = "", this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sg, e, t);
        }
        static $() {
          return ["RevokeOrganizationApiKeyRequest|1 organization_id 9|2 api_key_id 9"];
        }
      }
      class og extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new og().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new og().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new og().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(og, e, t);
        }
        static $() {
          return ["RevokeOrganizationApiKeyResponse"];
        }
      }
      class ig extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ig().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ig().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ig().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ig, e, t);
        }
        static $() {
          return ["ListOrganizationApiKeysRequest|1 organization_id 9"];
        }
      }
      class ag extends R {
        constructor(e) {
          super(), this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ag().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ag().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ag().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ag, e, t);
        }
        static $() {
          return ["ListOrganizationApiKeysResponse|1 api_keys #0*", tg];
        }
      }
      class cg extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.initialRepoScope = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cg, e, t);
        }
        static $() {
          return ["CreateTeamServiceAccountRequest|1 team_id 5|2 name 9|3 description 9?|4 initial_repo_scope 9*|5 initial_repo_scope_enabled 8?"];
        }
      }
      class lg extends R {
        constructor(e) {
          super(), this.apiKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lg, e, t);
        }
        static $() {
          return ["CreateTeamServiceAccountResponse|1 service_account #0|2 api_key 9", pg];
        }
      }
      class ug extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ug().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ug().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ug().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ug, e, t);
        }
        static $() {
          return ["ListTeamServiceAccountsRequest|1 team_id 5|2 include_archived 8?"];
        }
      }
      class dg extends R {
        constructor(e) {
          super(), this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dg, e, t);
        }
        static $() {
          return ["ListTeamServiceAccountsResponse|1 service_accounts #0*", pg];
        }
      }
      class pg extends R {
        constructor(e) {
          super(), this.id = "", this.serviceType = "", this.name = "", this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.defaultScopes = [], this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pg, e, t);
        }
        static $() {
          return ["ServiceAccountInfo|1 id 9|2 service_type 9|3 name 9|4 description 9?|5 created_by_user_id 5?|6 owning_team_id 5?|7 owning_user_id 5?|8 usage_limit_cents 5?|9 created_at 3|10 updated_at 3|11 default_scopes 9*|12 api_keys #0*|13 archived_at 3?|14 current_period_spend_cents 5?|15 suspended_at 3?", mg];
        }
      }
      class mg extends R {
        constructor(e) {
          super(), this.apiKeyId = 0, this.maskedApiKey = "", this.scopes = [], this.createdAt = n.protoInt64.zero, this.repoScope = [], this.repoScopeEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mg, e, t);
        }
        static $() {
          return ["ServiceAccountKeyInfo|1 api_key_id 5|2 masked_api_key 9|3 scopes 9*|4 created_at 3|5 repo_scope 9*|6 repo_scope_enabled 8"];
        }
      }
      class hg extends R {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hg, e, t);
        }
        static $() {
          return ["DeleteTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
        }
      }
      class fg extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fg, e, t);
        }
        static $() {
          return ["DeleteTeamServiceAccountResponse"];
        }
      }
      class gg extends R {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gg, e, t);
        }
        static $() {
          return ["ArchiveTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
        }
      }
      class yg extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yg, e, t);
        }
        static $() {
          return ["ArchiveTeamServiceAccountResponse"];
        }
      }
      class wg extends R {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wg, e, t);
        }
        static $() {
          return ["UpdateTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9|3 name 9|4 description 9?"];
        }
      }
      class vg extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vg, e, t);
        }
        static $() {
          return ["UpdateTeamServiceAccountResponse"];
        }
      }
      class _g extends R {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_g, e, t);
        }
        static $() {
          return ["RotateServiceAccountApiKeyRequest|1 team_id 5|2 service_account_id 9|3 old_api_key_id 5?"];
        }
      }
      class bg extends R {
        constructor(e) {
          super(), this.apiKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bg, e, t);
        }
        static $() {
          return ["RotateServiceAccountApiKeyResponse|1 api_key 9|2 key_info #0", mg];
        }
      }
      class Sg extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sg, e, t);
        }
        static $() {
          return ["GetTeamRepositoriesForServiceAccountScopeRequest|1 team_id 5"];
        }
      }
      class kg extends R {
        constructor(e) {
          super(), this.owner = "", this.name = "", this.htmlUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kg, e, t);
        }
        static $() {
          return ["ServiceAccountScopeRepository|1 owner 9|2 name 9|3 html_url 9"];
        }
      }
      class xg extends R {
        constructor(e) {
          super(), this.repositories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xg, e, t);
        }
        static $() {
          return ["GetTeamRepositoriesForServiceAccountScopeResponse|1 repositories #0*", kg];
        }
      }
      class Eg extends R {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", this.apiKeyId = 0, this.repoScope = [], this.repoScopeEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eg, e, t);
        }
        static $() {
          return ["UpdateServiceAccountRepoScopeRequest|1 team_id 5|2 service_account_id 9|3 api_key_id 5|4 repo_scope 9*|5 repo_scope_enabled 8"];
        }
      }
      class Ig extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ig().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ig().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ig().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ig, e, t);
        }
        static $() {
          return ["UpdateServiceAccountRepoScopeResponse|1 api_key #0", mg];
        }
      }
      class Tg extends R {
        constructor(e) {
          super(), this.name = "", this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tg, e, t);
        }
        static $() {
          return ["CreateUserApiKeyRequest|1 name 9|2 scopes 9*|3 expires_at 3?"];
        }
      }
      class Cg extends R {
        constructor(e) {
          super(), this.apiKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cg, e, t);
        }
        static $() {
          return ["CreateUserApiKeyResponse|1 api_key 9"];
        }
      }
      class Pg extends R {
        constructor(e) {
          super(), this.id = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pg, e, t);
        }
        static $() {
          return ["RevokeUserApiKeyRequest|1 id 5"];
        }
      }
      class Ag extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ag().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ag().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ag().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ag, e, t);
        }
        static $() {
          return ["RevokeUserApiKeyResponse"];
        }
      }
      class Rg extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rg, e, t);
        }
        static $() {
          return ["ListUserApiKeysRequest"];
        }
      }
      class Mg extends R {
        constructor(e) {
          super(), this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mg, e, t);
        }
        static $() {
          return ["ListUserApiKeysResponse|1 api_keys #0*", Ch];
        }
      }
      class Jg extends R {
        constructor(e) {
          super(), this.userId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jg, e, t);
        }
        static $() {
          return ["ServiceTokenCreator|1 user_id 9|2 name 9?"];
        }
      }
      class Og extends R {
        constructor(e) {
          super(), this.publicId = "", this.ownerType = He.UNSPECIFIED, this.ownerId = "", this.name = "", this.maskedKey = "", this.permissionIds = [], this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Og().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Og().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Og().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Og, e, t);
        }
        static $() {
          return ["ServiceToken|1 public_id 9|2 owner_type #0|3 owner_id 9|4 name 9|5 masked_key 9|6 permission_ids 9*|7 created_at 3|8 updated_at 3|9 expires_at 3?|10 revoked_at 3?|11 created_by #1", He, Jg];
        }
      }
      class Bg extends R {
        constructor(e) {
          super(), this.owner = {
            case: void 0
          }, this.name = "", this.permissionIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bg, e, t);
        }
        static $() {
          return ["CreateServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 name 9|5 permission_ids 9*|6 expires_at 3?"];
        }
      }
      class Dg extends R {
        constructor(e) {
          super(), this.secret = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dg, e, t);
        }
        static $() {
          return ["CreateServiceTokenResponse|1 secret 9|2 service_token #0", Og];
        }
      }
      class qg extends R {
        constructor(e) {
          super(), this.owner = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qg, e, t);
        }
        static $() {
          return ["ListServiceTokensRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner"];
        }
      }
      class Ng extends R {
        constructor(e) {
          super(), this.serviceTokens = [], this.fineGrainedKeysEnabled = !1, this.teamCatalogPermissionsEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ng().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ng().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ng().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ng, e, t);
        }
        static $() {
          return ["ListServiceTokensResponse|1 service_tokens #0*|2 fine_grained_keys_enabled 8|3 team_catalog_permissions_enabled 8", Og];
        }
      }
      class Fg extends R {
        constructor(e) {
          super(), this.owner = {
            case: void 0
          }, this.publicId = "", this.permissionIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fg, e, t);
        }
        static $() {
          return ["UpdateServiceTokenPermissionsRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9|5 permission_ids 9*"];
        }
      }
      class Ug extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ug().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ug().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ug().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ug, e, t);
        }
        static $() {
          return ["UpdateServiceTokenPermissionsResponse|1 service_token #0", Og];
        }
      }
      class Lg extends R {
        constructor(e) {
          super(), this.owner = {
            case: void 0
          }, this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lg, e, t);
        }
        static $() {
          return ["RevokeServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9"];
        }
      }
      class $g extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($g, e, t);
        }
        static $() {
          return ["RevokeServiceTokenResponse"];
        }
      }
      class jg extends R {
        constructor(e) {
          super(), this.owner = {
            case: void 0
          }, this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jg, e, t);
        }
        static $() {
          return ["RotateServiceTokenRequest|1 current_user 8 owner|2 team_id 5 owner|3 organization_id 9 owner|4 public_id 9"];
        }
      }
      class Gg extends R {
        constructor(e) {
          super(), this.secret = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gg, e, t);
        }
        static $() {
          return ["RotateServiceTokenResponse|1 secret 9|2 service_token #0", Og];
        }
      }
      class zg extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zg, e, t);
        }
        static $() {
          return ["CreateTeamRequest|1 name 9|2 privacy_mode_forced 8?|3 allow_domain_join 8?|4 source 9?"];
        }
      }
      class Wg extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wg, e, t);
        }
        static $() {
          return ["CreateTeamResponse|1 team_id 5"];
        }
      }
      class Hg extends R {
        constructor(e) {
          super(), this.includePendingInviteCode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hg, e, t);
        }
        static $() {
          return ["GetJoinableTeamsByDomainRequest|1 include_pending_invite_code 8"];
        }
      }
      class Kg extends R {
        constructor(e) {
          super(), this.id = 0, this.name = "", this.memberCount = 0, this.memberNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kg, e, t);
        }
        static $() {
          return ["JoinableTeam|1 id 5|2 name 9|3 member_count 5|4 member_names 9*"];
        }
      }
      class Vg extends R {
        constructor(e) {
          super(), this.teams = [], this.emailDomain = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vg, e, t);
        }
        static $() {
          return ["GetJoinableTeamsByDomainResponse|1 teams #0*|2 email_domain 9|3 pending_invite_code 9?", Kg];
        }
      }
      class Yg extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yg, e, t);
        }
        static $() {
          return ["JoinTeamByDomainRequest|1 team_id 5"];
        }
      }
      class Qg extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qg, e, t);
        }
        static $() {
          return ["JoinTeamByDomainResponse|1 success 8"];
        }
      }
      class Xg extends R {
        constructor(e) {
          super(), this.teamId = 0, this.allowDomainJoin = !1, this.enabledDomains = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xg, e, t);
        }
        static $() {
          return ["UpdateTeamDomainJoinSettingRequest|1 team_id 5|2 allow_domain_join 8|3 enabled_domains 9*|4 enforce_invite_domain_on_accept 8?"];
        }
      }
      class Zg extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zg, e, t);
        }
        static $() {
          return ["UpdateTeamDomainJoinSettingResponse"];
        }
      }
      class ey extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ey().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ey().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ey().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ey, e, t);
        }
        static $() {
          return ["GetTeamMemberDomainsRequest|1 team_id 5"];
        }
      }
      class ty extends R {
        constructor(e) {
          super(), this.domain = "", this.memberCount = 0, this.isEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ty().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ty().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ty().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ty, e, t);
        }
        static $() {
          return ["TeamMemberDomain|1 domain 9|2 member_count 5|3 is_enabled 8"];
        }
      }
      class ry extends R {
        constructor(e) {
          super(), this.domains = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ry().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ry().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ry().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ry, e, t);
        }
        static $() {
          return ["GetTeamMemberDomainsResponse|1 domains #0*", ty];
        }
      }
      class ny extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ny().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ny().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ny().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ny, e, t);
        }
        static $() {
          return ["GetTeamIdForReactivationRequest"];
        }
      }