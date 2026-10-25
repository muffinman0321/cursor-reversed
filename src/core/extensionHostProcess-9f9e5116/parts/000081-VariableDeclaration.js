var hje = t.makeMessageType("agent.v1.PiFindToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: fje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Eje
  }]),
  fje = t.makeMessageType("agent.v1.PiFindToolArgs", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Eje = t.makeMessageType("agent.v1.PiFindToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Rje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Sje,
    oneof: "result"
  }]),
  Rje = t.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }, {
    no: 3,
    name: "result_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  Sje = t.makeMessageType("agent.v1.PiFindToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var yje = t.makeMessageType("agent.v1.PiLsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Cje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Ije
  }]),
  Cje = t.makeMessageType("agent.v1.PiLsToolArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Ije = t.makeMessageType("agent.v1.PiLsToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Aje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Nje,
    oneof: "result"
  }]),
  Aje = t.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }, {
    no: 3,
    name: "entry_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  Nje = t.makeMessageType("agent.v1.PiLsToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var bU = t.makeMessageType("agent.v1.ConnectScmArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "github",
    kind: "message",
    T: bje,
    oneof: "target"
  }, {
    no: 3,
    name: "gitlab",
    kind: "message",
    T: Mje,
    oneof: "target"
  }, {
    no: 4,
    name: "bitbucket",
    kind: "message",
    T: Oje,
    oneof: "target"
  }, {
    no: 5,
    name: "azure_devops",
    kind: "message",
    T: Pje,
    oneof: "target"
  }, {
    no: 6,
    name: "reconnect",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "instance_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Mje = t.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Oje = t.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Pje = t.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
  bje = t.makeMessageType("agent.v1.ConnectScmGithub", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Dje
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Dje = t.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  Uje = t.makeMessageType("agent.v1.ConnectScmResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: wje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Lje,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: Gje,
    oneof: "result"
  }, {
    no: 4,
    name: "scm_target",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wje = t.makeMessageType("agent.v1.ConnectScmSuccess", []),
  Lje = t.makeMessageType("agent.v1.ConnectScmError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Gje = t.makeMessageType("agent.v1.ConnectScmRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  xje = t.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: bU
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Uje
  }]),
  Bje = t.makeMessageType("agent.v1.ConnectScmRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: bU
  }]),
  Fje = t.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: qje,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: Hje,
    oneof: "result"
  }, {
    no: 3,
    name: "failed",
    kind: "message",
    T: Vje,
    oneof: "result"
  }]),
  qje = t.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
    no: 1,
    name: "scm_target",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ConnectScmRequestResponse_Approved"
  }),
  Hje = t.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "recorded_args",
    kind: "message",
    T: bU,
    opt: !0
  }], {
    localName: "ConnectScmRequestResponse_Rejected"
  }),
  Vje = t.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }], {
    localName: "ConnectScmRequestResponse_Failed"
  });
T(), T();
var Wje = t.makeEnum("agent.v1.ConversationSearchSource", [{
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
  DU = t.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
  UU = t.makeMessageType("agent.v1.ConversationSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Kje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: zje,
    oneof: "result"
  }]),
  Kje = t.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
    no: 1,
    name: "hits",
    kind: "message",
    T: $je,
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
  $je = t.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
    T: t.getEnumType(Wje)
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
  zje = t.makeMessageType("agent.v1.ConversationSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Yje = t.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: DU
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: UU
  }]);
T();
var wU = t.makeEnum("agent.v1.GoalStatus", [{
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
  jje = t.makeMessageType("agent.v1.CreateGoalArgs", () => [{
    no: 1,
    name: "objective",
    kind: "scalar",
    T: 9
  }]),
  Xje = t.makeMessageType("agent.v1.CreateGoalSuccess", []),
  sj = t.makeMessageType("agent.v1.GoalError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Jje = t.makeMessageType("agent.v1.CreateGoalResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Xje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: sj,
    oneof: "result"
  }]),
  Qje = t.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: jje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Jje
  }]),
  Zje = t.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(wU)
  }]),
  eXe = t.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(wU)
  }]),
  nXe = t.makeMessageType("agent.v1.UpdateGoalResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: eXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: sj,
    oneof: "result"
  }]),
  aXe = t.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Zje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: nXe
  }]);
