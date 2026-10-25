var ybe = t.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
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
  Cbe = t.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  Ibe = t.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  Abe = t.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: pH,
    repeated: !0
  }]),
  dH = t.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  Nbe = t.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ready",
    kind: "message",
    T: Mbe,
    oneof: "item"
  }, {
    no: 3,
    name: "register",
    kind: "message",
    T: Obe,
    oneof: "item"
  }, {
    no: 4,
    name: "choose",
    kind: "message",
    T: Pbe,
    oneof: "item"
  }, {
    no: 5,
    name: "summarize",
    kind: "message",
    T: bbe,
    oneof: "item"
  }, {
    no: 6,
    name: "error",
    kind: "message",
    T: Dbe,
    oneof: "item"
  }]),
  Mbe = t.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: dH
  }], {
    localName: "ListenExperimentalIndexResponse_ReadyItem"
  }),
  Obe = t.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: Ube
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: Cb
  }, {
    no: 3,
    name: "req_uuid",
    kind: "scalar",
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_RegisterItem"
  }),
  Pbe = t.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: qbe
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: Ib
  }, {
    no: 3,
    name: "req_uuid",
    kind: "scalar",
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_ChooseItem"
  }),
  bbe = t.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: Kbe
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: Ab
  }, {
    no: 3,
    name: "req_uuid",
    kind: "scalar",
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_SummarizeItem"
  }),
  Dbe = t.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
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
    T: Cb,
    oneof: "request"
  }, {
    no: 4,
    name: "choose",
    kind: "message",
    T: Ib,
    oneof: "request"
  }, {
    no: 5,
    name: "summarize",
    kind: "message",
    T: Ab,
    oneof: "request"
  }, {
    no: 6,
    name: "req_uuid",
    kind: "scalar",
    T: 9
  }], {
    localName: "ListenExperimentalIndexResponse_ErrorItem"
  }),
  Cb = t.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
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
    T: TH
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Ube = t.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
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
    T: gH,
    repeated: !0
  }, {
    no: 4,
    name: "file_data",
    kind: "message",
    T: pH
  }]),
  wbe = t.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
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
    T: jbe,
    repeated: !0
  }]),
  Lbe = t.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []),
  Gbe = t.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  xbe = t.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []),
  Ib = t.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
    no: 1,
    name: "index_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file",
    kind: "message",
    T: Bbe,
    oneof: "request"
  }, {
    no: 3,
    name: "node",
    kind: "message",
    T: Fbe,
    oneof: "request"
  }, {
    no: 4,
    name: "recompute",
    kind: "scalar",
    T: 8
  }]),
  Bbe = t.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
    no: 1,
    name: "file_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChooseCodeReferencesRequest_FileRequest"
  }),
  Fbe = t.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChooseCodeReferencesRequest_NodeRequest"
  }),
  qbe = t.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: Hbe,
    oneof: "response"
  }, {
    no: 2,
    name: "node",
    kind: "message",
    T: uH,
    oneof: "response"
  }]),
  uH = t.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actions",
    kind: "message",
    T: SS,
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
  Hbe = t.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
    no: 1,
    name: "file_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "node_responses",
    kind: "message",
    T: uH,
    repeated: !0
  }], {
    localName: "ChooseCodeReferencesResponse_FileResponse"
  }),
  Vbe = t.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "references",
    kind: "message",
    T: Qbe,
    repeated: !0
  }]),
  Wbe = t.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
    no: 1,
    name: "dependencies",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Ab = t.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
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
  Kbe = t.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: $be,
    oneof: "response"
  }, {
    no: 2,
    name: "dependency",
    kind: "message",
    T: zbe,
    oneof: "response"
  }, {
    no: 3,
    name: "node_id",
    kind: "scalar",
    T: 9
  }]),
  $be = t.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }], {
    localName: "SummarizeWithReferencesResponse_Success"
  }),
  zbe = t.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
    no: 2,
    name: "nodes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "SummarizeWithReferencesResponse_Dependency"
  }),
  Nb = t.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
    no: 1,
    name: "req_uuid",
    kind: "scalar",
    T: 9
  }]),
  Ybe = t.makeMessageType("aiserver.v1.ReflectionData", () => [{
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
  pH = t.makeMessageType("aiserver.v1.IndexFileData", () => [{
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
    T: _H,
    repeated: !0
  }]),
  _H = t.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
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
  TH = t.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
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
    T: TH,
    repeated: !0
  }, {
    no: 5,
    name: "node_snippets",
    kind: "message",
    T: Mb
  }]),
  gH = t.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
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
    T: SS
  }]),
  jbe = t.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: gH
  }, {
    no: 2,
    name: "resolved_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Xbe = t.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
    no: 1,
    name: "file_code_snippets",
    kind: "message",
    T: Mb
  }]),
  Jbe = t.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "message",
    T: SS,
    repeated: !0
  }]),
  Qbe = t.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
    no: 1,
    name: "action",
    kind: "message",
    T: SS
  }, {
    no: 2,
    name: "references",
    kind: "message",
    T: Zbe,
    repeated: !0
  }]),
  Zbe = t.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
    no: 1,
    name: "range",
    kind: "message",
    T: Ot
  }, {
    no: 2,
    name: "reference",
    kind: "message",
    T: Mb
  }]),
  Mb = t.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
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
    T: eDe,
    repeated: !0
  }]),
  eDe = t.makeMessageType("aiserver.v1.CodeSnippet", () => [{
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
  SS = t.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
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
    T: t.getEnumType(nDe)
  }, {
    no: 6,
    name: "symbol",
    kind: "scalar",
    T: 9
  }]),
  nDe = t.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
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
  }]),
  aDe = t.makeEnum("aiserver.v1.ChunkingStrategy", [{
    no: 0,
    name: "CHUNKING_STRATEGY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHUNKING_STRATEGY_DEFAULT",
    localName: "DEFAULT"
  }]),
  kH = t.makeEnum("aiserver.v1.SimilarityMetricType", [{
    no: 0,
    name: "SIMILARITY_METRIC_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SIMILARITY_METRIC_TYPE_SIMHASH",
    localName: "SIMHASH"
  }]),
  vH = t.makeEnum("aiserver.v1.PathKeyHashType", [{
    no: 0,
    name: "PATH_KEY_HASH_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PATH_KEY_HASH_TYPE_SHA256",
    localName: "SHA256"
  }]),
  tDe = t.makeEnum("aiserver.v1.RerankerAlgorithm", [{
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
  rDe = t.makeEnum("aiserver.v1.DatabaseProvider", [{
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
  sDe = t.makeEnum("aiserver.v1.RechunkerChoice", [{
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
  oDe = t.makeMessageType("aiserver.v1.GetHighLevelFolderDescriptionRequest", () => [{
    no: 1,
    name: "readmes",
    kind: "message",
    T: iDe,
    repeated: !0
  }, {
    no: 2,
    name: "top_level_relative_workspace_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "workspace_root_path",
    kind: "scalar",
    T: 9
  }]),
  iDe = t.makeMessageType("aiserver.v1.GetHighLevelFolderDescriptionRequest.Readme", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetHighLevelFolderDescriptionRequest_Readme"
  }),
  lDe = t.makeMessageType("aiserver.v1.GetHighLevelFolderDescriptionResponse", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  mDe = t.makeMessageType("aiserver.v1.EnsureIndexCreatedRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }]),
  cDe = t.makeMessageType("aiserver.v1.EnsureIndexCreatedResponse", []),
  ms = t.makeMessageType("aiserver.v1.PartialPathItem", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hash_of_node",
    kind: "scalar",
    T: 9
  }]),
  dDe = t.makeMessageType("aiserver.v1.FastRepoInitHandshakeRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "root_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "potential_legacy_repo_name",
    kind: "scalar",
    T: 9
  }]),
  uDe = t.makeMessageType("aiserver.v1.FastRepoInitHandshakeResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(pDe)
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }]),
  pDe = t.makeEnum("aiserver.v1.FastRepoInitHandshakeResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_UP_TO_DATE",
    localName: "UP_TO_DATE"
  }, {
    no: 2,
    name: "STATUS_OUT_OF_SYNC",
    localName: "OUT_OF_SYNC"
  }, {
    no: 3,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 4,
    name: "STATUS_EMPTY",
    localName: "EMPTY"
  }]),
  hH = t.makeMessageType("aiserver.v1.LocalCodebaseFileInfo", () => [{
    no: 1,
    name: "encrypted_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "children",
    kind: "message",
    T: hH,
    repeated: !0
  }, {
    no: 4,
    name: "separator",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  _De = t.makeMessageType("aiserver.v1.FastRepoInitHandshakeV2Request", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "root_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "similarity_metric_type",
    kind: "enum",
    T: t.getEnumType(kH)
  }, {
    no: 4,
    name: "similarity_metric",
    kind: "scalar",
    T: 2,
    repeated: !0
  }, {
    no: 5,
    name: "path_key_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "path_key_hash_type",
    kind: "enum",
    T: t.getEnumType(vH)
  }, {
    no: 7,
    name: "do_copy",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "path_key",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "local_codebase_root_info",
    kind: "message",
    T: hH
  }, {
    no: 10,
    name: "return_after_background_copy_started",
    kind: "scalar",
    T: 8
  }]),
  TDe = t.makeMessageType("aiserver.v1.QueryOnlyRepositoryInfo", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "query_only_repo_access",
    kind: "message",
    T: lT
  }]),
  gDe = t.makeMessageType("aiserver.v1.RepositoryCodebaseInfo", () => [{
    no: 1,
    name: "codebase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(kDe)
  }, {
    no: 3,
    name: "query_only_similar_repo",
    kind: "message",
    T: TDe
  }, {
    no: 4,
    name: "copy_task_handle",
    kind: "scalar",
    T: 9
  }]),
  kDe = t.makeEnum("aiserver.v1.RepositoryCodebaseInfo.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_UP_TO_DATE",
    localName: "UP_TO_DATE"
  }, {
    no: 2,
    name: "STATUS_OUT_OF_SYNC",
    localName: "OUT_OF_SYNC"
  }, {
    no: 3,
    name: "STATUS_EMPTY",
    localName: "EMPTY"
  }, {
    no: 4,
    name: "STATUS_EMPTY_WITH_COPY_AVAILABLE",
    localName: "EMPTY_WITH_COPY_AVAILABLE"
  }, {
    no: 5,
    name: "STATUS_COPY_IN_PROGRESS",
    localName: "COPY_IN_PROGRESS"
  }]),
  vDe = t.makeMessageType("aiserver.v1.FastRepoInitHandshakeV2Response", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(hDe)
  }, {
    no: 2,
    name: "codebases",
    kind: "message",
    T: gDe,
    repeated: !0
  }]),
  hDe = t.makeEnum("aiserver.v1.FastRepoInitHandshakeV2Response.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 2,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }]),
  fDe = t.makeMessageType("aiserver.v1.RepositoryCodebaseSyncStatus", () => [{
    no: 1,
    name: "codebase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(EDe)
  }, {
    no: 3,
    name: "similarity_metric_type",
    kind: "enum",
    T: t.getEnumType(kH)
  }, {
    no: 4,
    name: "similarity_metric",
    kind: "scalar",
    T: 2,
    repeated: !0
  }, {
    no: 5,
    name: "path_key_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "path_key_hash_type",
    kind: "enum",
    T: t.getEnumType(vH)
  }, {
    no: 7,
    name: "failed_upload_count",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "failed_delete_count",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "total_upload_count",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "total_delete_count",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "failed_subtree_count",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "total_subtree_count",
    kind: "scalar",
    T: 5
  }, {
    no: 13,
    name: "hit_iteration_limit",
    kind: "scalar",
    T: 8
  }]),
  EDe = t.makeEnum("aiserver.v1.RepositoryCodebaseSyncStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }]),
  RDe = t.makeMessageType("aiserver.v1.FastRepoSyncCompleteRequest", () => [{
    no: 1,
    name: "codebases",
    kind: "message",
    T: fDe,
    repeated: !0
  }]),
  SDe = t.makeMessageType("aiserver.v1.FastRepoSyncCompleteResponse", []),
  yDe = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "local_partial_path",
    kind: "message",
    T: ms
  }]),
  CDe = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeResponse", () => [{
    no: 1,
    name: "match",
    kind: "scalar",
    T: 8,
    oneof: "result"
  }, {
    no: 2,
    name: "mismatch",
    kind: "message",
    T: IDe,
    oneof: "result"
  }]),
  IDe = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeResponse.Mismatch", () => [{
    no: 1,
    name: "children",
    kind: "message",
    T: ms,
    repeated: !0
  }], {
    localName: "SyncMerkleSubtreeResponse_Mismatch"
  }),
  fH = t.makeMessageType("aiserver.v1.ClientRepositoryInfo", () => [{
    no: 1,
    name: "orthogonal_transform_seed",
    kind: "scalar",
    T: 1
  }]),
  ADe = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Request", () => [{
    no: 1,
    name: "client_repository_info",
    kind: "message",
    T: fH
  }, {
    no: 2,
    name: "codebase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "local_partial_path",
    kind: "message",
    T: ms
  }, {
    no: 4,
    name: "local_partial_paths",
    kind: "message",
    T: ms,
    repeated: !0
  }]),
  NDe = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response", () => [{
    no: 1,
    name: "match",
    kind: "scalar",
    T: 8,
    oneof: "result"
  }, {
    no: 2,
    name: "mismatch",
    kind: "message",
    T: EH,
    oneof: "result"
  }, {
    no: 3,
    name: "results",
    kind: "message",
    T: MDe,
    repeated: !0
  }]),
  EH = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response.Mismatch", () => [{
    no: 1,
    name: "children",
    kind: "message",
    T: ms,
    repeated: !0
  }], {
    localName: "SyncMerkleSubtreeV2Response_Mismatch"
  }),
  MDe = t.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response.PartialPathResult", () => [{
    no: 1,
    name: "match",
    kind: "scalar",
    T: 8,
    oneof: "result"
  }, {
    no: 2,
    name: "mismatch",
    kind: "message",
    T: EH,
    oneof: "result"
  }, {
    no: 3,
    name: "response_size_limit_exceeded",
    kind: "scalar",
    T: 8,
    oneof: "result"
  }], {
    localName: "SyncMerkleSubtreeV2Response_PartialPathResult"
  }),
  ODe = t.makeMessageType("aiserver.v1.FastUpdateFileRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "directory",
    kind: "message",
    T: ms,
    oneof: "partial_path"
  }, {
    no: 3,
    name: "local_file",
    kind: "message",
    T: bDe,
    oneof: "partial_path"
  }, {
    no: 4,
    name: "ancestor_spline",
    kind: "message",
    T: ms,
    repeated: !0
  }, {
    no: 5,
    name: "update_type",
    kind: "enum",
    T: t.getEnumType(PDe)
  }]),
  PDe = t.makeEnum("aiserver.v1.FastUpdateFileRequest.UpdateType", [{
    no: 0,
    name: "UPDATE_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UPDATE_TYPE_ADD",
    localName: "ADD"
  }, {
    no: 2,
    name: "UPDATE_TYPE_DELETE",
    localName: "DELETE"
  }, {
    no: 3,
    name: "UPDATE_TYPE_MODIFY",
    localName: "MODIFY"
  }]),
  bDe = t.makeMessageType("aiserver.v1.FastUpdateFileRequest.LocalFile", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: ls
  }, {
    no: 2,
    name: "hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "unencrypted_relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "FastUpdateFileRequest_LocalFile"
  }),
  DDe = t.makeMessageType("aiserver.v1.FastUpdateFileResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(UDe)
  }]),
  UDe = t.makeEnum("aiserver.v1.FastUpdateFileResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 3,
    name: "STATUS_EXPECTED_FAILURE",
    localName: "EXPECTED_FAILURE"
  }]),
  wDe = t.makeMessageType("aiserver.v1.FastUpdateFileV2Request", () => [{
    no: 1,
    name: "client_repository_info",
    kind: "message",
    T: fH
  }, {
    no: 2,
    name: "codebase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "directory",
    kind: "message",
    T: ms,
    oneof: "partial_path"
  }, {
    no: 4,
    name: "local_file",
    kind: "message",
    T: SH,
    oneof: "partial_path"
  }, {
    no: 5,
    name: "ancestor_spline",
    kind: "message",
    T: ms,
    repeated: !0
  }, {
    no: 6,
    name: "update_type",
    kind: "enum",
    T: t.getEnumType(RH)
  }, {
    no: 7,
    name: "file_updates",
    kind: "message",
    T: LDe,
    repeated: !0
  }]),
  RH = t.makeEnum("aiserver.v1.FastUpdateFileV2Request.UpdateType", [{
    no: 0,
    name: "UPDATE_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UPDATE_TYPE_ADD",
    localName: "ADD"
  }, {
    no: 2,
    name: "UPDATE_TYPE_DELETE",
    localName: "DELETE"
  }, {
    no: 3,
    name: "UPDATE_TYPE_MODIFY",
    localName: "MODIFY"
  }, {
    no: 4,
    name: "UPDATE_TYPE_BATCH",
    localName: "BATCH"
  }]),
  SH = t.makeMessageType("aiserver.v1.FastUpdateFileV2Request.LocalFile", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: ls
  }, {
    no: 2,
    name: "hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "unencrypted_relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "FastUpdateFileV2Request_LocalFile"
  }),
  LDe = t.makeMessageType("aiserver.v1.FastUpdateFileV2Request.FileUpdate", () => [{
    no: 1,
    name: "directory",
    kind: "message",
    T: ms,
    oneof: "partial_path"
  }, {
    no: 2,
    name: "local_file",
    kind: "message",
    T: SH,
    oneof: "partial_path"
  }, {
    no: 3,
    name: "ancestor_spline",
    kind: "message",
    T: ms,
    repeated: !0
  }, {
    no: 4,
    name: "update_type",
    kind: "enum",
    T: t.getEnumType(RH)
  }], {
    localName: "FastUpdateFileV2Request_FileUpdate"
  }),
  GDe = t.makeMessageType("aiserver.v1.FastUpdateFileV2Response", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(xDe)
  }]),
  xDe = t.makeEnum("aiserver.v1.FastUpdateFileV2Response.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 3,
    name: "STATUS_EXPECTED_FAILURE",
    localName: "EXPECTED_FAILURE"
  }]),
  BDe = t.makeMessageType("aiserver.v1.GetUploadLimitsRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En,
    opt: !0
  }]),
  FDe = t.makeMessageType("aiserver.v1.GetUploadLimitsResponse", () => [{
    no: 1,
    name: "soft_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "hard_limit",
    kind: "scalar",
    T: 5
  }]),
  qDe = t.makeMessageType("aiserver.v1.GetNumFilesToSendRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }]),
  HDe = t.makeMessageType("aiserver.v1.GetNumFilesToSendResponse", () => [{
    no: 1,
    name: "num_files",
    kind: "scalar",
    T: 5
  }]),
  VDe = t.makeMessageType("aiserver.v1.GetAvailableChunkingStrategiesRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }]),
  WDe = t.makeMessageType("aiserver.v1.GetAvailableChunkingStrategiesResponse", () => [{
    no: 1,
    name: "chunking_strategies",
    kind: "enum",
    T: t.getEnumType(aDe),
    repeated: !0
  }]),
  KDe = t.makeMessageType("aiserver.v1.GetEmbeddingsRequest", () => [{
    no: 1,
    name: "texts",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  $De = t.makeMessageType("aiserver.v1.GetEmbeddingsResponse", () => [{
    no: 2,
    name: "embeddings",
    kind: "message",
    T: zDe,
    repeated: !0
  }]),
  zDe = t.makeMessageType("aiserver.v1.GetEmbeddingsResponse.Embedding", () => [{
    no: 1,
    name: "embedding",
    kind: "scalar",
    T: 2,
    repeated: !0
  }], {
    localName: "GetEmbeddingsResponse_Embedding"
  }),
  YDe = t.makeMessageType("aiserver.v1.RemoveRepositoryRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }]),
  jDe = t.makeMessageType("aiserver.v1.RemoveRepositoryResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(XDe)
  }]),
  XDe = t.makeEnum("aiserver.v1.RemoveRepositoryResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "STATUS_NOT_AUTHORIZED",
    localName: "NOT_AUTHORIZED"
  }, {
    no: 3,
    name: "STATUS_STARTED",
    localName: "STARTED"
  }, {
    no: 4,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }]),
  yH = t.makeMessageType("aiserver.v1.SearchRepositoryRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 3,
    name: "top_k",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 5,
    name: "rerank",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "context_cache_request",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "glob_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "not_glob_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "race_n_requests",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "query_only_repo_access",
    kind: "message",
    T: lT
  }]),
  lT = t.makeMessageType("aiserver.v1.QueryOnlyRepoAccess", () => [{
    no: 1,
    name: "owner_auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "user_repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "user_repo_name",
    kind: "scalar",
    T: 9
  }]),
  La = t.makeMessageType("aiserver.v1.CodeResult", () => [{
    no: 1,
    name: "code_block",
    kind: "message",
    T: Sa
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  JDe = t.makeMessageType("aiserver.v1.FileResult", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: ls
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  CH = t.makeMessageType("aiserver.v1.SearchRepositoryResponse", () => [{
    no: 1,
    name: "code_results",
    kind: "message",
    T: La,
    repeated: !0
  }]),
  IH = t.makeMessageType("aiserver.v1.SemSearchRequest", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: yH
  }]),
  AH = t.makeMessageType("aiserver.v1.CodeResultWithClassificationInfo", () => [{
    no: 1,
    name: "code_result",
    kind: "message",
    T: La
  }, {
    no: 2,
    name: "line_number_classification",
    kind: "message",
    T: QDe,
    opt: !0
  }]),
  QDe = t.makeMessageType("aiserver.v1.CodeResultWithClassificationInfo.LineNumberClassification", () => [{
    no: 1,
    name: "detailed_line",
    kind: "message",
    T: Tb
  }, {
    no: 2,
    name: "query_computed_for",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "matched_strings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "highlight_range",
    kind: "message",
    T: Ot
  }], {
    localName: "CodeResultWithClassificationInfo_LineNumberClassification"
  }),
  NH = t.makeMessageType("aiserver.v1.SemSearchResponse", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: CH
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: ZDe,
    opt: !0
  }, {
    no: 3,
    name: "code_results",
    kind: "message",
    T: AH,
    repeated: !0
  }]),
  ZDe = t.makeMessageType("aiserver.v1.SemSearchResponse.SemSearchMetadata", () => [{
    no: 1,
    name: "query_embedding_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "server_side_latency_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "embed_latency_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "knn_latency_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "SemSearchResponse_SemSearchMetadata"
  }),
  En = t.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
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
    T: t.getEnumType(dPe),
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
    T: t.getEnumType(rDe),
    opt: !0
  }]),
  e9e = t.makeMessageType("aiserver.v1.NodeResult", () => [{
    no: 1,
    name: "node",
    kind: "message",
    T: _H
  }, {
    no: 2,
    name: "file",
    kind: "message",
    T: ls
  }, {
    no: 3,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  n9e = t.makeMessageType("aiserver.v1.ReflectionResult", () => [{
    no: 1,
    name: "reflection",
    kind: "message",
    T: Ybe
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  a9e = t.makeMessageType("aiserver.v1.SearchRepositoryDeepContextResponse", () => [{
    no: 1,
    name: "top_nodes",
    kind: "message",
    T: e9e,
    repeated: !0
  }, {
    no: 2,
    name: "reflections",
    kind: "message",
    T: n9e,
    repeated: !0
  }, {
    no: 3,
    name: "index_id",
    kind: "scalar",
    T: 9
  }]),
  t9e = t.makeMessageType("aiserver.v1.GetLineNumberClassificationsRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code_results",
    kind: "message",
    T: La,
    repeated: !0
  }]),
  r9e = t.makeMessageType("aiserver.v1.GetLineNumberClassificationsResponse", () => [{
    no: 1,
    name: "classified_result",
    kind: "message",
    T: AH
  }]),
  s9e = t.makeMessageType("aiserver.v1.GetCopyStatusRequest", () => [{
    no: 1,
    name: "codebase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "copy_task_handle",
    kind: "scalar",
    T: 9
  }]),
  o9e = t.makeMessageType("aiserver.v1.GetCopyStatusResponse", () => [{
    no: 1,
    name: "phase",
    kind: "enum",
    T: t.getEnumType(i9e)
  }, {
    no: 2,
    name: "percent_done",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "completed_status",
    kind: "enum",
    T: t.getEnumType(l9e),
    opt: !0
  }]),
  i9e = t.makeEnum("aiserver.v1.GetCopyStatusResponse.Phase", [{
    no: 0,
    name: "PHASE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PHASE_INITIALIZING",
    localName: "INITIALIZING"
  }, {
    no: 2,
    name: "PHASE_COPYING",
    localName: "COPYING"
  }, {
    no: 3,
    name: "PHASE_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 4,
    name: "PHASE_CREATING_SEARCH_FILTERS",
    localName: "CREATING_SEARCH_FILTERS"
  }, {
    no: 5,
    name: "PHASE_COPYING_SEARCH_STATE",
    localName: "COPYING_SEARCH_STATE"
  }, {
    no: 6,
    name: "PHASE_COPYING_TREE_STATE",
    localName: "COPYING_TREE_STATE"
  }, {
    no: 7,
    name: "PHASE_SYNCING_COPY",
    localName: "SYNCING_COPY"
  }]),
  l9e = t.makeEnum("aiserver.v1.GetCopyStatusResponse.CompletedStatus", [{
    no: 0,
    name: "COMPLETED_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPLETED_STATUS_UP_TO_DATE",
    localName: "UP_TO_DATE"
  }, {
    no: 2,
    name: "COMPLETED_STATUS_OUT_OF_SYNC",
    localName: "OUT_OF_SYNC"
  }, {
    no: 3,
    name: "COMPLETED_STATUS_FAILURE",
    localName: "FAILURE"
  }]),
  m9e = t.makeMessageType("aiserver.v1.IndexedFile", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  c9e = t.makeMessageType("aiserver.v1.IndexedPullRequest", () => [{
    no: 1,
    name: "pr_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "changed_files",
    kind: "message",
    T: m9e,
    repeated: !0
  }, {
    no: 5,
    name: "generation",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "commit_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "unix_timestamp",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "author",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  d9e = t.makeMessageType("aiserver.v1.RepoHistoryInitHandshakeRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "origin",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "test_origin_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "test_origin_commit_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "send_copy_candidates",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  u9e = t.makeMessageType("aiserver.v1.RepoHistoryInfo", () => [{
    no: 1,
    name: "history_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "last_indexed_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_indexed_commit_generation",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 5,
    name: "sync_bitmap",
    kind: "scalar",
    T: 12,
    opt: !0
  }]),
  p9e = t.makeMessageType("aiserver.v1.RepoHistoryInitHandshakeResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(_9e)
  }, {
    no: 2,
    name: "histories",
    kind: "message",
    T: u9e,
    repeated: !0
  }, {
    no: 3,
    name: "copy_candidate_nonce",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "copy_candidates",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  _9e = t.makeEnum("aiserver.v1.RepoHistoryInitHandshakeResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 2,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 3,
    name: "STATUS_TEST_CANDIDATES",
    localName: "TEST_CANDIDATES"
  }, {
    no: 4,
    name: "STATUS_NO_INDEXING",
    localName: "NO_INDEXING"
  }]),
  T9e = t.makeMessageType("aiserver.v1.RepoHistorySyncOneRequest", () => [{
    no: 1,
    name: "history_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pull_requests",
    kind: "message",
    T: c9e,
    repeated: !0
  }, {
    no: 3,
    name: "ignore_commits",
    kind: "scalar",
    T: 13,
    repeated: !0
  }]),
  g9e = t.makeMessageType("aiserver.v1.RepoHistorySyncOneResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(k9e)
  }]),
  k9e = t.makeEnum("aiserver.v1.RepoHistorySyncOneResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 3,
    name: "STATUS_PARTIAL_SUCCESS",
    localName: "PARTIAL_SUCCESS"
  }, {
    no: 4,
    name: "STATUS_NOT_INDEXING",
    localName: "NOT_INDEXING"
  }]),
  v9e = t.makeMessageType("aiserver.v1.RepoHistorySyncCompleteRequest", () => [{
    no: 1,
    name: "synced_histories",
    kind: "message",
    T: f9e,
    repeated: !0
  }]),
  h9e = t.makeEnum("aiserver.v1.RepoHistorySyncCompleteRequest.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 3,
    name: "STATUS_TOTAL_FAILURE",
    localName: "TOTAL_FAILURE"
  }, {
    no: 4,
    name: "STATUS_INTERRUPTED",
    localName: "INTERRUPTED"
  }]),
  f9e = t.makeMessageType("aiserver.v1.RepoHistorySyncCompleteRequest.SyncedHistory", () => [{
    no: 1,
    name: "history_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(h9e)
  }, {
    no: 3,
    name: "last_indexed_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_indexed_commit_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "last_indexed_commit_generation",
    kind: "scalar",
    T: 13,
    opt: !0
  }], {
    localName: "RepoHistorySyncCompleteRequest_SyncedHistory"
  }),
  E9e = t.makeMessageType("aiserver.v1.RepoHistorySyncCompleteResponse", []),
  R9e = t.makeMessageType("aiserver.v1.SearchPRHistoryRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "top_k",
    kind: "scalar",
    T: 5
  }]),
  S9e = t.makeMessageType("aiserver.v1.PRDiffChunkPointer", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number_zero_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number_zero_indexed_exclusive",
    kind: "scalar",
    T: 5
  }]),
  y9e = t.makeMessageType("aiserver.v1.SearchPRHistoryResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: C9e,
    repeated: !0
  }, {
    no: 2,
    name: "git_height",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  C9e = t.makeMessageType("aiserver.v1.SearchPRHistoryResponse.PRSearchResult", () => [{
    no: 1,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "diff_chunks",
    kind: "message",
    T: S9e,
    repeated: !0
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "pr_number",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 7,
    name: "author",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "date",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "changed_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "SearchPRHistoryResponse_PRSearchResult"
  }),
  I9e = t.makeMessageType("aiserver.v1.RemoveRepoHistoryRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }]),
  A9e = t.makeMessageType("aiserver.v1.RemoveRepoHistoryResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(N9e)
  }]),
  N9e = t.makeEnum("aiserver.v1.RemoveRepoHistoryResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "STATUS_NOT_AUTHORIZED",
    localName: "NOT_AUTHORIZED"
  }, {
    no: 3,
    name: "STATUS_PARTIAL_SUCCESS",
    localName: "PARTIAL_SUCCESS"
  }, {
    no: 4,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }]),
  M9e = t.makeMessageType("aiserver.v1.GetPRIndexingStatusRequest", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: En
  }]),
  O9e = t.makeMessageType("aiserver.v1.GetPRIndexingStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(P9e)
  }, {
    no: 2,
    name: "sync_percentage",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "last_indexed_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_indexed_generation",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 5,
    name: "total_commits",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 6,
    name: "indexing_rate",
    kind: "scalar",
    T: 2,
    opt: !0
  }, {
    no: 7,
    name: "last_updated_timestamp",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "index_version",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  P9e = t.makeEnum("aiserver.v1.GetPRIndexingStatusResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_EMPTY",
    localName: "EMPTY"
  }, {
    no: 2,
    name: "STATUS_SYNCING",
    localName: "SYNCING"
  }, {
    no: 3,
    name: "STATUS_SYNCED",
    localName: "SYNCED"
  }, {
    no: 4,
    name: "STATUS_PARTIAL",
    localName: "PARTIAL"
  }]);