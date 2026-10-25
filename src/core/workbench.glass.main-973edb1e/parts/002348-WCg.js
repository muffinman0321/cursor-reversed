WCg,
  GCg,
  cQt,
  qCg,
  zCg,
  VCg,
  KCg,
  YCg,
  x3l,
  rNi,
  NSs,
  LSs,
  XCg,
  QCg,
  ZCg,
  JCg,
  eTg,
  tTg,
  nTg,
  iTg,
  rTg,
  sTg,
  A3l,
  oTg,
  aTg,
  lTg,
  cTg,
  uTg,
  R3l,
  dTg,
  P3l,
  eAt,
  uQt,
  dQt,
  OSs,
  M3l,
  hTg,
  D3l,
  pTg,
  mTg,
  fTg,
  gTg,
  vTg,
  _Tg,
  bTg,
  yTg,
  STg,
  kTg,
  wTg,
  CTg,
  TTg,
  ETg,
  ITg,
  xTg,
  ATg,
  i3n,
  RTg,
  PTg,
  MTg,
  DTg,
  NTg,
  LTg,
  OTg,
  FTg,
  BTg,
  UTg,
  FSs,
  hQt,
  BSs,
  N3l,
  jTg,
  $Tg,
  pQt = L({
    "rpc_pb.js"() {
      "use strict";

      E(), hr(), WCg = x.makeEnum("git_forge.v1.CommitActivityLineStats", [{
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
      }]), GCg = x.makeEnum("git_forge.v1.CompareCommitsStatus", [{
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
      }]), cQt = x.makeEnum("git_forge.v1.MergeMode", [{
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
      }]), qCg = x.makeEnum("git_forge.v1.MergeRenameMode", [{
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
      }]), zCg = x.makeEnum("git_forge.v1.CanMergeCacheOnlyOutcome", [{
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
      }]), VCg = x.makeEnum("git_forge.v1.CommitFileMode", [{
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
      }]), KCg = x.makeEnum("git_forge.v1.GrepPriority", [{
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
      }]), YCg = x.makeEnum("git_forge.v1.GrepLineKind", [{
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
      }]), x3l = x.makeEnum("git_forge.v1.GeneratedAttributesRevision", [{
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
      }]), rNi = x.makeEnum("git_forge.v1.FileMode", [{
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
      }]), NSs = x.makeEnum("git_forge.v1.ChangeKind", [{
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
      }]), LSs = x.makeEnum("git_forge.v1.ListRefsFilter", [{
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
      }]), XCg = x.makeMessageType("git_forge.v1.GetCommitResponse", () => [{
        no: 1,
        name: "commit",
        kind: "message",
        T: eAt
      }]), QCg = x.makeMessageType("git_forge.v1.GetBlobResponse", () => [{
        no: 1,
        name: "blob",
        kind: "message",
        T: OSs
      }]), ZCg = x.makeMessageType("git_forge.v1.GetTagResponse", () => [{
        no: 1,
        name: "tag",
        kind: "message",
        T: nTg
      }]), JCg = x.makeMessageType("git_forge.v1.GetTreeResponse", () => [{
        no: 1,
        name: "tree",
        kind: "message",
        T: eTg
      }]), eTg = x.makeMessageType("git_forge.v1.Tree", () => [{
        no: 1,
        name: "sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tree",
        kind: "message",
        T: tTg,
        repeated: !0
      }, {
        no: 3,
        name: "truncated",
        kind: "scalar",
        T: 8
      }]), tTg = x.makeMessageType("git_forge.v1.TreeEntry", () => [{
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
      }]), nTg = x.makeMessageType("git_forge.v1.Tag", () => [{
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
        T: uQt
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
      }]), iTg = x.makeMessageType("git_forge.v1.ListCommitsResponse", () => [{
        no: 1,
        name: "commits",
        kind: "message",
        T: eAt,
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
      }]), rTg = x.makeMessageType("git_forge.v1.LookupCommitsResponse", () => [{
        no: 1,
        name: "commits",
        kind: "message",
        T: eAt,
        repeated: !0
      }, {
        no: 2,
        name: "truncated",
        kind: "scalar",
        T: 8
      }]), sTg = x.makeMessageType("git_forge.v1.CommitActivityDay", () => [{
        no: 1,
        name: "day_start",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "commits",
        kind: "scalar",
        T: 13
      }]), A3l = x.makeMessageType("git_forge.v1.CommitActivityWeek", () => [{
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
      }]), oTg = x.makeMessageType("git_forge.v1.CommitActivityContributor", () => [{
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
        T: A3l,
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
        T: sTg,
        repeated: !0
      }]), aTg = x.makeMessageType("git_forge.v1.GetCommitActivityResponse", () => [{
        no: 1,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "weeks",
        kind: "message",
        T: A3l,
        repeated: !0
      }, {
        no: 3,
        name: "contributors",
        kind: "message",
        T: oTg,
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
        T: x.getEnumType(WCg)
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
      }]), lTg = x.makeMessageType("git_forge.v1.ListCommitsInRangeResponse", () => [{
        no: 1,
        name: "commits",
        kind: "message",
        T: eAt,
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
      }]), cTg = x.makeMessageType("git_forge.v1.CompareCommitsResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(GCg)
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
      }]), uTg = x.makeMessageType("git_forge.v1.CanMergeResponse", () => [{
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
        T: x.getEnumType(qCg)
      }, {
        no: 5,
        name: "cache_only_outcome",
        kind: "enum",
        T: x.getEnumType(zCg)
      }]), R3l = x.makeMessageType("git_forge.v1.CommitFileUpsert", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(VCg)
      }]), dTg = x.makeMessageType("git_forge.v1.CommitFileDelete", []), P3l = x.makeMessageType("git_forge.v1.CommitFileOperation", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "upsert",
        kind: "message",
        T: R3l,
        oneof: "operation"
      }, {
        no: 3,
        name: "delete",
        kind: "message",
        T: dTg,
        oneof: "operation"
      }]), eAt = x.makeMessageType("git_forge.v1.Commit", () => [{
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
        T: uQt
      }, {
        no: 4,
        name: "committer",
        kind: "message",
        T: uQt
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
      }]), uQt = x.makeMessageType("git_forge.v1.Signature", () => [{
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
      }]), dQt = x.makeMessageType("git_forge.v1.PathIdentifier", () => [{
        no: 1,
        name: "revision",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }]), OSs = x.makeMessageType("git_forge.v1.FileContent", () => [{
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
      }]), M3l = x.makeMessageType("git_forge.v1.DirectoryContent", () => [{
        no: 1,
        name: "entries",
        kind: "message",
        T: RTg,
        repeated: !0
      }, {
        no: 2,
        name: "sha",
        kind: "scalar",
        T: 9
      }]), hTg = x.makeMessageType("git_forge.v1.ResolveRefPathResponse", () => [{
        no: 1,
        name: "path_identifier",
        kind: "message",
        T: dQt
      }, {
        no: 2,
        name: "resolved_commit_sha",
        kind: "scalar",
        T: 9
      }]), D3l = x.makeMessageType("git_forge.v1.GetRepoContentResponse", () => [{
        no: 1,
        name: "file_content",
        kind: "message",
        T: OSs,
        oneof: "content"
      }, {
        no: 2,
        name: "directory_content",
        kind: "message",
        T: M3l,
        oneof: "content"
      }, {
        no: 3,
        name: "path_identifier",
        kind: "message",
        T: dQt
      }, {
        no: 4,
        name: "resolved_commit_sha",
        kind: "scalar",
        T: 9
      }]), pTg = x.makeMessageType("git_forge.v1.BatchRepoContentResult", () => [{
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
        T: OSs,
        oneof: "content"
      }, {
        no: 4,
        name: "directory_content",
        kind: "message",
        T: M3l,
        oneof: "content"
      }]), mTg = x.makeMessageType("git_forge.v1.BatchGetRepoContentResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: pTg,
        repeated: !0
      }, {
        no: 2,
        name: "resolved_commit_sha",
        kind: "scalar",
        T: 9
      }]), fTg = x.makeMessageType("git_forge.v1.RepoContentDetails", () => [{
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
      }]), gTg = x.makeMessageType("git_forge.v1.GetRepoContentDetailsResponse", () => [{
        no: 1,
        name: "details",
        kind: "message",
        T: fTg,
        opt: !0
      }, {
        no: 2,
        name: "path_identifier",
        kind: "message",
        T: dQt
      }, {
        no: 3,
        name: "resolved_commit_sha",
        kind: "scalar",
        T: 9
      }]), vTg = x.makeMessageType("git_forge.v1.GetFileHistoryResponse", () => [{
        no: 1,
        name: "commits",
        kind: "message",
        T: i3n,
        repeated: !0
      }]), _Tg = x.makeMessageType("git_forge.v1.FileHistoryCommitEntry", () => [{
        no: 1,
        name: "commit",
        kind: "message",
        T: i3n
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
        T: FSs,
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
      }]), bTg = x.makeMessageType("git_forge.v1.GetFileHistoryPageWithDiffStatsResponse", () => [{
        no: 1,
        name: "entries",
        kind: "message",
        T: _Tg,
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
      }]), yTg = x.makeMessageType("git_forge.v1.BlameLineRange", () => [{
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
      }]), STg = x.makeMessageType("git_forge.v1.BlameChunk", () => [{
        no: 1,
        name: "commits",
        kind: "message",
        T: i3n,
        repeated: !0
      }, {
        no: 2,
        name: "line_ranges",
        kind: "message",
        T: yTg,
        repeated: !0
      }]), kTg = x.makeMessageType("git_forge.v1.TreeEntryBlame", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "last_commit",
        kind: "message",
        T: i3n
      }]), wTg = x.makeMessageType("git_forge.v1.GetTreeBlameResponse", () => [{
        no: 1,
        name: "entries",
        kind: "message",
        T: kTg,
        repeated: !0
      }]), CTg = x.makeMessageType("git_forge.v1.GetFuzzyPathsResponse", () => [{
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
      }]), TTg = x.makeMessageType("git_forge.v1.ListTreePathsResponse", () => [{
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
      }]), ETg = x.makeMessageType("git_forge.v1.GrepSearchOptions", () => [{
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
      }]), ITg = x.makeMessageType("git_forge.v1.GrepSubmatch", () => [{
        no: 1,
        name: "start",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "end",
        kind: "scalar",
        T: 13
      }]), xTg = x.makeMessageType("git_forge.v1.GrepMatch", () => [{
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
        T: ITg,
        repeated: !0
      }, {
        no: 6,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(YCg)
      }]), ATg = x.makeMessageType("git_forge.v1.GrepRepoChunk", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: xTg,
        repeated: !0
      }, {
        no: 2,
        name: "limit_hit",
        kind: "scalar",
        T: 8
      }]), i3n = x.makeMessageType("git_forge.v1.ShortCommit", () => [{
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
      }]), RTg = x.makeMessageType("git_forge.v1.RepoContentEntry", () => [{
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
      }]), PTg = x.makeMessageType("git_forge.v1.PullRequestDiffChunk", () => [{
        no: 1,
        name: "header",
        kind: "message",
        T: UTg,
        opt: !0
      }, {
        no: 3,
        name: "entries",
        kind: "message",
        T: hQt,
        repeated: !0
      }]), MTg = x.makeMessageType("git_forge.v1.CommitDiffHeader", () => [{
        no: 1,
        name: "commit",
        kind: "message",
        T: eAt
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
        T: BSs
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
        T: hQt,
        repeated: !0
      }]), DTg = x.makeMessageType("git_forge.v1.CommitDiffChunk", () => [{
        no: 1,
        name: "header",
        kind: "message",
        T: MTg,
        opt: !0
      }, {
        no: 3,
        name: "entries",
        kind: "message",
        T: hQt,
        repeated: !0
      }]), NTg = x.makeMessageType("git_forge.v1.CommitDiff2Header", () => [{
        no: 1,
        name: "commit",
        kind: "message",
        T: eAt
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
        T: hQt,
        repeated: !0
      }]), LTg = x.makeMessageType("git_forge.v1.CommitDiff2Entry", () => [{
        no: 1,
        name: "header_index",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "stats",
        kind: "message",
        T: FSs
      }, {
        no: 3,
        name: "patch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), OTg = x.makeMessageType("git_forge.v1.CommitDiff2Chunk", () => [{
        no: 1,
        name: "header",
        kind: "message",
        T: NTg,
        opt: !0
      }, {
        no: 2,
        name: "entries",
        kind: "message",
        T: LTg,
        repeated: !0
      }, {
        no: 3,
        name: "trailer",
        kind: "message",
        T: BSs,
        opt: !0
      }]), FTg = x.makeMessageType("git_forge.v1.GetCommitChangedPathsResponse", () => [{
        no: 1,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "entries",
        kind: "message",
        T: hQt,
        repeated: !0
      }]), BTg = x.makeMessageType("git_forge.v1.GetCommitDiffStatsResponse", () => [{
        no: 1,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "stats",
        kind: "message",
        T: BSs
      }]), UTg = x.makeMessageType("git_forge.v1.DiffHeader", () => [{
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
        T: hQt,
        repeated: !0
      }]), FSs = x.makeMessageType("git_forge.v1.FileStats", () => [{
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
      }]), hQt = x.makeMessageType("git_forge.v1.DiffEntry", () => [{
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
        T: x.getEnumType(NSs)
      }, {
        no: 4,
        name: "old_mode",
        kind: "enum",
        T: x.getEnumType(rNi),
        opt: !0
      }, {
        no: 5,
        name: "new_mode",
        kind: "enum",
        T: x.getEnumType(rNi),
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
        T: FSs,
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
      }]), BSs = x.makeMessageType("git_forge.v1.CommitDiffStats", () => [{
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
      }]), N3l = x.makeMessageType("git_forge.v1.RefInfo", () => [{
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
      }]), jTg = x.makeMessageType("git_forge.v1.ListRefsResponse", () => [{
        no: 1,
        name: "refs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "ref_infos",
        kind: "message",
        T: N3l,
        repeated: !0
      }, {
        no: 5,
        name: "next_page_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), $Tg = x.makeMessageType("git_forge.v1.SearchRefsResponse", () => [{
        no: 1,
        name: "ref_infos",
        kind: "message",
        T: N3l,
        repeated: !0
      }, {
        no: 2,
        name: "exact_match",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  HTg,
  WTg,
  GTg,
  qTg,
  zTg,
  VTg,
  KTg,
  YTg,
  XTg,
  QTg,
  ZTg,
  JTg,
  eEg,
  L3l,
  tEg,
  nEg,
  iEg,
  rEg,
  sEg,
  oEg,
  aEg,
  lEg,
  cEg,
  uEg,
  dEg,
  hEg,
  pEg,
  mEg,
  fEg,
  gEg,
  vEg,
  _Eg,
  bEg,
  yEg,
  SEg,
  kEg,
  O3l,
  wEg,
  CEg,
  TEg,
  EEg,
  IEg,
  xEg,
  AEg,
  REg,
  F3l,
  PEg,
  MEg,
  DEg,
  NEg,
  LEg,
  OEg