T();
var tXe = t.makeEnum("agent.v1.CreateAgentPlacementApprovalState", [{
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
  rXe = t.makeMessageType("agent.v1.GetAgentStatusArgs", () => [{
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
  sXe = t.makeMessageType("agent.v1.GetAgentStatusWorker", () => [{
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
  oXe = t.makeMessageType("agent.v1.GetAgentStatusSuccess", () => [{
    no: 1,
    name: "workers",
    kind: "message",
    T: sXe,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  iXe = t.makeMessageType("agent.v1.GetAgentStatusError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  lXe = t.makeMessageType("agent.v1.GetAgentStatusResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: oXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: iXe,
    oneof: "result"
  }]),
  mXe = t.makeMessageType("agent.v1.GetAgentStatusToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: rXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: lXe
  }]),
  cXe = t.makeMessageType("agent.v1.SendToAgentArgs", () => [{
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
  dXe = t.makeMessageType("agent.v1.SendToAgentSuccess", () => [{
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
    T: uXe,
    opt: !0
  }]),
  uXe = t.makeMessageType("agent.v1.SendToAgentRecipient", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(pXe)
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
  pXe = t.makeEnum("agent.v1.SendToAgentRecipient.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_MAIN_BOT",
    localName: "MAIN_BOT"
  }]),
  _Xe = t.makeMessageType("agent.v1.SendToAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  TXe = t.makeMessageType("agent.v1.SendToAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: dXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: _Xe,
    oneof: "result"
  }]),
  gXe = t.makeMessageType("agent.v1.SendToAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: cXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: TXe
  }]),
  kXe = t.makeMessageType("agent.v1.ReadAgentTranscriptArgs", () => [{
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
  vXe = t.makeMessageType("agent.v1.ReadAgentTranscriptSuccess", () => [{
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
  hXe = t.makeMessageType("agent.v1.ReadAgentTranscriptError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  fXe = t.makeMessageType("agent.v1.ReadAgentTranscriptResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: vXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: hXe,
    oneof: "result"
  }]),
  EXe = t.makeMessageType("agent.v1.ReadAgentTranscriptToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: kXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: fXe
  }]),
  RXe = t.makeMessageType("agent.v1.CreateAgentArgs", () => [{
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
  SXe = t.makeMessageType("agent.v1.CreateAgentSuccess", () => [{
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
  yXe = t.makeMessageType("agent.v1.CreateAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "placement_approval_state",
    kind: "enum",
    T: t.getEnumType(tXe),
    opt: !0
  }]),
  CXe = t.makeMessageType("agent.v1.CreateAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: yXe,
    oneof: "result"
  }]),
  IXe = t.makeMessageType("agent.v1.CreateAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: RXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CXe
  }]),
  AXe = t.makeMessageType("agent.v1.StopAgentArgs", () => [{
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
  NXe = t.makeMessageType("agent.v1.StopAgentSuccess", () => [{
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
  MXe = t.makeMessageType("agent.v1.StopAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  OXe = t.makeMessageType("agent.v1.StopAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: NXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: MXe,
    oneof: "result"
  }]),
  PXe = t.makeMessageType("agent.v1.StopAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: AXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: OXe
  }]),
  oj = t.makeMessageType("agent.v1.TrackedTaskDocumentInput", () => [{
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
  ij = t.makeMessageType("agent.v1.TrackedTaskUrlInput", () => [{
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
  LU = t.makeMessageType("agent.v1.TrackedTaskLinkInput", () => [{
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
    T: oj,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: ij,
    oneof: "target"
  }]),
  bXe = t.makeMessageType("agent.v1.TrackedTaskPrLinkView", () => [{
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
  DXe = t.makeMessageType("agent.v1.TrackedTaskLinkView", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "pr",
    kind: "message",
    T: bXe,
    oneof: "target"
  }, {
    no: 3,
    name: "document",
    kind: "message",
    T: oj,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: ij,
    oneof: "target"
  }]),
  UXe = t.makeMessageType("agent.v1.TrackedTaskView", () => [{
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
    T: DXe,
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
  lj = t.makeMessageType("agent.v1.TrackedTaskStatusView", () => [{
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
  wXe = t.makeMessageType("agent.v1.TrackedTaskMemberView", () => [{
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
  LXe = t.makeMessageType("agent.v1.ListTrackedTasksArgs", () => [{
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
  GXe = t.makeMessageType("agent.v1.ListTrackedTasksSuccess", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: UXe,
    repeated: !0
  }, {
    no: 2,
    name: "statuses",
    kind: "message",
    T: lj,
    repeated: !0
  }, {
    no: 3,
    name: "members",
    kind: "message",
    T: wXe,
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
  xXe = t.makeMessageType("agent.v1.ListTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  BXe = t.makeMessageType("agent.v1.ListTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: xXe,
    oneof: "result"
  }]),
  FXe = t.makeMessageType("agent.v1.ListTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: LXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: BXe
  }]),
  qXe = t.makeMessageType("agent.v1.NewTrackedTask", () => [{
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
    T: LU,
    repeated: !0
  }]),
  HXe = t.makeMessageType("agent.v1.CreateTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tasks",
    kind: "message",
    T: qXe,
    repeated: !0
  }]),
  VXe = t.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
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
  WXe = t.makeMessageType("agent.v1.CreateTrackedTasksSuccess", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: VXe,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  KXe = t.makeMessageType("agent.v1.CreateTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  $Xe = t.makeMessageType("agent.v1.CreateTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: KXe,
    oneof: "result"
  }]),
  zXe = t.makeMessageType("agent.v1.CreateTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: HXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: $Xe
  }]),
  YXe = t.makeMessageType("agent.v1.TrackedTaskPosition", () => [{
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
  jXe = t.makeMessageType("agent.v1.TrackedTaskUpdate", () => [{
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
    T: YXe,
    opt: !0
  }, {
    no: 7,
    name: "add_links",
    kind: "message",
    T: LU,
    repeated: !0
  }, {
    no: 8,
    name: "remove_links",
    kind: "message",
    T: LU,
    repeated: !0
  }, {
    no: 9,
    name: "version",
    kind: "scalar",
    T: 4
  }]),
  XXe = t.makeMessageType("agent.v1.UpdateTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "updates",
    kind: "message",
    T: jXe,
    repeated: !0
  }]),
  JXe = t.makeMessageType("agent.v1.TrackedTaskConflict", () => [{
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
  QXe = t.makeMessageType("agent.v1.TrackedTaskUpdated", () => [{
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
  ZXe = t.makeMessageType("agent.v1.UpdateTrackedTasksSuccess", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: QXe,
    repeated: !0
  }, {
    no: 2,
    name: "conflicts",
    kind: "message",
    T: JXe,
    repeated: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  eJe = t.makeMessageType("agent.v1.UpdateTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  nJe = t.makeMessageType("agent.v1.UpdateTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ZXe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: eJe,
    oneof: "result"
  }]),
  aJe = t.makeMessageType("agent.v1.UpdateTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: XXe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: nJe
  }]),
  tJe = t.makeMessageType("agent.v1.DeleteTrackedTasksArgs", () => [{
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
  rJe = t.makeMessageType("agent.v1.DeleteTrackedTasksSuccess", () => [{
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
  sJe = t.makeMessageType("agent.v1.DeleteTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  oJe = t.makeMessageType("agent.v1.DeleteTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: rJe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: sJe,
    oneof: "result"
  }]),
  iJe = t.makeMessageType("agent.v1.DeleteTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: tJe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: oJe
  }]),
  lJe = t.makeMessageType("agent.v1.TrackedTaskStatusInput", () => [{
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
  mJe = t.makeMessageType("agent.v1.UpdateTrackedTaskStatusesArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "statuses",
    kind: "message",
    T: lJe,
    repeated: !0
  }]),
  cJe = t.makeMessageType("agent.v1.UpdateTrackedTaskStatusesSuccess", () => [{
    no: 1,
    name: "statuses",
    kind: "message",
    T: lj,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  dJe = t.makeMessageType("agent.v1.UpdateTrackedTaskStatusesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  uJe = t.makeMessageType("agent.v1.UpdateTrackedTaskStatusesResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: cJe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: dJe,
    oneof: "result"
  }]),
  pJe = t.makeMessageType("agent.v1.UpdateTrackedTaskStatusesToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: mJe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: uJe
  }]);
T();
var _Je = t.makeEnum("agent.v1.WriteCanvasFailReason", [{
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
  TJe = t.makeEnum("agent.v1.ReadCanvasFailReason", [{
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
  mj = t.makeMessageType("agent.v1.CloudCanvasToolDiagnosticPosition", () => [{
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
  gJe = t.makeMessageType("agent.v1.CloudCanvasToolDiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: mj
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: mj
  }]),
  kJe = t.makeMessageType("agent.v1.CloudCanvasToolDiagnostic", () => [{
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
    T: gJe,
    opt: !0
  }]),
  vJe = t.makeMessageType("agent.v1.WriteCanvasArgs", () => [{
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
  hJe = t.makeMessageType("agent.v1.WriteCanvasSuccess", () => [{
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
  fJe = t.makeMessageType("agent.v1.WriteCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(_Je)
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: kJe,
    repeated: !0
  }, {
    no: 3,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  EJe = t.makeMessageType("agent.v1.WriteCanvasResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: hJe,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: fJe,
    oneof: "result"
  }]),
  RJe = t.makeMessageType("agent.v1.WriteCanvasToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: vJe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: EJe
  }]),
  SJe = t.makeMessageType("agent.v1.ReadCanvasArgs", () => [{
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
  yJe = t.makeMessageType("agent.v1.ReadCanvasSuccess", () => [{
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
  CJe = t.makeMessageType("agent.v1.ReadCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(TJe)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  IJe = t.makeMessageType("agent.v1.ReadCanvasResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: yJe,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: CJe,
    oneof: "result"
  }]),
  AJe = t.makeMessageType("agent.v1.ReadCanvasToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SJe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: IJe
  }]);
T();
var NJe = t.makeMessageType("agent.v1.GenerateVideoArgs", () => [{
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
  MJe = t.makeMessageType("agent.v1.GenerateVideoResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: OJe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PJe,
    oneof: "result"
  }]),
  OJe = t.makeMessageType("agent.v1.GenerateVideoSuccess", () => [{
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
  PJe = t.makeMessageType("agent.v1.GenerateVideoError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  bJe = t.makeMessageType("agent.v1.GenerateVideoToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: NJe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: MJe
  }]);
T();