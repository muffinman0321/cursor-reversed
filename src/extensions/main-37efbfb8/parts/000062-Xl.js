Xl = ws.makeEnum("aiserver.v1.ChunkingStrategy", [{
        no: 0,
        name: "CHUNKING_STRATEGY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CHUNKING_STRATEGY_DEFAULT",
        localName: "DEFAULT"
      }]),
      Ql = ws.makeEnum("aiserver.v1.SimilarityMetricType", [{
        no: 0,
        name: "SIMILARITY_METRIC_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SIMILARITY_METRIC_TYPE_SIMHASH",
        localName: "SIMHASH"
      }]),
      Zl = ws.makeEnum("aiserver.v1.PathKeyHashType", [{
        no: 0,
        name: "PATH_KEY_HASH_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PATH_KEY_HASH_TYPE_SHA256",
        localName: "SHA256"
      }]),
      ep = ws.makeEnum("aiserver.v1.RerankerAlgorithm", [{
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
      ap = ws.makeEnum("aiserver.v1.DatabaseProvider", [{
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
      np = ws.makeEnum("aiserver.v1.RechunkerChoice", [{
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
      tp = ws.makeMessageType("aiserver.v1.GetHighLevelFolderDescriptionRequest", () => [{
        no: 1,
        name: "readmes",
        kind: "message",
        T: sp,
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
      sp = ws.makeMessageType("aiserver.v1.GetHighLevelFolderDescriptionRequest.Readme", () => [{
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
      op = ws.makeMessageType("aiserver.v1.GetHighLevelFolderDescriptionResponse", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }]),
      rp = ws.makeMessageType("aiserver.v1.EnsureIndexCreatedRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }]),
      ip = ws.makeMessageType("aiserver.v1.EnsureIndexCreatedResponse", []),
      mp = ws.makeMessageType("aiserver.v1.PartialPathItem", () => [{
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
      dp = ws.makeMessageType("aiserver.v1.FastRepoInitHandshakeRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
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
      lp = ws.makeMessageType("aiserver.v1.FastRepoInitHandshakeResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(pp)
      }, {
        no: 2,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }]),
      pp = ws.makeEnum("aiserver.v1.FastRepoInitHandshakeResponse.Status", [{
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
      cp = ws.makeMessageType("aiserver.v1.LocalCodebaseFileInfo", () => [{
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
        T: cp,
        repeated: !0
      }, {
        no: 4,
        name: "separator",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      up = ws.makeMessageType("aiserver.v1.FastRepoInitHandshakeV2Request", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }, {
        no: 2,
        name: "root_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "similarity_metric_type",
        kind: "enum",
        T: ws.getEnumType(Ql)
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
        T: ws.getEnumType(Zl)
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
        T: cp
      }, {
        no: 10,
        name: "return_after_background_copy_started",
        kind: "scalar",
        T: 8
      }]),
      Tp = ws.makeMessageType("aiserver.v1.QueryOnlyRepositoryInfo", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }, {
        no: 2,
        name: "query_only_repo_access",
        kind: "message",
        T: ac
      }]),
      _p = ws.makeMessageType("aiserver.v1.RepositoryCodebaseInfo", () => [{
        no: 1,
        name: "codebase_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(gp)
      }, {
        no: 3,
        name: "query_only_similar_repo",
        kind: "message",
        T: Tp
      }, {
        no: 4,
        name: "copy_task_handle",
        kind: "scalar",
        T: 9
      }]),
      gp = ws.makeEnum("aiserver.v1.RepositoryCodebaseInfo.Status", [{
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
      kp = ws.makeMessageType("aiserver.v1.FastRepoInitHandshakeV2Response", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(hp)
      }, {
        no: 2,
        name: "codebases",
        kind: "message",
        T: _p,
        repeated: !0
      }]),
      hp = ws.makeEnum("aiserver.v1.FastRepoInitHandshakeV2Response.Status", [{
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
      fp = ws.makeMessageType("aiserver.v1.RepositoryCodebaseSyncStatus", () => [{
        no: 1,
        name: "codebase_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(vp)
      }, {
        no: 3,
        name: "similarity_metric_type",
        kind: "enum",
        T: ws.getEnumType(Ql)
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
        T: ws.getEnumType(Zl)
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
      vp = ws.makeEnum("aiserver.v1.RepositoryCodebaseSyncStatus.Status", [{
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
      Ep = ws.makeMessageType("aiserver.v1.FastRepoSyncCompleteRequest", () => [{
        no: 1,
        name: "codebases",
        kind: "message",
        T: fp,
        repeated: !0
      }]),
      yp = ws.makeMessageType("aiserver.v1.FastRepoSyncCompleteResponse", []),
      Sp = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }, {
        no: 2,
        name: "local_partial_path",
        kind: "message",
        T: mp
      }]),
      Rp = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeResponse", () => [{
        no: 1,
        name: "match",
        kind: "scalar",
        T: 8,
        oneof: "result"
      }, {
        no: 2,
        name: "mismatch",
        kind: "message",
        T: Np,
        oneof: "result"
      }]),
      Np = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeResponse.Mismatch", () => [{
        no: 1,
        name: "children",
        kind: "message",
        T: mp,
        repeated: !0
      }], {
        localName: "SyncMerkleSubtreeResponse_Mismatch"
      }),
      Cp = ws.makeMessageType("aiserver.v1.ClientRepositoryInfo", () => [{
        no: 1,
        name: "orthogonal_transform_seed",
        kind: "scalar",
        T: 1
      }]),
      Ip = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Request", () => [{
        no: 1,
        name: "client_repository_info",
        kind: "message",
        T: Cp
      }, {
        no: 2,
        name: "codebase_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "local_partial_path",
        kind: "message",
        T: mp
      }, {
        no: 4,
        name: "local_partial_paths",
        kind: "message",
        T: mp,
        repeated: !0
      }]),
      bp = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response", () => [{
        no: 1,
        name: "match",
        kind: "scalar",
        T: 8,
        oneof: "result"
      }, {
        no: 2,
        name: "mismatch",
        kind: "message",
        T: wp,
        oneof: "result"
      }, {
        no: 3,
        name: "results",
        kind: "message",
        T: Ap,
        repeated: !0
      }]),
      wp = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response.Mismatch", () => [{
        no: 1,
        name: "children",
        kind: "message",
        T: mp,
        repeated: !0
      }], {
        localName: "SyncMerkleSubtreeV2Response_Mismatch"
      }),
      Ap = ws.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response.PartialPathResult", () => [{
        no: 1,
        name: "match",
        kind: "scalar",
        T: 8,
        oneof: "result"
      }, {
        no: 2,
        name: "mismatch",
        kind: "message",
        T: wp,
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
      Op = ws.makeMessageType("aiserver.v1.FastUpdateFileRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }, {
        no: 2,
        name: "directory",
        kind: "message",
        T: mp,
        oneof: "partial_path"
      }, {
        no: 3,
        name: "local_file",
        kind: "message",
        T: Pp,
        oneof: "partial_path"
      }, {
        no: 4,
        name: "ancestor_spline",
        kind: "message",
        T: mp,
        repeated: !0
      }, {
        no: 5,
        name: "update_type",
        kind: "enum",
        T: ws.getEnumType(Mp)
      }]),
      Mp = ws.makeEnum("aiserver.v1.FastUpdateFileRequest.UpdateType", [{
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
      Pp = ws.makeMessageType("aiserver.v1.FastUpdateFileRequest.LocalFile", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: bi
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
      Dp = ws.makeMessageType("aiserver.v1.FastUpdateFileResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(Up)
      }]),
      Up = ws.makeEnum("aiserver.v1.FastUpdateFileResponse.Status", [{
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
      Fp = ws.makeMessageType("aiserver.v1.FastUpdateFileV2Request", () => [{
        no: 1,
        name: "client_repository_info",
        kind: "message",
        T: Cp
      }, {
        no: 2,
        name: "codebase_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "directory",
        kind: "message",
        T: mp,
        oneof: "partial_path"
      }, {
        no: 4,
        name: "local_file",
        kind: "message",
        T: xp,
        oneof: "partial_path"
      }, {
        no: 5,
        name: "ancestor_spline",
        kind: "message",
        T: mp,
        repeated: !0
      }, {
        no: 6,
        name: "update_type",
        kind: "enum",
        T: ws.getEnumType(Lp)
      }, {
        no: 7,
        name: "file_updates",
        kind: "message",
        T: Gp,
        repeated: !0
      }]),
      Lp = ws.makeEnum("aiserver.v1.FastUpdateFileV2Request.UpdateType", [{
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
      xp = ws.makeMessageType("aiserver.v1.FastUpdateFileV2Request.LocalFile", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: bi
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
      Gp = ws.makeMessageType("aiserver.v1.FastUpdateFileV2Request.FileUpdate", () => [{
        no: 1,
        name: "directory",
        kind: "message",
        T: mp,
        oneof: "partial_path"
      }, {
        no: 2,
        name: "local_file",
        kind: "message",
        T: xp,
        oneof: "partial_path"
      }, {
        no: 3,
        name: "ancestor_spline",
        kind: "message",
        T: mp,
        repeated: !0
      }, {
        no: 4,
        name: "update_type",
        kind: "enum",
        T: ws.getEnumType(Lp)
      }], {
        localName: "FastUpdateFileV2Request_FileUpdate"
      }),
      Bp = ws.makeMessageType("aiserver.v1.FastUpdateFileV2Response", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(qp)
      }]),
      qp = ws.makeEnum("aiserver.v1.FastUpdateFileV2Response.Status", [{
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
      Vp = ws.makeMessageType("aiserver.v1.GetUploadLimitsRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc,
        opt: !0
      }]),
      Wp = ws.makeMessageType("aiserver.v1.GetUploadLimitsResponse", () => [{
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
      Hp = ws.makeMessageType("aiserver.v1.GetNumFilesToSendRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }]),
      $p = ws.makeMessageType("aiserver.v1.GetNumFilesToSendResponse", () => [{
        no: 1,
        name: "num_files",
        kind: "scalar",
        T: 5
      }]),
      Kp = ws.makeMessageType("aiserver.v1.GetAvailableChunkingStrategiesRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }]),
      jp = ws.makeMessageType("aiserver.v1.GetAvailableChunkingStrategiesResponse", () => [{
        no: 1,
        name: "chunking_strategies",
        kind: "enum",
        T: ws.getEnumType(Xl),
        repeated: !0
      }]),
      Yp = ws.makeMessageType("aiserver.v1.GetEmbeddingsRequest", () => [{
        no: 1,
        name: "texts",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Jp = ws.makeMessageType("aiserver.v1.GetEmbeddingsResponse", () => [{
        no: 2,
        name: "embeddings",
        kind: "message",
        T: zp,
        repeated: !0
      }]),
      zp = ws.makeMessageType("aiserver.v1.GetEmbeddingsResponse.Embedding", () => [{
        no: 1,
        name: "embedding",
        kind: "scalar",
        T: 2,
        repeated: !0
      }], {
        localName: "GetEmbeddingsResponse_Embedding"
      }),
      Xp = ws.makeMessageType("aiserver.v1.RemoveRepositoryRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }]),
      Qp = ws.makeMessageType("aiserver.v1.RemoveRepositoryResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(Zp)
      }]),
      Zp = ws.makeEnum("aiserver.v1.RemoveRepositoryResponse.Status", [{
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
      ec = ws.makeMessageType("aiserver.v1.SearchRepositoryRequest", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repository",
        kind: "message",
        T: lc
      }, {
        no: 3,
        name: "top_k",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "model_details",
        kind: "message",
        T: xi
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
        T: ac
      }]),
      ac = ws.makeMessageType("aiserver.v1.QueryOnlyRepoAccess", () => [{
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
      nc = ws.makeMessageType("aiserver.v1.CodeResult", () => [{
        no: 1,
        name: "code_block",
        kind: "message",
        T: Ri
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      tc = ws.makeMessageType("aiserver.v1.FileResult", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: bi
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      sc = ws.makeMessageType("aiserver.v1.SearchRepositoryResponse", () => [{
        no: 1,
        name: "code_results",
        kind: "message",
        T: nc,
        repeated: !0
      }]),
      oc = ws.makeMessageType("aiserver.v1.SemSearchRequest", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: ec
      }]),
      rc = ws.makeMessageType("aiserver.v1.CodeResultWithClassificationInfo", () => [{
        no: 1,
        name: "code_result",
        kind: "message",
        T: nc
      }, {
        no: 2,
        name: "line_number_classification",
        kind: "message",
        T: ic,
        opt: !0
      }]),
      ic = ws.makeMessageType("aiserver.v1.CodeResultWithClassificationInfo.LineNumberClassification", () => [{
        no: 1,
        name: "detailed_line",
        kind: "message",
        T: Si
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
        T: _i
      }], {
        localName: "CodeResultWithClassificationInfo_LineNumberClassification"
      }),
      mc = ws.makeMessageType("aiserver.v1.SemSearchResponse", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: sc
      }, {
        no: 2,
        name: "metadata",
        kind: "message",
        T: dc,
        opt: !0
      }, {
        no: 3,
        name: "code_results",
        kind: "message",
        T: rc,
        repeated: !0
      }]),
      dc = ws.makeMessageType("aiserver.v1.SemSearchResponse.SemSearchMetadata", () => [{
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
      lc = ws.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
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
        T: ws.getEnumType(ti),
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
        T: ws.getEnumType(ap),
        opt: !0
      }]),
      pc = ws.makeMessageType("aiserver.v1.NodeResult", () => [{
        no: 1,
        name: "node",
        kind: "message",
        T: Gl
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: bi
      }, {
        no: 3,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      cc = ws.makeMessageType("aiserver.v1.ReflectionResult", () => [{
        no: 1,
        name: "reflection",
        kind: "message",
        T: Ll
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      uc = ws.makeMessageType("aiserver.v1.SearchRepositoryDeepContextResponse", () => [{
        no: 1,
        name: "top_nodes",
        kind: "message",
        T: pc,
        repeated: !0
      }, {
        no: 2,
        name: "reflections",
        kind: "message",
        T: cc,
        repeated: !0
      }, {
        no: 3,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]),
      Tc = ws.makeMessageType("aiserver.v1.GetLineNumberClassificationsRequest", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "code_results",
        kind: "message",
        T: nc,
        repeated: !0
      }]),
      _c = ws.makeMessageType("aiserver.v1.GetLineNumberClassificationsResponse", () => [{
        no: 1,
        name: "classified_result",
        kind: "message",
        T: rc
      }]),
      gc = ws.makeMessageType("aiserver.v1.GetCopyStatusRequest", () => [{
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
      kc = ws.makeMessageType("aiserver.v1.GetCopyStatusResponse", () => [{
        no: 1,
        name: "phase",
        kind: "enum",
        T: ws.getEnumType(hc)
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
        T: ws.getEnumType(fc),
        opt: !0
      }]),
      hc = ws.makeEnum("aiserver.v1.GetCopyStatusResponse.Phase", [{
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
      fc = ws.makeEnum("aiserver.v1.GetCopyStatusResponse.CompletedStatus", [{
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
      vc = ws.makeMessageType("aiserver.v1.IndexedFile", () => [{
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
      Ec = ws.makeMessageType("aiserver.v1.IndexedPullRequest", () => [{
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
        T: vc,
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
      yc = ws.makeMessageType("aiserver.v1.RepoHistoryInitHandshakeRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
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
      Sc = ws.makeMessageType("aiserver.v1.RepoHistoryInfo", () => [{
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
      Rc = ws.makeMessageType("aiserver.v1.RepoHistoryInitHandshakeResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(Nc)
      }, {
        no: 2,
        name: "histories",
        kind: "message",
        T: Sc,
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
      Nc = ws.makeEnum("aiserver.v1.RepoHistoryInitHandshakeResponse.Status", [{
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
      Cc = ws.makeMessageType("aiserver.v1.RepoHistorySyncOneRequest", () => [{
        no: 1,
        name: "history_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_requests",
        kind: "message",
        T: Ec,
        repeated: !0
      }, {
        no: 3,
        name: "ignore_commits",
        kind: "scalar",
        T: 13,
        repeated: !0
      }]),
      Ic = ws.makeMessageType("aiserver.v1.RepoHistorySyncOneResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(bc)
      }]),
      bc = ws.makeEnum("aiserver.v1.RepoHistorySyncOneResponse.Status", [{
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
      wc = ws.makeMessageType("aiserver.v1.RepoHistorySyncCompleteRequest", () => [{
        no: 1,
        name: "synced_histories",
        kind: "message",
        T: Oc,
        repeated: !0
      }]),
      Ac = ws.makeEnum("aiserver.v1.RepoHistorySyncCompleteRequest.Status", [{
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
      }])