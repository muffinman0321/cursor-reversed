(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */ChooseCodeReferencesRequest: () => (/* binding */ChooseCodeReferencesRequest),
      /* harmony export */ChooseCodeReferencesRequest_FileRequest: () => (/* binding */ChooseCodeReferencesRequest_FileRequest),
      /* harmony export */ChooseCodeReferencesRequest_NodeRequest: () => (/* binding */ChooseCodeReferencesRequest_NodeRequest),
      /* harmony export */ChooseCodeReferencesResponse: () => (/* binding */ChooseCodeReferencesResponse),
      /* harmony export */ChooseCodeReferencesResponse_FileResponse: () => (/* binding */ChooseCodeReferencesResponse_FileResponse),
      /* harmony export */ChooseCodeReferencesResponse_NodeResponse: () => (/* binding */ChooseCodeReferencesResponse_NodeResponse),
      /* harmony export */CodeSnippet: () => (/* binding */CodeSnippet),
      /* harmony export */CodeSymbolWithAction: () => (/* binding */CodeSymbolWithAction),
      /* harmony export */CodeSymbolWithAction_CodeSymbolAction: () => (/* binding */CodeSymbolWithAction_CodeSymbolAction),
      /* harmony export */ComputeIndexTopoSortRequest: () => (/* binding */ComputeIndexTopoSortRequest),
      /* harmony export */ComputeIndexTopoSortResponse: () => (/* binding */ComputeIndexTopoSortResponse),
      /* harmony export */CreateExperimentalIndexRequest: () => (/* binding */CreateExperimentalIndexRequest),
      /* harmony export */CreateExperimentalIndexResponse: () => (/* binding */CreateExperimentalIndexResponse),
      /* harmony export */ExtractPathsRequest: () => (/* binding */ExtractPathsRequest),
      /* harmony export */ExtractPathsResponse: () => (/* binding */ExtractPathsResponse),
      /* harmony export */FileCodeSnippets: () => (/* binding */FileCodeSnippets),
      /* harmony export */IndexFileData: () => (/* binding */IndexFileData),
      /* harmony export */IndexFileData_NodeData: () => (/* binding */IndexFileData_NodeData),
      /* harmony export */ListExperimentalIndexFilesRequest: () => (/* binding */ListExperimentalIndexFilesRequest),
      /* harmony export */ListExperimentalIndexFilesResponse: () => (/* binding */ListExperimentalIndexFilesResponse),
      /* harmony export */ListenExperimentalIndexRequest: () => (/* binding */ListenExperimentalIndexRequest),
      /* harmony export */ListenExperimentalIndexResponse: () => (/* binding */ListenExperimentalIndexResponse),
      /* harmony export */ListenExperimentalIndexResponse_ChooseItem: () => (/* binding */ListenExperimentalIndexResponse_ChooseItem),
      /* harmony export */ListenExperimentalIndexResponse_ErrorItem: () => (/* binding */ListenExperimentalIndexResponse_ErrorItem),
      /* harmony export */ListenExperimentalIndexResponse_ReadyItem: () => (/* binding */ListenExperimentalIndexResponse_ReadyItem),
      /* harmony export */ListenExperimentalIndexResponse_RegisterItem: () => (/* binding */ListenExperimentalIndexResponse_RegisterItem),
      /* harmony export */ListenExperimentalIndexResponse_SummarizeItem: () => (/* binding */ListenExperimentalIndexResponse_SummarizeItem),
      /* harmony export */ReflectionData: () => (/* binding */ReflectionData),
      /* harmony export */RegisterCodeReferencesRequest: () => (/* binding */RegisterCodeReferencesRequest),
      /* harmony export */RegisterCodeReferencesResponse: () => (/* binding */RegisterCodeReferencesResponse),
      /* harmony export */RegisterFileToIndexRequest: () => (/* binding */RegisterFileToIndexRequest),
      /* harmony export */RegisterFileToIndexResponse: () => (/* binding */RegisterFileToIndexResponse),
      /* harmony export */RequestReceivedResponse: () => (/* binding */RequestReceivedResponse),
      /* harmony export */SerializedContextNode: () => (/* binding */SerializedContextNode),
      /* harmony export */SetupIndexDependenciesRequest: () => (/* binding */SetupIndexDependenciesRequest),
      /* harmony export */SetupIndexDependenciesResponse: () => (/* binding */SetupIndexDependenciesResponse),
      /* harmony export */SummarizeWithReferencesRequest: () => (/* binding */SummarizeWithReferencesRequest),
      /* harmony export */SummarizeWithReferencesResponse: () => (/* binding */SummarizeWithReferencesResponse),
      /* harmony export */SummarizeWithReferencesResponse_Dependency: () => (/* binding */SummarizeWithReferencesResponse_Dependency),
      /* harmony export */SummarizeWithReferencesResponse_Success: () => (/* binding */SummarizeWithReferencesResponse_Success),
      /* harmony export */SymbolActionResultReference: () => (/* binding */SymbolActionResultReference),
      /* harmony export */SymbolActionResults: () => (/* binding */SymbolActionResults),
      /* harmony export */URIResolutionAttempt: () => (/* binding */URIResolutionAttempt),
      /* harmony export */URIResolutionResult: () => (/* binding */URIResolutionResult)
      /* harmony export */
    });
    /* harmony import */
    var _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
    /* harmony import */
    var _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(58);
    // @generated by protoc-gen-es v1.10.1 with parameter "target=js+dts"
    // @generated from file aiserver/v1/symbolic_context.proto (package aiserver.v1, syntax proto3)
    /* eslint-disable */
    // @ts-nocheck

    /**
     * @generated from message aiserver.v1.CreateExperimentalIndexRequest
     * @deprecated
     */
    const CreateExperimentalIndexRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
      no: 1,
      name: "files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "target_dir",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateExperimentalIndexResponse
     * @deprecated
     */
    const CreateExperimentalIndexResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListExperimentalIndexFilesRequest
     * @deprecated
     */
    const ListExperimentalIndexFilesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListExperimentalIndexFilesResponse
     * @deprecated
     */
    const ListExperimentalIndexFilesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: IndexFileData,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexRequest
     * @deprecated
     */
    const ListenExperimentalIndexRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexResponse
     * @deprecated
     */
    const ListenExperimentalIndexResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ready",
      kind: "message",
      T: ListenExperimentalIndexResponse_ReadyItem,
      oneof: "item"
    }, {
      no: 3,
      name: "register",
      kind: "message",
      T: ListenExperimentalIndexResponse_RegisterItem,
      oneof: "item"
    }, {
      no: 4,
      name: "choose",
      kind: "message",
      T: ListenExperimentalIndexResponse_ChooseItem,
      oneof: "item"
    }, {
      no: 5,
      name: "summarize",
      kind: "message",
      T: ListenExperimentalIndexResponse_SummarizeItem,
      oneof: "item"
    }, {
      no: 6,
      name: "error",
      kind: "message",
      T: ListenExperimentalIndexResponse_ErrorItem,
      oneof: "item"
    }]);

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexResponse.ReadyItem
     */
    const ListenExperimentalIndexResponse_ReadyItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: ListenExperimentalIndexRequest
    }], {
      localName: "ListenExperimentalIndexResponse_ReadyItem"
    });

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexResponse.RegisterItem
     */
    const ListenExperimentalIndexResponse_RegisterItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: RegisterFileToIndexResponse
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: RegisterFileToIndexRequest
    }, {
      no: 3,
      name: "req_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ListenExperimentalIndexResponse_RegisterItem"
    });

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexResponse.ChooseItem
     */
    const ListenExperimentalIndexResponse_ChooseItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: ChooseCodeReferencesResponse
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: ChooseCodeReferencesRequest
    }, {
      no: 3,
      name: "req_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ListenExperimentalIndexResponse_ChooseItem"
    });

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem
     */
    const ListenExperimentalIndexResponse_SummarizeItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: SummarizeWithReferencesResponse
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: SummarizeWithReferencesRequest
    }, {
      no: 3,
      name: "req_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ListenExperimentalIndexResponse_SummarizeItem"
    });

    /**
     * @generated from message aiserver.v1.ListenExperimentalIndexResponse.ErrorItem
     */
    const ListenExperimentalIndexResponse_ErrorItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "register",
      kind: "message",
      T: RegisterFileToIndexRequest,
      oneof: "request"
    }, {
      no: 4,
      name: "choose",
      kind: "message",
      T: ChooseCodeReferencesRequest,
      oneof: "request"
    }, {
      no: 5,
      name: "summarize",
      kind: "message",
      T: SummarizeWithReferencesRequest,
      oneof: "request"
    }, {
      no: 6,
      name: "req_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ListenExperimentalIndexResponse_ErrorItem"
    });

    /**
     * @generated from message aiserver.v1.RegisterFileToIndexRequest
     * @deprecated
     */
    const RegisterFileToIndexRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "root_context_node",
      kind: "message",
      T: SerializedContextNode
    }, {
      no: 4,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterFileToIndexResponse
     * @deprecated
     */
    const RegisterFileToIndexResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
      no: 1,
      name: "file_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "root_context_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "dependency_resolution_attempts",
      kind: "message",
      T: URIResolutionAttempt,
      repeated: true
    }, {
      no: 4,
      name: "file_data",
      kind: "message",
      T: IndexFileData
    }]);

    /**
     * @generated from message aiserver.v1.SetupIndexDependenciesRequest
     * @deprecated
     */
    const SetupIndexDependenciesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "file_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "dependency_resolution_results",
      kind: "message",
      T: URIResolutionResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetupIndexDependenciesResponse
     * @deprecated
     */
    const SetupIndexDependenciesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []);

    /**
     * @generated from message aiserver.v1.ComputeIndexTopoSortRequest
     * @deprecated
     */
    const ComputeIndexTopoSortRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ComputeIndexTopoSortResponse
     * @deprecated
     */
    const ComputeIndexTopoSortResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []);

    /**
     * @generated from message aiserver.v1.ChooseCodeReferencesRequest
     * @deprecated
     */
    const ChooseCodeReferencesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: ChooseCodeReferencesRequest_FileRequest,
      oneof: "request"
    }, {
      no: 3,
      name: "node",
      kind: "message",
      T: ChooseCodeReferencesRequest_NodeRequest,
      oneof: "request"
    }, {
      no: 4,
      name: "recompute",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ChooseCodeReferencesRequest.FileRequest
     */
    const ChooseCodeReferencesRequest_FileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
      no: 1,
      name: "file_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ChooseCodeReferencesRequest_FileRequest"
    });

    /**
     * @generated from message aiserver.v1.ChooseCodeReferencesRequest.NodeRequest
     */
    const ChooseCodeReferencesRequest_NodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ChooseCodeReferencesRequest_NodeRequest"
    });

    /**
     * @generated from message aiserver.v1.ChooseCodeReferencesResponse
     * @deprecated
     */
    const ChooseCodeReferencesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
      no: 1,
      name: "file",
      kind: "message",
      T: ChooseCodeReferencesResponse_FileResponse,
      oneof: "response"
    }, {
      no: 2,
      name: "node",
      kind: "message",
      T: ChooseCodeReferencesResponse_NodeResponse,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.ChooseCodeReferencesResponse.NodeResponse
     */
    const ChooseCodeReferencesResponse_NodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "actions",
      kind: "message",
      T: CodeSymbolWithAction,
      repeated: true
    }, {
      no: 3,
      name: "skipped",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "dependencies",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "ChooseCodeReferencesResponse_NodeResponse"
    });

    /**
     * @generated from message aiserver.v1.ChooseCodeReferencesResponse.FileResponse
     */
    const ChooseCodeReferencesResponse_FileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
      no: 1,
      name: "file_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "node_responses",
      kind: "message",
      T: ChooseCodeReferencesResponse_NodeResponse,
      repeated: true
    }], {
      localName: "ChooseCodeReferencesResponse_FileResponse"
    });

    /**
     * @generated from message aiserver.v1.RegisterCodeReferencesRequest
     * @deprecated
     */
    const RegisterCodeReferencesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "references",
      kind: "message",
      T: SymbolActionResults,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterCodeReferencesResponse
     * @deprecated
     */
    const RegisterCodeReferencesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
      no: 1,
      name: "dependencies",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SummarizeWithReferencesRequest
     * @deprecated
     */
    const SummarizeWithReferencesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "recompute",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SummarizeWithReferencesResponse
     * @deprecated
     */
    const SummarizeWithReferencesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: SummarizeWithReferencesResponse_Success,
      oneof: "response"
    }, {
      no: 2,
      name: "dependency",
      kind: "message",
      T: SummarizeWithReferencesResponse_Dependency,
      oneof: "response"
    }, {
      no: 3,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SummarizeWithReferencesResponse.Success
     */
    const SummarizeWithReferencesResponse_Success = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SummarizeWithReferencesResponse_Success"
    });

    /**
     * @generated from message aiserver.v1.SummarizeWithReferencesResponse.Dependency
     */
    const SummarizeWithReferencesResponse_Dependency = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
      no: 2,
      name: "nodes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "SummarizeWithReferencesResponse_Dependency"
    });

    /**
     * @generated from message aiserver.v1.RequestReceivedResponse
     */
    const RequestReceivedResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
      no: 1,
      name: "req_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReflectionData
     */
    const ReflectionData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReflectionData", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.IndexFileData
     */
    const IndexFileData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IndexFileData", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "stage",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "order",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "nodes",
      kind: "message",
      T: IndexFileData_NodeData,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.IndexFileData.NodeData
     */
    const IndexFileData_NodeData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "stage",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "IndexFileData_NodeData"
    });

    /**
     * @generated from message aiserver.v1.SerializedContextNode
     */
    const SerializedContextNode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
      no: 1,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "children",
      kind: "message",
      T: SerializedContextNode,
      repeated: true
    }, {
      no: 5,
      name: "node_snippets",
      kind: "message",
      T: FileCodeSnippets
    }]);

    /**
     * @generated from message aiserver.v1.URIResolutionAttempt
     */
    const URIResolutionAttempt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
      no: 1,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "symbol",
      kind: "message",
      T: CodeSymbolWithAction
    }]);

    /**
     * @generated from message aiserver.v1.URIResolutionResult
     */
    const URIResolutionResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: URIResolutionAttempt
    }, {
      no: 2,
      name: "resolved_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ExtractPathsRequest
     * @deprecated
     */
    const ExtractPathsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
      no: 1,
      name: "file_code_snippets",
      kind: "message",
      T: FileCodeSnippets
    }]);

    /**
     * @generated from message aiserver.v1.ExtractPathsResponse
     * @deprecated
     */
    const ExtractPathsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
      no: 1,
      name: "paths",
      kind: "message",
      T: CodeSymbolWithAction,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SymbolActionResults
     */
    const SymbolActionResults = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
      no: 1,
      name: "action",
      kind: "message",
      T: CodeSymbolWithAction
    }, {
      no: 2,
      name: "references",
      kind: "message",
      T: SymbolActionResultReference,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SymbolActionResultReference
     */
    const SymbolActionResultReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
      no: 1,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.SimpleRange
    }, {
      no: 2,
      name: "reference",
      kind: "message",
      T: FileCodeSnippets
    }]);

    /**
     * @generated from message aiserver.v1.FileCodeSnippets
     */
    const FileCodeSnippets = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "snippets",
      kind: "message",
      T: CodeSnippet,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CodeSnippet
     */
    const CodeSnippet = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeSnippet", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CodeSymbolWithAction
     */
    const CodeSymbolWithAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
      no: 1,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "symbol_start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "symbol_end_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "action",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeSymbolWithAction_CodeSymbolAction)
    }, {
      no: 6,
      name: "symbol",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.CodeSymbolWithAction.CodeSymbolAction
     */
    const CodeSymbolWithAction_CodeSymbolAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
      no: 0,
      name: "CODE_SYMBOL_ACTION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CODE_SYMBOL_ACTION_GO_TO_DEFINITION",
      localName: "GO_TO_DEFINITION"
    }, {
      no: 2,
      name: "CODE_SYMBOL_ACTION_GO_TO_IMPLEMENTATION",
      localName: "GO_TO_IMPLEMENTATION"
    }, {
      no: 3,
      name: "CODE_SYMBOL_ACTION_REFERENCES",
      localName: "REFERENCES"
    }]);

    /***/
  }