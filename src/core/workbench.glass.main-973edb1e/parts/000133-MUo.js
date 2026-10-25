MUo,
  DUo,
  SPd,
  kPd,
  wPd,
  HCr = L({
    "docs_pb.js"() {
      "use strict";

      E(), hr(), MUo = x.makeMessageType("aiserver.v1.DocumentationMetadata", () => [{
        no: 1,
        name: "prefix_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "doc_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_different_prefix_origin",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "true_prefix_url",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "public",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), DUo = x.makeMessageType("aiserver.v1.DocumentationChunk", () => [{
        no: 1,
        name: "doc_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "page_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "documentation_chunk",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
      }, {
        no: 5,
        name: "page_title",
        kind: "scalar",
        T: 9
      }]), SPd = x.makeMessageType("aiserver.v1.DocumentationQueryRequest", () => [{
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "top_k",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "rerank_results",
        kind: "scalar",
        T: 8
      }]), kPd = x.makeMessageType("aiserver.v1.DocumentationQueryResponse", () => [{
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "doc_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "doc_chunks",
        kind: "message",
        T: DUo,
        repeated: !0
      }, {
        no: 4,
        name: "status",
        kind: "enum",
        T: x.getEnumType(wPd)
      }]), wPd = x.makeEnum("aiserver.v1.DocumentationQueryResponse.Status", [{
        no: 0,
        name: "STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "STATUS_NOT_FOUND",
        localName: "NOT_FOUND"
      }, {
        no: 2,
        name: "STATUS_SUCCESS",
        localName: "SUCCESS"
      }, {
        no: 3,
        name: "STATUS_FAILURE",
        localName: "FAILURE"
      }]);
    }
  }),
  CPd,
  lo,
  NUo,
  TPd,
  EPd,
  IPd,
  xPd,
  APd,
  RPd,
  PPd,
  MPd,
  DPd,
  NPd,
  LPd,
  OPd,
  FPd,
  BPd,
  UPd,
  jPd,
  $Pd,
  HPd,
  WPd,
  GPd,
  qPd,
  LUo,
  zPd,
  VPd,
  KPd,
  og = L({
    "composer_pb.js"() {
      "use strict";

      E(), hr(), qu(), CPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: x.getEnumType(lo)
      }, {
        no: 2,
        name: "loop_on_lints",
        kind: "message",
        T: IPd,
        oneof: "data"
      }, {
        no: 3,
        name: "loop_on_tests",
        kind: "message",
        T: xPd,
        oneof: "data"
      }, {
        no: 4,
        name: "mega_planner",
        kind: "message",
        T: APd,
        oneof: "data"
      }, {
        no: 5,
        name: "loop_on_command",
        kind: "message",
        T: RPd,
        oneof: "data"
      }, {
        no: 6,
        name: "tool_call",
        kind: "message",
        T: PPd,
        oneof: "data"
      }, {
        no: 7,
        name: "diff_review",
        kind: "message",
        T: MPd,
        oneof: "data"
      }, {
        no: 8,
        name: "context_picking",
        kind: "message",
        T: OPd,
        oneof: "data"
      }, {
        no: 9,
        name: "edit_trail",
        kind: "message",
        T: FPd,
        oneof: "data"
      }, {
        no: 10,
        name: "auto_context",
        kind: "message",
        T: BPd,
        oneof: "data"
      }, {
        no: 11,
        name: "context_planner",
        kind: "message",
        T: UPd,
        oneof: "data"
      }, {
        no: 12,
        name: "remember_this",
        kind: "message",
        T: jPd,
        oneof: "data"
      }, {
        no: 13,
        name: "decomposer",
        kind: "message",
        T: LPd,
        oneof: "data"
      }, {
        no: 14,
        name: "cursor_rules",
        kind: "message",
        T: $Pd,
        oneof: "data"
      }]), lo = x.makeEnum("aiserver.v1.ComposerCapabilityRequest.ComposerCapabilityType", [{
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
      }]), NUo = x.makeEnum("aiserver.v1.ComposerCapabilityRequest.ToolType", [{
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
      }]), TPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolSchema", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: x.getEnumType(NUo)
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
          T: EPd
        }
      }, {
        no: 4,
        name: "required",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ToolSchema"
      }), EPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.SchemaProperty", () => [{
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
      }), IPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnLintsCapability", () => [{
        no: 1,
        name: "linter_errors",
        kind: "message",
        T: rF,
        repeated: !0
      }, {
        no: 2,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_LoopOnLintsCapability"
      }), xPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnTestsCapability", () => [{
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
      }), APd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.MegaPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_MegaPlannerCapability"
      }), RPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnCommandCapability", () => [{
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
      }), PPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolCallCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "tool_schemas",
        kind: "message",
        T: TPd,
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
      }), MPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: DPd,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability"
      }), DPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunks",
        kind: "message",
        T: NPd,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff"
      }), NPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk", () => [{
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
        T: mW
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: mW
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk"
      }), LPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DecomposerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_DecomposerCapability"
      }), OPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPickingCapability", () => [{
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
        T: C9o,
        repeated: !0
      }, {
        no: 4,
        name: "files_in_context",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPickingCapability"
      }), FPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.EditTrailCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_EditTrailCapability"
      }), BPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.AutoContextCapability", () => [{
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
      }), UPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: C9o,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPlannerCapability"
      }), jPd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.RememberThisCapability", () => [{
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
      }), $Pd = x.makeMessageType("aiserver.v1.ComposerCapabilityRequest.CursorRulesCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_CursorRulesCapability"
      }), HPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext", () => [{
        no: 27,
        name: "slack_integration",
        kind: "message",
        T: WPd,
        oneof: "data"
      }, {
        no: 28,
        name: "github_pr",
        kind: "message",
        T: qPd,
        oneof: "data"
      }, {
        no: 29,
        name: "microsoft_teams_integration",
        kind: "message",
        T: GPd,
        oneof: "data"
      }]), WPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.SlackIntegrationContext", () => [{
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
      }), GPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.MicrosoftTeamsIntegrationContext", () => [{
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
      }), qPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext", () => [{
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
        T: LUo
      }, {
        no: 6,
        name: "conflict_resolution",
        kind: "message",
        T: zPd
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext"
      }), LUo = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.CodeTourContext", () => [{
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
      }), zPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext", () => [{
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
        T: VPd,
        repeated: !0
      }, {
        no: 7,
        name: "files",
        kind: "message",
        T: KPd,
        repeated: !0
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext"
      }), VPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.HunkReport", () => [{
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
      }), KPd = x.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.ResolvedFile", () => [{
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
  Yse,
  OUo,
  YPd,
  FUo,
  IBt = L({
    "shell_tool_pb.js"() {
      "use strict";

      E(), hr(), Mte(), Yse = x.makeMessageType("agent.v1.ShellToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: B$e
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Fj
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), OUo = x.makeMessageType("agent.v1.ShellToolCallStdoutDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), YPd = x.makeMessageType("agent.v1.ShellToolCallStderrDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), FUo = x.makeMessageType("agent.v1.ShellToolCallDelta", () => [{
        no: 1,
        name: "stdout",
        kind: "message",
        T: OUo,
        oneof: "delta"
      }, {
        no: 2,
        name: "stderr",
        kind: "message",
        T: YPd,
        oneof: "delta"
      }]);
    }
  }),
  xgn,
  Mtt,
  BUo,
  UUo,
  XPd,
  QPd,
  ZPd,
  jUo,
  rsi,
  Agn = L({
    "delete_exec_pb.js"() {
      "use strict";

      E(), hr(), xgn = x.makeMessageType("agent.v1.DeleteArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Mtt = x.makeMessageType("agent.v1.DeleteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: BUo,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: UUo,
        oneof: "result"
      }, {
        no: 3,
        name: "not_file",
        kind: "message",
        T: XPd,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: QPd,
        oneof: "result"
      }, {
        no: 5,
        name: "file_busy",
        kind: "message",
        T: ZPd,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: jUo,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: rsi,
        oneof: "result"
      }]), BUo = x.makeMessageType("agent.v1.DeleteSuccess", () => [{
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
      }]), UUo = x.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), XPd = x.makeMessageType("agent.v1.DeleteNotFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actual_type",
        kind: "scalar",
        T: 9
      }]), QPd = x.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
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
      }]), ZPd = x.makeMessageType("agent.v1.DeleteFileBusy", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), jUo = x.makeMessageType("agent.v1.DeleteRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), rsi = x.makeMessageType("agent.v1.DeleteError", () => [{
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
  xBt,
  WCr = L({
    "delete_tool_pb.js"() {
      "use strict";

      E(), hr(), Agn(), xBt = x.makeMessageType("agent.v1.DeleteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: xgn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Mtt
      }]);
    }
  }),
  ssi,
  Rgn,
  $Uo,
  GCr,
  Zbt,
  osi = L({
    "glob_tool_pb.js"() {
      "use strict";

      E(), hr(), ssi = x.makeMessageType("agent.v1.GlobToolArgs", () => [{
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
      }]), Rgn = x.makeMessageType("agent.v1.GlobToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: GCr,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $Uo,
        oneof: "result"
      }]), $Uo = x.makeMessageType("agent.v1.GlobToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), GCr = x.makeMessageType("agent.v1.GlobToolSuccess", () => [{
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
      }]), Zbt = x.makeMessageType("agent.v1.GlobToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ssi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Rgn
      }]);
    }
  }),
  Jbt,
  o6e,
  asi,
  Pgn,
  eyt,
  HUo,
  WUo,
  qCr,
  zCr,
  VCr,
  KCr,
  ABt = L({
    "grep_exec_pb.js"() {
      "use strict";

      E(), hr(), Ctt(), Jbt = x.makeMessageType("agent.v1.GrepArgs", () => [{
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
        T: Wke,
        opt: !0
      }, {
        no: 16,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), o6e = x.makeMessageType("agent.v1.GrepResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Pgn,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: asi,
        oneof: "result"
      }]), asi = x.makeMessageType("agent.v1.GrepError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Pgn = x.makeMessageType("agent.v1.GrepSuccess", () => [{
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
          T: eyt
        }
      }, {
        no: 5,
        name: "active_editor_result",
        kind: "message",
        T: eyt,
        opt: !0
      }]), eyt = x.makeMessageType("agent.v1.GrepUnionResult", () => [{
        no: 1,
        name: "count",
        kind: "message",
        T: HUo,
        oneof: "result"
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: qCr,
        oneof: "result"
      }, {
        no: 3,
        name: "content",
        kind: "message",
        T: zCr,
        oneof: "result"
      }]), HUo = x.makeMessageType("agent.v1.GrepCountResult", () => [{
        no: 1,
        name: "counts",
        kind: "message",
        T: WUo,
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
      }]), WUo = x.makeMessageType("agent.v1.GrepFileCount", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
      }]), qCr = x.makeMessageType("agent.v1.GrepFilesResult", () => [{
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
      }]), zCr = x.makeMessageType("agent.v1.GrepContentResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: VCr,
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
      }]), VCr = x.makeMessageType("agent.v1.GrepFileMatch", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "matches",
        kind: "message",
        T: KCr,
        repeated: !0
      }]), KCr = x.makeMessageType("agent.v1.GrepContentMatch", () => [{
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
  a6e,
  RBt = L({
    "grep_tool_pb.js"() {
      "use strict";

      E(), hr(), ABt(), a6e = x.makeMessageType("agent.v1.GrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Jbt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: o6e
      }]);
    }
  }),
  Mgn,
  Dgn,
  GUo,
  JPd,
  qUo,
  tyt,
  Kde