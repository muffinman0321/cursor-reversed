B3l = L({
    "git_operations_pb.js"() {
      "use strict";

      E(), hr(), j$(), pQt(), HTg = x.makeEnum("origin.v1.GithubCodeownersFileStatus", [{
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
      }]), WTg = x.makeEnum("origin.v1.GithubCodeownerViewerMatch", [{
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
      }]), GTg = x.makeEnum("origin.v1.GithubCodeownersViewerMembershipUnknownReason", [{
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
      }]), qTg = x.makeMessageType("origin.v1.ResolveRepoPathClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "ref_path",
        kind: "scalar",
        T: 9
      }]), zTg = x.makeMessageType("origin.v1.GetRepoContentClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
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
      }]), VTg = x.makeMessageType("origin.v1.MintRawRepoFileLinkClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "ref_path",
        kind: "scalar",
        T: 9
      }]), KTg = x.makeMessageType("origin.v1.MintRawRepoFileLinkClientResponse", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path_identifier",
        kind: "message",
        T: dQt
      }, {
        no: 3,
        name: "raw_origin",
        kind: "scalar",
        T: 9
      }]), YTg = x.makeMessageType("origin.v1.GetRepoTarballClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
      }]), XTg = x.makeMessageType("origin.v1.GetRepoTarballClientResponse", () => [{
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
      }]), QTg = x.makeMessageType("origin.v1.GetRepoContentAtShaClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "path_identifier",
        kind: "message",
        T: dQt
      }, {
        no: 3,
        name: "max_file_size",
        kind: "scalar",
        T: 4,
        opt: !0
      }]), ZTg = x.makeMessageType("origin.v1.GetRepoContentDetailsAtShaClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "path_identifier",
        kind: "message",
        T: dQt
      }]), JTg = x.makeMessageType("origin.v1.BatchGetRepoContentAtShaClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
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
      }]), eEg = x.makeMessageType("origin.v1.GetRepoCodeownersClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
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
      }]), L3l = x.makeMessageType("origin.v1.CodeownersOwners", () => [{
        no: 1,
        name: "owners",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), tEg = x.makeMessageType("origin.v1.GetRepoCodeownersResponse", () => [{
        no: 1,
        name: "codeowners_by_path",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: L3l
        }
      }]), nEg = x.makeMessageType("origin.v1.GetGithubRepoCodeownersClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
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
      }]), iEg = x.makeMessageType("origin.v1.GetGithubRepoCodeownersResponse", () => [{
        no: 1,
        name: "codeowners_by_path",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: L3l
        }
      }, {
        no: 2,
        name: "file_status",
        kind: "enum",
        T: x.getEnumType(HTg)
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
          T: x.getEnumType(WTg)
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
        T: x.getEnumType(GTg)
      }]), rEg = x.makeMessageType("origin.v1.GetCommitClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }]), sEg = x.makeMessageType("origin.v1.GetBlobClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "blob_sha",
        kind: "scalar",
        T: 9
      }]), oEg = x.makeMessageType("origin.v1.GetTagClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "tag_sha",
        kind: "scalar",
        T: 9
      }]), aEg = x.makeMessageType("origin.v1.GetTreeClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "tree_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "recursive",
        kind: "scalar",
        T: 8
      }]), lEg = x.makeMessageType("origin.v1.ListCommitsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "revision",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "page",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "per_page",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "author_emails",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "committer_emails",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 7,
        name: "scan_offset",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 8,
        name: "since_timestamp",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 9,
        name: "until_timestamp",
        kind: "scalar",
        T: 3,
        opt: !0
      }]), cEg = x.makeMessageType("origin.v1.GetFileHistoryClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "start_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "max_commits",
        kind: "scalar",
        T: 13
      }]), uEg = x.makeMessageType("origin.v1.GetFileHistoryPageClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "start_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "page_size",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "next_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), dEg = x.makeMessageType("origin.v1.GetFileHistoryPageResponse", () => [{
        no: 1,
        name: "commits",
        kind: "message",
        T: i3n,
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
      }]), hEg = x.makeMessageType("origin.v1.GetFileHistoryPageWithDiffStatsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "start_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "page_size",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "next_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), pEg = x.makeMessageType("origin.v1.GetBlameClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "start_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9
      }]), mEg = x.makeMessageType("origin.v1.GetTreeBlameClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "start_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9
      }]), fEg = x.makeMessageType("origin.v1.GetFuzzyPathsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "limit",
        kind: "scalar",
        T: 13
      }]), gEg = x.makeMessageType("origin.v1.ListRepoPathsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "revision",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "includes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "excludes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "limit",
        kind: "scalar",
        T: 13
      }]), vEg = x.makeMessageType("origin.v1.GrepRepoClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "revision",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "options",
        kind: "message",
        T: ETg
      }, {
        no: 5,
        name: "max_results",
        kind: "scalar",
        T: 13
      }, {
        no: 6,
        name: "max_total_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 7,
        name: "priority",
        kind: "enum",
        T: x.getEnumType(KCg)
      }]), _Eg = x.makeMessageType("origin.v1.GetPullRequestDiffClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "include_patches",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "include_file_stats",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "page_size",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 7,
        name: "page_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "context_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 9,
        name: "generated_attributes_revision",
        kind: "enum",
        T: x.getEnumType(x3l)
      }]), bEg = x.makeMessageType("origin.v1.GetCommitDiffClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "include_patches",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "page_size",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 7,
        name: "page_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), yEg = x.makeMessageType("origin.v1.GetCommitDiff2ClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "include_patches",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), SEg = x.makeMessageType("origin.v1.GetCommitChangedPathsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), kEg = x.makeMessageType("origin.v1.GetCommitDiffStatsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), O3l = x.makeMessageType("origin.v1.ListRefsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "filter",
        kind: "enum",
        T: x.getEnumType(LSs)
      }, {
        no: 3,
        name: "names_only",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "prefix",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "limit",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 7,
        name: "page_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), wEg = x.makeMessageType("origin.v1.SearchRefsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "filter",
        kind: "enum",
        T: x.getEnumType(LSs)
      }, {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "limit",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), CEg = x.makeMessageType("origin.v1.LookupCommitsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "sha_prefix",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), TEg = x.makeMessageType("origin.v1.GetCommitActivityClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "revision",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "since_timestamp",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "max_contributors",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 5,
        name: "until_timestamp",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 6,
        name: "include_line_stats",
        kind: "scalar",
        T: 8
      }]), EEg = x.makeMessageType("origin.v1.GetCommitActivityClientResponse", () => [{
        no: 1,
        name: "activity",
        kind: "message",
        T: aTg
      }, {
        no: 2,
        name: "users_by_contributor_key",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: IEg
        }
      }, {
        no: 3,
        name: "pending",
        kind: "scalar",
        T: 8
      }]), IEg = x.makeMessageType("origin.v1.CommitActivityContributorUser", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "avatar_url",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "profile_handle",
        kind: "scalar",
        T: 9
      }]), xEg = x.makeMessageType("origin.v1.CanMergeClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "ours",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "theirs",
        kind: "scalar",
        T: 9
      }]), AEg = x.makeMessageType("origin.v1.CompareCommitsClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "base_revision",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_revision",
        kind: "scalar",
        T: 9
      }]), REg = x.makeMessageType("origin.v1.ListCommitsInRangeClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "base_revision",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_revision",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "max_commits",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "oldest_first",
        kind: "scalar",
        T: 8
      }]), F3l = x.makeMessageType("origin.v1.CreateCommitFromFilesClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "branch",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "expected_head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "author",
        kind: "message",
        T: uQt
      }, {
        no: 6,
        name: "committer",
        kind: "message",
        T: uQt,
        opt: !0
      }, {
        no: 7,
        name: "files",
        kind: "message",
        T: P3l,
        repeated: !0
      }]), PEg = x.makeMessageType("origin.v1.CreateCommitFromFilesClientResponse", () => [{
        no: 1,
        name: "commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tree_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "old_head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "reverse_mirror_push_failed",
        kind: "scalar",
        T: 8
      }]), MEg = x.makeMessageType("origin.v1.CollectedFileDiff", () => [{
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
        name: "is_binary",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "patch",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "additions",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "deletions",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "is_generated",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 9,
        name: "old_mode",
        kind: "enum",
        T: x.getEnumType(rNi),
        opt: !0
      }, {
        no: 10,
        name: "new_mode",
        kind: "enum",
        T: x.getEnumType(rNi),
        opt: !0
      }]), DEg = x.makeMessageType("origin.v1.GetCollectedPullRequestDiffRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "include_patches",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "include_file_stats",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "page_size",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 7,
        name: "page_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "change_number",
        kind: "scalar",
        T: 4,
        opt: !0
      }, {
        no: 9,
        name: "version_number",
        kind: "scalar",
        T: 4,
        opt: !0
      }, {
        no: 10,
        name: "context_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 11,
        name: "generated_attributes_revision",
        kind: "enum",
        T: x.getEnumType(x3l)
      }, {
        no: 12,
        name: "project_latest_version_base",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), NEg = x.makeMessageType("origin.v1.GetCollectedPullRequestDiffResponse", () => [{
        no: 1,
        name: "merge_base_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: MEg,
        repeated: !0
      }, {
        no: 4,
        name: "next_page_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "resolved_head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "resolved_base_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "resolved_version_number",
        kind: "scalar",
        T: 4,
        opt: !0
      }]), LEg = x.makeMessageType("origin.v1.FastForwardBranchClientRequest", () => [{
        no: 1,
        name: "identifier",
        kind: "message",
        T: Ic
      }, {
        no: 2,
        name: "branch",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "expected_head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "new_head_sha",
        kind: "scalar",
        T: 9
      }]), OEg = x.makeMessageType("origin.v1.FastForwardBranchClientResponse", () => [{
        no: 1,
        name: "old_head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "unchanged",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "reverse_mirror_push_failed",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  d7,
  sNi = L({
    "actor_with_display_pb.js"() {
      "use strict";

      E(), hr(), d7 = x.makeMessageType("origin.v1.ActorWithDisplay", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "avatar_url",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "performed_via",
        kind: "message",
        T: d7
      }, {
        no: 7,
        name: "profile_handle",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  r3n,
  FEg,
  BEg,
  oNi,
  U3l,
  j3l,
  UEg,
  jEg,
  $Eg,
  HEg,
  $3l,
  tAt,
  WEg,
  GEg,
  H3l,
  bye,
  $ct,
  qEg,
  zEg,
  VEg,
  KEg,
  YEg,
  XEg,
  _v,
  QEg,
  ZEg,
  JEg,
  eIg,
  tIg,
  nIg,
  iIg,
  rIg,
  sIg,
  oIg,
  aIg,
  lIg,
  cIg,
  uIg,
  dIg,
  hIg,
  pIg,
  mIg,
  fIg,
  gIg,
  vIg,
  _Ig,
  bIg,
  yIg,
  SIg,
  ZVe,
  kIg,
  wIg,
  CIg,
  s3n,
  TIg,
  EIg,
  IIg,
  xIg,
  AIg,
  RIg,
  PIg,
  MIg,
  DIg,
  NIg,
  LIg,
  OIg,
  FIg,
  BIg,
  UIg,
  jIg,
  nAt,
  $Ig,
  HIg,
  WIg,
  GIg,
  qIg,
  USs,
  zIg,
  VIg,
  KIg,
  YIg,
  XIg,
  QIg,
  ZIg,
  JIg,
  exg,
  txg,
  jSs,
  $Ss,
  nxg,
  W3l,
  G3l,
  ixg,
  q3l,
  rxg,
  sxg,
  oxg,
  axg,
  lxg,
  cxg,
  uxg,
  dxg,
  hxg,
  HSs,
  WSs,
  pxg,
  mxg,
  fxg,
  gxg,
  vxg,
  _xg,
  bxg,
  yxg,
  Sxg,
  kxg,
  wxg,
  Cxg,
  Txg,
  Exg,
  Ixg,
  xxg,
  Axg,
  z3l,
  Rxg,
  Pxg,
  Mxg,
  Dxg,
  Nxg,
  Lxg,
  V3l,
  Oxg,
  Fxg,
  Bxg,
  K3l,
  Uxg,
  jxg,
  $xg,
  Hxg,
  Wxg,
  Gxg,
  Y3l,
  qxg,
  mQt,
  zxg,
  Vxg,
  Kxg,
  Yxg,
  Xxg,
  Qxg,
  Zxg,
  Jxg,
  eAg,
  tAg,
  nAg,
  iAg,
  rAg,
  X3l,
  sAg,
  oAg,
  aAg,
  lAg,
  cAg,
  uAg,
  dAg,
  hAg,
  pAg,
  mAg,
  fAg,
  gAg,
  vAg,
  _Ag,
  bAg,
  yAg,
  SAg,
  kAg,
  wAg,
  CAg,
  TAg,
  EAg,
  IAg,
  xAg,
  AAg,
  RAg,
  PAg,
  MAg,
  DAg,
  NAg,
  Q3l,
  Z3l,
  LAg,
  OAg,
  J3l,
  eNl,
  FAg,
  BAg,
  UAg,
  jAg,
  GSs,
  qSs,
  $Ag,
  HAg,
  WAg,
  GAg,
  qAg,
  zAg,
  VAg,
  KAg,
  YAg,
  XAg