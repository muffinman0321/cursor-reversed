class nPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nPt, t, r);
      }
      static $() {
        return ["UpdateDirectoryGroupSettingsResponse"];
      }
    }
    class sPt extends $2 {
      constructor(t) {
        super(), this.day = a.protoInt64.zero, this.spendCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sPt, t, r);
      }
      static $() {
        return ["DailySpendPoint|1 day 3|2 spend_cents 5"];
      }
    }
    class iPt extends $2 {
      constructor(t) {
        super(), this.periodStartMs = a.protoInt64.zero, this.periodEndMs = a.protoInt64.zero, this.groupBy = u8.UNSPECIFIED, this.products = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iPt, t, r);
      }
      static $() {
        return ["GetDailySpendByCategoryRequest|1 team_id 5?|2 user_id 5?|3 period_start_ms 3|4 period_end_ms 3|5 group_by #0|6 spend_type #1?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 include_credit_usage 8?", u8, c8];
      }
    }
    class oPt extends $2 {
      constructor(t) {
        super(), this.day = a.protoInt64.zero, this.category = "", this.spendCents = 0, this.totalTokens = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oPt, t, r);
      }
      static $() {
        return ["DailySpendByCategory|1 day 3|2 category 9|3 spend_cents 5|4 total_tokens 3"];
      }
    }
    class aPt extends $2 {
      constructor(t) {
        super(), this.dailySpend = [], this.categories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aPt, t, r);
      }
      static $() {
        return ["GetDailySpendByCategoryResponse|1 daily_spend #0*|2 categories 9*|3 effective_limit_cents 5?", oPt];
      }
    }
    class uPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.periodStartMs = a.protoInt64.zero, this.periodEndMs = a.protoInt64.zero, this.groupBy = u8.UNSPECIFIED, this.products = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uPt, t, r);
      }
      static $() {
        return ["GetOrgDailySpendByCategoryRequest|1 organization_id 9|2 period_start_ms 3|3 period_end_ms 3|4 group_by #0|5 spend_type #1?|6 team_id 5?|7 service_account_id 9?|8 cloud_agent_id 9?|9 automation_id 9?|10 automation_managed_type 9?|11 client_type 9?|12 products 9*|13 user_id 5?", u8, c8];
      }
    }
    class cPt extends $2 {
      constructor(t) {
        super(), this.id = 0, this.name = "", this.teamId = 0, this.memberCount = 0, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.type = a8.UNSPECIFIED, this.members = [], this.formerMembers = [], this.dailySpend = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cPt, t, r);
      }
      static $() {
        return ["Group|1 id 5|2 name 9|3 team_id 5|4 directory_group_id 5?|5 member_count 5|6 created_at 3|7 updated_at 3|8 type #0|9 members #1*|10 spend_cents 5?|11 directory_group_name 9?|12 former_members #1*|13 daily_spend #2*", a8, lPt, sPt];
      }
    }
    class lPt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.name = "", this.email = "", this.joinedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lPt, t, r);
      }
      static $() {
        return ["GroupMember|1 user_id 5|2 name 9|3 email 9|4 joined_at 3|5 spend_cents 5?|6 left_at 3?|7 effective_per_user_limit_dollars 5?"];
      }
    }
    class mPt extends $2 {
      constructor(t) {
        super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.spendCents = 0, this.dailySpend = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mPt, t, r);
      }
      static $() {
        return ["ServiceAccountSpendInfo|1 service_account_id 9|2 name 9|3 service_type 9|4 spend_cents 5|5 daily_spend #0*|6 creator_name 9?|7 created_at 3?", sPt];
      }
    }
    class dPt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dPt, t, r);
      }
      static $() {
        return ["GetGroupsRequest|1 team_id 5|2 type #0?|3 reference_date 3?", a8];
      }
    }
    class fPt extends $2 {
      constructor(t) {
        super(), this.groups = [], this.unassignedMembers = [], this.teamDailySpend = [], this.serviceAccounts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fPt, t, r);
      }
      static $() {
        return ["GetGroupsResponse|1 groups #0*|2 unassigned_members #1*|3 unassigned_group #0?|4 cycle_start 3?|5 cycle_end 3?|6 team_daily_spend #2*|7 service_accounts #3*", cPt, lPt, sPt, mPt];
      }
    }
    class pPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pPt, t, r);
      }
      static $() {
        return ["GetGroupMembersRequest|1 group_id 5|2 team_id 5|3 type #0?", a8];
      }
    }
    class hPt extends $2 {
      constructor(t) {
        super(), this.members = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hPt, t, r);
      }
      static $() {
        return ["GetGroupMembersResponse|1 members #0*", lPt];
      }
    }
    class gPt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gPt, t, r);
      }
      static $() {
        return ["CreateGroupRequest|1 team_id 5|2 name 9|3 directory_group_id 5?|4 type #0?", a8];
      }
    }
    class _Pt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Pt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Pt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Pt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Pt, t, r);
      }
      static $() {
        return ["CreateGroupResponse|1 group #0", cPt];
      }
    }
    class yPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yPt, t, r);
      }
      static $() {
        return ["UpdateGroupRequest|1 group_id 5|2 team_id 5|3 name 9?|4 type #0?|5 directory_group_id 5?", a8];
      }
    }
    class wPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wPt, t, r);
      }
      static $() {
        return ["UpdateGroupResponse|1 group #0", cPt];
      }
    }
    class JPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JPt, t, r);
      }
      static $() {
        return ["DeleteGroupRequest|1 group_id 5|2 team_id 5|3 type #0?", a8];
      }
    }
    class SPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SPt, t, r);
      }
      static $() {
        return ["DeleteGroupResponse"];
      }
    }
    class BPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BPt, t, r);
      }
      static $() {
        return ["AddGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", a8];
      }
    }
    class qPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qPt, t, r);
      }
      static $() {
        return ["AddGroupMembersResponse|1 group #0", cPt];
      }
    }
    class bPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bPt, t, r);
      }
      static $() {
        return ["RemoveGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", a8];
      }
    }
    class vPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vPt, t, r);
      }
      static $() {
        return ["RemoveGroupMembersResponse|1 group #0", cPt];
      }
    }
    class kPt extends $2 {
      constructor(t) {
        super(), this.email = "", this.groupName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kPt, t, r);
      }
      static $() {
        return ["GroupAssignment|1 email 9|2 group_name 9"];
      }
    }
    class PPt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.assignments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PPt, t, r);
      }
      static $() {
        return ["BulkAssignGroupMembersRequest|1 team_id 5|2 assignments #0*|3 type #1?", kPt, a8];
      }
    }
    class IPt extends $2 {
      constructor(t) {
        super(), this.email = "", this.groupName = "", this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IPt, t, r);
      }
      static $() {
        return ["AssignmentResult|1 email 9|2 group_name 9|3 success 8|4 error_message 9?"];
      }
    }
    class TPt extends $2 {
      constructor(t) {
        super(), this.createdGroups = [], this.results = [], this.successCount = 0, this.errorCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TPt, t, r);
      }
      static $() {
        return ["BulkAssignGroupMembersResponse|1 created_groups 9*|2 results #0*|3 success_count 5|4 error_count 5", IPt];
      }
    }
    class xPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, this.directoryGroupId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xPt, t, r);
      }
      static $() {
        return ["PreviewAttachGroupToDirectoryRequest|1 group_id 5|2 team_id 5|3 directory_group_id 5|4 type #0?", a8];
      }
    }
    class EPt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.email = "", this.name = "", this.changeType = l8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EPt, t, r);
      }
      static $() {
        return ["GroupMemberChange|1 user_id 5|2 email 9|3 name 9|4 change_type #0", l8];
      }
    }
    class RPt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.email = "", this.name = "", this.currentGroupId = 0, this.currentGroupName = "", this.isCurrentGroupScim = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RPt, t, r);
      }
      static $() {
        return ["ConflictedUser|1 user_id 5|2 email 9|3 name 9|4 current_group_id 5|5 current_group_name 9|6 is_current_group_scim 8"];
      }
    }
    class CPt extends $2 {
      constructor(t) {
        super(), this.changes = [], this.membersToAdd = 0, this.membersToRemove = 0, this.directoryGroupName = "", this.membersSkippedDueToConflict = 0, this.conflictedUsers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CPt, t, r);
      }
      static $() {
        return ["PreviewAttachGroupToDirectoryResponse|1 changes #0*|2 members_to_add 5|3 members_to_remove 5|4 directory_group_name 9|5 members_skipped_due_to_conflict 5|6 conflicted_users #1*", EPt, RPt];
      }
    }
    class UPt extends $2 {
      constructor(t) {
        super(), this.groupId = 0, this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UPt, t, r);
      }
      static $() {
        return ["DetachGroupFromDirectoryRequest|1 group_id 5|2 team_id 5|3 type #0?", a8];
      }
    }
    class APt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new APt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new APt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new APt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(APt, t, r);
      }
      static $() {
        return ["DetachGroupFromDirectoryResponse|1 group #0", cPt];
      }
    }
    class OPt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OPt, t, r);
      }
      static $() {
        return ["GetScimConflictsRequest|1 team_id 5|2 type #0?", a8];
      }
    }
    class NPt extends $2 {
      constructor(t) {
        super(), this.directoryGroupId = 0, this.directoryGroupName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NPt, t, r);
      }
      static $() {
        return ["ScimConflictDirectoryGroup|1 directory_group_id 5|2 directory_group_name 9"];
      }
    }
    class MPt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.email = "", this.name = "", this.directoryGroups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MPt, t, r);
      }
      static $() {
        return ["ScimConflictUser|1 user_id 5|2 email 9|3 name 9|4 directory_groups #0*|5 current_billing_group_id 5?|6 current_billing_group_name 9?|7 current_billing_group_directory_group_id 5?", NPt];
      }
    }
    class $Pt extends $2 {
      constructor(t) {
        super(), this.conflictedUsers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Pt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Pt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Pt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Pt, t, r);
      }
      static $() {
        return ["GetScimConflictsResponse|1 conflicted_users #0*", MPt];
      }
    }
    class DPt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.organizationId = "", this.ownerId = a.protoInt64.zero, this.ownerType = m8.UNSPECIFIED, this.scimDirectoryExternalId = "", this.provider = d8.UNSPECIFIED, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.identityProviderPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DPt, t, r);
      }
      static $() {
        return ["ScimDirectory|1 id 3|2 organization_id 9|3 owner_id 3|4 owner_type #0|5 scim_directory_external_id 9|6 provider #1|7 created_at 3|8 updated_at 3|9 sync_directory_users_to_root_team 8?|10 identity_provider_public_id 9", m8, d8];
      }
    }
    class FPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FPt, t, r);
      }
      static $() {
        return ["ListScimDirectoriesRequest|1 organization_id 9"];
      }
    }
    class LPt extends $2 {
      constructor(t) {
        super(), this.directories = [], this.multiSourceEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LPt, t, r);
      }
      static $() {
        return ["ListScimDirectoriesResponse|1 directories #0*|2 multi_source_enabled 8", DPt];
      }
    }
    class GPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimDirectoryExternalId = "", this.provider = d8.UNSPECIFIED, this.ownerType = m8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GPt, t, r);
      }
      static $() {
        return ["CreateScimDirectoryRequest|1 organization_id 9|2 scim_directory_external_id 9|3 provider #0|4 owner_type #1", d8, m8];
      }
    }
    class zPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zPt, t, r);
      }
      static $() {
        return ["CreateScimDirectoryResponse|1 directory #0", DPt];
      }
    }
    class KPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimDirectoryId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KPt, t, r);
      }
      static $() {
        return ["UpdateScimDirectorySyncSettingsRequest|1 organization_id 9|2 scim_directory_id 3|3 sync_directory_users_to_root_team 8?"];
      }
    }
    class jPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jPt, t, r);
      }
      static $() {
        return ["UpdateScimDirectorySyncSettingsResponse|1 directory #0", DPt];
      }
    }
    class VPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimDirectoryId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VPt, t, r);
      }
      static $() {
        return ["DeleteScimDirectoryRequest|1 organization_id 9|2 scim_directory_id 3"];
      }
    }
    class HPt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HPt, t, r);
      }
      static $() {
        return ["DeleteScimDirectoryResponse"];
      }
    }
    class WPt extends $2 {
      constructor(t) {
        super(), this.scimGroupExternalId = "", this.name = "", this.workosGroupId = "", this.idpId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WPt, t, r);
      }
      static $() {
        return ["ScimUpstreamGroup|1 scim_group_external_id 9|2 name 9|3 workos_group_id 9|4 idp_id 9"];
      }
    }
    class QPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimDirectoryId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QPt, t, r);
      }
      static $() {
        return ["ListScimGroupsFromUpstreamRequest|1 organization_id 9|2 scim_directory_id 3"];
      }
    }
    class YPt extends $2 {
      constructor(t) {
        super(), this.groups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YPt, t, r);
      }
      static $() {
        return ["ListScimGroupsFromUpstreamResponse|1 groups #0*", WPt];
      }
    }
    class XPt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.scimDirectoryId = a.protoInt64.zero, this.scimGroupExternalId = "", this.targetId = a.protoInt64.zero, this.targetType = f8.UNSPECIFIED, this.syncState = p8.UNSPECIFIED, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.sourceType = h8.UNSPECIFIED, this.role = g8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XPt, t, r);
      }
      static $() {
        return ["ScimTargetMapping|1 id 3|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 sync_state #1|7 last_synced_at 3?|8 created_at 3|9 updated_at 3|10 source_type #2|11 cursor_group_id 3?|12 role #3", f8, p8, h8, g8];
      }
    }
    class ZPt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimDirectoryId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZPt, t, r);
      }
      static $() {
        return ["ListScimTargetMappingsRequest|1 organization_id 9|2 scim_directory_id 3"];
      }
    }
    class tIt extends $2 {
      constructor(t) {
        super(), this.mappings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tIt, t, r);
      }
      static $() {
        return ["ListScimTargetMappingsResponse|1 mappings #0*", XPt];
      }
    }
    class rIt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rIt, t, r);
      }
      static $() {
        return ["ListOrganizationGroupTargetMappingsRequest|1 organization_id 9"];
      }
    }
    class eIt extends $2 {
      constructor(t) {
        super(), this.mappings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eIt, t, r);
      }
      static $() {
        return ["ListOrganizationGroupTargetMappingsResponse|1 mappings #0*", XPt];
      }
    }
    class nIt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.scimDirectoryId = a.protoInt64.zero, this.scimGroupExternalId = "", this.targetId = a.protoInt64.zero, this.targetType = f8.UNSPECIFIED, this.role = g8.UNSPECIFIED, this.sourceType = h8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nIt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nIt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nIt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nIt, t, r);
      }
      static $() {
        return ["CreateScimTargetMappingRequest|1 organization_id 9|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 cursor_group_id 3?|7 role #1|8 source_type #2", f8, g8, h8];
      }
    }