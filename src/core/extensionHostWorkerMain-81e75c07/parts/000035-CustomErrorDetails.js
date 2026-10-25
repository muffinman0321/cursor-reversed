CustomErrorDetails = proto3.makeMessageType("aiserver.v1.CustomErrorDetails", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_retryable",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "show_request_id",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "should_show_immediate_error",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "buttons",
    kind: "message",
    T: ErrorButton,
    repeated: !0
  }, {
    no: 7,
    name: "additional_info",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 9,
    name: "plan_choices",
    kind: "message",
    T: PlanChoice,
    repeated: !0
  }, {
    no: 10,
    name: "analytics_metadata",
    kind: "message",
    T: ErrorAnalyticsMetadata,
    opt: !0
  }]),
  ErrorAnalyticsMetadata = proto3.makeMessageType("aiserver.v1.ErrorAnalyticsMetadata", () => [{
    no: 1,
    name: "action_required",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PlanChoice = proto3.makeMessageType("aiserver.v1.PlanChoice", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sublabel",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "value",
    kind: "scalar",
    T: 9
  }]),
  ErrorButton = proto3.makeMessageType("aiserver.v1.ErrorButton", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upgrade",
    kind: "message",
    T: UpgradeAction,
    oneof: "action"
  }, {
    no: 3,
    name: "switch_model",
    kind: "message",
    T: SwitchModelAction,
    oneof: "action"
  }, {
    no: 4,
    name: "configure_spend_limit",
    kind: "message",
    T: ConfigureSpendLimitAction,
    oneof: "action"
  }, {
    no: 5,
    name: "url",
    kind: "message",
    T: UrlAction,
    oneof: "action"
  }, {
    no: 6,
    name: "upgrade_choice",
    kind: "message",
    T: UpgradeChoice,
    oneof: "action"
  }, {
    no: 7,
    name: "dashboard_action",
    kind: "message",
    T: DashboardAction,
    oneof: "action"
  }, {
    no: 8,
    name: "reload_window",
    kind: "message",
    T: ReloadWindowAction,
    oneof: "action"
  }, {
    no: 9,
    name: "client_action",
    kind: "message",
    T: ClientAction,
    oneof: "action"
  }]),
  ClientAction = proto3.makeMessageType("aiserver.v1.ClientAction", () => [{
    no: 1,
    name: "command_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  ReloadWindowAction = proto3.makeMessageType("aiserver.v1.ReloadWindowAction", []),
  DashboardAction = proto3.makeMessageType("aiserver.v1.DashboardAction", () => [{
    no: 1,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "success_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpgradeChoice = proto3.makeMessageType("aiserver.v1.UpgradeChoice", []),
  UpgradeAction = proto3.makeMessageType("aiserver.v1.UpgradeAction", () => [{
    no: 1,
    name: "membership_to_upgrade_to",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "try_immediate_upgrade",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "allow_trial",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "dashboard_action",
    kind: "message",
    T: DashboardAction,
    opt: !0
  }]),
  SwitchModelAction = proto3.makeMessageType("aiserver.v1.SwitchModelAction", () => [{
    no: 1,
    name: "suggested_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: SwitchModelAction_ModelParameterValue,
    repeated: !0
  }, {
    no: 3,
    name: "max_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SwitchModelAction_ModelParameterValue = proto3.makeMessageType("aiserver.v1.SwitchModelAction.ModelParameterValue", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }], {
    localName: "SwitchModelAction_ModelParameterValue"
  }),
  ConfigureSpendLimitAction = proto3.makeMessageType("aiserver.v1.ConfigureSpendLimitAction", () => [{
    no: 1,
    name: "confirm_label",
    kind: "scalar",
    T: 9
  }]),
  UrlAction = proto3.makeMessageType("aiserver.v1.UrlAction", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  ImageProto = proto3.makeMessageType("aiserver.v1.ImageProto", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "dimension",
    kind: "message",
    T: ImageProto_Dimension
  }, {
    no: 3,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "task_specific_description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ImageProto_Dimension = proto3.makeMessageType("aiserver.v1.ImageProto.Dimension", () => [{
    no: 1,
    name: "width",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "height",
    kind: "scalar",
    T: 5
  }], {
    localName: "ImageProto_Dimension"
  }),
  ChatQuote = proto3.makeMessageType("aiserver.v1.ChatQuote", () => [{
    no: 1,
    name: "markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bubble_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "section_index",
    kind: "scalar",
    T: 5
  }]),
  ChatExternalLink = proto3.makeMessageType("aiserver.v1.ChatExternalLink", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pdf_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_pdf",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "filename",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ComposerExternalLink = proto3.makeMessageType("aiserver.v1.ComposerExternalLink", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pdf_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_pdf",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "filename",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CmdKExternalLink = proto3.makeMessageType("aiserver.v1.CmdKExternalLink", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  CommitNote = proto3.makeMessageType("aiserver.v1.CommitNote", () => [{
    no: 1,
    name: "note",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }]),
  CommitNoteWithEmbeddings = proto3.makeMessageType("aiserver.v1.CommitNoteWithEmbeddings", () => [{
    no: 1,
    name: "note",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "embeddings",
    kind: "scalar",
    T: 1,
    repeated: !0
  }]),
  CommitDiffString = proto3.makeMessageType("aiserver.v1.CommitDiffString", () => [{
    no: 1,
    name: "diff",
    kind: "scalar",
    T: 9
  }]),
  CrossExtHostHeader = proto3.makeMessageType("aiserver.v1.CrossExtHostHeader", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }]),
  CrossExtHostHeaders = proto3.makeMessageType("aiserver.v1.CrossExtHostHeaders", () => [{
    no: 1,
    name: "headers",
    kind: "message",
    T: CrossExtHostHeader,
    repeated: !0
  }]),
  SimpleUnaryCrossExtensionHostMessage = proto3.makeMessageType("aiserver.v1.SimpleUnaryCrossExtensionHostMessage", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "header",
    kind: "message",
    T: CrossExtHostHeaders
  }, {
    no: 3,
    name: "trailer",
    kind: "message",
    T: CrossExtHostHeaders
  }, {
    no: 4,
    name: "is_error",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "connect_error",
    kind: "scalar",
    T: 9
  }]),
  CodeChunk = proto3.makeMessageType("aiserver.v1.CodeChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "summarization_strategy",
    kind: "enum",
    T: proto3.getEnumType(CodeChunk_SummarizationStrategy),
    opt: !0
  }, {
    no: 5,
    name: "language_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "intent",
    kind: "enum",
    T: proto3.getEnumType(CodeChunk_Intent),
    opt: !0
  }, {
    no: 7,
    name: "is_final_version",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "is_first_version",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CodeChunk_Intent = proto3.makeEnum("aiserver.v1.CodeChunk.Intent", [{
    no: 0,
    name: "INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INTENT_COMPOSER_FILE",
    localName: "COMPOSER_FILE"
  }, {
    no: 2,
    name: "INTENT_COMPRESSED_COMPOSER_FILE",
    localName: "COMPRESSED_COMPOSER_FILE"
  }]),
  CodeChunk_SummarizationStrategy = proto3.makeEnum("aiserver.v1.CodeChunk.SummarizationStrategy", [{
    no: 0,
    name: "SUMMARIZATION_STRATEGY_NONE_UNSPECIFIED",
    localName: "NONE_UNSPECIFIED"
  }, {
    no: 1,
    name: "SUMMARIZATION_STRATEGY_SUMMARIZED",
    localName: "SUMMARIZED"
  }, {
    no: 2,
    name: "SUMMARIZATION_STRATEGY_EMBEDDED",
    localName: "EMBEDDED"
  }]),
  RCPCallFrame = proto3.makeMessageType("aiserver.v1.RCPCallFrame", () => [{
    no: 1,
    name: "function_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "line_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "column_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  RCPStackTrace = proto3.makeMessageType("aiserver.v1.RCPStackTrace", () => [{
    no: 1,
    name: "call_frames",
    kind: "message",
    T: RCPCallFrame,
    repeated: !0
  }, {
    no: 2,
    name: "raw_stack_trace",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RCPLogEntry = proto3.makeMessageType("aiserver.v1.RCPLogEntry", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "level",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "client_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "stack_trace",
    kind: "message",
    T: RCPStackTrace,
    opt: !0
  }, {
    no: 7,
    name: "object_data_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RCPUIElementPicked = proto3.makeMessageType("aiserver.v1.RCPUIElementPicked", () => [{
    no: 1,
    name: "element",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "xpath",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "text_content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "extra",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "component",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "component_props_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LspSubgraphPosition = proto3.makeMessageType("aiserver.v1.LspSubgraphPosition", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "character",
    kind: "scalar",
    T: 5
  }]),
  LspSubgraphRange = proto3.makeMessageType("aiserver.v1.LspSubgraphRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_character",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_character",
    kind: "scalar",
    T: 5
  }]),
  LspSubgraphContextItem = proto3.makeMessageType("aiserver.v1.LspSubgraphContextItem", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "range",
    kind: "message",
    T: LspSubgraphRange,
    opt: !0
  }]),
  LspSubgraphFullContext = proto3.makeMessageType("aiserver.v1.LspSubgraphFullContext", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "symbol_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "positions",
    kind: "message",
    T: LspSubgraphPosition,
    repeated: !0
  }, {
    no: 4,
    name: "context_items",
    kind: "message",
    T: LspSubgraphContextItem,
    repeated: !0
  }, {
    no: 5,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  FSUploadErrorType = proto3.makeEnum("aiserver.v1.FSUploadErrorType", [{
    no: 0,
    name: "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"
  }, {
    no: 2,
    name: "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"
  }]),
  FSSyncErrorType = proto3.makeEnum("aiserver.v1.FSSyncErrorType", [{
    no: 0,
    name: "FS_SYNC_ERROR_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FS_SYNC_ERROR_TYPE_NON_EXISTANT"
  }, {
    no: 2,
    name: "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"
  }]),
  FSUploadFileRequest = proto3.makeMessageType("aiserver.v1.FSUploadFileRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FSUploadFileResponse = proto3.makeMessageType("aiserver.v1.FSUploadFileResponse", () => [{
    no: 1,
    name: "error",
    kind: "enum",
    T: proto3.getEnumType(FSUploadErrorType)
  }]),
  FilesyncUpdateWithModelVersion = proto3.makeMessageType("aiserver.v1.FilesyncUpdateWithModelVersion", () => [{
    no: 1,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "updates",
    kind: "message",
    T: SingleUpdateRequest,
    repeated: !0
  }, {
    no: 4,
    name: "expected_file_length",
    kind: "scalar",
    T: 5
  }]),
  SingleUpdateRequest = proto3.makeMessageType("aiserver.v1.SingleUpdateRequest", () => [{
    no: 1,
    name: "start_position",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_position",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "change_length",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "replaced_string",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "range",
    kind: "message",
    T: SimpleRange
  }]),
  FSSyncFileRequest = proto3.makeMessageType("aiserver.v1.FSSyncFileRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "filesync_updates",
    kind: "message",
    T: FilesyncUpdateWithModelVersion,
    repeated: !0
  }, {
    no: 5,
    name: "sha256_hash",
    kind: "scalar",
    T: 9
  }]),
  FSSyncFileResponse = proto3.makeMessageType("aiserver.v1.FSSyncFileResponse", () => [{
    no: 1,
    name: "error",
    kind: "enum",
    T: proto3.getEnumType(FSSyncErrorType)
  }]),
  FSIsEnabledForUserRequest = proto3.makeMessageType("aiserver.v1.FSIsEnabledForUserRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  FSIsEnabledForUserResponse = proto3.makeMessageType("aiserver.v1.FSIsEnabledForUserResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  FSGetFileContentsRequest = proto3.makeMessageType("aiserver.v1.FSGetFileContentsRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "filesync_updates",
    kind: "message",
    T: FilesyncUpdateWithModelVersion,
    repeated: !0
  }, {
    no: 6,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "earliest_time",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  FSGetFileContentsResponse = proto3.makeMessageType("aiserver.v1.FSGetFileContentsResponse", () => [{
    no: 1,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FileRequest = proto3.makeMessageType("aiserver.v1.FileRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requested_version",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "required",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "earliest_time",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  FSGetMultiFileContentsRequest = proto3.makeMessageType("aiserver.v1.FSGetMultiFileContentsRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "filesync_updates",
    kind: "message",
    T: FilesyncUpdateWithModelVersion,
    repeated: !0
  }, {
    no: 3,
    name: "file_requests",
    kind: "message",
    T: FileRequest,
    repeated: !0
  }, {
    no: 4,
    name: "get_all_recent_files",
    kind: "scalar",
    T: 8
  }]),
  FileRetrieved = proto3.makeMessageType("aiserver.v1.FileRetrieved", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "last_modified",
    kind: "message",
    T: Timestamp
  }]),
  FSGetMultiFileContentsResponse = proto3.makeMessageType("aiserver.v1.FSGetMultiFileContentsResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: FileRetrieved,
    repeated: !0
  }]),
  FSInternalHealthCheckRequest = proto3.makeMessageType("aiserver.v1.FSInternalHealthCheckRequest", () => [{
    no: 1,
    name: "from_server",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  FSInternalHealthCheckResponse = proto3.makeMessageType("aiserver.v1.FSInternalHealthCheckResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  FSConfigRequest = proto3.makeMessageType("aiserver.v1.FSConfigRequest", []),
  FSConfigResponse = proto3.makeMessageType("aiserver.v1.FSConfigResponse", () => [{
    no: 1,
    name: "check_filesync_hash_percent",
    kind: "scalar",
    T: 2
  }, {
    no: 2,
    name: "rate_limiter_breaker_reset_time_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "rate_limiter_rps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "rate_limiter_burst_capacity",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "max_recent_updates_stored",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "max_model_version_cache_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "max_file_size_to_sync_bytes",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "sync_retry_max_attempts",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "sync_retry_initial_delay_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "sync_retry_time_multiplier",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "file_sync_status_max_cache_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "successive_syncs_required_for_reliance",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "extra_successful_syncs_needed_after_errors",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "big_change_stripping_threshold_bytes",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "last_n_updates_to_send",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "file_sync_status_ttl_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "sync_debounce_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 18,
    name: "sync_update_threshold",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CreateExperimentalIndexRequest = proto3.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
    no: 1,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "target_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  CreateExperimentalIndexResponse = proto3.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  ListExperimentalIndexFilesRequest = proto3.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  ListExperimentalIndexFilesResponse = proto3.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: IndexFileData,
    repeated: !0
  }]),
  ListenExperimentalIndexRequest = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  ListenExperimentalIndexResponse = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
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
  }]),
  ListenExperimentalIndexResponse_ReadyItem = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: ListenExperimentalIndexRequest
  }], {
    localName: "ListenExperimentalIndexResponse_ReadyItem"
  }),
  ListenExperimentalIndexResponse_RegisterItem = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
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
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_RegisterItem"
  }),
  ListenExperimentalIndexResponse_ChooseItem = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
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
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_ChooseItem"
  }),
  ListenExperimentalIndexResponse_SummarizeItem = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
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
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_SummarizeItem"
  }),
  ListenExperimentalIndexResponse_ErrorItem = proto3.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status_code",
    kind: "scalar",
    T: 5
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
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_ErrorItem"
  }),
  RegisterFileToIndexRequest = proto3.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "root_context_node",
    kind: "message",
    T: SerializedContextNode
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  RegisterFileToIndexResponse = proto3.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
    no: 1,
    name: "file_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "root_context_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "dependency_resolution_attempts",
    kind: "message",
    T: URIResolutionAttempt,
    repeated: !0
  }, {
    no: 4,
    name: "file_data",
    kind: "message",
    T: IndexFileData
  }]),
  SetupIndexDependenciesRequest = proto3.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "dependency_resolution_results",
    kind: "message",
    T: URIResolutionResult,
    repeated: !0
  }]),
  SetupIndexDependenciesResponse = proto3.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []),
  ComputeIndexTopoSortRequest = proto3.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  ComputeIndexTopoSortResponse = proto3.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []),
  ChooseCodeReferencesRequest = proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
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
    T: 8
  }]),
  ChooseCodeReferencesRequest_FileRequest = proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
    no: 1,
    name: "file_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChooseCodeReferencesRequest_FileRequest"
  }),
  ChooseCodeReferencesRequest_NodeRequest = proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChooseCodeReferencesRequest_NodeRequest"
  }),
  ChooseCodeReferencesResponse = proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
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
  }]),
  ChooseCodeReferencesResponse_NodeResponse = proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actions",
    kind: "message",
    T: CodeSymbolWithAction,
    repeated: !0
  }, {
    no: 3,
    name: "skipped",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "dependencies",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "ChooseCodeReferencesResponse_NodeResponse"
  }),
  ChooseCodeReferencesResponse_FileResponse = proto3.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
    no: 1,
    name: "file_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "node_responses",
    kind: "message",
    T: ChooseCodeReferencesResponse_NodeResponse,
    repeated: !0
  }], {
    localName: "ChooseCodeReferencesResponse_FileResponse"
  }),
  RegisterCodeReferencesRequest = proto3.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "references",
    kind: "message",
    T: SymbolActionResults,
    repeated: !0
  }]),
  RegisterCodeReferencesResponse = proto3.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
    no: 1,
    name: "dependencies",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SummarizeWithReferencesRequest = proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recompute",
    kind: "scalar",
    T: 8
  }]),
  SummarizeWithReferencesResponse = proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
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
    T: 9
  }]),
  SummarizeWithReferencesResponse_Success = proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }], {
    localName: "SummarizeWithReferencesResponse_Success"
  }),
  SummarizeWithReferencesResponse_Dependency = proto3.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
    no: 2,
    name: "nodes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "SummarizeWithReferencesResponse_Dependency"
  }),
  RequestReceivedResponse = proto3.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
    no: 1,
    name: "req_uuid",
    kind: "scalar",
    T: 9
  }]),
  ReflectionData = proto3.makeMessageType("aiserver.v1.ReflectionData", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  IndexFileData = proto3.makeMessageType("aiserver.v1.IndexFileData", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stage",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "order",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "nodes",
    kind: "message",
    T: IndexFileData_NodeData,
    repeated: !0
  }]),
  IndexFileData_NodeData = proto3.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stage",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "summary",
    kind: "scalar",
    T: 9
  }], {
    localName: "IndexFileData_NodeData"
  }),
  SerializedContextNode = proto3.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
    no: 1,
    name: "workspace_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "children",
    kind: "message",
    T: SerializedContextNode,
    repeated: !0
  }, {
    no: 5,
    name: "node_snippets",
    kind: "message",
    T: FileCodeSnippets
  }]),
  URIResolutionAttempt = proto3.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
    no: 1,
    name: "workspace_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "symbol",
    kind: "message",
    T: CodeSymbolWithAction
  }]),
  URIResolutionResult = proto3.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: URIResolutionAttempt
  }, {
    no: 2,
    name: "resolved_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ExtractPathsRequest = proto3.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
    no: 1,
    name: "file_code_snippets",
    kind: "message",
    T: FileCodeSnippets
  }]),
  ExtractPathsResponse = proto3.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "message",
    T: CodeSymbolWithAction,
    repeated: !0
  }]),
  SymbolActionResults = proto3.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
    no: 1,
    name: "action",
    kind: "message",
    T: CodeSymbolWithAction
  }, {
    no: 2,
    name: "references",
    kind: "message",
    T: SymbolActionResultReference,
    repeated: !0
  }]),
  SymbolActionResultReference = proto3.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
    no: 1,
    name: "range",
    kind: "message",
    T: SimpleRange
  }, {
    no: 2,
    name: "reference",
    kind: "message",
    T: FileCodeSnippets
  }]),
  FileCodeSnippets = proto3.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "total_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "snippets",
    kind: "message",
    T: CodeSnippet,
    repeated: !0
  }]),
  CodeSnippet = proto3.makeMessageType("aiserver.v1.CodeSnippet", () => [{
    no: 1,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CodeSymbolWithAction = proto3.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
    no: 1,
    name: "workspace_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "symbol_start_column",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "symbol_end_column",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "action",
    kind: "enum",
    T: proto3.getEnumType(CodeSymbolWithAction_CodeSymbolAction)
  }, {
    no: 6,
    name: "symbol",
    kind: "scalar",
    T: 9
  }])