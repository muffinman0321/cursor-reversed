class Qi extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CheckEnterpriseGrokMigrationEligibilityResponse|1 eligibility #0", Yi];
        }
      }
      class Xi extends T {
        constructor(e) {
          super(), this.organizationId = "", this.acknowledgments = [], this.termsVersion = "", this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xi, e, t);
        }
        static $() {
          return ["StartEnterpriseGrokMigrationRequest|1 organization_id 9|2 acknowledgments 9*|3 terms_version 9|4 marketing_opted_out 8?|5 legacy_privacy_acknowledged 8"];
        }
      }
      class ea extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ea().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ea().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ea().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ea, e, t);
        }
        static $() {
          return ["StartEnterpriseGrokMigrationResponse|1 migration #0", Ki];
        }
      }
      class ta extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ta().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ta().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ta().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ta, e, t);
        }
        static $() {
          return ["GetEnterpriseGrokMigrationStatusRequest|1 organization_id 9"];
        }
      }
      class ra extends T {
        constructor(e) {
          super(), this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ra().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ra().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ra().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ra, e, t);
        }
        static $() {
          return ["GetEnterpriseGrokMigrationStatusResponse|1 migration #0?|2 legacy_privacy_acknowledgement_required 8|3 eligibility #1?", Ki, Yi];
        }
      }
      class na extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new na().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new na().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new na().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(na, e, t);
        }
        static $() {
          return ["GetOrganizationTeamAdminCandidatesRequest|1 organization_id 9"];
        }
      }
      class sa extends T {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.firstName = "", this.lastName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sa, e, t);
        }
        static $() {
          return ["OrganizationTeamAdminCandidate|1 user_id 5|2 email 9|3 first_name 9|4 last_name 9"];
        }
      }
      class oa extends T {
        constructor(e) {
          super(), this.candidates = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oa, e, t);
        }
        static $() {
          return ["GetOrganizationTeamAdminCandidatesResponse|1 candidates #0*", sa];
        }
      }
      class ia extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.organizationId = "", this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.memberCount = 0, this.publicId = "", this.antCyberApproved = !1, this.visibility = le.UNSPECIFIED, this.anthropicEfsStatus = ce.UNSPECIFIED, this.isIdpSynced = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ia().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ia().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ia().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ia, e, t);
        }
        static $() {
          return ["OrganizationGroup|1 id 3|2 name 9|3 organization_id 9|4 created_at 3|5 updated_at 3|6 member_count 5|7 public_id 9|8 monthly_spending_limit_dollars 5?|9 ant_cyber_approved 8|10 ant_cyber_verification_status #0?|11 visibility #1|12 anthropic_efs_status #2|13 is_idp_synced 8|14 slug 9?", ae, le, ce];
        }
      }
      class aa extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aa, e, t);
        }
        static $() {
          return ["GetOrganizationGroupsRequest|1 organization_id 9|2 page 5?|3 page_size 5?|4 search_term 9?"];
        }
      }
      class ca extends T {
        constructor(e) {
          super(), this.groups = [], this.totalGroups = 0, this.totalPages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ca().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ca().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ca().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ca, e, t);
        }
        static $() {
          return ["GetOrganizationGroupsResponse|1 groups #0*|2 total_groups 5|3 total_pages 5", ia];
        }
      }
      class la extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new la().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new la().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new la().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(la, e, t);
        }
        static $() {
          return ["GetOrganizationGroupRequest|1 organization_id 9|3 group_public_id 9"];
        }
      }
      class ua extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ua().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ua().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ua().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ua, e, t);
        }
        static $() {
          return ["GetOrganizationGroupResponse|1 group #0", ia];
        }
      }
      class da extends T {
        constructor(e) {
          super(), this.userId = 0, this.joinedAt = n.protoInt64.zero, this.isAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new da().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new da().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new da().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(da, e, t);
        }
        static $() {
          return ["OrganizationGroupMember|1 user_id 5|2 email 9?|3 first_name 9?|4 last_name 9?|5 joined_at 3|6 is_admin 8|7 monthly_spending_limit_dollars 5?|8 monthly_usage_cents 5?"];
        }
      }
      class pa extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pa, e, t);
        }
        static $() {
          return ["GetOrganizationGroupMembersRequest|1 organization_id 9|3 group_public_id 9|4 page 5?|5 page_size 5?|6 search_term 9?|7 sort_by 9?|8 sort_direction 9?"];
        }
      }
      class ma extends T {
        constructor(e) {
          super(), this.members = [], this.totalMembers = 0, this.totalPages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ma().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ma().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ma().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ma, e, t);
        }
        static $() {
          return ["GetOrganizationGroupMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5", da];
        }
      }
      class ha extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, this.userId = 0, this.clearMonthlySpendingLimitDollars = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ha().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ha().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ha().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ha, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupMemberRequest|1 organization_id 9|2 group_id 3|3 user_id 5|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8"];
        }
      }
      class fa extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fa, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupMemberResponse|1 member #0", da];
        }
      }
      class ga extends T {
        constructor(e) {
          super(), this.organizationId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ga().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ga().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ga().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ga, e, t);
        }
        static $() {
          return ["CreateOrganizationGroupRequest|1 organization_id 9|2 name 9|3 scim_mapping #0?", ya];
        }
      }
      class ya extends T {
        constructor(e) {
          super(), this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ya().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ya().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ya().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ya, e, t);
        }
        static $() {
          return ["CreateOrganizationGroupScimMapping|1 scim_directory_id 3|2 scim_group_external_id 9"];
        }
      }
      class wa extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wa, e, t);
        }
        static $() {
          return ["CreateOrganizationGroupResponse|1 group #0", ia];
        }
      }
      class va extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, this.name = "", this.clearMonthlySpendingLimitDollars = !1, this.visibility = le.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new va().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new va().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new va().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(va, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupRequest|1 organization_id 9|2 group_id 3|3 name 9|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8|6 visibility #0", le];
        }
      }
      class _a extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_a, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupResponse|1 group #0", ia];
        }
      }
      class ba extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ba().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ba().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ba().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ba, e, t);
        }
        static $() {
          return ["DeleteOrganizationGroupRequest|1 organization_id 9|2 group_id 3"];
        }
      }
      class Sa extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sa, e, t);
        }
        static $() {
          return ["DeleteOrganizationGroupResponse"];
        }
      }
      class ka extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ka().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ka().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ka().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ka, e, t);
        }
        static $() {
          return ["GetOrganizationGroupAutorunSettingsRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Ia extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ia().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ia().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ia().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ia, e, t);
        }
        static $() {
          return ["GetOrganizationGroupAutorunSettingsResponse|1 auto_run_controls #0|2 auto_review_run_mode_reset #1", Ew, A_];
        }
      }
      class xa extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xa, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupAutorunSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_run_controls #0", Ew];
        }
      }
      class Ea extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ea().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ea().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ea().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ea, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupAutorunSettingsResponse"];
        }
      }
      class Ca extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ca().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ca().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ca().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ca, e, t);
        }
        static $() {
          return ["GetOrganizationGroupMcpSettingsRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Ta extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ta().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ta().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ta().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ta, e, t);
        }
        static $() {
          return ["GetOrganizationGroupMcpSettingsResponse|1 allowed_mcp_configuration #0", Aw];
        }
      }
      class Pa extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pa, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupMcpSettingsRequest|1 organization_id 9|2 group_id 3|3 allowed_mcp_configuration #0", Aw];
        }
      }
      class Aa extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Aa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Aa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Aa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Aa, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupMcpSettingsResponse"];
        }
      }
      class Ja extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ja().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ja().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ja().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ja, e, t);
        }
        static $() {
          return ["ExportOrganizationGroupMcpAllowlistRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Ra extends T {
        constructor(e) {
          super(), this.fileJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ra().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ra().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ra().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ra, e, t);
        }
        static $() {
          return ["ExportOrganizationGroupMcpAllowlistResponse|1 file_json 9"];
        }
      }
      class Ba extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ba().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ba().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ba().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ba, e, t);
        }
        static $() {
          return ["ExportTeamMcpAllowlistRequest|1 team_id 5"];
        }
      }
      class Ma extends T {
        constructor(e) {
          super(), this.fileJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ma().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ma().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ma().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ma, e, t);
        }
        static $() {
          return ["ExportTeamMcpAllowlistResponse|1 file_json 9"];
        }
      }
      class qa extends T {
        constructor(e) {
          super(), this.path = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qa, e, t);
        }
        static $() {
          return ["McpAllowlistImportIssue|1 path 9|2 message 9"];
        }
      }
      class Oa extends T {
        constructor(e) {
          super(), this.key = "", this.list = ue.UNSPECIFIED, this.status = de.UNSPECIFIED, this.existingList = ue.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oa, e, t);
        }
        static $() {
          return ["McpAllowlistImportRow|1 key 9|2 list #0|3 status #1|4 incoming #2|5 existing #2?|6 existing_list #0", ue, de, Pw];
        }
      }
      class Da extends T {
        constructor(e) {
          super(), this.rows = [], this.baseFingerprint = "", this.targetInheritsTeamPolicy = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Da().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Da().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Da().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Da, e, t);
        }
        static $() {
          return ["McpAllowlistImportPlan|1 rows #0*|2 base_fingerprint 9|3 target_inherits_team_policy 8", Oa];
        }
      }
      class Na extends T {
        constructor(e) {
          super(), this.issues = [], this.applied = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Na().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Na().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Na().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Na, e, t);
        }
        static $() {
          return ["McpAllowlistImportResult|1 issues #0*|2 plan #1|3 applied 8", qa, Da];
        }
      }
      class Ua extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", this.fileJson = "", this.dryRun = !1, this.baseFingerprint = "", this.useFileRowKeys = [], this.acknowledgeReplacesTeamPolicy = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ua().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ua().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ua().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ua, e, t);
        }
        static $() {
          return ["ImportOrganizationGroupMcpAllowlistRequest|1 organization_id 9|2 group_public_id 9|3 file_json 9|4 dry_run 8|5 base_fingerprint 9|6 use_file_row_keys 9*|7 acknowledge_replaces_team_policy 8"];
        }
      }
      class Fa extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fa, e, t);
        }
        static $() {
          return ["ImportOrganizationGroupMcpAllowlistResponse|1 result #0", Na];
        }
      }
      class $a extends T {
        constructor(e) {
          super(), this.teamId = 0, this.fileJson = "", this.dryRun = !1, this.baseFingerprint = "", this.useFileRowKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($a, e, t);
        }
        static $() {
          return ["ImportTeamMcpAllowlistRequest|1 team_id 5|2 file_json 9|3 dry_run 8|4 base_fingerprint 9|5 use_file_row_keys 9*"];
        }
      }
      class La extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new La().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new La().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new La().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(La, e, t);
        }
        static $() {
          return ["ImportTeamMcpAllowlistResponse|1 result #0", Na];
        }
      }
      class ja extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ja().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ja().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ja().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ja, e, t);
        }
        static $() {
          return ["ResetOrganizationGroupAgentRunModeToAutoReviewRequest|1 organization_id 9|2 group_id 3"];
        }
      }
      class Ga extends T {
        constructor(e) {
          super(), this.issuedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ga().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ga().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ga().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ga, e, t);
        }
        static $() {
          return ["ResetOrganizationGroupAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
        }
      }
      class za extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new za().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new za().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new za().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(za, e, t);
        }
        static $() {
          return ["GetOrganizationGroupModelAllowlistRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Ha extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ha().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ha().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ha().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ha, e, t);
        }
        static $() {
          return ["GetOrganizationGroupModelAllowlistResponse|1 model_allowlist #0?", i_];
        }
      }
      class Wa extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wa, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupModelAllowlistRequest|1 organization_id 9|2 group_id 3|3 model_allowlist #0?", i_];
        }
      }
      class Ka extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ka().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ka().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ka().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ka, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupModelAllowlistResponse"];
        }
      }
      class Va extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Va().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Va().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Va().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Va, e, t);
        }
        static $() {
          return ["GetOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Ya extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ya().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ya().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ya().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ya, e, t);
        }
        static $() {
          return ["GetOrganizationGroupAutoReviewSettingsResponse|1 auto_review #0", Cw];
        }
      }
      class Za extends T {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Za().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Za().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Za().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Za, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_review #0", Cw];
        }
      }
      class Qa extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qa, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupAutoReviewSettingsResponse"];
        }
      }