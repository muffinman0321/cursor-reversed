const TrackedTaskCreated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
      no: 1,
      name: "client_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "version",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message agent.v1.CreateTrackedTasksSuccess
     */
    const CreateTrackedTasksSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CreateTrackedTasksSuccess", () => [{
      no: 1,
      name: "created",
      kind: "message",
      T: TrackedTaskCreated,
      repeated: true
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.CreateTrackedTasksError
     */
    const CreateTrackedTasksError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CreateTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.CreateTrackedTasksResult
     */
    const CreateTrackedTasksResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CreateTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: CreateTrackedTasksSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: CreateTrackedTasksError,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.CreateTrackedTasksToolCall
     */
    const CreateTrackedTasksToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CreateTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: CreateTrackedTasksArgs
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: CreateTrackedTasksResult
    }]);

    /**
     * @generated from message agent.v1.TrackedTaskPosition
     */
    const TrackedTaskPosition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedTaskPosition", () => [{
      no: 1,
      name: "before_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "anchor"
    }, {
      no: 2,
      name: "after_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "anchor"
    }]);

    /**
     * @generated from message agent.v1.TrackedTaskUpdate
     */
    const TrackedTaskUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedTaskUpdate", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "parent",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "position",
      kind: "message",
      T: TrackedTaskPosition,
      opt: true
    }, {
      no: 7,
      name: "add_links",
      kind: "message",
      T: TrackedTaskLinkInput,
      repeated: true
    }, {
      no: 8,
      name: "remove_links",
      kind: "message",
      T: TrackedTaskLinkInput,
      repeated: true
    }, {
      no: 9,
      name: "version",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * One transaction: any invalid entry or conflict fails the whole call.
     *
     * @generated from message agent.v1.UpdateTrackedTasksArgs
     */
    const UpdateTrackedTasksArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTasksArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "updates",
      kind: "message",
      T: TrackedTaskUpdate,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.TrackedTaskConflict
     */
    const TrackedTaskConflict = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedTaskConflict", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "field",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "current_value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "changed_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "changed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 6,
      name: "current_version",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message agent.v1.TrackedTaskUpdated
     */
    const TrackedTaskUpdated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedTaskUpdated", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "version",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTasksSuccess
     */
    const UpdateTrackedTasksSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTasksSuccess", () => [{
      no: 1,
      name: "updated",
      kind: "message",
      T: TrackedTaskUpdated,
      repeated: true
    }, {
      no: 2,
      name: "conflicts",
      kind: "message",
      T: TrackedTaskConflict,
      repeated: true
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTasksError
     */
    const UpdateTrackedTasksError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTasksResult
     */
    const UpdateTrackedTasksResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: UpdateTrackedTasksSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: UpdateTrackedTasksError,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTasksToolCall
     */
    const UpdateTrackedTasksToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: UpdateTrackedTasksArgs
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: UpdateTrackedTasksResult
    }]);

    /**
     * Soft delete. Children of a deleted task move to top level.
     *
     * @generated from message agent.v1.DeleteTrackedTasksArgs
     */
    const DeleteTrackedTasksArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.DeleteTrackedTasksArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.DeleteTrackedTasksSuccess
     */
    const DeleteTrackedTasksSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.DeleteTrackedTasksSuccess", () => [{
      no: 1,
      name: "deleted_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "unparented_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.DeleteTrackedTasksError
     */
    const DeleteTrackedTasksError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.DeleteTrackedTasksError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.DeleteTrackedTasksResult
     */
    const DeleteTrackedTasksResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.DeleteTrackedTasksResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: DeleteTrackedTasksSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: DeleteTrackedTasksError,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.DeleteTrackedTasksToolCall
     */
    const DeleteTrackedTasksToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.DeleteTrackedTasksToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: DeleteTrackedTasksArgs
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: DeleteTrackedTasksResult
    }]);

    /**
     * @generated from message agent.v1.TrackedTaskStatusInput
     */
    const TrackedTaskStatusInput = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedTaskStatusInput", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Replaces the list's whole ordered status list.
     *
     * @generated from message agent.v1.UpdateTrackedTaskStatusesArgs
     */
    const UpdateTrackedTaskStatusesArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "statuses",
      kind: "message",
      T: TrackedTaskStatusInput,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTaskStatusesSuccess
     */
    const UpdateTrackedTaskStatusesSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesSuccess", () => [{
      no: 1,
      name: "statuses",
      kind: "message",
      T: TrackedTaskStatusView,
      repeated: true
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTaskStatusesError
     */
    const UpdateTrackedTaskStatusesError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTaskStatusesResult
     */
    const UpdateTrackedTaskStatusesResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: UpdateTrackedTaskStatusesSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: UpdateTrackedTaskStatusesError,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.UpdateTrackedTaskStatusesToolCall
     */
    const UpdateTrackedTaskStatusesToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UpdateTrackedTaskStatusesToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: UpdateTrackedTaskStatusesArgs
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: UpdateTrackedTaskStatusesResult
    }]);