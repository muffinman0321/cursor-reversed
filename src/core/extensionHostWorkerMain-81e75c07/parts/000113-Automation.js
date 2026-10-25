Automation = proto3.makeMessageType("aiserver.v1.Automation", () => [{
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
    T: Workflow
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
    T: proto3.getEnumType(AutomationScope)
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
    T: proto3.getEnumType(AutomationManagedBy)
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
  AutomationMcpAuthState = proto3.makeMessageType("aiserver.v1.AutomationMcpAuthState", () => [{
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
    T: proto3.getEnumType(McpAuthState)
  }]),
  AutomationWithOwner = proto3.makeMessageType("aiserver.v1.AutomationWithOwner", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: Automation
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
    T: AutomationMcpAuthState,
    repeated: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListAutomationRunsRequest = proto3.makeMessageType("aiserver.v1.ListAutomationRunsRequest", () => [{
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
    T: proto3.getEnumType(AutomationRunListKind)
  }]),
  ListAutomationRunsResponse = proto3.makeMessageType("aiserver.v1.ListAutomationRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: AutomationRun,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetAutomationRunRequest = proto3.makeMessageType("aiserver.v1.GetAutomationRunRequest", () => [{
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
  }]),
  GetAutomationRunResponse = proto3.makeMessageType("aiserver.v1.GetAutomationRunResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: AutomationRun,
    opt: !0
  }]),
  ListAllRunsRequest = proto3.makeMessageType("aiserver.v1.ListAllRunsRequest", () => [{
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
    T: proto3.getEnumType(AutomationRunListKind)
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
  ListAllRunsResponse = proto3.makeMessageType("aiserver.v1.ListAllRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: AutomationRun,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  AgentSdkAutomationRun = proto3.makeMessageType("aiserver.v1.AgentSdkAutomationRun", () => [{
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
    T: proto3.getEnumType(AutomationRunStatus)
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
    T: Workflow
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
  ListAgentSdkAutomationRunsRequest = proto3.makeMessageType("aiserver.v1.ListAgentSdkAutomationRunsRequest", () => [{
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
  ListAgentSdkAutomationRunsResponse = proto3.makeMessageType("aiserver.v1.ListAgentSdkAutomationRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: AgentSdkAutomationRun,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TestAutomationFilterRequest = proto3.makeMessageType("aiserver.v1.TestAutomationFilterRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cron",
    kind: "message",
    T: CronSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 3,
    name: "pull_request",
    kind: "message",
    T: PullRequestSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 4,
    name: "push",
    kind: "message",
    T: PushSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 5,
    name: "slack",
    kind: "message",
    T: SlackSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 6,
    name: "linear",
    kind: "message",
    T: LinearSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 7,
    name: "ci_completed",
    kind: "message",
    T: CICompletedSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 8,
    name: "webhook",
    kind: "message",
    T: WebhookSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 9,
    name: "slack_channel_created",
    kind: "message",
    T: SlackChannelCreatedSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 10,
    name: "pagerduty",
    kind: "message",
    T: PagerDutySamplePayload,
    oneof: "sample_payload"
  }, {
    no: 15,
    name: "sentry",
    kind: "message",
    T: SentrySamplePayload,
    oneof: "sample_payload"
  }, {
    no: 16,
    name: "microsoft_teams",
    kind: "message",
    T: MicrosoftTeamsSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 17,
    name: "microsoft_teams_channel_created",
    kind: "message",
    T: MicrosoftTeamsChannelCreatedSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 18,
    name: "slack_reaction_added",
    kind: "message",
    T: SlackReactionAddedSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 20,
    name: "email_received",
    kind: "message",
    T: EmailReceivedSamplePayload,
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
  TestAutomationFilterResponse = proto3.makeMessageType("aiserver.v1.TestAutomationFilterResponse", () => [{
    no: 1,
    name: "decision",
    kind: "enum",
    T: proto3.getEnumType(AutomationFilterDecision)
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
  ListAutomationMemoriesRequest = proto3.makeMessageType("aiserver.v1.ListAutomationMemoriesRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  ListAutomationMemoriesResponse = proto3.makeMessageType("aiserver.v1.ListAutomationMemoriesResponse", () => [{
    no: 1,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetAutomationMemoryRequest = proto3.makeMessageType("aiserver.v1.GetAutomationMemoryRequest", () => [{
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
  GetAutomationMemoryResponse = proto3.makeMessageType("aiserver.v1.GetAutomationMemoryResponse", () => [{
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
  UpdateAutomationMemoryRequest = proto3.makeMessageType("aiserver.v1.UpdateAutomationMemoryRequest", () => [{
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
  UpdateAutomationMemoryResponse = proto3.makeMessageType("aiserver.v1.UpdateAutomationMemoryResponse", () => [{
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
  DeleteAutomationMemoryRequest = proto3.makeMessageType("aiserver.v1.DeleteAutomationMemoryRequest", () => [{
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
  DeleteAutomationMemoryResponse = proto3.makeMessageType("aiserver.v1.DeleteAutomationMemoryResponse", () => [{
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
  ListHostedFlaggedVulnerabilitiesRequest = proto3.makeMessageType("aiserver.v1.ListHostedFlaggedVulnerabilitiesRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  HostedFlaggedVulnerabilityRepository = proto3.makeMessageType("aiserver.v1.HostedFlaggedVulnerabilityRepository", () => [{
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
  ListHostedFlaggedVulnerabilitiesResponse = proto3.makeMessageType("aiserver.v1.ListHostedFlaggedVulnerabilitiesResponse", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repositories",
    kind: "message",
    T: HostedFlaggedVulnerabilityRepository,
    repeated: !0
  }]),
  UpdateHostedFlaggedVulnerabilityRequest = proto3.makeMessageType("aiserver.v1.UpdateHostedFlaggedVulnerabilityRequest", () => [{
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
  UpdateHostedFlaggedVulnerabilityResponse = proto3.makeMessageType("aiserver.v1.UpdateHostedFlaggedVulnerabilityResponse", () => [{
    no: 1,
    name: "findings_json",
    kind: "scalar",
    T: 9
  }]),
  AutomationRunFailureDetails = proto3.makeMessageType("aiserver.v1.AutomationRunFailureDetails", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: proto3.getEnumType(AutomationRunFailureCode)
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
  AutomationRun = proto3.makeMessageType("aiserver.v1.AutomationRun", () => [{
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
    T: Workflow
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
    T: PlatformActionsPayload,
    opt: !0
  }, {
    no: 9,
    name: "trigger_metadata",
    kind: "message",
    T: TriggerMetadataPayload,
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
    T: proto3.getEnumType(AutomationRunStatus)
  }, {
    no: 13,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "failure_details",
    kind: "message",
    T: AutomationRunFailureDetails,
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
    T: proto3.getEnumType(AutomationFilterDecision),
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
    T: proto3.getEnumType(AutomationRunRetryIneligibleReason),
    opt: !0
  }, {
    no: 22,
    name: "skip_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetRunSummaryRequest = proto3.makeMessageType("aiserver.v1.GetRunSummaryRequest", () => [{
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
  GetRunSummaryResponse = proto3.makeMessageType("aiserver.v1.GetRunSummaryResponse", () => [{
    no: 1,
    name: "windows",
    kind: "message",
    T: RunSummaryWindow,
    repeated: !0
  }, {
    no: 2,
    name: "histogram",
    kind: "message",
    T: HistogramBucket,
    repeated: !0
  }]),
  RunSummaryWindow = proto3.makeMessageType("aiserver.v1.RunSummaryWindow", () => [{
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
  HistogramBucket = proto3.makeMessageType("aiserver.v1.HistogramBucket", () => [{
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
  GetSecuritybotResolutionStatsRequest = proto3.makeMessageType("aiserver.v1.GetSecuritybotResolutionStatsRequest", () => [{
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
  GetSecuritybotResolutionStatsResponse = proto3.makeMessageType("aiserver.v1.GetSecuritybotResolutionStatsResponse", () => [{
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
  GetApprovalAgentAnalyticsRequest = proto3.makeMessageType("aiserver.v1.GetApprovalAgentAnalyticsRequest", () => [{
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
  GetApprovalAgentAnalyticsResponse = proto3.makeMessageType("aiserver.v1.GetApprovalAgentAnalyticsResponse", () => [{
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
  ManagedAutomationTeamSettings = proto3.makeMessageType("aiserver.v1.ManagedAutomationTeamSettings", () => [{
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
  GetManagedAutomationTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.GetManagedAutomationTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetManagedAutomationTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.GetManagedAutomationTeamSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: ManagedAutomationTeamSettings
  }]),
  UpdateManagedAutomationTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateManagedAutomationTeamSettingsRequest", () => [{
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
  UpdateManagedAutomationTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateManagedAutomationTeamSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: ManagedAutomationTeamSettings
  }]),
  GetChangeMonitorTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.GetChangeMonitorTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetChangeMonitorTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.GetChangeMonitorTeamSettingsResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  CancelAutomationRunRequest = proto3.makeMessageType("aiserver.v1.CancelAutomationRunRequest", () => [{
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
  }]),
  CancelAutomationRunResponse = proto3.makeMessageType("aiserver.v1.CancelAutomationRunResponse", () => [{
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
  CancelAllAutomationRunsRequest = proto3.makeMessageType("aiserver.v1.CancelAllAutomationRunsRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  CancelAllAutomationRunsResponse = proto3.makeMessageType("aiserver.v1.CancelAllAutomationRunsResponse", () => [{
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
  RetryAutomationRunRequest = proto3.makeMessageType("aiserver.v1.RetryAutomationRunRequest", () => [{
    no: 1,
    name: "run_uuid",
    kind: "scalar",
    T: 9
  }]),
  RetryAutomationRunResponse = proto3.makeMessageType("aiserver.v1.RetryAutomationRunResponse", () => [{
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
  WorkflowTemplate = proto3.makeMessageType("aiserver.v1.WorkflowTemplate", () => [{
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
    T: Workflow
  }, {
    no: 6,
    name: "input_schema",
    kind: "message",
    T: InputSchema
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
    T: McpTemplateHint,
    repeated: !0
  }]),
  McpTemplateHint = proto3.makeMessageType("aiserver.v1.McpTemplateHint", () => [{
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
  InputSchema = proto3.makeMessageType("aiserver.v1.InputSchema", () => [{
    no: 1,
    name: "fields",
    kind: "message",
    T: InputField,
    repeated: !0
  }]),
  InputField = proto3.makeMessageType("aiserver.v1.InputField", () => [{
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
    T: StringList,
    oneof: "type"
  }, {
    no: 6,
    name: "bool_value",
    kind: "scalar",
    T: 8,
    oneof: "type"
  }]),
  StringList = proto3.makeMessageType("aiserver.v1.StringList", () => [{
    no: 1,
    name: "values",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  InputValues = proto3.makeMessageType("aiserver.v1.InputValues", () => [{
    no: 1,
    name: "values",
    kind: "message",
    T: InputValue,
    repeated: !0
  }]),
  InputValue = proto3.makeMessageType("aiserver.v1.InputValue", () => [{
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
    T: StringList,
    oneof: "value"
  }, {
    no: 4,
    name: "bool_value",
    kind: "scalar",
    T: 8,
    oneof: "value"
  }]),
  ListWorkflowTemplatesRequest = proto3.makeMessageType("aiserver.v1.ListWorkflowTemplatesRequest", () => [{
    no: 1,
    name: "category",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListWorkflowTemplatesResponse = proto3.makeMessageType("aiserver.v1.ListWorkflowTemplatesResponse", () => [{
    no: 1,
    name: "templates",
    kind: "message",
    T: WorkflowTemplate,
    repeated: !0
  }]),
  GetWorkflowTemplateRequest = proto3.makeMessageType("aiserver.v1.GetWorkflowTemplateRequest", () => [{
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 9
  }]),
  GetWorkflowTemplateResponse = proto3.makeMessageType("aiserver.v1.GetWorkflowTemplateResponse", () => [{
    no: 1,
    name: "template",
    kind: "message",
    T: WorkflowTemplate
  }]),
  CreateWorkflowFromTemplateRequest = proto3.makeMessageType("aiserver.v1.CreateWorkflowFromTemplateRequest", () => [{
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
    T: InputValues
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
    T: proto3.getEnumType(AutomationCreationSource)
  }]),
  CreateWorkflowFromTemplateResponse = proto3.makeMessageType("aiserver.v1.CreateWorkflowFromTemplateResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: Automation
  }]),
  ValidateAutomationToolsRequest = proto3.makeMessageType("aiserver.v1.ValidateAutomationToolsRequest", () => [{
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
  ValidateAutomationToolsResponse = proto3.makeMessageType("aiserver.v1.ValidateAutomationToolsResponse", () => [{
    no: 1,
    name: "suggestions",
    kind: "message",
    T: ToolSuggestion,
    repeated: !0
  }]),
  ToolSuggestion = proto3.makeMessageType("aiserver.v1.ToolSuggestion", () => [{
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
  BuilderCompletionMessage = proto3.makeMessageType("aiserver.v1.BuilderCompletionMessage", () => [{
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
  BuilderCompletionContext = proto3.makeMessageType("aiserver.v1.BuilderCompletionContext", () => [{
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
  BuilderCompletionRequest = proto3.makeMessageType("aiserver.v1.BuilderCompletionRequest", () => [{
    no: 1,
    name: "messages",
    kind: "message",
    T: BuilderCompletionMessage,
    repeated: !0
  }, {
    no: 2,
    name: "context",
    kind: "message",
    T: BuilderCompletionContext
  }]),
  BuilderCompletionResponse = proto3.makeMessageType("aiserver.v1.BuilderCompletionResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  DisableAutomationForTeamShutdownRequest = proto3.makeMessageType("aiserver.v1.DisableAutomationForTeamShutdownRequest", () => [{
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
  DisableAutomationForTeamShutdownResponse = proto3.makeMessageType("aiserver.v1.DisableAutomationForTeamShutdownResponse", []),
  GetSentryAuthUrlRequest = proto3.makeMessageType("aiserver.v1.GetSentryAuthUrlRequest", []),
  GetSentryAuthUrlResponse = proto3.makeMessageType("aiserver.v1.GetSentryAuthUrlResponse", () => [{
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
  ConnectSentryCallbackRequest = proto3.makeMessageType("aiserver.v1.ConnectSentryCallbackRequest", () => [{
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
  ConnectSentryCallbackResponse = proto3.makeMessageType("aiserver.v1.ConnectSentryCallbackResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetSentryStatusRequest = proto3.makeMessageType("aiserver.v1.GetSentryStatusRequest", []),
  GetSentryStatusResponse = proto3.makeMessageType("aiserver.v1.GetSentryStatusResponse", () => [{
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
  GetSentryProjectsRequest = proto3.makeMessageType("aiserver.v1.GetSentryProjectsRequest", []),
  SentryProject = proto3.makeMessageType("aiserver.v1.SentryProject", () => [{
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
  }]),
  GetSentryProjectsResponse = proto3.makeMessageType("aiserver.v1.GetSentryProjectsResponse", () => [{
    no: 1,
    name: "projects",
    kind: "message",
    T: SentryProject,
    repeated: !0
  }, {
    no: 2,
    name: "organization_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DisconnectSentryRequest = proto3.makeMessageType("aiserver.v1.DisconnectSentryRequest", []),
  DisconnectSentryResponse = proto3.makeMessageType("aiserver.v1.DisconnectSentryResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }])