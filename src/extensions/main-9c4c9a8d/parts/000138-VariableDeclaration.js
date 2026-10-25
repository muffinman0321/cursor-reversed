const GlobFileSearchResult_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GlobFileSearchResult.File", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GlobFileSearchResult_File"
    });

    /**
     * @generated from message aiserver.v1.GlobFileSearchResult.Directory
     */
    const GlobFileSearchResult_Directory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GlobFileSearchResult.Directory", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: GlobFileSearchResult_File,
      repeated: true
    }, {
      no: 3,
      name: "total_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "GlobFileSearchResult_Directory"
    });

    /**
     * @generated from message aiserver.v1.GlobFileSearchStream
     */
    const GlobFileSearchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GlobFileSearchStream", []);

    /**
     * @generated from message aiserver.v1.ListMcpResourcesStream
     */
    const ListMcpResourcesStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMcpResourcesStream", []);

    /**
     * @generated from message aiserver.v1.CallMcpToolStream
     */
    const CallMcpToolStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CallMcpToolStream", []);

    /**
     * @generated from message aiserver.v1.ReadMcpResourceStream
     */
    const ReadMcpResourceStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadMcpResourceStream", []);

    /**
     * @generated from message aiserver.v1.Step
     */
    const Step = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Step", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "prerequisites",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "sub_composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A phase groups related todos together for project-mode plans
     *
     * @generated from message aiserver.v1.PlanPhase
     */
    const PlanPhase = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlanPhase", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreatePlanParams
     */
    const CreatePlanParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePlanParams", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "steps",
      kind: "message",
      T: Step,
      repeated: true
    }, {
      no: 5,
      name: "old_str",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "new_str",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }, {
      no: 9,
      name: "overview",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "is_spec",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "is_project",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "phases",
      kind: "message",
      T: PlanPhase,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreatePlanResult
     */
    const CreatePlanResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePlanResult", () => [{
      no: 1,
      name: "accepted",
      kind: "message",
      T: CreatePlanResult_Accepted,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: CreatePlanResult_Rejected,
      oneof: "result"
    }, {
      no: 3,
      name: "modified",
      kind: "message",
      T: CreatePlanResult_Modified,
      oneof: "result"
    }, {
      no: 4,
      name: "plan_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreatePlanResult.Accepted
     */
    const CreatePlanResult_Accepted = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePlanResult.Accepted", () => [{
      no: 1,
      name: "final_todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }], {
      localName: "CreatePlanResult_Accepted"
    });

    /**
     * Empty for now, but can be extended with rejection reason if needed
     *
     * @generated from message aiserver.v1.CreatePlanResult.Rejected
     */
    const CreatePlanResult_Rejected = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
      localName: "CreatePlanResult_Rejected"
    });

    /**
     * @generated from message aiserver.v1.CreatePlanResult.Modified
     */
    const CreatePlanResult_Modified = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
      no: 1,
      name: "new_plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "final_todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }], {
      localName: "CreatePlanResult_Modified"
    });

    /**
     * @generated from message aiserver.v1.CreatePlanStream
     */
    const CreatePlanStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePlanStream", []);

    /**
     * No parameters needed - reads the parent plan from context
     *
     * @generated from message aiserver.v1.ReadProjectParams
     */
    const ReadProjectParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadProjectParams", []);

    /**
     * @generated from message aiserver.v1.ReadProjectResult
     */
    const ReadProjectResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReadProjectStream
     */
    const ReadProjectStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadProjectStream", []);

    /**
     * @generated from message aiserver.v1.UpdateProjectStringReplacement
     */
    const UpdateProjectStringReplacement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
      no: 1,
      name: "old_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "new_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateProjectParams
     */
    const UpdateProjectParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
      no: 1,
      name: "string_replacements",
      kind: "message",
      T: UpdateProjectStringReplacement,
      repeated: true
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateProjectResult
     */
    const UpdateProjectResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "updated_plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateProjectStream
     */
    const UpdateProjectStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateProjectStream", []);

    /**
     * @generated from message aiserver.v1.AskQuestionParams
     */
    const AskQuestionParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "questions",
      kind: "message",
      T: AskQuestionParams_Question,
      repeated: true
    }, {
      no: 3,
      name: "run_async",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AskQuestionParams.Question
     */
    const AskQuestionParams_Question = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: AskQuestionParams_Option,
      repeated: true
    }, {
      no: 4,
      name: "allow_multiple",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "AskQuestionParams_Question"
    });

    /**
     * @generated from message aiserver.v1.AskQuestionParams.Option
     */
    const AskQuestionParams_Option = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AskQuestionParams_Option"
    });

    /**
     * @generated from message aiserver.v1.AskQuestionResult
     */
    const AskQuestionResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
      no: 1,
      name: "answers",
      kind: "message",
      T: AskQuestionResult_Answer,
      repeated: true
    }, {
      no: 2,
      name: "is_async",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AskQuestionResult.Answer
     */
    const AskQuestionResult_Answer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
      no: 1,
      name: "question_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "selected_option_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "freeform_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "AskQuestionResult_Answer"
    });

    /**
     * @generated from message aiserver.v1.AskQuestionStream
     */
    const AskQuestionStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AskQuestionStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: AskQuestionParams
    }]);

    /**
     * @generated from message aiserver.v1.SwitchModeParams
     */
    const SwitchModeParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
      no: 1,
      name: "from_mode_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "to_mode_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SwitchModeResult
     */
    const SwitchModeResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
      no: 1,
      name: "from_mode_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "to_mode_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "auto_approved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "user_approved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SwitchModeStream
     */
    const SwitchModeStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchModeStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: SwitchModeParams
    }]);

    /**
     * @generated from message aiserver.v1.ComputerUseParams
     */
    const ComputerUseParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
      no: 1,
      name: "actions",
      kind: "message",
      T: _agent_v1_computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_12__.ComputerUseAction,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ComputerUseResult
     */
    const ComputerUseResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: _agent_v1_computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_12__.ComputerUseSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: _agent_v1_computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_12__.ComputerUseError,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.ComputerUseStream
     */
    const ComputerUseStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: ComputerUseParams
    }]);

    /**
     * @generated from message aiserver.v1.WriteShellStdinStream
     */
    const WriteShellStdinStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteShellStdinStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: _agent_v1_background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.WriteShellStdinArgs
    }]);

    /**
     * @generated from message aiserver.v1.WebFetchParams
     */
    const WebFetchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebFetchParams", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.WebFetchResult
     */
    const WebFetchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebFetchResult", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "markdown",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WebFetchStream
     */
    const WebFetchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebFetchStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: WebFetchParams
    }]);

    /**
     * @generated from message aiserver.v1.ReportBugfixResultsParams
     */
    const ReportBugfixResultsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: _agent_v1_report_bugfix_results_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.BugfixResultItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportBugfixResultsResult
     */
    const ReportBugfixResultsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: _agent_v1_report_bugfix_results_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.ReportBugfixResultsSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: _agent_v1_report_bugfix_results_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.ReportBugfixResultsError,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.ReportBugfixResultsStream
     */
    const ReportBugfixResultsStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportBugfixResultsStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: ReportBugfixResultsParams
    }]);

    /**
     * @generated from message aiserver.v1.McpAuthParams
     */
    const McpAuthParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAuthParams", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.McpAuthResult
     */
    const McpAuthResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAuthResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.McpAuthStream
     */
    const McpAuthStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAuthStream", []);

    /**
     * @generated from message aiserver.v1.ConnectScmParams
     */
    const ConnectScmParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
      no: 1,
      name: "github",
      kind: "message",
      T: ConnectScmGithub
    }, {
      no: 2,
      name: "provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "provider_instance",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "reconnect",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "instance_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ConnectScmGithub
     */
    const ConnectScmGithub = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: ConnectScmGithubRepository
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ConnectScmGithubRepository
     */
    const ConnectScmGithubRepository = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConnectScmResult
     */
    const ConnectScmResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConnectScmStream
     */
    const ConnectScmStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectScmStream", []);