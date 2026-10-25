class Xo extends R {
        constructor(e) {
          super(), this.publicId = "", this.isDefault = !1, this.status = "", this.usedByTeams = [], this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xo, e, t);
        }
        static $() {
          return ["OrganizationIdentityProvider|1 public_id 9|2 is_default 8|3 status 9|4 used_by_teams #0*|5 description 9|6 sso #1|7 domains #2|8 scim #3|9 domain_join #4", Ho, Ko, Vo, Yo, Qo];
        }
      }
      class Zo extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zo, e, t);
        }
        static $() {
          return ["ListOrganizationIdentityProvidersRequest|1 organization_id 9"];
        }
      }
      class ei extends R {
        constructor(e) {
          super(), this.providers = [], this.mergeEnabled = !1, this.scimInsideIdentityProviderEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ei().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ei().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ei().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ei, e, t);
        }
        static $() {
          return ["ListOrganizationIdentityProvidersResponse|1 providers #0*|2 merge_enabled 8|3 scim_inside_identity_provider_enabled 8", Xo];
        }
      }
      class ti extends R {
        constructor(e) {
          super(), this.organizationId = "", this.identityProviderPublicId = "", this.allowSso = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ti().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ti().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ti().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ti, e, t);
        }
        static $() {
          return ["UpdateOrganizationIdentityProviderSsoSettingsRequest|1 organization_id 9|2 identity_provider_public_id 9|3 allow_sso 8"];
        }
      }
      class ri extends R {
        constructor(e) {
          super(), this.organizationId = "", this.identityProviderPublicId = "", this.allowDomainJoin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ri().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ri().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ri().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ri, e, t);
        }
        static $() {
          return ["SetOrganizationIdentityProviderAllowDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 allow_domain_join 8"];
        }
      }
      class ni extends R {
        constructor(e) {
          super(), this.organizationId = "", this.identityProviderPublicId = "", this.domain = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ni().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ni().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ni().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ni, e, t);
        }
        static $() {
          return ["AddOrganizationIdentityProviderDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 domain 9"];
        }
      }
      class si extends R {
        constructor(e) {
          super(), this.organizationId = "", this.identityProviderPublicId = "", this.domain = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new si().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new si().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new si().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(si, e, t);
        }
        static $() {
          return ["RemoveOrganizationIdentityProviderDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 domain 9"];
        }
      }
      class oi extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oi, e, t);
        }
        static $() {
          return ["UpdateOrganizationIdentityProviderResponse|1 provider #0", Xo];
        }
      }
      class ii extends R {
        constructor(e) {
          super(), this.organizationId = "", this.sourceIdentityProviderPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ii().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ii().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ii().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ii, e, t);
        }
        static $() {
          return ["MergeOrganizationIdentityProviderRequest|1 organization_id 9|2 source_identity_provider_public_id 9"];
        }
      }
      class ai extends R {
        constructor(e) {
          super(), this.requestPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ai, e, t);
        }
        static $() {
          return ["MergeOrganizationIdentityProviderResponse|1 request_public_id 9"];
        }
      }
      class ci extends R {
        constructor(e) {
          super(), this.organizationId = "", this.sourceIdentityProviderPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ci().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ci().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ci().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ci, e, t);
        }
        static $() {
          return ["PreflightMergeOrganizationIdentityProviderRequest|1 organization_id 9|2 source_identity_provider_public_id 9"];
        }
      }
      class li extends R {
        constructor(e) {
          super(), this.code = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new li().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new li().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new li().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(li, e, t);
        }
        static $() {
          return ["OrganizationMergeIdpBlocker|1 code 9|2 message 9"];
        }
      }
      class ui extends R {
        constructor(e) {
          super(), this.canMerge = !1, this.blockers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ui().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ui().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ui().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ui, e, t);
        }
        static $() {
          return ["PreflightMergeOrganizationIdentityProviderResponse|1 can_merge 8|2 blockers #0*", li];
        }
      }
      class di extends R {
        constructor(e) {
          super(), this.requestPublicId = "", this.status = "", this.processedUsers = 0, this.movedMembershipCount = 0, this.skippedMembershipCount = 0, this.failedMembershipCount = 0, this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new di().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new di().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new di().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(di, e, t);
        }
        static $() {
          return ["OrganizationMergeIdpRequestInfo|1 request_public_id 9|2 status 9|3 current_phase 9?|4 source_identity_provider_public_id 9?|5 target_identity_provider_public_id 9?|6 total_users 5?|7 processed_users 5|8 moved_membership_count 5|9 skipped_membership_count 5|10 failed_membership_count 5|11 last_error 9?|12 created_at_ms 3|13 started_at_ms 3?|14 completed_at_ms 3?|15 source_deletion_eligible_at_ms 3?"];
        }
      }
      class pi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.requestPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pi, e, t);
        }
        static $() {
          return ["GetOrganizationMergeIdpRequestRequest|1 organization_id 9|2 request_public_id 9"];
        }
      }
      class mi extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mi, e, t);
        }
        static $() {
          return ["GetOrganizationMergeIdpRequestResponse|1 request #0", di];
        }
      }
      class hi extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hi, e, t);
        }
        static $() {
          return ["ListOrganizationMergeIdpRequestsRequest|1 organization_id 9"];
        }
      }
      class fi extends R {
        constructor(e) {
          super(), this.requests = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fi, e, t);
        }
        static $() {
          return ["ListOrganizationMergeIdpRequestsResponse|1 requests #0*", di];
        }
      }
      class gi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.userId = 0, this.destinationTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gi, e, t);
        }
        static $() {
          return ["MoveOrganizationMemberToTeamRequest|1 organization_id 9|2 user_id 5|3 destination_team_id 5"];
        }
      }
      class yi extends R {
        constructor(e) {
          super(), this.moved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yi, e, t);
        }
        static $() {
          return ["MoveOrganizationMemberToTeamResponse|1 moved 8"];
        }
      }
      class wi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.userId = 0, this.teamIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wi, e, t);
        }
        static $() {
          return ["SetOrganizationMemberTeamsRequest|1 organization_id 9|2 user_id 5|3 team_ids 5*"];
        }
      }
      class vi extends R {
        constructor(e) {
          super(), this.changed = !1, this.addedTeamIds = [], this.removedTeamIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vi, e, t);
        }
        static $() {
          return ["SetOrganizationMemberTeamsResponse|1 changed 8|2 added_team_ids 5*|3 removed_team_ids 5*"];
        }
      }
      class _i extends R {
        constructor(e) {
          super(), this.organizationId = "", this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_i, e, t);
        }
        static $() {
          return ["RemoveOrganizationMemberRequest|1 organization_id 9|2 user_id 5"];
        }
      }
      class bi extends R {
        constructor(e) {
          super(), this.removed = !1, this.removedTeamIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bi, e, t);
        }
        static $() {
          return ["RemoveOrganizationMemberResponse|1 removed 8|2 removed_team_ids 5*"];
        }
      }
      class Si extends R {
        constructor(e) {
          super(), this.email = "", this.destinationTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Si().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Si().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Si().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Si, e, t);
        }
        static $() {
          return ["OrganizationMemberTeamMove|1 email 9|2 destination_team_id 5|3 destination_team_name 9?"];
        }
      }
      class ki extends R {
        constructor(e) {
          super(), this.organizationId = "", this.moves = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ki().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ki().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ki().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ki, e, t);
        }
        static $() {
          return ["BulkMoveOrganizationMembersRequest|1 organization_id 9|2 moves #0*", Si];
        }
      }
      class xi extends R {
        constructor(e) {
          super(), this.addedCount = 0, this.removedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xi, e, t);
        }
        static $() {
          return ["BulkOrganizationMemberMoveResult|1 added_count 5|2 removed_count 5|3 error_message 9?"];
        }
      }
      class Ei extends R {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ei().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ei().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ei().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ei, e, t);
        }
        static $() {
          return ["BulkMoveOrganizationMembersResponse|1 results #0*", xi];
        }
      }
      class Ii extends R {
        constructor(e) {
          super(), this.organizationId = "", this.moves = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ii().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ii().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ii().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ii, e, t);
        }
        static $() {
          return ["StartBulkMoveOrganizationMembersRequest|1 organization_id 9|2 moves #0*", Si];
        }
      }
      class Ti extends R {
        constructor(e) {
          super(), this.jobHandle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ti().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ti().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ti().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ti, e, t);
        }
        static $() {
          return ["StartBulkMoveOrganizationMembersResponse|1 job_handle 9"];
        }
      }
      class Ci extends R {
        constructor(e) {
          super(), this.jobHandle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ci().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ci().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ci().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ci, e, t);
        }
        static $() {
          return ["GetBackgroundJobRequest|1 job_handle 9"];
        }
      }
      class Pi extends R {
        constructor(e) {
          super(), this.phase = "", this.percentDone = 0, this.metadata = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pi, e, t);
        }
        static $() {
          return ["BackgroundJobStatus|1 phase 9|2 percent_done 2|3 message 9?|4 error 9?|5 metadata 9,9|6 result_json 9?"];
        }
      }
      class Ai extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ai, e, t);
        }
        static $() {
          return ["GetBackgroundJobResponse|1 status #0?", Pi];
        }
      }
      class Ri extends R {
        constructor(e) {
          super(), this.organizationId = "", this.userId = 0, this.role = se.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ri().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ri().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ri().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ri, e, t);
        }
        static $() {
          return ["SetOrganizationMemberRoleRequest|1 organization_id 9|2 user_id 5|3 role #0", se];
        }
      }
      class Mi extends R {
        constructor(e) {
          super(), this.updated = !1, this.role = se.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mi, e, t);
        }
        static $() {
          return ["SetOrganizationMemberRoleResponse|1 updated 8|2 role #0", se];
        }
      }
      class Ji extends R {
        constructor(e) {
          super(), this.organizationId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ji().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ji().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ji().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ji, e, t);
        }
        static $() {
          return ["UpdateOrganizationRequest|1 organization_id 9|2 name 9"];
        }
      }
      class Oi extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oi, e, t);
        }
        static $() {
          return ["UpdateOrganizationResponse|1 name 9"];
        }
      }
      class Bi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.teamId = 0, this.name = "", this.slug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bi, e, t);
        }
        static $() {
          return ["UpdateOrganizationTeamRequest|1 organization_id 9|2 team_id 5|3 name 9|4 slug 9"];
        }
      }
      class Di extends R {
        constructor(e) {
          super(), this.name = "", this.slug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Di().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Di().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Di().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Di, e, t);
        }
        static $() {
          return ["UpdateOrganizationTeamResponse|1 name 9|2 slug 9"];
        }
      }
      class qi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.name = "", this.slug = "", this.ownerUserId = 0, this.identityProviderMode = ae.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qi, e, t);
        }
        static $() {
          return ["CreateOrganizationTeamRequest|1 organization_id 9|2 name 9|3 slug 9|4 owner_user_id 5|5 scim_mapping #0?|6 identity_provider_mode #1|7 settings_copy #2?", Vi, ae, Ni];
        }
      }
      class Ni extends R {
        constructor(e) {
          super(), this.sourceTeamId = 0, this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ni().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ni().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ni().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ni, e, t);
        }
        static $() {
          return ["OrganizationTeamSettingsCopy|1 source_team_id 5|2 categories #0*", oe];
        }
      }
      class Fi extends R {
        constructor(e) {
          super(), this.category = oe.UNSPECIFIED, this.outcome = ie.UNSPECIFIED, this.itemCount = 0, this.detail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fi, e, t);
        }
        static $() {
          return ["OrganizationTeamSettingsCopyCategoryResult|1 category #0|2 outcome #1|3 item_count 5|4 detail 9", oe, ie];
        }
      }
      class Ui extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ui().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ui().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ui().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ui, e, t);
        }
        static $() {
          return ["PreviewOrganizationTeamSettingsCopyRequest|1 organization_id 9|2 settings_copy #0|3 target_team_id 5?", Ni];
        }
      }
      class Li extends R {
        constructor(e) {
          super(), this.results = [], this.reconnectTypes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Li().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Li().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Li().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Li, e, t);
        }
        static $() {
          return ["PreviewOrganizationTeamSettingsCopyResponse|1 results #0*|2 reconnect_types 9*|3 existing_team #1", Fi, $i];
        }
      }
      class $i extends R {
        constructor(e) {
          super(), this.changedAreas = [], this.setupScriptsRemovedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($i, e, t);
        }
        static $() {
          return ["OrganizationTeamSettingsCopyExistingTeamPreview|1 changed_areas 9*|2 setup_scripts_removed_count 5|3 team_rules #0|4 refused_reason 9?", ji];
        }
      }
      class ji extends R {
        constructor(e) {
          super(), this.addedCount = 0, this.skippedExistingNameCount = 0, this.notCopiedReason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ji().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ji().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ji().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ji, e, t);
        }
        static $() {
          return ["OrganizationTeamSettingsCopyGrokBotTeamRules|1 added_count 5|2 skipped_existing_name_count 5|3 not_copied_reason 9"];
        }
      }
      class Gi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.targetTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gi, e, t);
        }
        static $() {
          return ["CopyOrganizationTeamSettingsToTeamRequest|1 organization_id 9|2 target_team_id 5|3 settings_copy #0", Ni];
        }
      }
      class zi extends R {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zi, e, t);
        }
        static $() {
          return ["CopyOrganizationTeamSettingsToTeamResponse|1 results #0*|2 team_rules #1", Fi, ji];
        }
      }
      class Wi extends R {
        constructor(e) {
          super(), this.organizationId = "", this.targetTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wi, e, t);
        }
        static $() {
          return ["ListOrganizationTeamSettingsCopySourcesRequest|1 organization_id 9|2 target_team_id 5|3 category #0?", oe];
        }
      }
      class Hi extends R {
        constructor(e) {
          super(), this.sourceTeams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hi, e, t);
        }
        static $() {
          return ["ListOrganizationTeamSettingsCopySourcesResponse|1 source_teams #0*", Ki];
        }
      }
      class Ki extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ki().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ki().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ki().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ki, e, t);
        }
        static $() {
          return ["OrganizationTeamSettingsCopySourceTeam|1 team_id 5|2 team_name 9"];
        }
      }
      class Vi extends R {
        constructor(e) {
          super(), this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vi, e, t);
        }
        static $() {
          return ["CreateOrganizationTeamScimMapping|1 scim_directory_id 3|2 scim_group_external_id 9"];
        }
      }
      class Yi extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.slug = "", this.settingsCopyResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yi, e, t);
        }
        static $() {
          return ["CreateOrganizationTeamResponse|1 team_id 5|2 name 9|3 slug 9|4 settings_copy_results #0*", Fi];
        }
      }
      class Qi extends R {
        constructor(e) {
          super(), this.id = "", this.status = ce.UNSPECIFIED, this.reason = "", this.reasonCode = "", this.issues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qi, e, t);
        }
        static $() {
          return ["EnterpriseGrokMigration|1 id 9|2 status #0|3 reason 9|4 reason_code 9|5 consented_at #1|6 completed_at #1?|7 issues #2*", ce, n.Timestamp, Xi];
        }
      }