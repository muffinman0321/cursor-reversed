const UpdateKeyringSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateKeyringSecretResponse", []);

    /**
     * @generated from message aiserver.v1.RevokeKeyringSecretRequest
     */
    const RevokeKeyringSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeKeyringSecretRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeKeyringSecretResponse
     */
    const RevokeKeyringSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeKeyringSecretResponse", []);

    /**
     * @generated from message aiserver.v1.KeyringGrant
     */
    const KeyringGrant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KeyringGrant", () => [{
      no: 1,
      name: "principal_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringPrincipalType)
    }, {
      no: 2,
      name: "principal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "access_level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringAccessLevel)
    }]);

    /**
     * @generated from message aiserver.v1.ListKeyringGrantsRequest
     */
    const ListKeyringGrantsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListKeyringGrantsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListKeyringGrantsResponse
     */
    const ListKeyringGrantsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListKeyringGrantsResponse", () => [{
      no: 1,
      name: "grants",
      kind: "message",
      T: KeyringGrant,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GrantKeyringPermissionsRequest
     */
    const GrantKeyringPermissionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrantKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringPrincipalType)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "access_level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringAccessLevel)
    }]);

    /**
     * @generated from message aiserver.v1.GrantKeyringPermissionsResponse
     */
    const GrantKeyringPermissionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrantKeyringPermissionsResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateKeyringPermissionsRequest
     */
    const UpdateKeyringPermissionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringPrincipalType)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "access_level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringAccessLevel)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateKeyringPermissionsResponse
     */
    const UpdateKeyringPermissionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateKeyringPermissionsResponse", []);

    /**
     * @generated from message aiserver.v1.RevokeKeyringPermissionsRequest
     */
    const RevokeKeyringPermissionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringPrincipalType)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeKeyringPermissionsResponse
     */
    const RevokeKeyringPermissionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeKeyringPermissionsResponse", []);

    /**
     * One voice call the owner took with a cloud agent, shown as a card beside the
     * conversation. A call with connected_at_ms and no ended_at_ms is live while
     * its device keeps saving it; see last_heard_at_ms.
     *
     * @generated from message aiserver.v1.CloudAgentVoiceCall
     */
    const CloudAgentVoiceCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentVoiceCall", () => [{
      no: 1,
      name: "call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "anchor_line_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "anchor_server_line_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "started_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "connected_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "ended_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "turns",
      kind: "message",
      T: CloudAgentVoiceCall_Turn,
      repeated: true
    }, {
      no: 8,
      name: "user_turn_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 9,
      name: "assistant_turn_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 10,
      name: "last_heard_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentVoiceCall.Turn
     */
    const CloudAgentVoiceCall_Turn = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentVoiceCall.Turn", () => [{
      no: 1,
      name: "speaker",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentVoiceCall_Turn_Speaker)
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "item_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "CloudAgentVoiceCall_Turn"
    });

    /**
     * @generated from enum aiserver.v1.CloudAgentVoiceCall.Turn.Speaker
     */
    const CloudAgentVoiceCall_Turn_Speaker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CloudAgentVoiceCall.Turn.Speaker", [{
      no: 0,
      name: "SPEAKER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SPEAKER_USER",
      localName: "USER"
    }, {
      no: 2,
      name: "SPEAKER_ASSISTANT",
      localName: "ASSISTANT"
    }]);

    /**
     * The voice_calls_blob_id blob: an agent's newest calls, oldest first.
     *
     * @generated from message aiserver.v1.CloudAgentVoiceCalls
     */
    const CloudAgentVoiceCalls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentVoiceCalls", () => [{
      no: 1,
      name: "calls",
      kind: "message",
      T: CloudAgentVoiceCall,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SaveCloudAgentVoiceCallRequest
     */
    const SaveCloudAgentVoiceCallRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "call",
      kind: "message",
      T: CloudAgentVoiceCall
    }]);

    /**
     * @generated from message aiserver.v1.SaveCloudAgentVoiceCallResponse
     */
    const SaveCloudAgentVoiceCallResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallResponse", () => [{
      no: 1,
      name: "call",
      kind: "message",
      T: CloudAgentVoiceCall
    }]);