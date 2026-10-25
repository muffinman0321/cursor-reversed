class Cnt extends $2 {
      constructor(t) {
        super(), this.serviceAccounts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cnt, t, r);
      }
      static $() {
        return ["GetOrganizationServiceAccountsResponse|1 service_accounts #0*", Ent];
      }
    }
    class Unt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, this.serviceAccountIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Unt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Unt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Unt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Unt, t, r);
      }
      static $() {
        return ["AddOrganizationGroupServiceAccountsRequest|1 organization_id 9|2 group_id 3|3 service_account_ids 9*"];
      }
    }
    class Ant extends $2 {
      constructor(t) {
        super(), this.addedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ant().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ant().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ant().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ant, t, r);
      }
      static $() {
        return ["AddOrganizationGroupServiceAccountsResponse|1 added_count 5"];
      }
    }
    class Ont extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, this.serviceAccountIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ont().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ont().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ont().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ont, t, r);
      }
      static $() {
        return ["RemoveOrganizationGroupServiceAccountsRequest|1 organization_id 9|2 group_id 3|3 service_account_ids 9*"];
      }
    }
    class Nnt extends $2 {
      constructor(t) {
        super(), this.removedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nnt, t, r);
      }
      static $() {
        return ["RemoveOrganizationGroupServiceAccountsResponse|1 removed_count 5"];
      }
    }
    class Mnt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.name = "", this.teamId = 0, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.memberCount = 0, this.publicId = "", this.antCyberApproved = !1, this.visibility = J5.UNSPECIFIED, this.anthropicEfsStatus = w5.UNSPECIFIED, this.isIdpSynced = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mnt, t, r);
      }
      static $() {
        return ["TeamGroup|1 id 3|2 name 9|3 team_id 5|4 created_at 3|5 updated_at 3|6 member_count 5|7 public_id 9|8 monthly_spending_limit_dollars 5?|9 ant_cyber_approved 8|10 ant_cyber_verification_status #0?|11 visibility #1|12 grok_bot_enabled 8?|15 cloud_agent_enabled 8?|13 anthropic_efs_status #2|14 is_idp_synced 8|16 slug 9?", y5, J5, w5];
      }
    }
    class $nt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $nt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $nt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $nt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($nt, t, r);
      }
      static $() {
        return ["GetTeamGroupsRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 search_term 9?"];
      }
    }
    class Dnt extends $2 {
      constructor(t) {
        super(), this.groups = [], this.totalGroups = 0, this.totalPages = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dnt, t, r);
      }
      static $() {
        return ["GetTeamGroupsResponse|1 groups #0*|2 total_groups 5|3 total_pages 5", Mnt];
      }
    }
    class Fnt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fnt, t, r);
      }
      static $() {
        return ["GetTeamGroupRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class Lnt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lnt, t, r);
      }
      static $() {
        return ["GetTeamGroupResponse|1 group #0", Mnt];
      }
    }
    class Gnt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.joinedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gnt, t, r);
      }
      static $() {
        return ["TeamGroupMember|1 user_id 5|2 email 9?|3 first_name 9?|4 last_name 9?|5 joined_at 3|6 monthly_spending_limit_dollars 5?|7 spend_cents 5?|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 fast_premium_requests 5?"];
      }
    }
    class znt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new znt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new znt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new znt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(znt, t, r);
      }
      static $() {
        return ["GetTeamGroupMembersRequest|1 team_id 5|2 group_public_id 9|3 page 5?|4 page_size 5?|5 search_term 9?|6 sort_by 9?|7 sort_direction 9?"];
      }
    }
    class Knt extends $2 {
      constructor(t) {
        super(), this.members = [], this.totalMembers = 0, this.totalPages = 0, this.isPooledPlan = !1, this.hasTokenBasedPricing = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Knt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Knt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Knt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Knt, t, r);
      }
      static $() {
        return ["GetTeamGroupMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5|4 is_pooled_plan 8|5 has_token_based_pricing 8", Gnt];
      }
    }
    class jnt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.visibility = J5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jnt, t, r);
      }
      static $() {
        return ["CreateTeamGroupRequest|1 team_id 5|2 name 9|3 scim_mapping #0?|4 visibility #1", Iet, J5];
      }
    }
    class Vnt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vnt, t, r);
      }
      static $() {
        return ["CreateTeamGroupResponse|1 group #0", Mnt];
      }
    }
    class Hnt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.name = "", this.clearMonthlySpendingLimitDollars = !1, this.visibility = J5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hnt, t, r);
      }
      static $() {
        return ["UpdateTeamGroupRequest|1 team_id 5|2 group_id 3|3 name 9|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8|6 visibility #0|7 grok_bot_enabled 8?|8 cloud_agent_enabled 8?", J5];
      }
    }
    class Wnt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wnt, t, r);
      }
      static $() {
        return ["UpdateTeamGroupResponse|1 group #0", Mnt];
      }
    }
    class Qnt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qnt, t, r);
      }
      static $() {
        return ["DeleteTeamGroupRequest|1 team_id 5|2 group_id 3"];
      }
    }
    class Ynt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ynt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ynt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ynt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ynt, t, r);
      }
      static $() {
        return ["DeleteTeamGroupResponse"];
      }
    }
    class Xnt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xnt, t, r);
      }
      static $() {
        return ["AddTeamGroupMembersRequest|1 team_id 5|2 group_id 3|3 user_ids 5*"];
      }
    }
    class Znt extends $2 {
      constructor(t) {
        super(), this.addedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Znt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Znt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Znt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Znt, t, r);
      }
      static $() {
        return ["AddTeamGroupMembersResponse|1 added_count 5"];
      }
    }
    class tst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tst, t, r);
      }
      static $() {
        return ["RemoveTeamGroupMembersRequest|1 team_id 5|2 group_id 3|3 user_ids 5*"];
      }
    }
    class rst extends $2 {
      constructor(t) {
        super(), this.removedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rst, t, r);
      }
      static $() {
        return ["RemoveTeamGroupMembersResponse|1 removed_count 5"];
      }
    }
    class est extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.userId = 0, this.clearMonthlySpendingLimitDollars = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new est().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new est().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new est().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(est, t, r);
      }
      static $() {
        return ["UpdateTeamGroupMemberRequest|1 team_id 5|2 group_id 3|3 user_id 5|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8"];
      }
    }
    class nst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupMemberResponse|1 member #0", Gnt];
      }
    }
    class sst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sst, t, r);
      }
      static $() {
        return ["GetTeamGroupAutorunSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class ist extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ist().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ist().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ist().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ist, t, r);
      }
      static $() {
        return ["GetTeamGroupAutorunSettingsResponse|1 auto_run_controls #0|2 auto_review_run_mode_reset #1", Oft, Dht];
      }
    }
    class ost extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ost().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ost().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ost().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ost, t, r);
      }
      static $() {
        return ["UpdateTeamGroupAutorunSettingsRequest|1 team_id 5|2 group_id 3|3 auto_run_controls #0", Oft];
      }
    }
    class ast extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ast().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ast().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ast().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ast, t, r);
      }
      static $() {
        return ["UpdateTeamGroupAutorunSettingsResponse"];
      }
    }
    class ust extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ust().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ust().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ust().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ust, t, r);
      }
      static $() {
        return ["GetTeamGroupMcpSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class cst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cst, t, r);
      }
      static $() {
        return ["GetTeamGroupMcpSettingsResponse|1 allowed_mcp_configuration #0", Dft];
      }
    }
    class lst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupMcpSettingsRequest|1 team_id 5|2 group_id 3|3 allowed_mcp_configuration #0", Dft];
      }
    }
    class mst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupMcpSettingsResponse"];
      }
    }
    class dst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.builtinServer = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dst, t, r);
      }
      static $() {
        return ["ListBuiltinMcpServerToolsRequest|1 team_id 5|2 builtin_server 9"];
      }
    }
    class fst extends $2 {
      constructor(t) {
        super(), this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fst, t, r);
      }
      static $() {
        return ["ListBuiltinMcpServerToolsResponse|1 tools #0*", To];
      }
    }
    class pst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pst, t, r);
      }
      static $() {
        return ["ExportTeamGroupMcpAllowlistRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class hst extends $2 {
      constructor(t) {
        super(), this.fileJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hst, t, r);
      }
      static $() {
        return ["ExportTeamGroupMcpAllowlistResponse|1 file_json 9"];
      }
    }
    class gst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", this.fileJson = "", this.dryRun = !1, this.baseFingerprint = "", this.useFileRowKeys = [], this.acknowledgeReplacesTeamPolicy = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gst, t, r);
      }
      static $() {
        return ["ImportTeamGroupMcpAllowlistRequest|1 team_id 5|2 group_public_id 9|3 file_json 9|4 dry_run 8|5 base_fingerprint 9|6 use_file_row_keys 9*|7 acknowledge_replaces_team_policy 8"];
      }
    }
    class _st extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _st().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _st().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _st().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_st, t, r);
      }
      static $() {
        return ["ImportTeamGroupMcpAllowlistResponse|1 result #0", Wet];
      }
    }
    class yst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yst, t, r);
      }
      static $() {
        return ["ResetTeamGroupAgentRunModeToAutoReviewRequest|1 team_id 5|2 group_id 3"];
      }
    }
    class wst extends $2 {
      constructor(t) {
        super(), this.issuedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wst, t, r);
      }
      static $() {
        return ["ResetTeamGroupAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
      }
    }
    class Jst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jst, t, r);
      }
      static $() {
        return ["GetTeamGroupModelAllowlistRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class Sst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sst, t, r);
      }
      static $() {
        return ["GetTeamGroupModelAllowlistResponse|1 model_allowlist #0?", ght];
      }
    }
    class Bst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupModelAllowlistRequest|1 team_id 5|2 group_id 3|3 model_allowlist #0?", ght];
      }
    }
    class qst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupModelAllowlistResponse"];
      }
    }
    class bst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bst, t, r);
      }
      static $() {
        return ["GetTeamGroupAutoReviewSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class vst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vst, t, r);
      }
      static $() {
        return ["GetTeamGroupAutoReviewSettingsResponse|1 auto_review #0", Nft];
      }
    }
    class kst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupAutoReviewSettingsRequest|1 team_id 5|2 group_id 3|3 auto_review #0", Nft];
      }
    }
    class Pst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupAutoReviewSettingsResponse"];
      }
    }
    class Ist extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ist().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ist().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ist().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ist, t, r);
      }
      static $() {
        return ["GetTeamSandNetworkSettingsRequest|1 team_id 5"];
      }
    }
    class Tst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tst, t, r);
      }
      static $() {
        return ["GetTeamSandNetworkSettingsResponse|1 sand_network_controls #0", Apt];
      }
    }
    class xst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xst, t, r);
      }
      static $() {
        return ["GetTeamGrokBotTrialRequest|1 team_id 5"];
      }
    }
    class Est extends $2 {
      constructor(t) {
        super(), this.active = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Est().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Est().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Est().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Est, t, r);
      }
      static $() {
        return ["GetTeamGrokBotTrialResponse|1 active 8|2 expires_at #0", a.Timestamp];
      }
    }
    class Rst extends $2 {
      constructor(t) {
        super(), this.state = Cst.UNSPECIFIED, this.shareability = Ust.UNSPECIFIED, this.ownerUserId = 0, this.kind = Ast.UNSPECIFIED, this.nameQuery = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rst, t, r);
      }
      static $() {
        return ["TeamGrokBotAdminAgentFilter|1 state #0|2 shareability #1|3 owner_user_id 5|4 kind #2|5 name_query 9", Cst, Ust, Ast];
      }
    }
    var Cst = (0, u.QT)(a.proto3, M2, "TeamGrokBotAdminAgentFilter.State", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "DELETED"]], 1),
      Ust = (0, u.QT)(a.proto3, M2, "TeamGrokBotAdminAgentFilter.Shareability", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM_SHARED"]], 1),
      Ast = (0, u.QT)(a.proto3, M2, "TeamGrokBotAdminAgentFilter.Kind", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "ROOM"]], 1);
    class Ost extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pageSize = 0, this.pageToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ost().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ost().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ost().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ost, t, r);
      }
      static $() {
        return ["ListTeamGrokBotAgentsAdminRequest|1 team_id 5|2 page_size 5|3 page_token 9|4 filter #0", Rst];
      }
    }
    class Nst extends $2 {
      constructor(t) {
        super(), this.roomId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nst, t, r);
      }
      static $() {
        return ["TeamGrokBotAdminRoomRef|1 room_id 9|2 name 9"];
      }
    }
    class Mst extends $2 {
      constructor(t) {
        super(), this.agentId = "", this.name = "", this.description = "", this.ownerUserEmail = "", this.ownerUserId = 0, this.isTeamAgent = !1, this.kind = "", this.rooms = [], this.ownerDisplayName = "", this.avatarUrl = "", this.avatarShape = "", this.avatarColor = "", this.isPublished = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mst, t, r);
      }
      static $() {
        return ["TeamGrokBotAdminAgentRow|1 agent_id 9|2 name 9|3 description 9|4 owner_user_email 9|5 owner_user_id 5|6 is_team_agent 8|7 kind 9|8 created_at #0|9 deleted_at #0|10 rooms #1*|11 owner_display_name 9|12 avatar_url 9|13 avatar_shape 9|14 avatar_color 9|15 audience #2|16 is_published 8", a.Timestamp, Nst, Xpt];
      }
    }