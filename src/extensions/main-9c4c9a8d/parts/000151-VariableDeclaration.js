const TaskListChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskListChange", () => [{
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
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TaskListItemState)
    }, {
      no: 4,
      name: "is_removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "note",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KeepTaskListResponse
     */
    const KeepTaskListResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KeepTaskListResponse", () => [{
      no: 1,
      name: "changes",
      kind: "message",
      T: TaskListChange,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TestModelStatusRequest
     */
    const TestModelStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestModelStatusRequest", () => [{
      no: 1,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TestModelStatusResponse
     */
    const TestModelStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestModelStatusResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "latency",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "ttft",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 4,
      name: "max_time_between_chunks",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 5,
      name: "server_timing",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Admin LLM Gateway Model Test. Distinct from TestModelStatus,
     * which is an IDE latency diagnostic and does not stamp the gateway hop.
     * name and status are locked JSON strings so Connect toJson() emits
     * reach|auth|send|response and pass|fail|skipped.
     *
     * @generated from message aiserver.v1.LlmGatewayModelTestStage
     */
    const LlmGatewayModelTestStage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayModelTestStage", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "error_class",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Portal inspect. Request/response bodies and status only.
     * Do not add request_headers / response_headers (or similar maps) —
     * header maps must be omitted, not redacted-and-shown.
     *
     * @generated from message aiserver.v1.LlmGatewayModelTestInspect
     */
    const LlmGatewayModelTestInspect = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayModelTestInspect", () => [{
      no: 1,
      name: "http_status",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "request",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "response",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "latency_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayModelTestUsage
     */
    const LlmGatewayModelTestUsage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayModelTestUsage", () => [{
      no: 1,
      name: "billed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayConnectionTesterRequest
     */
    const LlmGatewayConnectionTesterRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayConnectionTesterRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "auth_token_override",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "header_overrides",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayConnectionTesterResponse
     */
    const LlmGatewayConnectionTesterResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayConnectionTesterResponse", () => [{
      no: 1,
      name: "stages",
      kind: "message",
      T: LlmGatewayModelTestStage,
      repeated: true
    }, {
      no: 2,
      name: "inspect",
      kind: "message",
      T: LlmGatewayModelTestInspect
    }, {
      no: 3,
      name: "usage",
      kind: "message",
      T: LlmGatewayModelTestUsage
    }]);

    /**
     * Sends Anthropic's synthetic `config-test` prompt frame (no user content) to
     * the URL in the form, signed with the team's saved secret, and reports the
     * verdict or one of the spec's failure categories.
     *
     * @generated from message aiserver.v1.TestTeamInferenceHookConnectionRequest
     */
    const TestTeamInferenceHookConnectionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "headers",
      kind: "message",
      T: TestTeamInferenceHookConnectionRequest_Headers
    }, {
      no: 4,
      name: "verdict_timeout_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * Write-only header values typed into the form, wrapped for presence.
     *
     * @generated from message aiserver.v1.TestTeamInferenceHookConnectionRequest.Headers
     */
    const TestTeamInferenceHookConnectionRequest_Headers = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionRequest.Headers", () => [{
      no: 1,
      name: "values",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }], {
      localName: "TestTeamInferenceHookConnectionRequest_Headers"
    });

    /**
     * @generated from message aiserver.v1.TestTeamInferenceHookConnectionResponse
     */
    const TestTeamInferenceHookConnectionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionResponse", () => [{
      no: 1,
      name: "ok",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookTestOutcome)
    }, {
      no: 3,
      name: "status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "latency_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "deny_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "reference_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Request to evaluate a prompt-based hook using an LLM
     *
     * @generated from message aiserver.v1.EvaluatePromptHookRequest
     */
    const EvaluatePromptHookRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EvaluatePromptHookRequest", () => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "hook_input_json",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Value
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Response from evaluating a prompt-based hook
     *
     * @generated from message aiserver.v1.EvaluatePromptHookResponse
     */
    const EvaluatePromptHookResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EvaluatePromptHookResponse", () => [{
      no: 1,
      name: "ok",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One element line of a macOS accessibility snapshot, as the client parsed it.
     *
     * @generated from message aiserver.v1.ComputerUseAxElement
     */
    const ComputerUseAxElement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseAxElement", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "role",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "flags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "actions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * One action the loop already took for the current goal.
     *
     * @generated from message aiserver.v1.ComputerUsePastAction
     */
    const ComputerUsePastAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUsePastAction", () => [{
      no: 1,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "element",
      kind: "message",
      T: ComputerUseAxElement,
      opt: true
    }, {
      no: 3,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "tree_changed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * What the last action changed, as the client's tree diff rendered it.
     *
     * @generated from message aiserver.v1.ComputerUseTreeDiff
     */
    const ComputerUseTreeDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseTreeDiff", () => [{
      no: 1,
      name: "value_changes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "added",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "removed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ComputerUseDecideNextActionRequest
     */
    const ComputerUseDecideNextActionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseDecideNextActionRequest", () => [{
      no: 1,
      name: "attempt_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "step_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "iteration",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "goal",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "expect",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "candidates",
      kind: "message",
      T: ComputerUseAxElement,
      repeated: true
    }, {
      no: 7,
      name: "actions",
      kind: "message",
      T: ComputerUsePastAction,
      repeated: true
    }, {
      no: 8,
      name: "changed_since_last_action",
      kind: "message",
      T: ComputerUseTreeDiff,
      opt: true
    }]);

    /**
     * A choice: the top label and the probability of every label offered.
     *
     * @generated from message aiserver.v1.ComputerUseActionChoice
     */
    const ComputerUseActionChoice = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseActionChoice", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "probabilities",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 1 /* ScalarType.DOUBLE */
      }
    }]);

    /**
     * @generated from message aiserver.v1.ComputerUseDecideNextActionResponse
     */
    const ComputerUseDecideNextActionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputerUseDecideNextActionResponse", () => [{
      no: 1,
      name: "kind",
      kind: "message",
      T: ComputerUseActionChoice
    }, {
      no: 2,
      name: "item",
      kind: "message",
      T: ComputerUseActionChoice
    }, {
      no: 3,
      name: "key",
      kind: "message",
      T: ComputerUseActionChoice
    }, {
      no: 4,
      name: "present",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 5,
      name: "goal_reached",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 6,
      name: "unreachable",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "last_landed",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 8,
      name: "expect",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TryParseTypeScriptTreeSitterRequest
     * @deprecated
     */
    const TryParseTypeScriptTreeSitterRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TryParseTypeScriptTreeSitterRequest", () => [{
      no: 1,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TryParseTypeScriptTreeSitterResponse
     * @deprecated
     */
    const TryParseTypeScriptTreeSitterResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TryParseTypeScriptTreeSitterResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DevOnlyGetPastRequestIdsRequest
     */
    const DevOnlyGetPastRequestIdsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DevOnlyGetPastRequestIdsRequest", () => [{
      no: 1,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DevOnlyPastRequest
     */
    const DevOnlyPastRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DevOnlyPastRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "date_time",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "feature_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "s3_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "num_prompt_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "num_completion_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "api_call_method",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DevOnlyGetPastRequestIdsResponse
     */
    const DevOnlyGetPastRequestIdsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DevOnlyGetPastRequestIdsResponse", () => [{
      no: 1,
      name: "past_requests",
      kind: "message",
      T: DevOnlyPastRequest,
      repeated: true
    }, {
      no: 10,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetCodebaseQuestionsResponse
     */
    const GetCodebaseQuestionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCodebaseQuestionsResponse", () => [{
      no: 1,
      name: "questions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AtSymbolOption
     */
    const AtSymbolOption = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AtSymbolOption", () => [{
      no: 1,
      name: "index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AtSymbolDependencyInformation
     */
    const AtSymbolDependencyInformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AtSymbolDependencyInformation", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "from_file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetAtSymbolSuggestionsRequest
     */
    const GetAtSymbolSuggestionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAtSymbolSuggestionsRequest", () => [{
      no: 1,
      name: "current_file_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "at_symbol_dependencies",
      kind: "message",
      T: AtSymbolDependencyInformation,
      repeated: true
    }, {
      no: 3,
      name: "at_symbol_options",
      kind: "message",
      T: AtSymbolOption,
      repeated: true
    }, {
      no: 4,
      name: "user_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.GetAtSymbolSuggestionsResponse
     */
    const GetAtSymbolSuggestionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAtSymbolSuggestionsResponse", () => [{
      no: 1,
      name: "indices",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 2,
      name: "explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CurrentFolderFileOrFolder
     */
    const CurrentFolderFileOrFolder = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CurrentFolderFileOrFolder", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_folder",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTerminalCompletionRequest
     */
    const GetTerminalCompletionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTerminalCompletionRequest", () => [{
      no: 1,
      name: "current_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "command_history",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "file_diff_histories",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppFileDiffHistory,
      repeated: true
    }, {
      no: 5,
      name: "git_diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "commit_history",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "past_results",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 9,
      name: "user_platform",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "current_folder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "current_folder_structure",
      kind: "message",
      T: CurrentFolderFileOrFolder,
      repeated: true
    }, {
      no: 12,
      name: "relevant_files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.File,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTerminalCompletionResponse
     */
    const GetTerminalCompletionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTerminalCompletionResponse", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.HeuristicsSelection
     * @deprecated
     */
    const HeuristicsSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeuristicsSelection", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(HeuristicsSelection_HeuristicsSelectionType)
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from enum aiserver.v1.HeuristicsSelection.HeuristicsSelectionType
     */
    const HeuristicsSelection_HeuristicsSelectionType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.HeuristicsSelection.HeuristicsSelectionType", [{
      no: 0,
      name: "HEURISTICS_SELECTION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "HEURISTICS_SELECTION_TYPE_GROUP",
      localName: "GROUP"
    }, {
      no: 2,
      name: "HEURISTICS_SELECTION_TYPE_LINE",
      localName: "LINE"
    }, {
      no: 3,
      name: "HEURISTICS_SELECTION_TYPE_FOLDING",
      localName: "FOLDING"
    }]);

    /**
     * @generated from message aiserver.v1.CalculateAutoSelectionRequest
     * @deprecated
     */
    const CalculateAutoSelectionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CalculateAutoSelectionRequest", () => [{
      no: 1,
      name: "current_file_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorPosition
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimpleRange
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 5,
      name: "heuristics_selections",
      kind: "message",
      T: HeuristicsSelection,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AutoSelectionInstructions
     * @deprecated
     */
    const AutoSelectionInstructions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AutoSelectionInstructions", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AutoSelectionResult
     * @deprecated
     */
    const AutoSelectionResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AutoSelectionResult", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "instructions",
      kind: "message",
      T: AutoSelectionInstructions,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CalculateAutoSelectionResponse
     * @deprecated
     */
    const CalculateAutoSelectionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CalculateAutoSelectionResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: AutoSelectionResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest
     */
    const BackgroundCmdKRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest", () => [{
      no: 1,
      name: "instruction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimpleRange
    }, {
      no: 4,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundCmdKRequest_Type)
    }, {
      no: 5,
      name: "proposed_change_history",
      kind: "message",
      T: BackgroundCmdKRequest_ProposedChange,
      repeated: true
    }, {
      no: 6,
      name: "related_code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 7,
      name: "diff_history",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppFileDiffHistory,
      repeated: true
    }, {
      no: 8,
      name: "linter_errors",
      kind: "message",
      T: BackgroundCmdKRequest_Lint,
      repeated: true
    }, {
      no: 9,
      name: "useful_types",
      kind: "message",
      T: BackgroundCmdKRequest_UsefulType,
      repeated: true
    }, {
      no: 10,
      name: "recently_viewed_files",
      kind: "message",
      T: BackgroundCmdKRequest_RecentlyViewedFile,
      repeated: true
    }, {
      no: 11,
      name: "recent_diffs",
      kind: "message",
      T: BackgroundCmdKRequest_Diff,
      repeated: true
    }, {
      no: 12,
      name: "multiple_completions",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.BackgroundCmdKRequest.Type
     */
    const BackgroundCmdKRequest_Type = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundCmdKRequest.Type", [{
      no: 0,
      name: "TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TYPE_REFLECT",
      localName: "REFLECT"
    }, {
      no: 2,
      name: "TYPE_LOOP_ON_LINTS",
      localName: "LOOP_ON_LINTS"
    }, {
      no: 3,
      name: "TYPE_CHAT_AND_APPLY",
      localName: "CHAT_AND_APPLY"
    }, {
      no: 4,
      name: "TYPE_COALESCE_GENERATIONS",
      localName: "COALESCE_GENERATIONS"
    }, {
      no: 5,
      name: "TYPE_CODEBASE_CHUNKS",
      localName: "CODEBASE_CHUNKS"
    }, {
      no: 6,
      name: "TYPE_SPEC_AND_APPLY",
      localName: "SPEC_AND_APPLY"
    }, {
      no: 7,
      name: "TYPE_ASK_CODEBASE",
      localName: "ASK_CODEBASE"
    }, {
      no: 8,
      name: "TYPE_FINETUNED_INSTRUCTIONS",
      localName: "FINETUNED_INSTRUCTIONS"
    }, {
      no: 9,
      name: "TYPE_USEFUL_TYPES",
      localName: "USEFUL_TYPES"
    }, {
      no: 10,
      name: "TYPE_CHAT_AND_APPLY_UNDERSPECIFIED",
      localName: "CHAT_AND_APPLY_UNDERSPECIFIED"
    }]);

    /**
     * copied from shadow_workspace.proto
     *
     * @generated from message aiserver.v1.BackgroundCmdKRequest.Lint
     */
    const BackgroundCmdKRequest_Lint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "quick_fixes",
      kind: "message",
      T: BackgroundCmdKRequest_Lint_QuickFix,
      repeated: true
    }], {
      localName: "BackgroundCmdKRequest_Lint"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix
     */
    const BackgroundCmdKRequest_Lint_QuickFix = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "edits",
      kind: "message",
      T: BackgroundCmdKRequest_Lint_QuickFix_Edit,
      repeated: true
    }], {
      localName: "BackgroundCmdKRequest_Lint_QuickFix"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix.Edit
     */
    const BackgroundCmdKRequest_Lint_QuickFix_Edit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix.Edit", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "BackgroundCmdKRequest_Lint_QuickFix_Edit"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest.ProposedChange
     */
    const BackgroundCmdKRequest_ProposedChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.ProposedChange", () => [{
      no: 1,
      name: "change",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: BackgroundCmdKRequest_Lint,
      repeated: true
    }], {
      localName: "BackgroundCmdKRequest_ProposedChange"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest.UsefulType
     */
    const BackgroundCmdKRequest_UsefulType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.UsefulType", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "BackgroundCmdKRequest_UsefulType"
    });