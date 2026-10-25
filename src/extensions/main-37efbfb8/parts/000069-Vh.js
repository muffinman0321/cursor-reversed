Vh = ws.makeMessageType("aiserver.v1.ReadProjectParams", []),
      Wh = ws.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
      }]),
      Hh = ws.makeMessageType("aiserver.v1.ReadProjectStream", []),
      $h = ws.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
        no: 1,
        name: "old_string",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_string",
        kind: "scalar",
        T: 9
      }]),
      Kh = ws.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
        no: 1,
        name: "string_replacements",
        kind: "message",
        T: $h,
        repeated: !0
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9
      }]),
      jh = ws.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "updated_plan",
        kind: "scalar",
        T: 9
      }]),
      Yh = ws.makeMessageType("aiserver.v1.UpdateProjectStream", []),
      Jh = ws.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "questions",
        kind: "message",
        T: zh,
        repeated: !0
      }, {
        no: 3,
        name: "run_async",
        kind: "scalar",
        T: 8
      }]),
      zh = ws.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: Xh,
        repeated: !0
      }, {
        no: 4,
        name: "allow_multiple",
        kind: "scalar",
        T: 8
      }], {
        localName: "AskQuestionParams_Question"
      }),
      Xh = ws.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
      }], {
        localName: "AskQuestionParams_Option"
      }),
      Qh = ws.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
        no: 1,
        name: "answers",
        kind: "message",
        T: Zh,
        repeated: !0
      }, {
        no: 2,
        name: "is_async",
        kind: "scalar",
        T: 8
      }]),
      Zh = ws.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
        no: 1,
        name: "question_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "selected_option_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "freeform_text",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "AskQuestionResult_Answer"
      }),
      ef = ws.makeMessageType("aiserver.v1.AskQuestionStream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: Jh
      }]),
      af = ws.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "explanation",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      nf = ws.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "auto_approved",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "user_approved",
        kind: "scalar",
        T: 8
      }]),
      tf = ws.makeMessageType("aiserver.v1.SwitchModeStream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: af
      }]),
      sf = ws.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
        no: 1,
        name: "actions",
        kind: "message",
        T: Nu,
        repeated: !0
      }]),
      of = ws.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Gu,
        oneof: "result"
      }]),
      rf = ws.makeMessageType("aiserver.v1.ComputerUseStream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: sf
      }]),
      mf = ws.makeMessageType("aiserver.v1.WriteShellStdinStream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: bd
      }]),
      df = ws.makeMessageType("aiserver.v1.WebFetchParams", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }]),
      lf = ws.makeMessageType("aiserver.v1.WebFetchResult", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "markdown",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      pf = ws.makeMessageType("aiserver.v1.WebFetchStream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: df
      }]),
      cf = ws.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "results",
        kind: "message",
        T: Vu,
        repeated: !0
      }]),
      uf = ws.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Hu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $u,
        oneof: "result"
      }]),
      Tf = ws.makeMessageType("aiserver.v1.ReportBugfixResultsStream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: cf
      }]),
      _f = ws.makeMessageType("aiserver.v1.McpAuthParams", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }]),
      gf = ws.makeMessageType("aiserver.v1.McpAuthResult", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      kf = ws.makeMessageType("aiserver.v1.McpAuthStream", []),
      hf = ws.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
        no: 1,
        name: "github",
        kind: "message",
        T: ff
      }, {
        no: 2,
        name: "provider",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "provider_instance",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "reconnect",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "instance_host",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      ff = ws.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: vf
      }, {
        no: 2,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      vf = ws.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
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
      Ef = ws.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      yf = ws.makeMessageType("aiserver.v1.ConnectScmStream", []),
      Sf = ws.makeMessageType("aiserver.v1.DocumentationMetadata", () => [{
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
      Rf = ws.makeMessageType("aiserver.v1.DocumentationChunk", () => [{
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
      Nf = ws.makeMessageType("aiserver.v1.DocumentationQueryRequest", () => [{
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
      Cf = ws.makeMessageType("aiserver.v1.DocumentationQueryResponse", () => [{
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
        T: Rf,
        repeated: !0
      }, {
        no: 4,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(If)
      }]),
      If = ws.makeEnum("aiserver.v1.DocumentationQueryResponse.Status", [{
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
      bf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: ws.getEnumType(wf)
      }, {
        no: 2,
        name: "loop_on_lints",
        kind: "message",
        T: Pf,
        oneof: "data"
      }, {
        no: 3,
        name: "loop_on_tests",
        kind: "message",
        T: Df,
        oneof: "data"
      }, {
        no: 4,
        name: "mega_planner",
        kind: "message",
        T: Uf,
        oneof: "data"
      }, {
        no: 5,
        name: "loop_on_command",
        kind: "message",
        T: Ff,
        oneof: "data"
      }, {
        no: 6,
        name: "tool_call",
        kind: "message",
        T: Lf,
        oneof: "data"
      }, {
        no: 7,
        name: "diff_review",
        kind: "message",
        T: xf,
        oneof: "data"
      }, {
        no: 8,
        name: "context_picking",
        kind: "message",
        T: Vf,
        oneof: "data"
      }, {
        no: 9,
        name: "edit_trail",
        kind: "message",
        T: Wf,
        oneof: "data"
      }, {
        no: 10,
        name: "auto_context",
        kind: "message",
        T: Hf,
        oneof: "data"
      }, {
        no: 11,
        name: "context_planner",
        kind: "message",
        T: $f,
        oneof: "data"
      }, {
        no: 12,
        name: "remember_this",
        kind: "message",
        T: Kf,
        oneof: "data"
      }, {
        no: 13,
        name: "decomposer",
        kind: "message",
        T: qf,
        oneof: "data"
      }, {
        no: 14,
        name: "cursor_rules",
        kind: "message",
        T: jf,
        oneof: "data"
      }]),
      wf = ws.makeEnum("aiserver.v1.ComposerCapabilityRequest.ComposerCapabilityType", [{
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
      Af = ws.makeEnum("aiserver.v1.ComposerCapabilityRequest.ToolType", [{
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
      Of = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolSchema", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: ws.getEnumType(Af)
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
          T: Mf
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
      Mf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.SchemaProperty", () => [{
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
      Pf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnLintsCapability", () => [{
        no: 1,
        name: "linter_errors",
        kind: "message",
        T: $i,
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
      Df = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnTestsCapability", () => [{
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
      Uf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.MegaPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_MegaPlannerCapability"
      }),
      Ff = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.LoopOnCommandCapability", () => [{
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
      Lf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ToolCallCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "tool_schemas",
        kind: "message",
        T: Of,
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
      xf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: Gf,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability"
      }),
      Gf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunks",
        kind: "message",
        T: Bf,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff"
      }),
      Bf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk", () => [{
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
        T: Ei
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: Ei
      }], {
        localName: "ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk"
      }),
      qf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.DecomposerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_DecomposerCapability"
      }),
      Vf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPickingCapability", () => [{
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
        T: Cm,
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
      Wf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.EditTrailCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_EditTrailCapability"
      }),
      Hf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.AutoContextCapability", () => [{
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
      $f = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.ContextPlannerCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: Cm,
        repeated: !0
      }], {
        localName: "ComposerCapabilityRequest_ContextPlannerCapability"
      }),
      Kf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.RememberThisCapability", () => [{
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
      jf = ws.makeMessageType("aiserver.v1.ComposerCapabilityRequest.CursorRulesCapability", () => [{
        no: 1,
        name: "custom_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ComposerCapabilityRequest_CursorRulesCapability"
      }),
      Yf = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext", () => [{
        no: 27,
        name: "slack_integration",
        kind: "message",
        T: Jf,
        oneof: "data"
      }, {
        no: 28,
        name: "github_pr",
        kind: "message",
        T: Xf,
        oneof: "data"
      }, {
        no: 29,
        name: "microsoft_teams_integration",
        kind: "message",
        T: zf,
        oneof: "data"
      }]),
      Jf = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.SlackIntegrationContext", () => [{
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
      zf = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.MicrosoftTeamsIntegrationContext", () => [{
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
      Xf = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext", () => [{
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
        T: Qf
      }, {
        no: 6,
        name: "conflict_resolution",
        kind: "message",
        T: Zf
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext"
      }),
      Qf = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.CodeTourContext", () => [{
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
      Zf = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext", () => [{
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
        T: ev,
        repeated: !0
      }, {
        no: 7,
        name: "files",
        kind: "message",
        T: av,
        repeated: !0
      }], {
        localName: "ComposerCapabilityContext_GithubPRContext_ConflictResolutionContext"
      }),
      ev = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.HunkReport", () => [{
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
      av = ws.makeMessageType("aiserver.v1.ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.ResolvedFile", () => [{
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
      nv = ws.makeMessageType("agent.v1.ShellToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: rd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: id
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      tv = ws.makeMessageType("agent.v1.ShellToolCallStdoutDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      sv = ws.makeMessageType("agent.v1.ShellToolCallStderrDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      ov = ws.makeMessageType("agent.v1.ShellToolCallDelta", () => [{
        no: 1,
        name: "stdout",
        kind: "message",
        T: tv,
        oneof: "delta"
      }, {
        no: 2,
        name: "stderr",
        kind: "message",
        T: sv,
        oneof: "delta"
      }]),
      rv = ws.makeMessageType("agent.v1.DeleteArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      iv = ws.makeMessageType("agent.v1.DeleteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: mv,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: dv,
        oneof: "result"
      }, {
        no: 3,
        name: "not_file",
        kind: "message",
        T: lv,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: pv,
        oneof: "result"
      }, {
        no: 5,
        name: "file_busy",
        kind: "message",
        T: cv,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: uv,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: Tv,
        oneof: "result"
      }]),
      mv = ws.makeMessageType("agent.v1.DeleteSuccess", () => [{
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
      }]),
      dv = ws.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      lv = ws.makeMessageType("agent.v1.DeleteNotFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actual_type",
        kind: "scalar",
        T: 9
      }]),
      pv = ws.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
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
      }]),
      cv = ws.makeMessageType("agent.v1.DeleteFileBusy", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      uv = ws.makeMessageType("agent.v1.DeleteRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      Tv = ws.makeMessageType("agent.v1.DeleteError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      _v = ws.makeMessageType("agent.v1.DeleteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: rv
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: iv
      }]),
      gv = ws.makeMessageType("agent.v1.GlobToolArgs", () => [{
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
      }]),
      kv = ws.makeMessageType("agent.v1.GlobToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fv,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hv,
        oneof: "result"
      }]),
      hv = ws.makeMessageType("agent.v1.GlobToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      fv = ws.makeMessageType("agent.v1.GlobToolSuccess", () => [{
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
      }])