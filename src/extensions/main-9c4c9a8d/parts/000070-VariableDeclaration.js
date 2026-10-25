const BlockManifestSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BlockManifestSummary", () => [{
      no: 1,
      name: "filesystem_format",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RootArchiveFormat)
    }, {
      no: 2,
      name: "logical_size_bytes",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 3,
      name: "logical_block_size_bytes",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 4,
      name: "chunk_count",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 5,
      name: "capture_stats",
      kind: "message",
      T: BlockCaptureStats,
      opt: true
    }]);

    /**
     * Durable reference to one validated, permanently published block-store
     * manifest envelope. Its payload format is selected by the containing
     * BlobStorageFormat. It contains no URL, signed header, staging key, or
     * credential.
     *
     * @generated from message anyrun.v1.BlockManifestReference
     */
    const BlockManifestReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BlockManifestReference", () => [{
      no: 1,
      name: "manifest_id",
      kind: "message",
      T: BlockManifestId
    }, {
      no: 2,
      name: "summary",
      kind: "message",
      T: BlockManifestSummary
    }, {
      no: 3,
      name: "encryption",
      kind: "message",
      T: StorageEncryption
    }]);

    /**
     * Server-side encryption of stored snapshot objects. Leave the message unset
     * for the bucket's default encryption. Readers reject a set message whose
     * scheme they do not recognize, so new schemes are new oneof cases.
     *
     * @generated from message anyrun.v1.StorageEncryption
     */
    const StorageEncryption = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.StorageEncryption", () => [{
      no: 1,
      name: "aws_kms_key_arn",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "scheme"
    }]);

    /**
     * Compact control-plane summary of the authoritative V4 payload manifest
     * embedded in the root archive footer. The block offset index remains only in
     * the blob footer because it may contain millions of entries.
     *
     * @generated from message anyrun.v1.RootArchivePayloadSummary
     */
    const RootArchivePayloadSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.RootArchivePayloadSummary", () => [{
      no: 1,
      name: "logical_payload_length",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 2,
      name: "compression_algorithm",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RootArchiveCompressionAlgorithm)
    }, {
      no: 3,
      name: "compression_block_size",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message anyrun.v1.V4RootArchiveOptions
     */
    const V4RootArchiveOptions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.V4RootArchiveOptions", () => [{
      no: 1,
      name: "format",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RootArchiveFormat)
    }, {
      no: 2,
      name: "payload_summary",
      kind: "message",
      T: RootArchivePayloadSummary,
      opt: true
    }]);

    /**
     * One command whose first snapshot-byte accesses should be prioritized during
     * later lazy restores. Commands are represented as argv rather than a shell
     * string; callers that need shell behavior must request it explicitly.
     *
     * @generated from message anyrun.v1.SnapshotStartupProfileCommand
     */
    const SnapshotStartupProfileCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.SnapshotStartupProfileCommand", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "user",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "working_directory",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "env",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);