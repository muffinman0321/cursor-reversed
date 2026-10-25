const Zp = $e.makeEnum("agent.v1.CreateAgentPlacementApprovalState", [{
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
    ek = $e.makeMessageType("agent.v1.GetAgentStatusArgs", () => [{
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
    ak = $e.makeMessageType("agent.v1.GetAgentStatusWorker", () => [{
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
    nk = $e.makeMessageType("agent.v1.GetAgentStatusSuccess", () => [{
      no: 1,
      name: "workers",
      kind: "message",
      T: ak,
      repeated: !0
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    ok = $e.makeMessageType("agent.v1.GetAgentStatusError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    sk = $e.makeMessageType("agent.v1.GetAgentStatusResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: nk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: ok,
      oneof: "result"
    }]),
    tk = $e.makeMessageType("agent.v1.GetAgentStatusToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ek
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: sk
    }]),
    rk = $e.makeMessageType("agent.v1.SendToAgentArgs", () => [{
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
    ik = $e.makeMessageType("agent.v1.SendToAgentSuccess", () => [{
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
      T: mk,
      opt: !0
    }]),
    mk = $e.makeMessageType("agent.v1.SendToAgentRecipient", () => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(lk)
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
    lk = $e.makeEnum("agent.v1.SendToAgentRecipient.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_MAIN_BOT",
      localName: "MAIN_BOT"
    }]),
    dk = $e.makeMessageType("agent.v1.SendToAgentError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    ck = $e.makeMessageType("agent.v1.SendToAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ik,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: dk,
      oneof: "result"
    }]),
    Tk = $e.makeMessageType("agent.v1.SendToAgentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: rk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ck
    }]),
    _k = $e.makeMessageType("agent.v1.ReadAgentTranscriptArgs", () => [{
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
    pk = $e.makeMessageType("agent.v1.ReadAgentTranscriptSuccess", () => [{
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
    kk = $e.makeMessageType("agent.v1.ReadAgentTranscriptError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    uk = $e.makeMessageType("agent.v1.ReadAgentTranscriptResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: pk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: kk,
      oneof: "result"
    }]),
    gk = $e.makeMessageType("agent.v1.ReadAgentTranscriptToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: _k
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: uk
    }]),
    Ek = $e.makeMessageType("agent.v1.CreateAgentArgs", () => [{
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
    vk = $e.makeMessageType("agent.v1.CreateAgentSuccess", () => [{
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
    Nk = $e.makeMessageType("agent.v1.CreateAgentError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "placement_approval_state",
      kind: "enum",
      T: $e.getEnumType(Zp),
      opt: !0
    }]),
    fk = $e.makeMessageType("agent.v1.CreateAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: vk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Nk,
      oneof: "result"
    }]),
    yk = $e.makeMessageType("agent.v1.CreateAgentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Ek
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: fk
    }]),
    Sk = $e.makeMessageType("agent.v1.StopAgentArgs", () => [{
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
    Rk = $e.makeMessageType("agent.v1.StopAgentSuccess", () => [{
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
    Ik = $e.makeMessageType("agent.v1.StopAgentError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Ok = $e.makeMessageType("agent.v1.StopAgentResult", () => [{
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
    Ak = $e.makeMessageType("agent.v1.StopAgentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Sk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Ok
    }]),
    Ck = $e.makeMessageType("agent.v1.TrackedTaskDocumentInput", () => [{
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
    hk = $e.makeMessageType("agent.v1.TrackedTaskUrlInput", () => [{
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
    Mk = $e.makeMessageType("agent.v1.TrackedTaskLinkInput", () => [{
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
      T: Ck,
      oneof: "target"
    }, {
      no: 4,
      name: "url",
      kind: "message",
      T: hk,
      oneof: "target"
    }]),
    Pk = $e.makeMessageType("agent.v1.TrackedTaskPrLinkView", () => [{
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
    Dk = $e.makeMessageType("agent.v1.TrackedTaskLinkView", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }, {
      no: 2,
      name: "pr",
      kind: "message",
      T: Pk,
      oneof: "target"
    }, {
      no: 3,
      name: "document",
      kind: "message",
      T: Ck,
      oneof: "target"
    }, {
      no: 4,
      name: "url",
      kind: "message",
      T: hk,
      oneof: "target"
    }]),
    bk = $e.makeMessageType("agent.v1.TrackedTaskView", () => [{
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
      T: Dk,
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
    Uk = $e.makeMessageType("agent.v1.TrackedTaskStatusView", () => [{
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
    Lk = $e.makeMessageType("agent.v1.TrackedTaskMemberView", () => [{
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
    Fk = $e.makeMessageType("agent.v1.ListTrackedTasksArgs", () => [{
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
    wk = $e.makeMessageType("agent.v1.ListTrackedTasksSuccess", () => [{
      no: 1,
      name: "tasks",
      kind: "message",
      T: bk,
      repeated: !0
    }, {
      no: 2,
      name: "statuses",
      kind: "message",
      T: Uk,
      repeated: !0
    }, {
      no: 3,
      name: "members",
      kind: "message",
      T: Lk,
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
    Bk = $e.makeMessageType("agent.v1.ListTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Gk = $e.makeMessageType("agent.v1.ListTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: wk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Bk,
      oneof: "result"
    }]),
    xk = $e.makeMessageType("agent.v1.ListTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Fk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Gk
    }]),
    Vk = $e.makeMessageType("agent.v1.NewTrackedTask", () => [{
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
      T: Mk,
      repeated: !0
    }]),
    qk = $e.makeMessageType("agent.v1.CreateTrackedTasksArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tasks",
      kind: "message",
      T: Vk,
      repeated: !0
    }]),
    Yk = $e.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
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
    Jk = $e.makeMessageType("agent.v1.CreateTrackedTasksSuccess", () => [{
      no: 1,
      name: "created",
      kind: "message",
      T: Yk,
      repeated: !0
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    Kk = $e.makeMessageType("agent.v1.CreateTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Wk = $e.makeMessageType("agent.v1.CreateTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Jk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Kk,
      oneof: "result"
    }]),
    jk = $e.makeMessageType("agent.v1.CreateTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: qk
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Wk
    }]),
    Hk = $e.makeMessageType("agent.v1.TrackedTaskPosition", () => [{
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
    Xk = $e.makeMessageType("agent.v1.TrackedTaskUpdate", () => [{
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
      T: Hk,
      opt: !0
    }, {
      no: 7,
      name: "add_links",
      kind: "message",
      T: Mk,
      repeated: !0
    }, {
      no: 8,
      name: "remove_links",
      kind: "message",
      T: Mk,
      repeated: !0
    }, {
      no: 9,
      name: "version",
      kind: "scalar",
      T: 4
    }]),
    $k = $e.makeMessageType("agent.v1.UpdateTrackedTasksArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "updates",
      kind: "message",
      T: Xk,
      repeated: !0
    }]),
    Qk = $e.makeMessageType("agent.v1.TrackedTaskConflict", () => [{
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
    zk = $e.makeMessageType("agent.v1.TrackedTaskUpdated", () => [{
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
    Zk = $e.makeMessageType("agent.v1.UpdateTrackedTasksSuccess", () => [{
      no: 1,
      name: "updated",
      kind: "message",
      T: zk,
      repeated: !0
    }, {
      no: 2,
      name: "conflicts",
      kind: "message",
      T: Qk,
      repeated: !0
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    eu = $e.makeMessageType("agent.v1.UpdateTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    au = $e.makeMessageType("agent.v1.UpdateTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Zk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: eu,
      oneof: "result"
    }]),
    nu = $e.makeMessageType("agent.v1.UpdateTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: $k
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: au
    }]),
    ou = $e.makeMessageType("agent.v1.DeleteTrackedTasksArgs", () => [{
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
    su = $e.makeMessageType("agent.v1.DeleteTrackedTasksSuccess", () => [{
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
    tu = $e.makeMessageType("agent.v1.DeleteTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    ru = $e.makeMessageType("agent.v1.DeleteTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: su,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: tu,
      oneof: "result"
    }]),
    iu = $e.makeMessageType("agent.v1.DeleteTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ou
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ru
    }]),
    mu = $e.makeMessageType("agent.v1.TrackedTaskStatusInput", () => [{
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
    lu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "statuses",
      kind: "message",
      T: mu,
      repeated: !0
    }]),
    du = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesSuccess", () => [{
      no: 1,
      name: "statuses",
      kind: "message",
      T: Uk,
      repeated: !0
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    cu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Tu = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: du,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: cu,
      oneof: "result"
    }]),
    _u = $e.makeMessageType("agent.v1.UpdateTrackedTaskStatusesToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: lu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Tu
    }]),
    pu = $e.makeEnum("agent.v1.WriteCanvasFailReason", [{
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
    ku = $e.makeEnum("agent.v1.ReadCanvasFailReason", [{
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
    uu = $e.makeMessageType("agent.v1.CloudCanvasToolDiagnosticPosition", () => [{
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
    gu = $e.makeMessageType("agent.v1.CloudCanvasToolDiagnosticRange", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: uu
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: uu
    }]),
    Eu = $e.makeMessageType("agent.v1.CloudCanvasToolDiagnostic", () => [{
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
      T: gu,
      opt: !0
    }]),
    vu = $e.makeMessageType("agent.v1.WriteCanvasArgs", () => [{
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
    Nu = $e.makeMessageType("agent.v1.WriteCanvasSuccess", () => [{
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
    fu = $e.makeMessageType("agent.v1.WriteCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(pu)
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: Eu,
      repeated: !0
    }, {
      no: 3,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    yu = $e.makeMessageType("agent.v1.WriteCanvasResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Nu,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: fu,
      oneof: "result"
    }]),
    Su = $e.makeMessageType("agent.v1.WriteCanvasToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: vu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: yu
    }]),
    Ru = $e.makeMessageType("agent.v1.ReadCanvasArgs", () => [{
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
    Iu = $e.makeMessageType("agent.v1.ReadCanvasSuccess", () => [{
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
    Ou = $e.makeMessageType("agent.v1.ReadCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(ku)
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Au = $e.makeMessageType("agent.v1.ReadCanvasResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Iu,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: Ou,
      oneof: "result"
    }]),
    Cu = $e.makeMessageType("agent.v1.ReadCanvasToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Ru
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Au
    }]),
    hu = $e.makeMessageType("agent.v1.GenerateVideoArgs", () => [{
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
    Mu = $e.makeMessageType("agent.v1.GenerateVideoResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Pu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Du,
      oneof: "result"
    }]),
    Pu = $e.makeMessageType("agent.v1.GenerateVideoSuccess", () => [{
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
    Du = $e.makeMessageType("agent.v1.GenerateVideoError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    bu = $e.makeMessageType("agent.v1.GenerateVideoToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: hu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Mu
    }]),
    Uu = $e.makeMessageType("agent.v1.XSearchArgs", () => [{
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
    Lu = $e.makeMessageType("agent.v1.XSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Fu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Bu,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Gu,
      oneof: "result"
    }]),
    Fu = $e.makeMessageType("agent.v1.XSearchSuccess", () => [{
      no: 1,
      name: "answer",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "citations",
      kind: "message",
      T: wu,
      repeated: !0
    }]),
    wu = $e.makeMessageType("agent.v1.XSearchCitation", () => [{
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
    Bu = $e.makeMessageType("agent.v1.XSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Gu = $e.makeMessageType("agent.v1.XSearchRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    xu = $e.makeMessageType("agent.v1.XSearchToolCall", () => [{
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
    Vu = $e.makeMessageType("agent.v1.GetPrCodeTourArgs", () => [{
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
    qu = $e.makeMessageType("agent.v1.PrCodeTourRevisionSnapshot", () => [{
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
    Yu = $e.makeMessageType("agent.v1.GetPrCodeTourSuccess", () => [{
      no: 1,
      name: "revisions",
      kind: "message",
      T: qu,
      repeated: !0
    }, {
      no: 2,
      name: "section_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ju = $e.makeMessageType("agent.v1.GetPrCodeTourError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Ku = $e.makeMessageType("agent.v1.GetPrCodeTourResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Yu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ju,
      oneof: "result"
    }]),
    Wu = $e.makeMessageType("agent.v1.GetPrCodeTourToolCall", () => [{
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
    ju = $e.makeEnum("agent.v1.UpdatePrCodeTourExecutionMode", [{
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
    Hu = $e.makeMessageType("agent.v1.UpdatePrCodeTourArgs", () => [{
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
    Xu = $e.makeMessageType("agent.v1.UpdatePrCodeTourResult", () => [{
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
    $u = $e.makeMessageType("agent.v1.UpdatePrCodeTourSuccess", () => [{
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
      T: $e.getEnumType(ju)
    }]),
    Qu = $e.makeMessageType("agent.v1.UpdatePrCodeTourError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    zu = $e.makeMessageType("agent.v1.UpdatePrCodeTourToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Hu
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Xu
    }]);