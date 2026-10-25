Yee = g({
    "docs_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Jee,
  Xee,
  Qee,
  Zee,
  ete,
  tte,
  nte,
  rte,
  ste,
  ite,
  ate,
  ote,
  cte,
  lte,
  dte,
  ute,
  mte,
  pte,
  hte,
  gte,
  fte,
  _te,
  vte,
  Tte,
  lD,
  kte,
  Ste,
  yte,
  wte = g({
    "composer_pb.js"() {
      "use strict";

      p(), U(), lr(), Jee = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: c.getEnumType(Xee)
      }, {
        no: 2,
        name: "loop_on_lints",
        kind: "message",
        T: tte,
        oneof: "data"
      }, {
        no: 3,
        name: "loop_on_tests",
        kind: "message",
        T: nte,
        oneof: "data"
      }, {
        no: 4,
        name: "mega_planner",
        kind: "message",
        T: rte,
        oneof: "data"
      }, {
        no: 5,
        name: "loop_on_command",
        kind: "message",
        T: ste,
        oneof: "data"
      }, {
        no: 6,
        name: "tool_call",
        kind: "message",
        T: ite,
        oneof: "data"
      }, {
        no: 7,
        name: "diff_review",
        kind: "message",
        T: ate,
        oneof: "data"
      }, {
        no: 8,
        name: "context_picking",
        kind: "message",
        T: dte,
        oneof: "data"
      }, {
        no: 9,
        name: "edit_trail",
        kind: "message",
        T: ute,
        oneof: "data"
      }, {
        no: 10,
        name: "auto_context",
        kind: "message",
        T: mte,
        oneof: "data"
      }, {
        no: 11,
        name: "context_planner",
        kind: "message",
        T: pte,
        oneof: "data"
      }, {
        no: 12,
        name: "remember_this",
        kind: "message",
        T: hte,
        oneof: "data"
      }, {
        no: 13,
        name: "decomposer",
        kind: "message",
        T: lte,
        oneof: "data"
      }, {
        no: 14,
        name: "cursor_rules",
        kind: "message",
        T: gte,
        oneof: "data"
      }]), Xee = c.makeEnum("aiserver.v1.ComposerCapabilityRequest.ComposerCapabilityType", [{
        no: 0,
        name: "COMPOSER_CAPABILITY_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "COMPOSER_CAPABILITY_TYPE_LOOP_ON_LINTS",
        localName: "LOOP_ON_LINTS"
      }, {
        no: 2,
        name: "COMPOSER_CAPABILITY_TYPE_LOOP_ON_TESTS",
        localName: "LOOP_ON_TESTS"
      }, {
        no: 3,
        name: "COMPOSER_CAPABILITY_TYPE_MEGA_PLANNER",
        localName: "MEGA_PLANNER"
      }, {
        no: 4,
        name: "COMPOSER_CAPABILITY_TYPE_LOOP_ON_COMMAND",
        localName: "LOOP_ON_COMMAND"
      }, {
        no: 5,
        name: "COMPOSER_CAPABILITY_TYPE_TOOL_CALL",
        localName: "TOOL_CALL"
      }, {
        no: 6,
        name: "COMPOSER_CAPABILITY_TYPE_DIFF_REVIEW",
        localName: "DIFF_REVIEW"
      }, {
        no: 7,
        name: "COMPOSER_CAPABILITY_TYPE_CONTEXT_PICKING",
        localName: "CONTEXT_PICKING"
      }, {
        no: 8,
        name: "COMPOSER_CAPABILITY_TYPE_EDIT_TRAIL",
        localName: "EDIT_TRAIL"
      }, {
        no: 9,
        name: "COMPOSER_CAPABILITY_TYPE_AUTO_CONTEXT",
        localName: "AUTO_CONTEXT"
      }, {
        no: 10,
        name: "COMPOSER_CAPABILITY_TYPE_CONTEXT_PLANNER",
        localName: "CONTEXT_PLANNER"
      }, {
        no: 11,
        name: "COMPOSER_CAPABILITY_TYPE_DIFF_HISTORY",
        localName: "DIFF_HISTORY"
      }, {
        no: 12,
        name: "COMPOSER_CAPABILITY_TYPE_REMEMBER_THIS",
        localName: "REMEMBER_THIS"
      }, {
        no: 13,
        name: "COMPOSER_CAPABILITY_TYPE_DECOMPOSER",
        localName: "DECOMPOSER"
      }, {
        no: 14,
        name: "COMPOSER_CAPABILITY_TYPE_USES_CODEBASE",
        localName: "USES_CODEBASE"
      }, {
        no: 15,
        name: "COMPOSER_CAPABILITY_TYPE_TOOL_FORMER",
        localName: "TOOL_FORMER"
      }, {
        no: 16,
        name: "COMPOSER_CAPABILITY_TYPE_CURSOR_RULES",
        localName: "CURSOR_RULES"
      }, {
        no: 17,
        name: "COMPOSER_CAPABILITY_TYPE_TOKEN_COUNTER",
        localName: "TOKEN_COUNTER"
      }, {
        no: 18,
        name: "COMPOSER_CAPABILITY_TYPE_USAGE_DATA",
        localName: "USAGE_DATA"
      }, {
        no: 19,
        name: "COMPOSER_CAPABILITY_TYPE_CHIMES",
        localName: "CHIMES"
      }, {
        no: 20,
        name: "COMPOSER_CAPABILITY_TYPE_CODE_DECAY_TRACKER",
        localName: "CODE_DECAY_TRACKER"
      }, {
        no: 21,
        name: "COMPOSER_CAPABILITY_TYPE_BACKGROUND_COMPOSER",
        localName: "BACKGROUND_COMPOSER"
      }, {
        no: 22,
        name: "COMPOSER_CAPABILITY_TYPE_SUMMARIZATION",
        localName: "SUMMARIZATION"
      }, {
        no: 23,
        name: "COMPOSER_CAPABILITY_TYPE_AI_CODE_TRACKING",
        localName: "AI_CODE_TRACKING"
      }, {
        no: 24,
        name: "COMPOSER_CAPABILITY_TYPE_QUEUING",
        localName: "QUEUING"
      }, {
        no: 25,
        name: "COMPOSER_CAPABILITY_TYPE_MEMORIES",
        localName: "MEMORIES"
      }, {
        no: 26,
        name: "COMPOSER_CAPABILITY_TYPE_RCP_LOGS",
        localName: "RCP_LOGS"
      }, {
        no: 27,
        name: "COMPOSER_CAPABILITY_TYPE_KNOWLEDGE_FETCH",
        localName: "KNOWLEDGE_FETCH"
      }, {
        no: 28,
        name: "COMPOSER_CAPABILITY_TYPE_SLACK_INTEGRATION",
        localName: "SLACK_INTEGRATION"
      }, {
        no: 29,
        name: "COMPOSER_CAPABILITY_TYPE_SUB_COMPOSER",
        localName: "SUB_COMPOSER"
      }, {
        no: 30,
        name: "COMPOSER_CAPABILITY_TYPE_THINKING",
        localName: "THINKING"
      }, {
        no: 31,
        name: "COMPOSER_CAPABILITY_TYPE_CONTEXT_WINDOW",
        localName: "CONTEXT_WINDOW"
      }, {
        no: 32,
        name: "COMPOSER_CAPABILITY_TYPE_ONLINE_METRICS",
        localName: "ONLINE_METRICS"
      }, {
        no: 33,
        name: "COMPOSER_CAPABILITY_TYPE_NOTIFICATIONS",
        localName: "NOTIFICATIONS"
      }, {
        no: 34,
        name: "COMPOSER_CAPABILITY_TYPE_SPEC",
        localName: "SPEC"
      }, {
        no: 35,
        name: "COMPOSER_CAPABILITY_TYPE_BROWSER_AGENT",
        localName: "BROWSER_AGENT"
      }]), Qee = c.makeEnum("aiserver.v1.ComposerCapabilityRequest.ToolType", [{
        no: 0,
        name: "TOOL_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TOOL_TYPE_ADD_FILE_TO_CONTEXT",
        localName: "ADD_FILE_TO_CONTEXT"
      }, {
        no: 3,
        name: "TOOL_TYPE_ITERATE",
        localName: "ITERATE"
      }, {
        no: 4,
        name: "TOOL_TYPE_REMOVE_FILE_FROM_CONTEXT",
        localName: "REMOVE_FILE_FROM_CONTEXT"
      }, {
        no: 5,
        name: "TOOL_TYPE_SEMANTIC_SEARCH_CODEBASE",
        localName: "SEMANTIC_SEARCH_CODEBASE"
      }]), Zee = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolSchema", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: c.getEnumType(Qee)
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "properties",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: ete
        }
      }, {
        no: 4,
        name: "required",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ToolSchema"
      }), ete = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.SchemaProperty", () => [{
        no: 1,
        name: "type",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_SchemaProperty"
      }), tte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnLintsCapability", () => [{
        no: 1,
        name: "linter_errors",
        kind: "message",
        T: cN,
        repeated: !0
      }, {
        no: 2,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_LoopOnLintsCapability"
      }), nte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnTestsCapability", () => [{
        no: 1,
        name: "test_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_LoopOnTestsCapability"
      }), rte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.MegaPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_MegaPlannerCapability"
      }), ste = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnCommandCapability", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "output",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_LoopOnCommandCapability"
      }), ite = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolCallCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "tool_schemas",
        kind: "message",
        T: Zee,
        repeated: !0
      }, {
        no: 3,
        name: "relevant_files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "files_in_context",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "semantic_search_files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ToolCallCapability"
      }), ate = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: ote,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability"
      }), ote = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunks",
        kind: "message",
        T: cte,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff"
      }), cte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk", () => [{
        no: 1,
        name: "old_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "new_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "old_range",
        kind: "message",
        T: el
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: el
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk"
      }), lte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DecomposerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_DecomposerCapability"
      }), dte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPickingCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "potential_context_files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "potential_context_code_chunks",
        kind: "message",
        T: dN,
        repeated: !0
      }, {
        no: 4,
        name: "files_in_context",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPickingCapability"
      }), ute = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.EditTrailCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_EditTrailCapability"
      }), mte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.AutoContextCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "additional_files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_AutoContextCapability"
      }), pte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: dN,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPlannerCapability"
      }), hte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.RememberThisCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "memory",
        kind: "scalar",
        T: 9
      }], {
        localName: "ComposerCapabilityRequest_RememberThisCapability"
      }), gte = c.makeMessageType("aiserver.v1.ComposerCapabilityRequest.CursorRulesCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_CursorRulesCapability"
      }), fte = c.makeMessageType("aiserver.v1.ComposerCapabilityContext", () => [{
        no: 27,
        name: "slack_integration",
        kind: "message",
        T: _te,
        oneof: "data"
      }, {
        no: 28,
        name: "github_pr",
        kind: "message",
        T: Tte,
        oneof: "data"
      }, {
        no: 29,
        name: "microsoft_teams_integration",
        kind: "message",
        T: vte,
        oneof: "data"
      }]), _te = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.SlackIntegrationContext", () => [{
        no: 1,
        name: "thread",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "channel_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "channel_purpose",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "channel_topic",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "sender_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "sender_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "sender_type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "is_directly_addressed",
        kind: "scalar",
        T: 8,
        opt: !0
      }], {
        localName: "ComposerCapabilityContext_SlackIntegrationContext"
      }), vte = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.MicrosoftTeamsIntegrationContext", () => [{
        no: 1,
        name: "thread",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "channel_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "team_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "channel_description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "team_description",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityContext_MicrosoftTeamsIntegrationContext"
      }), Tte = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "comments",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "ci_failures",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "code_tour_context",
        kind: "message",
        T: lD
      }, {
        no: 6,
        name: "conflict_resolution",
        kind: "message",
        T: kte
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext"
      }), lD = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.CodeTourContext", () => [{
        no: 1,
        name: "change_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "current_revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "visible_section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "visible_step_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "path_scope_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_CodeTourContext"
      }), kte = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext", () => [{
        no: 1,
        name: "head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "base_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "base_ref",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "conflicted_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "gate_reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "hunks",
        kind: "message",
        T: Ste,
        repeated: !0
      }, {
        no: 7,
        name: "files",
        kind: "message",
        T: yte,
        repeated: !0
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext"
      }), Ste = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.HunkReport", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "outcome",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "kind",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "needs_person",
        kind: "scalar",
        T: 8
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext_HunkReport"
      }), yte = c.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.ResolvedFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "fully_resolved",
        kind: "scalar",
        T: 8
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext_ResolvedFile"
      });
    }
  }),
  Ete,
  bte,
  Rte,
  Cte,
  PXe = g({
    "shell_tool_pb.js"() {
      "use strict";

      p(), U(), bu(), Ete = c.makeMessageType("agent.v1.ShellToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bY
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hN
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), bte = c.makeMessageType("agent.v1.ShellToolCallStdoutDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), Rte = c.makeMessageType("agent.v1.ShellToolCallStderrDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), Cte = c.makeMessageType("agent.v1.ShellToolCallDelta", () => [{
        no: 1,
        name: "stdout",
        kind: "message",
        T: bte,
        oneof: "delta"
      }, {
        no: 2,
        name: "stderr",
        kind: "message",
        T: Rte,
        oneof: "delta"
      }]);
    }
  }),
  Ite,
  Ate,
  Mte,
  Pte,
  Nte,
  Dte,
  Ote,
  Lte,
  Ute,
  xte = g({
    "delete_exec_pb.js"() {
      "use strict";

      p(), U(), Ite = c.makeMessageType("agent.v1.DeleteArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Ate = c.makeMessageType("agent.v1.DeleteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Mte,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: Pte,
        oneof: "result"
      }, {
        no: 3,
        name: "not_file",
        kind: "message",
        T: Nte,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: Dte,
        oneof: "result"
      }, {
        no: 5,
        name: "file_busy",
        kind: "message",
        T: Ote,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: Lte,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: Ute,
        oneof: "result"
      }]), Mte = c.makeMessageType("agent.v1.DeleteSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "deleted_file",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "file_size",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "prev_content",
        kind: "scalar",
        T: 9
      }]), Pte = c.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Nte = c.makeMessageType("agent.v1.DeleteNotFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actual_type",
        kind: "scalar",
        T: 9
      }]), Dte = c.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "client_visible_error",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), Ote = c.makeMessageType("agent.v1.DeleteFileBusy", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Lte = c.makeMessageType("agent.v1.DeleteRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Ute = c.makeMessageType("agent.v1.DeleteError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Fte,
  NXe = g({
    "delete_tool_pb.js"() {
      "use strict";

      p(), U(), xte(), Fte = c.makeMessageType("agent.v1.DeleteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ite
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ate
      }]);
    }
  }),
  Wte,
  Bte,
  Gte,
  Vte,
  $te,
  DXe = g({
    "glob_tool_pb.js"() {
      "use strict";

      p(), U(), Wte = c.makeMessageType("agent.v1.GlobToolArgs", () => [{
        no: 1,
        name: "target_directory",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "glob_pattern",
        kind: "scalar",
        T: 9
      }]), Bte = c.makeMessageType("agent.v1.GlobToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Vte,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Gte,
        oneof: "result"
      }]), Gte = c.makeMessageType("agent.v1.GlobToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Vte = c.makeMessageType("agent.v1.GlobToolSuccess", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }]), $te = c.makeMessageType("agent.v1.GlobToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Wte
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Bte
      }]);
    }
  }),
  jte,
  Hte,
  qte,
  Kte,
  dD,
  zte,
  Yte,
  Jte,
  Xte,
  Qte,
  Zte,
  ene = g({
    "grep_exec_pb.js"() {
      "use strict";

      p(), U(), Jg(), jte = c.makeMessageType("agent.v1.GrepArgs", () => [{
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
        name: "glob",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "output_mode",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "context_before",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "context_after",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "context",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 8,
        name: "case_insensitive",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 9,
        name: "type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "head_limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 11,
        name: "multiline",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "sort",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "sort_ascending",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "sandbox_policy",
        kind: "message",
        T: Pa,
        opt: !0
      }, {
        no: 16,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Hte = c.makeMessageType("agent.v1.GrepResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Kte,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qte,
        oneof: "result"
      }]), qte = c.makeMessageType("agent.v1.GrepError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Kte = c.makeMessageType("agent.v1.GrepSuccess", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "output_mode",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "workspace_results",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: dD
        }
      }, {
        no: 5,
        name: "active_editor_result",
        kind: "message",
        T: dD,
        opt: !0
      }]), dD = c.makeMessageType("agent.v1.GrepUnionResult", () => [{
        no: 1,
        name: "count",
        kind: "message",
        T: zte,
        oneof: "result"
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: Jte,
        oneof: "result"
      }, {
        no: 3,
        name: "content",
        kind: "message",
        T: Xte,
        oneof: "result"
      }]), zte = c.makeMessageType("agent.v1.GrepCountResult", () => [{
        no: 1,
        name: "counts",
        kind: "message",
        T: Yte,
        repeated: !0
      }, {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_matches",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "head_limit_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "offset_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Yte = c.makeMessageType("agent.v1.GrepFileCount", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
      }]), Jte = c.makeMessageType("agent.v1.GrepFilesResult", () => [{
        no: 1,
        name: "files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "head_limit_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "offset_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Xte = c.makeMessageType("agent.v1.GrepContentResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: Qte,
        repeated: !0
      }, {
        no: 2,
        name: "total_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_matched_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "head_limit_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "offset_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Qte = c.makeMessageType("agent.v1.GrepFileMatch", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "matches",
        kind: "message",
        T: Zte,
        repeated: !0
      }]), Zte = c.makeMessageType("agent.v1.GrepContentMatch", () => [{
        no: 1,
        name: "line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "content_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "is_context_line",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  tne,
  OXe = g({
    "grep_tool_pb.js"() {
      "use strict";

      p(), U(), ene(), tne = c.makeMessageType("agent.v1.GrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: jte
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Hte
      }]);
    }
  }),
  nne,
  rne,
  sne,
  ine,
  ane,
  one,
  nf,
  uD = g({
    "cursor_rules_pb.js"() {
      "use strict";

      p(), U(), nne = c.makeEnum("agent.v1.CursorRuleSource", [{
        no: 0,
        name: "CURSOR_RULE_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CURSOR_RULE_SOURCE_TEAM",
        localName: "TEAM"
      }, {
        no: 2,
        name: "CURSOR_RULE_SOURCE_USER",
        localName: "USER"
      }]), rne = c.makeMessageType("agent.v1.CursorRuleTypeGlobal", []), sne = c.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
        no: 1,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), ine = c.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }]), ane = c.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []), one = c.makeMessageType("agent.v1.CursorRuleType", () => [{
        no: 1,
        name: "global",
        kind: "message",
        T: rne,
        oneof: "type"
      }, {
        no: 2,
        name: "file_globbed",
        kind: "message",
        T: sne,
        oneof: "type"
      }, {
        no: 3,
        name: "agent_fetched",
        kind: "message",
        T: ine,
        oneof: "type"
      }, {
        no: 4,
        name: "manually_attached",
        kind: "message",
        T: ane,
        oneof: "type"
      }]), nf = c.makeMessageType("agent.v1.CursorRule", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "type",
        kind: "message",
        T: one
      }, {
        no: 4,
        name: "source",
        kind: "enum",
        T: c.getEnumType(nne)
      }, {
        no: 5,
        name: "git_remote_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 8,
        name: "disabled_environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "scoped_to",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "frontmatter",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "is_required",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 16,
        name: "warnings",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  cne