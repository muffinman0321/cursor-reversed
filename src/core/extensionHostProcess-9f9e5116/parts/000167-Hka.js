Hka = t.makeMessageType("aiserver.v1.GetMachineRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mint_desktop_ticket",
    kind: "scalar",
    T: 8
  }]),
  Vka = t.makeMessageType("aiserver.v1.PodReference", () => [{
    no: 1,
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "network_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "cluster",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "exec_daemon_auth_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "pty_auth_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Wka = t.makeMessageType("aiserver.v1.WorkerReference", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "desktop",
    kind: "message",
    T: $ka,
    opt: !0
  }, {
    no: 4,
    name: "cursor_server",
    kind: "message",
    T: Kka,
    opt: !0
  }]),
  Kka = t.makeMessageType("aiserver.v1.WorkerCursorServerCapability", () => [{
    no: 1,
    name: "available",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "unavailable_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $ka = t.makeMessageType("aiserver.v1.WorkerDesktopCapability", () => [{
    no: 1,
    name: "available",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ws_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "session_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "protocol",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "display_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "auth_scheme",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "control_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "unavailable_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zka = t.makeMessageType("aiserver.v1.MachineReference", () => [{
    no: 1,
    name: "pod",
    kind: "message",
    T: Vka,
    oneof: "reference"
  }, {
    no: 2,
    name: "worker",
    kind: "message",
    T: Wka,
    oneof: "reference"
  }]),
  Yka = t.makeMessageType("aiserver.v1.GetMachineResponse", () => [{
    no: 1,
    name: "machine",
    kind: "message",
    T: zka
  }]),
  jka = t.makeMessageType("aiserver.v1.ListWorkspaceFilesRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  Xka = t.makeMessageType("aiserver.v1.ListWorkspaceFilesResponse", () => [{
    no: 1,
    name: "relative_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Jka = t.makeMessageType("aiserver.v1.GetMachineResourceUsageRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "omit_history",
    kind: "scalar",
    T: 8
  }]),
  Qka = t.makeMessageType("aiserver.v1.BackgroundComposerDesktopLeaseRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "enum",
    T: t.getEnumType(Yda)
  }, {
    no: 3,
    name: "surface_id",
    kind: "scalar",
    T: 9
  }]),
  Zka = t.makeMessageType("aiserver.v1.BackgroundComposerDesktopLeaseResponse", () => [{
    no: 1,
    name: "held",
    kind: "scalar",
    T: 8
  }]),
  eva = t.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposRequest", () => [{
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
  nva = t.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposResponse", () => [{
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
    T: ava,
    repeated: !0
  }, {
    no: 4,
    name: "error_type",
    kind: "enum",
    T: t.getEnumType(jda)
  }, {
    no: 5,
    name: "github_redirect_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ava = t.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposResponse.Status", () => [{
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
  tva = t.makeMessageType("aiserver.v1.MakeGithubRequestRequest", () => [{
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
  rva = t.makeMessageType("aiserver.v1.MakeGithubRequestResponse", () => [{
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
  sva = t.makeMessageType("aiserver.v1.GetBackgroundComposerConversationRequest", () => [{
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
  ova = t.makeMessageType("aiserver.v1.GetBackgroundComposerConversationResponse", () => [{
    no: 1,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }]),
  iva = t.makeMessageType("aiserver.v1.GetBackgroundComposerPullRequestRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  lva = t.makeMessageType("aiserver.v1.GetBackgroundComposerPullRequestResponse", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  mva = t.makeMessageType("aiserver.v1.CommitBackgroundComposerRequest", () => [{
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
  cva = t.makeMessageType("aiserver.v1.CommitBackgroundComposerResponse", () => [{
    no: 1,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }]),
  Ore = t.makeMessageType("aiserver.v1.LiveEgressReapplyResult", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(dva)
  }]),
  dva = t.makeEnum("aiserver.v1.LiveEgressReapplyResult.Outcome", [{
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
  uva = t.makeMessageType("aiserver.v1.SetPersonalEnvironmentJsonRequest", () => [{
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
    T: t.getEnumType(wu)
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
    T: ao,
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
  pva = t.makeMessageType("aiserver.v1.SetPersonalEnvironmentJsonResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl,
    opt: !0
  }, {
    no: 2,
    name: "live_egress_reapply",
    kind: "message",
    T: Ore,
    opt: !0
  }, {
    no: 3,
    name: "created",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  _va = t.makeMessageType("aiserver.v1.GetPersonalEnvironmentJsonRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }]),
  Tva = t.makeMessageType("aiserver.v1.GetPersonalEnvironmentJsonResponse", () => [{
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
  gva = t.makeMessageType("aiserver.v1.GetEnvironmentJsonCandidatesRequest", () => [{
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
  kva = t.makeMessageType("aiserver.v1.GetEnvironmentJsonCandidatesResponse", () => [{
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
  vva = t.makeMessageType("aiserver.v1.ListPersonalEnvironmentsRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  hva = t.makeMessageType("aiserver.v1.PersonalEnvironment", () => [{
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
  fva = t.makeMessageType("aiserver.v1.ListPersonalEnvironmentsResponse", () => [{
    no: 1,
    name: "environments",
    kind: "message",
    T: hva,
    repeated: !0
  }]),
  Eva = t.makeMessageType("aiserver.v1.DeletePersonalEnvironmentJsonRequest", () => [{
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
    T: t.getEnumType(wu),
    opt: !0
  }]),
  Rva = t.makeMessageType("aiserver.v1.DeletePersonalEnvironmentJsonResponse", []),
  Sva = t.makeMessageType("aiserver.v1.PublishEnvironmentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "environment_type",
    kind: "enum",
    T: t.getEnumType(Xda)
  }]),
  yva = t.makeMessageType("aiserver.v1.PublishEnvironmentResponse", () => [{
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
  Cva = t.makeMessageType("aiserver.v1.PublishPersonalEnvironmentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }]),
  Iva = t.makeMessageType("aiserver.v1.PublishPersonalEnvironmentResponse", () => [{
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
  Ava = t.makeMessageType("aiserver.v1.ListTeamEnvironmentsRequest", () => [{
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
  Nva = t.makeMessageType("aiserver.v1.TeamEnvironment", () => [{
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
  Mva = t.makeMessageType("aiserver.v1.ListTeamEnvironmentsResponse", () => [{
    no: 1,
    name: "environments",
    kind: "message",
    T: Nva,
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
  Ova = t.makeMessageType("aiserver.v1.ListEnvironmentsRequest", () => [{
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
  cl = t.makeMessageType("aiserver.v1.LogicalEnvironment", () => [{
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
    T: t.getEnumType(TC)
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
    T: ao,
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
    T: t.getEnumType(Jda),
    opt: !0
  }, {
    no: 13,
    name: "ineligible_repo_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Pva = t.makeMessageType("aiserver.v1.ListEnvironmentsResponse", () => [{
    no: 1,
    name: "environments",
    kind: "message",
    T: cl,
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
  bva = t.makeMessageType("aiserver.v1.GetEnvironmentRequest", () => [{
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
  Dva = t.makeMessageType("aiserver.v1.GetEnvironmentResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl,
    opt: !0
  }]),
  Uva = t.makeMessageType("aiserver.v1.RenameEnvironmentRequest", () => [{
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
    T: t.getEnumType(wu),
    opt: !0
  }]),
  wva = t.makeMessageType("aiserver.v1.RenameEnvironmentResponse", []),
  Lva = t.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  Gva = t.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginResponse", () => [{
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
  xva = t.makeMessageType("aiserver.v1.DuplicateEnvironmentRequest", () => [{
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
  Bva = t.makeMessageType("aiserver.v1.DuplicateEnvironmentResponse", () => [{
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
  Fva = t.makeMessageType("aiserver.v1.EnvironmentBuildRepoCommit", () => [{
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
  Lu = t.makeMessageType("aiserver.v1.EnvironmentBuildRow", () => [{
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
    T: t.getEnumType(tre)
  }, {
    no: 4,
    name: "trigger_type",
    kind: "enum",
    T: t.getEnumType(Qda)
  }, {
    no: 5,
    name: "source",
    kind: "enum",
    T: t.getEnumType(Zda)
  }, {
    no: 6,
    name: "failure_type",
    kind: "enum",
    T: t.getEnumType(eua),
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
    T: wL,
    repeated: !0
  }, {
    no: 15,
    name: "repo_commits",
    kind: "message",
    T: Fva,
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
    T: t.getEnumType(nua)
  }]),
  Pre = t.makeMessageType("aiserver.v1.EnvironmentBuildsCursor", () => [{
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
  qva = t.makeMessageType("aiserver.v1.ListEnvironmentBuildsRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor",
    kind: "message",
    T: Pre,
    opt: !0
  }]),
  Hva = t.makeMessageType("aiserver.v1.ListEnvironmentBuildsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: Lu,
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
    T: Pre,
    opt: !0
  }, {
    no: 4,
    name: "latest_boot_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Vva = t.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }]),
  Wva = t.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: Lu,
    opt: !0
  }]),
  Kva = t.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }]),
  $va = t.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse", () => [{
    no: 1,
    name: "failure",
    kind: "message",
    T: zva,
    opt: !0
  }]),
  zva = t.makeMessageType("aiserver.v1.PersistentRecurringBuildFailure", () => [{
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
  Yva = t.makeMessageType("aiserver.v1.GetEnvironmentBuildRequest", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }]),
  jva = t.makeMessageType("aiserver.v1.GetEnvironmentBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: Lu
  }]),
  Xva = t.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigRequest", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }]),
  Jva = t.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigResponse", () => [{
    no: 1,
    name: "environment_version",
    kind: "message",
    T: jm,
    opt: !0
  }]),
  Qva = t.makeMessageType("aiserver.v1.UpdateEnvironmentBuildRequest", () => [{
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
  Zva = t.makeMessageType("aiserver.v1.UpdateEnvironmentBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: Lu
  }]),
  eha = t.makeMessageType("aiserver.v1.TriggerEnvironmentBuildRequest", () => [{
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
    T: wL,
    repeated: !0
  }]),
  nha = t.makeMessageType("aiserver.v1.TriggerEnvironmentBuildResponse", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "row",
    kind: "message",
    T: Lu
  }]),
  aha = t.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogRequest", () => [{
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
  tha = t.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogResponse", () => [{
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
    T: t.getEnumType(tre)
  }, {
    no: 4,
    name: "log_complete",
    kind: "scalar",
    T: 8
  }]),
  rha = t.makeMessageType("aiserver.v1.CancelEnvironmentBuildRequest", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }]),
  sha = t.makeMessageType("aiserver.v1.CancelEnvironmentBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: Lu
  }]),
  bre = t.makeMessageType("aiserver.v1.EnvironmentBuildSettings", () => [{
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
  oha = t.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }]),
  iha = t.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: bre
  }]),
  lha = t.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsRequest", () => [{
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
  mha = t.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: bre
  }]),
  cha = t.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest", () => [{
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
    T: ao
  }, {
    no: 5,
    name: "write_source",
    kind: "enum",
    T: t.getEnumType(wu)
  }, {
    no: 6,
    name: "reuse_policy",
    kind: "enum",
    T: t.getEnumType(aua)
  }]),
  dha = t.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  uha = t.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_scope",
    kind: "enum",
    T: t.getEnumType(TC)
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_config",
    kind: "message",
    T: ao,
    opt: !0
  }]),
  pha = t.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  _ha = t.makeMessageType("aiserver.v1.RepoConfigSummary", () => [{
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
  Dre = t.makeMessageType("aiserver.v1.EnvironmentVersionRestoreMetadata", () => [{
    no: 1,
    name: "restored_from_environment_version_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "restored_from_source_kind",
    kind: "enum",
    T: t.getEnumType(OL)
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
  jm = t.makeMessageType("aiserver.v1.EnvironmentVersionSummary", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_kind",
    kind: "enum",
    T: t.getEnumType(OL)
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
    T: _ha,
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
  Tha = t.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  gha = t.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse", () => [{
    no: 1,
    name: "environment_version_history",
    kind: "message",
    T: jm,
    repeated: !0
  }]),
  GL = t.makeMessageType("aiserver.v1.EnvironmentSetupRunLink", () => [{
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
  kha = t.makeMessageType("aiserver.v1.EnvironmentHistoryVersion", () => [{
    no: 1,
    name: "version",
    kind: "message",
    T: jm
  }, {
    no: 2,
    name: "setup_run",
    kind: "message",
    T: GL,
    opt: !0
  }]),
  vha = t.makeMessageType("aiserver.v1.EnvironmentHistoryLifecycleEvent", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_kind",
    kind: "enum",
    T: t.getEnumType(rre)
  }, {
    no: 3,
    name: "source_kind",
    kind: "enum",
    T: t.getEnumType(OL)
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
    T: jm,
    opt: !0
  }, {
    no: 7,
    name: "setup_run",
    kind: "message",
    T: GL,
    opt: !0
  }, {
    no: 8,
    name: "restore_metadata",
    kind: "message",
    T: Dre,
    opt: !0
  }]),
  hha = t.makeMessageType("aiserver.v1.EnvironmentHistoryObject", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: kha,
    repeated: !0
  }, {
    no: 3,
    name: "lifecycle_events",
    kind: "message",
    T: vha,
    repeated: !0
  }]),
  fha = t.makeMessageType("aiserver.v1.EnvironmentEffectiveHistoryEvent", () => [{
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
    T: t.getEnumType(TC)
  }, {
    no: 4,
    name: "event_kind",
    kind: "enum",
    T: t.getEnumType(rre)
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
    T: jm,
    opt: !0
  }, {
    no: 8,
    name: "fallback_version",
    kind: "message",
    T: jm,
    opt: !0
  }, {
    no: 9,
    name: "setup_run",
    kind: "message",
    T: GL,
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
    T: Dre,
    opt: !0
  }, {
    no: 13,
    name: "recorded_via",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Eha = t.makeMessageType("aiserver.v1.GetEnvironmentHistoryRequest", () => [{
    no: 1,
    name: "repo_config",
    kind: "message",
    T: ao,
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
  }]),
  Rha = t.makeMessageType("aiserver.v1.GetEnvironmentHistoryResponse", () => [{
    no: 1,
    name: "effective_events",
    kind: "message",
    T: fha,
    repeated: !0
  }, {
    no: 2,
    name: "environment_histories",
    kind: "message",
    T: hha,
    repeated: !0
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "dashboard_scope_unavailable",
    kind: "scalar",
    T: 8
  }]),
  Sha = t.makeMessageType("aiserver.v1.DeleteTeamEnvironmentRequest", () => [{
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
    T: t.getEnumType(wu),
    opt: !0
  }]),
  yha = t.makeMessageType("aiserver.v1.DeleteTeamEnvironmentResponse", []),
  Cha = t.makeMessageType("aiserver.v1.RestoreEnvironmentVersionRequest", () => [{
    no: 1,
    name: "environment_version_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_scope",
    kind: "enum",
    T: t.getEnumType(TC)
  }, {
    no: 3,
    name: "target_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "delete_personal_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Iha = t.makeMessageType("aiserver.v1.RestoreEnvironmentVersionResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl,
    opt: !0
  }]),
  Aha = t.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonRequest", () => [{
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
    name: "scm_repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "delete_personal_environment",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "write_source",
    kind: "enum",
    T: t.getEnumType(wu)
  }, {
    no: 7,
    name: "source_bc_id",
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
    name: "repo_config",
    kind: "message",
    T: ao,
    opt: !0
  }, {
    no: 10,
    name: "environment_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 11,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "delete_personal_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "create_only",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "apply_rename",
    kind: "scalar",
    T: 8
  }]),
  Nha = t.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: cl,
    opt: !0
  }, {
    no: 2,
    name: "live_egress_reapply",
    kind: "message",
    T: Ore,
    opt: !0
  }, {
    no: 3,
    name: "created",
    kind: "scalar",
    T: 8,
    opt: !0
  }])