const RemoveRepoHistoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveRepoHistoryResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RemoveRepoHistoryResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.RemoveRepoHistoryResponse.Status
     */
    const RemoveRepoHistoryResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RemoveRepoHistoryResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 2,
      name: "STATUS_NOT_AUTHORIZED",
      localName: "NOT_AUTHORIZED"
    }, {
      no: 3,
      name: "STATUS_PARTIAL_SUCCESS",
      localName: "PARTIAL_SUCCESS"
    }, {
      no: 4,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }]);

    /**
     * @generated from message aiserver.v1.GetPRIndexingStatusRequest
     */
    const GetPRIndexingStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPRIndexingStatusRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.GetPRIndexingStatusResponse
     */
    const GetPRIndexingStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPRIndexingStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetPRIndexingStatusResponse_Status)
    }, {
      no: 2,
      name: "sync_percentage",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "last_indexed_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "last_indexed_generation",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 5,
      name: "total_commits",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 6,
      name: "indexing_rate",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */,
      opt: true
    }, {
      no: 7,
      name: "last_updated_timestamp",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "index_version",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.GetPRIndexingStatusResponse.Status
     */
    const GetPRIndexingStatusResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetPRIndexingStatusResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_EMPTY",
      localName: "EMPTY"
    }, {
      no: 2,
      name: "STATUS_SYNCING",
      localName: "SYNCING"
    }, {
      no: 3,
      name: "STATUS_SYNCED",
      localName: "SYNCED"
    }, {
      no: 4,
      name: "STATUS_PARTIAL",
      localName: "PARTIAL"
    }]);