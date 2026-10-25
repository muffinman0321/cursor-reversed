_l = ws.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: Il
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Rl
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ChooseItem"
      }),
      gl = ws.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: Pl
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Ml
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_SummarizeItem"
      }),
      kl = ws.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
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
        T: hl,
        oneof: "request"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: Rl,
        oneof: "request"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: Ml,
        oneof: "request"
      }, {
        no: 6,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ErrorItem"
      }),
      hl = ws.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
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
        T: Bl
      }, {
        no: 4,
        name: "content",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      fl = ws.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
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
        T: ql,
        repeated: !0
      }, {
        no: 4,
        name: "file_data",
        kind: "message",
        T: xl
      }]),
      vl = ws.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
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
        T: Vl,
        repeated: !0
      }]),
      El = ws.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []),
      yl = ws.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]),
      Sl = ws.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []),
      Rl = ws.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: Nl,
        oneof: "request"
      }, {
        no: 3,
        name: "node",
        kind: "message",
        T: Cl,
        oneof: "request"
      }, {
        no: 4,
        name: "recompute",
        kind: "scalar",
        T: 8
      }]),
      Nl = ws.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_FileRequest"
      }),
      Cl = ws.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_NodeRequest"
      }),
      Il = ws.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: wl,
        oneof: "response"
      }, {
        no: 2,
        name: "node",
        kind: "message",
        T: bl,
        oneof: "response"
      }]),
      bl = ws.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: Jl,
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
      wl = ws.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "node_responses",
        kind: "message",
        T: bl,
        repeated: !0
      }], {
        localName: "ChooseCodeReferencesResponse_FileResponse"
      }),
      Al = ws.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: $l,
        repeated: !0
      }]),
      Ol = ws.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
        no: 1,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Ml = ws.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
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
      Pl = ws.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Dl,
        oneof: "response"
      }, {
        no: 2,
        name: "dependency",
        kind: "message",
        T: Ul,
        oneof: "response"
      }, {
        no: 3,
        name: "node_id",
        kind: "scalar",
        T: 9
      }]),
      Dl = ws.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }], {
        localName: "SummarizeWithReferencesResponse_Success"
      }),
      Ul = ws.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
        no: 2,
        name: "nodes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "SummarizeWithReferencesResponse_Dependency"
      }),
      Fl = ws.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
        no: 1,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }]),
      Ll = ws.makeMessageType("aiserver.v1.ReflectionData", () => [{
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
      xl = ws.makeMessageType("aiserver.v1.IndexFileData", () => [{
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
        T: Gl,
        repeated: !0
      }]),
      Gl = ws.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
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
      Bl = ws.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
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
        T: Bl,
        repeated: !0
      }, {
        no: 5,
        name: "node_snippets",
        kind: "message",
        T: jl
      }]),
      ql = ws.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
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
        T: Jl
      }]),
      Vl = ws.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: ql
      }, {
        no: 2,
        name: "resolved_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Wl = ws.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
        no: 1,
        name: "file_code_snippets",
        kind: "message",
        T: jl
      }]),
      Hl = ws.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
        no: 1,
        name: "paths",
        kind: "message",
        T: Jl,
        repeated: !0
      }]),
      $l = ws.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
        no: 1,
        name: "action",
        kind: "message",
        T: Jl
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: Kl,
        repeated: !0
      }]),
      Kl = ws.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
        no: 1,
        name: "range",
        kind: "message",
        T: _i
      }, {
        no: 2,
        name: "reference",
        kind: "message",
        T: jl
      }]),
      jl = ws.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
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
        T: Yl,
        repeated: !0
      }]),
      Yl = ws.makeMessageType("aiserver.v1.CodeSnippet", () => [{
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
      Jl = ws.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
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
        T: ws.getEnumType(zl)
      }, {
        no: 6,
        name: "symbol",
        kind: "scalar",
        T: 9
      }]),
      zl = ws.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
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
      }])