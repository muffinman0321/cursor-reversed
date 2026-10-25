OpusChainGetPlanRequest = proto3.makeMessageType("aiserver.v1.OpusChainGetPlanRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "originating_reflection",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "override_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "override_token_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "scored_codebase_context",
    kind: "message",
    T: CodeResult,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: OpusChainGetPlanRequest_CodebaseInformation,
    opt: !0
  }]),
  OpusChainGetPlanRequest_CodebaseInformation = proto3.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: OpusChainGetPlanRequest_CodebaseInformation_File,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: OpusChainGetPlanRequest_CodebaseInformation_QA,
    repeated: !0
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation"
  }),
  OpusChainGetPlanRequest_CodebaseInformation_File = proto3.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "interesting_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation_File"
  }),
  OpusChainGetPlanRequest_CodebaseInformation_QA = proto3.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.QA", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "answer",
    kind: "scalar",
    T: 9
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation_QA"
  }),
  OpusChainGetPlanResponse = proto3.makeMessageType("aiserver.v1.OpusChainGetPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  AiBranchService = {
    typeName: "aiserver.v1.AiBranchService",
    methods: {
      opusChainGetPlan: {
        name: "OpusChainGetPlan",
        I: OpusChainGetPlanRequest,
        O: OpusChainGetPlanResponse,
        kind: MethodKind.ServerStreaming
      },
      opusChainGetFileInstruction: {
        name: "OpusChainGetFileInstruction",
        I: OpusChainGetFileInstructionRequest,
        O: OpusChainGetFileInstructionResponse,
        kind: MethodKind.Unary
      },
      opusChainReflect: {
        name: "OpusChainReflect",
        I: OpusChainReflectRequest,
        O: OpusChainReflectResponse,
        kind: MethodKind.ServerStreaming
      },
      opusChainGetFilePaths: {
        name: "OpusChainGetFilePaths",
        I: OpusChainGetFilePathsRequest,
        O: OpusChainGetFilePathsResponse,
        kind: MethodKind.Unary
      },
      recordAcceptedPatch: {
        name: "RecordAcceptedPatch",
        I: RecordAcceptedPatchRequest,
        O: RecordAcceptedPatchResponse,
        kind: MethodKind.Unary
      },
      reportModeSelection: {
        name: "ReportModeSelection",
        I: ReportModeSelectionRequest,
        O: ReportModeSelectionResponse,
        kind: MethodKind.Unary
      }
    }
  },
  BidiService = {
    typeName: "aiserver.v1.BidiService",
    methods: {
      bidiAppend: {
        name: "BidiAppend",
        I: BidiAppendRequest,
        O: BidiAppendResponse,
        kind: MethodKind.Unary
      }
    }
  },
  BugbotService = {
    typeName: "aiserver.v1.BugbotService",
    methods: {
      logDeeplinkEvent: {
        name: "LogDeeplinkEvent",
        I: LogDeeplinkEventRequest,
        O: LogDeeplinkEventResponse,
        kind: MethodKind.Unary
      },
      getEncryptedBugData: {
        name: "GetEncryptedBugData",
        I: GetEncryptedBugDataRequest,
        O: GetEncryptedBugDataResponse,
        kind: MethodKind.Unary
      },
      getEncryptedBugDataMultiple: {
        name: "GetEncryptedBugDataMultiple",
        I: GetEncryptedBugDataMultipleRequest,
        O: GetEncryptedBugDataMultipleResponse,
        kind: MethodKind.Unary
      },
      addBugbotFeedback: {
        name: "AddBugbotFeedback",
        I: AddBugbotFeedbackRequest,
        O: AddBugbotFeedbackResponse,
        kind: MethodKind.Unary
      },
      getBugBotRunEta: {
        name: "GetBugBotRunEta",
        I: GetBugBotRunEtaRequest,
        O: GetBugBotRunEtaResponse,
        kind: MethodKind.Unary
      }
    }
  },
  DocumentationMetadata = proto3.makeMessageType("aiserver.v1.DocumentationMetadata", () => [{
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
  }]),
  DocumentationChunk = proto3.makeMessageType("aiserver.v1.DocumentationChunk", () => [{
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
  }]),
  DocumentationQueryRequest = proto3.makeMessageType("aiserver.v1.DocumentationQueryRequest", () => [{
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
  }]),
  DocumentationQueryResponse = proto3.makeMessageType("aiserver.v1.DocumentationQueryResponse", () => [{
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
    T: DocumentationChunk,
    repeated: !0
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DocumentationQueryResponse_Status)
  }]),
  DocumentationQueryResponse_Status = proto3.makeEnum("aiserver.v1.DocumentationQueryResponse.Status", [{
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
  }]),
  ComposerCapabilityRequest = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(ComposerCapabilityRequest_ComposerCapabilityType)
  }, {
    no: 2,
    name: "loop_on_lints",
    kind: "message",
    T: ComposerCapabilityRequest_LoopOnLintsCapability,
    oneof: "data"
  }, {
    no: 3,
    name: "loop_on_tests",
    kind: "message",
    T: ComposerCapabilityRequest_LoopOnTestsCapability,
    oneof: "data"
  }, {
    no: 4,
    name: "mega_planner",
    kind: "message",
    T: ComposerCapabilityRequest_MegaPlannerCapability,
    oneof: "data"
  }, {
    no: 5,
    name: "loop_on_command",
    kind: "message",
    T: ComposerCapabilityRequest_LoopOnCommandCapability,
    oneof: "data"
  }, {
    no: 6,
    name: "tool_call",
    kind: "message",
    T: ComposerCapabilityRequest_ToolCallCapability,
    oneof: "data"
  }, {
    no: 7,
    name: "diff_review",
    kind: "message",
    T: ComposerCapabilityRequest_DiffReviewCapability,
    oneof: "data"
  }, {
    no: 8,
    name: "context_picking",
    kind: "message",
    T: ComposerCapabilityRequest_ContextPickingCapability,
    oneof: "data"
  }, {
    no: 9,
    name: "edit_trail",
    kind: "message",
    T: ComposerCapabilityRequest_EditTrailCapability,
    oneof: "data"
  }, {
    no: 10,
    name: "auto_context",
    kind: "message",
    T: ComposerCapabilityRequest_AutoContextCapability,
    oneof: "data"
  }, {
    no: 11,
    name: "context_planner",
    kind: "message",
    T: ComposerCapabilityRequest_ContextPlannerCapability,
    oneof: "data"
  }, {
    no: 12,
    name: "remember_this",
    kind: "message",
    T: ComposerCapabilityRequest_RememberThisCapability,
    oneof: "data"
  }, {
    no: 13,
    name: "decomposer",
    kind: "message",
    T: ComposerCapabilityRequest_DecomposerCapability,
    oneof: "data"
  }, {
    no: 14,
    name: "cursor_rules",
    kind: "message",
    T: ComposerCapabilityRequest_CursorRulesCapability,
    oneof: "data"
  }]),
  ComposerCapabilityRequest_ComposerCapabilityType = proto3.makeEnum("aiserver.v1.ComposerCapabilityRequest.ComposerCapabilityType", [{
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
  }]),
  ComposerCapabilityRequest_ToolType = proto3.makeEnum("aiserver.v1.ComposerCapabilityRequest.ToolType", [{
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
  }]),
  ComposerCapabilityRequest_ToolSchema = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolSchema", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(ComposerCapabilityRequest_ToolType)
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
      T: ComposerCapabilityRequest_SchemaProperty
    }
  }, {
    no: 4,
    name: "required",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "ComposerCapabilityRequest_ToolSchema"
  }),
  ComposerCapabilityRequest_SchemaProperty = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.SchemaProperty", () => [{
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
  }),
  ComposerCapabilityRequest_LoopOnLintsCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnLintsCapability", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: LinterErrors,
    repeated: !0
  }, {
    no: 2,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ComposerCapabilityRequest_LoopOnLintsCapability"
  }),
  ComposerCapabilityRequest_LoopOnTestsCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnTestsCapability", () => [{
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
  }),
  ComposerCapabilityRequest_MegaPlannerCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.MegaPlannerCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ComposerCapabilityRequest_MegaPlannerCapability"
  }),
  ComposerCapabilityRequest_LoopOnCommandCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnCommandCapability", () => [{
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
  }),
  ComposerCapabilityRequest_ToolCallCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolCallCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_schemas",
    kind: "message",
    T: ComposerCapabilityRequest_ToolSchema,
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
  }),
  ComposerCapabilityRequest_DiffReviewCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "diffs",
    kind: "message",
    T: ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff,
    repeated: !0
  }], {
    localName: "ComposerCapabilityRequest_DiffReviewCapability"
  }),
  ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunks",
    kind: "message",
    T: ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk,
    repeated: !0
  }], {
    localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff"
  }),
  ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk", () => [{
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
    T: LineRange
  }, {
    no: 4,
    name: "new_range",
    kind: "message",
    T: LineRange
  }], {
    localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk"
  }),
  ComposerCapabilityRequest_DecomposerCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DecomposerCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ComposerCapabilityRequest_DecomposerCapability"
  }),
  ComposerCapabilityRequest_ContextPickingCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPickingCapability", () => [{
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
    T: CodeChunk,
    repeated: !0
  }, {
    no: 4,
    name: "files_in_context",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "ComposerCapabilityRequest_ContextPickingCapability"
  }),
  ComposerCapabilityRequest_EditTrailCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.EditTrailCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ComposerCapabilityRequest_EditTrailCapability"
  }),
  ComposerCapabilityRequest_AutoContextCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.AutoContextCapability", () => [{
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
  }),
  ComposerCapabilityRequest_ContextPlannerCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPlannerCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "attached_code_chunks",
    kind: "message",
    T: CodeChunk,
    repeated: !0
  }], {
    localName: "ComposerCapabilityRequest_ContextPlannerCapability"
  }),
  ComposerCapabilityRequest_RememberThisCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.RememberThisCapability", () => [{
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
  }),
  ComposerCapabilityRequest_CursorRulesCapability = proto3.makeMessageType("aiserver.v1.ComposerCapabilityRequest.CursorRulesCapability", () => [{
    no: 1,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ComposerCapabilityRequest_CursorRulesCapability"
  }),
  ComposerCapabilityContext = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext", () => [{
    no: 27,
    name: "slack_integration",
    kind: "message",
    T: ComposerCapabilityContext_SlackIntegrationContext,
    oneof: "data"
  }, {
    no: 28,
    name: "github_pr",
    kind: "message",
    T: ComposerCapabilityContext_GithubPRContext,
    oneof: "data"
  }, {
    no: 29,
    name: "microsoft_teams_integration",
    kind: "message",
    T: ComposerCapabilityContext_MicrosoftTeamsIntegrationContext,
    oneof: "data"
  }]),
  ComposerCapabilityContext_SlackIntegrationContext = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.SlackIntegrationContext", () => [{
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
  }),
  ComposerCapabilityContext_MicrosoftTeamsIntegrationContext = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.MicrosoftTeamsIntegrationContext", () => [{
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
  }),
  ComposerCapabilityContext_GithubPRContext = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext", () => [{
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
    T: ComposerCapabilityContext_GithubPRContext_CodeTourContext
  }, {
    no: 6,
    name: "conflict_resolution",
    kind: "message",
    T: ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext
  }], {
    localName: "ComposerCapabilityContext_GithubPRContext"
  }),
  ComposerCapabilityContext_GithubPRContext_CodeTourContext = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.CodeTourContext", () => [{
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
  }),
  ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext", () => [{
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
    T: ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext_HunkReport,
    repeated: !0
  }, {
    no: 7,
    name: "files",
    kind: "message",
    T: ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext_ResolvedFile,
    repeated: !0
  }], {
    localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext"
  }),
  ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext_HunkReport = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.HunkReport", () => [{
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
  }),
  ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext_ResolvedFile = proto3.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.ResolvedFile", () => [{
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
  }),
  ChunkType = proto3.makeEnum("aiserver.v1.ChunkType", [{
    no: 0,
    name: "CHUNK_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHUNK_TYPE_CODEBASE",
    localName: "CODEBASE"
  }, {
    no: 2,
    name: "CHUNK_TYPE_LONG_FILE",
    localName: "LONG_FILE"
  }, {
    no: 3,
    name: "CHUNK_TYPE_DOCS",
    localName: "DOCS"
  }]),
  SubagentType2 = proto3.makeEnum("aiserver.v1.SubagentType", [{
    no: 0,
    name: "SUBAGENT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SUBAGENT_TYPE_DEEP_SEARCH",
    localName: "DEEP_SEARCH"
  }, {
    no: 2,
    name: "SUBAGENT_TYPE_FIX_LINTS",
    localName: "FIX_LINTS"
  }, {
    no: 3,
    name: "SUBAGENT_TYPE_TASK",
    localName: "TASK"
  }, {
    no: 4,
    name: "SUBAGENT_TYPE_SPEC",
    localName: "SPEC"
  }]),
  StreamReplayChatRequest = proto3.makeMessageType("aiserver.v1.StreamReplayChatRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tokens_per_second",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  StreamUnifiedChatRequestWithTools = proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequestWithTools", () => [{
    no: 1,
    name: "stream_unified_chat_request",
    kind: "message",
    T: StreamUnifiedChatRequest,
    oneof: "request"
  }, {
    no: 2,
    name: "client_side_tool_v2_result",
    kind: "message",
    T: ClientSideToolV2Result,
    oneof: "request"
  }]),
  UserRules = proto3.makeMessageType("aiserver.v1.UserRules", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: ConversationMessage_KnowledgeItem,
    repeated: !0
  }]),
  StreamStart = proto3.makeMessageType("aiserver.v1.StreamStart", () => [{
    no: 1,
    name: "padding",
    kind: "scalar",
    T: 9
  }]),
  SpanContext2 = proto3.makeMessageType("aiserver.v1.SpanContext", () => [{
    no: 1,
    name: "trace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "span_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "trace_flags",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 4,
    name: "trace_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StreamUnifiedChatResponseWithTools = proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponseWithTools", () => [{
    no: 1,
    name: "client_side_tool_v2_call",
    kind: "message",
    T: ClientSideToolV2Call,
    oneof: "response"
  }, {
    no: 2,
    name: "stream_unified_chat_response",
    kind: "message",
    T: StreamUnifiedChatResponse,
    oneof: "response"
  }, {
    no: 3,
    name: "conversation_summary",
    kind: "message",
    T: ConversationSummary,
    oneof: "response"
  }, {
    no: 4,
    name: "user_rules",
    kind: "message",
    T: UserRules,
    oneof: "response"
  }, {
    no: 5,
    name: "stream_start",
    kind: "message",
    T: StreamStart,
    oneof: "response"
  }, {
    no: 6,
    name: "tracing_context",
    kind: "message",
    T: SpanContext2,
    opt: !0
  }, {
    no: 7,
    name: "event_id",
    kind: "scalar",
    T: 9
  }]),
  StreamUnifiedChatRequestWithToolsIdempotent = proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequestWithToolsIdempotent", () => [{
    no: 1,
    name: "client_chunk",
    kind: "message",
    T: StreamUnifiedChatRequestWithTools,
    oneof: "request"
  }, {
    no: 2,
    name: "abort",
    kind: "message",
    T: Empty,
    oneof: "request"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: Empty,
    oneof: "request"
  }, {
    no: 4,
    name: "idempotency_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "seqno",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  WelcomeMessage = proto3.makeMessageType("aiserver.v1.WelcomeMessage", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_degraded_mode",
    kind: "scalar",
    T: 8
  }]),
  StreamUnifiedChatResponseWithToolsIdempotent = proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponseWithToolsIdempotent", () => [{
    no: 1,
    name: "server_chunk",
    kind: "message",
    T: StreamUnifiedChatResponseWithTools,
    oneof: "response"
  }, {
    no: 3,
    name: "welcome_message",
    kind: "message",
    T: WelcomeMessage,
    oneof: "response"
  }, {
    no: 4,
    name: "seqno_ack",
    kind: "scalar",
    T: 13,
    oneof: "response"
  }]),
  ConversationSummary = proto3.makeMessageType("aiserver.v1.ConversationSummary", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation_last_bubble_id_inclusive",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "client_should_start_sending_from_inclusive_bubble_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "previous_conversation_summary_bubble_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "includes_tool_results",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "strategy",
    kind: "scalar",
    T: 9
  }]),
  ContextToRank = proto3.makeMessageType("aiserver.v1.ContextToRank", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "line_range",
    kind: "message",
    T: LineRange,
    opt: !0
  }, {
    no: 4,
    name: "code_block",
    kind: "message",
    T: CodeBlock,
    opt: !0
  }]),
  RankedContext = proto3.makeMessageType("aiserver.v1.RankedContext", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: ContextToRank
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  DocumentationCitation = proto3.makeMessageType("aiserver.v1.DocumentationCitation", () => [{
    no: 1,
    name: "chunks",
    kind: "message",
    T: DocumentationChunk,
    repeated: !0
  }]),
  WebCitation = proto3.makeMessageType("aiserver.v1.WebCitation", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: WebReference,
    repeated: !0
  }]),
  WebReference = proto3.makeMessageType("aiserver.v1.WebReference", () => [{
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunk",
    kind: "scalar",
    T: 9
  }]),
  DocsReference = proto3.makeMessageType("aiserver.v1.DocsReference", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunk",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  AiWebSearchResult = proto3.makeMessageType("aiserver.v1.AiWebSearchResult", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  AiWebSearchResults = proto3.makeMessageType("aiserver.v1.AiWebSearchResults", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: AiWebSearchResult,
    repeated: !0
  }]),
  StatusUpdate = proto3.makeMessageType("aiserver.v1.StatusUpdate", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StatusUpdates = proto3.makeMessageType("aiserver.v1.StatusUpdates", () => [{
    no: 1,
    name: "updates",
    kind: "message",
    T: StatusUpdate,
    repeated: !0
  }]),
  RerankDocumentsRequest = proto3.makeMessageType("aiserver.v1.RerankDocumentsRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "documents",
    kind: "message",
    T: Document,
    repeated: !0
  }]),
  RerankDocumentsResponse = proto3.makeMessageType("aiserver.v1.RerankDocumentsResponse", () => [{
    no: 1,
    name: "documents",
    kind: "message",
    T: DocumentIdsWithScores,
    repeated: !0
  }]),
  Document = proto3.makeMessageType("aiserver.v1.Document", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DocumentIdsWithScores = proto3.makeMessageType("aiserver.v1.DocumentIdsWithScores", () => [{
    no: 1,
    name: "document_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  ComposerFileDiffHistory = proto3.makeMessageType("aiserver.v1.ComposerFileDiffHistory", () => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff_history",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "diff_history_timestamps",
    kind: "scalar",
    T: 1,
    repeated: !0
  }]),
  WorkspaceFolder2 = proto3.makeMessageType("aiserver.v1.WorkspaceFolder", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }])