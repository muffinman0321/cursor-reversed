CreateRmFilesParams = proto3.makeMessageType("aiserver.v1.CreateRmFilesParams", () => [{
    no: 1,
    name: "removed_file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "created_file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "created_directory_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CreateRmFilesResult = proto3.makeMessageType("aiserver.v1.CreateRmFilesResult", () => [{
    no: 1,
    name: "created_file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "removed_file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetProjectStructureParams = proto3.makeMessageType("aiserver.v1.GetProjectStructureParams", []),
  GetProjectStructureResult = proto3.makeMessageType("aiserver.v1.GetProjectStructureResult", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: GetProjectStructureResult_File,
    repeated: !0
  }, {
    no: 2,
    name: "root_workspace_path",
    kind: "scalar",
    T: 9
  }]),
  GetProjectStructureResult_File = proto3.makeMessageType("aiserver.v1.GetProjectStructureResult.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outline",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetProjectStructureResult_File"
  }),
  NewFileParams = proto3.makeMessageType("aiserver.v1.NewFileParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }]),
  SemanticSearchParams = proto3.makeMessageType("aiserver.v1.SemanticSearchParams", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "exclude_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "top_k",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "index_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "grab_whole_file",
    kind: "scalar",
    T: 8
  }]),
  Range5 = proto3.makeMessageType("aiserver.v1.Range", () => [{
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
  MatchRange = proto3.makeMessageType("aiserver.v1.MatchRange", () => [{
    no: 1,
    name: "start",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end",
    kind: "scalar",
    T: 5
  }]),
  SemanticSearchResult = proto3.makeMessageType("aiserver.v1.SemanticSearchResult", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: SemanticSearchResult_Item,
    repeated: !0
  }, {
    no: 2,
    name: "files",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  SemanticSearchResult_Item = proto3.makeMessageType("aiserver.v1.SemanticSearchResult.Item", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "range",
    kind: "message",
    T: SimpleRange
  }, {
    no: 5,
    name: "original_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "detailed_lines",
    kind: "message",
    T: DetailedLine,
    repeated: !0
  }], {
    localName: "SemanticSearchResult_Item"
  }),
  SearchParams2 = proto3.makeMessageType("aiserver.v1.SearchParams", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "regex",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "include_pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "exclude_pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "filename_search",
    kind: "scalar",
    T: 8
  }]),
  SearchToolFileSearchResult = proto3.makeMessageType("aiserver.v1.SearchToolFileSearchResult", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "num_matches",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "potentially_relevant_lines",
    kind: "message",
    T: SearchToolFileSearchResult_Line,
    repeated: !0
  }, {
    no: 4,
    name: "cropped",
    kind: "scalar",
    T: 8
  }]),
  SearchToolFileSearchResult_Line = proto3.makeMessageType("aiserver.v1.SearchToolFileSearchResult.Line", () => [{
    no: 1,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "SearchToolFileSearchResult_Line"
  }),
  SearchResult = proto3.makeMessageType("aiserver.v1.SearchResult", () => [{
    no: 1,
    name: "file_results",
    kind: "message",
    T: SearchToolFileSearchResult,
    repeated: !0
  }, {
    no: 2,
    name: "num_total_matches",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "num_total_matched_files",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "num_total_may_be_incomplete",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "files_only",
    kind: "scalar",
    T: 8
  }]),
  ReadChunkParams = proto3.makeMessageType("aiserver.v1.ReadChunkParams", () => [{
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
    name: "num_lines",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ReadChunkResult = proto3.makeMessageType("aiserver.v1.ReadChunkResult", () => [{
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
    name: "total_num_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "cropped",
    kind: "scalar",
    T: 8
  }]),
  UndoEditParams = proto3.makeMessageType("aiserver.v1.UndoEditParams", []),
  EndParams = proto3.makeMessageType("aiserver.v1.EndParams", []),
  NewFileResult = proto3.makeMessageType("aiserver.v1.NewFileResult", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_total_lines",
    kind: "scalar",
    T: 5
  }]),
  UndoEditResult = proto3.makeMessageType("aiserver.v1.UndoEditResult", () => [{
    no: 1,
    name: "feedback",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "context_start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "context_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "context_total_num_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "file_total_lines",
    kind: "scalar",
    T: 5
  }]),
  EndResult = proto3.makeMessageType("aiserver.v1.EndResult", []),
  CustomToolCall = proto3.makeMessageType("aiserver.v1.CustomToolCall", () => [{
    no: 1,
    name: "tool_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "params",
    kind: "scalar",
    T: 9
  }]),
  CustomToolResult = proto3.makeMessageType("aiserver.v1.CustomToolResult", () => [{
    no: 1,
    name: "tool_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  GotodefParams = proto3.makeMessageType("aiserver.v1.GotodefParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "symbol",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_line",
    kind: "scalar",
    T: 5
  }]),
  GotodefDefinition = proto3.makeMessageType("aiserver.v1.GotodefDefinition", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fully_qualified_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "symbol_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "code_context_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GotodefResult = proto3.makeMessageType("aiserver.v1.GotodefResult", () => [{
    no: 1,
    name: "definitions",
    kind: "message",
    T: GotodefDefinition,
    repeated: !0
  }]),
  ErrorToolResult = proto3.makeMessageType("aiserver.v1.ErrorToolResult", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  NewEditParams = proto3.makeMessageType("aiserver.v1.NewEditParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "end_line_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "edit_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "first_edit",
    kind: "scalar",
    T: 8
  }]),
  NewEditResult = proto3.makeMessageType("aiserver.v1.NewEditResult", []),
  EditParams = proto3.makeMessageType("aiserver.v1.EditParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "replace_num_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "new_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "replace_whole_file",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "edit_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "frontend_edit_type",
    kind: "enum",
    T: proto3.getEnumType(EditParams_FrontendEditType)
  }, {
    no: 8,
    name: "auto_fix_all_linter_errors_in_file",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  EditParams_FrontendEditType = proto3.makeEnum("aiserver.v1.EditParams.FrontendEditType", [{
    no: 0,
    name: "FRONTEND_EDIT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FRONTEND_EDIT_TYPE_INLINE_DIFFS",
    localName: "INLINE_DIFFS"
  }, {
    no: 2,
    name: "FRONTEND_EDIT_TYPE_SIMPLE",
    localName: "SIMPLE"
  }]),
  EditResult = proto3.makeMessageType("aiserver.v1.EditResult", () => [{
    no: 1,
    name: "feedback",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "context_start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "context_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "file_total_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "structured_feedback",
    kind: "message",
    T: EditResult_Feedback,
    repeated: !0
  }]),
  EditResult_RelatedInformation = proto3.makeMessageType("aiserver.v1.EditResult.RelatedInformation", () => [{
    no: 1,
    name: "message",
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
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "EditResult_RelatedInformation"
  }),
  EditResult_Feedback = proto3.makeMessageType("aiserver.v1.EditResult.Feedback", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "related_information",
    kind: "message",
    T: EditResult_RelatedInformation,
    repeated: !0
  }], {
    localName: "EditResult_Feedback"
  }),
  AddTestParams = proto3.makeMessageType("aiserver.v1.AddTestParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "test_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "test_code",
    kind: "scalar",
    T: 9
  }]),
  AddTestResult = proto3.makeMessageType("aiserver.v1.AddTestResult", () => [{
    no: 1,
    name: "feedback",
    kind: "message",
    T: AddTestResult_Feedback,
    repeated: !0
  }]),
  AddTestResult_RelatedInformation = proto3.makeMessageType("aiserver.v1.AddTestResult.RelatedInformation", () => [{
    no: 1,
    name: "message",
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
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "AddTestResult_RelatedInformation"
  }),
  AddTestResult_Feedback = proto3.makeMessageType("aiserver.v1.AddTestResult.Feedback", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "related_information",
    kind: "message",
    T: AddTestResult_RelatedInformation,
    repeated: !0
  }], {
    localName: "AddTestResult_Feedback"
  }),
  RunTestParams = proto3.makeMessageType("aiserver.v1.RunTestParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "test_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RunTestResult = proto3.makeMessageType("aiserver.v1.RunTestResult", () => [{
    no: 1,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  GetTestsParams = proto3.makeMessageType("aiserver.v1.GetTestsParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }]),
  GetTestsResult = proto3.makeMessageType("aiserver.v1.GetTestsResult", () => [{
    no: 1,
    name: "tests",
    kind: "message",
    T: GetTestsResult_Test,
    repeated: !0
  }]),
  GetTestsResult_Test = proto3.makeMessageType("aiserver.v1.GetTestsResult.Test", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "GetTestsResult_Test"
  }),
  DeleteTestParams = proto3.makeMessageType("aiserver.v1.DeleteTestParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "test_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeleteTestResult = proto3.makeMessageType("aiserver.v1.DeleteTestResult", []),
  SaveFileParams = proto3.makeMessageType("aiserver.v1.SaveFileParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }]),
  SaveFileResult = proto3.makeMessageType("aiserver.v1.SaveFileResult", []),
  GetSymbolsParams = proto3.makeMessageType("aiserver.v1.GetSymbolsParams", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_range",
    kind: "message",
    T: GetSymbolsParams_LineRange,
    opt: !0
  }, {
    no: 3,
    name: "include_children",
    kind: "scalar",
    T: 8
  }]),
  GetSymbolsParams_LineRange = proto3.makeMessageType("aiserver.v1.GetSymbolsParams.LineRange", () => [{
    no: 1,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_line_number_inclusive",
    kind: "scalar",
    T: 5
  }], {
    localName: "GetSymbolsParams_LineRange"
  }),
  GetSymbolsResult = proto3.makeMessageType("aiserver.v1.GetSymbolsResult", () => [{
    no: 1,
    name: "symbols",
    kind: "message",
    T: DocumentSymbol3,
    repeated: !0
  }]),
  ShellCommandParsingResult2 = proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult", () => [{
    no: 1,
    name: "parsing_failed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "executable_commands",
    kind: "message",
    T: ShellCommandParsingResult_ExecutableCommand2,
    repeated: !0
  }, {
    no: 3,
    name: "has_redirects",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "has_command_substitution",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "all_redirects_are_dev_null",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "redirects",
    kind: "message",
    T: ShellCommandParsingResult_Redirect2,
    repeated: !0
  }]),
  ShellCommandParsingResult_ExecutableCommandArg2 = proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult.ExecutableCommandArg", () => [{
    no: 1,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }], {
    localName: "ShellCommandParsingResult_ExecutableCommandArg"
  }),
  ShellCommandParsingResult_ExecutableCommand2 = proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult.ExecutableCommand", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "message",
    T: ShellCommandParsingResult_ExecutableCommandArg2,
    repeated: !0
  }, {
    no: 3,
    name: "full_text",
    kind: "scalar",
    T: 9
  }], {
    localName: "ShellCommandParsingResult_ExecutableCommand"
  }),
  ShellCommandParsingResult_Redirect2 = proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult.Redirect", () => [{
    no: 1,
    name: "operator",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "destination_fds",
    kind: "scalar",
    T: 13,
    repeated: !0
  }, {
    no: 3,
    name: "target_node_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ShellCommandParsingResult_Redirect"
  }),
  RunTerminalCommandV2Params = proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Params", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "new_session",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "options",
    kind: "message",
    T: RunTerminalCommandV2Params_ExecutionOptions,
    opt: !0
  }, {
    no: 5,
    name: "is_background",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "require_user_approval",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "parsing_result",
    kind: "message",
    T: ShellCommandParsingResult2,
    opt: !0
  }, {
    no: 8,
    name: "idle_timeout_seconds",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "requested_sandbox_policy",
    kind: "message",
    T: SandboxPolicy,
    opt: !0
  }, {
    no: 10,
    name: "file_output_threshold_bytes",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 11,
    name: "command_description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "classifier_result",
    kind: "message",
    T: CommandClassifierResult,
    opt: !0
  }]),
  RunTerminalCommandV2Params_ExecutionOptions = proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Params.ExecutionOptions", () => [{
    no: 1,
    name: "timeout",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "skip_ai_check",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "command_run_timeout_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "command_change_check_interval_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "ai_finish_check_max_attempts",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "ai_finish_check_interval_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "delayer_interval_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "ai_check_for_hangs",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "RunTerminalCommandV2Params_ExecutionOptions"
  }),
  OutputLocation2 = proto3.makeMessageType("aiserver.v1.OutputLocation", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "line_count",
    kind: "scalar",
    T: 3
  }]),
  RunTerminalCommandV2Result = proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Result", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exit_code",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "rejected",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "popped_out_into_background",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_running_in_background",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "not_interrupted",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "resulting_working_directory",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "did_user_change",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "ended_reason",
    kind: "enum",
    T: proto3.getEnumType(RunTerminalCommandEndedReason)
  }, {
    no: 10,
    name: "exit_code_v2",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "updated_command",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "output_raw",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "human_review_v2",
    kind: "message",
    T: HumanReview,
    opt: !0
  }, {
    no: 14,
    name: "effective_sandbox_policy",
    kind: "message",
    T: SandboxPolicy,
    opt: !0
  }, {
    no: 15,
    name: "terminal_instance_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "output_location",
    kind: "message",
    T: OutputLocation2,
    opt: !0
  }, {
    no: 17,
    name: "terminal_instance_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "background_shell_id",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  RunTerminalCommandV2Stream = proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Stream", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_background",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "parsing_result",
    kind: "message",
    T: ShellCommandParsingResult2,
    opt: !0
  }, {
    no: 8,
    name: "idle_timeout_seconds",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "requested_sandbox_policy",
    kind: "message",
    T: SandboxPolicy,
    opt: !0
  }]),
  FetchRulesStream = proto3.makeMessageType("aiserver.v1.FetchRulesStream", () => [{
    no: 1,
    name: "rule_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  WebSearchParams = proto3.makeMessageType("aiserver.v1.WebSearchParams", () => [{
    no: 1,
    name: "search_term",
    kind: "scalar",
    T: 9
  }]),
  WebSearchResult = proto3.makeMessageType("aiserver.v1.WebSearchResult", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: WebSearchResult_WebReference,
    repeated: !0
  }, {
    no: 2,
    name: "is_final",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "rejected",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  WebSearchResult_WebReference = proto3.makeMessageType("aiserver.v1.WebSearchResult.WebReference", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunk",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebSearchResult_WebReference"
  }),
  WebSearchStream = proto3.makeMessageType("aiserver.v1.WebSearchStream", () => [{
    no: 1,
    name: "search_term",
    kind: "scalar",
    T: 9
  }]),
  MCPParams = proto3.makeMessageType("aiserver.v1.MCPParams", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: MCPParams_Tool,
    repeated: !0
  }, {
    no: 2,
    name: "file_output_threshold_bytes",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  MCPParams_Tool = proto3.makeMessageType("aiserver.v1.MCPParams.Tool", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "parameters",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "server_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "transcript_display",
    kind: "message",
    T: MCPParams_TranscriptDisplay,
    opt: !0
  }], {
    localName: "MCPParams_Tool"
  }),
  MCPParams_TranscriptDisplay = proto3.makeMessageType("aiserver.v1.MCPParams.TranscriptDisplay", () => [{
    no: 1,
    name: "loading",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "success",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "error",
    kind: "scalar",
    T: 9
  }], {
    localName: "MCPParams_TranscriptDisplay"
  }),
  MCPResult = proto3.makeMessageType("aiserver.v1.MCPResult", () => [{
    no: 1,
    name: "selected_tool",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  MCPStream = proto3.makeMessageType("aiserver.v1.MCPStream", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: MCPParams_Tool,
    repeated: !0
  }]),
  ListMcpResourcesParams = proto3.makeMessageType("aiserver.v1.ListMcpResourcesParams", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListMcpResourcesResult = proto3.makeMessageType("aiserver.v1.ListMcpResourcesResult", () => [{
    no: 1,
    name: "resources",
    kind: "message",
    T: ListMcpResourcesResult_MCPResource,
    repeated: !0
  }]),
  ListMcpResourcesResult_MCPResource = proto3.makeMessageType("aiserver.v1.ListMcpResourcesResult.MCPResource", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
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
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "annotations",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }], {
    localName: "ListMcpResourcesResult_MCPResource"
  }),
  ReadMcpResourceParams = proto3.makeMessageType("aiserver.v1.ReadMcpResourceParams", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "download_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadMcpResourceResult = proto3.makeMessageType("aiserver.v1.ReadMcpResourceResult", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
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
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "text",
    kind: "scalar",
    T: 9,
    oneof: "content"
  }, {
    no: 6,
    name: "blob",
    kind: "scalar",
    T: 12,
    oneof: "content"
  }, {
    no: 7,
    name: "annotations",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  CallMcpToolParams = proto3.makeMessageType("aiserver.v1.CallMcpToolParams", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tool_args",
    kind: "message",
    T: Struct
  }]),
  CallMcpToolResult = proto3.makeMessageType("aiserver.v1.CallMcpToolResult", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "result",
    kind: "message",
    T: Struct
  }]),
  GetMcpToolsParams = proto3.makeMessageType("aiserver.v1.GetMcpToolsParams", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetMcpToolsResult = proto3.makeMessageType("aiserver.v1.GetMcpToolsResult", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SearchSymbolsParams = proto3.makeMessageType("aiserver.v1.SearchSymbolsParams", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  SearchSymbolsResult = proto3.makeMessageType("aiserver.v1.SearchSymbolsResult", () => [{
    no: 1,
    name: "matches",
    kind: "message",
    T: SearchSymbolsResult_SymbolMatch,
    repeated: !0
  }, {
    no: 2,
    name: "rejected",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SearchSymbolsResult_SymbolMatch = proto3.makeMessageType("aiserver.v1.SearchSymbolsResult.SymbolMatch", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "range",
    kind: "message",
    T: Range5
  }, {
    no: 4,
    name: "secondary_text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "label_matches",
    kind: "message",
    T: MatchRange,
    repeated: !0
  }, {
    no: 6,
    name: "description_matches",
    kind: "message",
    T: MatchRange,
    repeated: !0
  }, {
    no: 7,
    name: "score",
    kind: "scalar",
    T: 1
  }], {
    localName: "SearchSymbolsResult_SymbolMatch"
  }),
  SearchSymbolsStream = proto3.makeMessageType("aiserver.v1.SearchSymbolsStream", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  BackgroundComposerFollowupParams = proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupParams", () => [{
    no: 1,
    name: "proposed_followup",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  BackgroundComposerFollowupResult = proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
    no: 1,
    name: "proposed_followup",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_sent",
    kind: "scalar",
    T: 8
  }]),
  BackgroundComposerFollowupStream = proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupStream", []),
  KnowledgeBaseParams = proto3.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
    no: 1,
    name: "knowledge_to_store",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "existing_knowledge_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "action",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  KnowledgeBaseResult = proto3.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "confirmation_message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  KnowledgeBaseStream = proto3.makeMessageType("aiserver.v1.KnowledgeBaseStream", []),
  FetchPullRequestParams = proto3.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
    no: 1,
    name: "pull_number_or_commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "is_github",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  FetchPullRequestResult = proto3.makeMessageType("aiserver.v1.FetchPullRequestResult", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_number",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "author",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "date",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "diff",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "external_link",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "comments",
    kind: "message",
    T: IssueComment,
    repeated: !0
  }, {
    no: 12,
    name: "labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "assignees",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 14,
    name: "is_issue",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "prompt_connect_github",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  IssueComment = proto3.makeMessageType("aiserver.v1.IssueComment", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "author",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "author_association",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FetchPullRequestStream = proto3.makeMessageType("aiserver.v1.FetchPullRequestStream", []),
  PullRequestReference = proto3.makeMessageType("aiserver.v1.PullRequestReference", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "pr_number",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 6,
    name: "author",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "date",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "changed_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  DeepSearchParams = proto3.makeMessageType("aiserver.v1.DeepSearchParams", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  DeepSearchResult = proto3.makeMessageType("aiserver.v1.DeepSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  DeepSearchStream = proto3.makeMessageType("aiserver.v1.DeepSearchStream", []),
  CreateDiagramParams = proto3.makeMessageType("aiserver.v1.CreateDiagramParams", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  CreateDiagramResult = proto3.makeMessageType("aiserver.v1.CreateDiagramResult", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateDiagramStream = proto3.makeMessageType("aiserver.v1.CreateDiagramStream", []),
  FixLintsParams = proto3.makeMessageType("aiserver.v1.FixLintsParams", []),
  FixLintsResult = proto3.makeMessageType("aiserver.v1.FixLintsResult", () => [{
    no: 1,
    name: "file_results",
    kind: "message",
    T: FixLintsResult_FileResult,
    repeated: !0
  }]),
  FixLintsResult_FileResult = proto3.makeMessageType("aiserver.v1.FixLintsResult.FileResult", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: EditFileResult_FileDiff
  }, {
    no: 3,
    name: "is_applied",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "apply_failed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "linter_errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }], {
    localName: "FixLintsResult_FileResult"
  }),
  FixLintsStream = proto3.makeMessageType("aiserver.v1.FixLintsStream", [])