const Ui = Da.makeMessageType("agent.v1.AiAttributionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: xi,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Bi,
      oneof: "result"
    }]),
    xi = Da.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
      no: 1,
      name: "attribution_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: Cr,
      opt: !0
    }]),
    Bi = Da.makeMessageType("agent.v1.AiAttributionError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Gi = Da.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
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
    qi = Da.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }]),
    Yi = Da.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }]),
    Vi = Da.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: gm,
      repeated: !0
    }]),
    Ji = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }]),
    Ki = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "ready",
      kind: "message",
      T: ji,
      oneof: "item"
    }, {
      no: 3,
      name: "register",
      kind: "message",
      T: Hi,
      oneof: "item"
    }, {
      no: 4,
      name: "choose",
      kind: "message",
      T: Wi,
      oneof: "item"
    }, {
      no: 5,
      name: "summarize",
      kind: "message",
      T: Xi,
      oneof: "item"
    }, {
      no: 6,
      name: "error",
      kind: "message",
      T: $i,
      oneof: "item"
    }]),
    ji = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: Ji
    }], {
      localName: "ListenExperimentalIndexResponse_ReadyItem"
    }),
    Hi = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: Qi
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: zi
    }, {
      no: 3,
      name: "req_uuid",
      kind: "scalar",
      T: 9
    }], {
      localName: "ListenExperimentalIndexResponse_RegisterItem"
    }),
    Wi = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: rm
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: sm
    }, {
      no: 3,
      name: "req_uuid",
      kind: "scalar",
      T: 9
    }], {
      localName: "ListenExperimentalIndexResponse_ChooseItem"
    }),
    Xi = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: Tm
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: cm
    }, {
      no: 3,
      name: "req_uuid",
      kind: "scalar",
      T: 9
    }], {
      localName: "ListenExperimentalIndexResponse_SummarizeItem"
    }),
    $i = Da.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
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
      T: zi,
      oneof: "request"
    }, {
      no: 4,
      name: "choose",
      kind: "message",
      T: sm,
      oneof: "request"
    }, {
      no: 5,
      name: "summarize",
      kind: "message",
      T: cm,
      oneof: "request"
    }, {
      no: 6,
      name: "req_uuid",
      kind: "scalar",
      T: 9
    }], {
      localName: "ListenExperimentalIndexResponse_ErrorItem"
    }),
    zi = Da.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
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
      T: Em
    }, {
      no: 4,
      name: "content",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Qi = Da.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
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
      T: vm,
      repeated: !0
    }, {
      no: 4,
      name: "file_data",
      kind: "message",
      T: gm
    }]),
    Zi = Da.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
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
      T: hm,
      repeated: !0
    }]),
    em = Da.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []),
    nm = Da.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }]),
    am = Da.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []),
    sm = Da.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
      no: 1,
      name: "index_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: om,
      oneof: "request"
    }, {
      no: 3,
      name: "node",
      kind: "message",
      T: tm,
      oneof: "request"
    }, {
      no: 4,
      name: "recompute",
      kind: "scalar",
      T: 8
    }]),
    om = Da.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
      no: 1,
      name: "file_id",
      kind: "scalar",
      T: 9
    }], {
      localName: "ChooseCodeReferencesRequest_FileRequest"
    }),
    tm = Da.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9
    }], {
      localName: "ChooseCodeReferencesRequest_NodeRequest"
    }),
    rm = Da.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
      no: 1,
      name: "file",
      kind: "message",
      T: mm,
      oneof: "response"
    }, {
      no: 2,
      name: "node",
      kind: "message",
      T: im,
      oneof: "response"
    }]),
    im = Da.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "actions",
      kind: "message",
      T: Om,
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
    mm = Da.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
      no: 1,
      name: "file_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "node_responses",
      kind: "message",
      T: im,
      repeated: !0
    }], {
      localName: "ChooseCodeReferencesResponse_FileResponse"
    }),
    lm = Da.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
      no: 1,
      name: "node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "references",
      kind: "message",
      T: Sm,
      repeated: !0
    }]),
    dm = Da.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
      no: 1,
      name: "dependencies",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    cm = Da.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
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
    Tm = Da.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: pm,
      oneof: "response"
    }, {
      no: 2,
      name: "dependency",
      kind: "message",
      T: um,
      oneof: "response"
    }, {
      no: 3,
      name: "node_id",
      kind: "scalar",
      T: 9
    }]),
    pm = Da.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }], {
      localName: "SummarizeWithReferencesResponse_Success"
    }),
    um = Da.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
      no: 2,
      name: "nodes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "SummarizeWithReferencesResponse_Dependency"
    }),
    _m = Da.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
      no: 1,
      name: "req_uuid",
      kind: "scalar",
      T: 9
    }]),
    km = Da.makeMessageType("aiserver.v1.ReflectionData", () => [{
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
    gm = Da.makeMessageType("aiserver.v1.IndexFileData", () => [{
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
      T: fm,
      repeated: !0
    }]),
    fm = Da.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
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
    Em = Da.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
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
      T: Em,
      repeated: !0
    }, {
      no: 5,
      name: "node_snippets",
      kind: "message",
      T: Rm
    }]),
    vm = Da.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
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
      T: Om
    }]),
    hm = Da.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: vm
    }, {
      no: 2,
      name: "resolved_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    ym = Da.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
      no: 1,
      name: "file_code_snippets",
      kind: "message",
      T: Rm
    }]),
    Nm = Da.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
      no: 1,
      name: "paths",
      kind: "message",
      T: Om,
      repeated: !0
    }]),
    Sm = Da.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
      no: 1,
      name: "action",
      kind: "message",
      T: Om
    }, {
      no: 2,
      name: "references",
      kind: "message",
      T: Im,
      repeated: !0
    }]),
    Im = Da.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
      no: 1,
      name: "range",
      kind: "message",
      T: gt
    }, {
      no: 2,
      name: "reference",
      kind: "message",
      T: Rm
    }]),
    Rm = Da.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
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
      T: Cm,
      repeated: !0
    }]),
    Cm = Da.makeMessageType("aiserver.v1.CodeSnippet", () => [{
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
    Om = Da.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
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
      T: Da.getEnumType(Mm)
    }, {
      no: 6,
      name: "symbol",
      kind: "scalar",
      T: 9
    }]),
    Mm = Da.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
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
  const bm = Da.makeEnum("aiserver.v1.RerankerAlgorithm", [{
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
    Dm = Da.makeEnum("aiserver.v1.DatabaseProvider", [{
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
    Pm = Da.makeEnum("aiserver.v1.RechunkerChoice", [{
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
    Am = Da.makeMessageType("aiserver.v1.CodeResult", () => [{
      no: 1,
      name: "code_block",
      kind: "message",
      T: Rt
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }]),
    wm = Da.makeMessageType("aiserver.v1.FileResult", () => [{
      no: 1,
      name: "file",
      kind: "message",
      T: bt
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }]),
    Fm = Da.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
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
      T: Da.getEnumType(tt),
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
      T: Da.getEnumType(Dm),
      opt: !0
    }]),
    Lm = Da.makeMessageType("aiserver.v1.NodeResult", () => [{
      no: 1,
      name: "node",
      kind: "message",
      T: fm
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: bt
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2
    }]),
    Um = Da.makeMessageType("aiserver.v1.ReflectionResult", () => [{
      no: 1,
      name: "reflection",
      kind: "message",
      T: km
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }]),
    xm = Da.makeMessageType("aiserver.v1.SearchRepositoryDeepContextResponse", () => [{
      no: 1,
      name: "top_nodes",
      kind: "message",
      T: Lm,
      repeated: !0
    }, {
      no: 2,
      name: "reflections",
      kind: "message",
      T: Um,
      repeated: !0
    }, {
      no: 3,
      name: "index_id",
      kind: "scalar",
      T: 9
    }]);
  const Bm = Da.makeEnum("agent.v1.CustomSubagentPermissionMode", [{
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
    Gm = Da.makeEnum("agent.v1.SubagentExecutionEnvironment", [{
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
    qm = Da.makeEnum("agent.v1.SubagentBackgroundReason", [{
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
    Ym = Da.makeEnum("agent.v1.TaskMode", [{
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
    Vm = Da.makeMessageType("agent.v1.CustomSubagent", () => [{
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
      T: Da.getEnumType(Bm)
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
    Jm = Da.makeMessageType("agent.v1.LsArgs", () => [{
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
      T: yr,
      opt: !0
    }, {
      no: 5,
      name: "timeout_ms",
      kind: "scalar",
      T: 13,
      opt: !0
    }]),
    Km = Da.makeMessageType("agent.v1.LsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: jm,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Xm,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: $m,
      oneof: "result"
    }, {
      no: 4,
      name: "timeout",
      kind: "message",
      T: zm,
      oneof: "result"
    }]),
    jm = Da.makeMessageType("agent.v1.LsSuccess", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: Hm
    }]),
    Hm = Da.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "children_dirs",
      kind: "message",
      T: Hm,
      repeated: !0
    }, {
      no: 3,
      name: "children_files",
      kind: "message",
      T: Wm,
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
    Wm = Da.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "terminal_metadata",
      kind: "message",
      T: Qm,
      opt: !0
    }], {
      localName: "LsDirectoryTreeNode_File"
    }),
    Xm = Da.makeMessageType("agent.v1.LsError", () => [{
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
    $m = Da.makeMessageType("agent.v1.LsRejected", () => [{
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
    zm = Da.makeMessageType("agent.v1.LsTimeout", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: Hm
    }]),
    Qm = Da.makeMessageType("agent.v1.TerminalMetadata", () => [{
      no: 1,
      name: "cwd",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "last_commands",
      kind: "message",
      T: Zm,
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
      T: Zm,
      opt: !0
    }]),
    Zm = Da.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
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
  const el = Da.makeEnum("agent.v1.MouseButton", [{
      no: 0,
      name: "MOUSE_BUTTON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MOUSE_BUTTON_LEFT",
      localName: "LEFT"
    }, {
      no: 2,
      name: "MOUSE_BUTTON_RIGHT",
      localName: "RIGHT"
    }, {
      no: 3,
      name: "MOUSE_BUTTON_MIDDLE",
      localName: "MIDDLE"
    }, {
      no: 4,
      name: "MOUSE_BUTTON_BACK",
      localName: "BACK"
    }, {
      no: 5,
      name: "MOUSE_BUTTON_FORWARD",
      localName: "FORWARD"
    }]),
    nl = Da.makeEnum("agent.v1.ScrollDirection", [{
      no: 0,
      name: "SCROLL_DIRECTION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCROLL_DIRECTION_UP",
      localName: "UP"
    }, {
      no: 2,
      name: "SCROLL_DIRECTION_DOWN",
      localName: "DOWN"
    }, {
      no: 3,
      name: "SCROLL_DIRECTION_LEFT",
      localName: "LEFT"
    }, {
      no: 4,
      name: "SCROLL_DIRECTION_RIGHT",
      localName: "RIGHT"
    }]),
    al = Da.makeEnum("agent.v1.KeyStroke", [{
      no: 0,
      name: "KEY_STROKE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KEY_STROKE_TAP",
      localName: "TAP"
    }, {
      no: 2,
      name: "KEY_STROKE_DOWN",
      localName: "DOWN"
    }, {
      no: 3,
      name: "KEY_STROKE_UP",
      localName: "UP"
    }]),
    sl = Da.makeEnum("agent.v1.ComputerUseDriver", [{
      no: 0,
      name: "COMPUTER_USE_DRIVER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "COMPUTER_USE_DRIVER_XDOTOOL",
      localName: "XDOTOOL"
    }, {
      no: 2,
      name: "COMPUTER_USE_DRIVER_NATIVE_X11",
      localName: "NATIVE_X11"
    }]),
    ol = Da.makeMessageType("agent.v1.Coordinate", () => [{
      no: 1,
      name: "x",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "y",
      kind: "scalar",
      T: 5
    }]),
    tl = Da.makeMessageType("agent.v1.ComputerUseArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "actions",
      kind: "message",
      T: il,
      repeated: !0
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "bind_unmapped_characters",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "desktop_lease_actor_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "screenshot_settle_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 10,
      name: "native_x11_driver",
      kind: "message",
      T: rl,
      opt: !0
    }]),
    rl = Da.makeMessageType("agent.v1.NativeX11Driver", () => [{
      no: 1,
      name: "typing_delay_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "allow_fallback",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    il = Da.makeMessageType("agent.v1.ComputerUseAction", () => [{
      no: 1,
      name: "mouse_move",
      kind: "message",
      T: ml,
      oneof: "action"
    }, {
      no: 2,
      name: "click",
      kind: "message",
      T: ll,
      oneof: "action"
    }, {
      no: 3,
      name: "mouse_down",
      kind: "message",
      T: dl,
      oneof: "action"
    }, {
      no: 4,
      name: "mouse_up",
      kind: "message",
      T: cl,
      oneof: "action"
    }, {
      no: 5,
      name: "drag",
      kind: "message",
      T: Tl,
      oneof: "action"
    }, {
      no: 6,
      name: "scroll",
      kind: "message",
      T: pl,
      oneof: "action"
    }, {
      no: 7,
      name: "type",
      kind: "message",
      T: ul,
      oneof: "action"
    }, {
      no: 8,
      name: "key",
      kind: "message",
      T: _l,
      oneof: "action"
    }, {
      no: 9,
      name: "wait",
      kind: "message",
      T: kl,
      oneof: "action"
    }, {
      no: 10,
      name: "screenshot",
      kind: "message",
      T: gl,
      oneof: "action"
    }, {
      no: 11,
      name: "cursor_position",
      kind: "message",
      T: fl,
      oneof: "action"
    }]),
    ml = Da.makeMessageType("agent.v1.MouseMoveAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: ol
    }]),
    ll = Da.makeMessageType("agent.v1.ClickAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: ol,
      opt: !0
    }, {
      no: 2,
      name: "button",
      kind: "enum",
      T: Da.getEnumType(el)
    }, {
      no: 3,
      name: "count",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    dl = Da.makeMessageType("agent.v1.MouseDownAction", () => [{
      no: 1,
      name: "button",
      kind: "enum",
      T: Da.getEnumType(el)
    }]),
    cl = Da.makeMessageType("agent.v1.MouseUpAction", () => [{
      no: 1,
      name: "button",
      kind: "enum",
      T: Da.getEnumType(el)
    }]),
    Tl = Da.makeMessageType("agent.v1.DragAction", () => [{
      no: 1,
      name: "path",
      kind: "message",
      T: ol,
      repeated: !0
    }, {
      no: 2,
      name: "button",
      kind: "enum",
      T: Da.getEnumType(el)
    }, {
      no: 3,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    pl = Da.makeMessageType("agent.v1.ScrollAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: ol,
      opt: !0
    }, {
      no: 2,
      name: "direction",
      kind: "enum",
      T: Da.getEnumType(nl)
    }, {
      no: 3,
      name: "amount",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ul = Da.makeMessageType("agent.v1.TypeAction", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    _l = Da.makeMessageType("agent.v1.KeyAction", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hold_duration_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "stroke",
      kind: "enum",
      T: Da.getEnumType(al)
    }]),
    kl = Da.makeMessageType("agent.v1.WaitAction", () => [{
      no: 1,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }]),
    gl = Da.makeMessageType("agent.v1.ScreenshotAction", []),
    fl = Da.makeMessageType("agent.v1.CursorPositionAction", []),
    El = Da.makeMessageType("agent.v1.ComputerUseResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: vl,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: hl,
      oneof: "result"
    }]),
    vl = Da.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
      no: 1,
      name: "action_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "screenshot",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "log",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "screenshot_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "cursor_position",
      kind: "message",
      T: ol,
      opt: !0
    }, {
      no: 7,
      name: "settle_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "driver",
      kind: "enum",
      T: Da.getEnumType(sl),
      opt: !0
    }]),
    hl = Da.makeMessageType("agent.v1.ComputerUseError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "action_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "log",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "screenshot",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "screenshot_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "driver",
      kind: "enum",
      T: Da.getEnumType(sl),
      opt: !0
    }]);
  const yl = Da.makeEnum("agent.v1.BugfixVerdict", [{
      no: 0,
      name: "BUGFIX_VERDICT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BUGFIX_VERDICT_FIXED",
      localName: "FIXED"
    }, {
      no: 2,
      name: "BUGFIX_VERDICT_FALSE_POSITIVE",
      localName: "FALSE_POSITIVE"
    }, {
      no: 3,
      name: "BUGFIX_VERDICT_COULD_NOT_FIX",
      localName: "COULD_NOT_FIX"
    }, {
      no: 4,
      name: "BUGFIX_VERDICT_RESOLVED_BY_OTHER_FIX",
      localName: "RESOLVED_BY_OTHER_FIX"
    }]),
    Nl = Da.makeMessageType("agent.v1.BugfixResultItem", () => [{
      no: 1,
      name: "bug_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "bug_title",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "verdict",
      kind: "enum",
      T: Da.getEnumType(yl)
    }, {
      no: 4,
      name: "explanation",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "severity",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Sl = Da.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Nl,
      repeated: !0
    }]),
    Il = Da.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]);