SubscribeOriginSlackChannelResponse = proto3.makeMessageType("origin.v1.SubscribeOriginSlackChannelResponse", () => [{
    no: 1,
    name: "subscription",
    kind: "message",
    T: OriginSlackChannelSubscription
  }, {
    no: 2,
    name: "exposure",
    kind: "message",
    T: OriginSlackChannelExposure
  }]),
  UnsubscribeOriginSlackChannelRequest = proto3.makeMessageType("origin.v1.UnsubscribeOriginSlackChannelRequest", () => [{
    no: 1,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "features",
    kind: "enum",
    T: proto3.getEnumType(OriginSlackChannelSubscriptionFeature),
    repeated: !0
  }, {
    no: 6,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UnsubscribeOriginSlackChannelResponse = proto3.makeMessageType("origin.v1.UnsubscribeOriginSlackChannelResponse", () => [{
    no: 1,
    name: "subscription",
    kind: "message",
    T: OriginSlackChannelSubscription,
    opt: !0
  }]),
  ListOriginSlackChannelSubscriptionsRequest = proto3.makeMessageType("origin.v1.ListOriginSlackChannelSubscriptionsRequest", () => [{
    no: 1,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListOriginSlackChannelSubscriptionsResponse = proto3.makeMessageType("origin.v1.ListOriginSlackChannelSubscriptionsResponse", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: OriginSlackChannelSubscription,
    repeated: !0
  }]),
  CommitActivityLineStats = proto3.makeEnum("git_forge.v1.CommitActivityLineStats", [{
    no: 0,
    name: "COMMIT_ACTIVITY_LINE_STATS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMMIT_ACTIVITY_LINE_STATS_INCLUDED",
    localName: "INCLUDED"
  }, {
    no: 2,
    name: "COMMIT_ACTIVITY_LINE_STATS_OMITTED_TOO_MANY_COMMITS",
    localName: "OMITTED_TOO_MANY_COMMITS"
  }]),
  CompareCommitsStatus = proto3.makeEnum("git_forge.v1.CompareCommitsStatus", [{
    no: 0,
    name: "COMPARE_COMMITS_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPARE_COMMITS_STATUS_IDENTICAL",
    localName: "IDENTICAL"
  }, {
    no: 2,
    name: "COMPARE_COMMITS_STATUS_AHEAD",
    localName: "AHEAD"
  }, {
    no: 3,
    name: "COMPARE_COMMITS_STATUS_BEHIND",
    localName: "BEHIND"
  }, {
    no: 4,
    name: "COMPARE_COMMITS_STATUS_DIVERGED",
    localName: "DIVERGED"
  }, {
    no: 5,
    name: "COMPARE_COMMITS_STATUS_NO_MERGE_BASE",
    localName: "NO_MERGE_BASE"
  }]),
  MergeMode = proto3.makeEnum("git_forge.v1.MergeMode", [{
    no: 0,
    name: "MERGE_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_MODE_MERGE_COMMIT",
    localName: "MERGE_COMMIT"
  }, {
    no: 2,
    name: "MERGE_MODE_SQUASH",
    localName: "SQUASH"
  }]),
  MergeRenameMode = proto3.makeEnum("git_forge.v1.MergeRenameMode", [{
    no: 0,
    name: "MERGE_RENAME_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_RENAME_MODE_CAPPED",
    localName: "CAPPED"
  }, {
    no: 2,
    name: "MERGE_RENAME_MODE_CAPPED_WITH_LINEAGE_SHADOW",
    localName: "CAPPED_WITH_LINEAGE_SHADOW"
  }, {
    no: 3,
    name: "MERGE_RENAME_MODE_LINEAGE",
    localName: "LINEAGE"
  }]),
  CanMergeCacheOnlyOutcome = proto3.makeEnum("git_forge.v1.CanMergeCacheOnlyOutcome", [{
    no: 0,
    name: "CAN_MERGE_CACHE_ONLY_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CAN_MERGE_CACHE_ONLY_OUTCOME_HIT",
    localName: "HIT"
  }, {
    no: 2,
    name: "CAN_MERGE_CACHE_ONLY_OUTCOME_MISS",
    localName: "MISS"
  }]),
  CommitFileMode = proto3.makeEnum("git_forge.v1.CommitFileMode", [{
    no: 0,
    name: "COMMIT_FILE_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMMIT_FILE_MODE_REGULAR",
    localName: "REGULAR"
  }, {
    no: 2,
    name: "COMMIT_FILE_MODE_EXECUTABLE",
    localName: "EXECUTABLE"
  }, {
    no: 3,
    name: "COMMIT_FILE_MODE_SYMLINK",
    localName: "SYMLINK"
  }]),
  GrepPriority = proto3.makeEnum("git_forge.v1.GrepPriority", [{
    no: 0,
    name: "GREP_PRIORITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GREP_PRIORITY_INTERACTIVE",
    localName: "INTERACTIVE"
  }, {
    no: 2,
    name: "GREP_PRIORITY_BACKGROUND",
    localName: "BACKGROUND"
  }]),
  GrepLineKind = proto3.makeEnum("git_forge.v1.GrepLineKind", [{
    no: 0,
    name: "GREP_LINE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GREP_LINE_KIND_MATCH",
    localName: "MATCH"
  }, {
    no: 2,
    name: "GREP_LINE_KIND_CONTEXT",
    localName: "CONTEXT"
  }]),
  GeneratedAttributesRevision = proto3.makeEnum("git_forge.v1.GeneratedAttributesRevision", [{
    no: 0,
    name: "GENERATED_ATTRIBUTES_REVISION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 3,
    name: "GENERATED_ATTRIBUTES_REVISION_OFF",
    localName: "OFF"
  }, {
    no: 1,
    name: "GENERATED_ATTRIBUTES_REVISION_MERGE_BASE",
    localName: "MERGE_BASE"
  }, {
    no: 2,
    name: "GENERATED_ATTRIBUTES_REVISION_HEAD",
    localName: "HEAD"
  }]),
  FileMode = proto3.makeEnum("git_forge.v1.FileMode", [{
    no: 0,
    name: "FILE_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FILE_MODE_REGULAR",
    localName: "REGULAR"
  }, {
    no: 2,
    name: "FILE_MODE_EXECUTABLE",
    localName: "EXECUTABLE"
  }, {
    no: 3,
    name: "FILE_MODE_SYMLINK",
    localName: "SYMLINK"
  }, {
    no: 4,
    name: "FILE_MODE_GITLINK",
    localName: "GITLINK"
  }]),
  ChangeKind = proto3.makeEnum("git_forge.v1.ChangeKind", [{
    no: 0,
    name: "CHANGE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHANGE_KIND_ADDED",
    localName: "ADDED"
  }, {
    no: 2,
    name: "CHANGE_KIND_DELETED",
    localName: "DELETED"
  }, {
    no: 3,
    name: "CHANGE_KIND_MODIFIED",
    localName: "MODIFIED"
  }, {
    no: 4,
    name: "CHANGE_KIND_RENAMED",
    localName: "RENAMED"
  }, {
    no: 5,
    name: "CHANGE_KIND_COPIED",
    localName: "COPIED"
  }]),
  ListRefsFilter = proto3.makeEnum("git_forge.v1.ListRefsFilter", [{
    no: 0,
    name: "LIST_REFS_FILTER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LIST_REFS_FILTER_ALL",
    localName: "ALL"
  }, {
    no: 2,
    name: "LIST_REFS_FILTER_BRANCHES",
    localName: "BRANCHES"
  }, {
    no: 3,
    name: "LIST_REFS_FILTER_TAGS",
    localName: "TAGS"
  }]),
  GetCommitResponse = proto3.makeMessageType("git_forge.v1.GetCommitResponse", () => [{
    no: 1,
    name: "commit",
    kind: "message",
    T: Commit2
  }]),
  GetBlobResponse = proto3.makeMessageType("git_forge.v1.GetBlobResponse", () => [{
    no: 1,
    name: "blob",
    kind: "message",
    T: FileContent
  }]),
  GetTagResponse = proto3.makeMessageType("git_forge.v1.GetTagResponse", () => [{
    no: 1,
    name: "tag",
    kind: "message",
    T: Tag
  }]),
  GetTreeResponse = proto3.makeMessageType("git_forge.v1.GetTreeResponse", () => [{
    no: 1,
    name: "tree",
    kind: "message",
    T: Tree
  }]),
  Tree = proto3.makeMessageType("git_forge.v1.Tree", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tree",
    kind: "message",
    T: TreeEntry,
    repeated: !0
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  TreeEntry = proto3.makeMessageType("git_forge.v1.TreeEntry", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "size",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  Tag = proto3.makeMessageType("git_forge.v1.Tag", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "tagger",
    kind: "message",
    T: Signature
  }, {
    no: 5,
    name: "object_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "object_type",
    kind: "scalar",
    T: 9
  }]),
  ListCommitsResponse = proto3.makeMessageType("git_forge.v1.ListCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Commit2,
    repeated: !0
  }, {
    no: 2,
    name: "next_page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "next_scan_offset",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  LookupCommitsResponse = proto3.makeMessageType("git_forge.v1.LookupCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Commit2,
    repeated: !0
  }, {
    no: 2,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  CommitActivityDay = proto3.makeMessageType("git_forge.v1.CommitActivityDay", () => [{
    no: 1,
    name: "day_start",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "commits",
    kind: "scalar",
    T: 13
  }]),
  CommitActivityWeek = proto3.makeMessageType("git_forge.v1.CommitActivityWeek", () => [{
    no: 1,
    name: "week_start",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "commits",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "additions",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "deletions",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "line_stats_partial_commits",
    kind: "scalar",
    T: 13
  }]),
  CommitActivityContributor = proto3.makeMessageType("git_forge.v1.CommitActivityContributor", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "commits",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "weeks",
    kind: "message",
    T: CommitActivityWeek,
    repeated: !0
  }, {
    no: 5,
    name: "additions",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "deletions",
    kind: "scalar",
    T: 4
  }, {
    no: 7,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "days",
    kind: "message",
    T: CommitActivityDay,
    repeated: !0
  }]),
  GetCommitActivityResponse = proto3.makeMessageType("git_forge.v1.GetCommitActivityResponse", () => [{
    no: 1,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "weeks",
    kind: "message",
    T: CommitActivityWeek,
    repeated: !0
  }, {
    no: 3,
    name: "contributors",
    kind: "message",
    T: CommitActivityContributor,
    repeated: !0
  }, {
    no: 4,
    name: "total_commits",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "total_contributors",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "line_stats",
    kind: "enum",
    T: proto3.getEnumType(CommitActivityLineStats)
  }, {
    no: 8,
    name: "line_stats_partial_commits",
    kind: "scalar",
    T: 13
  }, {
    no: 9,
    name: "base_is_ancestor",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "days_included",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "root_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  ListCommitsInRangeResponse = proto3.makeMessageType("git_forge.v1.ListCommitsInRangeResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Commit2,
    repeated: !0
  }, {
    no: 2,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "merge_base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  CompareCommitsResponse = proto3.makeMessageType("git_forge.v1.CompareCommitsResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(CompareCommitsStatus)
  }, {
    no: 2,
    name: "ahead_by",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "behind_by",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "merge_base_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  CanMergeResponse = proto3.makeMessageType("git_forge.v1.CanMergeResponse", () => [{
    no: 1,
    name: "can_merge_without_conflicts",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "merged_tree_sha",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 3,
    name: "conflicted_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "rename_mode",
    kind: "enum",
    T: proto3.getEnumType(MergeRenameMode)
  }, {
    no: 5,
    name: "cache_only_outcome",
    kind: "enum",
    T: proto3.getEnumType(CanMergeCacheOnlyOutcome)
  }]),
  CommitFileUpsert = proto3.makeMessageType("git_forge.v1.CommitFileUpsert", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(CommitFileMode)
  }]),
  CommitFileDelete = proto3.makeMessageType("git_forge.v1.CommitFileDelete", []),
  CommitFileOperation = proto3.makeMessageType("git_forge.v1.CommitFileOperation", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upsert",
    kind: "message",
    T: CommitFileUpsert,
    oneof: "operation"
  }, {
    no: 3,
    name: "delete",
    kind: "message",
    T: CommitFileDelete,
    oneof: "operation"
  }]),
  Commit2 = proto3.makeMessageType("git_forge.v1.Commit", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "author",
    kind: "message",
    T: Signature
  }, {
    no: 4,
    name: "committer",
    kind: "message",
    T: Signature
  }, {
    no: 5,
    name: "parent_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "tree_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "change_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Signature = proto3.makeMessageType("git_forge.v1.Signature", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "timestamp",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "timezone_offset",
    kind: "scalar",
    T: 5
  }]),
  PathIdentifier = proto3.makeMessageType("git_forge.v1.PathIdentifier", () => [{
    no: 1,
    name: "revision",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  FileContent = proto3.makeMessageType("git_forge.v1.FileContent", () => [{
    no: 1,
    name: "size",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "encoding",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  DirectoryContent = proto3.makeMessageType("git_forge.v1.DirectoryContent", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: RepoContentEntry,
    repeated: !0
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  ResolveRefPathResponse = proto3.makeMessageType("git_forge.v1.ResolveRefPathResponse", () => [{
    no: 1,
    name: "path_identifier",
    kind: "message",
    T: PathIdentifier
  }, {
    no: 2,
    name: "resolved_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  GetRepoContentResponse = proto3.makeMessageType("git_forge.v1.GetRepoContentResponse", () => [{
    no: 1,
    name: "file_content",
    kind: "message",
    T: FileContent,
    oneof: "content"
  }, {
    no: 2,
    name: "directory_content",
    kind: "message",
    T: DirectoryContent,
    oneof: "content"
  }, {
    no: 3,
    name: "path_identifier",
    kind: "message",
    T: PathIdentifier
  }, {
    no: 4,
    name: "resolved_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  BatchRepoContentResult = proto3.makeMessageType("git_forge.v1.BatchRepoContentResult", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "found",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "file_content",
    kind: "message",
    T: FileContent,
    oneof: "content"
  }, {
    no: 4,
    name: "directory_content",
    kind: "message",
    T: DirectoryContent,
    oneof: "content"
  }]),
  BatchGetRepoContentResponse = proto3.makeMessageType("git_forge.v1.BatchGetRepoContentResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: BatchRepoContentResult,
    repeated: !0
  }, {
    no: 2,
    name: "resolved_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  RepoContentDetails = proto3.makeMessageType("git_forge.v1.RepoContentDetails", () => [{
    no: 1,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 3,
    name: "is_binary",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "too_large_to_introspect",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  GetRepoContentDetailsResponse = proto3.makeMessageType("git_forge.v1.GetRepoContentDetailsResponse", () => [{
    no: 1,
    name: "details",
    kind: "message",
    T: RepoContentDetails,
    opt: !0
  }, {
    no: 2,
    name: "path_identifier",
    kind: "message",
    T: PathIdentifier
  }, {
    no: 3,
    name: "resolved_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  GetFileHistoryResponse = proto3.makeMessageType("git_forge.v1.GetFileHistoryResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: ShortCommit,
    repeated: !0
  }]),
  FileHistoryCommitEntry = proto3.makeMessageType("git_forge.v1.FileHistoryCommitEntry", () => [{
    no: 1,
    name: "commit",
    kind: "message",
    T: ShortCommit
  }, {
    no: 2,
    name: "diff_base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "path_stats",
    kind: "message",
    T: FileStats,
    opt: !0
  }, {
    no: 9,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "renamed_from_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "rename_not_checked",
    kind: "scalar",
    T: 8
  }]),
  GetFileHistoryPageWithDiffStatsResponse = proto3.makeMessageType("git_forge.v1.GetFileHistoryPageWithDiffStatsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: FileHistoryCommitEntry,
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
  }]),
  BlameLineRange = proto3.makeMessageType("git_forge.v1.BlameLineRange", () => [{
    no: 1,
    name: "commit_sha",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "start_in_blamed_file",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "len",
    kind: "scalar",
    T: 13
  }]),
  BlameChunk = proto3.makeMessageType("git_forge.v1.BlameChunk", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: ShortCommit,
    repeated: !0
  }, {
    no: 2,
    name: "line_ranges",
    kind: "message",
    T: BlameLineRange,
    repeated: !0
  }]),
  TreeEntryBlame = proto3.makeMessageType("git_forge.v1.TreeEntryBlame", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_commit",
    kind: "message",
    T: ShortCommit
  }]),
  GetTreeBlameResponse = proto3.makeMessageType("git_forge.v1.GetTreeBlameResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: TreeEntryBlame,
    repeated: !0
  }]),
  GetFuzzyPathsResponse = proto3.makeMessageType("git_forge.v1.GetFuzzyPathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  ListTreePathsResponse = proto3.makeMessageType("git_forge.v1.ListTreePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  GrepSearchOptions = proto3.makeMessageType("git_forge.v1.GrepSearchOptions", () => [{
    no: 1,
    name: "literal",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "case_insensitive",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "whole_word",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "context_before",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "context_after",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "max_lines",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 7,
    name: "filter_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "includes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "excludes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrepSubmatch = proto3.makeMessageType("git_forge.v1.GrepSubmatch", () => [{
    no: 1,
    name: "start",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "end",
    kind: "scalar",
    T: 13
  }]),
  GrepMatch = proto3.makeMessageType("git_forge.v1.GrepMatch", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "line_number",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "absolute_offset",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "submatches",
    kind: "message",
    T: GrepSubmatch,
    repeated: !0
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(GrepLineKind)
  }]),
  GrepRepoChunk = proto3.makeMessageType("git_forge.v1.GrepRepoChunk", () => [{
    no: 1,
    name: "matches",
    kind: "message",
    T: GrepMatch,
    repeated: !0
  }, {
    no: 2,
    name: "limit_hit",
    kind: "scalar",
    T: 8
  }]),
  ShortCommit = proto3.makeMessageType("git_forge.v1.ShortCommit", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "author_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "author_email",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "timestamp",
    kind: "scalar",
    T: 3
  }]),
  RepoContentEntry = proto3.makeMessageType("git_forge.v1.RepoContentEntry", () => [{
    no: 1,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "size",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  PullRequestDiffChunk = proto3.makeMessageType("git_forge.v1.PullRequestDiffChunk", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: DiffHeader,
    opt: !0
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: DiffEntry,
    repeated: !0
  }]),
  CommitDiffHeader = proto3.makeMessageType("git_forge.v1.CommitDiffHeader", () => [{
    no: 1,
    name: "commit",
    kind: "message",
    T: Commit2
  }, {
    no: 2,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "stats",
    kind: "message",
    T: CommitDiffStats
  }, {
    no: 5,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "next_page_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "entries",
    kind: "message",
    T: DiffEntry,
    repeated: !0
  }]),
  CommitDiffChunk = proto3.makeMessageType("git_forge.v1.CommitDiffChunk", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: CommitDiffHeader,
    opt: !0
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: DiffEntry,
    repeated: !0
  }]),
  CommitDiff2Header = proto3.makeMessageType("git_forge.v1.CommitDiff2Header", () => [{
    no: 1,
    name: "commit",
    kind: "message",
    T: Commit2
  }, {
    no: 2,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: DiffEntry,
    repeated: !0
  }]),
  CommitDiff2Entry = proto3.makeMessageType("git_forge.v1.CommitDiff2Entry", () => [{
    no: 1,
    name: "header_index",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: FileStats
  }, {
    no: 3,
    name: "patch",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CommitDiff2Chunk = proto3.makeMessageType("git_forge.v1.CommitDiff2Chunk", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: CommitDiff2Header,
    opt: !0
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: CommitDiff2Entry,
    repeated: !0
  }, {
    no: 3,
    name: "trailer",
    kind: "message",
    T: CommitDiffStats,
    opt: !0
  }]),
  GetCommitChangedPathsResponse = proto3.makeMessageType("git_forge.v1.GetCommitChangedPathsResponse", () => [{
    no: 1,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: DiffEntry,
    repeated: !0
  }]),
  GetCommitDiffStatsResponse = proto3.makeMessageType("git_forge.v1.GetCommitDiffStatsResponse", () => [{
    no: 1,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: CommitDiffStats
  }]),
  DiffHeader = proto3.makeMessageType("git_forge.v1.DiffHeader", () => [{
    no: 1,
    name: "merge_base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "next_page_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "entries",
    kind: "message",
    T: DiffEntry,
    repeated: !0
  }]),
  FileStats = proto3.makeMessageType("git_forge.v1.FileStats", () => [{
    no: 1,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "deletions",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "is_binary",
    kind: "scalar",
    T: 8
  }]),
  DiffEntry = proto3.makeMessageType("git_forge.v1.DiffEntry", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "old_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "change_kind",
    kind: "enum",
    T: proto3.getEnumType(ChangeKind)
  }, {
    no: 4,
    name: "old_mode",
    kind: "enum",
    T: proto3.getEnumType(FileMode),
    opt: !0
  }, {
    no: 5,
    name: "new_mode",
    kind: "enum",
    T: proto3.getEnumType(FileMode),
    opt: !0
  }, {
    no: 6,
    name: "old_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "new_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "stats",
    kind: "message",
    T: FileStats,
    opt: !0
  }, {
    no: 9,
    name: "patch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "is_generated",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "linguist_generated_attribute",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CommitDiffStats = proto3.makeMessageType("git_forge.v1.CommitDiffStats", () => [{
    no: 1,
    name: "files_changed",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "deletions",
    kind: "scalar",
    T: 5
  }]),
  RefInfo = proto3.makeMessageType("git_forge.v1.RefInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "object_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "object_type",
    kind: "scalar",
    T: 9
  }]),
  ListRefsResponse = proto3.makeMessageType("git_forge.v1.ListRefsResponse", () => [{
    no: 1,
    name: "refs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "ref_infos",
    kind: "message",
    T: RefInfo,
    repeated: !0
  }, {
    no: 5,
    name: "next_page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SearchRefsResponse = proto3.makeMessageType("git_forge.v1.SearchRefsResponse", () => [{
    no: 1,
    name: "ref_infos",
    kind: "message",
    T: RefInfo,
    repeated: !0
  }, {
    no: 2,
    name: "exact_match",
    kind: "scalar",
    T: 8
  }]),
  GithubCodeownersFileStatus = proto3.makeEnum("origin.v1.GithubCodeownersFileStatus", [{
    no: 0,
    name: "GITHUB_CODEOWNERS_FILE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GITHUB_CODEOWNERS_FILE_STATUS_FOUND",
    localName: "FOUND"
  }, {
    no: 2,
    name: "GITHUB_CODEOWNERS_FILE_STATUS_MISSING",
    localName: "MISSING"
  }, {
    no: 3,
    name: "GITHUB_CODEOWNERS_FILE_STATUS_TOO_LARGE",
    localName: "TOO_LARGE"
  }, {
    no: 4,
    name: "GITHUB_CODEOWNERS_FILE_STATUS_NOT_SERVED",
    localName: "NOT_SERVED"
  }, {
    no: 5,
    name: "GITHUB_CODEOWNERS_FILE_STATUS_TOO_COMPLEX",
    localName: "TOO_COMPLEX"
  }]),
  GithubCodeownerViewerMatch = proto3.makeEnum("origin.v1.GithubCodeownerViewerMatch", [{
    no: 0,
    name: "GITHUB_CODEOWNER_VIEWER_MATCH_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GITHUB_CODEOWNER_VIEWER_MATCH_MATCH",
    localName: "MATCH"
  }, {
    no: 2,
    name: "GITHUB_CODEOWNER_VIEWER_MATCH_NO_MATCH",
    localName: "NO_MATCH"
  }, {
    no: 3,
    name: "GITHUB_CODEOWNER_VIEWER_MATCH_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  GithubCodeownersViewerMembershipUnknownReason = proto3.makeEnum("origin.v1.GithubCodeownersViewerMembershipUnknownReason", [{
    no: 0,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_LOOKUP_DISABLED",
    localName: "LOOKUP_DISABLED"
  }, {
    no: 2,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_NOT_A_USER",
    localName: "NOT_A_USER"
  }, {
    no: 3,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_NO_LINKED_GITHUB_LOGIN",
    localName: "NO_LINKED_GITHUB_LOGIN"
  }, {
    no: 4,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_ORGANIZATION_NOT_SYNCED",
    localName: "ORGANIZATION_NOT_SYNCED"
  }, {
    no: 5,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_GITHUB_ENTERPRISE_UNSUPPORTED",
    localName: "GITHUB_ENTERPRISE_UNSUPPORTED"
  }, {
    no: 6,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_CACHE_UNAVAILABLE",
    localName: "CACHE_UNAVAILABLE"
  }, {
    no: 7,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_TOO_MANY_OWNERS",
    localName: "TOO_MANY_OWNERS"
  }, {
    no: 8,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_CACHE_CONTRACT_ERROR",
    localName: "CACHE_CONTRACT_ERROR"
  }, {
    no: 9,
    name: "GITHUB_CODEOWNERS_VIEWER_MEMBERSHIP_UNKNOWN_REASON_REPOSITORY_OWNER_UNRESOLVED",
    localName: "REPOSITORY_OWNER_UNRESOLVED"
  }]),
  ResolveRepoPathClientRequest = proto3.makeMessageType("origin.v1.ResolveRepoPathClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ref_path",
    kind: "scalar",
    T: 9
  }]),
  GetRepoContentClientRequest = proto3.makeMessageType("origin.v1.GetRepoContentClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ref_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "max_file_size",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  MintRawRepoFileLinkClientRequest = proto3.makeMessageType("origin.v1.MintRawRepoFileLinkClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ref_path",
    kind: "scalar",
    T: 9
  }]),
  MintRawRepoFileLinkClientResponse = proto3.makeMessageType("origin.v1.MintRawRepoFileLinkClientResponse", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path_identifier",
    kind: "message",
    T: PathIdentifier
  }, {
    no: 3,
    name: "raw_origin",
    kind: "scalar",
    T: 9
  }]),
  GetRepoTarballClientRequest = proto3.makeMessageType("origin.v1.GetRepoTarballClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  GetRepoTarballClientResponse = proto3.makeMessageType("origin.v1.GetRepoTarballClientResponse", () => [{
    no: 1,
    name: "download_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "filename",
    kind: "scalar",
    T: 9
  }]),
  GetRepoContentAtShaClientRequest = proto3.makeMessageType("origin.v1.GetRepoContentAtShaClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "path_identifier",
    kind: "message",
    T: PathIdentifier
  }, {
    no: 3,
    name: "max_file_size",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  GetRepoContentDetailsAtShaClientRequest = proto3.makeMessageType("origin.v1.GetRepoContentDetailsAtShaClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "path_identifier",
    kind: "message",
    T: PathIdentifier
  }]),
  BatchGetRepoContentAtShaClientRequest = proto3.makeMessageType("origin.v1.BatchGetRepoContentAtShaClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "revision",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "max_file_size",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  GetRepoCodeownersClientRequest = proto3.makeMessageType("origin.v1.GetRepoCodeownersClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "base_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CodeownersOwners = proto3.makeMessageType("origin.v1.CodeownersOwners", () => [{
    no: 1,
    name: "owners",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetRepoCodeownersResponse = proto3.makeMessageType("origin.v1.GetRepoCodeownersResponse", () => [{
    no: 1,
    name: "codeowners_by_path",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: CodeownersOwners
    }
  }]),
  GetGithubRepoCodeownersClientRequest = proto3.makeMessageType("origin.v1.GetGithubRepoCodeownersClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetGithubRepoCodeownersResponse = proto3.makeMessageType("origin.v1.GetGithubRepoCodeownersResponse", () => [{
    no: 1,
    name: "codeowners_by_path",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: CodeownersOwners
    }
  }, {
    no: 2,
    name: "file_status",
    kind: "enum",
    T: proto3.getEnumType(GithubCodeownersFileStatus)
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "viewer_match_by_owner",
    kind: "map",
    K: 9,
    V: {
      kind: "enum",
      T: proto3.getEnumType(GithubCodeownerViewerMatch)
    }
  }, {
    no: 5,
    name: "viewer_membership_known",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "viewer_membership_unknown_reason",
    kind: "enum",
    T: proto3.getEnumType(GithubCodeownersViewerMembershipUnknownReason)
  }])