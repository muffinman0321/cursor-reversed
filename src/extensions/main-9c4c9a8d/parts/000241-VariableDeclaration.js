const SharedCanvasSnapshot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SharedCanvasSnapshot", () => [{
      no: 1,
      name: "app_js",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "data_json",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.SharedCanvasCreator
     */
    const SharedCanvasCreator = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SharedCanvasCreator", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "first_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SharedCanvasMetadata
     */
    const SharedCanvasMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SharedCanvasMetadata", () => [{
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
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedCanvasVisibility)
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "creator",
      kind: "message",
      T: SharedCanvasCreator
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ShareCanvasRequest
     */
    const ShareCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareCanvasRequest", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedCanvasVisibility)
    }, {
      no: 3,
      name: "app_js",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 4,
      name: "data_json",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 6,
      name: "canvas_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ShareCanvasResponse
     */
    const ShareCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareCanvasResponse", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "share_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSharedCanvasRequest
     */
    const GetSharedCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSharedCanvasRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "metadata_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetSharedCanvasResponse
     */
    const GetSharedCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSharedCanvasResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: SharedCanvasMetadata
    }, {
      no: 2,
      name: "app_js",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 3,
      name: "data_json",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Metadata-only preview for link unfurling (Slack/Twitter OG). Does not
     * return canvas snapshot bytes — callers must use GetSharedCanvas with auth.
     *
     * @generated from message aiserver.v1.GetPublicSharedCanvasRequest
     */
    const GetPublicSharedCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicSharedCanvasRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Title-only payload for unauthenticated OG unfurl. Keep this message
     * narrow so future edits cannot accidentally expose PII via the public
     * GetPublicSharedCanvas RPC.
     *
     * @generated from message aiserver.v1.PublicSharedCanvasPreview
     */
    const PublicSharedCanvasPreview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicSharedCanvasPreview", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicSharedCanvasResponse
     */
    const GetPublicSharedCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicSharedCanvasResponse", () => [{
      no: 1,
      name: "preview",
      kind: "message",
      T: PublicSharedCanvasPreview
    }]);

    /**
     * @generated from message aiserver.v1.ListSharedCanvasesRequest
     */
    const ListSharedCanvasesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSharedCanvasesRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 2,
      name: "created_before",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "creator_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSharedCanvasesResponse
     */
    const ListSharedCanvasesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSharedCanvasesResponse", () => [{
      no: 1,
      name: "canvases",
      kind: "message",
      T: SharedCanvasMetadata,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSharedCanvasRequest
     */
    const DeleteSharedCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSharedCanvasRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSharedCanvasResponse
     */
    const DeleteSharedCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSharedCanvasResponse", []);

    /**
     * @generated from message aiserver.v1.LookupSharedCanvasByKeyRequest
     */
    const LookupSharedCanvasByKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyRequest", () => [{
      no: 1,
      name: "canvas_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LookupSharedCanvasByKeyResponse
     */
    const LookupSharedCanvasByKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyResponse", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedCanvasVisibility),
      opt: true
    }, {
      no: 3,
      name: "share_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudCanvasMetadata
     */
    const CloudCanvasMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudCanvasMetadata", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CanvasVisibility),
      opt: true
    }, {
      no: 7,
      name: "can_share_to_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "page_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "page_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "can_share_public",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "brand",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CanvasBrand),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListUserCanvasesRequest
     */
    const ListUserCanvasesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUserCanvasesRequest", () => [{
      no: 1,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "shared_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListUserCanvasesResponse
     */
    const ListUserCanvasesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUserCanvasesResponse", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "canvases",
      kind: "message",
      T: CloudCanvasMetadata,
      repeated: true
    }, {
      no: 3,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCanvasMetadataRequest
     */
    const GetCanvasMetadataRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCanvasMetadataRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCanvasMetadataResponse
     */
    const GetCanvasMetadataResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCanvasMetadataResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: CloudCanvasMetadata
    }]);

    /**
     * @generated from message aiserver.v1.GetCanvasPayloadRequest
     */
    const GetCanvasPayloadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCanvasPayloadRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCanvasPayloadResponse
     */
    const GetCanvasPayloadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCanvasPayloadResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: CloudCanvasMetadata
    }, {
      no: 2,
      name: "render_bundle_gzip",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 3,
      name: "data_json",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetDocumentPayloadRequest
     */
    const GetDocumentPayloadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDocumentPayloadRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "document_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DocumentPayloadAssetUrl
     */
    const DocumentPayloadAssetUrl = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DocumentPayloadAssetUrl", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetDocumentPayloadResponse
     */
    const GetDocumentPayloadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDocumentPayloadResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "assets",
      kind: "message",
      T: DocumentPayloadAssetUrl,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetCanvasVisibilityRequest
     */
    const SetCanvasVisibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetCanvasVisibilityRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CanvasVisibility)
    }]);

    /**
     * @generated from message aiserver.v1.SetCanvasVisibilityResponse
     */
    const SetCanvasVisibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetCanvasVisibilityResponse", () => [{
      no: 1,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CanvasVisibility)
    }, {
      no: 2,
      name: "page_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "page_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One row of a shared canvas's access list: a teammate or a team group
     * (manual or SCIM) allowed to open it. The owner is never listed; they can
     * always open their own canvas.
     *
     * @generated from message aiserver.v1.CanvasAccessPrincipal
     */
    const CanvasAccessPrincipal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CanvasAccessPrincipal", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "principal"
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      oneof: "principal"
    }]);

    /**
     * Who may open a TEAM_VIEW canvas, as a UI shows it. Read it, edit the
     * principal list, and send it back whole through UpdateCanvasShareAccess.
     *
     * @generated from message aiserver.v1.CanvasShareAccessState
     */
    const CanvasShareAccessState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CanvasShareAccessState", () => [{
      no: 1,
      name: "principals",
      kind: "message",
      T: CanvasAccessPrincipal,
      repeated: true
    }, {
      no: 2,
      name: "open_to_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "expected_state_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetCanvasShareAccessRequest
     */
    const GetCanvasShareAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCanvasShareAccessRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCanvasShareAccessResponse
     */
    const GetCanvasShareAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCanvasShareAccessResponse", () => [{
      no: 1,
      name: "state",
      kind: "message",
      T: CanvasShareAccessState
    }]);

    /**
     * @generated from message aiserver.v1.UpdateCanvasShareAccessRequest
     */
    const UpdateCanvasShareAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateCanvasShareAccessRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "principals",
      kind: "message",
      T: CanvasAccessPrincipal,
      repeated: true
    }, {
      no: 4,
      name: "expected_state_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * The canvas's access after the write, as GetCanvasShareAccess would read it.
     *
     * @generated from message aiserver.v1.UpdateCanvasShareAccessResponse
     */
    const UpdateCanvasShareAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateCanvasShareAccessResponse", () => [{
      no: 1,
      name: "state",
      kind: "message",
      T: CanvasShareAccessState
    }]);

    /**
     * @generated from message aiserver.v1.DeleteCanvasRequest
     */
    const DeleteCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteCanvasRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteCanvasResponse
     */
    const DeleteCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteCanvasResponse", []);

    /**
     * @generated from message aiserver.v1.RenameCanvasRequest
     */
    const RenameCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameCanvasRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RenameCanvasResponse
     */
    const RenameCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameCanvasResponse", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ShareConversationRequest
     */
    const ShareConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareConversationRequest", () => [{
      no: 1,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedConversationVisibility)
    }, {
      no: 4,
      name: "messages",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_12__.ConversationMessage,
      repeated: true
    }, {
      no: 5,
      name: "latest_plan",
      kind: "message",
      T: SharedConversationLatestPlan,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ShareConversationResponse
     */
    const ShareConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareConversationResponse", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "share_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "redactions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetSharedConversationRequest
     */
    const GetSharedConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSharedConversationRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSharedConversationResponse
     */
    const GetSharedConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSharedConversationResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: SharedConversationMetadata
    }, {
      no: 2,
      name: "messages",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_12__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "latest_plan",
      kind: "message",
      T: SharedConversationLatestPlan,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSharedConversationsRequest
     */
    const ListSharedConversationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSharedConversationsRequest", () => [{
      no: 1,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedConversationVisibility),
      opt: true
    }, {
      no: 2,
      name: "creator_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "created_before",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "visibilities",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedConversationVisibility),
      repeated: true
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSharedConversationsResponse
     */
    const ListSharedConversationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSharedConversationsResponse", () => [{
      no: 1,
      name: "shares",
      kind: "message",
      T: SharedConversationMetadata,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSharedConversationRequest
     */
    const DeleteSharedConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSharedConversationRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSharedConversationResponse
     */
    const DeleteSharedConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSharedConversationResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSharedConversationVisibilityRequest
     */
    const UpdateSharedConversationVisibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedConversationVisibility)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSharedConversationVisibilityResponse
     */
    const UpdateSharedConversationVisibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSharedConversationVisibilityResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicSharedConversationRequest
     */
    const GetPublicSharedConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicSharedConversationRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicSharedConversationResponse
     */
    const GetPublicSharedConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicSharedConversationResponse", () => [{
      no: 1,
      name: "metadata",
      kind: "message",
      T: SharedConversationMetadata
    }, {
      no: 2,
      name: "messages",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_12__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "allow_indexing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "latest_plan",
      kind: "message",
      T: SharedConversationLatestPlan,
      opt: true
    }]);

    /**
     * Shared Conversation Settings (team-level settings for the shared conversations feature)
     * These are separate from enterprise admin settings and available to all teams
     *
     * @generated from message aiserver.v1.GetTeamSharedConversationSettingsRequest
     */
    const GetTeamSharedConversationSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSharedConversationSettingsResponse
     */
    const GetTeamSharedConversationSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSharedConversationSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: SharedConversationSettings
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSharedConversationSettingsRequest
     */
    const UpdateTeamSharedConversationSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: SharedConversationSettings
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSharedConversationSettingsResponse
     */
    const UpdateTeamSharedConversationSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSharedConversationSettingsResponse", []);

    /**
     * Smart auto routing settings. Top-level section for the smart-routing family;
     * a single message carries the shared fields reused by the team, org-group, and
     * organization RPCs.
     *
     * @generated from message aiserver.v1.SmartAutoSettings
     */
    const SmartAutoSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SmartAutoSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "optimize_for",
      kind: "message",
      T: SmartAutoOptimizeForSettings,
      opt: true
    }, {
      no: 3,
      name: "show_routed_model",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "router_model_grants",
      kind: "message",
      T: RouterModelGrants,
      opt: true
    }, {
      no: 5,
      name: "router_model_pool",
      kind: "message",
      T: RouterModelPool,
      opt: true
    }]);

    /**
     * See SmartAutoSettings.router_model_grants.
     *
     * @generated from message aiserver.v1.RouterModelGrants
     */
    const RouterModelGrants = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RouterModelGrants", () => [{
      no: 1,
      name: "mcids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * See SmartAutoSettings.router_model_pool.
     *
     * @generated from message aiserver.v1.RouterModelPool
     */
    const RouterModelPool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RouterModelPool", () => [{
      no: 1,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "list",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SmartAutoOptimizeForSettings
     */
    const SmartAutoOptimizeForSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SmartAutoOptimizeForSettings", () => [{
      no: 1,
      name: "allowed_values",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ImposedModelPolicy
     */
    const ImposedModelPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImposedModelPolicy", () => [{
      no: 1,
      name: "model",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ImposedModel)
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ImposedModelMode)
    }]);

    /**
     * A model smart auto routing depends on, plus whether it is currently blocked by
     * the owner's model access policy. Drives error (required) / warning
     * (recommended) UI on the Smart Router and model access pages. Required is
     * Grok 4.5, the one model present in every label's ordered fallback list;
     * recommended is every other model the pinned ordered routing tables can
     * serve, so the set tracks the router's roster across model releases.
     *
     * @generated from message aiserver.v1.SmartAutoRequiredModel
     */
    const SmartAutoRequiredModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SmartAutoRequiredModel", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "severity",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SmartAutoModelSeverity)
    }, {
      no: 4,
      name: "blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "mcid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "router_granted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * A Smart Auto routing model that is blocked for some of an org group's members
     * because their team blocks it (and this group does not re-allow it). Drives a
     * warning on the org-group Smart Router surface; enabling stays permitted.
     *
     * @generated from message aiserver.v1.SmartAutoMemberTeamConflict
     */
    const SmartAutoMemberTeamConflict = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SmartAutoMemberTeamConflict", () => [{
      no: 1,
      name: "model",
      kind: "message",
      T: SmartAutoRequiredModel
    }, {
      no: 2,
      name: "team_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSmartAutoSettingsRequest
     */
    const GetTeamSmartAutoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);