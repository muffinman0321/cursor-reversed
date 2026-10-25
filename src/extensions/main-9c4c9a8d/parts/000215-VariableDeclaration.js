const PreviewTeamMcpToolsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMcpToolsResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "auth_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "tools",
      kind: "message",
      T: _agent_v1_mcp_pb_js__WEBPACK_IMPORTED_MODULE_1__.McpToolDefinition,
      repeated: true
    }]);

    /**
     * Execute a single HTTP/SSE MCP tool server-side for the calling user. The
     * backend resolves the user's OAuth credentials and performs the real MCP call,
     * returning the same McpResult shape the cloud-agent executor produces.
     *
     * @generated from message aiserver.v1.ExecuteSandMcpToolRequest
     */
    const ExecuteSandMcpToolRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExecuteSandMcpToolRequest", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "args",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 4,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "turn_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: GrokBotPluginScope,
      opt: true
    }, {
      no: 9,
      name: "event_sequence",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "mcp_analytics_reported_by_caller",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ClassifySandAutoReviewRequest
     */
    const ClassifySandAutoReviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClassifySandAutoReviewRequest", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: _agent_v1_smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_4__.SmartModeClassifierArgs
    }, {
      no: 2,
      name: "attempt_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 3,
      name: "mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ClassifySandAutoReviewResponse
     */
    const ClassifySandAutoReviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClassifySandAutoReviewResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: _agent_v1_smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_4__.SmartModeClassifierResult
    }]);

    /**
     * @generated from message aiserver.v1.ExecuteSandMcpToolResponse
     */
    const ExecuteSandMcpToolResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExecuteSandMcpToolResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: _agent_v1_mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_5__.McpResult
    }]);

    /**
     * Read a single resource from one HTTP/SSE MCP server, addressed exactly like
     * ExecuteSandMcpTool. Sand uses this to fetch the `ui://` document an MCP App
     * tool points at; the backend never interprets the payload.
     *
     * @generated from message aiserver.v1.ReadSandMcpResourceRequest
     */
    const ReadSandMcpResourceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadSandMcpResourceRequest", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: GrokBotPluginScope,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadSandMcpResourceResponse
     */
    const ReadSandMcpResourceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadSandMcpResourceResponse", () => [{
      no: 1,
      name: "contents",
      kind: "message",
      T: ReadSandMcpResourceResponse_Content,
      repeated: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadSandMcpResourceResponse.Content
     */
    const ReadSandMcpResourceResponse_Content = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadSandMcpResourceResponse.Content", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "body"
    }, {
      no: 4,
      name: "blob",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "body"
    }, {
      no: 5,
      name: "meta_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ReadSandMcpResourceResponse_Content"
    });

    /**
     * One Sand agent action, reported by the in-box Sand host for the team audit
     * log (see RecordSandAuditEvents). HTTP/SSE MCP calls are NOT reported through
     * this path: the backend executes those itself (ExecuteSandMcpTool) and emits
     * the authoritative audit event server-side.
     *
     * @generated from message aiserver.v1.SandAuditEvent
     */
    const SandAuditEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "occurred_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "turn_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "box_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "event_sequence",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 19,
      name: "initiated_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "mcp_tool_call",
      kind: "message",
      T: SandAuditEvent_McpToolCall,
      oneof: "action"
    }, {
      no: 7,
      name: "shell_command",
      kind: "message",
      T: SandAuditEvent_ShellCommand,
      oneof: "action"
    }, {
      no: 8,
      name: "browser_navigation",
      kind: "message",
      T: SandAuditEvent_BrowserNavigation,
      oneof: "action"
    }, {
      no: 9,
      name: "computer_use_session",
      kind: "message",
      T: SandAuditEvent_ComputerUseSession,
      oneof: "action"
    }, {
      no: 12,
      name: "tool_result",
      kind: "message",
      T: SandAuditEvent_ToolResult,
      oneof: "action"
    }, {
      no: 15,
      name: "message_delivery",
      kind: "message",
      T: SandAuditEvent_MessageDelivery,
      oneof: "action"
    }, {
      no: 21,
      name: "file_transfer",
      kind: "message",
      T: SandAuditEvent_FileTransfer,
      oneof: "action"
    }, {
      no: 22,
      name: "guardrail",
      kind: "message",
      T: SandAuditEvent_Guardrail,
      oneof: "action"
    }, {
      no: 14,
      name: "automation_run",
      kind: "message",
      T: SandAuditEvent_AutomationRun,
      oneof: "action"
    }, {
      no: 23,
      name: "skill_activated",
      kind: "message",
      T: SandAuditEvent_SkillActivated,
      oneof: "action"
    }, {
      no: 13,
      name: "tool_decision",
      kind: "message",
      T: SandAuditEvent_ToolDecision,
      oneof: "action"
    }, {
      no: 20,
      name: "delegation",
      kind: "message",
      T: SandAuditEvent_Delegation,
      oneof: "action"
    }, {
      no: 16,
      name: "root_turn_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "subagent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A stdio MCP tool call executed on the box's exec-daemon. Tool arguments
     * are deliberately not reported: they routinely carry sensitive payloads.
     *
     * @generated from message aiserver.v1.SandAuditEvent.McpToolCall
     */
    const SandAuditEvent_McpToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.McpToolCall", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "server_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }], {
      localName: "SandAuditEvent_McpToolCall"
    });

    /**
     * A shell command the agent ran (box or user machine), with the Sand host
     * shell policy's decision. Command text is the audit payload; the backend
     * truncates it to a hard cap.
     *
     * @generated from message aiserver.v1.SandAuditEvent.ShellCommand
     */
    const SandAuditEvent_ShellCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.ShellCommand", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "target",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "blocked_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "classification_reasons",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "exit_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }], {
      localName: "SandAuditEvent_ShellCommand"
    });

    /**
     * A top-level browser navigation observed in the box's Chrome. The host
     * strips query string and fragment before reporting; the backend enforces
     * the same normalization.
     *
     * @generated from message aiserver.v1.SandAuditEvent.BrowserNavigation
     */
    const SandAuditEvent_BrowserNavigation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.BrowserNavigation", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "page_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_BrowserNavigation"
    });

    /**
     * Summary of one computer-use subagent run: action counts by kind, never
     * raw coordinates or typed text.
     *
     * @generated from message aiserver.v1.SandAuditEvent.ComputerUseSession
     */
    const SandAuditEvent_ComputerUseSession = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.ComputerUseSession", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "action_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "action_counts",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 3 /* ScalarType.INT64 */
      }
    }, {
      no: 4,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "screenshot_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }], {
      localName: "SandAuditEvent_ComputerUseSession"
    });

    /**
     * One settled builtin tool call (Read, WebSearch, SendToUser, Computer,
     * ...): outcome and duration only, never arguments, paths, or results.
     * MCP server calls are not reported here; they are `mcp_tool_call`. The
     * tool-call id rides the envelope's `tool_call_id`.
     *
     * @generated from message aiserver.v1.SandAuditEvent.ToolResult
     */
    const SandAuditEvent_ToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.ToolResult", () => [{
      no: 1,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "outcome",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "error_category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "target_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_ToolResult"
    });

    /**
     * One outbound message from the bot to a person, a peer agent, or a
     * channel: where it went and whether it got there. Never the body, the
     * subject, or the length. The tool-call id rides the envelope's
     * `tool_call_id`.
     *
     * @generated from message aiserver.v1.SandAuditEvent.MessageDelivery
     */
    const SandAuditEvent_MessageDelivery = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.MessageDelivery", () => [{
      no: 1,
      name: "destination_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "destination_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "failure_category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_MessageDelivery"
    });

    /**
     * One attempted file move between the agent's box and another endpoint
     * (CopyToBox, CopyFromBox, upload_file, download_file), or one read of a
     * file on the user's machine (the machine-targeted Read): which way, the
     * far end, how many bytes, and how it settled. Never the path, the file
     * name, or the content. Box-local reads are `tool_result` rows, not this
     * arm. The tool-call id rides the envelope's `tool_call_id`.
     *
     * @generated from message aiserver.v1.SandAuditEvent.FileTransfer
     */
    const SandAuditEvent_FileTransfer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.FileTransfer", () => [{
      no: 1,
      name: "direction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "byte_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "outcome",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "error_category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_FileTransfer"
    });

    /**
     * A guardrail stepping in on the turn: the loop detector tripping, a site
     * refusing the bot, or Auto-Review escalating a tool call to a person and
     * the wait that followed. Coded fields only; the classifier's rationale
     * text never rides this arm. The decision itself (Auto-Review's refusal,
     * the person's answer) is a `tool_decision` row, not a guardrail; an
     * escalation row joins that row on `decision_id`.
     *
     * @generated from message aiserver.v1.SandAuditEvent.Guardrail
     */
    const SandAuditEvent_Guardrail = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.Guardrail", () => [{
      no: 1,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "detector",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "target_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "resolution",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 10,
      name: "decision_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_Guardrail"
    });

    /**
     * One finished routine (automation) run: which routine fired, why, how it
     * ended, and how long it took. Never the routine's prompt, name, or the
     * turn's text. The envelope's `turn_id` is the turn the run executed in.
     *
     * @generated from message aiserver.v1.SandAuditEvent.AutomationRun
     */
    const SandAuditEvent_AutomationRun = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.AutomationRun", () => [{
      no: 1,
      name: "automation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "trigger",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "outcome",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }], {
      localName: "SandAuditEvent_AutomationRun"
    });

    /**
     * The agent activated a skill (read its SKILL.md) during the turn. Name,
     * trigger, and source only, never the skill body or its path. The tool-call
     * id of the Read rides the envelope's `tool_call_id`. Exported as the
     * existing `cursor.skill.activated` event with the Grok Bot context.
     *
     * @generated from message aiserver.v1.SandAuditEvent.SkillActivated
     */
    const SandAuditEvent_SkillActivated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.SkillActivated", () => [{
      no: 1,
      name: "skill_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "trigger",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_SkillActivated"
    });

    /**
     * One decision about whether a tool call may run: who made it, through
     * which approval mode, and what it was. A call can carry several (a policy
     * refusal, then a person's answer). Metadata only: the classifier's
     * rationale and the card copy never ride here. The tool-call id rides the
     * envelope's `tool_call_id`, so the row joins the call's `tool_result`.
     *
     * @generated from message aiserver.v1.SandAuditEvent.ToolDecision
     */
    const SandAuditEvent_ToolDecision = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.ToolDecision", () => [{
      no: 1,
      name: "decision_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "approval_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "outcome",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_ToolDecision"
    });

    /**
     * Work the agent handed to another agent and the result coming back: a
     * subagent it dispatched (Task) or a cloud agent it launched or replied
     * to (CloudAgent), and the settled result that later revived it. Ids and
     * outcome only, never the prompt or the result text. The Task / CloudAgent
     * call that dispatched the work rides the envelope's `tool_call_id`.
     *
     * @generated from message aiserver.v1.SandAuditEvent.Delegation
     */
    const SandAuditEvent_Delegation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAuditEvent.Delegation", () => [{
      no: 1,
      name: "direction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "target_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "outcome",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SandAuditEvent_Delegation"
    });

    /**
     * Report a batch of Sand agent actions for the calling user's Sand action
     * telemetry stream.
     * Fire-and-forget from the host's perspective: the backend validates, caps,
     * and emits what it accepts, and drops events it rejects (oversized batches,
     * unknown action kinds). When the calling user has no team the batch is
     * accepted but nothing is emitted (the stream is team-attributed).
     *
     * @generated from message aiserver.v1.RecordSandAuditEventsRequest
     */
    const RecordSandAuditEventsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecordSandAuditEventsRequest", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: SandAuditEvent,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RecordSandAuditEventsResponse
     */
    const RecordSandAuditEventsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecordSandAuditEventsResponse", () => [{
      no: 1,
      name: "recorded_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.McpOAuthRefreshLockBeginRequest
     */
    const McpOAuthRefreshLockBeginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpOAuthRefreshLockBeginRequest", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "executor_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpOAuthRefreshLockExecutorKind)
    }, {
      no: 3,
      name: "executor_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "observed_updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.McpOAuthRefreshLockBeginResponse
     */
    const McpOAuthRefreshLockBeginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpOAuthRefreshLockBeginResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpOAuthRefreshLockBeginOutcome)
    }, {
      no: 2,
      name: "lease_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "should_enforce",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.McpOAuthRefreshLockReleaseRequest
     */
    const McpOAuthRefreshLockReleaseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpOAuthRefreshLockReleaseRequest", () => [{
      no: 1,
      name: "lease_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpOAuthRefreshLockReleaseReason)
    }]);

    /**
     * @generated from message aiserver.v1.McpOAuthRefreshLockReleaseResponse
     */
    const McpOAuthRefreshLockReleaseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpOAuthRefreshLockReleaseResponse", []);

    /**
     * @generated from message aiserver.v1.DeleteMcpOAuthTokenRequest
     */
    const DeleteMcpOAuthTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteMcpOAuthTokenRequest", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteMcpOAuthTokenResponse
     */
    const DeleteMcpOAuthTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteMcpOAuthTokenResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(DeleteMcpOAuthTokenResponse_Outcome)
    }]);

    /**
     * @generated from enum aiserver.v1.DeleteMcpOAuthTokenResponse.Outcome
     */
    const DeleteMcpOAuthTokenResponse_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.DeleteMcpOAuthTokenResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_DELETED",
      localName: "DELETED"
    }, {
      no: 2,
      name: "OUTCOME_NOT_FOUND",
      localName: "NOT_FOUND"
    }]);

    /**
     * @generated from message aiserver.v1.ValidateMcpOAuthTokensRequest
     */
    const ValidateMcpOAuthTokensRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ValidateMcpOAuthTokensRequest", () => [{
      no: 1,
      name: "server_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "targets",
      kind: "message",
      T: ValidateMcpOAuthTokensRequest_Target,
      repeated: true
    }, {
      no: 4,
      name: "server_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ValidateMcpOAuthTokensRequest.Target
     */
    const ValidateMcpOAuthTokensRequest_Target = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ValidateMcpOAuthTokensRequest.Target", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ValidateMcpOAuthTokensRequest_Target"
    });

    /**
     * @generated from message aiserver.v1.ValidateMcpOAuthTokensResponse
     */
    const ValidateMcpOAuthTokensResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ValidateMcpOAuthTokensResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: ValidateMcpOAuthTokensResponse_Result,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ValidateMcpOAuthTokensResponse.Result
     */
    const ValidateMcpOAuthTokensResponse_Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ValidateMcpOAuthTokensResponse.Result", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "has_valid_token",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "served_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpServedBy)
    }, {
      no: 6,
      name: "auth_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpConnectorAuthState),
      opt: true
    }], {
      localName: "ValidateMcpOAuthTokensResponse_Result"
    });

    /**
     * @generated from message aiserver.v1.CheckHttpMcpStatusRequest
     */
    const CheckHttpMcpStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckHttpMcpStatusRequest", () => [{
      no: 1,
      name: "server_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 2,
      name: "oauth_redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "force_reauth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "service_account_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "post_auth_return_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "server_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: GrokBotPluginScope,
      opt: true
    }, {
      no: 11,
      name: "grok_bot_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "status_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "show_mcp_access_disabled_status",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CheckHttpMcpStatusResponse
     */
    const CheckHttpMcpStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckHttpMcpStatusResponse", () => [{
      no: 1,
      name: "statuses",
      kind: "message",
      T: CheckHttpMcpStatusResponse_ServerStatus,
      repeated: true
    }]);