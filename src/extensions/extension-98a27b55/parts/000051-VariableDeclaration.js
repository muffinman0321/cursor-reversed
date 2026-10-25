const qk = Uu.makeMessageType("agent.v1.AiAttributionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: jk,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $k,
        oneof: "result"
      }]),
      jk = Uu.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
        no: 1,
        name: "attribution_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: Mg,
        opt: !0
      }]),
      $k = Uu.makeMessageType("agent.v1.AiAttributionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Yk = Uu.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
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
      Vk = Uu.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]),
      Jk = Uu.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]),
      Kk = Uu.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: Ef,
        repeated: !0
      }]),
      Wk = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]),
      Hk = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ready",
        kind: "message",
        T: zk,
        oneof: "item"
      }, {
        no: 3,
        name: "register",
        kind: "message",
        T: Zk,
        oneof: "item"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: Xk,
        oneof: "item"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: Qk,
        oneof: "item"
      }, {
        no: 6,
        name: "error",
        kind: "message",
        T: ef,
        oneof: "item"
      }]),
      zk = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Wk
      }], {
        localName: "ListenExperimentalIndexResponse_ReadyItem"
      }),
      Zk = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: af
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: nf
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_RegisterItem"
      }),
      Xk = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: df
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: mf
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ChooseItem"
      }),
      Qk = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: kf
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: gf
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_SummarizeItem"
      }),
      ef = Uu.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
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
        T: nf,
        oneof: "request"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: mf,
        oneof: "request"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: gf,
        oneof: "request"
      }, {
        no: 6,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ErrorItem"
      }),
      nf = Uu.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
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
        T: Nf
      }, {
        no: 4,
        name: "content",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      af = Uu.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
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
        T: If,
        repeated: !0
      }, {
        no: 4,
        name: "file_data",
        kind: "message",
        T: Ef
      }]),
      tf = Uu.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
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
        T: Rf,
        repeated: !0
      }]),
      sf = Uu.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []),
      of = Uu.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]),
      rf = Uu.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []),
      mf = Uu.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: lf,
        oneof: "request"
      }, {
        no: 3,
        name: "node",
        kind: "message",
        T: cf,
        oneof: "request"
      }, {
        no: 4,
        name: "recompute",
        kind: "scalar",
        T: 8
      }]),
      lf = Uu.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_FileRequest"
      }),
      cf = Uu.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_NodeRequest"
      }),
      df = Uu.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: pf,
        oneof: "response"
      }, {
        no: 2,
        name: "node",
        kind: "message",
        T: uf,
        oneof: "response"
      }]),
      uf = Uu.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: Af,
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
      pf = Uu.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "node_responses",
        kind: "message",
        T: uf,
        repeated: !0
      }], {
        localName: "ChooseCodeReferencesResponse_FileResponse"
      }),
      Tf = Uu.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: Cf,
        repeated: !0
      }]),
      _f = Uu.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
        no: 1,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      gf = Uu.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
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
      kf = Uu.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ff,
        oneof: "response"
      }, {
        no: 2,
        name: "dependency",
        kind: "message",
        T: hf,
        oneof: "response"
      }, {
        no: 3,
        name: "node_id",
        kind: "scalar",
        T: 9
      }]),
      ff = Uu.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }], {
        localName: "SummarizeWithReferencesResponse_Success"
      }),
      hf = Uu.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
        no: 2,
        name: "nodes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "SummarizeWithReferencesResponse_Dependency"
      }),
      vf = Uu.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
        no: 1,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }]),
      yf = Uu.makeMessageType("aiserver.v1.ReflectionData", () => [{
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
      Ef = Uu.makeMessageType("aiserver.v1.IndexFileData", () => [{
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
        T: Sf,
        repeated: !0
      }]),
      Sf = Uu.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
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
      Nf = Uu.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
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
        T: Nf,
        repeated: !0
      }, {
        no: 5,
        name: "node_snippets",
        kind: "message",
        T: Mf
      }]),
      If = Uu.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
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
        T: Af
      }]),
      Rf = Uu.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: If
      }, {
        no: 2,
        name: "resolved_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      wf = Uu.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
        no: 1,
        name: "file_code_snippets",
        kind: "message",
        T: Mf
      }]),
      bf = Uu.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
        no: 1,
        name: "paths",
        kind: "message",
        T: Af,
        repeated: !0
      }]),
      Cf = Uu.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
        no: 1,
        name: "action",
        kind: "message",
        T: Af
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: Of,
        repeated: !0
      }]),
      Of = Uu.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
        no: 1,
        name: "range",
        kind: "message",
        T: y_
      }, {
        no: 2,
        name: "reference",
        kind: "message",
        T: Mf
      }]),
      Mf = Uu.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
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
        T: Pf,
        repeated: !0
      }]),
      Pf = Uu.makeMessageType("aiserver.v1.CodeSnippet", () => [{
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
      Af = Uu.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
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
        T: Uu.getEnumType(Df)
      }, {
        no: 6,
        name: "symbol",
        kind: "scalar",
        T: 9
      }]),
      Df = Uu.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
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
    const xf = Uu.makeEnum("aiserver.v1.RerankerAlgorithm", [{
        no: 0,
        name: "RERANKER_ALGORITHM_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "RERANKER_ALGORITHM_LULEA",
        localName: "LULEA"
      }, {
        no: 2,
        name: "RERANKER_ALGORITHM_UMEA",
        localName: "UMEA"
      }, {
        no: 3,
        name: "RERANKER_ALGORITHM_NONE",
        localName: "NONE"
      }, {
        no: 4,
        name: "RERANKER_ALGORITHM_LLAMA",
        localName: "LLAMA"
      }, {
        no: 5,
        name: "RERANKER_ALGORITHM_STARCODER_V1",
        localName: "STARCODER_V1"
      }, {
        no: 6,
        name: "RERANKER_ALGORITHM_GPT_3_5_LOGPROBS",
        localName: "GPT_3_5_LOGPROBS"
      }, {
        no: 7,
        name: "RERANKER_ALGORITHM_LULEA_HAIKU",
        localName: "LULEA_HAIKU"
      }, {
        no: 8,
        name: "RERANKER_ALGORITHM_COHERE",
        localName: "COHERE"
      }, {
        no: 9,
        name: "RERANKER_ALGORITHM_VOYAGE",
        localName: "VOYAGE"
      }, {
        no: 10,
        name: "RERANKER_ALGORITHM_VOYAGE_EMBEDS",
        localName: "VOYAGE_EMBEDS"
      }, {
        no: 11,
        name: "RERANKER_ALGORITHM_IDENTITY",
        localName: "IDENTITY"
      }, {
        no: 12,
        name: "RERANKER_ALGORITHM_ADA_EMBEDS",
        localName: "ADA_EMBEDS"
      }]),
      Uf = Uu.makeEnum("aiserver.v1.DatabaseProvider", [{
        no: 0,
        name: "DATABASE_PROVIDER_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DATABASE_PROVIDER_AURORA",
        localName: "AURORA"
      }, {
        no: 2,
        name: "DATABASE_PROVIDER_PLANETSCALE",
        localName: "PLANETSCALE"
      }]),
      Ff = Uu.makeEnum("aiserver.v1.RechunkerChoice", [{
        no: 0,
        name: "RECHUNKER_CHOICE_UNSPECIFIED"
      }, {
        no: 1,
        name: "RECHUNKER_CHOICE_IDENTITY"
      }, {
        no: 2,
        name: "RECHUNKER_CHOICE_600_TOKS"
      }, {
        no: 3,
        name: "RECHUNKER_CHOICE_2400_TOKS"
      }, {
        no: 4,
        name: "RECHUNKER_CHOICE_4000_TOKS"
      }]),
      Lf = Uu.makeMessageType("aiserver.v1.CodeResult", () => [{
        no: 1,
        name: "code_block",
        kind: "message",
        T: O_
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      Bf = Uu.makeMessageType("aiserver.v1.FileResult", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: D_
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      Gf = Uu.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "remote_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "remote_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "is_tracked",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "is_local",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "num_files",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 9,
        name: "orthogonal_transform_seed",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 10,
        name: "preferred_embedding_model",
        kind: "enum",
        T: Uu.getEnumType(l_),
        opt: !0
      }, {
        no: 11,
        name: "workspace_uri",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "preferred_db_provider",
        kind: "enum",
        T: Uu.getEnumType(Uf),
        opt: !0
      }]),
      qf = Uu.makeMessageType("aiserver.v1.NodeResult", () => [{
        no: 1,
        name: "node",
        kind: "message",
        T: Sf
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: D_
      }, {
        no: 3,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      jf = Uu.makeMessageType("aiserver.v1.ReflectionResult", () => [{
        no: 1,
        name: "reflection",
        kind: "message",
        T: yf
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      $f = Uu.makeMessageType("aiserver.v1.SearchRepositoryDeepContextResponse", () => [{
        no: 1,
        name: "top_nodes",
        kind: "message",
        T: qf,
        repeated: !0
      }, {
        no: 2,
        name: "reflections",
        kind: "message",
        T: jf,
        repeated: !0
      }, {
        no: 3,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]);
    const Yf = Uu.makeEnum("agent.v1.CustomSubagentPermissionMode", [{
        no: 0,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_DEFAULT",
        localName: "DEFAULT"
      }, {
        no: 2,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_READONLY",
        localName: "READONLY"
      }, {
        no: 3,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_AGENT_ONLY",
        localName: "AGENT_ONLY"
      }]),
      Vf = Uu.makeEnum("agent.v1.SubagentExecutionEnvironment", [{
        no: 0,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_LOCAL",
        localName: "LOCAL"
      }, {
        no: 2,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_CLOUD",
        localName: "CLOUD"
      }]),
      Jf = Uu.makeEnum("agent.v1.SubagentBackgroundReason", [{
        no: 0,
        name: "SUBAGENT_BACKGROUND_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUBAGENT_BACKGROUND_REASON_AGENT_REQUEST",
        localName: "AGENT_REQUEST"
      }, {
        no: 2,
        name: "SUBAGENT_BACKGROUND_REASON_USER_REQUEST",
        localName: "USER_REQUEST"
      }, {
        no: 3,
        name: "SUBAGENT_BACKGROUND_REASON_QUEUED_FOLLOW_UP",
        localName: "QUEUED_FOLLOW_UP"
      }]),
      Kf = Uu.makeEnum("agent.v1.TaskMode", [{
        no: 0,
        name: "TASK_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TASK_MODE_AGENT",
        localName: "AGENT"
      }, {
        no: 2,
        name: "TASK_MODE_PLAN",
        localName: "PLAN"
      }]),
      Wf = Uu.makeMessageType("agent.v1.CustomSubagent", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "tools",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "model",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "permission_mode",
        kind: "enum",
        T: Uu.getEnumType(Yf)
      }, {
        no: 8,
        name: "is_background",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "force_default_model",
        kind: "scalar",
        T: 8
      }, {
        no: 14,
        name: "source",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Hf = Uu.makeMessageType("agent.v1.LsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ignore",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "sandbox_policy",
        kind: "message",
        T: Rg,
        opt: !0
      }, {
        no: 5,
        name: "timeout_ms",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      zf = Uu.makeMessageType("agent.v1.LsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Zf,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: eh,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: nh,
        oneof: "result"
      }, {
        no: 4,
        name: "timeout",
        kind: "message",
        T: ah,
        oneof: "result"
      }]),
      Zf = Uu.makeMessageType("agent.v1.LsSuccess", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: Xf
      }]),
      Xf = Uu.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "children_dirs",
        kind: "message",
        T: Xf,
        repeated: !0
      }, {
        no: 3,
        name: "children_files",
        kind: "message",
        T: Qf,
        repeated: !0
      }, {
        no: 4,
        name: "children_were_processed",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "full_subtree_extension_counts",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 5
        }
      }, {
        no: 6,
        name: "num_files",
        kind: "scalar",
        T: 5
      }]),
      Qf = Uu.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "terminal_metadata",
        kind: "message",
        T: th,
        opt: !0
      }], {
        localName: "LsDirectoryTreeNode_File"
      }),
      eh = Uu.makeMessageType("agent.v1.LsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      nh = Uu.makeMessageType("agent.v1.LsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      ah = Uu.makeMessageType("agent.v1.LsTimeout", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: Xf
      }]),
      th = Uu.makeMessageType("agent.v1.TerminalMetadata", () => [{
        no: 1,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "last_commands",
        kind: "message",
        T: sh,
        repeated: !0
      }, {
        no: 3,
        name: "last_modified_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "current_command",
        kind: "message",
        T: sh,
        opt: !0
      }]),
      sh = Uu.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "timestamp_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "duration_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }], {
        localName: "TerminalMetadata_Command"
      });