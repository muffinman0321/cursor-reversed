ChangeMergeQueueSummary = proto3.makeMessageType("origin.v1.ChangeMergeQueueSummary", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "ahead",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 5,
    name: "validation_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "eviction_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "member_change_numbers",
    kind: "scalar",
    T: 4,
    repeated: !0
  }, {
    no: 8,
    name: "evicted_by_change_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  GetChangeResponse = proto3.makeMessageType("origin.v1.GetChangeResponse", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Change
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: Version2,
    repeated: !0
  }, {
    no: 3,
    name: "assignments",
    kind: "message",
    T: ChangeAssignment,
    repeated: !0
  }, {
    no: 4,
    name: "labels",
    kind: "message",
    T: ChangeLabel,
    repeated: !0
  }, {
    no: 5,
    name: "viewer_last_viewed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 6,
    name: "viewer_timeline_viewed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 7,
    name: "head_ref_exists",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "merge_when_ready",
    kind: "message",
    T: ChangeMergeWhenReadySummary,
    opt: !0
  }, {
    no: 9,
    name: "commits_behind_base",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "commits_behind_base_as_of_version",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 10,
    name: "viewer_capabilities",
    kind: "message",
    T: ChangeViewerCapabilities,
    opt: !0
  }, {
    no: 11,
    name: "viewer_is_author",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "merge_queue",
    kind: "message",
    T: ChangeMergeQueueSummary,
    opt: !0
  }, {
    no: 14,
    name: "merge_queue_owns_landing",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "head_ref_locked",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetChangeCodeownersApplicationRequest = proto3.makeMessageType("origin.v1.GetChangeCodeownersApplicationRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "version_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  ChangeCodeownersSnapshotMissing = proto3.makeMessageType("origin.v1.ChangeCodeownersSnapshotMissing", () => [{
    no: 1,
    name: "checked_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ChangeCodeownersSnapshotTooLarge = proto3.makeMessageType("origin.v1.ChangeCodeownersSnapshotTooLarge", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "max_size_bytes",
    kind: "scalar",
    T: 4
  }]),
  ChangeCodeownersSnapshotFound = proto3.makeMessageType("origin.v1.ChangeCodeownersSnapshotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }]),
  ChangeCodeownersSnapshot = proto3.makeMessageType("origin.v1.ChangeCodeownersSnapshot", () => [{
    no: 1,
    name: "base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "missing",
    kind: "message",
    T: ChangeCodeownersSnapshotMissing,
    oneof: "status"
  }, {
    no: 3,
    name: "too_large",
    kind: "message",
    T: ChangeCodeownersSnapshotTooLarge,
    oneof: "status"
  }, {
    no: 4,
    name: "found",
    kind: "message",
    T: ChangeCodeownersSnapshotFound,
    oneof: "status"
  }]),
  ChangeCodeownersMatchPath = proto3.makeMessageType("origin.v1.ChangeCodeownersMatchPath", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(ChangeCodeownersMatchPathReason)
  }]),
  ChangeCodeowner = proto3.makeMessageType("origin.v1.ChangeCodeowner", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: ChangeCodeowner_User,
    oneof: "identity"
  }, {
    no: 3,
    name: "group",
    kind: "message",
    T: ChangeCodeowner_Group,
    oneof: "identity"
  }]),
  ChangeCodeowner_User = proto3.makeMessageType("origin.v1.ChangeCodeowner.User", () => [{
    no: 1,
    name: "login",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChangeCodeowner_User"
  }),
  ChangeCodeowner_Group = proto3.makeMessageType("origin.v1.ChangeCodeowner.Group", () => [{
    no: 1,
    name: "organization_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChangeCodeowner_Group"
  }),
  ChangeCodeownersResolvedOwnerRule = proto3.makeMessageType("origin.v1.ChangeCodeownersResolvedOwnerRule", () => [{
    no: 1,
    name: "match_path",
    kind: "message",
    T: ChangeCodeownersMatchPath
  }, {
    no: 2,
    name: "owners",
    kind: "message",
    T: ChangeCodeowner,
    repeated: !0
  }, {
    no: 3,
    name: "requirement_group_id",
    kind: "scalar",
    T: 9
  }]),
  ChangeCodeownersChangedPath = proto3.makeMessageType("origin.v1.ChangeCodeownersChangedPath", () => [{
    no: 1,
    name: "change_kind",
    kind: "enum",
    T: proto3.getEnumType(ChangeKind)
  }, {
    no: 2,
    name: "canonical_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "old_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "match_paths",
    kind: "message",
    T: ChangeCodeownersMatchPath,
    repeated: !0
  }, {
    no: 5,
    name: "resolved_owner_rules",
    kind: "message",
    T: ChangeCodeownersResolvedOwnerRule,
    repeated: !0
  }, {
    no: 6,
    name: "agentic_owners",
    kind: "message",
    T: ChangeCodeowner,
    repeated: !0
  }]),
  ChangeCodeownersRequirementPath = proto3.makeMessageType("origin.v1.ChangeCodeownersRequirementPath", () => [{
    no: 1,
    name: "canonical_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_path",
    kind: "message",
    T: ChangeCodeownersMatchPath
  }]),
  ChangeCodeownersRequirementGroup = proto3.makeMessageType("origin.v1.ChangeCodeownersRequirementGroup", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owners",
    kind: "message",
    T: ChangeCodeowner,
    repeated: !0
  }, {
    no: 3,
    name: "paths",
    kind: "message",
    T: ChangeCodeownersRequirementPath,
    repeated: !0
  }]),
  GetChangeCodeownersApplicationResponse = proto3.makeMessageType("origin.v1.GetChangeCodeownersApplicationResponse", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: ChangeCodeownersSnapshot
  }, {
    no: 2,
    name: "changed_paths",
    kind: "message",
    T: ChangeCodeownersChangedPath,
    repeated: !0
  }, {
    no: 3,
    name: "requirement_groups",
    kind: "message",
    T: ChangeCodeownersRequirementGroup,
    repeated: !0
  }, {
    no: 4,
    name: "undeterminable",
    kind: "message",
    T: ChangeCodeownersUndeterminable
  }]),
  ChangeCodeownersUndeterminable = proto3.makeMessageType("origin.v1.ChangeCodeownersUndeterminable", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "remediation",
    kind: "scalar",
    T: 9
  }]),
  GetChangeStackRequest = proto3.makeMessageType("origin.v1.GetChangeStackRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }]),
  StackMemberState = proto3.makeMessageType("origin.v1.StackMemberState", () => [{
    no: 1,
    name: "change_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recorded_base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "root_base_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "parent_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "parent_relation",
    kind: "enum",
    T: proto3.getEnumType(StackMemberParentRelation)
  }, {
    no: 7,
    name: "recommended_action",
    kind: "enum",
    T: proto3.getEnumType(StackMemberRecommendedAction)
  }]),
  GetChangeStackResponse = proto3.makeMessageType("origin.v1.GetChangeStackResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: Change,
    repeated: !0
  }, {
    no: 6,
    name: "stack_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "convergence_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "convergence_conflicted_change_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 4,
    name: "convergence_conflicted_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "convergence_blocked_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "member_states",
    kind: "message",
    T: StackMemberState,
    repeated: !0
  }]),
  GetProjectedLatestVersionsRequest = proto3.makeMessageType("origin.v1.GetProjectedLatestVersionsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "change_numbers",
    kind: "scalar",
    T: 4,
    repeated: !0
  }]),
  ProjectedLatestVersionEntry = proto3.makeMessageType("origin.v1.ProjectedLatestVersionEntry", () => [{
    no: 1,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "projected_latest_version",
    kind: "message",
    T: Version2
  }]),
  GetProjectedLatestVersionsResponse = proto3.makeMessageType("origin.v1.GetProjectedLatestVersionsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: ProjectedLatestVersionEntry,
    repeated: !0
  }]),
  ListChangeCommitsRequest = proto3.makeMessageType("origin.v1.ListChangeCommitsRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "version_number",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "max_commits",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  ListChangeCommitsResponse = proto3.makeMessageType("origin.v1.ListChangeCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Commit2,
    repeated: !0
  }, {
    no: 2,
    name: "merge_base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "actor_displays_by_sha",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: CommitActorDisplays
    }
  }]),
  CommitActorDisplays = proto3.makeMessageType("origin.v1.CommitActorDisplays", () => [{
    no: 1,
    name: "author",
    kind: "message",
    T: CommitActorDisplay
  }, {
    no: 2,
    name: "committer",
    kind: "message",
    T: CommitActorDisplay
  }]),
  CommitActorDisplay = proto3.makeMessageType("origin.v1.CommitActorDisplay", () => [{
    no: 1,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "avatar_url",
    kind: "scalar",
    T: 9
  }]),
  ListChangesRequest = proto3.makeMessageType("origin.v1.ListChangesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "cursor",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "author_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "base_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "head_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "file",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListChangesByHeadRefRequest = proto3.makeMessageType("origin.v1.ListChangesByHeadRefRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "head_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "include_inactive",
    kind: "scalar",
    T: 8
  }]),
  ListChangesByHeadRefResponse = proto3.makeMessageType("origin.v1.ListChangesByHeadRefResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: Change,
    repeated: !0
  }]),
  GetCommitReferencesRequest = proto3.makeMessageType("origin.v1.GetCommitReferencesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  CommitReference = proto3.makeMessageType("origin.v1.CommitReference", () => [{
    no: 1,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pull_request_number",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ChangeStatus)
  }]),
  GetCommitReferencesResponse = proto3.makeMessageType("origin.v1.GetCommitReferencesResponse", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: CommitReference,
    repeated: !0
  }]),
  ChangeWithLatestVersion = proto3.makeMessageType("origin.v1.ChangeWithLatestVersion", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Change
  }, {
    no: 2,
    name: "latest_version",
    kind: "message",
    T: Version2,
    opt: !0
  }]),
  BatchGetChangesRequest = proto3.makeMessageType("origin.v1.BatchGetChangesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "change_numbers",
    kind: "scalar",
    T: 4,
    repeated: !0
  }, {
    no: 3,
    name: "head_refs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  BatchGetChangesResponse = proto3.makeMessageType("origin.v1.BatchGetChangesResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: ChangeWithLatestVersion,
    repeated: !0
  }]),
  ListChangesResponse = proto3.makeMessageType("origin.v1.ListChangesResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: ChangeWithLatestVersion,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  GetSectionOfChangesRequest = proto3.makeMessageType("origin.v1.GetSectionOfChangesRequest", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: ClientRepoIdentifier,
    repeated: !0
  }, {
    no: 2,
    name: "filter",
    kind: "message",
    T: SectionOfChangesFilter
  }, {
    no: 3,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "sort_field",
    kind: "enum",
    T: proto3.getEnumType(SectionOfChangesSortField)
  }, {
    no: 6,
    name: "sort_is_asc",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "skip_total_count",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "change_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "drop_unauthorized_repos",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "viewer_scoped",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "include_stack_members",
    kind: "scalar",
    T: 8
  }]),
  GetSectionOfChangesResponse = proto3.makeMessageType("origin.v1.GetSectionOfChangesResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: SectionOfChanges,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "dropped_repo_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "stack_members",
    kind: "message",
    T: SectionOfChangesStackMember,
    repeated: !0
  }]),
  SectionOfChangesStackMember = proto3.makeMessageType("origin.v1.SectionOfChangesStackMember", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "stack_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "parent_change_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "base_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ChangeStatus)
  }]),
  SearchChangesRequest = proto3.makeMessageType("origin.v1.SearchChangesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier,
    opt: !0
  }, {
    no: 2,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "include_labels",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "include_assignees",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "include_review_requests",
    kind: "scalar",
    T: 8
  }]),
  SearchChangesResponse = proto3.makeMessageType("origin.v1.SearchChangesResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: SectionOfChanges,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "total_count_is_lower_bound",
    kind: "scalar",
    T: 8
  }]),
  CountSectionsOfChangesRequest = proto3.makeMessageType("origin.v1.CountSectionsOfChangesRequest", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: ClientRepoIdentifier,
    repeated: !0
  }, {
    no: 2,
    name: "filters",
    kind: "message",
    T: SectionOfChangesFilter,
    repeated: !0
  }, {
    no: 3,
    name: "drop_unauthorized_repos",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "viewer_scoped",
    kind: "scalar",
    T: 8
  }]),
  CountSectionsOfChangesResponse = proto3.makeMessageType("origin.v1.CountSectionsOfChangesResponse", () => [{
    no: 1,
    name: "counts",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "dropped_repo_count",
    kind: "scalar",
    T: 5
  }]),
  SectionOfChanges = proto3.makeMessageType("origin.v1.SectionOfChanges", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "repo_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "head_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "base_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(SectionOfChangesStatus)
  }, {
    no: 10,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 11,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 12,
    name: "merged_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 13,
    name: "closed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 14,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 17,
    name: "deletions",
    kind: "scalar",
    T: 5
  }, {
    no: 18,
    name: "changed_files",
    kind: "scalar",
    T: 5
  }, {
    no: 19,
    name: "version_count",
    kind: "scalar",
    T: 5
  }, {
    no: 20,
    name: "review_decision",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "reviewers",
    kind: "message",
    T: SectionOfChangesReviewer,
    repeated: !0
  }, {
    no: 22,
    name: "total_thread_count",
    kind: "scalar",
    T: 5
  }, {
    no: 23,
    name: "unresolved_thread_count",
    kind: "scalar",
    T: 5
  }, {
    no: 24,
    name: "parent_change_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 25,
    name: "stack_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 26,
    name: "repo_namespace",
    kind: "scalar",
    T: 9
  }, {
    no: 27,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 31,
    name: "author",
    kind: "message",
    T: ActorWithDisplay
  }, {
    no: 32,
    name: "viewer_last_viewed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 33,
    name: "discussion_comment_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 34,
    name: "agent_wrote",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 35,
    name: "labels",
    kind: "message",
    T: ChangeLabel,
    repeated: !0
  }, {
    no: 36,
    name: "assignees",
    kind: "message",
    T: ChangeAssignment,
    repeated: !0
  }, {
    no: 37,
    name: "review_requests",
    kind: "message",
    T: ChangeAssignment,
    repeated: !0
  }]),
  SectionOfChangesReviewer = proto3.makeMessageType("origin.v1.SectionOfChangesReviewer", () => [{
    no: 2,
    name: "verdict",
    kind: "enum",
    T: proto3.getEnumType(SectionOfChangesVerdict)
  }, {
    no: 3,
    name: "reviewed_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "author",
    kind: "message",
    T: ActorWithDisplay
  }]),
  SectionOfChangesFilter = proto3.makeMessageType("origin.v1.SectionOfChangesFilter", () => [{
    no: 1,
    name: "and",
    kind: "message",
    T: SectionOfChangesFilterAnd,
    oneof: "kind"
  }, {
    no: 2,
    name: "or",
    kind: "message",
    T: SectionOfChangesFilterOr,
    oneof: "kind"
  }, {
    no: 3,
    name: "not",
    kind: "message",
    T: SectionOfChangesFilterNot,
    oneof: "kind"
  }, {
    no: 4,
    name: "consolidated_status",
    kind: "message",
    T: SectionOfChangesFilterConsolidatedStatus,
    oneof: "kind"
  }, {
    no: 5,
    name: "title_contains",
    kind: "message",
    T: SectionOfChangesFilterTitleContains,
    oneof: "kind"
  }, {
    no: 6,
    name: "description_contains",
    kind: "message",
    T: SectionOfChangesFilterDescriptionContains,
    oneof: "kind"
  }, {
    no: 7,
    name: "merge_base",
    kind: "message",
    T: SectionOfChangesFilterMergeBase,
    oneof: "kind"
  }, {
    no: 8,
    name: "trunk",
    kind: "message",
    T: SectionOfChangesFilterTrunk,
    oneof: "kind"
  }, {
    no: 9,
    name: "last_updated",
    kind: "message",
    T: SectionOfChangesFilterLastUpdated,
    oneof: "kind"
  }, {
    no: 10,
    name: "open_review_request_for",
    kind: "message",
    T: SectionOfChangesFilterOpenReviewRequestFor,
    oneof: "kind"
  }, {
    no: 11,
    name: "reopened_review_request_for",
    kind: "message",
    T: SectionOfChangesFilterReopenedReviewRequestFor,
    oneof: "kind"
  }, {
    no: 12,
    name: "closed_review_request_from",
    kind: "message",
    T: SectionOfChangesFilterClosedReviewRequestFrom,
    oneof: "kind"
  }, {
    no: 13,
    name: "includes_direct_reviewer",
    kind: "message",
    T: SectionOfChangesFilterIncludesDirectReviewer,
    oneof: "kind"
  }, {
    no: 14,
    name: "author_is",
    kind: "message",
    T: SectionOfChangesFilterAuthorIs,
    oneof: "kind"
  }, {
    no: 15,
    name: "review_status",
    kind: "message",
    T: SectionOfChangesFilterReviewStatus,
    oneof: "kind"
  }, {
    no: 16,
    name: "approved_by",
    kind: "message",
    T: SectionOfChangesFilterApprovedBy,
    oneof: "kind"
  }, {
    no: 17,
    name: "includes_past_reviewer",
    kind: "message",
    T: SectionOfChangesFilterIncludesPastReviewer,
    oneof: "kind"
  }, {
    no: 18,
    name: "has_label",
    kind: "message",
    T: SectionOfChangesFilterHasLabel,
    oneof: "kind"
  }, {
    no: 19,
    name: "num_files_changed",
    kind: "message",
    T: SectionOfChangesFilterNumFilesChanged,
    oneof: "kind"
  }, {
    no: 20,
    name: "num_lines_changed",
    kind: "message",
    T: SectionOfChangesFilterNumLinesChanged,
    oneof: "kind"
  }, {
    no: 21,
    name: "includes_reviewer",
    kind: "message",
    T: SectionOfChangesFilterIncludesReviewer,
    oneof: "kind"
  }, {
    no: 22,
    name: "includes_assignee",
    kind: "message",
    T: SectionOfChangesFilterIncludesAssignee,
    oneof: "kind"
  }, {
    no: 23,
    name: "includes_direct_team_reviewer",
    kind: "message",
    T: SectionOfChangesFilterIncludesDirectTeamReviewer,
    oneof: "kind"
  }, {
    no: 24,
    name: "mentions",
    kind: "message",
    T: SectionOfChangesFilterMentions,
    oneof: "kind"
  }, {
    no: 25,
    name: "merged_within",
    kind: "message",
    T: SectionOfChangesFilterMergedWithin,
    oneof: "kind"
  }, {
    no: 100,
    name: "unsupported",
    kind: "message",
    T: SectionOfChangesFilterUnsupported,
    oneof: "kind"
  }]),
  SectionOfChangesFilterAnd = proto3.makeMessageType("origin.v1.SectionOfChangesFilterAnd", () => [{
    no: 1,
    name: "exprs",
    kind: "message",
    T: SectionOfChangesFilter,
    repeated: !0
  }]),
  SectionOfChangesFilterOr = proto3.makeMessageType("origin.v1.SectionOfChangesFilterOr", () => [{
    no: 1,
    name: "exprs",
    kind: "message",
    T: SectionOfChangesFilter,
    repeated: !0
  }]),
  SectionOfChangesFilterNot = proto3.makeMessageType("origin.v1.SectionOfChangesFilterNot", () => [{
    no: 1,
    name: "expr",
    kind: "message",
    T: SectionOfChangesFilter
  }]),
  SectionOfChangesFilterConsolidatedStatus = proto3.makeMessageType("origin.v1.SectionOfChangesFilterConsolidatedStatus", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(SectionOfChangesStatus)
  }]),
  SectionOfChangesFilterTitleContains = proto3.makeMessageType("origin.v1.SectionOfChangesFilterTitleContains", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterDescriptionContains = proto3.makeMessageType("origin.v1.SectionOfChangesFilterDescriptionContains", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterMergeBase = proto3.makeMessageType("origin.v1.SectionOfChangesFilterMergeBase", () => [{
    no: 1,
    name: "merge_base",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterTrunk = proto3.makeMessageType("origin.v1.SectionOfChangesFilterTrunk", () => [{
    no: 1,
    name: "trunk",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterLastUpdated = proto3.makeMessageType("origin.v1.SectionOfChangesFilterLastUpdated", () => [{
    no: 1,
    name: "hours",
    kind: "scalar",
    T: 5
  }]),
  SectionOfChangesFilterOpenReviewRequestFor = proto3.makeMessageType("origin.v1.SectionOfChangesFilterOpenReviewRequestFor", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterReopenedReviewRequestFor = proto3.makeMessageType("origin.v1.SectionOfChangesFilterReopenedReviewRequestFor", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterClosedReviewRequestFrom = proto3.makeMessageType("origin.v1.SectionOfChangesFilterClosedReviewRequestFrom", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterIncludesDirectReviewer = proto3.makeMessageType("origin.v1.SectionOfChangesFilterIncludesDirectReviewer", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterAuthorIs = proto3.makeMessageType("origin.v1.SectionOfChangesFilterAuthorIs", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterReviewStatus = proto3.makeMessageType("origin.v1.SectionOfChangesFilterReviewStatus", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(SectionOfChangesReviewStatusState)
  }]),
  SectionOfChangesFilterApprovedBy = proto3.makeMessageType("origin.v1.SectionOfChangesFilterApprovedBy", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterIncludesPastReviewer = proto3.makeMessageType("origin.v1.SectionOfChangesFilterIncludesPastReviewer", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterHasLabel = proto3.makeMessageType("origin.v1.SectionOfChangesFilterHasLabel", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterNumFilesChanged = proto3.makeMessageType("origin.v1.SectionOfChangesFilterNumFilesChanged", () => [{
    no: 1,
    name: "num_files",
    kind: "scalar",
    T: 5
  }]),
  SectionOfChangesFilterNumLinesChanged = proto3.makeMessageType("origin.v1.SectionOfChangesFilterNumLinesChanged", () => [{
    no: 1,
    name: "num_lines",
    kind: "scalar",
    T: 5
  }]),
  SectionOfChangesFilterIncludesReviewer = proto3.makeMessageType("origin.v1.SectionOfChangesFilterIncludesReviewer", () => [{
    no: 2,
    name: "group_public_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "group_members",
    kind: "message",
    T: SectionOfChangesFilterReviewerGroupMembers,
    repeated: !0
  }]),
  SectionOfChangesFilterReviewerGroupMembers = proto3.makeMessageType("origin.v1.SectionOfChangesFilterReviewerGroupMembers", () => [{
    no: 1,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor_user_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  SectionOfChangesFilterIncludesAssignee = proto3.makeMessageType("origin.v1.SectionOfChangesFilterIncludesAssignee", () => [{
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 3
  }]),
  SectionOfChangesFilterIncludesDirectTeamReviewer = proto3.makeMessageType("origin.v1.SectionOfChangesFilterIncludesDirectTeamReviewer", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterMentions = proto3.makeMessageType("origin.v1.SectionOfChangesFilterMentions", () => [{
    no: 1,
    name: "username",
    kind: "scalar",
    T: 9
  }]),
  SectionOfChangesFilterMergedWithin = proto3.makeMessageType("origin.v1.SectionOfChangesFilterMergedWithin", () => [{
    no: 1,
    name: "hours",
    kind: "scalar",
    T: 5
  }]),
  SectionOfChangesFilterUnsupported = proto3.makeMessageType("origin.v1.SectionOfChangesFilterUnsupported", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }]),
  StartReviewRequest = proto3.makeMessageType("origin.v1.StartReviewRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "verdict",
    kind: "enum",
    T: proto3.getEnumType(ReviewVerdict)
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "version_number",
    kind: "scalar",
    T: 4
  }]),
  StartReviewResponse = proto3.makeMessageType("origin.v1.StartReviewResponse", () => [{
    no: 1,
    name: "review",
    kind: "message",
    T: Review
  }]),
  SubmitReviewRequest = proto3.makeMessageType("origin.v1.SubmitReviewRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "review_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "verdict",
    kind: "enum",
    T: proto3.getEnumType(ReviewVerdict),
    opt: !0
  }, {
    no: 4,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SubmitReviewResponse = proto3.makeMessageType("origin.v1.SubmitReviewResponse", () => [{
    no: 1,
    name: "review",
    kind: "message",
    T: Review
  }]),
  DiscardPendingReviewRequest = proto3.makeMessageType("origin.v1.DiscardPendingReviewRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "review_id",
    kind: "scalar",
    T: 9
  }]),
  DiscardPendingReviewResponse = proto3.makeMessageType("origin.v1.DiscardPendingReviewResponse", []),
  GetPendingReviewRequest = proto3.makeMessageType("origin.v1.GetPendingReviewRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }]),
  GetPendingReviewResponse = proto3.makeMessageType("origin.v1.GetPendingReviewResponse", () => [{
    no: 1,
    name: "review",
    kind: "message",
    T: Review,
    opt: !0
  }, {
    no: 2,
    name: "thread_count",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "has_pending_comments",
    kind: "scalar",
    T: 8
  }]),
  CheckChangeCreationAccessRequest = proto3.makeMessageType("origin.v1.CheckChangeCreationAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  CheckChangeCreationAccessResponse = proto3.makeMessageType("origin.v1.CheckChangeCreationAccessResponse", []),
  CreateOwnershipExemptionRequest = proto3.makeMessageType("origin.v1.CreateOwnershipExemptionRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "expected_head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason_text",
    kind: "scalar",
    T: 9
  }]),
  CreateOwnershipExemptionResponse = proto3.makeMessageType("origin.v1.CreateOwnershipExemptionResponse", () => [{
    no: 1,
    name: "granted",
    kind: "message",
    T: OwnershipExemption,
    oneof: "outcome"
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: OwnershipExemptionRefusal,
    oneof: "outcome"
  }, {
    no: 3,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  OwnershipExemption = proto3.makeMessageType("origin.v1.OwnershipExemption", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "granted_by_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }]),
  OwnershipExemptionRefusal = proto3.makeMessageType("origin.v1.OwnershipExemptionRefusal", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  SubmitPullRequestGateReportRequest = proto3.makeMessageType("origin.v1.SubmitPullRequestGateReportRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "gate",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "verdict",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "findings",
    kind: "message",
    T: PullRequestGateReportFinding,
    repeated: !0
  }, {
    no: 7,
    name: "gate_fields",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "links",
    kind: "message",
    T: PullRequestGateReportLink,
    repeated: !0
  }, {
    no: 9,
    name: "rubric_path",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "lane",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "agent",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "transcript_url",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "transcript_id",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "rubric_blob_oid",
    kind: "scalar",
    T: 9
  }])