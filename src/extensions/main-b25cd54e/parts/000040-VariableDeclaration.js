const ik = $e.makeEnum("agent.v1.CreateAgentPlacementApprovalState", [{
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
    mk = $e.makeMessageType("agent.v1.GetAgentStatusArgs", () => [{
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
    lk = $e.makeMessageType("agent.v1.GetAgentStatusWorker", () => [{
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
    dk = $e.makeMessageType("agent.v1.GetAgentStatusSuccess", () => [{
      no: 1,
      name: "workers",
      kind: "message",
      T: lk,
      repeated: !0
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    ck = $e.makeMessageType("agent.v1.GetAgentStatusError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Tk = $e.makeMessageType("agent.v1.GetAgentStatusResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: dk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: ck,
      oneof: "result"
    }]),
    pk = $e.makeMessageType("agent.v1.GetAgentStatusToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: mk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Tk
    }]),
    _k = $e.makeMessageType("agent.v1.SendToAgentArgs", () => [{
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
    kk = $e.makeMessageType("agent.v1.SendToAgentSuccess", () => [{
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
      T: uk,
      opt: !0
    }]),
    uk = $e.makeMessageType("agent.v1.SendToAgentRecipient", () => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(gk)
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
    gk = $e.makeEnum("agent.v1.SendToAgentRecipient.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_MAIN_BOT",
      localName: "MAIN_BOT"
    }]),
    Ek = $e.makeMessageType("agent.v1.SendToAgentError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    vk = $e.makeMessageType("agent.v1.SendToAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: kk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ek,
      oneof: "result"
    }]),
    yk = $e.makeMessageType("agent.v1.SendToAgentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: _k
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: vk
    }]),
    Sk = $e.makeMessageType("agent.v1.ReadAgentTranscriptArgs", () => [{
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
    Rk = $e.makeMessageType("agent.v1.ReadAgentTranscriptSuccess", () => [{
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
    Ik = $e.makeMessageType("agent.v1.ReadAgentTranscriptError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Nk = $e.makeMessageType("agent.v1.ReadAgentTranscriptResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Rk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ik,
      oneof: "result"
    }]),
    fk = $e.makeMessageType("agent.v1.ReadAgentTranscriptToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Sk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Nk
    }]),
    Ok = $e.makeMessageType("agent.v1.CreateAgentArgs", () => [{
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
    hk = $e.makeMessageType("agent.v1.CreateAgentSuccess", () => [{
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
    Ak = $e.makeMessageType("agent.v1.CreateAgentError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "placement_approval_state",
      kind: "enum",
      T: $e.getEnumType(ik),
      opt: !0
    }]),
    Mk = $e.makeMessageType("agent.v1.CreateAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: hk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ak,
      oneof: "result"
    }]),
    Ck = $e.makeMessageType("agent.v1.CreateAgentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Ok
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Mk
    }]),
    bk = $e.makeMessageType("agent.v1.StopAgentArgs", () => [{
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
    Uk = $e.makeMessageType("agent.v1.StopAgentSuccess", () => [{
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
    Pk = $e.makeMessageType("agent.v1.StopAgentError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Dk = $e.makeMessageType("agent.v1.StopAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Uk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Pk,
      oneof: "result"
    }]),
    Lk = $e.makeMessageType("agent.v1.StopAgentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: bk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Dk
    }]),
    Gk = $e.makeMessageType("agent.v1.TrackedTaskDocumentInput", () => [{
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
    wk = $e.makeMessageType("agent.v1.TrackedTaskUrlInput", () => [{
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
    Fk = $e.makeMessageType("agent.v1.TrackedTaskLinkInput", () => [{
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
      T: Gk,
      oneof: "target"
    }, {
      no: 4,
      name: "url",
      kind: "message",
      T: wk,
      oneof: "target"
    }]),
    Bk = $e.makeMessageType("agent.v1.TrackedTaskPrLinkView", () => [{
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
    qk = $e.makeMessageType("agent.v1.TrackedTaskLinkView", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }, {
      no: 2,
      name: "pr",
      kind: "message",
      T: Bk,
      oneof: "target"
    }, {
      no: 3,
      name: "document",
      kind: "message",
      T: Gk,
      oneof: "target"
    }, {
      no: 4,
      name: "url",
      kind: "message",
      T: wk,
      oneof: "target"
    }]),
    xk = $e.makeMessageType("agent.v1.TrackedTaskView", () => [{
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
      T: qk,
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
    Vk = $e.makeMessageType("agent.v1.TrackedTaskStatusView", () => [{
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
    Kk = $e.makeMessageType("agent.v1.TrackedTaskMemberView", () => [{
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
    Yk = $e.makeMessageType("agent.v1.ListTrackedTasksArgs", () => [{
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
    jk = $e.makeMessageType("agent.v1.ListTrackedTasksSuccess", () => [{
      no: 1,
      name: "tasks",
      kind: "message",
      T: xk,
      repeated: !0
    }, {
      no: 2,
      name: "statuses",
      kind: "message",
      T: Vk,
      repeated: !0
    }, {
      no: 3,
      name: "members",
      kind: "message",
      T: Kk,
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
    Wk = $e.makeMessageType("agent.v1.ListTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Hk = $e.makeMessageType("agent.v1.ListTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: jk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Wk,
      oneof: "result"
    }]),
    Jk = $e.makeMessageType("agent.v1.ListTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Yk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Hk
    }]),
    zk = $e.makeMessageType("agent.v1.NewTrackedTask", () => [{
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
      T: Fk,
      repeated: !0
    }]),
    Xk = $e.makeMessageType("agent.v1.CreateTrackedTasksArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tasks",
      kind: "message",
      T: zk,
      repeated: !0
    }]),
    $k = $e.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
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
    Qk = $e.makeMessageType("agent.v1.CreateTrackedTasksSuccess", () => [{
      no: 1,
      name: "created",
      kind: "message",
      T: $k,
      repeated: !0
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    Zk = $e.makeMessageType("agent.v1.CreateTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    eu = $e.makeMessageType("agent.v1.CreateTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Qk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Zk,
      oneof: "result"
    }]),
    au = $e.makeMessageType("agent.v1.CreateTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Xk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: eu
    }]),
    nu = $e.makeMessageType("agent.v1.TrackedTaskPosition", () => [{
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
    su = $e.makeMessageType("agent.v1.TrackedTaskUpdate", () => [{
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
      T: nu,
      opt: !0
    }, {
      no: 7,
      name: "add_links",
      kind: "message",
      T: Fk,
      repeated: !0
    }, {
      no: 8,
      name: "remove_links",
      kind: "message",
      T: Fk,
      repeated: !0
    }, {
      no: 9,
      name: "version",
      kind: "scalar",
      T: 4
    }]),
    ou = $e.makeMessageType("agent.v1.UpdateTrackedTasksArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "updates",
      kind: "message",
      T: su,
      repeated: !0
    }]),
    ru = $e.makeMessageType("agent.v1.TrackedTaskConflict", () => [{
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
    tu = $e.makeMessageType("agent.v1.TrackedTaskUpdated", () => [{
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
    iu = $e.makeMessageType("agent.v1.UpdateTrackedTasksSuccess", () => [{
      no: 1,
      name: "updated",
      kind: "message",
      T: tu,
      repeated: !0
    }, {
      no: 2,
      name: "conflicts",
      kind: "message",
      T: ru,
      repeated: !0
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    mu = $e.makeMessageType("agent.v1.UpdateTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    lu = $e.makeMessageType("agent.v1.UpdateTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: iu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: mu,
      oneof: "result"
    }]),
    du = $e.makeMessageType("agent.v1.UpdateTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ou
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: lu
    }]),
    cu = $e.makeMessageType("agent.v1.DeleteTrackedTasksArgs", () => [{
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
    Tu = $e.makeMessageType("agent.v1.DeleteTrackedTasksSuccess", () => [{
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
    pu = $e.makeMessageType("agent.v1.DeleteTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    _u = $e.makeMessageType("agent.v1.DeleteTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Tu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: pu,
      oneof: "result"
    }]),
    ku = $e.makeMessageType("agent.v1.DeleteTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: cu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: _u
    }]),
    uu = $e.makeMessageType("agent.v1.TrackedTaskStatusInput", () => [{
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
    gu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "statuses",
      kind: "message",
      T: uu,
      repeated: !0
    }]),
    Eu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesSuccess", () => [{
      no: 1,
      name: "statuses",
      kind: "message",
      T: Vk,
      repeated: !0
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    vu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    yu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Eu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: vu,
      oneof: "result"
    }]),
    Su = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: gu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: yu
    }]),
    Ru = $e.makeEnum("agent.v1.WriteCanvasFailReason", [{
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
    Iu = $e.makeEnum("agent.v1.ReadCanvasFailReason", [{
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
    Nu = $e.makeMessageType("agent.v1.CloudCanvasToolDiagnosticPosition", () => [{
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
    fu = $e.makeMessageType("agent.v1.CloudCanvasToolDiagnosticRange", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: Nu
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: Nu
    }]),
    Ou = $e.makeMessageType("agent.v1.CloudCanvasToolDiagnostic", () => [{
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
      T: fu,
      opt: !0
    }]),
    hu = $e.makeMessageType("agent.v1.WriteCanvasArgs", () => [{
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
    Au = $e.makeMessageType("agent.v1.WriteCanvasSuccess", () => [{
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
    Mu = $e.makeMessageType("agent.v1.WriteCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(Ru)
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: Ou,
      repeated: !0
    }, {
      no: 3,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Cu = $e.makeMessageType("agent.v1.WriteCanvasResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Au,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: Mu,
      oneof: "result"
    }]),
    bu = $e.makeMessageType("agent.v1.WriteCanvasToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: hu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Cu
    }]),
    Uu = $e.makeMessageType("agent.v1.ReadCanvasArgs", () => [{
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
    Pu = $e.makeMessageType("agent.v1.ReadCanvasSuccess", () => [{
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
    Du = $e.makeMessageType("agent.v1.ReadCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(Iu)
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Lu = $e.makeMessageType("agent.v1.ReadCanvasResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Pu,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: Du,
      oneof: "result"
    }]),
    Gu = $e.makeMessageType("agent.v1.ReadCanvasToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Uu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Lu
    }]),
    wu = $e.makeMessageType("agent.v1.GenerateVideoArgs", () => [{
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
    Fu = $e.makeMessageType("agent.v1.GenerateVideoResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Bu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: qu,
      oneof: "result"
    }]),
    Bu = $e.makeMessageType("agent.v1.GenerateVideoSuccess", () => [{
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
    qu = $e.makeMessageType("agent.v1.GenerateVideoError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    xu = $e.makeMessageType("agent.v1.GenerateVideoToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: wu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Fu
    }]),
    Vu = $e.makeMessageType("agent.v1.XSearchArgs", () => [{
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
    Ku = $e.makeMessageType("agent.v1.XSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Yu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Wu,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Hu,
      oneof: "result"
    }]),
    Yu = $e.makeMessageType("agent.v1.XSearchSuccess", () => [{
      no: 1,
      name: "answer",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "citations",
      kind: "message",
      T: ju,
      repeated: !0
    }]),
    ju = $e.makeMessageType("agent.v1.XSearchCitation", () => [{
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
    Wu = $e.makeMessageType("agent.v1.XSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Hu = $e.makeMessageType("agent.v1.XSearchRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Ju = $e.makeMessageType("agent.v1.XSearchToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Vu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Ku
    }]),
    zu = $e.makeMessageType("agent.v1.GetPrCodeTourArgs", () => [{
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
    Xu = $e.makeMessageType("agent.v1.PrCodeTourRevisionSnapshot", () => [{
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
    $u = $e.makeMessageType("agent.v1.GetPrCodeTourSuccess", () => [{
      no: 1,
      name: "revisions",
      kind: "message",
      T: Xu,
      repeated: !0
    }, {
      no: 2,
      name: "section_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Qu = $e.makeMessageType("agent.v1.GetPrCodeTourError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Zu = $e.makeMessageType("agent.v1.GetPrCodeTourResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: $u,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Qu,
      oneof: "result"
    }]),
    eg = $e.makeMessageType("agent.v1.GetPrCodeTourToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: zu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Zu
    }]),
    ag = $e.makeEnum("agent.v1.UpdatePrCodeTourExecutionMode", [{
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
    ng = $e.makeMessageType("agent.v1.UpdatePrCodeTourArgs", () => [{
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
    sg = $e.makeMessageType("agent.v1.UpdatePrCodeTourResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: og,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: rg,
      oneof: "result"
    }]),
    og = $e.makeMessageType("agent.v1.UpdatePrCodeTourSuccess", () => [{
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
      T: $e.getEnumType(ag)
    }]),
    rg = $e.makeMessageType("agent.v1.UpdatePrCodeTourError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    tg = $e.makeMessageType("agent.v1.UpdatePrCodeTourToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ng
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: sg
    }]);