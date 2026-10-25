ConnectScmRequestResponse_Rejected = proto3.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "recorded_args",
    kind: "message",
    T: ConnectScmArgs,
    opt: !0
  }], {
    localName: "ConnectScmRequestResponse_Rejected"
  }),
  ConnectScmRequestResponse_Failed = proto3.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }], {
    localName: "ConnectScmRequestResponse_Failed"
  }),
  ConversationSearchSource = proto3.makeEnum("agent.v1.ConversationSearchSource", [{
    no: 0,
    name: "CONVERSATION_SEARCH_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONVERSATION_SEARCH_SOURCE_LOCAL",
    localName: "LOCAL"
  }, {
    no: 2,
    name: "CONVERSATION_SEARCH_SOURCE_CLOUD_CACHE",
    localName: "CLOUD_CACHE"
  }]),
  ConversationSearchArgs = proto3.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ConversationSearchResult = proto3.makeMessageType("agent.v1.ConversationSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ConversationSearchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ConversationSearchError,
    oneof: "result"
  }]),
  ConversationSearchSuccess = proto3.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
    no: 1,
    name: "hits",
    kind: "message",
    T: ConversationSearchHit,
    repeated: !0
  }, {
    no: 2,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "partial",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "rebuilding",
    kind: "scalar",
    T: 8
  }]),
  ConversationSearchHit = proto3.makeMessageType("agent.v1.ConversationSearchHit", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(ConversationSearchSource)
  }, {
    no: 4,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "snippet",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConversationSearchError = proto3.makeMessageType("agent.v1.ConversationSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SearchConversationsToolCall = proto3.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ConversationSearchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ConversationSearchResult
  }]),
  GoalStatus = proto3.makeEnum("agent.v1.GoalStatus", [{
    no: 0,
    name: "GOAL_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GOAL_STATUS_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "GOAL_STATUS_PAUSED",
    localName: "PAUSED"
  }, {
    no: 3,
    name: "GOAL_STATUS_COMPLETE",
    localName: "COMPLETE"
  }, {
    no: 4,
    name: "GOAL_STATUS_CLEARED",
    localName: "CLEARED"
  }]),
  CreateGoalArgs = proto3.makeMessageType("agent.v1.CreateGoalArgs", () => [{
    no: 1,
    name: "objective",
    kind: "scalar",
    T: 9
  }]),
  CreateGoalSuccess = proto3.makeMessageType("agent.v1.CreateGoalSuccess", []),
  GoalError = proto3.makeMessageType("agent.v1.GoalError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  CreateGoalResult = proto3.makeMessageType("agent.v1.CreateGoalResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CreateGoalSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GoalError,
    oneof: "result"
  }]),
  CreateGoalToolCall = proto3.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CreateGoalArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CreateGoalResult
  }]),
  UpdateGoalArgs = proto3.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GoalStatus)
  }]),
  UpdateGoalSuccess = proto3.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GoalStatus)
  }]),
  UpdateGoalResult = proto3.makeMessageType("agent.v1.UpdateGoalResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: UpdateGoalSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GoalError,
    oneof: "result"
  }]),
  UpdateGoalToolCall = proto3.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: UpdateGoalArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: UpdateGoalResult
  }]),
  CreateAgentPlacementApprovalState = proto3.makeEnum("agent.v1.CreateAgentPlacementApprovalState", [{
    no: 0,
    name: "CREATE_AGENT_PLACEMENT_APPROVAL_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREATE_AGENT_PLACEMENT_APPROVAL_STATE_REQUIRED",
    localName: "REQUIRED"
  }, {
    no: 2,
    name: "CREATE_AGENT_PLACEMENT_APPROVAL_STATE_DENIED",
    localName: "DENIED"
  }]),
  GetAgentStatusArgs = proto3.makeMessageType("agent.v1.GetAgentStatusArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetAgentStatusWorker = proto3.makeMessageType("agent.v1.GetAgentStatusWorker", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "lifecycle",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "turn_in_flight",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "last_terminal_turn_status",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "last_activity_at_ms",
    kind: "scalar",
    T: 4
  }]),
  GetAgentStatusSuccess = proto3.makeMessageType("agent.v1.GetAgentStatusSuccess", () => [{
    no: 1,
    name: "workers",
    kind: "message",
    T: GetAgentStatusWorker,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  GetAgentStatusError = proto3.makeMessageType("agent.v1.GetAgentStatusError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GetAgentStatusResult = proto3.makeMessageType("agent.v1.GetAgentStatusResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GetAgentStatusSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GetAgentStatusError,
    oneof: "result"
  }]),
  GetAgentStatusToolCall = proto3.makeMessageType("agent.v1.GetAgentStatusToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: GetAgentStatusArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GetAgentStatusResult
  }]),
  SendToAgentArgs = proto3.makeMessageType("agent.v1.SendToAgentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "delivery",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "tracked_task_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SendToAgentSuccess = proto3.makeMessageType("agent.v1.SendToAgentSuccess", () => [{
    no: 1,
    name: "worker_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "delivered_as",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "recipient",
    kind: "message",
    T: SendToAgentRecipient,
    opt: !0
  }]),
  SendToAgentRecipient = proto3.makeMessageType("agent.v1.SendToAgentRecipient", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(SendToAgentRecipient_Kind)
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }]),
  SendToAgentRecipient_Kind = proto3.makeEnum("agent.v1.SendToAgentRecipient.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_MAIN_BOT",
    localName: "MAIN_BOT"
  }]),
  SendToAgentError = proto3.makeMessageType("agent.v1.SendToAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SendToAgentResult = proto3.makeMessageType("agent.v1.SendToAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SendToAgentSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SendToAgentError,
    oneof: "result"
  }]),
  SendToAgentToolCall = proto3.makeMessageType("agent.v1.SendToAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SendToAgentArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SendToAgentResult
  }]),
  ReadAgentTranscriptArgs = proto3.makeMessageType("agent.v1.ReadAgentTranscriptArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "max_turns",
    kind: "scalar",
    T: 13
  }]),
  ReadAgentTranscriptSuccess = proto3.makeMessageType("agent.v1.ReadAgentTranscriptSuccess", () => [{
    no: 1,
    name: "transcript",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  ReadAgentTranscriptError = proto3.makeMessageType("agent.v1.ReadAgentTranscriptError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ReadAgentTranscriptResult = proto3.makeMessageType("agent.v1.ReadAgentTranscriptResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadAgentTranscriptSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReadAgentTranscriptError,
    oneof: "result"
  }]),
  ReadAgentTranscriptToolCall = proto3.makeMessageType("agent.v1.ReadAgentTranscriptToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadAgentTranscriptArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadAgentTranscriptResult
  }]),
  CreateAgentArgs = proto3.makeMessageType("agent.v1.CreateAgentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "machine_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "worker_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "pool",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "labels",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 10,
    name: "environment_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "environment_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "tracked_task_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CreateAgentSuccess = proto3.makeMessageType("agent.v1.CreateAgentSuccess", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  CreateAgentError = proto3.makeMessageType("agent.v1.CreateAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "placement_approval_state",
    kind: "enum",
    T: proto3.getEnumType(CreateAgentPlacementApprovalState),
    opt: !0
  }]),
  CreateAgentResult = proto3.makeMessageType("agent.v1.CreateAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CreateAgentSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: CreateAgentError,
    oneof: "result"
  }]),
  CreateAgentToolCall = proto3.makeMessageType("agent.v1.CreateAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CreateAgentArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CreateAgentResult
  }]),
  StopAgentArgs = proto3.makeMessageType("agent.v1.StopAgentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  StopAgentSuccess = proto3.makeMessageType("agent.v1.StopAgentSuccess", () => [{
    no: 1,
    name: "worker_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  StopAgentError = proto3.makeMessageType("agent.v1.StopAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  StopAgentResult = proto3.makeMessageType("agent.v1.StopAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: StopAgentSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: StopAgentError,
    oneof: "result"
  }]),
  StopAgentToolCall = proto3.makeMessageType("agent.v1.StopAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: StopAgentArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: StopAgentResult
  }]),
  TrackedTaskDocumentInput = proto3.makeMessageType("agent.v1.TrackedTaskDocumentInput", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TrackedTaskUrlInput = proto3.makeMessageType("agent.v1.TrackedTaskUrlInput", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TrackedTaskLinkInput = proto3.makeMessageType("agent.v1.TrackedTaskLinkInput", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 3,
    name: "document",
    kind: "message",
    T: TrackedTaskDocumentInput,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: TrackedTaskUrlInput,
    oneof: "target"
  }]),
  TrackedTaskPrLinkView = proto3.makeMessageType("agent.v1.TrackedTaskPrLinkView", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "opened_by_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "counts_for_completion",
    kind: "scalar",
    T: 8
  }]),
  TrackedTaskLinkView = proto3.makeMessageType("agent.v1.TrackedTaskLinkView", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "pr",
    kind: "message",
    T: TrackedTaskPrLinkView,
    oneof: "target"
  }, {
    no: 3,
    name: "document",
    kind: "message",
    T: TrackedTaskDocumentInput,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: TrackedTaskUrlInput,
    oneof: "target"
  }]),
  TrackedTaskView = proto3.makeMessageType("agent.v1.TrackedTaskView", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status_label",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "parent_key",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "links",
    kind: "message",
    T: TrackedTaskLinkView,
    repeated: !0
  }, {
    no: 8,
    name: "updated_at_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 9,
    name: "owner_session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "version",
    kind: "scalar",
    T: 4
  }]),
  TrackedTaskStatusView = proto3.makeMessageType("agent.v1.TrackedTaskStatusView", () => [{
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
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "task_count",
    kind: "scalar",
    T: 13
  }]),
  TrackedTaskMemberView = proto3.makeMessageType("agent.v1.TrackedTaskMemberView", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_you",
    kind: "scalar",
    T: 8
  }]),
  ListTrackedTasksArgs = proto3.makeMessageType("agent.v1.ListTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "status_categories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "linked_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListTrackedTasksSuccess = proto3.makeMessageType("agent.v1.ListTrackedTasksSuccess", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: TrackedTaskView,
    repeated: !0
  }, {
    no: 2,
    name: "statuses",
    kind: "message",
    T: TrackedTaskStatusView,
    repeated: !0
  }, {
    no: 3,
    name: "members",
    kind: "message",
    T: TrackedTaskMemberView,
    repeated: !0
  }, {
    no: 4,
    name: "older_closed_count",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "matching_count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  ListTrackedTasksError = proto3.makeMessageType("agent.v1.ListTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ListTrackedTasksResult = proto3.makeMessageType("agent.v1.ListTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ListTrackedTasksSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ListTrackedTasksError,
    oneof: "result"
  }]),
  ListTrackedTasksToolCall = proto3.makeMessageType("agent.v1.ListTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ListTrackedTasksArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ListTrackedTasksResult
  }]),
  NewTrackedTask = proto3.makeMessageType("agent.v1.NewTrackedTask", () => [{
    no: 1,
    name: "client_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "parent",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "links",
    kind: "message",
    T: TrackedTaskLinkInput,
    repeated: !0
  }]),
  CreateTrackedTasksArgs = proto3.makeMessageType("agent.v1.CreateTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tasks",
    kind: "message",
    T: NewTrackedTask,
    repeated: !0
  }]),
  TrackedTaskCreated = proto3.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
    no: 1,
    name: "client_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 4
  }]),
  CreateTrackedTasksSuccess = proto3.makeMessageType("agent.v1.CreateTrackedTasksSuccess", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: TrackedTaskCreated,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  CreateTrackedTasksError = proto3.makeMessageType("agent.v1.CreateTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  CreateTrackedTasksResult = proto3.makeMessageType("agent.v1.CreateTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CreateTrackedTasksSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: CreateTrackedTasksError,
    oneof: "result"
  }]),
  CreateTrackedTasksToolCall = proto3.makeMessageType("agent.v1.CreateTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CreateTrackedTasksArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CreateTrackedTasksResult
  }]),
  TrackedTaskPosition = proto3.makeMessageType("agent.v1.TrackedTaskPosition", () => [{
    no: 1,
    name: "before_key",
    kind: "scalar",
    T: 9,
    oneof: "anchor"
  }, {
    no: 2,
    name: "after_key",
    kind: "scalar",
    T: 9,
    oneof: "anchor"
  }]),
  TrackedTaskUpdate = proto3.makeMessageType("agent.v1.TrackedTaskUpdate", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "parent",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "position",
    kind: "message",
    T: TrackedTaskPosition,
    opt: !0
  }, {
    no: 7,
    name: "add_links",
    kind: "message",
    T: TrackedTaskLinkInput,
    repeated: !0
  }, {
    no: 8,
    name: "remove_links",
    kind: "message",
    T: TrackedTaskLinkInput,
    repeated: !0
  }, {
    no: 9,
    name: "version",
    kind: "scalar",
    T: 4
  }]),
  UpdateTrackedTasksArgs = proto3.makeMessageType("agent.v1.UpdateTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "updates",
    kind: "message",
    T: TrackedTaskUpdate,
    repeated: !0
  }]),
  TrackedTaskConflict = proto3.makeMessageType("agent.v1.TrackedTaskConflict", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "field",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "current_value",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "changed_by",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "changed_at_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "current_version",
    kind: "scalar",
    T: 4
  }]),
  TrackedTaskUpdated = proto3.makeMessageType("agent.v1.TrackedTaskUpdated", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version",
    kind: "scalar",
    T: 4
  }]),
  UpdateTrackedTasksSuccess = proto3.makeMessageType("agent.v1.UpdateTrackedTasksSuccess", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: TrackedTaskUpdated,
    repeated: !0
  }, {
    no: 2,
    name: "conflicts",
    kind: "message",
    T: TrackedTaskConflict,
    repeated: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  UpdateTrackedTasksError = proto3.makeMessageType("agent.v1.UpdateTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  UpdateTrackedTasksResult = proto3.makeMessageType("agent.v1.UpdateTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: UpdateTrackedTasksSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: UpdateTrackedTasksError,
    oneof: "result"
  }]),
  UpdateTrackedTasksToolCall = proto3.makeMessageType("agent.v1.UpdateTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: UpdateTrackedTasksArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: UpdateTrackedTasksResult
  }]),
  DeleteTrackedTasksArgs = proto3.makeMessageType("agent.v1.DeleteTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  DeleteTrackedTasksSuccess = proto3.makeMessageType("agent.v1.DeleteTrackedTasksSuccess", () => [{
    no: 1,
    name: "deleted_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "unparented_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  DeleteTrackedTasksError = proto3.makeMessageType("agent.v1.DeleteTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  DeleteTrackedTasksResult = proto3.makeMessageType("agent.v1.DeleteTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: DeleteTrackedTasksSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: DeleteTrackedTasksError,
    oneof: "result"
  }]),
  DeleteTrackedTasksToolCall = proto3.makeMessageType("agent.v1.DeleteTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: DeleteTrackedTasksArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: DeleteTrackedTasksResult
  }]),
  TrackedTaskStatusInput = proto3.makeMessageType("agent.v1.TrackedTaskStatusInput", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "icon",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "category",
    kind: "scalar",
    T: 9
  }]),
  UpdateTrackedTaskStatusesArgs = proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "statuses",
    kind: "message",
    T: TrackedTaskStatusInput,
    repeated: !0
  }]),
  UpdateTrackedTaskStatusesSuccess = proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesSuccess", () => [{
    no: 1,
    name: "statuses",
    kind: "message",
    T: TrackedTaskStatusView,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  UpdateTrackedTaskStatusesError = proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  UpdateTrackedTaskStatusesResult = proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: UpdateTrackedTaskStatusesSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: UpdateTrackedTaskStatusesError,
    oneof: "result"
  }]),
  UpdateTrackedTaskStatusesToolCall = proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: UpdateTrackedTaskStatusesArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: UpdateTrackedTaskStatusesResult
  }]),
  WriteCanvasFailReason = proto3.makeEnum("agent.v1.WriteCanvasFailReason", [{
    no: 0,
    name: "WRITE_CANVAS_FAIL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "WRITE_CANVAS_FAIL_REASON_TYPECHECK_FAILED",
    localName: "TYPECHECK_FAILED"
  }, {
    no: 2,
    name: "WRITE_CANVAS_FAIL_REASON_COMPILE_FAILED",
    localName: "COMPILE_FAILED"
  }, {
    no: 3,
    name: "WRITE_CANVAS_FAIL_REASON_TOO_LARGE",
    localName: "TOO_LARGE"
  }, {
    no: 4,
    name: "WRITE_CANVAS_FAIL_REASON_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 5,
    name: "WRITE_CANVAS_FAIL_REASON_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 6,
    name: "WRITE_CANVAS_FAIL_REASON_REFUSED",
    localName: "REFUSED"
  }]),
  ReadCanvasFailReason = proto3.makeEnum("agent.v1.ReadCanvasFailReason", [{
    no: 0,
    name: "READ_CANVAS_FAIL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "READ_CANVAS_FAIL_REASON_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "READ_CANVAS_FAIL_REASON_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 3,
    name: "READ_CANVAS_FAIL_REASON_REFUSED",
    localName: "REFUSED"
  }, {
    no: 4,
    name: "READ_CANVAS_FAIL_REASON_INVALID_REFERENCE",
    localName: "INVALID_REFERENCE"
  }]),
  CloudCanvasToolDiagnosticPosition = proto3.makeMessageType("agent.v1.CloudCanvasToolDiagnosticPosition", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "character",
    kind: "scalar",
    T: 5
  }]),
  CloudCanvasToolDiagnosticRange = proto3.makeMessageType("agent.v1.CloudCanvasToolDiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: CloudCanvasToolDiagnosticPosition
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: CloudCanvasToolDiagnosticPosition
  }]),
  CloudCanvasToolDiagnostic = proto3.makeMessageType("agent.v1.CloudCanvasToolDiagnostic", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "severity",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "range",
    kind: "message",
    T: CloudCanvasToolDiagnosticRange,
    opt: !0
  }]),
  WriteCanvasArgs = proto3.makeMessageType("agent.v1.WriteCanvasArgs", () => [{
    no: 1,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WriteCanvasSuccess = proto3.makeMessageType("agent.v1.WriteCanvasSuccess", () => [{
    no: 1,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  WriteCanvasFailure = proto3.makeMessageType("agent.v1.WriteCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(WriteCanvasFailReason)
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: CloudCanvasToolDiagnostic,
    repeated: !0
  }, {
    no: 3,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WriteCanvasResult = proto3.makeMessageType("agent.v1.WriteCanvasResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WriteCanvasSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: WriteCanvasFailure,
    oneof: "result"
  }]),
  WriteCanvasToolCall = proto3.makeMessageType("agent.v1.WriteCanvasToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WriteCanvasArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WriteCanvasResult
  }]),
  ReadCanvasArgs = proto3.makeMessageType("agent.v1.ReadCanvasArgs", () => [{
    no: 1,
    name: "canvas_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadCanvasSuccess = proto3.makeMessageType("agent.v1.ReadCanvasSuccess", () => [{
    no: 1,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  ReadCanvasFailure = proto3.makeMessageType("agent.v1.ReadCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(ReadCanvasFailReason)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadCanvasResult = proto3.makeMessageType("agent.v1.ReadCanvasResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadCanvasSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: ReadCanvasFailure,
    oneof: "result"
  }]),
  ReadCanvasToolCall = proto3.makeMessageType("agent.v1.ReadCanvasToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadCanvasArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadCanvasResult
  }]),
  GenerateVideoArgs = proto3.makeMessageType("agent.v1.GenerateVideoArgs", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "image_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "reference_image_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "duration_seconds",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 6,
    name: "aspect_ratio",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "resolution",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "last_frame_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GenerateVideoResult = proto3.makeMessageType("agent.v1.GenerateVideoResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GenerateVideoSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GenerateVideoError,
    oneof: "result"
  }]),
  GenerateVideoSuccess = proto3.makeMessageType("agent.v1.GenerateVideoSuccess", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "duration_seconds",
    kind: "scalar",
    T: 13
  }]),
  GenerateVideoError = proto3.makeMessageType("agent.v1.GenerateVideoError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GenerateVideoToolCall = proto3.makeMessageType("agent.v1.GenerateVideoToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: GenerateVideoArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GenerateVideoResult
  }]),
  XSearchArgs = proto3.makeMessageType("agent.v1.XSearchArgs", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "from_date",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "to_date",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "allowed_x_handles",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "excluded_x_handles",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  XSearchResult = proto3.makeMessageType("agent.v1.XSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: XSearchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: XSearchError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: XSearchRejected,
    oneof: "result"
  }]),
  XSearchSuccess = proto3.makeMessageType("agent.v1.XSearchSuccess", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "citations",
    kind: "message",
    T: XSearchCitation,
    repeated: !0
  }]),
  XSearchCitation = proto3.makeMessageType("agent.v1.XSearchCitation", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  XSearchError = proto3.makeMessageType("agent.v1.XSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  XSearchRejected = proto3.makeMessageType("agent.v1.XSearchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }])