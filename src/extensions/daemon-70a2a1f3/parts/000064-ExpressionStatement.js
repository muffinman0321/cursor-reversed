SearchPRHistoryResponse = class _SearchPRHistoryResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchPRHistoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchPRHistoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchPRHistoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchPRHistoryResponse, a, b2);
      }
      static $() {
        return ["SearchPRHistoryResponse|1 results #0*|2 git_height 13?", SearchPRHistoryResponse_PRSearchResult];
      }
    };
    SearchPRHistoryResponse_PRSearchResult = class _SearchPRHistoryResponse_PRSearchResult extends __protoMessage325 {
      constructor(data) {
        super();
        this.commitHash = "";
        this.score = 0;
        this.diffChunks = [];
        this.changedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchPRHistoryResponse_PRSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchPRHistoryResponse_PRSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchPRHistoryResponse_PRSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchPRHistoryResponse_PRSearchResult, a, b2);
      }
      static $() {
        return ["SearchPRHistoryResponse.PRSearchResult|1 commit_hash 9|2 score 2|3 diff_chunks #0*|4 title 9?|5 summary 9?|6 pr_number 13?|7 author 9?|8 date 9?|9 changed_files 9*", PRDiffChunkPointer];
      }
    };
    RemoveRepoHistoryRequest = class _RemoveRepoHistoryRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepoHistoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepoHistoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepoHistoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepoHistoryRequest, a, b2);
      }
      static $() {
        return ["RemoveRepoHistoryRequest|1 repository #0", RepositoryInfo];
      }
    };
    RemoveRepoHistoryResponse = class _RemoveRepoHistoryResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = RemoveRepoHistoryResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepoHistoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepoHistoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepoHistoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepoHistoryResponse, a, b2);
      }
      static $() {
        return ["RemoveRepoHistoryResponse|1 status #0", RemoveRepoHistoryResponse_Status];
      }
    };
    RemoveRepoHistoryResponse_Status = enumType2(proto3, __protoPackage25, "RemoveRepoHistoryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "NOT_AUTHORIZED"], [3, "PARTIAL_SUCCESS"], [4, "SUCCESS"]], 1);
    GetPRIndexingStatusRequest = class _GetPRIndexingStatusRequest extends __protoMessage325 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPRIndexingStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPRIndexingStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPRIndexingStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPRIndexingStatusRequest, a, b2);
      }
      static $() {
        return ["GetPRIndexingStatusRequest|1 repository #0", RepositoryInfo];
      }
    };
    GetPRIndexingStatusResponse = class _GetPRIndexingStatusResponse extends __protoMessage325 {
      constructor(data) {
        super();
        this.status = GetPRIndexingStatusResponse_Status.UNSPECIFIED;
        this.syncPercentage = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPRIndexingStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPRIndexingStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPRIndexingStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPRIndexingStatusResponse, a, b2);
      }
      static $() {
        return ["GetPRIndexingStatusResponse|1 status #0|2 sync_percentage 2|3 last_indexed_commit 9?|4 last_indexed_generation 13?|5 total_commits 13?|6 indexing_rate 2?|7 last_updated_timestamp 3?|8 index_version 13?", GetPRIndexingStatusResponse_Status];
      }
    };
    GetPRIndexingStatusResponse_Status = enumType2(proto3, __protoPackage25, "GetPRIndexingStatusResponse.Status", [[0, "UNSPECIFIED"], [1, "EMPTY"], [2, "SYNCING"], [3, "SYNCED"], [4, "PARTIAL"]], 1);