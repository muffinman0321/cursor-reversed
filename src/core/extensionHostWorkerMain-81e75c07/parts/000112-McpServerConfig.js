McpServerConfig = proto3.makeMessageType("aiserver.v1.McpServerConfig", () => [{
    no: 4,
    name: "id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  AgentPrivateWorkerLabel = proto3.makeMessageType("aiserver.v1.AgentPrivateWorkerLabel", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }]),
  AgentPrivateWorkerConfig = proto3.makeMessageType("aiserver.v1.AgentPrivateWorkerConfig", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: AgentPrivateWorkerLabel,
    repeated: !0
  }]),
  AgentOptions = proto3.makeMessageType("aiserver.v1.AgentOptions", () => [{
    no: 1,
    name: "skip_install",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "private_worker",
    kind: "message",
    T: AgentPrivateWorkerConfig,
    opt: !0
  }, {
    no: 3,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Workflow = proto3.makeMessageType("aiserver.v1.Workflow", () => [{
    no: 10,
    name: "triggers",
    kind: "message",
    T: Trigger,
    repeated: !0
  }, {
    no: 11,
    name: "actions",
    kind: "message",
    T: Action2,
    repeated: !0
  }, {
    no: 3,
    name: "prompts",
    kind: "message",
    T: Prompt,
    repeated: !0
  }, {
    no: 8,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "git_config",
    kind: "message",
    T: GitConfig,
    opt: !0
  }, {
    no: 13,
    name: "agent_options",
    kind: "message",
    T: AgentOptions,
    opt: !0
  }, {
    no: 14,
    name: "memory_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "slack_notified_channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 16,
    name: "slack_completion_reaction_mode",
    kind: "enum",
    T: proto3.getEnumType(SlackCompletionReactionMode),
    opt: !0
  }, {
    no: 17,
    name: "slack_completion_reaction_custom_emoji",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "managed_config",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 19,
    name: "disabled_default_tools",
    kind: "enum",
    T: proto3.getEnumType(AutomationDefaultTool),
    repeated: !0
  }, {
    no: 20,
    name: "grok_bot_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "grok_bot_creator_auth_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 22,
    name: "model_selection",
    kind: "message",
    T: AutomationModelSelection,
    opt: !0
  }]),
  Prompt = proto3.makeMessageType("aiserver.v1.Prompt", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "effort_level",
    kind: "enum",
    T: proto3.getEnumType(PromptEffortLevel)
  }, {
    no: 3,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_filter",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "run_mode",
    kind: "enum",
    T: proto3.getEnumType(PromptRunMode),
    opt: !0
  }, {
    no: 6,
    name: "suppress_slack_reaction",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "model_selection",
    kind: "message",
    T: AutomationModelSelection,
    opt: !0
  }]),
  AutomationModelSelection = proto3.makeMessageType("aiserver.v1.AutomationModelSelection", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: AutomationModelSelection_ParameterValue,
    repeated: !0
  }, {
    no: 3,
    name: "max_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AutomationModelSelection_ParameterValue = proto3.makeMessageType("aiserver.v1.AutomationModelSelection.ParameterValue", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }], {
    localName: "AutomationModelSelection_ParameterValue"
  }),
  GitConfig = proto3.makeMessageType("aiserver.v1.GitConfig", () => [{
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CronTrigger = proto3.makeMessageType("aiserver.v1.CronTrigger", () => [{
    no: 1,
    name: "cron",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "nominal_cron",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "exact",
    kind: "message",
    T: ExactSchedule,
    oneof: "schedule_mode"
  }, {
    no: 5,
    name: "flexible",
    kind: "message",
    T: FlexibleSchedule,
    oneof: "schedule_mode"
  }, {
    no: 6,
    name: "offset_minutes",
    kind: "scalar",
    T: 5
  }]),
  ExactSchedule = proto3.makeMessageType("aiserver.v1.ExactSchedule", []),
  FlexibleSchedule = proto3.makeMessageType("aiserver.v1.FlexibleSchedule", () => [{
    no: 1,
    name: "max_early_execution_minutes",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "max_late_execution_minutes",
    kind: "scalar",
    T: 5
  }]),
  GitTrigger = proto3.makeMessageType("aiserver.v1.GitTrigger", () => [{
    no: 1,
    name: "pull_request",
    kind: "message",
    T: GitPullRequestEvent,
    oneof: "event"
  }, {
    no: 2,
    name: "push",
    kind: "message",
    T: GitPushEvent,
    oneof: "event"
  }, {
    no: 4,
    name: "ci_completed",
    kind: "message",
    T: GitCICompletedEvent,
    oneof: "event"
  }, {
    no: 5,
    name: "issue_labeled",
    kind: "message",
    T: GitIssueLabeledEvent,
    oneof: "event"
  }, {
    no: 6,
    name: "label",
    kind: "message",
    T: GitLabelEvent,
    oneof: "event"
  }, {
    no: 7,
    name: "issue_comment",
    kind: "message",
    T: GitIssueCommentEvent,
    oneof: "event"
  }, {
    no: 8,
    name: "pull_request_review_comment",
    kind: "message",
    T: GitPullRequestReviewCommentEvent,
    oneof: "event"
  }, {
    no: 9,
    name: "pull_request_review",
    kind: "message",
    T: GitPullRequestReviewEvent,
    oneof: "event"
  }, {
    no: 10,
    name: "review_thread",
    kind: "message",
    T: GitReviewThreadEvent,
    oneof: "event"
  }, {
    no: 11,
    name: "workflow_run",
    kind: "message",
    T: GitWorkflowRunEvent,
    oneof: "event"
  }, {
    no: 12,
    name: "pull_request_review_requested",
    kind: "message",
    T: GitPullRequestReviewRequestedEvent,
    oneof: "event"
  }, {
    no: 13,
    name: "issue_assigned",
    kind: "message",
    T: GitIssueAssignedEvent,
    oneof: "event"
  }, {
    no: 3,
    name: "user_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 14,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }]),
  GitPullRequestEvent = proto3.makeMessageType("aiserver.v1.GitPullRequestEvent", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "ignore_draft_prs",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "only_once",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "pr_action",
    kind: "enum",
    T: proto3.getEnumType(GitPullRequestAction)
  }, {
    no: 6,
    name: "commenter_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "comment_contains",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "comment_contains_is_regex",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "label_name",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "orgs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GitPullRequestReviewRequestedEvent = proto3.makeMessageType("aiserver.v1.GitPullRequestReviewRequestedEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GitIssueAssignedEvent = proto3.makeMessageType("aiserver.v1.GitIssueAssignedEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GitPushEvent = proto3.makeMessageType("aiserver.v1.GitPushEvent", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GitCICompletedEvent = proto3.makeMessageType("aiserver.v1.GitCICompletedEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "condition",
    kind: "enum",
    T: proto3.getEnumType(GitCICompletionCondition)
  }, {
    no: 3,
    name: "ignore_base_failures",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "branch",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }]),
  GitIssueLabeledEvent = proto3.makeMessageType("aiserver.v1.GitIssueLabeledEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "label_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "unlabeled",
    kind: "scalar",
    T: 8
  }]),
  GitIssueCommentEvent = proto3.makeMessageType("aiserver.v1.GitIssueCommentEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "commenter_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "comment_contains",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "comment_contains_is_regex",
    kind: "scalar",
    T: 8
  }]),
  GitPullRequestReviewCommentEvent = proto3.makeMessageType("aiserver.v1.GitPullRequestReviewCommentEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "commenter_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "comment_contains",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "comment_contains_is_regex",
    kind: "scalar",
    T: 8
  }]),
  GitPullRequestReviewEvent = proto3.makeMessageType("aiserver.v1.GitPullRequestReviewEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "on_approved",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "on_changes_requested",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "on_commented",
    kind: "scalar",
    T: 8
  }]),
  GitReviewThreadEvent = proto3.makeMessageType("aiserver.v1.GitReviewThreadEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "on_resolved",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "on_unresolved",
    kind: "scalar",
    T: 8
  }]),
  GitWorkflowRunEvent = proto3.makeMessageType("aiserver.v1.GitWorkflowRunEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "workflow_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conclusion",
    kind: "enum",
    T: proto3.getEnumType(GitWorkflowRunConclusion)
  }]),
  GitLabelEvent = proto3.makeMessageType("aiserver.v1.GitLabelEvent", () => [{
    no: 1,
    name: "repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "label_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "on_added",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "on_removed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "pull_requests",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "issues",
    kind: "scalar",
    T: 8
  }]),
  SlackTrigger = proto3.makeMessageType("aiserver.v1.SlackTrigger", () => [{
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_contains",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "message_contains_is_regex",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "slack_completion_reaction_mode",
    kind: "enum",
    T: proto3.getEnumType(SlackCompletionReactionMode),
    opt: !0
  }, {
    no: 8,
    name: "slack_completion_reaction_custom_emoji",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "top_level_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SlackChannelCreatedTrigger = proto3.makeMessageType("aiserver.v1.SlackChannelCreatedTrigger", () => [{
    no: 1,
    name: "channel_name_contains",
    kind: "scalar",
    T: 9
  }]),
  SlackReactionAddedTrigger = proto3.makeMessageType("aiserver.v1.SlackReactionAddedTrigger", () => [{
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "emoji_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "only_owner_reactions",
    kind: "scalar",
    T: 8
  }]),
  SlackMentionTrigger = proto3.makeMessageType("aiserver.v1.SlackMentionTrigger", () => [{
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
  }]),
  SlackAnyReactionAddedTrigger = proto3.makeMessageType("aiserver.v1.SlackAnyReactionAddedTrigger", () => [{
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "only_owner_reactions",
    kind: "scalar",
    T: 8
  }]),
  EmailReceivedTrigger = proto3.makeMessageType("aiserver.v1.EmailReceivedTrigger", () => [{
    no: 1,
    name: "inbox_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "from_addresses",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "require_auth_pass",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  LinearTrigger = proto3.makeMessageType("aiserver.v1.LinearTrigger", () => [{
    no: 1,
    name: "issue_created",
    kind: "message",
    T: LinearIssueCreatedEvent,
    oneof: "event"
  }, {
    no: 2,
    name: "status_changed",
    kind: "message",
    T: LinearStatusChangedEvent,
    oneof: "event"
  }, {
    no: 3,
    name: "end_of_cycle",
    kind: "message",
    T: LinearEndOfCycleEvent,
    oneof: "event"
  }, {
    no: 4,
    name: "project_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "team_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  LinearIssueCreatedEvent = proto3.makeMessageType("aiserver.v1.LinearIssueCreatedEvent", []),
  LinearStatusChangedEvent = proto3.makeMessageType("aiserver.v1.LinearStatusChangedEvent", () => [{
    no: 1,
    name: "status_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  LinearEndOfCycleEvent = proto3.makeMessageType("aiserver.v1.LinearEndOfCycleEvent", () => [{
    no: 1,
    name: "cycle_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  WebhookTrigger = proto3.makeMessageType("aiserver.v1.WebhookTrigger", []),
  PagerDutyTrigger = proto3.makeMessageType("aiserver.v1.PagerDutyTrigger", () => [{
    no: 1,
    name: "incident_triggered",
    kind: "message",
    T: PagerDutyIncidentTriggeredEvent,
    oneof: "event"
  }, {
    no: 2,
    name: "incident_acknowledged",
    kind: "message",
    T: PagerDutyIncidentAcknowledgedEvent,
    oneof: "event"
  }, {
    no: 3,
    name: "incident_resolved",
    kind: "message",
    T: PagerDutyIncidentResolvedEvent,
    oneof: "event"
  }, {
    no: 4,
    name: "incident_escalated",
    kind: "message",
    T: PagerDutyIncidentEscalatedEvent,
    oneof: "event"
  }, {
    no: 5,
    name: "incident_any",
    kind: "message",
    T: PagerDutyIncidentAnyEvent,
    oneof: "event"
  }, {
    no: 6,
    name: "service_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  PagerDutyIncidentTriggeredEvent = proto3.makeMessageType("aiserver.v1.PagerDutyIncidentTriggeredEvent", []),
  PagerDutyIncidentAcknowledgedEvent = proto3.makeMessageType("aiserver.v1.PagerDutyIncidentAcknowledgedEvent", []),
  PagerDutyIncidentResolvedEvent = proto3.makeMessageType("aiserver.v1.PagerDutyIncidentResolvedEvent", []),
  PagerDutyIncidentEscalatedEvent = proto3.makeMessageType("aiserver.v1.PagerDutyIncidentEscalatedEvent", []),
  PagerDutyIncidentAnyEvent = proto3.makeMessageType("aiserver.v1.PagerDutyIncidentAnyEvent", []),
  SentryTrigger = proto3.makeMessageType("aiserver.v1.SentryTrigger", () => [{
    no: 1,
    name: "issue_created",
    kind: "message",
    T: SentryIssueCreatedEvent,
    oneof: "event"
  }, {
    no: 2,
    name: "issue_resolved",
    kind: "message",
    T: SentryIssueResolvedEvent,
    oneof: "event"
  }, {
    no: 3,
    name: "issue_assigned",
    kind: "message",
    T: SentryIssueAssignedEvent,
    oneof: "event"
  }, {
    no: 4,
    name: "issue_archived",
    kind: "message",
    T: SentryIssueArchivedEvent,
    oneof: "event"
  }, {
    no: 5,
    name: "issue_unresolved",
    kind: "message",
    T: SentryIssueUnresolvedEvent,
    oneof: "event"
  }, {
    no: 6,
    name: "issue_any",
    kind: "message",
    T: SentryIssueAnyEvent,
    oneof: "event"
  }, {
    no: 7,
    name: "project_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SentryIssueCreatedEvent = proto3.makeMessageType("aiserver.v1.SentryIssueCreatedEvent", []),
  SentryIssueResolvedEvent = proto3.makeMessageType("aiserver.v1.SentryIssueResolvedEvent", []),
  SentryIssueAssignedEvent = proto3.makeMessageType("aiserver.v1.SentryIssueAssignedEvent", []),
  SentryIssueArchivedEvent = proto3.makeMessageType("aiserver.v1.SentryIssueArchivedEvent", []),
  SentryIssueUnresolvedEvent = proto3.makeMessageType("aiserver.v1.SentryIssueUnresolvedEvent", []),
  SentryIssueAnyEvent = proto3.makeMessageType("aiserver.v1.SentryIssueAnyEvent", []),
  MicrosoftTeamsTrigger = proto3.makeMessageType("aiserver.v1.MicrosoftTeamsTrigger", () => [{
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "channel_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "message_contains",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "message_contains_is_regex",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "block_unauthenticated_teams_users",
    kind: "scalar",
    T: 8
  }]),
  MicrosoftTeamsChannelCreatedTrigger = proto3.makeMessageType("aiserver.v1.MicrosoftTeamsChannelCreatedTrigger", () => [{
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "channel_name_contains",
    kind: "scalar",
    T: 9
  }]),
  GitPrAction = proto3.makeMessageType("aiserver.v1.GitPrAction", []),
  PrCommentAction = proto3.makeMessageType("aiserver.v1.PrCommentAction", () => [{
    no: 1,
    name: "minimize_previous_comments",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allow_inline_comments",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "resolve_stale_threads",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "allow_approve",
    kind: "scalar",
    T: 8
  }]),
  ManageCheckRunAction = proto3.makeMessageType("aiserver.v1.ManageCheckRunAction", () => [{
    no: 1,
    name: "deterministic",
    kind: "scalar",
    T: 8
  }]),
  RequestReviewersAction = proto3.makeMessageType("aiserver.v1.RequestReviewersAction", []),
  ApprovePrAction = proto3.makeMessageType("aiserver.v1.ApprovePrAction", []),
  ReadSlackAction = proto3.makeMessageType("aiserver.v1.ReadSlackAction", []),
  ResolveReviewThreadsAction = proto3.makeMessageType("aiserver.v1.ResolveReviewThreadsAction", []),
  SlackAction = proto3.makeMessageType("aiserver.v1.SlackAction", () => [{
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generalized",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "respond_in_thread",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "post_as_thread",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "channels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  MicrosoftTeamsAction = proto3.makeMessageType("aiserver.v1.MicrosoftTeamsAction", () => [{
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "channel_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "generalized",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "respond_in_thread",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "post_as_thread",
    kind: "scalar",
    T: 8
  }]),
  ReadMicrosoftTeamsAction = proto3.makeMessageType("aiserver.v1.ReadMicrosoftTeamsAction", []),
  PlatformActionEntry = proto3.makeMessageType("aiserver.v1.PlatformActionEntry", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(PlatformActionScope)
  }, {
    no: 2,
    name: "action_index",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "action_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PlatformActionStatus)
  }, {
    no: 5,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "timestamp",
    kind: "scalar",
    T: 3
  }]),
  PlatformActionsPayload = proto3.makeMessageType("aiserver.v1.PlatformActionsPayload", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: PlatformActionEntry,
    repeated: !0
  }]),
  TriggerMetadataEntry = proto3.makeMessageType("aiserver.v1.TriggerMetadataEntry", () => [{
    no: 1,
    name: "trigger_type",
    kind: "enum",
    T: proto3.getEnumType(PlatformTriggerType)
  }, {
    no: 2,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  TriggerMetadataPayload = proto3.makeMessageType("aiserver.v1.TriggerMetadataPayload", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: TriggerMetadataEntry,
    repeated: !0
  }]),
  AutomationDeploySource = proto3.makeMessageType("aiserver.v1.AutomationDeploySource", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_instance_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "repo_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "tool_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  AutomationDeploySpec = proto3.makeMessageType("aiserver.v1.AutomationDeploySpec", () => [{
    no: 1,
    name: "version",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "source",
    kind: "message",
    T: AutomationDeploySource
  }, {
    no: 3,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(AutomationScope)
  }, {
    no: 8,
    name: "workflow",
    kind: "message",
    T: Workflow
  }, {
    no: 9,
    name: "managed_by",
    kind: "enum",
    T: proto3.getEnumType(AutomationManagedBy),
    opt: !0
  }]),
  ValidateAutomationSpecRequest = proto3.makeMessageType("aiserver.v1.ValidateAutomationSpecRequest", () => [{
    no: 1,
    name: "spec",
    kind: "message",
    T: AutomationDeploySpec
  }]),
  ValidateAutomationSpecResponse = proto3.makeMessageType("aiserver.v1.ValidateAutomationSpecResponse", () => [{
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
  ApplyAutomationSpecRequest = proto3.makeMessageType("aiserver.v1.ApplyAutomationSpecRequest", () => [{
    no: 1,
    name: "spec",
    kind: "message",
    T: AutomationDeploySpec
  }]),
  ApplyAutomationSpecResponse = proto3.makeMessageType("aiserver.v1.ApplyAutomationSpecResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: AutomationWithOwner
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  CreateAutomationRequest = proto3.makeMessageType("aiserver.v1.CreateAutomationRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workflow",
    kind: "message",
    T: Workflow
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
    T: proto3.getEnumType(AutomationScope),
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
    T: proto3.getEnumType(AutomationCreationSource)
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
  CreateAutomationResponse = proto3.makeMessageType("aiserver.v1.CreateAutomationResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: AutomationWithOwner
  }]),
  ListSandAutomationsRequest = proto3.makeMessageType("aiserver.v1.ListSandAutomationsRequest", () => [{
    no: 1,
    name: "sand_agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListAutomationsRequest = proto3.makeMessageType("aiserver.v1.ListAutomationsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListAutomationsResponse = proto3.makeMessageType("aiserver.v1.ListAutomationsResponse", () => [{
    no: 1,
    name: "workflows",
    kind: "message",
    T: AutomationWithOwner,
    repeated: !0
  }]),
  GetAutomationRequest = proto3.makeMessageType("aiserver.v1.GetAutomationRequest", () => [{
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
  RestrictedAutomationSummary = proto3.makeMessageType("aiserver.v1.RestrictedAutomationSummary", () => [{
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
  GetAutomationResponse = proto3.makeMessageType("aiserver.v1.GetAutomationResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: AutomationWithOwner,
    oneof: "result"
  }, {
    no: 2,
    name: "restricted_summary",
    kind: "message",
    T: RestrictedAutomationSummary,
    oneof: "result"
  }]),
  UpdateAutomationRequest = proto3.makeMessageType("aiserver.v1.UpdateAutomationRequest", () => [{
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "workflow",
    kind: "message",
    T: Workflow,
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
    T: proto3.getEnumType(AutomationScope),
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
  UpdateAutomationResponse = proto3.makeMessageType("aiserver.v1.UpdateAutomationResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: AutomationWithOwner
  }]),
  ReassignAutomationOwnerRequest = proto3.makeMessageType("aiserver.v1.ReassignAutomationOwnerRequest", () => [{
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
  ReassignAutomationOwnerResponse = proto3.makeMessageType("aiserver.v1.ReassignAutomationOwnerResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: AutomationWithOwner
  }]),
  UpdateAutomationAuthoringModeRequest = proto3.makeMessageType("aiserver.v1.UpdateAutomationAuthoringModeRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "managed_by",
    kind: "enum",
    T: proto3.getEnumType(AutomationManagedBy)
  }, {
    no: 3,
    name: "deploy_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateAutomationAuthoringModeResponse = proto3.makeMessageType("aiserver.v1.UpdateAutomationAuthoringModeResponse", () => [{
    no: 1,
    name: "workflow",
    kind: "message",
    T: AutomationWithOwner
  }]),
  DeleteAutomationRequest = proto3.makeMessageType("aiserver.v1.DeleteAutomationRequest", () => [{
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteAutomationResponse = proto3.makeMessageType("aiserver.v1.DeleteAutomationResponse", []),
  TestAutomationRequest = proto3.makeMessageType("aiserver.v1.TestAutomationRequest", () => [{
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
    no: 9,
    name: "webhook",
    kind: "message",
    T: WebhookSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 10,
    name: "slack_channel_created",
    kind: "message",
    T: SlackChannelCreatedSamplePayload,
    oneof: "sample_payload"
  }, {
    no: 11,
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
  CronSamplePayload = proto3.makeMessageType("aiserver.v1.CronSamplePayload", []),
  PullRequestSamplePayload = proto3.makeMessageType("aiserver.v1.PullRequestSamplePayload", () => [{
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
  PushSamplePayload = proto3.makeMessageType("aiserver.v1.PushSamplePayload", () => [{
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
  SlackSamplePayload = proto3.makeMessageType("aiserver.v1.SlackSamplePayload", () => [{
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
  LinearSamplePayload = proto3.makeMessageType("aiserver.v1.LinearSamplePayload", () => [{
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
  CICompletedSamplePayload = proto3.makeMessageType("aiserver.v1.CICompletedSamplePayload", () => [{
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
  SlackChannelCreatedSamplePayload = proto3.makeMessageType("aiserver.v1.SlackChannelCreatedSamplePayload", () => [{
    no: 1,
    name: "channel_name",
    kind: "scalar",
    T: 9
  }]),
  SlackReactionAddedSamplePayload = proto3.makeMessageType("aiserver.v1.SlackReactionAddedSamplePayload", () => [{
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
  EmailReceivedSamplePayload = proto3.makeMessageType("aiserver.v1.EmailReceivedSamplePayload", () => [{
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
  WebhookSamplePayload = proto3.makeMessageType("aiserver.v1.WebhookSamplePayload", () => [{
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
  SentrySamplePayload = proto3.makeMessageType("aiserver.v1.SentrySamplePayload", () => [{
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
  PagerDutySamplePayload = proto3.makeMessageType("aiserver.v1.PagerDutySamplePayload", () => [{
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
  MicrosoftTeamsSamplePayload = proto3.makeMessageType("aiserver.v1.MicrosoftTeamsSamplePayload", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  MicrosoftTeamsChannelCreatedSamplePayload = proto3.makeMessageType("aiserver.v1.MicrosoftTeamsChannelCreatedSamplePayload", () => [{
    no: 1,
    name: "channel_name",
    kind: "scalar",
    T: 9
  }]),
  TestAutomationResponse = proto3.makeMessageType("aiserver.v1.TestAutomationResponse", () => [{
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
  }])