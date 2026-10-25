class fR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fR, e, t);
        }
        static $() {
          return ["RemoveGroupMembersResponse|1 group #0", XJ];
        }
      }
      class gR extends T {
        constructor(e) {
          super(), this.email = "", this.groupName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gR, e, t);
        }
        static $() {
          return ["GroupAssignment|1 email 9|2 group_name 9"];
        }
      }
      class yR extends T {
        constructor(e) {
          super(), this.teamId = 0, this.assignments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yR, e, t);
        }
        static $() {
          return ["BulkAssignGroupMembersRequest|1 team_id 5|2 assignments #0*|3 type #1?", gR, Yt];
        }
      }
      class wR extends T {
        constructor(e) {
          super(), this.email = "", this.groupName = "", this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wR, e, t);
        }
        static $() {
          return ["AssignmentResult|1 email 9|2 group_name 9|3 success 8|4 error_message 9?"];
        }
      }
      class vR extends T {
        constructor(e) {
          super(), this.createdGroups = [], this.results = [], this.successCount = 0, this.errorCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vR, e, t);
        }
        static $() {
          return ["BulkAssignGroupMembersResponse|1 created_groups 9*|2 results #0*|3 success_count 5|4 error_count 5", wR];
        }
      }
      class _R extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, this.directoryGroupId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_R, e, t);
        }
        static $() {
          return ["PreviewAttachGroupToDirectoryRequest|1 group_id 5|2 team_id 5|3 directory_group_id 5|4 type #0?", Yt];
        }
      }
      class bR extends T {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.changeType = Xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bR, e, t);
        }
        static $() {
          return ["GroupMemberChange|1 user_id 5|2 email 9|3 name 9|4 change_type #0", Xt];
        }
      }
      class SR extends T {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.currentGroupId = 0, this.currentGroupName = "", this.isCurrentGroupScim = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SR, e, t);
        }
        static $() {
          return ["ConflictedUser|1 user_id 5|2 email 9|3 name 9|4 current_group_id 5|5 current_group_name 9|6 is_current_group_scim 8"];
        }
      }
      class kR extends T {
        constructor(e) {
          super(), this.changes = [], this.membersToAdd = 0, this.membersToRemove = 0, this.directoryGroupName = "", this.membersSkippedDueToConflict = 0, this.conflictedUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kR, e, t);
        }
        static $() {
          return ["PreviewAttachGroupToDirectoryResponse|1 changes #0*|2 members_to_add 5|3 members_to_remove 5|4 directory_group_name 9|5 members_skipped_due_to_conflict 5|6 conflicted_users #1*", bR, SR];
        }
      }
      class IR extends T {
        constructor(e) {
          super(), this.groupId = 0, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IR, e, t);
        }
        static $() {
          return ["DetachGroupFromDirectoryRequest|1 group_id 5|2 team_id 5|3 type #0?", Yt];
        }
      }
      class xR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xR, e, t);
        }
        static $() {
          return ["DetachGroupFromDirectoryResponse|1 group #0", XJ];
        }
      }
      class ER extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ER().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ER().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ER().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ER, e, t);
        }
        static $() {
          return ["GetScimConflictsRequest|1 team_id 5|2 type #0?", Yt];
        }
      }
      class CR extends T {
        constructor(e) {
          super(), this.directoryGroupId = 0, this.directoryGroupName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CR, e, t);
        }
        static $() {
          return ["ScimConflictDirectoryGroup|1 directory_group_id 5|2 directory_group_name 9"];
        }
      }
      class TR extends T {
        constructor(e) {
          super(), this.userId = 0, this.email = "", this.name = "", this.directoryGroups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TR, e, t);
        }
        static $() {
          return ["ScimConflictUser|1 user_id 5|2 email 9|3 name 9|4 directory_groups #0*|5 current_billing_group_id 5?|6 current_billing_group_name 9?|7 current_billing_group_directory_group_id 5?", CR];
        }
      }
      class PR extends T {
        constructor(e) {
          super(), this.conflictedUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PR, e, t);
        }
        static $() {
          return ["GetScimConflictsResponse|1 conflicted_users #0*", TR];
        }
      }
      class AR extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.organizationId = "", this.ownerId = n.protoInt64.zero, this.ownerType = er.UNSPECIFIED, this.scimDirectoryExternalId = "", this.provider = tr.UNSPECIFIED, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.identityProviderPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AR, e, t);
        }
        static $() {
          return ["ScimDirectory|1 id 3|2 organization_id 9|3 owner_id 3|4 owner_type #0|5 scim_directory_external_id 9|6 provider #1|7 created_at 3|8 updated_at 3|9 sync_directory_users_to_root_team 8?|10 identity_provider_public_id 9", er, tr];
        }
      }
      class JR extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JR, e, t);
        }
        static $() {
          return ["ListScimDirectoriesRequest|1 organization_id 9"];
        }
      }
      class RR extends T {
        constructor(e) {
          super(), this.directories = [], this.multiSourceEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RR, e, t);
        }
        static $() {
          return ["ListScimDirectoriesResponse|1 directories #0*|2 multi_source_enabled 8", AR];
        }
      }
      class BR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryExternalId = "", this.provider = tr.UNSPECIFIED, this.ownerType = er.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BR, e, t);
        }
        static $() {
          return ["CreateScimDirectoryRequest|1 organization_id 9|2 scim_directory_external_id 9|3 provider #0|4 owner_type #1", tr, er];
        }
      }
      class MR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MR, e, t);
        }
        static $() {
          return ["CreateScimDirectoryResponse|1 directory #0", AR];
        }
      }
      class qR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qR, e, t);
        }
        static $() {
          return ["UpdateScimDirectorySyncSettingsRequest|1 organization_id 9|2 scim_directory_id 3|3 sync_directory_users_to_root_team 8?"];
        }
      }
      class OR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OR, e, t);
        }
        static $() {
          return ["UpdateScimDirectorySyncSettingsResponse|1 directory #0", AR];
        }
      }
      class DR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DR, e, t);
        }
        static $() {
          return ["DeleteScimDirectoryRequest|1 organization_id 9|2 scim_directory_id 3"];
        }
      }
      class NR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NR, e, t);
        }
        static $() {
          return ["DeleteScimDirectoryResponse"];
        }
      }
      class UR extends T {
        constructor(e) {
          super(), this.scimGroupExternalId = "", this.name = "", this.workosGroupId = "", this.idpId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UR, e, t);
        }
        static $() {
          return ["ScimUpstreamGroup|1 scim_group_external_id 9|2 name 9|3 workos_group_id 9|4 idp_id 9"];
        }
      }
      class FR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FR, e, t);
        }
        static $() {
          return ["ListScimGroupsFromUpstreamRequest|1 organization_id 9|2 scim_directory_id 3"];
        }
      }
      class $R extends T {
        constructor(e) {
          super(), this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($R, e, t);
        }
        static $() {
          return ["ListScimGroupsFromUpstreamResponse|1 groups #0*", UR];
        }
      }
      class LR extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", this.targetId = n.protoInt64.zero, this.targetType = rr.UNSPECIFIED, this.syncState = nr.UNSPECIFIED, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.sourceType = sr.UNSPECIFIED, this.role = or.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LR, e, t);
        }
        static $() {
          return ["ScimTargetMapping|1 id 3|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 sync_state #1|7 last_synced_at 3?|8 created_at 3|9 updated_at 3|10 source_type #2|11 cursor_group_id 3?|12 role #3", rr, nr, sr, or];
        }
      }
      class jR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jR, e, t);
        }
        static $() {
          return ["ListScimTargetMappingsRequest|1 organization_id 9|2 scim_directory_id 3"];
        }
      }
      class GR extends T {
        constructor(e) {
          super(), this.mappings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GR, e, t);
        }
        static $() {
          return ["ListScimTargetMappingsResponse|1 mappings #0*", LR];
        }
      }
      class zR extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zR, e, t);
        }
        static $() {
          return ["ListOrganizationGroupTargetMappingsRequest|1 organization_id 9"];
        }
      }
      class HR extends T {
        constructor(e) {
          super(), this.mappings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HR, e, t);
        }
        static $() {
          return ["ListOrganizationGroupTargetMappingsResponse|1 mappings #0*", LR];
        }
      }
      class WR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", this.targetId = n.protoInt64.zero, this.targetType = rr.UNSPECIFIED, this.role = or.UNSPECIFIED, this.sourceType = sr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WR, e, t);
        }
        static $() {
          return ["CreateScimTargetMappingRequest|1 organization_id 9|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 cursor_group_id 3?|7 role #1|8 source_type #2", rr, or, sr];
        }
      }
      class KR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KR, e, t);
        }
        static $() {
          return ["CreateScimTargetMappingResponse|1 mapping #0", LR];
        }
      }
      class VR extends T {
        constructor(e) {
          super(), this.organizationId = "", this.scimTargetMappingId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VR, e, t);
        }
        static $() {
          return ["DeleteScimTargetMappingRequest|1 organization_id 9|2 scim_target_mapping_id 3"];
        }
      }
      class YR extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YR, e, t);
        }
        static $() {
          return ["DeleteScimTargetMappingResponse"];
        }
      }
      class ZR extends T {
        constructor(e) {
          super(), this.installationId = n.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZR, e, t);
        }
        static $() {
          return ["NotifyTeamAdminsRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9"];
        }
      }
      class QR extends T {
        constructor(e) {
          super(), this.teamId = 0, this.requestType = ir.UNSPECIFIED, this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QR, e, t);
        }
        static $() {
          return ["NotifyTeamAdminsRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", ir, ZR];
        }
      }
      class XR extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XR().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XR().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XR().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XR, e, t);
        }
        static $() {
          return ["NotifyTeamAdminsResponse|1 success 8|2 error_message 9?"];
        }
      }
      class eB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.requestType = ir.UNSPECIFIED, this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eB, e, t);
        }
        static $() {
          return ["GetAdminNotificationStatusRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", ir, ZR];
        }
      }
      class tB extends T {
        constructor(e) {
          super(), this.canSend = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tB, e, t);
        }
        static $() {
          return ["GetAdminNotificationStatusResponse|1 can_send 8|2 last_sent_timestamp 3?"];
        }
      }
      class rB extends T {
        constructor(e) {
          super(), this.slackTeamId = "", this.slackUserId = "", this.setupPrerequisitesComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rB, e, t);
        }
        static $() {
          return ["CompletedLinkSlackAccountRequest|1 slack_team_id 9|2 slack_user_id 9|3 setup_prerequisites_complete 8"];
        }
      }
      class nB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nB, e, t);
        }
        static $() {
          return ["CompletedLinkSlackAccountResponse"];
        }
      }
      class sB extends T {
        constructor(e) {
          super(), this.optIn = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sB, e, t);
        }
        static $() {
          return ["OptOutNewPricingRequest|1 opt_in 8"];
        }
      }
      class oB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oB, e, t);
        }
        static $() {
          return ["OptOutNewPricingResponse"];
        }
      }
      class iB extends T {
        constructor(e) {
          super(), this.teamId = 0, this.optOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iB, e, t);
        }
        static $() {
          return ["UpdateTeamPrivacyModeMigrationOptOutRequest|1 team_id 5|2 opt_out 8"];
        }
      }
      class aB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aB, e, t);
        }
        static $() {
          return ["UpdateTeamPrivacyModeMigrationOptOutResponse"];
        }
      }
      class cB extends T {
        constructor(e) {
          super(), this.message = "", this.version = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cB, e, t);
        }
        static $() {
          return ["SubmitFeedbackRequest|1 message 9|2 version 9|3 last_agent_req_id 9?|4 os 9?|5 terminal 9?|6 shell 9?|7 model 9?|8 update_channel 9?|9 agent_mode 9?"];
        }
      }
      class lB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lB, e, t);
        }
        static $() {
          return ["SubmitFeedbackResponse"];
        }
      }
      class uB extends T {
        constructor(e) {
          super(), this.token = "", this.remotesText = "", this.commitsText = "", this.claimantCompanyName = "", this.claimantContactEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uB, e, t);
        }
        static $() {
          return ["SubmitRepositoryProtectionClaimRequest|1 token 9|2 remotes_text 9|3 commits_text 9|4 claimant_company_name 9|5 claimant_contact_email 9"];
        }
      }
      class dB extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dB, e, t);
        }
        static $() {
          return ["SubmitRepositoryProtectionClaimResponse"];
        }
      }
      class pB extends T {
        constructor(e) {
          super(), this.id = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pB, e, t);
        }
        static $() {
          return ["ActivateRepositoryProtectionInviteRequest|1 id 9"];
        }
      }
      class mB extends T {
        constructor(e) {
          super(), this.activated = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mB, e, t);
        }
        static $() {
          return ["ActivateRepositoryProtectionInviteResponse|1 activated 5"];
        }
      }
      class hB extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hB().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hB().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hB().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hB, e, t);
        }
        static $() {
          return ["GetTeamBugbotSettingsRequest|1 team_id 5"];
        }
      }