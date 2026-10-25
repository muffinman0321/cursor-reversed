XMu,
  fs,
  lHs,
  ZMu,
  QMu,
  JMu,
  eDu,
  tDu,
  nDu,
  iDu,
  rDu,
  sDu,
  oDu,
  aDu,
  cDu,
  lDu,
  uDu,
  dDu,
  hDu,
  pDu,
  mDu,
  gDu,
  fDu,
  vDu,
  uHs,
  _Du,
  bDu,
  yDu,
  qm = W({
    "composer_pb.js"() {
      "use strict";

      I(), yi(), Su(), XMu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: S.getEnumType(fs)
      }, {
        no: 2,
        name: "loop_on_lints",
        kind: "message",
        T: JMu,
        oneof: "data"
      }, {
        no: 3,
        name: "loop_on_tests",
        kind: "message",
        T: eDu,
        oneof: "data"
      }, {
        no: 4,
        name: "mega_planner",
        kind: "message",
        T: tDu,
        oneof: "data"
      }, {
        no: 5,
        name: "loop_on_command",
        kind: "message",
        T: nDu,
        oneof: "data"
      }, {
        no: 6,
        name: "tool_call",
        kind: "message",
        T: iDu,
        oneof: "data"
      }, {
        no: 7,
        name: "diff_review",
        kind: "message",
        T: rDu,
        oneof: "data"
      }, {
        no: 8,
        name: "context_picking",
        kind: "message",
        T: cDu,
        oneof: "data"
      }, {
        no: 9,
        name: "edit_trail",
        kind: "message",
        T: lDu,
        oneof: "data"
      }, {
        no: 10,
        name: "auto_context",
        kind: "message",
        T: uDu,
        oneof: "data"
      }, {
        no: 11,
        name: "context_planner",
        kind: "message",
        T: dDu,
        oneof: "data"
      }, {
        no: 12,
        name: "remember_this",
        kind: "message",
        T: hDu,
        oneof: "data"
      }, {
        no: 13,
        name: "decomposer",
        kind: "message",
        T: aDu,
        oneof: "data"
      }, {
        no: 14,
        name: "cursor_rules",
        kind: "message",
        T: pDu,
        oneof: "data"
      }]), fs = S.makeEnum("aiserver.v1.ComposerCapabilityRequest.ComposerCapabilityType", [{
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
      }]), lHs = S.makeEnum("aiserver.v1.ComposerCapabilityRequest.ToolType", [{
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
      }]), ZMu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolSchema", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: S.getEnumType(lHs)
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
          T: QMu
        }
      }, {
        no: 4,
        name: "required",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ToolSchema"
      }), QMu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.SchemaProperty", () => [{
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
      }), JMu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnLintsCapability", () => [{
        no: 1,
        name: "linter_errors",
        kind: "message",
        T: mN,
        repeated: !0
      }, {
        no: 2,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_LoopOnLintsCapability"
      }), eDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnTestsCapability", () => [{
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
      }), tDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.MegaPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_MegaPlannerCapability"
      }), nDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnCommandCapability", () => [{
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
      }), iDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolCallCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "tool_schemas",
        kind: "message",
        T: ZMu,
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
      }), rDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: sDu,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability"
      }), sDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunks",
        kind: "message",
        T: oDu,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff"
      }), oDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk", () => [{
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
        T: N6
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: N6
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk"
      }), aDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DecomposerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_DecomposerCapability"
      }), cDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPickingCapability", () => [{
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
        T: Tms,
        repeated: !0
      }, {
        no: 4,
        name: "files_in_context",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPickingCapability"
      }), lDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.EditTrailCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_EditTrailCapability"
      }), uDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.AutoContextCapability", () => [{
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
      }), dDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: Tms,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPlannerCapability"
      }), hDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.RememberThisCapability", () => [{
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
      }), pDu = S.makeMessageType("aiserver.v1.ComposerCapabilityRequest.CursorRulesCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_CursorRulesCapability"
      }), mDu = S.makeMessageType("aiserver.v1.ComposerCapabilityContext", () => [{
        no: 27,
        name: "slack_integration",
        kind: "message",
        T: gDu,
        oneof: "data"
      }, {
        no: 28,
        name: "github_pr",
        kind: "message",
        T: vDu,
        oneof: "data"
      }, {
        no: 29,
        name: "microsoft_teams_integration",
        kind: "message",
        T: fDu,
        oneof: "data"
      }]), gDu = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.SlackIntegrationContext", () => [{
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
      }), fDu = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.MicrosoftTeamsIntegrationContext", () => [{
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
      }), vDu = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext", () => [{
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
        T: uHs
      }, {
        no: 6,
        name: "conflict_resolution",
        kind: "message",
        T: _Du
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext"
      }), uHs = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.CodeTourContext", () => [{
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
      }), _Du = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext", () => [{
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
        T: bDu,
        repeated: !0
      }, {
        no: 7,
        name: "files",
        kind: "message",
        T: yDu,
        repeated: !0
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext"
      }), bDu = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.HunkReport", () => [{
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
      }), yDu = S.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.ResolvedFile", () => [{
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
  SDu,
  kDu,
  wDu,
  she,
  jUe,
  sDn,
  VUe = W({
    "sandbox_pb.js"() {
      "use strict";

      I(), yi(), SDu = S.makeMessageType("agent.v1.NetworkPolicyLoggingConfig", () => [{
        no: 1,
        name: "decision_log_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "log_format",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), kDu = S.makeMessageType("agent.v1.NetworkPolicy", () => [{
        no: 1,
        name: "version",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 2,
        name: "default_action",
        kind: "enum",
        T: S.getEnumType(wDu),
        opt: !0
      }, {
        no: 3,
        name: "deny",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "allow",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "logging",
        kind: "message",
        T: SDu,
        opt: !0
      }]), wDu = S.makeEnum("agent.v1.NetworkPolicy.DefaultAction", [{
        no: 0,
        name: "DEFAULT_ACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DEFAULT_ACTION_ALLOW",
        localName: "ALLOW"
      }, {
        no: 2,
        name: "DEFAULT_ACTION_DENY",
        localName: "DENY"
      }]), she = S.makeMessageType("agent.v1.SandboxPolicy", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: S.getEnumType(jUe)
      }, {
        no: 2,
        name: "network_access",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "additional_readwrite_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "additional_readonly_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "debug_output_dir",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "disable_tmp_write",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 8,
        name: "allowlist_escalated",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 9,
        name: "enable_shared_build_cache",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "network_policy",
        kind: "message",
        T: kDu,
        opt: !0
      }, {
        no: 11,
        name: "network_policy_strict",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "capture_denies",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 13,
        name: "skip_statsig_defaults",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "read_boundary",
        kind: "enum",
        T: S.getEnumType(sDn)
      }, {
        no: 15,
        name: "additional_read_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), jUe = S.makeEnum("agent.v1.SandboxPolicy.Type", [{
        no: 0,
        name: "TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TYPE_INSECURE_NONE",
        localName: "INSECURE_NONE"
      }, {
        no: 2,
        name: "TYPE_WORKSPACE_READWRITE",
        localName: "WORKSPACE_READWRITE"
      }, {
        no: 3,
        name: "TYPE_WORKSPACE_READONLY",
        localName: "WORKSPACE_READONLY"
      }]), sDn = S.makeEnum("agent.v1.SandboxPolicy.ReadBoundaryMode", [{
        no: 0,
        name: "READ_BOUNDARY_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "READ_BOUNDARY_MODE_SYSTEM",
        localName: "SYSTEM"
      }, {
        no: 2,
        name: "READ_BOUNDARY_MODE_WORKSPACE",
        localName: "WORKSPACE"
      }]);
    }
  }),
  G1e,
  q$,
  det,
  hHt,
  j1e = W({
    "utils_pb.js"() {
      "use strict";

      I(), yi(), G1e = S.makeMessageType("agent.v1.Range", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: q$
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: q$
      }]), q$ = S.makeMessageType("agent.v1.Position", () => [{
        no: 1,
        name: "line",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "column",
        kind: "scalar",
        T: 13
      }]), det = S.makeMessageType("agent.v1.OutputLocation", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "line_count",
        kind: "scalar",
        T: 3
      }]), hHt = S.makeMessageType("agent.v1.SmartModeApproval", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  gkt,
  oDn = W({
    "hook_additional_context_pb.js"() {
      "use strict";

      I(), yi(), gkt = S.makeMessageType("agent.v1.HookAdditionalContext", () => [{
        no: 1,
        name: "hook_event_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  CDu,
  aDn,
  dHs,
  hHs,
  fkt,
  pHs,
  HUi,
  mHs,
  cDn,
  TDu,
  EDu,
  gHs,
  fHs,
  IDu,
  vHs,
  xDu,
  qUe,
  z$,
  _Hs,
  ADu,
  WUi,
  GUi,
  jUi,
  bHs,
  RDu,
  MDu,
  yHs,
  SHs,
  vkt,
  lDn,
  DDu,
  _kt,
  VUi,
  uDn