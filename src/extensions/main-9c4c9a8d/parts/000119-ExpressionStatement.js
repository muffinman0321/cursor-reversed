__webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */CallFrame: () => (/* binding */CallFrame),
      /* harmony export */ExtraContextEntry: () => (/* binding */ExtraContextEntry),
      /* harmony export */InvocationContext: () => (/* binding */InvocationContext),
      /* harmony export */InvocationContext_GithubPR: () => (/* binding */InvocationContext_GithubPR),
      /* harmony export */InvocationContext_GithubPR_CodeTourView: () => (/* binding */InvocationContext_GithubPR_CodeTourView),
      /* harmony export */InvocationContext_IdeState: () => (/* binding */InvocationContext_IdeState),
      /* harmony export */InvocationContext_IdeState_File: () => (/* binding */InvocationContext_IdeState_File),
      /* harmony export */InvocationContext_IdeState_File_CursorPosition: () => (/* binding */InvocationContext_IdeState_File_CursorPosition),
      /* harmony export */InvocationContext_IdeState_ViewedPullRequest: () => (/* binding */InvocationContext_IdeState_ViewedPullRequest),
      /* harmony export */InvocationContext_MicrosoftTeamsThread: () => (/* binding */InvocationContext_MicrosoftTeamsThread),
      /* harmony export */InvocationContext_SlackThread: () => (/* binding */InvocationContext_SlackThread),
      /* harmony export */PromptUploadRef: () => (/* binding */PromptUploadRef),
      /* harmony export */RecentAgent: () => (/* binding */RecentAgent),
      /* harmony export */RecentAgentsContext: () => (/* binding */RecentAgentsContext),
      /* harmony export */SelectedAgenticGitAction: () => (/* binding */SelectedAgenticGitAction),
      /* harmony export */SelectedAgenticGitActionBabysitPrInCloudParams: () => (/* binding */SelectedAgenticGitActionBabysitPrInCloudParams),
      /* harmony export */SelectedAgenticGitActionCommitParams: () => (/* binding */SelectedAgenticGitActionCommitParams),
      /* harmony export */SelectedAgenticGitActionCreateBranchParams: () => (/* binding */SelectedAgenticGitActionCreateBranchParams),
      /* harmony export */SelectedAgenticGitActionFixMergeConflictsParams: () => (/* binding */SelectedAgenticGitActionFixMergeConflictsParams),
      /* harmony export */SelectedAgenticGitActionPullLocallyParams: () => (/* binding */SelectedAgenticGitActionPullLocallyParams),
      /* harmony export */SelectedAgenticGitActionPushParams: () => (/* binding */SelectedAgenticGitActionPushParams),
      /* harmony export */SelectedAgenticGitActionUpdateBranchParams: () => (/* binding */SelectedAgenticGitActionUpdateBranchParams),
      /* harmony export */SelectedAgenticGitFileWithStatus: () => (/* binding */SelectedAgenticGitFileWithStatus),
      /* harmony export */SelectedBrowser: () => (/* binding */SelectedBrowser),
      /* harmony export */SelectedCodeSelection: () => (/* binding */SelectedCodeSelection),
      /* harmony export */SelectedConsoleLog: () => (/* binding */SelectedConsoleLog),
      /* harmony export */SelectedContext: () => (/* binding */SelectedContext),
      /* harmony export */SelectedCursorCommand: () => (/* binding */SelectedCursorCommand),
      /* harmony export */SelectedCursorRule: () => (/* binding */SelectedCursorRule),
      /* harmony export */SelectedDocument: () => (/* binding */SelectedDocument),
      /* harmony export */SelectedDocument_BlobIdWithData: () => (/* binding */SelectedDocument_BlobIdWithData),
      /* harmony export */SelectedDocumentation: () => (/* binding */SelectedDocumentation),
      /* harmony export */SelectedExternalLink: () => (/* binding */SelectedExternalLink),
      /* harmony export */SelectedFile: () => (/* binding */SelectedFile),
      /* harmony export */SelectedFolder: () => (/* binding */SelectedFolder),
      /* harmony export */SelectedGitBranchContext: () => (/* binding */SelectedGitBranchContext),
      /* harmony export */SelectedGitCommit: () => (/* binding */SelectedGitCommit),
      /* harmony export */SelectedGitDiff: () => (/* binding */SelectedGitDiff),
      /* harmony export */SelectedGitDiffFromBranchToMain: () => (/* binding */SelectedGitDiffFromBranchToMain),
      /* harmony export */SelectedGitPRDiffSelection: () => (/* binding */SelectedGitPRDiffSelection),
      /* harmony export */SelectedImage: () => (/* binding */SelectedImage),
      /* harmony export */SelectedImage_BlobIdWithData: () => (/* binding */SelectedImage_BlobIdWithData),
      /* harmony export */SelectedImage_Dimension: () => (/* binding */SelectedImage_Dimension),
      /* harmony export */SelectedPastChat: () => (/* binding */SelectedPastChat),
      /* harmony export */SelectedPluginCapabilityRef: () => (/* binding */SelectedPluginCapabilityRef),
      /* harmony export */SelectedPluginCapabilityType: () => (/* binding */SelectedPluginCapabilityType),
      /* harmony export */SelectedPullRequest: () => (/* binding */SelectedPullRequest),
      /* harmony export */SelectedSubagent: () => (/* binding */SelectedSubagent),
      /* harmony export */SelectedTerminal: () => (/* binding */SelectedTerminal),
      /* harmony export */SelectedTerminalSelection: () => (/* binding */SelectedTerminalSelection),
      /* harmony export */SelectedUIElement: () => (/* binding */SelectedUIElement),
      /* harmony export */SelectedVideo: () => (/* binding */SelectedVideo),
      /* harmony export */SelectedVideo_BlobIdWithData: () => (/* binding */SelectedVideo_BlobIdWithData),
      /* harmony export */SelectedVideo_SignedUrl: () => (/* binding */SelectedVideo_SignedUrl),
      /* harmony export */StackTrace: () => (/* binding */StackTrace)
      /* harmony export */
    });
    /* harmony import */
    var _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
    /* harmony import */
    var _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(77);
    /* harmony import */
    var _ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(89);
    /* harmony import */
    var _cursor_rules_pb_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(85);
    /* harmony import */
    var _agent_skills_pb_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(154);
    // @generated by protoc-gen-es v1.10.1 with parameter "target=js+dts"
    // @generated from file agent/v1/selected_context.proto (package agent.v1, syntax proto3)
    /* eslint-disable */
    // @ts-nocheck

    /**
     * @generated from enum agent.v1.SelectedPluginCapabilityType
     */
    const SelectedPluginCapabilityType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("agent.v1.SelectedPluginCapabilityType", [{
      no: 0,
      name: "SELECTED_PLUGIN_CAPABILITY_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SELECTED_PLUGIN_CAPABILITY_TYPE_COMMAND",
      localName: "COMMAND"
    }, {
      no: 2,
      name: "SELECTED_PLUGIN_CAPABILITY_TYPE_SKILL",
      localName: "SKILL"
    }, {
      no: 3,
      name: "SELECTED_PLUGIN_CAPABILITY_TYPE_SUBAGENT",
      localName: "SUBAGENT"
    }]);

    /**
     * A selected image coming from the client UI
     *
     * @generated from message agent.v1.SelectedImage
     */
    const SelectedImage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedImage", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }, {
      no: 8,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }, {
      no: 9,
      name: "blob_id_with_data",
      kind: "message",
      T: SelectedImage_BlobIdWithData,
      oneof: "data_or_blob_id"
    }, {
      no: 10,
      name: "prompt_upload_ref",
      kind: "message",
      T: PromptUploadRef,
      oneof: "data_or_blob_id"
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "dimension",
      kind: "message",
      T: SelectedImage_Dimension
    }, {
      no: 7,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Contains both blob_id and data together, for when the client has both
     * and wants to populate the server-side cache without re-uploading
     *
     * @generated from message agent.v1.SelectedImage.BlobIdWithData
     */
    const SelectedImage_BlobIdWithData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedImage.BlobIdWithData", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }], {
      localName: "SelectedImage_BlobIdWithData"
    });

    /**
     * @generated from message agent.v1.SelectedImage.Dimension
     */
    const SelectedImage_Dimension = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedImage.Dimension", () => [{
      no: 1,
      name: "width",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "height",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "SelectedImage_Dimension"
    });

    /**
     * Short-lived upload resolved to a blob by BCS before agent dispatch.
     *
     * @generated from message agent.v1.PromptUploadRef
     */
    const PromptUploadRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PromptUploadRef", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A selected document (PDF, text file, etc.) uploaded by the user.
     * Documents are written to the VM filesystem and accessed via the Read tool.
     *
     * @generated from message agent.v1.SelectedDocument
     */
    const SelectedDocument = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedDocument", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }, {
      no: 8,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }, {
      no: 9,
      name: "blob_id_with_data",
      kind: "message",
      T: SelectedDocument_BlobIdWithData,
      oneof: "data_or_blob_id"
    }, {
      no: 10,
      name: "prompt_upload_ref",
      kind: "message",
      T: PromptUploadRef,
      oneof: "data_or_blob_id"
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Contains both blob_id and data together, for when the client has both
     * and wants to populate the server-side cache without re-uploading
     *
     * @generated from message agent.v1.SelectedDocument.BlobIdWithData
     */
    const SelectedDocument_BlobIdWithData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedDocument.BlobIdWithData", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }], {
      localName: "SelectedDocument_BlobIdWithData"
    });

    /**
     * A selected video coming from the client UI.
     * Note: Videos are only supported for Gemini models. The agent layer validates
     * the model before processing video attachments.
     *
     * @generated from message agent.v1.SelectedVideo
     */
    const SelectedVideo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedVideo", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }, {
      no: 8,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }, {
      no: 9,
      name: "blob_id_with_data",
      kind: "message",
      T: SelectedVideo_BlobIdWithData,
      oneof: "data_or_blob_id"
    }, {
      no: 11,
      name: "signed_url",
      kind: "message",
      T: SelectedVideo_SignedUrl,
      oneof: "data_or_blob_id"
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "fps",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */,
      opt: true
    }, {
      no: 7,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "materialize_to_filesystem",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Contains both blob_id and data together, for when the client has both
     * and wants to populate the server-side cache without re-uploading
     *
     * @generated from message agent.v1.SelectedVideo.BlobIdWithData
     */
    const SelectedVideo_BlobIdWithData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedVideo.BlobIdWithData", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }], {
      localName: "SelectedVideo_BlobIdWithData"
    });

    /**
     * @generated from message agent.v1.SelectedVideo.SignedUrl
     */
    const SelectedVideo_SignedUrl = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedVideo.SignedUrl", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "expires_at_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "refresh_after_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SelectedVideo_SignedUrl"
    });

    /**
     * Extra context entry that can be stored inline or as a blob reference
     *
     * @generated from message agent.v1.ExtraContextEntry
     */
    const ExtraContextEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExtraContextEntry", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "data_or_blob_id"
    }, {
      no: 2,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data_or_blob_id"
    }]);

    /**
     * A selected file from the UI
     *
     * @generated from message agent.v1.SelectedFile
     */
    const SelectedFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedFile", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A selected code selection from the UI
     *
     * @generated from message agent.v1.SelectedCodeSelection
     */
    const SelectedCodeSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedCodeSelection", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.Range
    }]);

    /**
     * A selected terminal from the UI
     *
     * @generated from message agent.v1.SelectedTerminal
     */
    const SelectedTerminal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedTerminal", () => [{
      no: 1,
      name: "content",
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
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A selected terminal selection from the UI
     *
     * @generated from message agent.v1.SelectedTerminalSelection
     */
    const SelectedTerminalSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedTerminalSelection", () => [{
      no: 1,
      name: "content",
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
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.Range
    }]);

    /**
     * A selected folder from the UI
     *
     * @generated from message agent.v1.SelectedFolder
     */
    const SelectedFolder = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedFolder", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "directory_tree",
      kind: "message",
      T: _ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.LsDirectoryTreeNode
    }]);

    /**
     * An external link manually attached by the user
     *
     * @generated from message agent.v1.SelectedExternalLink
     */
    const SelectedExternalLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedExternalLink", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pdf_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "is_pdf",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * A cursor rule manually attached by the user
     *
     * @generated from message agent.v1.SelectedCursorRule
     */
    const SelectedCursorRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedCursorRule", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: _cursor_rules_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorRule
    }]);

    /**
     * Git diff (uncommitted changes in working tree)
     *
     * @generated from message agent.v1.SelectedGitDiff
     */
    const SelectedGitDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedGitDiff", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "full_content_length_char_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Git diff from branch to main
     *
     * @generated from message agent.v1.SelectedGitDiffFromBranchToMain
     */
    const SelectedGitDiffFromBranchToMain = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedGitDiffFromBranchToMain", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "full_content_length_char_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * A git commit manually attached by the user
     *
     * @generated from message agent.v1.SelectedGitCommit
     */
    const SelectedGitCommit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedGitCommit", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A pull request manually attached by the user via @mention
     * Uses the same folder structure as ViewedPullRequest for consistency
     *
     * @generated from message agent.v1.SelectedPullRequest
     */
    const SelectedPullRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedPullRequest", () => [{
      no: 1,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "url",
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
      name: "folder_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "summary_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * A selection from a pull request diff (for files that may not exist on disk)
     *
     * @generated from message agent.v1.SelectedGitPRDiffSelection
     */
    const SelectedGitPRDiffSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedGitPRDiffSelection", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "diff_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * Reference to a plugin-backed slash capability (skill/command/subagent) for cloud agent sessions.
     *
     * @generated from message agent.v1.SelectedPluginCapabilityRef
     */
    const SelectedPluginCapabilityRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedPluginCapabilityRef", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "capability_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SelectedPluginCapabilityType)
    }, {
      no: 3,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "snapshot_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "resolved_commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A cursor command manually attached by the user
     *
     * @generated from message agent.v1.SelectedCursorCommand
     */
    const SelectedCursorCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedCursorCommand", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "plugin_capability",
      kind: "message",
      T: SelectedPluginCapabilityRef,
      opt: true
    }, {
      no: 4,
      name: "full_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A documentation manually attached by the user
     *
     * @generated from message agent.v1.SelectedDocumentation
     */
    const SelectedDocumentation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedDocumentation", () => [{
      no: 1,
      name: "doc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A past chat manually attached by the user (transcript file)
     *
     * @generated from message agent.v1.SelectedPastChat
     */
    const SelectedPastChat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedPastChat", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A recent agent conversation with a transcript path.
     *
     * @generated from message agent.v1.RecentAgent
     */
    const RecentAgent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.RecentAgent", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "overview",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Recent agent conversations available as additional context.
     *
     * @generated from message agent.v1.RecentAgentsContext
     */
    const RecentAgentsContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.RecentAgentsContext", () => [{
      no: 1,
      name: "recent_agents",
      kind: "message",
      T: RecentAgent,
      repeated: true
    }]);

    /**
     * A call frame from a stack trace
     *
     * @generated from message agent.v1.CallFrame
     */
    const CallFrame = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CallFrame", () => [{
      no: 1,
      name: "function_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "column_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * A stack trace
     *
     * @generated from message agent.v1.StackTrace
     */
    const StackTrace = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.StackTrace", () => [{
      no: 1,
      name: "call_frames",
      kind: "message",
      T: CallFrame,
      repeated: true
    }, {
      no: 2,
      name: "raw_stack_trace",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A console log entry from the runtime
     *
     * @generated from message agent.v1.SelectedConsoleLog
     */
    const SelectedConsoleLog = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedConsoleLog", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "level",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "client_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "stack_trace",
      kind: "message",
      T: StackTrace,
      opt: true
    }, {
      no: 7,
      name: "object_data_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A UI element picked by the user from the runtime
     *
     * @generated from message agent.v1.SelectedUIElement
     */
    const SelectedUIElement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedUIElement", () => [{
      no: 1,
      name: "element",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "xpath",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "text_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "extra",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "component",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "component_props_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A subagent selected by the user from the slash menu
     *
     * @generated from message agent.v1.SelectedSubagent
     */
    const SelectedSubagent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedSubagent", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A browser view attached by the user (drag-and-drop from browser editor tab)
     *
     * @generated from message agent.v1.SelectedBrowser
     */
    const SelectedBrowser = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedBrowser", () => [{
      no: 1,
      name: "browser_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "page_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitActionCommitParams
     */
    const SelectedAgenticGitActionCommitParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionCommitParams", () => [{
      no: 1,
      name: "files_to_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "files_to_exclude_from_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "should_stage_all_changes",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "create_pr_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "files_to_commit_with_status",
      kind: "message",
      T: SelectedAgenticGitFileWithStatus,
      repeated: true
    }, {
      no: 6,
      name: "files_to_exclude_from_commit_with_status",
      kind: "message",
      T: SelectedAgenticGitFileWithStatus,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitActionCreateBranchParams
     */
    const SelectedAgenticGitActionCreateBranchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionCreateBranchParams", []);

    /**
     * @generated from message agent.v1.SelectedAgenticGitFileWithStatus
     */
    const SelectedAgenticGitFileWithStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitFileWithStatus", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitActionPushParams
     */
    const SelectedAgenticGitActionPushParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionPushParams", () => [{
      no: 1,
      name: "files_to_push",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "create_pr_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitActionFixMergeConflictsParams
     */
    const SelectedAgenticGitActionFixMergeConflictsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionFixMergeConflictsParams", () => [{
      no: 1,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitActionBabysitPrInCloudParams
     */
    const SelectedAgenticGitActionBabysitPrInCloudParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionBabysitPrInCloudParams", () => [{
      no: 1,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitActionUpdateBranchParams
     */
    const SelectedAgenticGitActionUpdateBranchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionUpdateBranchParams", () => [{
      no: 1,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);