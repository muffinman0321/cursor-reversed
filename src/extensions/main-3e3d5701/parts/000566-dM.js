class dM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dM, e, t);
        }
        static $() {
          return ["UpdateGroupRequest|1 group_id 5|2 team_id 5|3 name 9?|4 type #0?|5 directory_group_id 5?", Zt];
        }
      }
      class pM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pM, e, t);
        }
        static $() {
          return ["UpdateGroupResponse|1 group #0", rM];
        }
      }
      class mM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mM, e, t);
        }
        static $() {
          return ["DeleteGroupRequest|1 group_id 5|2 team_id 5|3 type #0?", Zt];
        }
      }
      class hM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hM, e, t);
        }
        static $() {
          return ["DeleteGroupResponse"];
        }
      }
      class fM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fM, e, t);
        }
        static $() {
          return ["AddGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", Zt];
        }
      }
      class gM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gM, e, t);
        }
        static $() {
          return ["AddGroupMembersResponse|1 group #0", rM];
        }
      }
      class yM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yM, e, t);
        }
        static $() {
          return ["RemoveGroupMembersRequest|1 group_id 5|2 team_id 5|3 user_ids 5*|4 type #0?", Zt];
        }
      }
      class wM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wM, e, t);
        }
        static $() {
          return ["RemoveGroupMembersResponse|1 group #0", rM];
        }
      }
      class vM extends R {
        constructor(e) {
          super(), this.email = "", this.groupName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vM, e, t);
        }
        static $() {
          return ["GroupAssignment|1 email 9|2 group_name 9"];
        }
      }
      class _M extends R {
        constructor(e) {
          super(), this.teamId = 0, this.assignments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_M, e, t);
        }
        static $() {
          return ["BulkAssignGroupMembersRequest|1 team_id 5|2 assignments #0*|3 type #1?", vM, Zt];
        }
      }
      class bM extends R {
        constructor(e) {
          super(), this.email = "", this.groupName = "", this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bM, e, t);
        }
        static $() {
          return ["AssignmentResult|1 email 9|2 group_name 9|3 success 8|4 error_message 9?"];
        }
      }
      class SM extends R {
        constructor(e) {
          super(), this.createdGroups = [], this.results = [], this.successCount = 0, this.errorCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SM, e, t);
        }
        static $() {
          return ["BulkAssignGroupMembersResponse|1 created_groups 9*|2 results #0*|3 success_count 5|4 error_count 5", bM];
        }
      }
      class kM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, this.directoryGroupId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kM, e, t);
        }
        static $() {
          return ["PreviewAttachGroupToDirectoryRequest|1 group_id 5|2 team_id 5|3 directory_group_id 5|4 type #0?", Zt];
        }
      }
      class xM extends R {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.changeType = rr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xM, e, t);
        }
        static $() {
          return ["GroupMemberChange|1 user_id 5|2 email 9|3 name 9|4 change_type #0", rr];
        }
      }
      class EM extends R {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.currentGroupId = 0, this.currentGroupName = "", this.isCurrentGroupScim = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EM, e, t);
        }
        static $() {
          return ["ConflictedUser|1 user_id 5|2 email 9|3 name 9|4 current_group_id 5|5 current_group_name 9|6 is_current_group_scim 8"];
        }
      }
      class IM extends R {
        constructor(e) {
          super(), this.changes = [], this.membersToAdd = 0, this.membersToRemove = 0, this.directoryGroupName = "", this.membersSkippedDueToConflict = 0, this.conflictedUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IM, e, t);
        }
        static $() {
          return ["PreviewAttachGroupToDirectoryResponse|1 changes #0*|2 members_to_add 5|3 members_to_remove 5|4 directory_group_name 9|5 members_skipped_due_to_conflict 5|6 conflicted_users #1*", xM, EM];
        }
      }
      class TM extends R {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TM, e, t);
        }
        static $() {
          return ["DetachGroupFromDirectoryRequest|1 group_id 5|2 team_id 5|3 type #0?", Zt];
        }
      }
      class CM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CM, e, t);
        }
        static $() {
          return ["DetachGroupFromDirectoryResponse|1 group #0", rM];
        }
      }
      class PM extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PM, e, t);
        }
        static $() {
          return ["GetScimConflictsRequest|1 team_id 5|2 type #0?", Zt];
        }
      }
      class AM extends R {
        constructor(e) {
          super(), this.directoryGroupId = 0, this.directoryGroupName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AM, e, t);
        }
        static $() {
          return ["ScimConflictDirectoryGroup|1 directory_group_id 5|2 directory_group_name 9"];
        }
      }
      class RM extends R {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.directoryGroups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RM, e, t);
        }
        static $() {
          return ["ScimConflictUser|1 user_id 5|2 email 9|3 name 9|4 directory_groups #0*|5 current_billing_group_id 5?|6 current_billing_group_name 9?|7 current_billing_group_directory_group_id 5?", AM];
        }
      }
      class MM extends R {
        constructor(e) {
          super(), this.conflictedUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MM, e, t);
        }
        static $() {
          return ["GetScimConflictsResponse|1 conflicted_users #0*", RM];
        }
      }
      class JM extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.organizationId = "", this.ownerId = n.protoInt64.zero, this.ownerType = nr.UNSPECIFIED, this.scimDirectoryExternalId = "", this.provider = sr.UNSPECIFIED, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.identityProviderPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JM, e, t);
        }
        static $() {
          return ["ScimDirectory|1 id 3|2 organization_id 9|3 owner_id 3|4 owner_type #0|5 scim_directory_external_id 9|6 provider #1|7 created_at 3|8 updated_at 3|9 sync_directory_users_to_root_team 8?|10 identity_provider_public_id 9", nr, sr];
        }
      }
      class OM extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OM, e, t);
        }
        static $() {
          return ["ListScimDirectoriesRequest|1 organization_id 9"];
        }
      }
      class BM extends R {
        constructor(e) {
          super(), this.directories = [], this.multiSourceEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BM, e, t);
        }
        static $() {
          return ["ListScimDirectoriesResponse|1 directories #0*|2 multi_source_enabled 8", JM];
        }
      }
      class DM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryExternalId = "", this.provider = sr.UNSPECIFIED, this.ownerType = nr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DM, e, t);
        }
        static $() {
          return ["CreateScimDirectoryRequest|1 organization_id 9|2 scim_directory_external_id 9|3 provider #0|4 owner_type #1", sr, nr];
        }
      }
      class qM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qM, e, t);
        }
        static $() {
          return ["CreateScimDirectoryResponse|1 directory #0", JM];
        }
      }
      class NM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NM, e, t);
        }
        static $() {
          return ["UpdateScimDirectorySyncSettingsRequest|1 organization_id 9|2 scim_directory_id 3|3 sync_directory_users_to_root_team 8?"];
        }
      }
      class FM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FM, e, t);
        }
        static $() {
          return ["UpdateScimDirectorySyncSettingsResponse|1 directory #0", JM];
        }
      }
      class UM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UM, e, t);
        }
        static $() {
          return ["DeleteScimDirectoryRequest|1 organization_id 9|2 scim_directory_id 3"];
        }
      }
      class LM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LM, e, t);
        }
        static $() {
          return ["DeleteScimDirectoryResponse"];
        }
      }
      class $M extends R {
        constructor(e) {
          super(), this.scimGroupExternalId = "", this.name = "", this.workosGroupId = "", this.idpId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($M, e, t);
        }
        static $() {
          return ["ScimUpstreamGroup|1 scim_group_external_id 9|2 name 9|3 workos_group_id 9|4 idp_id 9"];
        }
      }
      class jM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jM, e, t);
        }
        static $() {
          return ["ListScimGroupsFromUpstreamRequest|1 organization_id 9|2 scim_directory_id 3"];
        }
      }
      class GM extends R {
        constructor(e) {
          super(), this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GM, e, t);
        }
        static $() {
          return ["ListScimGroupsFromUpstreamResponse|1 groups #0*", $M];
        }
      }
      class zM extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", this.targetId = n.protoInt64.zero, this.targetType = or.UNSPECIFIED, this.syncState = ir.UNSPECIFIED, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.sourceType = ar.UNSPECIFIED, this.role = cr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zM, e, t);
        }
        static $() {
          return ["ScimTargetMapping|1 id 3|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 sync_state #1|7 last_synced_at 3?|8 created_at 3|9 updated_at 3|10 source_type #2|11 cursor_group_id 3?|12 role #3", or, ir, ar, cr];
        }
      }
      class WM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WM, e, t);
        }
        static $() {
          return ["ListScimTargetMappingsRequest|1 organization_id 9|2 scim_directory_id 3"];
        }
      }
      class HM extends R {
        constructor(e) {
          super(), this.mappings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HM, e, t);
        }
        static $() {
          return ["ListScimTargetMappingsResponse|1 mappings #0*", zM];
        }
      }
      class KM extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KM, e, t);
        }
        static $() {
          return ["ListOrganizationGroupTargetMappingsRequest|1 organization_id 9"];
        }
      }
      class VM extends R {
        constructor(e) {
          super(), this.mappings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VM, e, t);
        }
        static $() {
          return ["ListOrganizationGroupTargetMappingsResponse|1 mappings #0*", zM];
        }
      }
      class YM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", this.targetId = n.protoInt64.zero, this.targetType = or.UNSPECIFIED, this.role = cr.UNSPECIFIED, this.sourceType = ar.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YM, e, t);
        }
        static $() {
          return ["CreateScimTargetMappingRequest|1 organization_id 9|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 cursor_group_id 3?|7 role #1|8 source_type #2", or, cr, ar];
        }
      }
      class QM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QM, e, t);
        }
        static $() {
          return ["CreateScimTargetMappingResponse|1 mapping #0", zM];
        }
      }
      class XM extends R {
        constructor(e) {
          super(), this.organizationId = "", this.scimTargetMappingId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XM, e, t);
        }
        static $() {
          return ["DeleteScimTargetMappingRequest|1 organization_id 9|2 scim_target_mapping_id 3"];
        }
      }
      class ZM extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZM().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZM().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZM().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZM, e, t);
        }
        static $() {
          return ["DeleteScimTargetMappingResponse"];
        }
      }
      class eJ extends R {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eJ, e, t);
        }
        static $() {
          return ["NotifyTeamAdminsRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9"];
        }
      }
      class tJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.requestType = lr.UNSPECIFIED, this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tJ, e, t);
        }
        static $() {
          return ["NotifyTeamAdminsRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", lr, eJ];
        }
      }
      class rJ extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rJ, e, t);
        }
        static $() {
          return ["NotifyTeamAdminsResponse|1 success 8|2 error_message 9?"];
        }
      }
      class nJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.requestType = lr.UNSPECIFIED, this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nJ, e, t);
        }
        static $() {
          return ["GetAdminNotificationStatusRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", lr, eJ];
        }
      }
      class sJ extends R {
        constructor(e) {
          super(), this.canSend = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sJ, e, t);
        }
        static $() {
          return ["GetAdminNotificationStatusResponse|1 can_send 8|2 last_sent_timestamp 3?"];
        }
      }
      class oJ extends R {
        constructor(e) {
          super(), this.slackTeamId = "", this.slackUserId = "", this.setupPrerequisitesComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oJ, e, t);
        }
        static $() {
          return ["CompletedLinkSlackAccountRequest|1 slack_team_id 9|2 slack_user_id 9|3 setup_prerequisites_complete 8"];
        }
      }
      class iJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iJ, e, t);
        }
        static $() {
          return ["CompletedLinkSlackAccountResponse"];
        }
      }
      class aJ extends R {
        constructor(e) {
          super(), this.optIn = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aJ, e, t);
        }
        static $() {
          return ["OptOutNewPricingRequest|1 opt_in 8"];
        }
      }
      class cJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cJ, e, t);
        }
        static $() {
          return ["OptOutNewPricingResponse"];
        }
      }
      class lJ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.optOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lJ, e, t);
        }
        static $() {
          return ["UpdateTeamPrivacyModeMigrationOptOutRequest|1 team_id 5|2 opt_out 8"];
        }
      }
      class uJ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uJ().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uJ().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uJ().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uJ, e, t);
        }
        static $() {
          return ["UpdateTeamPrivacyModeMigrationOptOutResponse"];
        }
      }