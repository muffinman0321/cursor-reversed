Y7 = ws.makeMessageType("aiserver.v1.BackgroundComposerDesktopLeaseResponse", () => [{
        no: 1,
        name: "held",
        kind: "scalar",
        T: 8
      }]),
      J7 = ws.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposRequest", () => [{
        no: 1,
        name: "mandatory_repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "optional_repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "skip_cache",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      z7 = ws.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposResponse", () => [{
        no: 1,
        name: "has_access",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "repo_url_statuses",
        kind: "message",
        T: X7,
        repeated: !0
      }, {
        no: 4,
        name: "error_type",
        kind: "enum",
        T: ws.getEnumType(Q2)
      }, {
        no: 5,
        name: "github_redirect_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      X7 = ws.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposResponse.Status", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "has_access",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "GetGithubAccessTokenForReposResponse_Status"
      }),
      Q7 = ws.makeMessageType("aiserver.v1.MakeGithubRequestRequest", () => [{
        no: 1,
        name: "method",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "body_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "github_user_token",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "caller",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "host",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "path_template",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "accept_header",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Z7 = ws.makeMessageType("aiserver.v1.MakeGithubRequestResponse", () => [{
        no: 1,
        name: "status",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "status_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "headers",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 3,
        name: "body",
        kind: "scalar",
        T: 9
      }]),
      eee = ws.makeMessageType("aiserver.v1.GetBackgroundComposerConversationRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exchange_only",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      aee = ws.makeMessageType("aiserver.v1.GetBackgroundComposerConversationResponse", () => [{
        no: 1,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }]),
      nee = ws.makeMessageType("aiserver.v1.GetBackgroundComposerPullRequestRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      tee = ws.makeMessageType("aiserver.v1.GetBackgroundComposerPullRequestResponse", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }]),
      see = ws.makeMessageType("aiserver.v1.CommitBackgroundComposerRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "commit_message",
        kind: "scalar",
        T: 9
      }]),
      oee = ws.makeMessageType("aiserver.v1.CommitBackgroundComposerResponse", () => [{
        no: 1,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }]),
      ree = ws.makeMessageType("aiserver.v1.LiveEgressReapplyResult", () => [{
        no: 1,
        name: "outcome",
        kind: "enum",
        T: ws.getEnumType(iee)
      }]),
      iee = ws.makeEnum("aiserver.v1.LiveEgressReapplyResult.Outcome", [{
        no: 0,
        name: "OUTCOME_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "OUTCOME_APPLIED",
        localName: "APPLIED"
      }, {
        no: 2,
        name: "OUTCOME_NOT_APPLICABLE",
        localName: "NOT_APPLICABLE"
      }, {
        no: 3,
        name: "OUTCOME_STORED_NOT_APPLIED",
        localName: "STORED_NOT_APPLIED"
      }, {
        no: 4,
        name: "OUTCOME_FAILED",
        localName: "FAILED"
      }]),
      mee = ws.makeMessageType("aiserver.v1.SetPersonalEnvironmentJsonRequest", () => [{
        no: 1,
        name: "environment_json",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "write_source",
        kind: "enum",
        T: ws.getEnumType(Z2)
      }, {
        no: 4,
        name: "source_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "environment_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "repo_config",
        kind: "message",
        T: L5,
        opt: !0
      }, {
        no: 7,
        name: "environment_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 8,
        name: "environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "create_only",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "apply_rename",
        kind: "scalar",
        T: 8
      }]),
      dee = ws.makeMessageType("aiserver.v1.SetPersonalEnvironmentJsonResponse", () => [{
        no: 1,
        name: "environment",
        kind: "message",
        T: Iee,
        opt: !0
      }, {
        no: 2,
        name: "live_egress_reapply",
        kind: "message",
        T: ree,
        opt: !0
      }, {
        no: 3,
        name: "created",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      lee = ws.makeMessageType("aiserver.v1.GetPersonalEnvironmentJsonRequest", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }]),
      pee = ws.makeMessageType("aiserver.v1.GetPersonalEnvironmentJsonResponse", () => [{
        no: 1,
        name: "environment_json",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }]),
      cee = ws.makeMessageType("aiserver.v1.GetEnvironmentJsonCandidatesRequest", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
      }]),
      uee = ws.makeMessageType("aiserver.v1.GetEnvironmentJsonCandidatesResponse", () => [{
        no: 1,
        name: "repo_environment_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "personal_environment_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "team_environment_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Tee = ws.makeMessageType("aiserver.v1.ListPersonalEnvironmentsRequest", () => [{
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      _ee = ws.makeMessageType("aiserver.v1.PersonalEnvironment", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "environment_json",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "id",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      gee = ws.makeMessageType("aiserver.v1.ListPersonalEnvironmentsResponse", () => [{
        no: 1,
        name: "environments",
        kind: "message",
        T: _ee,
        repeated: !0
      }]),
      kee = ws.makeMessageType("aiserver.v1.DeletePersonalEnvironmentJsonRequest", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "write_source",
        kind: "enum",
        T: ws.getEnumType(Z2),
        opt: !0
      }]),
      hee = ws.makeMessageType("aiserver.v1.DeletePersonalEnvironmentJsonResponse", []),
      fee = ws.makeMessageType("aiserver.v1.PublishEnvironmentRequest", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "environment_type",
        kind: "enum",
        T: ws.getEnumType(e9)
      }]),
      vee = ws.makeMessageType("aiserver.v1.PublishEnvironmentResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Eee = ws.makeMessageType("aiserver.v1.PublishPersonalEnvironmentRequest", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }]),
      yee = ws.makeMessageType("aiserver.v1.PublishPersonalEnvironmentResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      See = ws.makeMessageType("aiserver.v1.ListTeamEnvironmentsRequest", () => [{
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "existence_only",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Ree = ws.makeMessageType("aiserver.v1.TeamEnvironment", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "environment_json",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "created_by_user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 7,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 8,
        name: "scm_repo_node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "git_enterprise_uuid",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Nee = ws.makeMessageType("aiserver.v1.ListTeamEnvironmentsResponse", () => [{
        no: 1,
        name: "environments",
        kind: "message",
        T: Ree,
        repeated: !0
      }, {
        no: 2,
        name: "has_environments_hidden_by_repo_access",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "has_any_team_environment",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Cee = ws.makeMessageType("aiserver.v1.ListEnvironmentsRequest", () => [{
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "page_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "search_query",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "include_environment_json",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "repository_scope_repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "include_repository_scope_environments",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "include_environments_without_repo_access",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 9,
        name: "filter_repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Iee = ws.makeMessageType("aiserver.v1.LogicalEnvironment", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(a9)
      }, {
        no: 5,
        name: "owning_team",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "owning_user",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "repo_config",
        kind: "message",
        T: L5,
        opt: !0
      }, {
        no: 8,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 9,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 10,
        name: "environment_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "latest_environment_version_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "ineligibility_reason",
        kind: "enum",
        T: ws.getEnumType(n9),
        opt: !0
      }, {
        no: 13,
        name: "ineligible_repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      bee = ws.makeMessageType("aiserver.v1.ListEnvironmentsResponse", () => [{
        no: 1,
        name: "environments",
        kind: "message",
        T: Iee,
        repeated: !0
      }, {
        no: 2,
        name: "dashboard_scope_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "has_more",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "next_page_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      wee = ws.makeMessageType("aiserver.v1.GetEnvironmentRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "include_environment_json",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Aee = ws.makeMessageType("aiserver.v1.GetEnvironmentResponse", () => [{
        no: 1,
        name: "environment",
        kind: "message",
        T: Iee,
        opt: !0
      }]),
      Oee = ws.makeMessageType("aiserver.v1.RenameEnvironmentRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "write_source",
        kind: "enum",
        T: ws.getEnumType(Z2),
        opt: !0
      }]),
      Mee = ws.makeMessageType("aiserver.v1.RenameEnvironmentResponse", []),
      Pee = ws.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }]),
      Dee = ws.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginResponse", () => [{
        no: 1,
        name: "new_environment_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "copied_secret_count",
        kind: "scalar",
        T: 5
      }]),
      Uee = ws.makeMessageType("aiserver.v1.DuplicateEnvironmentRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Fee = ws.makeMessageType("aiserver.v1.DuplicateEnvironmentResponse", () => [{
        no: 1,
        name: "new_environment_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "copied_secret_count",
        kind: "scalar",
        T: 5
      }]),
      Lee = ws.makeMessageType("aiserver.v1.EnvironmentBuildRepoCommit", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "commit_hash_hex",
        kind: "scalar",
        T: 9
      }]),
      xee = ws.makeMessageType("aiserver.v1.EnvironmentBuildRow", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(t9)
      }, {
        no: 4,
        name: "trigger_type",
        kind: "enum",
        T: ws.getEnumType(s9)
      }, {
        no: 5,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(o9)
      }, {
        no: 6,
        name: "failure_type",
        kind: "enum",
        T: ws.getEnumType(r9),
        opt: !0
      }, {
        no: 7,
        name: "environment_version_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 8,
        name: "user_facing_snapshot_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 10,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 11,
        name: "completed_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 12,
        name: "is_draft",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "has_ref_overrides",
        kind: "scalar",
        T: 8
      }, {
        no: 14,
        name: "requested_refs",
        kind: "message",
        T: x5,
        repeated: !0
      }, {
        no: 15,
        name: "repo_commits",
        kind: "message",
        T: Lee,
        repeated: !0
      }, {
        no: 16,
        name: "created_by_display",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 17,
        name: "will_adopt_environment_settings_on_activate",
        kind: "scalar",
        T: 8
      }, {
        no: 18,
        name: "source_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 19,
        name: "failure_code",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 20,
        name: "snapshot_reap_state",
        kind: "enum",
        T: ws.getEnumType(i9)
      }]),
      Gee = ws.makeMessageType("aiserver.v1.EnvironmentBuildsCursor", () => [{
        no: 1,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "build_id",
        kind: "scalar",
        T: 9
      }]),
      Bee = ws.makeMessageType("aiserver.v1.ListEnvironmentBuildsRequest", () => [{
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cursor",
        kind: "message",
        T: Gee,
        opt: !0
      }]),
      qee = ws.makeMessageType("aiserver.v1.ListEnvironmentBuildsResponse", () => [{
        no: 1,
        name: "rows",
        kind: "message",
        T: xee,
        repeated: !0
      }, {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "next_cursor",
        kind: "message",
        T: Gee,
        opt: !0
      }, {
        no: 4,
        name: "latest_boot_build_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Vee = ws.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildRequest", () => [{
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }]),
      Wee = ws.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildResponse", () => [{
        no: 1,
        name: "row",
        kind: "message",
        T: xee,
        opt: !0
      }]),
      Hee = ws.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest", () => [{
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }]),
      $ee = ws.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse", () => [{
        no: 1,
        name: "failure",
        kind: "message",
        T: Kee,
        opt: !0
      }]),
      Kee = ws.makeMessageType("aiserver.v1.PersistentRecurringBuildFailure", () => [{
        no: 1,
        name: "consecutive_failed_count",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "first_failed_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "last_failed_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "latest_failed_build_id",
        kind: "scalar",
        T: 9
      }]),
      jee = ws.makeMessageType("aiserver.v1.GetEnvironmentBuildRequest", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }]),
      Yee = ws.makeMessageType("aiserver.v1.GetEnvironmentBuildResponse", () => [{
        no: 1,
        name: "row",
        kind: "message",
        T: xee
      }]),
      Jee = ws.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigRequest", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }]),
      zee = ws.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigResponse", () => [{
        no: 1,
        name: "environment_version",
        kind: "message",
        T: gae,
        opt: !0
      }]),
      Xee = ws.makeMessageType("aiserver.v1.UpdateEnvironmentBuildRequest", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_draft",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Qee = ws.makeMessageType("aiserver.v1.UpdateEnvironmentBuildResponse", () => [{
        no: 1,
        name: "row",
        kind: "message",
        T: xee
      }]),
      Zee = ws.makeMessageType("aiserver.v1.TriggerEnvironmentBuildRequest", () => [{
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_draft",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "refs",
        kind: "message",
        T: x5,
        repeated: !0
      }]),
      eae = ws.makeMessageType("aiserver.v1.TriggerEnvironmentBuildResponse", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "row",
        kind: "message",
        T: xee
      }]),
      aae = ws.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogRequest", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      nae = ws.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "next_cursor",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(t9)
      }, {
        no: 4,
        name: "log_complete",
        kind: "scalar",
        T: 8
      }]),
      tae = ws.makeMessageType("aiserver.v1.CancelEnvironmentBuildRequest", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
      }]),
      sae = ws.makeMessageType("aiserver.v1.CancelEnvironmentBuildResponse", () => [{
        no: 1,
        name: "row",
        kind: "message",
        T: xee
      }]),
      oae = ws.makeMessageType("aiserver.v1.EnvironmentBuildSettings", () => [{
        no: 1,
        name: "fast_forward_default_branch",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "auto_fast_forward_staleness_hours",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "builds_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      rae = ws.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsRequest", () => [{
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }]),
      iae = ws.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsResponse", () => [{
        no: 1,
        name: "settings",
        kind: "message",
        T: oae
      }]),
      mae = ws.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsRequest", () => [{
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fast_forward_default_branch",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "clear_fast_forward_default_branch",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "builds_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "clear_builds_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "auto_fast_forward_staleness_hours",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "clear_auto_fast_forward_staleness_hours",
        kind: "scalar",
        T: 8
      }]),
      dae = ws.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsResponse", () => [{
        no: 1,
        name: "settings",
        kind: "message",
        T: oae
      }]),
      lae = ws.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5,
        oneof: "owner_id"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "owner_id"
      }, {
        no: 3,
        name: "service_account_id",
        kind: "scalar",
        T: 9,
        oneof: "owner_id"
      }, {
        no: 4,
        name: "repo_config",
        kind: "message",
        T: L5
      }, {
        no: 5,
        name: "write_source",
        kind: "enum",
        T: ws.getEnumType(Z2)
      }, {
        no: 6,
        name: "reuse_policy",
        kind: "enum",
        T: ws.getEnumType(m9)
      }]),
      pae = ws.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse", () => [{
        no: 1,
        name: "environment",
        kind: "message",
        T: Iee
      }, {
        no: 2,
        name: "created",
        kind: "scalar",
        T: 8
      }]),
      cae = ws.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "target_scope",
        kind: "enum",
        T: ws.getEnumType(a9)
      }, {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "repo_config",
        kind: "message",
        T: L5,
        opt: !0
      }]),
      uae = ws.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentResponse", () => [{
        no: 1,
        name: "environment",
        kind: "message",
        T: Iee
      }, {
        no: 2,
        name: "created",
        kind: "scalar",
        T: 8
      }]),
      Tae = ws.makeMessageType("aiserver.v1.RepoConfigSummary", () => [{
        no: 1,
        name: "repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "environment_json_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      _ae = ws.makeMessageType("aiserver.v1.EnvironmentVersionRestoreMetadata", () => [{
        no: 1,
        name: "restored_from_environment_version_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "restored_from_source_kind",
        kind: "enum",
        T: ws.getEnumType(d9)
      }, {
        no: 3,
        name: "restored_from_environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "restored_from_environment_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "restored_from_snapshot_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      gae = ws.makeMessageType("aiserver.v1.EnvironmentVersionSummary", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "source_kind",
        kind: "enum",
        T: ws.getEnumType(d9)
      }, {
        no: 3,
        name: "commit_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "repo_config",
        kind: "message",
        T: Tae,
        opt: !0
      }, {
        no: 6,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 7,
        name: "environment_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "environment_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "snapshot_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "recorded_via",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "update_script",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "environment_json_effectively_empty",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "environment_json_restricted",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      kae = ws.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      hae = ws.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse", () => [{
        no: 1,
        name: "environment_version_history",
        kind: "message",
        T: gae,
        repeated: !0
      }]),
      fae = ws.makeMessageType("aiserver.v1.EnvironmentSetupRunLink", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "snapshot_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      vae = ws.makeMessageType("aiserver.v1.EnvironmentHistoryVersion", () => [{
        no: 1,
        name: "version",
        kind: "message",
        T: gae
      }, {
        no: 2,
        name: "setup_run",
        kind: "message",
        T: fae,
        opt: !0
      }]),
      Eae = ws.makeMessageType("aiserver.v1.EnvironmentHistoryLifecycleEvent", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "event_kind",
        kind: "enum",
        T: ws.getEnumType(l9)
      }, {
        no: 3,
        name: "source_kind",
        kind: "enum",
        T: ws.getEnumType(d9)
      }, {
        no: 4,
        name: "recorded_via",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "version",
        kind: "message",
        T: gae,
        opt: !0
      }, {
        no: 7,
        name: "setup_run",
        kind: "message",
        T: fae,
        opt: !0
      }, {
        no: 8,
        name: "restore_metadata",
        kind: "message",
        T: _ae,
        opt: !0
      }]),
      yae = ws.makeMessageType("aiserver.v1.EnvironmentHistoryObject", () => [{
        no: 1,
        name: "environment",
        kind: "message",
        T: Iee
      }, {
        no: 2,
        name: "versions",
        kind: "message",
        T: vae,
        repeated: !0
      }, {
        no: 3,
        name: "lifecycle_events",
        kind: "message",
        T: Eae,
        repeated: !0
      }]),
      Sae = ws.makeMessageType("aiserver.v1.EnvironmentEffectiveHistoryEvent", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(a9)
      }, {
        no: 4,
        name: "event_kind",
        kind: "enum",
        T: ws.getEnumType(l9)
      }, {
        no: 5,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "version",
        kind: "message",
        T: gae,
        opt: !0
      }, {
        no: 8,
        name: "fallback_version",
        kind: "message",
        T: gae,
        opt: !0
      }, {
        no: 9,
        name: "setup_run",
        kind: "message",
        T: fae,
        opt: !0
      }, {
        no: 10,
        name: "environment_public_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "environment_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "restore_metadata",
        kind: "message",
        T: _ae,
        opt: !0
      }, {
        no: 13,
        name: "recorded_via",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Rae = ws.makeMessageType("aiserver.v1.GetEnvironmentHistoryRequest", () => [{
        no: 1,
        name: "repo_config",
        kind: "message",
        T: L5,
        opt: !0
      }, {
        no: 2,
        name: "environment_public_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "dashboard_scope_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }])