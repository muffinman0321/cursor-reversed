GetNumFilesToSendResponse = class _GetNumFilesToSendResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetNumFilesToSendResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetNumFilesToSendResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetNumFilesToSendResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetNumFilesToSendResponse, a, b2);
      }
      static $() {
        return ["GetNumFilesToSendResponse|1 num_files 5"];
      }
    };
    GetAvailableChunkingStrategiesRequest = class _GetAvailableChunkingStrategiesRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAvailableChunkingStrategiesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAvailableChunkingStrategiesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAvailableChunkingStrategiesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAvailableChunkingStrategiesRequest, a, b2);
      }
      static $() {
        return ["GetAvailableChunkingStrategiesRequest|1 repository #0", RepositoryInfo];
      }
    };
    GetAvailableChunkingStrategiesResponse = class _GetAvailableChunkingStrategiesResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.chunkingStrategies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAvailableChunkingStrategiesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAvailableChunkingStrategiesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAvailableChunkingStrategiesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAvailableChunkingStrategiesResponse, a, b2);
      }
      static $() {
        return ["GetAvailableChunkingStrategiesResponse|1 chunking_strategies #0*", ChunkingStrategy];
      }
    };
    GetEmbeddingsRequest = class _GetEmbeddingsRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.texts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEmbeddingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEmbeddingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEmbeddingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEmbeddingsRequest, a, b2);
      }
      static $() {
        return ["GetEmbeddingsRequest|1 texts 9*"];
      }
    };
    GetEmbeddingsResponse = class _GetEmbeddingsResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.embeddings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEmbeddingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEmbeddingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEmbeddingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEmbeddingsResponse, a, b2);
      }
      static $() {
        return ["GetEmbeddingsResponse|2 embeddings #0*", GetEmbeddingsResponse_Embedding];
      }
    };
    GetEmbeddingsResponse_Embedding = class _GetEmbeddingsResponse_Embedding extends __protoMessage325 {
      constructor(data) {
        super();
        this.embedding = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEmbeddingsResponse_Embedding().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEmbeddingsResponse_Embedding().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEmbeddingsResponse_Embedding().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEmbeddingsResponse_Embedding, a, b2);
      }
      static $() {
        return ["GetEmbeddingsResponse.Embedding|1 embedding 2*"];
      }
    };
    RemoveRepositoryRequest = class _RemoveRepositoryRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepositoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepositoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepositoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepositoryRequest, a, b2);
      }
      static $() {
        return ["RemoveRepositoryRequest|1 repository #0", RepositoryInfo];
      }
    };
    RemoveRepositoryResponse = class _RemoveRepositoryResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = RemoveRepositoryResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepositoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepositoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepositoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepositoryResponse, a, b2);
      }
      static $() {
        return ["RemoveRepositoryResponse|1 status #0", RemoveRepositoryResponse_Status];
      }
    };
    RemoveRepositoryResponse_Status = enumType2(proto3, __protoPackage25, "RemoveRepositoryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "NOT_AUTHORIZED"], [3, "STARTED"], [4, "SUCCESS"]], 1);
    SearchRepositoryRequest = class _SearchRepositoryRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.query = "";
        this.topK = 0;
        this.rerank = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchRepositoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchRepositoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchRepositoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchRepositoryRequest, a, b2);
      }
      static $() {
        return ["SearchRepositoryRequest|1 query 9|2 repository #0|3 top_k 5|4 model_details #1|5 rerank 8|6 context_cache_request 8?|7 glob_filter 9?|8 not_glob_filter 9?|9 race_n_requests 5?|10 query_only_repo_access #2", RepositoryInfo, ModelDetails, QueryOnlyRepoAccess];
      }
    };
    QueryOnlyRepoAccess = class _QueryOnlyRepoAccess extends __protoMessage325 {
      constructor(data) {
        super();
        this.ownerAuthId = "";
        this.accessToken = "";
        this.userRepoOwner = "";
        this.userRepoName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _QueryOnlyRepoAccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _QueryOnlyRepoAccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _QueryOnlyRepoAccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueryOnlyRepoAccess, a, b2);
      }
      static $() {
        return ["QueryOnlyRepoAccess|1 owner_auth_id 9|2 access_token 9|3 user_repo_owner 9|4 user_repo_name 9"];
      }
    };
    CodeResult = class _CodeResult extends __protoMessage325 {
      constructor(data) {
        super();
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeResult, a, b2);
      }
      static $() {
        return ["CodeResult|1 code_block #0|2 score 2", CodeBlock];
      }
    };
    FileResult = class _FileResult extends __protoMessage325 {
      constructor(data) {
        super();
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileResult, a, b2);
      }
      static $() {
        return ["FileResult|1 file #0|2 score 2", File2];
      }
    };
    SearchRepositoryResponse = class _SearchRepositoryResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchRepositoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchRepositoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchRepositoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchRepositoryResponse, a, b2);
      }
      static $() {
        return ["SearchRepositoryResponse|1 code_results #0*", CodeResult];
      }
    };
    SemSearchRequest = class _SemSearchRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchRequest, a, b2);
      }
      static $() {
        return ["SemSearchRequest|1 request #0", SearchRepositoryRequest];
      }
    };
    CodeResultWithClassificationInfo = class _CodeResultWithClassificationInfo extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeResultWithClassificationInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeResultWithClassificationInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeResultWithClassificationInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeResultWithClassificationInfo, a, b2);
      }
      static $() {
        return ["CodeResultWithClassificationInfo|1 code_result #0|2 line_number_classification #1?", CodeResult, CodeResultWithClassificationInfo_LineNumberClassification];
      }
    };
    CodeResultWithClassificationInfo_LineNumberClassification = class _CodeResultWithClassificationInfo_LineNumberClassification extends __protoMessage325 {
      constructor(data) {
        super();
        this.queryComputedFor = "";
        this.matchedStrings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeResultWithClassificationInfo_LineNumberClassification().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeResultWithClassificationInfo_LineNumberClassification().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeResultWithClassificationInfo_LineNumberClassification().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeResultWithClassificationInfo_LineNumberClassification, a, b2);
      }
      static $() {
        return ["CodeResultWithClassificationInfo.LineNumberClassification|1 detailed_line #0|2 query_computed_for 9|3 matched_strings 9*|4 highlight_range #1", DetailedLine, SimpleRange];
      }
    };
    SemSearchResponse = class _SemSearchResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchResponse, a, b2);
      }
      static $() {
        return ["SemSearchResponse|1 response #0|2 metadata #1?|3 code_results #2*", SearchRepositoryResponse, SemSearchResponse_SemSearchMetadata, CodeResultWithClassificationInfo];
      }
    };
    SemSearchResponse_SemSearchMetadata = class _SemSearchResponse_SemSearchMetadata extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchResponse_SemSearchMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchResponse_SemSearchMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchResponse_SemSearchMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchResponse_SemSearchMetadata, a, b2);
      }
      static $() {
        return ["SemSearchResponse.SemSearchMetadata|1 query_embedding_model 9?|2 server_side_latency_ms 5?|3 embed_latency_ms 5?|4 knn_latency_ms 5?"];
      }
    };
    RepositoryInfo = class _RepositoryInfo extends __protoMessage325 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.remoteUrls = [];
        this.remoteNames = [];
        this.repoName = "";
        this.repoOwner = "";
        this.isTracked = false;
        this.isLocal = false;
        this.workspaceUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepositoryInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepositoryInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepositoryInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepositoryInfo, a, b2);
      }
      static $() {
        return ["RepositoryInfo|1 relative_workspace_path 9|2 remote_urls 9*|3 remote_names 9*|4 repo_name 9|5 repo_owner 9|6 is_tracked 8|7 is_local 8|8 num_files 5?|9 orthogonal_transform_seed 1?|10 preferred_embedding_model #0?|11 workspace_uri 9|12 preferred_db_provider #1?", EmbeddingModel, DatabaseProvider];
      }
    };
    NodeResult = class _NodeResult extends __protoMessage325 {
      constructor(data) {
        super();
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NodeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NodeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NodeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NodeResult, a, b2);
      }
      static $() {
        return ["NodeResult|1 node #0|2 file #1|3 score 2", IndexFileData_NodeData, File2];
      }
    };
    ReflectionResult = class _ReflectionResult extends __protoMessage325 {
      constructor(data) {
        super();
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectionResult, a, b2);
      }
      static $() {
        return ["ReflectionResult|1 reflection #0|2 score 2", ReflectionData];
      }
    };
    SearchRepositoryDeepContextResponse = class _SearchRepositoryDeepContextResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.topNodes = [];
        this.reflections = [];
        this.indexId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchRepositoryDeepContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchRepositoryDeepContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchRepositoryDeepContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchRepositoryDeepContextResponse, a, b2);
      }
      static $() {
        return ["SearchRepositoryDeepContextResponse|1 top_nodes #0*|2 reflections #1*|3 index_id 9", NodeResult, ReflectionResult];
      }
    };
    GetLineNumberClassificationsRequest = class _GetLineNumberClassificationsRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.query = "";
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLineNumberClassificationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLineNumberClassificationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLineNumberClassificationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLineNumberClassificationsRequest, a, b2);
      }
      static $() {
        return ["GetLineNumberClassificationsRequest|1 query 9|2 code_results #0*", CodeResult];
      }
    };
    GetLineNumberClassificationsResponse = class _GetLineNumberClassificationsResponse extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLineNumberClassificationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLineNumberClassificationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLineNumberClassificationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLineNumberClassificationsResponse, a, b2);
      }
      static $() {
        return ["GetLineNumberClassificationsResponse|1 classified_result #0", CodeResultWithClassificationInfo];
      }
    };
    GetCopyStatusRequest = class _GetCopyStatusRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.codebaseId = "";
        this.copyTaskHandle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCopyStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCopyStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCopyStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCopyStatusRequest, a, b2);
      }
      static $() {
        return ["GetCopyStatusRequest|1 codebase_id 9|2 copy_task_handle 9"];
      }
    };
    GetCopyStatusResponse = class _GetCopyStatusResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.phase = GetCopyStatusResponse_Phase.UNSPECIFIED;
        this.percentDone = 0;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCopyStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCopyStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCopyStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCopyStatusResponse, a, b2);
      }
      static $() {
        return ["GetCopyStatusResponse|1 phase #0|2 percent_done 2|3 error_message 9|4 completed_status #1?", GetCopyStatusResponse_Phase, GetCopyStatusResponse_CompletedStatus];
      }
    };
    GetCopyStatusResponse_Phase = enumType2(proto3, __protoPackage25, "GetCopyStatusResponse.Phase", [[0, "UNSPECIFIED"], [1, "INITIALIZING"], [2, "COPYING"], [3, "COMPLETED"], [4, "CREATING_SEARCH_FILTERS"], [5, "COPYING_SEARCH_STATE"], [6, "COPYING_TREE_STATE"], [7, "SYNCING_COPY"]], 1);
    GetCopyStatusResponse_CompletedStatus = enumType2(proto3, __protoPackage25, "GetCopyStatusResponse.CompletedStatus", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "FAILURE"]], 1);
    IndexedFile = class _IndexedFile extends __protoMessage325 {
      constructor(data) {
        super();
        this.path = "";
        this.diff = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IndexedFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IndexedFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IndexedFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IndexedFile, a, b2);
      }
      static $() {
        return ["IndexedFile|1 path 9|2 diff 9*"];
      }
    };
    IndexedPullRequest = class _IndexedPullRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.prNumber = 0;
        this.sha = "";
        this.message = "";
        this.changedFiles = [];
        this.generation = 0;
        this.commitSecret = "";
        this.unixTimestamp = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IndexedPullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IndexedPullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IndexedPullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IndexedPullRequest, a, b2);
      }
      static $() {
        return ["IndexedPullRequest|1 pr_number 13|2 sha 9|3 message 9|4 changed_files #0*|5 generation 13|6 commit_secret 9|7 unix_timestamp 3|8 title 9?|9 author 9?", IndexedFile];
      }
    };
    RepoHistoryInitHandshakeRequest = class _RepoHistoryInitHandshakeRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.origin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistoryInitHandshakeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistoryInitHandshakeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistoryInitHandshakeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistoryInitHandshakeRequest, a, b2);
      }
      static $() {
        return ["RepoHistoryInitHandshakeRequest|1 repository #0|2 origin 9|3 test_origin_commit 9?|4 test_origin_commit_secret 9?|5 send_copy_candidates 8?", RepositoryInfo];
      }
    };
    RepoHistoryInfo = class _RepoHistoryInfo extends __protoMessage325 {
      constructor(data) {
        super();
        this.historyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistoryInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistoryInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistoryInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistoryInfo, a, b2);
      }
      static $() {
        return ["RepoHistoryInfo|1 history_id 9|2 branch_name 9?|3 last_indexed_commit 9?|4 last_indexed_commit_generation 13?|5 sync_bitmap 12?"];
      }
    };
    RepoHistoryInitHandshakeResponse = class _RepoHistoryInitHandshakeResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = RepoHistoryInitHandshakeResponse_Status.UNSPECIFIED;
        this.histories = [];
        this.copyCandidates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistoryInitHandshakeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistoryInitHandshakeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistoryInitHandshakeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistoryInitHandshakeResponse, a, b2);
      }
      static $() {
        return ["RepoHistoryInitHandshakeResponse|1 status #0|2 histories #1*|3 copy_candidate_nonce 9?|4 copy_candidates 9*|5 error_message 9?", RepoHistoryInitHandshakeResponse_Status, RepoHistoryInfo];
      }
    };
    RepoHistoryInitHandshakeResponse_Status = enumType2(proto3, __protoPackage25, "RepoHistoryInitHandshakeResponse.Status", [[0, "UNSPECIFIED"], [1, "FAILURE"], [2, "SUCCESS"], [3, "TEST_CANDIDATES"], [4, "NO_INDEXING"]], 1);
    RepoHistorySyncOneRequest = class _RepoHistorySyncOneRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.historyId = "";
        this.pullRequests = [];
        this.ignoreCommits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistorySyncOneRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistorySyncOneRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistorySyncOneRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistorySyncOneRequest, a, b2);
      }
      static $() {
        return ["RepoHistorySyncOneRequest|1 history_id 9|2 pull_requests #0*|3 ignore_commits 13*", IndexedPullRequest];
      }
    };
    RepoHistorySyncOneResponse = class _RepoHistorySyncOneResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = RepoHistorySyncOneResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistorySyncOneResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistorySyncOneResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistorySyncOneResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistorySyncOneResponse, a, b2);
      }
      static $() {
        return ["RepoHistorySyncOneResponse|1 status #0", RepoHistorySyncOneResponse_Status];
      }
    };
    RepoHistorySyncOneResponse_Status = enumType2(proto3, __protoPackage25, "RepoHistorySyncOneResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "PARTIAL_SUCCESS"], [4, "NOT_INDEXING"]], 1);
    RepoHistorySyncCompleteRequest = class _RepoHistorySyncCompleteRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.syncedHistories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistorySyncCompleteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistorySyncCompleteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistorySyncCompleteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistorySyncCompleteRequest, a, b2);
      }
      static $() {
        return ["RepoHistorySyncCompleteRequest|1 synced_histories #0*", RepoHistorySyncCompleteRequest_SyncedHistory];
      }
    };
    RepoHistorySyncCompleteRequest_Status = enumType2(proto3, __protoPackage25, "RepoHistorySyncCompleteRequest.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "TOTAL_FAILURE"], [4, "INTERRUPTED"]], 1);
    RepoHistorySyncCompleteRequest_SyncedHistory = class _RepoHistorySyncCompleteRequest_SyncedHistory extends __protoMessage325 {
      constructor(data) {
        super();
        this.historyId = "";
        this.status = RepoHistorySyncCompleteRequest_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistorySyncCompleteRequest_SyncedHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistorySyncCompleteRequest_SyncedHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistorySyncCompleteRequest_SyncedHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistorySyncCompleteRequest_SyncedHistory, a, b2);
      }
      static $() {
        return ["RepoHistorySyncCompleteRequest.SyncedHistory|1 history_id 9|2 status #0|3 last_indexed_commit 9?|4 last_indexed_commit_secret 9?|5 last_indexed_commit_generation 13?", RepoHistorySyncCompleteRequest_Status];
      }
    };
    RepoHistorySyncCompleteResponse = class _RepoHistorySyncCompleteResponse extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoHistorySyncCompleteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoHistorySyncCompleteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoHistorySyncCompleteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoHistorySyncCompleteResponse, a, b2);
      }
      static $() {
        return ["RepoHistorySyncCompleteResponse"];
      }
    };
    SearchPRHistoryRequest = class _SearchPRHistoryRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.query = "";
        this.topK = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchPRHistoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchPRHistoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchPRHistoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchPRHistoryRequest, a, b2);
      }
      static $() {
        return ["SearchPRHistoryRequest|1 repository #0|2 query 9|3 top_k 5", RepositoryInfo];
      }
    };
    PRDiffChunkPointer = class _PRDiffChunkPointer extends __protoMessage325 {
      constructor(data) {
        super();
        this.filePath = "";
        this.startLineNumberZeroIndexed = 0;
        this.endLineNumberZeroIndexedExclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRDiffChunkPointer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRDiffChunkPointer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRDiffChunkPointer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRDiffChunkPointer, a, b2);
      }
      static $() {
        return ["PRDiffChunkPointer|1 file_path 9|2 start_line_number_zero_indexed 5|3 end_line_number_zero_indexed_exclusive 5"];
      }
    };