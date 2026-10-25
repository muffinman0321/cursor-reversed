ry = Uu.makeMessageType("aiserver.v1.ToolCall", () => [{
        no: 1,
        name: "builtin_tool_call",
        kind: "message",
        T: ey,
        oneof: "tool_call"
      }, {
        no: 2,
        name: "custom_tool_call",
        kind: "message",
        T: Dy,
        oneof: "tool_call"
      }]),
      iy = Uu.makeMessageType("aiserver.v1.ToolResult", () => [{
        no: 1,
        name: "builtin_tool_result",
        kind: "message",
        T: ny,
        oneof: "tool_result"
      }, {
        no: 2,
        name: "custom_tool_result",
        kind: "message",
        T: xy,
        oneof: "tool_result"
      }, {
        no: 3,
        name: "error_tool_result",
        kind: "message",
        T: By,
        oneof: "tool_result"
      }]),
      my = Uu.makeMessageType("aiserver.v1.ReadWithLinterParams", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }]),
      ly = Uu.makeMessageType("aiserver.v1.ReadWithLinterResult", () => [{
        no: 1,
        name: "contents",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: x_,
        repeated: !0
      }]),
      cy = Uu.makeMessageType("aiserver.v1.RunTerminalCommandsParams", () => [{
        no: 1,
        name: "commands",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "commands_uuid",
        kind: "scalar",
        T: 9
      }]),
      dy = Uu.makeMessageType("aiserver.v1.RunTerminalCommandsResult", () => [{
        no: 1,
        name: "outputs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      uy = Uu.makeMessageType("aiserver.v1.CreateRmFilesParams", () => [{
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
      py = Uu.makeMessageType("aiserver.v1.CreateRmFilesResult", () => [{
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
      Ty = Uu.makeMessageType("aiserver.v1.GetProjectStructureParams", []),
      _y = Uu.makeMessageType("aiserver.v1.GetProjectStructureResult", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: gy,
        repeated: !0
      }, {
        no: 2,
        name: "root_workspace_path",
        kind: "scalar",
        T: 9
      }]),
      gy = Uu.makeMessageType("aiserver.v1.GetProjectStructureResult.File", () => [{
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
      ky = Uu.makeMessageType("aiserver.v1.NewFileParams", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }]),
      fy = Uu.makeMessageType("aiserver.v1.SemanticSearchParams", () => [{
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
      hy = Uu.makeMessageType("aiserver.v1.Range", () => [{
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
      vy = Uu.makeMessageType("aiserver.v1.MatchRange", () => [{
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
      yy = Uu.makeMessageType("aiserver.v1.SemanticSearchResult", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: Ey,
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
      Ey = Uu.makeMessageType("aiserver.v1.SemanticSearchResult.Item", () => [{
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
        T: y_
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
        T: C_,
        repeated: !0
      }], {
        localName: "SemanticSearchResult_Item"
      }),
      Sy = Uu.makeMessageType("aiserver.v1.SearchParams", () => [{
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
      Ny = Uu.makeMessageType("aiserver.v1.SearchToolFileSearchResult", () => [{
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
        T: Iy,
        repeated: !0
      }, {
        no: 4,
        name: "cropped",
        kind: "scalar",
        T: 8
      }]),
      Iy = Uu.makeMessageType("aiserver.v1.SearchToolFileSearchResult.Line", () => [{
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
      Ry = Uu.makeMessageType("aiserver.v1.SearchResult", () => [{
        no: 1,
        name: "file_results",
        kind: "message",
        T: Ny,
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
      wy = Uu.makeMessageType("aiserver.v1.ReadChunkParams", () => [{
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
      by = Uu.makeMessageType("aiserver.v1.ReadChunkResult", () => [{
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
      Cy = Uu.makeMessageType("aiserver.v1.UndoEditParams", []),
      Oy = Uu.makeMessageType("aiserver.v1.EndParams", []),
      My = Uu.makeMessageType("aiserver.v1.NewFileResult", () => [{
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
      Py = Uu.makeMessageType("aiserver.v1.UndoEditResult", () => [{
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
      Ay = Uu.makeMessageType("aiserver.v1.EndResult", []),
      Dy = Uu.makeMessageType("aiserver.v1.CustomToolCall", () => [{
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
      xy = Uu.makeMessageType("aiserver.v1.CustomToolResult", () => [{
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
      Uy = Uu.makeMessageType("aiserver.v1.GotodefParams", () => [{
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
      Fy = Uu.makeMessageType("aiserver.v1.GotodefDefinition", () => [{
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
      Ly = Uu.makeMessageType("aiserver.v1.GotodefResult", () => [{
        no: 1,
        name: "definitions",
        kind: "message",
        T: Fy,
        repeated: !0
      }]),
      By = Uu.makeMessageType("aiserver.v1.ErrorToolResult", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      Gy = Uu.makeMessageType("aiserver.v1.NewEditParams", () => [{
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
      qy = Uu.makeMessageType("aiserver.v1.NewEditResult", []),
      jy = Uu.makeMessageType("aiserver.v1.EditParams", () => [{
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
        T: Uu.getEnumType($y)
      }, {
        no: 8,
        name: "auto_fix_all_linter_errors_in_file",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      $y = Uu.makeEnum("aiserver.v1.EditParams.FrontendEditType", [{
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
      Yy = Uu.makeMessageType("aiserver.v1.EditResult", () => [{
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
        T: Jy,
        repeated: !0
      }]),
      Vy = Uu.makeMessageType("aiserver.v1.EditResult.RelatedInformation", () => [{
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
      Jy = Uu.makeMessageType("aiserver.v1.EditResult.Feedback", () => [{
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
        T: Vy,
        repeated: !0
      }], {
        localName: "EditResult_Feedback"
      }),
      Ky = Uu.makeMessageType("aiserver.v1.AddTestParams", () => [{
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
      Wy = Uu.makeMessageType("aiserver.v1.AddTestResult", () => [{
        no: 1,
        name: "feedback",
        kind: "message",
        T: zy,
        repeated: !0
      }]),
      Hy = Uu.makeMessageType("aiserver.v1.AddTestResult.RelatedInformation", () => [{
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
      zy = Uu.makeMessageType("aiserver.v1.AddTestResult.Feedback", () => [{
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
        T: Hy,
        repeated: !0
      }], {
        localName: "AddTestResult_Feedback"
      }),
      Zy = Uu.makeMessageType("aiserver.v1.RunTestParams", () => [{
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
      Xy = Uu.makeMessageType("aiserver.v1.RunTestResult", () => [{
        no: 1,
        name: "result",
        kind: "scalar",
        T: 9
      }]),
      Qy = Uu.makeMessageType("aiserver.v1.GetTestsParams", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }]),
      eE = Uu.makeMessageType("aiserver.v1.GetTestsResult", () => [{
        no: 1,
        name: "tests",
        kind: "message",
        T: nE,
        repeated: !0
      }]),
      nE = Uu.makeMessageType("aiserver.v1.GetTestsResult.Test", () => [{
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
      aE = Uu.makeMessageType("aiserver.v1.DeleteTestParams", () => [{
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
      tE = Uu.makeMessageType("aiserver.v1.DeleteTestResult", []),
      sE = Uu.makeMessageType("aiserver.v1.SaveFileParams", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }]),
      oE = Uu.makeMessageType("aiserver.v1.SaveFileResult", []),
      rE = Uu.makeMessageType("aiserver.v1.GetSymbolsParams", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "line_range",
        kind: "message",
        T: iE,
        opt: !0
      }, {
        no: 3,
        name: "include_children",
        kind: "scalar",
        T: 8
      }]),
      iE = Uu.makeMessageType("aiserver.v1.GetSymbolsParams.LineRange", () => [{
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
      mE = Uu.makeMessageType("aiserver.v1.GetSymbolsResult", () => [{
        no: 1,
        name: "symbols",
        kind: "message",
        T: eg,
        repeated: !0
      }]),
      lE = Uu.makeMessageType("aiserver.v1.ShellCommandParsingResult", () => [{
        no: 1,
        name: "parsing_failed",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "executable_commands",
        kind: "message",
        T: dE,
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
        T: uE,
        repeated: !0
      }]),
      cE = Uu.makeMessageType("aiserver.v1.ShellCommandParsingResult.ExecutableCommandArg", () => [{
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
      dE = Uu.makeMessageType("aiserver.v1.ShellCommandParsingResult.ExecutableCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "args",
        kind: "message",
        T: cE,
        repeated: !0
      }, {
        no: 3,
        name: "full_text",
        kind: "scalar",
        T: 9
      }], {
        localName: "ShellCommandParsingResult_ExecutableCommand"
      }),
      uE = Uu.makeMessageType("aiserver.v1.ShellCommandParsingResult.Redirect", () => [{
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
      pE = Uu.makeMessageType("aiserver.v1.RunTerminalCommandV2Params", () => [{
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
        T: TE,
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
        T: lE,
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
        T: Rg,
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
        T: jg,
        opt: !0
      }]),
      TE = Uu.makeMessageType("aiserver.v1.RunTerminalCommandV2Params.ExecutionOptions", () => [{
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
      _E = Uu.makeMessageType("aiserver.v1.OutputLocation", () => [{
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
      gE = Uu.makeMessageType("aiserver.v1.RunTerminalCommandV2Result", () => [{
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
        T: Uu.getEnumType(Ah)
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
        T: iv,
        opt: !0
      }, {
        no: 14,
        name: "effective_sandbox_policy",
        kind: "message",
        T: Rg,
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
        T: _E,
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
      kE = Uu.makeMessageType("aiserver.v1.WebSearchParams", () => [{
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
      }]),
      fE = Uu.makeMessageType("aiserver.v1.WebSearchResult", () => [{
        no: 1,
        name: "references",
        kind: "message",
        T: hE,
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
      hE = Uu.makeMessageType("aiserver.v1.WebSearchResult.WebReference", () => [{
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
      vE = Uu.makeMessageType("aiserver.v1.MCPParams", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: yE,
        repeated: !0
      }, {
        no: 2,
        name: "file_output_threshold_bytes",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      yE = Uu.makeMessageType("aiserver.v1.MCPParams.Tool", () => [{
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
        T: EE,
        opt: !0
      }], {
        localName: "MCPParams_Tool"
      }),
      EE = Uu.makeMessageType("aiserver.v1.MCPParams.TranscriptDisplay", () => [{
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
      SE = Uu.makeMessageType("aiserver.v1.MCPResult", () => [{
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
      NE = Uu.makeMessageType("aiserver.v1.ListMcpResourcesParams", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      IE = Uu.makeMessageType("aiserver.v1.ListMcpResourcesResult", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: RE,
        repeated: !0
      }]),
      RE = Uu.makeMessageType("aiserver.v1.ListMcpResourcesResult.MCPResource", () => [{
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
      wE = Uu.makeMessageType("aiserver.v1.ReadMcpResourceParams", () => [{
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
      bE = Uu.makeMessageType("aiserver.v1.ReadMcpResourceResult", () => [{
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
      CE = Uu.makeMessageType("aiserver.v1.CallMcpToolParams", () => [{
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
        T: ET
      }]),
      OE = Uu.makeMessageType("aiserver.v1.CallMcpToolResult", () => [{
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
        T: ET
      }]),
      ME = Uu.makeMessageType("aiserver.v1.GetMcpToolsParams", () => [{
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
      PE = Uu.makeMessageType("aiserver.v1.GetMcpToolsResult", () => [{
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
      AE = Uu.makeMessageType("aiserver.v1.SearchSymbolsParams", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }]),
      DE = Uu.makeMessageType("aiserver.v1.SearchSymbolsResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: xE,
        repeated: !0
      }, {
        no: 2,
        name: "rejected",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      xE = Uu.makeMessageType("aiserver.v1.SearchSymbolsResult.SymbolMatch", () => [{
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
        T: hy
      }, {
        no: 4,
        name: "secondary_text",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "label_matches",
        kind: "message",
        T: vy,
        repeated: !0
      }, {
        no: 6,
        name: "description_matches",
        kind: "message",
        T: vy,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "SearchSymbolsResult_SymbolMatch"
      }),
      UE = Uu.makeMessageType("aiserver.v1.BackgroundComposerFollowupParams", () => [{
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
      FE = Uu.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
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
      LE = Uu.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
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
      BE = Uu.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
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
      GE = Uu.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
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
      }])