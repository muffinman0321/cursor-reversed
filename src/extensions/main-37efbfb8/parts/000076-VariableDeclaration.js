const oI = ws.makeEnum("agent.v1.CreateAgentPlacementApprovalState", [{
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
      rI = ws.makeMessageType("agent.v1.GetAgentStatusArgs", () => [{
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
      iI = ws.makeMessageType("agent.v1.GetAgentStatusWorker", () => [{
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
      mI = ws.makeMessageType("agent.v1.GetAgentStatusSuccess", () => [{
        no: 1,
        name: "workers",
        kind: "message",
        T: iI,
        repeated: !0
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      dI = ws.makeMessageType("agent.v1.GetAgentStatusError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      lI = ws.makeMessageType("agent.v1.GetAgentStatusResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: mI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: dI,
        oneof: "result"
      }]),
      pI = ws.makeMessageType("agent.v1.GetAgentStatusToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: rI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: lI
      }]),
      cI = ws.makeMessageType("agent.v1.SendToAgentArgs", () => [{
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
      uI = ws.makeMessageType("agent.v1.SendToAgentSuccess", () => [{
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
        T: TI,
        opt: !0
      }]),
      TI = ws.makeMessageType("agent.v1.SendToAgentRecipient", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(_I)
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
      _I = ws.makeEnum("agent.v1.SendToAgentRecipient.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_MAIN_BOT",
        localName: "MAIN_BOT"
      }]),
      gI = ws.makeMessageType("agent.v1.SendToAgentError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      kI = ws.makeMessageType("agent.v1.SendToAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: uI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: gI,
        oneof: "result"
      }]),
      hI = ws.makeMessageType("agent.v1.SendToAgentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: cI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: kI
      }]),
      fI = ws.makeMessageType("agent.v1.ReadAgentTranscriptArgs", () => [{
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
      vI = ws.makeMessageType("agent.v1.ReadAgentTranscriptSuccess", () => [{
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
      EI = ws.makeMessageType("agent.v1.ReadAgentTranscriptError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      yI = ws.makeMessageType("agent.v1.ReadAgentTranscriptResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: vI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: EI,
        oneof: "result"
      }]),
      SI = ws.makeMessageType("agent.v1.ReadAgentTranscriptToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: fI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: yI
      }]),
      RI = ws.makeMessageType("agent.v1.CreateAgentArgs", () => [{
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
      NI = ws.makeMessageType("agent.v1.CreateAgentSuccess", () => [{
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
      CI = ws.makeMessageType("agent.v1.CreateAgentError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "placement_approval_state",
        kind: "enum",
        T: ws.getEnumType(oI),
        opt: !0
      }]),
      II = ws.makeMessageType("agent.v1.CreateAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: NI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: CI,
        oneof: "result"
      }]),
      bI = ws.makeMessageType("agent.v1.CreateAgentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: RI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: II
      }]),
      wI = ws.makeMessageType("agent.v1.StopAgentArgs", () => [{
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
      AI = ws.makeMessageType("agent.v1.StopAgentSuccess", () => [{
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
      OI = ws.makeMessageType("agent.v1.StopAgentError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      MI = ws.makeMessageType("agent.v1.StopAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: AI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: OI,
        oneof: "result"
      }]),
      PI = ws.makeMessageType("agent.v1.StopAgentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: MI
      }]),
      DI = ws.makeMessageType("agent.v1.TrackedTaskDocumentInput", () => [{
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
      UI = ws.makeMessageType("agent.v1.TrackedTaskUrlInput", () => [{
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
      FI = ws.makeMessageType("agent.v1.TrackedTaskLinkInput", () => [{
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
        T: DI,
        oneof: "target"
      }, {
        no: 4,
        name: "url",
        kind: "message",
        T: UI,
        oneof: "target"
      }]),
      LI = ws.makeMessageType("agent.v1.TrackedTaskPrLinkView", () => [{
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
      xI = ws.makeMessageType("agent.v1.TrackedTaskLinkView", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9,
        oneof: "target"
      }, {
        no: 2,
        name: "pr",
        kind: "message",
        T: LI,
        oneof: "target"
      }, {
        no: 3,
        name: "document",
        kind: "message",
        T: DI,
        oneof: "target"
      }, {
        no: 4,
        name: "url",
        kind: "message",
        T: UI,
        oneof: "target"
      }]),
      GI = ws.makeMessageType("agent.v1.TrackedTaskView", () => [{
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
        T: xI,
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
      BI = ws.makeMessageType("agent.v1.TrackedTaskStatusView", () => [{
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
      qI = ws.makeMessageType("agent.v1.TrackedTaskMemberView", () => [{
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
      VI = ws.makeMessageType("agent.v1.ListTrackedTasksArgs", () => [{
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
      WI = ws.makeMessageType("agent.v1.ListTrackedTasksSuccess", () => [{
        no: 1,
        name: "tasks",
        kind: "message",
        T: GI,
        repeated: !0
      }, {
        no: 2,
        name: "statuses",
        kind: "message",
        T: BI,
        repeated: !0
      }, {
        no: 3,
        name: "members",
        kind: "message",
        T: qI,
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
      HI = ws.makeMessageType("agent.v1.ListTrackedTasksError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      $I = ws.makeMessageType("agent.v1.ListTrackedTasksResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: WI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: HI,
        oneof: "result"
      }]),
      KI = ws.makeMessageType("agent.v1.ListTrackedTasksToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: VI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: $I
      }]),
      jI = ws.makeMessageType("agent.v1.NewTrackedTask", () => [{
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
        T: FI,
        repeated: !0
      }]),
      YI = ws.makeMessageType("agent.v1.CreateTrackedTasksArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tasks",
        kind: "message",
        T: jI,
        repeated: !0
      }]),
      JI = ws.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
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
      zI = ws.makeMessageType("agent.v1.CreateTrackedTasksSuccess", () => [{
        no: 1,
        name: "created",
        kind: "message",
        T: JI,
        repeated: !0
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      XI = ws.makeMessageType("agent.v1.CreateTrackedTasksError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      QI = ws.makeMessageType("agent.v1.CreateTrackedTasksResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: zI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: XI,
        oneof: "result"
      }]),
      ZI = ws.makeMessageType("agent.v1.CreateTrackedTasksToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: YI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: QI
      }]),
      eb = ws.makeMessageType("agent.v1.TrackedTaskPosition", () => [{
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
      ab = ws.makeMessageType("agent.v1.TrackedTaskUpdate", () => [{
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
        T: eb,
        opt: !0
      }, {
        no: 7,
        name: "add_links",
        kind: "message",
        T: FI,
        repeated: !0
      }, {
        no: 8,
        name: "remove_links",
        kind: "message",
        T: FI,
        repeated: !0
      }, {
        no: 9,
        name: "version",
        kind: "scalar",
        T: 4
      }]),
      nb = ws.makeMessageType("agent.v1.UpdateTrackedTasksArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "updates",
        kind: "message",
        T: ab,
        repeated: !0
      }]),
      tb = ws.makeMessageType("agent.v1.TrackedTaskConflict", () => [{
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
      sb = ws.makeMessageType("agent.v1.TrackedTaskUpdated", () => [{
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
      ob = ws.makeMessageType("agent.v1.UpdateTrackedTasksSuccess", () => [{
        no: 1,
        name: "updated",
        kind: "message",
        T: sb,
        repeated: !0
      }, {
        no: 2,
        name: "conflicts",
        kind: "message",
        T: tb,
        repeated: !0
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      rb = ws.makeMessageType("agent.v1.UpdateTrackedTasksError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      ib = ws.makeMessageType("agent.v1.UpdateTrackedTasksResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ob,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: rb,
        oneof: "result"
      }]),
      mb = ws.makeMessageType("agent.v1.UpdateTrackedTasksToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: nb
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ib
      }]),
      db = ws.makeMessageType("agent.v1.DeleteTrackedTasksArgs", () => [{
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
      lb = ws.makeMessageType("agent.v1.DeleteTrackedTasksSuccess", () => [{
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
      pb = ws.makeMessageType("agent.v1.DeleteTrackedTasksError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      cb = ws.makeMessageType("agent.v1.DeleteTrackedTasksResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: lb,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: pb,
        oneof: "result"
      }]),
      ub = ws.makeMessageType("agent.v1.DeleteTrackedTasksToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: db
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: cb
      }]),
      Tb = ws.makeMessageType("agent.v1.TrackedTaskStatusInput", () => [{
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
      _b = ws.makeMessageType("agent.v1.UpdateTrackedTaskStatusesArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "statuses",
        kind: "message",
        T: Tb,
        repeated: !0
      }]),
      gb = ws.makeMessageType("agent.v1.UpdateTrackedTaskStatusesSuccess", () => [{
        no: 1,
        name: "statuses",
        kind: "message",
        T: BI,
        repeated: !0
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      kb = ws.makeMessageType("agent.v1.UpdateTrackedTaskStatusesError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      hb = ws.makeMessageType("agent.v1.UpdateTrackedTaskStatusesResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: gb,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: kb,
        oneof: "result"
      }]),
      fb = ws.makeMessageType("agent.v1.UpdateTrackedTaskStatusesToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: _b
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hb
      }]),
      vb = ws.makeEnum("agent.v1.WriteCanvasFailReason", [{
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
      Eb = ws.makeEnum("agent.v1.ReadCanvasFailReason", [{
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
      yb = ws.makeMessageType("agent.v1.CloudCanvasToolDiagnosticPosition", () => [{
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
      Sb = ws.makeMessageType("agent.v1.CloudCanvasToolDiagnosticRange", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: yb
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: yb
      }]),
      Rb = ws.makeMessageType("agent.v1.CloudCanvasToolDiagnostic", () => [{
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
        T: Sb,
        opt: !0
      }]),
      Nb = ws.makeMessageType("agent.v1.WriteCanvasArgs", () => [{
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
      Cb = ws.makeMessageType("agent.v1.WriteCanvasSuccess", () => [{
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
      Ib = ws.makeMessageType("agent.v1.WriteCanvasFailure", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(vb)
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: Rb,
        repeated: !0
      }, {
        no: 3,
        name: "detail",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bb = ws.makeMessageType("agent.v1.WriteCanvasResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Cb,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: Ib,
        oneof: "result"
      }]),
      wb = ws.makeMessageType("agent.v1.WriteCanvasToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Nb
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bb
      }]),
      Ab = ws.makeMessageType("agent.v1.ReadCanvasArgs", () => [{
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
      Ob = ws.makeMessageType("agent.v1.ReadCanvasSuccess", () => [{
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
      Mb = ws.makeMessageType("agent.v1.ReadCanvasFailure", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(Eb)
      }, {
        no: 2,
        name: "detail",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Pb = ws.makeMessageType("agent.v1.ReadCanvasResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ob,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: Mb,
        oneof: "result"
      }]),
      Db = ws.makeMessageType("agent.v1.ReadCanvasToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ab
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Pb
      }]),
      Ub = ws.makeMessageType("agent.v1.GenerateVideoArgs", () => [{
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
      Fb = ws.makeMessageType("agent.v1.GenerateVideoResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Lb,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: xb,
        oneof: "result"
      }]),
      Lb = ws.makeMessageType("agent.v1.GenerateVideoSuccess", () => [{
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
      xb = ws.makeMessageType("agent.v1.GenerateVideoError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Gb = ws.makeMessageType("agent.v1.GenerateVideoToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ub
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Fb
      }]),
      Bb = ws.makeMessageType("agent.v1.XSearchArgs", () => [{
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
      qb = ws.makeMessageType("agent.v1.XSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Vb,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Hb,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: $b,
        oneof: "result"
      }]),
      Vb = ws.makeMessageType("agent.v1.XSearchSuccess", () => [{
        no: 1,
        name: "answer",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "citations",
        kind: "message",
        T: Wb,
        repeated: !0
      }]),
      Wb = ws.makeMessageType("agent.v1.XSearchCitation", () => [{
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
      Hb = ws.makeMessageType("agent.v1.XSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      $b = ws.makeMessageType("agent.v1.XSearchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      Kb = ws.makeMessageType("agent.v1.XSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Bb
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: qb
      }]),
      jb = ws.makeMessageType("agent.v1.GetPrCodeTourArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "pr_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Yb = ws.makeMessageType("agent.v1.PrCodeTourRevisionSnapshot", () => [{
        no: 1,
        name: "revision_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "feedback",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "is_current",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "markdown",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "edited_by_bc_id",
        kind: "scalar",
        T: 9
      }]),
      Jb = ws.makeMessageType("agent.v1.GetPrCodeTourSuccess", () => [{
        no: 1,
        name: "revisions",
        kind: "message",
        T: Yb,
        repeated: !0
      }, {
        no: 2,
        name: "section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      zb = ws.makeMessageType("agent.v1.GetPrCodeTourError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Xb = ws.makeMessageType("agent.v1.GetPrCodeTourResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Jb,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: zb,
        oneof: "result"
      }]),
      Qb = ws.makeMessageType("agent.v1.GetPrCodeTourToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: jb
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Xb
      }]),
      Zb = ws.makeEnum("agent.v1.UpdatePrCodeTourExecutionMode", [{
        no: 0,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_SERVER_SCHEDULED",
        localName: "SERVER_SCHEDULED"
      }, {
        no: 2,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_CLIENT_REQUIRED",
        localName: "CLIENT_REQUIRED"
      }, {
        no: 3,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_SKIPPED",
        localName: "SKIPPED"
      }, {
        no: 4,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_EDITED",
        localName: "EDITED"
      }]),
      ew = ws.makeMessageType("agent.v1.UpdatePrCodeTourArgs", () => [{
        no: 1,
        name: "feedback",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "source_revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "markdown",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "heading",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "artifact_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "artifact_alt",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "scope_commit_hashes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 12,
        name: "explicit_user_prompt",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "pr_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      aw = ws.makeMessageType("agent.v1.UpdatePrCodeTourResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nw,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tw,
        oneof: "result"
      }]),
      nw = ws.makeMessageType("agent.v1.UpdatePrCodeTourSuccess", () => [{
        no: 1,
        name: "revision_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "execution_mode",
        kind: "enum",
        T: ws.getEnumType(Zb)
      }]),
      tw = ws.makeMessageType("agent.v1.UpdatePrCodeTourError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      sw = ws.makeMessageType("agent.v1.UpdatePrCodeTourToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ew
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: aw
      }]);