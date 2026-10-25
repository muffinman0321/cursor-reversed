Mha = t.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest", () => [{
    no: 1,
    name: "target",
    kind: "enum",
    T: t.getEnumType(Oha)
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "install_command",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "existing_snapshot_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "scm_repo_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "git_enterprise_uuid",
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
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "egress_config",
    kind: "message",
    T: Pha,
    opt: !0
  }, {
    no: 12,
    name: "start_command",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "environment_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Oha = t.makeEnum("aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target", [{
    no: 0,
    name: "TARGET_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TARGET_PERSONAL",
    localName: "PERSONAL"
  }, {
    no: 2,
    name: "TARGET_TEAM",
    localName: "TEAM"
  }]),
  Pha = t.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(by)
  }, {
    no: 2,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "SnapshotAndSaveEnvironmentRequest_EgressConfig"
  }),
  bha = t.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentResponse", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }]),
  Dha = t.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentRequest", []),
  Uha = t.makeMessageType("aiserver.v1.RepoWithLocalEnvironment", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "last_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  wha = t.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentResponse", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: Uha,
    repeated: !0
  }]),
  Lha = t.makeMessageType("aiserver.v1.MarkBackgroundComposerReadRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  Gha = t.makeMessageType("aiserver.v1.MarkBackgroundComposerReadResponse", []),
  xha = t.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  Bha = t.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadResponse", []),
  Fha = t.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "read_up_to_ms",
    kind: "scalar",
    T: 3
  }]),
  qha = t.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorResponse", []),
  Hha = t.makeMessageType("aiserver.v1.FetchBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_index",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Vha = t.makeMessageType("aiserver.v1.FetchBackgroundComposerResponse", () => [{
    no: 1,
    name: "responses",
    kind: "message",
    T: Cre,
    repeated: !0
  }, {
    no: 2,
    name: "total_responses",
    kind: "scalar",
    T: 5
  }]),
  Wha = t.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_type",
    kind: "enum",
    T: t.getEnumType(Ja),
    opt: !0
  }]),
  Kha = t.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerResponse", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  $ha = t.makeMessageType("aiserver.v1.GetBackgroundComposerNameRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  zha = t.makeMessageType("aiserver.v1.GetBackgroundComposerNameResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  Yha = t.makeMessageType("aiserver.v1.GetBackgroundComposerPromptRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  jha = t.makeMessageType("aiserver.v1.GetBackgroundComposerPromptResponse", () => [{
    no: 1,
    name: "prompt",
    kind: "message",
    T: tn
  }]),
  Xha = t.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  Jha = t.makeMessageType("aiserver.v1.BackgroundComposerArtifact", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "updated_at_unix_ms",
    kind: "scalar",
    T: 3
  }]),
  Qha = t.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsResponse", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: Jha,
    repeated: !0
  }]),
  Zha = t.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  efa = t.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at",
    kind: "scalar",
    T: 9
  }]),
  nfa = t.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  afa = t.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "content_type",
    kind: "scalar",
    T: 9
  }]),
  tfa = t.makeMessageType("aiserver.v1.ReadBinaryFileRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  rfa = t.makeMessageType("aiserver.v1.ReadBinaryFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }]),
  sfa = t.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  ofa = t.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactResponse", () => [{
    no: 1,
    name: "content_chunk",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "total_size",
    kind: "scalar",
    T: 3
  }]),
  xL = t.makeMessageType("aiserver.v1.BackgroundComposerSharedArtifact", () => [{
    no: 1,
    name: "artifact_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source_absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "public_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "share_source",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "revoked_at_ms",
    kind: "scalar",
    T: 3,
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
  }]),
  ifa = t.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  lfa = t.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsResponse", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: xL,
    repeated: !0
  }]),
  mfa = t.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cfa = t.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactResponse", () => [{
    no: 1,
    name: "artifact",
    kind: "message",
    T: xL
  }]),
  dfa = t.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactRequest", () => [{
    no: 1,
    name: "artifact_id",
    kind: "scalar",
    T: 9
  }]),
  ufa = t.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactResponse", () => [{
    no: 1,
    name: "artifact",
    kind: "message",
    T: xL,
    opt: !0
  }]),
  pfa = t.makeMessageType("aiserver.v1.GetPublicBackgroundComposerArtifactRequest", () => [{
    no: 1,
    name: "artifact_id",
    kind: "scalar",
    T: 9
  }]),
  _fa = t.makeMessageType("aiserver.v1.GetPublicBackgroundComposerArtifactResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Ure = t.makeMessageType("aiserver.v1.BackgroundComposerUserEgressPolicy", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Tfa = t.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSubagentSlot", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "template_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "subagent_type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "order",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "execution_mode",
    kind: "enum",
    T: t.getEnumType(tua)
  }]),
  wre = t.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSubagentTemplate", () => [{
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "subagent_type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(rua)
  }, {
    no: 7,
    name: "can_edit",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "can_delete",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "icon_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gfa = t.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSubagentTemplateMutation", () => [{
    no: 1,
    name: "operation",
    kind: "enum",
    T: t.getEnumType(sua)
  }, {
    no: 2,
    name: "template",
    kind: "message",
    T: wre
  }]),
  Lre = t.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSettings", () => [{
    no: 1,
    name: "quick_action_subagent_slots",
    kind: "message",
    T: Tfa,
    repeated: !0
  }, {
    no: 2,
    name: "quick_action_subagent_slots_explicitly_set",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "quick_action_subagent_catalog_version",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 4,
    name: "quick_action_subagent_templates",
    kind: "message",
    T: wre,
    repeated: !0
  }, {
    no: 5,
    name: "quick_action_subagent_template_mutations",
    kind: "message",
    T: gfa,
    repeated: !0
  }]),
  Gre = t.makeMessageType("aiserver.v1.BackgroundComposerDefaultEnvironmentSetting", () => [{
    no: 1,
    name: "repo_config",
    kind: "message",
    T: ao,
    opt: !0
  }, {
    no: 2,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  kfa = t.makeMessageType("aiserver.v1.UpdateBackgroundComposerUserSettingsRequest", () => [{
    no: 1,
    name: "model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "slack_notifications_for_web_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "browser_use_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "auto_create_pr_setting",
    kind: "enum",
    T: t.getEnumType(sre),
    opt: !0
  }, {
    no: 6,
    name: "pr_review_open_destination",
    kind: "enum",
    T: t.getEnumType(Py),
    opt: !0
  }, {
    no: 7,
    name: "github_artifact_posting",
    kind: "enum",
    T: t.getEnumType(Gw),
    opt: !0
  }, {
    no: 8,
    name: "egress_protection_mode",
    kind: "enum",
    T: t.getEnumType(by),
    opt: !0
  }, {
    no: 9,
    name: "egress_policy",
    kind: "message",
    T: Ure,
    opt: !0
  }, {
    no: 10,
    name: "branch_prefix",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "quick_action_settings",
    kind: "message",
    T: Lre,
    opt: !0
  }, {
    no: 12,
    name: "allow_private_workers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "bc_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "default_environment_settings",
    kind: "message",
    T: Gre,
    repeated: !0
  }, {
    no: 16,
    name: "remote_control_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 17,
    name: "pr_review_open_surface",
    kind: "enum",
    T: t.getEnumType(Dee),
    opt: !0
  }, {
    no: 18,
    name: "sidebar_named_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 19,
    name: "sidebar_named_agent_ids_explicitly_set",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 20,
    name: "default_model_selection",
    kind: "message",
    T: jd,
    opt: !0
  }, {
    no: 21,
    name: "ask_question_auto_answer_timeout_minutes",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 22,
    name: "expected_scope",
    kind: "message",
    T: ya
  }]),
  vfa = t.makeMessageType("aiserver.v1.UpdateBackgroundComposerUserSettingsResponse", []),
  hfa = t.makeMessageType("aiserver.v1.GetBackgroundComposerUserSettingsRequest", () => [{
    no: 1,
    name: "expected_scope",
    kind: "message",
    T: ya
  }]),
  ffa = t.makeMessageType("aiserver.v1.GetBackgroundComposerUserSettingsResponse", () => [{
    no: 1,
    name: "model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "slack_notifications_for_web_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "browser_use_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "auto_create_pr_setting",
    kind: "enum",
    T: t.getEnumType(sre),
    opt: !0
  }, {
    no: 6,
    name: "pr_review_open_destination",
    kind: "enum",
    T: t.getEnumType(Py),
    opt: !0
  }, {
    no: 7,
    name: "github_artifact_posting",
    kind: "enum",
    T: t.getEnumType(Gw),
    opt: !0
  }, {
    no: 8,
    name: "egress_protection_mode",
    kind: "enum",
    T: t.getEnumType(by),
    opt: !0
  }, {
    no: 9,
    name: "egress_policy",
    kind: "message",
    T: Ure,
    opt: !0
  }, {
    no: 10,
    name: "branch_prefix",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "quick_action_settings",
    kind: "message",
    T: Lre,
    opt: !0
  }, {
    no: 12,
    name: "allow_private_workers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "default_environment_settings",
    kind: "message",
    T: Gre,
    repeated: !0
  }, {
    no: 15,
    name: "remote_control_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "pr_review_open_surface",
    kind: "enum",
    T: t.getEnumType(Dee),
    opt: !0
  }, {
    no: 17,
    name: "sidebar_named_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 18,
    name: "default_model_selection",
    kind: "message",
    T: jd,
    opt: !0
  }, {
    no: 19,
    name: "ask_question_auto_answer_timeout_minutes",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 22,
    name: "max_multi_repo_environment_repos",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Efa = t.makeMessageType("aiserver.v1.GetRepositoryBranchesRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "query",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "only_user_branches",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Rfa = t.makeMessageType("aiserver.v1.GetRepositoryBranchesResponse", () => [{
    no: 1,
    name: "branches",
    kind: "message",
    T: Sfa,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "page",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "is_empty_repo",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "bootstrap_branch",
    kind: "scalar",
    T: 9
  }]),
  Sfa = t.makeMessageType("aiserver.v1.GetRepositoryBranchesResponse.Branch", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_default",
    kind: "scalar",
    T: 8
  }], {
    localName: "GetRepositoryBranchesResponse_Branch"
  }),
  yfa = t.makeMessageType("aiserver.v1.GetRepositoryDefaultBranchRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Cfa = t.makeMessageType("aiserver.v1.GetRepositoryDefaultBranchResponse", () => [{
    no: 1,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_empty_repo",
    kind: "scalar",
    T: 8
  }]),
  Ifa = t.makeMessageType("aiserver.v1.GetPullRequestMergeStatusRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_behind_count",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Afa = t.makeMessageType("aiserver.v1.GetPullRequestMergeStatusResponse", () => [{
    no: 1,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "is_closed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "mergeable_state",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_draft",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "base_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "behind_by",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "can_update_branch",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "is_auto_merge_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "viewer_can_enable_auto_merge",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Nfa = t.makeMessageType("aiserver.v1.GetDetailedPullRequestStatusRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cache_expiration_seconds",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Mfa = t.makeMessageType("aiserver.v1.PRDeploymentPreviewStatus", () => [{
    no: 1,
    name: "environment_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "log_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "enum",
    T: t.getEnumType(iua)
  }]),
  Ofa = t.makeMessageType("aiserver.v1.PRDeploymentPreview", () => [{
    no: 1,
    name: "environment",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: t.getEnumType(oua)
  }, {
    no: 3,
    name: "latest_status",
    kind: "message",
    T: Mfa
  }]),
  xre = t.makeMessageType("aiserver.v1.GetDetailedPullRequestStatusResponse", () => [{
    no: 1,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "is_closed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "mergeable_state",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_draft",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "base_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "behind_by",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "can_update_branch",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "check_status",
    kind: "message",
    T: IL,
    opt: !0
  }, {
    no: 11,
    name: "review_decision",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "is_auto_merge_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "viewer_can_enable_auto_merge",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "deployment_previews",
    kind: "message",
    T: Ofa,
    repeated: !0
  }, {
    no: 17,
    name: "additions",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 18,
    name: "deletions",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 19,
    name: "commit_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 20,
    name: "review_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 21,
    name: "reviewers",
    kind: "message",
    T: Pfa,
    repeated: !0
  }, {
    no: 22,
    name: "requested_reviewers",
    kind: "message",
    T: bfa,
    repeated: !0
  }, {
    no: 23,
    name: "requires_merge_queue",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 24,
    name: "is_in_merge_queue",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 26,
    name: "mergeability_verdict",
    kind: "message",
    T: Gte,
    opt: !0
  }, {
    no: 27,
    name: "merge_queue",
    kind: "message",
    T: yg,
    opt: !0
  }]),
  Pfa = t.makeMessageType("aiserver.v1.PRReviewSummary", () => [{
    no: 1,
    name: "author_login",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "author_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "author_avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  bfa = t.makeMessageType("aiserver.v1.PRRequestedReviewer", () => [{
    no: 1,
    name: "login",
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
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Dfa = t.makeMessageType("aiserver.v1.CheckPullRequestMergeabilityRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  Ufa = t.makeMessageType("aiserver.v1.CheckPullRequestMergeabilityResponse", () => [{
    no: 1,
    name: "can_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "mergeable_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wfa = t.makeMessageType("aiserver.v1.PRReviewComment", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "author_login",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "avatar_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "diff_hunk",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "body_html",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "author_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BL = t.makeMessageType("aiserver.v1.PRReviewThread", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "original_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "original_start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "diff_side",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "is_resolved",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "is_outdated",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "comments",
    kind: "message",
    T: wfa,
    repeated: !0
  }, {
    no: 11,
    name: "pull_request_review_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Lfa = t.makeMessageType("aiserver.v1.PRTopLevelComment", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "author_login",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "avatar_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "body_html",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "author_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FL = t.makeMessageType("aiserver.v1.PRCommitUser", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Gfa = t.makeMessageType("aiserver.v1.PRCommit", () => [{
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
    name: "committed_date",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "deletions",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "changed_files",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "author",
    kind: "message",
    T: FL
  }, {
    no: 8,
    name: "committer",
    kind: "message",
    T: FL
  }, {
    no: 9,
    name: "authors",
    kind: "message",
    T: FL,
    repeated: !0
  }]),
  xfa = t.makeMessageType("aiserver.v1.GetPullRequestDiscussionsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "skip_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Bfa = t.makeMessageType("aiserver.v1.GetPullRequestDiscussionsResponse", () => [{
    no: 1,
    name: "threads",
    kind: "message",
    T: BL,
    repeated: !0
  }, {
    no: 2,
    name: "top_level_comments",
    kind: "message",
    T: Lfa,
    repeated: !0
  }, {
    no: 3,
    name: "check_status",
    kind: "message",
    T: IL,
    opt: !0
  }]),
  Ffa = t.makeMessageType("aiserver.v1.GetPullRequestCommitsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "after_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  qfa = t.makeMessageType("aiserver.v1.GetPullRequestCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Gfa,
    repeated: !0
  }, {
    no: 2,
    name: "has_next_page",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "end_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Hfa = t.makeMessageType("aiserver.v1.GetPullRequestTimelineEventsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Vfa = t.makeMessageType("aiserver.v1.GetPullRequestTimelineEventsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: Wfa,
    repeated: !0
  }, {
    no: 2,
    name: "has_next_page",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "next_page",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Wfa = t.makeMessageType("aiserver.v1.PRTimelineEvent", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "actor",
    kind: "message",
    T: Kfa,
    opt: !0
  }, {
    no: 5,
    name: "label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Kfa = t.makeMessageType("aiserver.v1.PRTimelineActor", () => [{
    no: 1,
    name: "login",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $fa = t.makeMessageType("aiserver.v1.ReplyToReviewThreadRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  zfa = t.makeMessageType("aiserver.v1.ReplyToReviewThreadResponse", () => [{
    no: 1,
    name: "thread",
    kind: "message",
    T: BL,
    opt: !0
  }]),
  Yfa = t.makeMessageType("aiserver.v1.ResolveReviewThreadRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }]),
  jfa = t.makeMessageType("aiserver.v1.ResolveReviewThreadResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Xfa = t.makeMessageType("aiserver.v1.UnresolveReviewThreadRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }]),
  Jfa = t.makeMessageType("aiserver.v1.UnresolveReviewThreadResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Qfa = t.makeMessageType("aiserver.v1.DeletePullRequestReviewCommentRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "comment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "comment_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Zfa = t.makeMessageType("aiserver.v1.DeletePullRequestReviewCommentResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  eEa = t.makeMessageType("aiserver.v1.AddPullRequestReviewCommentRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "line",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "diff_side",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "commit_oid",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  nEa = t.makeMessageType("aiserver.v1.AddPullRequestReviewCommentResponse", () => [{
    no: 1,
    name: "thread",
    kind: "message",
    T: BL,
    opt: !0
  }]),
  aEa = t.makeMessageType("aiserver.v1.MergePullRequestRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "merge_method",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "use_merge_queue",
    kind: "scalar",
    T: 8
  }]),
  tEa = t.makeMessageType("aiserver.v1.MergePullRequestResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "was_enqueued",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "merge_queue",
    kind: "message",
    T: yg,
    opt: !0
  }]),
  rEa = t.makeMessageType("aiserver.v1.EnablePullRequestAutoMergeRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "merge_method",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  sEa = t.makeMessageType("aiserver.v1.EnablePullRequestAutoMergeResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  oEa = t.makeMessageType("aiserver.v1.DisablePullRequestAutoMergeRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  iEa = t.makeMessageType("aiserver.v1.DisablePullRequestAutoMergeResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  lEa = t.makeMessageType("aiserver.v1.EnvironmentPort", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "port",
    kind: "scalar",
    T: 5
  }]),
  mEa = t.makeMessageType("aiserver.v1.RegisterPushNotificationTokenRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "platform",
    kind: "enum",
    T: t.getEnumType(gC)
  }, {
    no: 3,
    name: "device_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bundle_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cEa = t.makeMessageType("aiserver.v1.RegisterPushNotificationTokenResponse", []),
  dEa = t.makeMessageType("aiserver.v1.DeletePushNotificationTokenRequest", () => [{
    no: 1,
    name: "device_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "platform",
    kind: "enum",
    T: t.getEnumType(gC)
  }]),
  uEa = t.makeMessageType("aiserver.v1.DeletePushNotificationTokenResponse", []),
  pEa = t.makeMessageType("aiserver.v1.ResolveOriginAgentApprovalRequest", () => [{
    no: 1,
    name: "approval_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "resolution",
    kind: "enum",
    T: t.getEnumType(lua)
  }]),
  _Ea = t.makeMessageType("aiserver.v1.ResolveOriginAgentApprovalResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  TEa = t.makeMessageType("aiserver.v1.GetOriginAgentApprovalRequest", () => [{
    no: 1,
    name: "approval_id",
    kind: "scalar",
    T: 9
  }]),
  gEa = t.makeMessageType("aiserver.v1.GetOriginAgentApprovalResponse", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "approval",
    kind: "message",
    T: ure,
    opt: !0
  }])