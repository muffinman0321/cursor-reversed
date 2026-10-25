TOn = t.makeMessageType("aiserver.v1.ValidateAutomationSpecRequest", () => [{
    no: 1,
    name: "spec",
    kind: "message",
    T: qZ
  }]),
  gOn = t.makeMessageType("aiserver.v1.ValidateAutomationSpecResponse", () => [{
    no: 1,
    name: "would_create",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  kOn = t.makeMessageType("aiserver.v1.ApplyAutomationSpecRequest", () => [{
    no: 1,
    name: "spec",
    kind: "message",
    T: qZ
  }]),
  vOn = t.makeMessageType("aiserver.v1.ApplyAutomationSpecResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: qm
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  HZ = t.makeMessageType("aiserver.v1.CreateAutomationRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workflow",
    kind: "message",
    T: Fm
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(dg),
    opt: !0
  }, {
    no: 5,
    name: "template_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "managed_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "hidden",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "creation_source",
    kind: "enum",
    T: t.getEnumType(LZ)
  }, {
    no: 10,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "sand_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "sand_automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  VZ = t.makeMessageType("aiserver.v1.CreateAutomationResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: qm
  }]),
  hOn = t.makeMessageType("aiserver.v1.ListSandAutomationsRequest", () => [{
    no: 1,
    name: "sand_agent_id",
    kind: "scalar",
    T: 9
  }]),
  fOn = t.makeMessageType("aiserver.v1.ListAutomationsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  WZ = t.makeMessageType("aiserver.v1.ListAutomationsResponse", () => [{
    no: 1,
    name: "workflows",
    kind: "message",
    T: qm,
    repeated: !0
  }]),
  KZ = t.makeMessageType("aiserver.v1.GetAutomationRequest", () => [{
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  EOn = t.makeMessageType("aiserver.v1.RestrictedAutomationSummary", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "owner_name",
    kind: "scalar",
    T: 9
  }]),
  $Z = t.makeMessageType("aiserver.v1.GetAutomationResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: qm,
    oneof: "result"
  }, {
    no: 2,
    name: "restricted_summary",
    kind: "message",
    T: EOn,
    oneof: "result"
  }]),
  zZ = t.makeMessageType("aiserver.v1.UpdateAutomationRequest", () => [{
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "workflow",
    kind: "message",
    T: Fm,
    opt: !0
  }, {
    no: 4,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(dg),
    opt: !0
  }, {
    no: 8,
    name: "managed_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "hidden",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  YZ = t.makeMessageType("aiserver.v1.UpdateAutomationResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: qm
  }]),
  ROn = t.makeMessageType("aiserver.v1.ReassignAutomationOwnerRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_owner_user_id",
    kind: "scalar",
    T: 5
  }]),
  SOn = t.makeMessageType("aiserver.v1.ReassignAutomationOwnerResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: qm
  }]),
  yOn = t.makeMessageType("aiserver.v1.UpdateAutomationAuthoringModeRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "managed_by",
    kind: "enum",
    T: t.getEnumType(Mw)
  }, {
    no: 3,
    name: "deploy_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  COn = t.makeMessageType("aiserver.v1.UpdateAutomationAuthoringModeResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: qm
  }]),
  jZ = t.makeMessageType("aiserver.v1.DeleteAutomationRequest", () => [{
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  XZ = t.makeMessageType("aiserver.v1.DeleteAutomationResponse", []),
  IOn = t.makeMessageType("aiserver.v1.TestAutomationRequest", () => [{
    no: 2,
    name: "cron",
    kind: "message",
    T: JZ,
    oneof: "sample_payload"
  }, {
    no: 3,
    name: "pull_request",
    kind: "message",
    T: QZ,
    oneof: "sample_payload"
  }, {
    no: 4,
    name: "push",
    kind: "message",
    T: ZZ,
    oneof: "sample_payload"
  }, {
    no: 5,
    name: "slack",
    kind: "message",
    T: eee,
    oneof: "sample_payload"
  }, {
    no: 6,
    name: "linear",
    kind: "message",
    T: nee,
    oneof: "sample_payload"
  }, {
    no: 7,
    name: "ci_completed",
    kind: "message",
    T: aee,
    oneof: "sample_payload"
  }, {
    no: 9,
    name: "webhook",
    kind: "message",
    T: oee,
    oneof: "sample_payload"
  }, {
    no: 10,
    name: "slack_channel_created",
    kind: "message",
    T: tee,
    oneof: "sample_payload"
  }, {
    no: 11,
    name: "pagerduty",
    kind: "message",
    T: lee,
    oneof: "sample_payload"
  }, {
    no: 15,
    name: "sentry",
    kind: "message",
    T: iee,
    oneof: "sample_payload"
  }, {
    no: 16,
    name: "microsoft_teams",
    kind: "message",
    T: mee,
    oneof: "sample_payload"
  }, {
    no: 17,
    name: "microsoft_teams_channel_created",
    kind: "message",
    T: cee,
    oneof: "sample_payload"
  }, {
    no: 18,
    name: "slack_reaction_added",
    kind: "message",
    T: ree,
    oneof: "sample_payload"
  }, {
    no: 20,
    name: "email_received",
    kind: "message",
    T: see,
    oneof: "sample_payload"
  }, {
    no: 8,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "trigger_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "test_repo",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "test_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "grok_bot_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  JZ = t.makeMessageType("aiserver.v1.CronSamplePayload", []),
  QZ = t.makeMessageType("aiserver.v1.PullRequestSamplePayload", () => [{
    no: 2,
    name: "head_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  ZZ = t.makeMessageType("aiserver.v1.PushSamplePayload", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  eee = t.makeMessageType("aiserver.v1.SlackSamplePayload", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_thread_reply",
    kind: "scalar",
    T: 8
  }]),
  nee = t.makeMessageType("aiserver.v1.LinearSamplePayload", () => [{
    no: 1,
    name: "issue_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "issue_identifier",
    kind: "scalar",
    T: 9
  }]),
  aee = t.makeMessageType("aiserver.v1.CICompletedSamplePayload", () => [{
    no: 1,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  tee = t.makeMessageType("aiserver.v1.SlackChannelCreatedSamplePayload", () => [{
    no: 1,
    name: "channel_name",
    kind: "scalar",
    T: 9
  }]),
  ree = t.makeMessageType("aiserver.v1.SlackReactionAddedSamplePayload", () => [{
    no: 1,
    name: "emoji_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  see = t.makeMessageType("aiserver.v1.EmailReceivedSamplePayload", () => [{
    no: 1,
    name: "from_address",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subject",
    kind: "scalar",
    T: 9
  }]),
  oee = t.makeMessageType("aiserver.v1.WebhookSamplePayload", () => [{
    no: 1,
    name: "context",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "webhook_payload_json",
    kind: "scalar",
    T: 9
  }]),
  iee = t.makeMessageType("aiserver.v1.SentrySamplePayload", () => [{
    no: 1,
    name: "issue_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_id",
    kind: "scalar",
    T: 9
  }]),
  lee = t.makeMessageType("aiserver.v1.PagerDutySamplePayload", () => [{
    no: 1,
    name: "incident_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_type",
    kind: "scalar",
    T: 9
  }]),
  mee = t.makeMessageType("aiserver.v1.MicrosoftTeamsSamplePayload", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  cee = t.makeMessageType("aiserver.v1.MicrosoftTeamsChannelCreatedSamplePayload", () => [{
    no: 1,
    name: "channel_name",
    kind: "scalar",
    T: 9
  }]),
  AOn = t.makeMessageType("aiserver.v1.TestAutomationResponse", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "background_composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "run_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dee = t.makeMessageType("aiserver.v1.Automation", () => [{
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "workflow",
    kind: "message",
    T: Fm
  }, {
    no: 5,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(dg)
  }, {
    no: 10,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "managed_by",
    kind: "enum",
    T: t.getEnumType(Mw)
  }, {
    no: 12,
    name: "deploy_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "deploy_last_applied_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "deploy_last_apply_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "managed_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "hidden",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 17,
    name: "template_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "sand_last_run_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  NOn = t.makeMessageType("aiserver.v1.AutomationMcpAuthState", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 2,
    name: "server_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "auth_state",
    kind: "enum",
    T: t.getEnumType(ZNn)
  }]),
  qm = t.makeMessageType("aiserver.v1.AutomationWithOwner", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: dee
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "owner_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "mcp_auth_states",
    kind: "message",
    T: NOn,
    repeated: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  MOn = t.makeMessageType("aiserver.v1.ListAutomationRunsRequest", () => [{
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "run_kind",
    kind: "enum",
    T: t.getEnumType(GZ)
  }]),
  OOn = t.makeMessageType("aiserver.v1.ListAutomationRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: Ow,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  POn = t.makeMessageType("aiserver.v1.GetAutomationRunRequest", () => [{
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
  }]),
  bOn = t.makeMessageType("aiserver.v1.GetAutomationRunResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: Ow,
    opt: !0
  }]),
  DOn = t.makeMessageType("aiserver.v1.ListAllRunsRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "run_kind",
    kind: "enum",
    T: t.getEnumType(GZ)
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "owner_only",
    kind: "scalar",
    T: 8
  }]),
  UOn = t.makeMessageType("aiserver.v1.ListAllRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: Ow,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wOn = t.makeMessageType("aiserver.v1.AgentSdkAutomationRun", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "deployment_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "temporal_workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "enum",
    T: t.getEnumType(BZ)
  }, {
    no: 7,
    name: "skip_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "trigger_metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 9,
    name: "workflow",
    kind: "message",
    T: Fm
  }, {
    no: 10,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "completed_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 13,
    name: "deployment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LOn = t.makeMessageType("aiserver.v1.ListAgentSdkAutomationRunsRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GOn = t.makeMessageType("aiserver.v1.ListAgentSdkAutomationRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: wOn,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  xOn = t.makeMessageType("aiserver.v1.TestAutomationFilterRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cron",
    kind: "message",
    T: JZ,
    oneof: "sample_payload"
  }, {
    no: 3,
    name: "pull_request",
    kind: "message",
    T: QZ,
    oneof: "sample_payload"
  }, {
    no: 4,
    name: "push",
    kind: "message",
    T: ZZ,
    oneof: "sample_payload"
  }, {
    no: 5,
    name: "slack",
    kind: "message",
    T: eee,
    oneof: "sample_payload"
  }, {
    no: 6,
    name: "linear",
    kind: "message",
    T: nee,
    oneof: "sample_payload"
  }, {
    no: 7,
    name: "ci_completed",
    kind: "message",
    T: aee,
    oneof: "sample_payload"
  }, {
    no: 8,
    name: "webhook",
    kind: "message",
    T: oee,
    oneof: "sample_payload"
  }, {
    no: 9,
    name: "slack_channel_created",
    kind: "message",
    T: tee,
    oneof: "sample_payload"
  }, {
    no: 10,
    name: "pagerduty",
    kind: "message",
    T: lee,
    oneof: "sample_payload"
  }, {
    no: 15,
    name: "sentry",
    kind: "message",
    T: iee,
    oneof: "sample_payload"
  }, {
    no: 16,
    name: "microsoft_teams",
    kind: "message",
    T: mee,
    oneof: "sample_payload"
  }, {
    no: 17,
    name: "microsoft_teams_channel_created",
    kind: "message",
    T: cee,
    oneof: "sample_payload"
  }, {
    no: 18,
    name: "slack_reaction_added",
    kind: "message",
    T: ree,
    oneof: "sample_payload"
  }, {
    no: 20,
    name: "email_received",
    kind: "message",
    T: see,
    oneof: "sample_payload"
  }, {
    no: 11,
    name: "trigger_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "test_repo",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "test_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BOn = t.makeMessageType("aiserver.v1.TestAutomationFilterResponse", () => [{
    no: 1,
    name: "decision",
    kind: "enum",
    T: t.getEnumType(xZ)
  }, {
    no: 2,
    name: "rationale",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FOn = t.makeMessageType("aiserver.v1.ListAutomationMemoriesRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  qOn = t.makeMessageType("aiserver.v1.ListAutomationMemoriesResponse", () => [{
    no: 1,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  HOn = t.makeMessageType("aiserver.v1.GetAutomationMemoryRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
  }]),
  VOn = t.makeMessageType("aiserver.v1.GetAutomationMemoryResponse", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "exists",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WOn = t.makeMessageType("aiserver.v1.UpdateAutomationMemoryRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expected_version",
    kind: "scalar",
    T: 9,
    oneof: "expected"
  }, {
    no: 5,
    name: "expect_missing",
    kind: "scalar",
    T: 8,
    oneof: "expected"
  }]),
  KOn = t.makeMessageType("aiserver.v1.UpdateAutomationMemoryResponse", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "conflict",
    kind: "scalar",
    T: 8
  }]),
  $On = t.makeMessageType("aiserver.v1.DeleteAutomationMemoryRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expected_version",
    kind: "scalar",
    T: 9,
    oneof: "expected"
  }, {
    no: 4,
    name: "expect_missing",
    kind: "scalar",
    T: 8,
    oneof: "expected"
  }]),
  zOn = t.makeMessageType("aiserver.v1.DeleteAutomationMemoryResponse", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conflict",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  YOn = t.makeMessageType("aiserver.v1.ListHostedFlaggedVulnerabilitiesRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  jOn = t.makeMessageType("aiserver.v1.HostedFlaggedVulnerabilityRepository", () => [{
    no: 1,
    name: "repository_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "findings_json",
    kind: "scalar",
    T: 9
  }]),
  XOn = t.makeMessageType("aiserver.v1.ListHostedFlaggedVulnerabilitiesResponse", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repositories",
    kind: "message",
    T: jOn,
    repeated: !0
  }]),
  JOn = t.makeMessageType("aiserver.v1.UpdateHostedFlaggedVulnerabilityRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "location",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "feedback",
    kind: "scalar",
    T: 9
  }]),
  QOn = t.makeMessageType("aiserver.v1.UpdateHostedFlaggedVulnerabilityResponse", () => [{
    no: 1,
    name: "findings_json",
    kind: "scalar",
    T: 9
  }]),
  ZOn = t.makeMessageType("aiserver.v1.AutomationRunFailureDetails", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: t.getEnumType(eMn)
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "cta_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "cta_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Ow = t.makeMessageType("aiserver.v1.AutomationRun", () => [{
    no: 3,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "namespaced_workflow_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "workflow",
    kind: "message",
    T: Fm
  }, {
    no: 6,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "platform_actions",
    kind: "message",
    T: dOn,
    opt: !0
  }, {
    no: 9,
    name: "trigger_metadata",
    kind: "message",
    T: pOn,
    opt: !0
  }, {
    no: 10,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "status",
    kind: "enum",
    T: t.getEnumType(BZ)
  }, {
    no: 13,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "failure_details",
    kind: "message",
    T: ZOn,
    opt: !0
  }, {
    no: 15,
    name: "completed_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 16,
    name: "filter_decision",
    kind: "enum",
    T: t.getEnumType(xZ),
    opt: !0
  }, {
    no: 17,
    name: "filter_rationale",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "filter_error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "can_retry",
    kind: "scalar",
    T: 8
  }, {
    no: 20,
    name: "retry_ineligible_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "retry_ineligible_reason_code",
    kind: "enum",
    T: t.getEnumType(nMn),
    opt: !0
  }, {
    no: 22,
    name: "skip_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ePn = t.makeMessageType("aiserver.v1.GetRunSummaryRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "owner_only",
    kind: "scalar",
    T: 8
  }]),
  nPn = t.makeMessageType("aiserver.v1.GetRunSummaryResponse", () => [{
    no: 1,
    name: "windows",
    kind: "message",
    T: aPn,
    repeated: !0
  }, {
    no: 2,
    name: "histogram",
    kind: "message",
    T: tPn,
    repeated: !0
  }]),
  aPn = t.makeMessageType("aiserver.v1.RunSummaryWindow", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "succeeded",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "failed",
    kind: "scalar",
    T: 5
  }]),
  tPn = t.makeMessageType("aiserver.v1.HistogramBucket", () => [{
    no: 1,
    name: "start_time",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 5
  }]),
  rPn = t.makeMessageType("aiserver.v1.GetSecuritybotResolutionStatsRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  sPn = t.makeMessageType("aiserver.v1.GetSecuritybotResolutionStatsResponse", () => [{
    no: 1,
    name: "vulnerabilities_count",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "fixed_count",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "automation_count",
    kind: "scalar",
    T: 13
  }]),
  oPn = t.makeMessageType("aiserver.v1.GetApprovalAgentAnalyticsRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  iPn = t.makeMessageType("aiserver.v1.GetApprovalAgentAnalyticsResponse", () => [{
    no: 1,
    name: "approved_pr_count",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "reviewed_pr_count",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "automation_count",
    kind: "scalar",
    T: 13
  }]),
  uee = t.makeMessageType("aiserver.v1.ManagedAutomationTeamSettings", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "security_agent_disabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "approval_agent_disabled",
    kind: "scalar",
    T: 8
  }]),
  lPn = t.makeMessageType("aiserver.v1.GetManagedAutomationTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  mPn = t.makeMessageType("aiserver.v1.GetManagedAutomationTeamSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: uee
  }]),
  cPn = t.makeMessageType("aiserver.v1.UpdateManagedAutomationTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "security_agent_disabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "approval_agent_disabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "security_agent_disabled_patch",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "approval_agent_disabled_patch",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  dPn = t.makeMessageType("aiserver.v1.UpdateManagedAutomationTeamSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: uee
  }]),
  uPn = t.makeMessageType("aiserver.v1.GetChangeMonitorTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  pPn = t.makeMessageType("aiserver.v1.GetChangeMonitorTeamSettingsResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  _Pn = t.makeMessageType("aiserver.v1.CancelAutomationRunRequest", () => [{
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
  }]),
  TPn = t.makeMessageType("aiserver.v1.CancelAutomationRunResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  gPn = t.makeMessageType("aiserver.v1.CancelAllAutomationRunsRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  kPn = t.makeMessageType("aiserver.v1.CancelAllAutomationRunsResponse", () => [{
    no: 1,
    name: "cancelled_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  vPn = t.makeMessageType("aiserver.v1.RetryAutomationRunRequest", () => [{
    no: 1,
    name: "run_uuid",
    kind: "scalar",
    T: 9
  }]),
  hPn = t.makeMessageType("aiserver.v1.RetryAutomationRunResponse", () => [{
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "run_uuid",
    kind: "scalar",
    T: 9
  }]),
  pee = t.makeMessageType("aiserver.v1.WorkflowTemplate", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "workflow",
    kind: "message",
    T: Fm
  }, {
    no: 6,
    name: "input_schema",
    kind: "message",
    T: EPn
  }, {
    no: 7,
    name: "icon",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "featured_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "mcp_hints",
    kind: "message",
    T: fPn,
    repeated: !0
  }]),
  fPn = t.makeMessageType("aiserver.v1.McpTemplateHint", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  EPn = t.makeMessageType("aiserver.v1.InputSchema", () => [{
    no: 1,
    name: "fields",
    kind: "message",
    T: RPn,
    repeated: !0
  }]),
  RPn = t.makeMessageType("aiserver.v1.InputField", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "string_value",
    kind: "scalar",
    T: 9,
    oneof: "type"
  }, {
    no: 5,
    name: "string_list_value",
    kind: "message",
    T: _ee,
    oneof: "type"
  }, {
    no: 6,
    name: "bool_value",
    kind: "scalar",
    T: 8,
    oneof: "type"
  }]),
  _ee = t.makeMessageType("aiserver.v1.StringList", () => [{
    no: 1,
    name: "values",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SPn = t.makeMessageType("aiserver.v1.InputValues", () => [{
    no: 1,
    name: "values",
    kind: "message",
    T: yPn,
    repeated: !0
  }]),
  yPn = t.makeMessageType("aiserver.v1.InputValue", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "string_value",
    kind: "scalar",
    T: 9,
    oneof: "value"
  }, {
    no: 3,
    name: "string_list_value",
    kind: "message",
    T: _ee,
    oneof: "value"
  }, {
    no: 4,
    name: "bool_value",
    kind: "scalar",
    T: 8,
    oneof: "value"
  }]),
  CPn = t.makeMessageType("aiserver.v1.ListWorkflowTemplatesRequest", () => [{
    no: 1,
    name: "category",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  IPn = t.makeMessageType("aiserver.v1.ListWorkflowTemplatesResponse", () => [{
    no: 1,
    name: "templates",
    kind: "message",
    T: pee,
    repeated: !0
  }]),
  APn = t.makeMessageType("aiserver.v1.GetWorkflowTemplateRequest", () => [{
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 9
  }]),
  NPn = t.makeMessageType("aiserver.v1.GetWorkflowTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: pee
  }]),
  MPn = t.makeMessageType("aiserver.v1.CreateWorkflowFromTemplateRequest", () => [{
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "input_values",
    kind: "message",
    T: SPn
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "creation_source",
    kind: "enum",
    T: t.getEnumType(LZ)
  }]),
  OPn = t.makeMessageType("aiserver.v1.CreateWorkflowFromTemplateResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: dee
  }]),
  PPn = t.makeMessageType("aiserver.v1.ValidateAutomationToolsRequest", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "trigger_types",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  bPn = t.makeMessageType("aiserver.v1.ValidateAutomationToolsResponse", () => [{
    no: 1,
    name: "suggestions",
    kind: "message",
    T: DPn,
    repeated: !0
  }]),
  DPn = t.makeMessageType("aiserver.v1.ToolSuggestion", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "evidence",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "config_note",
    kind: "scalar",
    T: 9
  }]),
  UPn = t.makeMessageType("aiserver.v1.BuilderCompletionMessage", () => [{
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  wPn = t.makeMessageType("aiserver.v1.BuilderCompletionContext", () => [{
    no: 1,
    name: "stage",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "current_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "github_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "slack_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "linear_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "pagerduty_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "microsoft_teams_connected",
    kind: "scalar",
    T: 8
  }]),
  LPn = t.makeMessageType("aiserver.v1.BuilderCompletionRequest", () => [{
    no: 1,
    name: "messages",
    kind: "message",
    T: UPn,
    repeated: !0
  }, {
    no: 2,
    name: "context",
    kind: "message",
    T: wPn
  }]),
  GPn = t.makeMessageType("aiserver.v1.BuilderCompletionResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  xPn = t.makeMessageType("aiserver.v1.DisableAutomationForTeamShutdownRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  BPn = t.makeMessageType("aiserver.v1.DisableAutomationForTeamShutdownResponse", []),
  FPn = t.makeMessageType("aiserver.v1.GetSentryAuthUrlRequest", []),
  qPn = t.makeMessageType("aiserver.v1.GetSentryAuthUrlResponse", () => [{
    no: 1,
    name: "install_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "csrf_token",
    kind: "scalar",
    T: 9
  }]),
  HPn = t.makeMessageType("aiserver.v1.ConnectSentryCallbackRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "organization_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  VPn = t.makeMessageType("aiserver.v1.ConnectSentryCallbackResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  WPn = t.makeMessageType("aiserver.v1.GetSentryStatusRequest", []),
  KPn = t.makeMessageType("aiserver.v1.GetSentryStatusResponse", () => [{
    no: 1,
    name: "is_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "organization_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $Pn = t.makeMessageType("aiserver.v1.GetSentryProjectsRequest", []),
  zPn = t.makeMessageType("aiserver.v1.SentryProject", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }])