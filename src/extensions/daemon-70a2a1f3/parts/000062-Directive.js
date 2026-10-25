"use strict";

    init_esm2();
    init_utils_pb2();
    init_symbolic_context_pb();
    init_compact();
    __protoPackage25 = "aiserver.v1.";
    __protoMessage325 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage25;
      }
    };
    ChunkingStrategy = enumType2(proto3, __protoPackage25, "ChunkingStrategy", [[0, "UNSPECIFIED"], [1, "DEFAULT"]], 1);
    SimilarityMetricType = enumType2(proto3, __protoPackage25, "SimilarityMetricType", [[0, "UNSPECIFIED"], [1, "SIMHASH"]], 1);
    PathKeyHashType = enumType2(proto3, __protoPackage25, "PathKeyHashType", [[0, "UNSPECIFIED"], [1, "SHA256"]], 1);
    RerankerAlgorithm = enumType2(proto3, __protoPackage25, "RerankerAlgorithm", [[0, "UNSPECIFIED"], [1, "LULEA"], [2, "UMEA"], [3, "NONE"], [4, "LLAMA"], [5, "STARCODER_V1"], [6, "GPT_3_5_LOGPROBS"], [7, "LULEA_HAIKU"], [8, "COHERE"], [9, "VOYAGE"], [10, "VOYAGE_EMBEDS"], [11, "IDENTITY"], [12, "ADA_EMBEDS"]], 1);
    DatabaseProvider = enumType2(proto3, __protoPackage25, "DatabaseProvider", [[0, "UNSPECIFIED"], [1, "AURORA"], [2, "PLANETSCALE"]], 1);
    RechunkerChoice = enumType2(proto3, __protoPackage25, "RechunkerChoice", [[0, "RECHUNKER_CHOICE_UNSPECIFIED"], [1, "RECHUNKER_CHOICE_IDENTITY"], [2, "RECHUNKER_CHOICE_600_TOKS"], [3, "RECHUNKER_CHOICE_2400_TOKS"], [4, "RECHUNKER_CHOICE_4000_TOKS"]]);
    GetHighLevelFolderDescriptionRequest = class _GetHighLevelFolderDescriptionRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.readmes = [];
        this.topLevelRelativeWorkspacePaths = [];
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetHighLevelFolderDescriptionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetHighLevelFolderDescriptionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetHighLevelFolderDescriptionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetHighLevelFolderDescriptionRequest, a, b2);
      }
      static $() {
        return ["GetHighLevelFolderDescriptionRequest|1 readmes #0*|2 top_level_relative_workspace_paths 9*|4 workspace_root_path 9", GetHighLevelFolderDescriptionRequest_Readme];
      }
    };
    GetHighLevelFolderDescriptionRequest_Readme = class _GetHighLevelFolderDescriptionRequest_Readme extends __protoMessage325 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetHighLevelFolderDescriptionRequest_Readme().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetHighLevelFolderDescriptionRequest_Readme().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetHighLevelFolderDescriptionRequest_Readme().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetHighLevelFolderDescriptionRequest_Readme, a, b2);
      }
      static $() {
        return ["GetHighLevelFolderDescriptionRequest.Readme|1 relative_workspace_path 9|2 contents 9"];
      }
    };
    GetHighLevelFolderDescriptionResponse = class _GetHighLevelFolderDescriptionResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetHighLevelFolderDescriptionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetHighLevelFolderDescriptionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetHighLevelFolderDescriptionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetHighLevelFolderDescriptionResponse, a, b2);
      }
      static $() {
        return ["GetHighLevelFolderDescriptionResponse|1 description 9"];
      }
    };
    EnsureIndexCreatedRequest = class _EnsureIndexCreatedRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureIndexCreatedRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureIndexCreatedRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureIndexCreatedRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureIndexCreatedRequest, a, b2);
      }
      static $() {
        return ["EnsureIndexCreatedRequest|1 repository #0", RepositoryInfo];
      }
    };
    EnsureIndexCreatedResponse = class _EnsureIndexCreatedResponse extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureIndexCreatedResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureIndexCreatedResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureIndexCreatedResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureIndexCreatedResponse, a, b2);
      }
      static $() {
        return ["EnsureIndexCreatedResponse"];
      }
    };
    PartialPathItem = class _PartialPathItem extends __protoMessage325 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.hashOfNode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PartialPathItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PartialPathItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PartialPathItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PartialPathItem, a, b2);
      }
      static $() {
        return ["PartialPathItem|1 relative_workspace_path 9|2 hash_of_node 9"];
      }
    };
    FastRepoInitHandshakeRequest = class _FastRepoInitHandshakeRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.rootHash = "";
        this.potentialLegacyRepoName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastRepoInitHandshakeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastRepoInitHandshakeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastRepoInitHandshakeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastRepoInitHandshakeRequest, a, b2);
      }
      static $() {
        return ["FastRepoInitHandshakeRequest|1 repository #0|2 root_hash 9|3 potential_legacy_repo_name 9", RepositoryInfo];
      }
    };
    FastRepoInitHandshakeResponse = class _FastRepoInitHandshakeResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = FastRepoInitHandshakeResponse_Status.UNSPECIFIED;
        this.repoName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastRepoInitHandshakeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastRepoInitHandshakeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastRepoInitHandshakeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastRepoInitHandshakeResponse, a, b2);
      }
      static $() {
        return ["FastRepoInitHandshakeResponse|1 status #0|2 repo_name 9", FastRepoInitHandshakeResponse_Status];
      }
    };
    FastRepoInitHandshakeResponse_Status = enumType2(proto3, __protoPackage25, "FastRepoInitHandshakeResponse.Status", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "FAILURE"], [4, "EMPTY"]], 1);
    LocalCodebaseFileInfo = class _LocalCodebaseFileInfo extends __protoMessage325 {
      constructor(data) {
        super();
        this.encryptedRelativePath = "";
        this.hash = "";
        this.children = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalCodebaseFileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalCodebaseFileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalCodebaseFileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalCodebaseFileInfo, a, b2);
      }
      static $() {
        return ["LocalCodebaseFileInfo|1 encrypted_relative_path 9|2 hash 9|3 children #0*|4 separator 9?", _LocalCodebaseFileInfo];
      }
    };
    FastRepoInitHandshakeV2Request = class _FastRepoInitHandshakeV2Request extends __protoMessage325 {
      constructor(data) {
        super();
        this.rootHash = "";
        this.similarityMetricType = SimilarityMetricType.UNSPECIFIED;
        this.similarityMetric = [];
        this.pathKeyHash = "";
        this.pathKeyHashType = PathKeyHashType.UNSPECIFIED;
        this.doCopy = false;
        this.pathKey = "";
        this.returnAfterBackgroundCopyStarted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastRepoInitHandshakeV2Request().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastRepoInitHandshakeV2Request().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastRepoInitHandshakeV2Request().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastRepoInitHandshakeV2Request, a, b2);
      }
      static $() {
        return ["FastRepoInitHandshakeV2Request|1 repository #0|2 root_hash 9|3 similarity_metric_type #1|4 similarity_metric 2*|5 path_key_hash 9|6 path_key_hash_type #2|7 do_copy 8|8 path_key 9|9 local_codebase_root_info #3|10 return_after_background_copy_started 8", RepositoryInfo, SimilarityMetricType, PathKeyHashType, LocalCodebaseFileInfo];
      }
    };
    QueryOnlyRepositoryInfo = class _QueryOnlyRepositoryInfo extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _QueryOnlyRepositoryInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _QueryOnlyRepositoryInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _QueryOnlyRepositoryInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueryOnlyRepositoryInfo, a, b2);
      }
      static $() {
        return ["QueryOnlyRepositoryInfo|1 repository #0|2 query_only_repo_access #1", RepositoryInfo, QueryOnlyRepoAccess];
      }
    };
    RepositoryCodebaseInfo = class _RepositoryCodebaseInfo extends __protoMessage325 {
      constructor(data) {
        super();
        this.codebaseId = "";
        this.status = RepositoryCodebaseInfo_Status.UNSPECIFIED;
        this.copyTaskHandle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepositoryCodebaseInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepositoryCodebaseInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepositoryCodebaseInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepositoryCodebaseInfo, a, b2);
      }
      static $() {
        return ["RepositoryCodebaseInfo|1 codebase_id 9|2 status #0|3 query_only_similar_repo #1|4 copy_task_handle 9", RepositoryCodebaseInfo_Status, QueryOnlyRepositoryInfo];
      }
    };
    RepositoryCodebaseInfo_Status = enumType2(proto3, __protoPackage25, "RepositoryCodebaseInfo.Status", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "EMPTY"], [4, "EMPTY_WITH_COPY_AVAILABLE"], [5, "COPY_IN_PROGRESS"]], 1);
    FastRepoInitHandshakeV2Response = class _FastRepoInitHandshakeV2Response extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = FastRepoInitHandshakeV2Response_Status.UNSPECIFIED;
        this.codebases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastRepoInitHandshakeV2Response().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastRepoInitHandshakeV2Response().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastRepoInitHandshakeV2Response().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastRepoInitHandshakeV2Response, a, b2);
      }
      static $() {
        return ["FastRepoInitHandshakeV2Response|1 status #0|2 codebases #1*", FastRepoInitHandshakeV2Response_Status, RepositoryCodebaseInfo];
      }
    };
    FastRepoInitHandshakeV2Response_Status = enumType2(proto3, __protoPackage25, "FastRepoInitHandshakeV2Response.Status", [[0, "UNSPECIFIED"], [1, "FAILURE"], [2, "SUCCESS"]], 1);
    RepositoryCodebaseSyncStatus = class _RepositoryCodebaseSyncStatus extends __protoMessage325 {
      constructor(data) {
        super();
        this.codebaseId = "";
        this.status = RepositoryCodebaseSyncStatus_Status.UNSPECIFIED;
        this.similarityMetricType = SimilarityMetricType.UNSPECIFIED;
        this.similarityMetric = [];
        this.pathKeyHash = "";
        this.pathKeyHashType = PathKeyHashType.UNSPECIFIED;
        this.failedUploadCount = 0;
        this.failedDeleteCount = 0;
        this.totalUploadCount = 0;
        this.totalDeleteCount = 0;
        this.failedSubtreeCount = 0;
        this.totalSubtreeCount = 0;
        this.hitIterationLimit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepositoryCodebaseSyncStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepositoryCodebaseSyncStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepositoryCodebaseSyncStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepositoryCodebaseSyncStatus, a, b2);
      }
      static $() {
        return ["RepositoryCodebaseSyncStatus|1 codebase_id 9|2 status #0|3 similarity_metric_type #1|4 similarity_metric 2*|5 path_key_hash 9|6 path_key_hash_type #2|7 failed_upload_count 5|8 failed_delete_count 5|9 total_upload_count 5|10 total_delete_count 5|11 failed_subtree_count 5|12 total_subtree_count 5|13 hit_iteration_limit 8", RepositoryCodebaseSyncStatus_Status, SimilarityMetricType, PathKeyHashType];
      }
    };
    RepositoryCodebaseSyncStatus_Status = enumType2(proto3, __protoPackage25, "RepositoryCodebaseSyncStatus.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"]], 1);
    FastRepoSyncCompleteRequest = class _FastRepoSyncCompleteRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.codebases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastRepoSyncCompleteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastRepoSyncCompleteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastRepoSyncCompleteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastRepoSyncCompleteRequest, a, b2);
      }
      static $() {
        return ["FastRepoSyncCompleteRequest|1 codebases #0*", RepositoryCodebaseSyncStatus];
      }
    };
    FastRepoSyncCompleteResponse = class _FastRepoSyncCompleteResponse extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastRepoSyncCompleteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastRepoSyncCompleteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastRepoSyncCompleteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastRepoSyncCompleteResponse, a, b2);
      }
      static $() {
        return ["FastRepoSyncCompleteResponse"];
      }
    };
    SyncMerkleSubtreeRequest = class _SyncMerkleSubtreeRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeRequest, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeRequest|1 repository #0|2 local_partial_path #1", RepositoryInfo, PartialPathItem];
      }
    };
    SyncMerkleSubtreeResponse = class _SyncMerkleSubtreeResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeResponse, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeResponse|1 match 8 result|2 mismatch #0 result", SyncMerkleSubtreeResponse_Mismatch];
      }
    };
    SyncMerkleSubtreeResponse_Mismatch = class _SyncMerkleSubtreeResponse_Mismatch extends __protoMessage325 {
      constructor(data) {
        super();
        this.children = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeResponse_Mismatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeResponse_Mismatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeResponse_Mismatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeResponse_Mismatch, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeResponse.Mismatch|1 children #0*", PartialPathItem];
      }
    };
    ClientRepositoryInfo = class _ClientRepositoryInfo extends __protoMessage325 {
      constructor(data) {
        super();
        this.orthogonalTransformSeed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientRepositoryInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientRepositoryInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientRepositoryInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientRepositoryInfo, a, b2);
      }
      static $() {
        return ["ClientRepositoryInfo|1 orthogonal_transform_seed 1"];
      }
    };
    SyncMerkleSubtreeV2Request = class _SyncMerkleSubtreeV2Request extends __protoMessage325 {
      constructor(data) {
        super();
        this.codebaseId = "";
        this.localPartialPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeV2Request().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeV2Request().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeV2Request().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeV2Request, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Request|1 client_repository_info #0|2 codebase_id 9|3 local_partial_path #1|4 local_partial_paths #1*", ClientRepositoryInfo, PartialPathItem];
      }
    };
    SyncMerkleSubtreeV2Response = class _SyncMerkleSubtreeV2Response extends __protoMessage325 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeV2Response().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeV2Response().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeV2Response().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeV2Response, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Response|1 match 8 result|2 mismatch #0 result|3 results #1*", SyncMerkleSubtreeV2Response_Mismatch, SyncMerkleSubtreeV2Response_PartialPathResult];
      }
    };
    SyncMerkleSubtreeV2Response_Mismatch = class _SyncMerkleSubtreeV2Response_Mismatch extends __protoMessage325 {
      constructor(data) {
        super();
        this.children = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeV2Response_Mismatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeV2Response_Mismatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeV2Response_Mismatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeV2Response_Mismatch, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Response.Mismatch|1 children #0*", PartialPathItem];
      }
    };
    SyncMerkleSubtreeV2Response_PartialPathResult = class _SyncMerkleSubtreeV2Response_PartialPathResult extends __protoMessage325 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncMerkleSubtreeV2Response_PartialPathResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncMerkleSubtreeV2Response_PartialPathResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncMerkleSubtreeV2Response_PartialPathResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncMerkleSubtreeV2Response_PartialPathResult, a, b2);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Response.PartialPathResult|1 match 8 result|2 mismatch #0 result|3 response_size_limit_exceeded 8 result", SyncMerkleSubtreeV2Response_Mismatch];
      }
    };
    FastUpdateFileRequest = class _FastUpdateFileRequest extends __protoMessage325 {
      constructor(data) {
        super();
        this.partialPath = {
          case: void 0
        };
        this.ancestorSpline = [];
        this.updateType = FastUpdateFileRequest_UpdateType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileRequest, a, b2);
      }
      static $() {
        return ["FastUpdateFileRequest|1 repository #0|2 directory #1 partial_path|3 local_file #2 partial_path|4 ancestor_spline #1*|5 update_type #3", RepositoryInfo, PartialPathItem, FastUpdateFileRequest_LocalFile, FastUpdateFileRequest_UpdateType];
      }
    };
    FastUpdateFileRequest_UpdateType = enumType2(proto3, __protoPackage25, "FastUpdateFileRequest.UpdateType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "DELETE"], [3, "MODIFY"]], 1);
    FastUpdateFileRequest_LocalFile = class _FastUpdateFileRequest_LocalFile extends __protoMessage325 {
      constructor(data) {
        super();
        this.hash = "";
        this.unencryptedRelativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileRequest_LocalFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileRequest_LocalFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileRequest_LocalFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileRequest_LocalFile, a, b2);
      }
      static $() {
        return ["FastUpdateFileRequest.LocalFile|1 file #0|2 hash 9|3 unencrypted_relative_workspace_path 9", File2];
      }
    };
    FastUpdateFileResponse = class _FastUpdateFileResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = FastUpdateFileResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileResponse, a, b2);
      }
      static $() {
        return ["FastUpdateFileResponse|1 status #0", FastUpdateFileResponse_Status];
      }
    };
    FastUpdateFileResponse_Status = enumType2(proto3, __protoPackage25, "FastUpdateFileResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "EXPECTED_FAILURE"]], 1);
    FastUpdateFileV2Request = class _FastUpdateFileV2Request extends __protoMessage325 {
      constructor(data) {
        super();
        this.codebaseId = "";
        this.partialPath = {
          case: void 0
        };
        this.ancestorSpline = [];
        this.updateType = FastUpdateFileV2Request_UpdateType.UNSPECIFIED;
        this.fileUpdates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileV2Request().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileV2Request().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileV2Request().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileV2Request, a, b2);
      }
      static $() {
        return ["FastUpdateFileV2Request|1 client_repository_info #0|2 codebase_id 9|3 directory #1 partial_path|4 local_file #2 partial_path|5 ancestor_spline #1*|6 update_type #3|7 file_updates #4*", ClientRepositoryInfo, PartialPathItem, FastUpdateFileV2Request_LocalFile, FastUpdateFileV2Request_UpdateType, FastUpdateFileV2Request_FileUpdate];
      }
    };
    FastUpdateFileV2Request_UpdateType = enumType2(proto3, __protoPackage25, "FastUpdateFileV2Request.UpdateType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "DELETE"], [3, "MODIFY"], [4, "BATCH"]], 1);
    FastUpdateFileV2Request_LocalFile = class _FastUpdateFileV2Request_LocalFile extends __protoMessage325 {
      constructor(data) {
        super();
        this.hash = "";
        this.unencryptedRelativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileV2Request_LocalFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileV2Request_LocalFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileV2Request_LocalFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileV2Request_LocalFile, a, b2);
      }
      static $() {
        return ["FastUpdateFileV2Request.LocalFile|1 file #0|2 hash 9|3 unencrypted_relative_workspace_path 9", File2];
      }
    };
    FastUpdateFileV2Request_FileUpdate = class _FastUpdateFileV2Request_FileUpdate extends __protoMessage325 {
      constructor(data) {
        super();
        this.partialPath = {
          case: void 0
        };
        this.ancestorSpline = [];
        this.updateType = FastUpdateFileV2Request_UpdateType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileV2Request_FileUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileV2Request_FileUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileV2Request_FileUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileV2Request_FileUpdate, a, b2);
      }
      static $() {
        return ["FastUpdateFileV2Request.FileUpdate|1 directory #0 partial_path|2 local_file #1 partial_path|3 ancestor_spline #0*|4 update_type #2", PartialPathItem, FastUpdateFileV2Request_LocalFile, FastUpdateFileV2Request_UpdateType];
      }
    };
    FastUpdateFileV2Response = class _FastUpdateFileV2Response extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = FastUpdateFileV2Response_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FastUpdateFileV2Response().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FastUpdateFileV2Response().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FastUpdateFileV2Response().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FastUpdateFileV2Response, a, b2);
      }
      static $() {
        return ["FastUpdateFileV2Response|1 status #0", FastUpdateFileV2Response_Status];
      }
    };
    FastUpdateFileV2Response_Status = enumType2(proto3, __protoPackage25, "FastUpdateFileV2Response.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "EXPECTED_FAILURE"]], 1);
    GetUploadLimitsRequest = class _GetUploadLimitsRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUploadLimitsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUploadLimitsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUploadLimitsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUploadLimitsRequest, a, b2);
      }
      static $() {
        return ["GetUploadLimitsRequest|1 repository #0?", RepositoryInfo];
      }
    };
    GetUploadLimitsResponse = class _GetUploadLimitsResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.softLimit = 0;
        this.hardLimit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUploadLimitsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUploadLimitsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUploadLimitsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUploadLimitsResponse, a, b2);
      }
      static $() {
        return ["GetUploadLimitsResponse|1 soft_limit 5|2 hard_limit 5"];
      }
    };
    GetNumFilesToSendRequest = class _GetNumFilesToSendRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetNumFilesToSendRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetNumFilesToSendRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetNumFilesToSendRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetNumFilesToSendRequest, a, b2);
      }
      static $() {
        return ["GetNumFilesToSendRequest|1 repository #0", RepositoryInfo];
      }
    };