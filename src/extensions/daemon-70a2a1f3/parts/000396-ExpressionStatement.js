ConflictedUser = class _ConflictedUser extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.email = "";
        this.name = "";
        this.currentGroupId = 0;
        this.currentGroupName = "";
        this.isCurrentGroupScim = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConflictedUser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConflictedUser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConflictedUser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConflictedUser, a, b2);
      }
      static $() {
        return ["ConflictedUser|1 user_id 5|2 email 9|3 name 9|4 current_group_id 5|5 current_group_name 9|6 is_current_group_scim 8"];
      }
    };
    PreviewAttachGroupToDirectoryResponse = class _PreviewAttachGroupToDirectoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.changes = [];
        this.membersToAdd = 0;
        this.membersToRemove = 0;
        this.directoryGroupName = "";
        this.membersSkippedDueToConflict = 0;
        this.conflictedUsers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewAttachGroupToDirectoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewAttachGroupToDirectoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewAttachGroupToDirectoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewAttachGroupToDirectoryResponse, a, b2);
      }
      static $() {
        return ["PreviewAttachGroupToDirectoryResponse|1 changes #0*|2 members_to_add 5|3 members_to_remove 5|4 directory_group_name 9|5 members_skipped_due_to_conflict 5|6 conflicted_users #1*", GroupMemberChange, ConflictedUser];
      }
    };
    DetachGroupFromDirectoryRequest = class _DetachGroupFromDirectoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groupId = 0;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DetachGroupFromDirectoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DetachGroupFromDirectoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DetachGroupFromDirectoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetachGroupFromDirectoryRequest, a, b2);
      }
      static $() {
        return ["DetachGroupFromDirectoryRequest|1 group_id 5|2 team_id 5|3 type #0?", GroupType];
      }
    };
    DetachGroupFromDirectoryResponse = class _DetachGroupFromDirectoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DetachGroupFromDirectoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DetachGroupFromDirectoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DetachGroupFromDirectoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetachGroupFromDirectoryResponse, a, b2);
      }
      static $() {
        return ["DetachGroupFromDirectoryResponse|1 group #0", Group];
      }
    };
    GetScimConflictsRequest = class _GetScimConflictsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScimConflictsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScimConflictsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScimConflictsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScimConflictsRequest, a, b2);
      }
      static $() {
        return ["GetScimConflictsRequest|1 team_id 5|2 type #0?", GroupType];
      }
    };
    ScimConflictDirectoryGroup = class _ScimConflictDirectoryGroup extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directoryGroupId = 0;
        this.directoryGroupName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScimConflictDirectoryGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScimConflictDirectoryGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScimConflictDirectoryGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScimConflictDirectoryGroup, a, b2);
      }
      static $() {
        return ["ScimConflictDirectoryGroup|1 directory_group_id 5|2 directory_group_name 9"];
      }
    };
    ScimConflictUser = class _ScimConflictUser extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.email = "";
        this.name = "";
        this.directoryGroups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScimConflictUser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScimConflictUser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScimConflictUser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScimConflictUser, a, b2);
      }
      static $() {
        return ["ScimConflictUser|1 user_id 5|2 email 9|3 name 9|4 directory_groups #0*|5 current_billing_group_id 5?|6 current_billing_group_name 9?|7 current_billing_group_directory_group_id 5?", ScimConflictDirectoryGroup];
      }
    };
    GetScimConflictsResponse = class _GetScimConflictsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conflictedUsers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScimConflictsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScimConflictsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScimConflictsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScimConflictsResponse, a, b2);
      }
      static $() {
        return ["GetScimConflictsResponse|1 conflicted_users #0*", ScimConflictUser];
      }
    };
    ScimDirectory = class _ScimDirectory extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.organizationId = "";
        this.ownerId = protoInt64.zero;
        this.ownerType = ScimDirectoryOwnerType.UNSPECIFIED;
        this.scimDirectoryExternalId = "";
        this.provider = ScimDirectoryProvider.UNSPECIFIED;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.identityProviderPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScimDirectory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScimDirectory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScimDirectory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScimDirectory, a, b2);
      }
      static $() {
        return ["ScimDirectory|1 id 3|2 organization_id 9|3 owner_id 3|4 owner_type #0|5 scim_directory_external_id 9|6 provider #1|7 created_at 3|8 updated_at 3|9 sync_directory_users_to_root_team 8?|10 identity_provider_public_id 9", ScimDirectoryOwnerType, ScimDirectoryProvider];
      }
    };
    ListScimDirectoriesRequest = class _ListScimDirectoriesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListScimDirectoriesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListScimDirectoriesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListScimDirectoriesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListScimDirectoriesRequest, a, b2);
      }
      static $() {
        return ["ListScimDirectoriesRequest|1 organization_id 9"];
      }
    };
    ListScimDirectoriesResponse = class _ListScimDirectoriesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directories = [];
        this.multiSourceEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListScimDirectoriesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListScimDirectoriesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListScimDirectoriesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListScimDirectoriesResponse, a, b2);
      }
      static $() {
        return ["ListScimDirectoriesResponse|1 directories #0*|2 multi_source_enabled 8", ScimDirectory];
      }
    };
    CreateScimDirectoryRequest = class _CreateScimDirectoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimDirectoryExternalId = "";
        this.provider = ScimDirectoryProvider.UNSPECIFIED;
        this.ownerType = ScimDirectoryOwnerType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateScimDirectoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateScimDirectoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateScimDirectoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateScimDirectoryRequest, a, b2);
      }
      static $() {
        return ["CreateScimDirectoryRequest|1 organization_id 9|2 scim_directory_external_id 9|3 provider #0|4 owner_type #1", ScimDirectoryProvider, ScimDirectoryOwnerType];
      }
    };
    CreateScimDirectoryResponse = class _CreateScimDirectoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateScimDirectoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateScimDirectoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateScimDirectoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateScimDirectoryResponse, a, b2);
      }
      static $() {
        return ["CreateScimDirectoryResponse|1 directory #0", ScimDirectory];
      }
    };
    UpdateScimDirectorySyncSettingsRequest = class _UpdateScimDirectorySyncSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimDirectoryId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateScimDirectorySyncSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateScimDirectorySyncSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateScimDirectorySyncSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateScimDirectorySyncSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateScimDirectorySyncSettingsRequest|1 organization_id 9|2 scim_directory_id 3|3 sync_directory_users_to_root_team 8?"];
      }
    };
    UpdateScimDirectorySyncSettingsResponse = class _UpdateScimDirectorySyncSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateScimDirectorySyncSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateScimDirectorySyncSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateScimDirectorySyncSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateScimDirectorySyncSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateScimDirectorySyncSettingsResponse|1 directory #0", ScimDirectory];
      }
    };
    DeleteScimDirectoryRequest = class _DeleteScimDirectoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimDirectoryId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteScimDirectoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteScimDirectoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteScimDirectoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteScimDirectoryRequest, a, b2);
      }
      static $() {
        return ["DeleteScimDirectoryRequest|1 organization_id 9|2 scim_directory_id 3"];
      }
    };
    DeleteScimDirectoryResponse = class _DeleteScimDirectoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteScimDirectoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteScimDirectoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteScimDirectoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteScimDirectoryResponse, a, b2);
      }
      static $() {
        return ["DeleteScimDirectoryResponse"];
      }
    };
    ScimUpstreamGroup = class _ScimUpstreamGroup extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scimGroupExternalId = "";
        this.name = "";
        this.workosGroupId = "";
        this.idpId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScimUpstreamGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScimUpstreamGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScimUpstreamGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScimUpstreamGroup, a, b2);
      }
      static $() {
        return ["ScimUpstreamGroup|1 scim_group_external_id 9|2 name 9|3 workos_group_id 9|4 idp_id 9"];
      }
    };
    ListScimGroupsFromUpstreamRequest = class _ListScimGroupsFromUpstreamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimDirectoryId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListScimGroupsFromUpstreamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListScimGroupsFromUpstreamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListScimGroupsFromUpstreamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListScimGroupsFromUpstreamRequest, a, b2);
      }
      static $() {
        return ["ListScimGroupsFromUpstreamRequest|1 organization_id 9|2 scim_directory_id 3"];
      }
    };
    ListScimGroupsFromUpstreamResponse = class _ListScimGroupsFromUpstreamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListScimGroupsFromUpstreamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListScimGroupsFromUpstreamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListScimGroupsFromUpstreamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListScimGroupsFromUpstreamResponse, a, b2);
      }
      static $() {
        return ["ListScimGroupsFromUpstreamResponse|1 groups #0*", ScimUpstreamGroup];
      }
    };
    ScimTargetMapping = class _ScimTargetMapping extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.scimDirectoryId = protoInt64.zero;
        this.scimGroupExternalId = "";
        this.targetId = protoInt64.zero;
        this.targetType = ScimTargetMappingTargetType.UNSPECIFIED;
        this.syncState = ScimTargetMappingSyncState.UNSPECIFIED;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.sourceType = ScimTargetMappingSourceType.UNSPECIFIED;
        this.role = ScimTargetMappingRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScimTargetMapping().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScimTargetMapping().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScimTargetMapping().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScimTargetMapping, a, b2);
      }
      static $() {
        return ["ScimTargetMapping|1 id 3|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 sync_state #1|7 last_synced_at 3?|8 created_at 3|9 updated_at 3|10 source_type #2|11 cursor_group_id 3?|12 role #3", ScimTargetMappingTargetType, ScimTargetMappingSyncState, ScimTargetMappingSourceType, ScimTargetMappingRole];
      }
    };
    ListScimTargetMappingsRequest = class _ListScimTargetMappingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimDirectoryId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListScimTargetMappingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListScimTargetMappingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListScimTargetMappingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListScimTargetMappingsRequest, a, b2);
      }
      static $() {
        return ["ListScimTargetMappingsRequest|1 organization_id 9|2 scim_directory_id 3"];
      }
    };
    ListScimTargetMappingsResponse = class _ListScimTargetMappingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mappings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListScimTargetMappingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListScimTargetMappingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListScimTargetMappingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListScimTargetMappingsResponse, a, b2);
      }
      static $() {
        return ["ListScimTargetMappingsResponse|1 mappings #0*", ScimTargetMapping];
      }
    };
    ListOrganizationGroupTargetMappingsRequest = class _ListOrganizationGroupTargetMappingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationGroupTargetMappingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationGroupTargetMappingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationGroupTargetMappingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationGroupTargetMappingsRequest, a, b2);
      }
      static $() {
        return ["ListOrganizationGroupTargetMappingsRequest|1 organization_id 9"];
      }
    };
    ListOrganizationGroupTargetMappingsResponse = class _ListOrganizationGroupTargetMappingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mappings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationGroupTargetMappingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationGroupTargetMappingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationGroupTargetMappingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationGroupTargetMappingsResponse, a, b2);
      }
      static $() {
        return ["ListOrganizationGroupTargetMappingsResponse|1 mappings #0*", ScimTargetMapping];
      }
    };
    CreateScimTargetMappingRequest = class _CreateScimTargetMappingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimDirectoryId = protoInt64.zero;
        this.scimGroupExternalId = "";
        this.targetId = protoInt64.zero;
        this.targetType = ScimTargetMappingTargetType.UNSPECIFIED;
        this.role = ScimTargetMappingRole.UNSPECIFIED;
        this.sourceType = ScimTargetMappingSourceType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateScimTargetMappingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateScimTargetMappingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateScimTargetMappingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateScimTargetMappingRequest, a, b2);
      }
      static $() {
        return ["CreateScimTargetMappingRequest|1 organization_id 9|2 scim_directory_id 3|3 scim_group_external_id 9|4 target_id 3|5 target_type #0|6 cursor_group_id 3?|7 role #1|8 source_type #2", ScimTargetMappingTargetType, ScimTargetMappingRole, ScimTargetMappingSourceType];
      }
    };
    CreateScimTargetMappingResponse = class _CreateScimTargetMappingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateScimTargetMappingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateScimTargetMappingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateScimTargetMappingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateScimTargetMappingResponse, a, b2);
      }
      static $() {
        return ["CreateScimTargetMappingResponse|1 mapping #0", ScimTargetMapping];
      }
    };
    DeleteScimTargetMappingRequest = class _DeleteScimTargetMappingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.scimTargetMappingId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteScimTargetMappingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteScimTargetMappingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteScimTargetMappingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteScimTargetMappingRequest, a, b2);
      }
      static $() {
        return ["DeleteScimTargetMappingRequest|1 organization_id 9|2 scim_target_mapping_id 3"];
      }
    };
    DeleteScimTargetMappingResponse = class _DeleteScimTargetMappingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteScimTargetMappingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteScimTargetMappingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteScimTargetMappingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteScimTargetMappingResponse, a, b2);
      }
      static $() {
        return ["DeleteScimTargetMappingResponse"];
      }
    };
    NotifyTeamAdminsRepo = class _NotifyTeamAdminsRepo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repoNodeId = "";
        this.owner = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NotifyTeamAdminsRepo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NotifyTeamAdminsRepo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NotifyTeamAdminsRepo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyTeamAdminsRepo, a, b2);
      }
      static $() {
        return ["NotifyTeamAdminsRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9"];
      }
    };
    NotifyTeamAdminsRequest = class _NotifyTeamAdminsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.requestType = AdminNotificationRequestType.UNSPECIFIED;
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NotifyTeamAdminsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NotifyTeamAdminsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NotifyTeamAdminsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyTeamAdminsRequest, a, b2);
      }
      static $() {
        return ["NotifyTeamAdminsRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", AdminNotificationRequestType, NotifyTeamAdminsRepo];
      }
    };
    NotifyTeamAdminsResponse = class _NotifyTeamAdminsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NotifyTeamAdminsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NotifyTeamAdminsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NotifyTeamAdminsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyTeamAdminsResponse, a, b2);
      }
      static $() {
        return ["NotifyTeamAdminsResponse|1 success 8|2 error_message 9?"];
      }
    };
    GetAdminNotificationStatusRequest = class _GetAdminNotificationStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.requestType = AdminNotificationRequestType.UNSPECIFIED;
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAdminNotificationStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAdminNotificationStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAdminNotificationStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAdminNotificationStatusRequest, a, b2);
      }
      static $() {
        return ["GetAdminNotificationStatusRequest|1 team_id 5|2 request_type #0|3 repos #1*|4 ghe_application 9?", AdminNotificationRequestType, NotifyTeamAdminsRepo];
      }
    };
    GetAdminNotificationStatusResponse = class _GetAdminNotificationStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canSend = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAdminNotificationStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAdminNotificationStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAdminNotificationStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAdminNotificationStatusResponse, a, b2);
      }
      static $() {
        return ["GetAdminNotificationStatusResponse|1 can_send 8|2 last_sent_timestamp 3?"];
      }
    };
    CompletedLinkSlackAccountRequest = class _CompletedLinkSlackAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.slackTeamId = "";
        this.slackUserId = "";
        this.setupPrerequisitesComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompletedLinkSlackAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompletedLinkSlackAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompletedLinkSlackAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletedLinkSlackAccountRequest, a, b2);
      }
      static $() {
        return ["CompletedLinkSlackAccountRequest|1 slack_team_id 9|2 slack_user_id 9|3 setup_prerequisites_complete 8"];
      }
    };
    CompletedLinkSlackAccountResponse = class _CompletedLinkSlackAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompletedLinkSlackAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompletedLinkSlackAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompletedLinkSlackAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletedLinkSlackAccountResponse, a, b2);
      }
      static $() {
        return ["CompletedLinkSlackAccountResponse"];
      }
    };
    OptOutNewPricingRequest = class _OptOutNewPricingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.optIn = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OptOutNewPricingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OptOutNewPricingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OptOutNewPricingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OptOutNewPricingRequest, a, b2);
      }
      static $() {
        return ["OptOutNewPricingRequest|1 opt_in 8"];
      }
    };
    OptOutNewPricingResponse = class _OptOutNewPricingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OptOutNewPricingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OptOutNewPricingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OptOutNewPricingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OptOutNewPricingResponse, a, b2);
      }
      static $() {
        return ["OptOutNewPricingResponse"];
      }
    };