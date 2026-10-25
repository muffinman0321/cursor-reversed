class xl extends Yc {
      constructor(t) {
        super(), this.children = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xl, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Response.Mismatch|1 children #0*", cl];
      }
    }
    class El extends Yc {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new El().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new El().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new El().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(El, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Response.PartialPathResult|1 match 8 result|2 mismatch #0 result|3 response_size_limit_exceeded 8 result", xl];
      }
    }
    class Rl extends Yc {
      constructor(t) {
        super(), this.partialPath = {
          case: void 0
        }, this.ancestorSpline = [], this.updateType = Cl.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rl, t, r);
      }
      static $() {
        return ["FastUpdateFileRequest|1 repository #0|2 directory #1 partial_path|3 local_file #2 partial_path|4 ancestor_spline #1*|5 update_type #3", mm, cl, Ul, Cl];
      }
    }
    var Cl = (0, u.QT)(a.proto3, Qc, "FastUpdateFileRequest.UpdateType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "DELETE"], [3, "MODIFY"]], 1);
    class Ul extends Yc {
      constructor(t) {
        super(), this.hash = "", this.unencryptedRelativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ul().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ul().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ul().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ul, t, r);
      }
      static $() {
        return ["FastUpdateFileRequest.LocalFile|1 file #0|2 hash 9|3 unencrypted_relative_workspace_path 9", Za];
      }
    }
    class Al extends Yc {
      constructor(t) {
        super(), this.status = Ol.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Al().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Al().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Al().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Al, t, r);
      }
      static $() {
        return ["FastUpdateFileResponse|1 status #0", Ol];
      }
    }
    var Ol = (0, u.QT)(a.proto3, Qc, "FastUpdateFileResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "EXPECTED_FAILURE"]], 1);
    class Nl extends Yc {
      constructor(t) {
        super(), this.codebaseId = "", this.partialPath = {
          case: void 0
        }, this.ancestorSpline = [], this.updateType = Ml.UNSPECIFIED, this.fileUpdates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nl, t, r);
      }
      static $() {
        return ["FastUpdateFileV2Request|1 client_repository_info #0|2 codebase_id 9|3 directory #1 partial_path|4 local_file #2 partial_path|5 ancestor_spline #1*|6 update_type #3|7 file_updates #4*", Pl, cl, $l, Ml, Dl];
      }
    }
    var Ml = (0, u.QT)(a.proto3, Qc, "FastUpdateFileV2Request.UpdateType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "DELETE"], [3, "MODIFY"], [4, "BATCH"]], 1);
    class $l extends Yc {
      constructor(t) {
        super(), this.hash = "", this.unencryptedRelativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $l().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $l().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $l().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($l, t, r);
      }
      static $() {
        return ["FastUpdateFileV2Request.LocalFile|1 file #0|2 hash 9|3 unencrypted_relative_workspace_path 9", Za];
      }
    }
    class Dl extends Yc {
      constructor(t) {
        super(), this.partialPath = {
          case: void 0
        }, this.ancestorSpline = [], this.updateType = Ml.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dl, t, r);
      }
      static $() {
        return ["FastUpdateFileV2Request.FileUpdate|1 directory #0 partial_path|2 local_file #1 partial_path|3 ancestor_spline #0*|4 update_type #2", cl, $l, Ml];
      }
    }
    class Fl extends Yc {
      constructor(t) {
        super(), this.status = Ll.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fl, t, r);
      }
      static $() {
        return ["FastUpdateFileV2Response|1 status #0", Ll];
      }
    }
    var Ll = (0, u.QT)(a.proto3, Qc, "FastUpdateFileV2Response.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "EXPECTED_FAILURE"]], 1);
    class Gl extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gl, t, r);
      }
      static $() {
        return ["GetUploadLimitsRequest|1 repository #0?", mm];
      }
    }
    class zl extends Yc {
      constructor(t) {
        super(), this.softLimit = 0, this.hardLimit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zl, t, r);
      }
      static $() {
        return ["GetUploadLimitsResponse|1 soft_limit 5|2 hard_limit 5"];
      }
    }
    class Kl extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kl, t, r);
      }
      static $() {
        return ["GetNumFilesToSendRequest|1 repository #0", mm];
      }
    }
    class jl extends Yc {
      constructor(t) {
        super(), this.numFiles = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jl, t, r);
      }
      static $() {
        return ["GetNumFilesToSendResponse|1 num_files 5"];
      }
    }
    class Vl extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vl, t, r);
      }
      static $() {
        return ["GetAvailableChunkingStrategiesRequest|1 repository #0", mm];
      }
    }
    class Hl extends Yc {
      constructor(t) {
        super(), this.chunkingStrategies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hl, t, r);
      }
      static $() {
        return ["GetAvailableChunkingStrategiesResponse|1 chunking_strategies #0*", Xc];
      }
    }
    class Wl extends Yc {
      constructor(t) {
        super(), this.texts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wl, t, r);
      }
      static $() {
        return ["GetEmbeddingsRequest|1 texts 9*"];
      }
    }
    class Ql extends Yc {
      constructor(t) {
        super(), this.embeddings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ql().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ql().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ql().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ql, t, r);
      }
      static $() {
        return ["GetEmbeddingsResponse|2 embeddings #0*", Yl];
      }
    }
    class Yl extends Yc {
      constructor(t) {
        super(), this.embedding = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yl, t, r);
      }
      static $() {
        return ["GetEmbeddingsResponse.Embedding|1 embedding 2*"];
      }
    }
    a.proto3;
    a.proto3;
    a.proto3;
    a.proto3;
    a.proto3;
    a.proto3;
    a.proto3;
    a.proto3;
    class Xl extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xl, t, r);
      }
      static $() {
        return ["RemoveRepositoryRequest|1 repository #0", mm];
      }
    }
    class Zl extends Yc {
      constructor(t) {
        super(), this.status = tm.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zl, t, r);
      }
      static $() {
        return ["RemoveRepositoryResponse|1 status #0", tm];
      }
    }
    var tm = (0, u.QT)(a.proto3, Qc, "RemoveRepositoryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "NOT_AUTHORIZED"], [3, "STARTED"], [4, "SUCCESS"]], 1);
    a.proto3;
    class rm extends Yc {
      constructor(t) {
        super(), this.query = "", this.topK = 0, this.rerank = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rm, t, r);
      }
      static $() {
        return ["SearchRepositoryRequest|1 query 9|2 repository #0|3 top_k 5|4 model_details #1|5 rerank 8|6 context_cache_request 8?|7 glob_filter 9?|8 not_glob_filter 9?|9 race_n_requests 5?|10 query_only_repo_access #2", mm, cu, em];
      }
    }
    class em extends Yc {
      constructor(t) {
        super(), this.ownerAuthId = "", this.accessToken = "", this.userRepoOwner = "", this.userRepoName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new em().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new em().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new em().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(em, t, r);
      }
      static $() {
        return ["QueryOnlyRepoAccess|1 owner_auth_id 9|2 access_token 9|3 user_repo_owner 9|4 user_repo_name 9"];
      }
    }
    class nm extends Yc {
      constructor(t) {
        super(), this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nm, t, r);
      }
      static $() {
        return ["CodeResult|1 code_block #0|2 score 2", Wa];
      }
    }
    class sm extends Yc {
      constructor(t) {
        super(), this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sm, t, r);
      }
      static $() {
        return ["FileResult|1 file #0|2 score 2", Za];
      }
    }
    class im extends Yc {
      constructor(t) {
        super(), this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new im().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new im().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new im().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(im, t, r);
      }
      static $() {
        return ["SearchRepositoryResponse|1 code_results #0*", nm];
      }
    }
    class om extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new om().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new om().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new om().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(om, t, r);
      }
      static $() {
        return ["SemSearchRequest|1 request #0", rm];
      }
    }
    class am extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new am().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new am().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new am().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(am, t, r);
      }
      static $() {
        return ["CodeResultWithClassificationInfo|1 code_result #0|2 line_number_classification #1?", nm, um];
      }
    }
    class um extends Yc {
      constructor(t) {
        super(), this.queryComputedFor = "", this.matchedStrings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new um().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new um().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new um().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(um, t, r);
      }
      static $() {
        return ["CodeResultWithClassificationInfo.LineNumberClassification|1 detailed_line #0|2 query_computed_for 9|3 matched_strings 9*|4 highlight_range #1", Ha, Da];
      }
    }
    class cm extends Yc {
      constructor(t) {
        super(), this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cm, t, r);
      }
      static $() {
        return ["SemSearchResponse|1 response #0|2 metadata #1?|3 code_results #2*", im, lm, am];
      }
    }
    class lm extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lm, t, r);
      }
      static $() {
        return ["SemSearchResponse.SemSearchMetadata|1 query_embedding_model 9?|2 server_side_latency_ms 5?|3 embed_latency_ms 5?|4 knn_latency_ms 5?"];
      }
    }
    a.proto3;
    a.proto3;
    a.proto3;
    class mm extends Yc {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.remoteUrls = [], this.remoteNames = [], this.repoName = "", this.repoOwner = "", this.isTracked = !1, this.isLocal = !1, this.workspaceUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mm, t, r);
      }
      static $() {
        return ["RepositoryInfo|1 relative_workspace_path 9|2 remote_urls 9*|3 remote_names 9*|4 repo_name 9|5 repo_owner 9|6 is_tracked 8|7 is_local 8|8 num_files 5?|9 orthogonal_transform_seed 1?|10 preferred_embedding_model #0?|11 workspace_uri 9|12 preferred_db_provider #1?", Pa, el];
      }
    }
    class dm extends Yc {
      constructor(t) {
        super(), this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dm, t, r);
      }
      static $() {
        return ["NodeResult|1 node #0|2 file #1|3 score 2", Mc, Za];
      }
    }
    class fm extends Yc {
      constructor(t) {
        super(), this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fm, t, r);
      }
      static $() {
        return ["ReflectionResult|1 reflection #0|2 score 2", Oc];
      }
    }
    class pm extends Yc {
      constructor(t) {
        super(), this.topNodes = [], this.reflections = [], this.indexId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pm, t, r);
      }
      static $() {
        return ["SearchRepositoryDeepContextResponse|1 top_nodes #0*|2 reflections #1*|3 index_id 9", dm, fm];
      }
    }
    class hm extends Yc {
      constructor(t) {
        super(), this.query = "", this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hm, t, r);
      }
      static $() {
        return ["GetLineNumberClassificationsRequest|1 query 9|2 code_results #0*", nm];
      }
    }
    class gm extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gm, t, r);
      }
      static $() {
        return ["GetLineNumberClassificationsResponse|1 classified_result #0", am];
      }
    }
    class _m extends Yc {
      constructor(t) {
        super(), this.codebaseId = "", this.copyTaskHandle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _m().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _m().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _m().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_m, t, r);
      }
      static $() {
        return ["GetCopyStatusRequest|1 codebase_id 9|2 copy_task_handle 9"];
      }
    }
    class ym extends Yc {
      constructor(t) {
        super(), this.phase = wm.UNSPECIFIED, this.percentDone = 0, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ym().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ym().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ym().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ym, t, r);
      }
      static $() {
        return ["GetCopyStatusResponse|1 phase #0|2 percent_done 2|3 error_message 9|4 completed_status #1?", wm, Jm];
      }
    }
    var wm = (0, u.QT)(a.proto3, Qc, "GetCopyStatusResponse.Phase", [[0, "UNSPECIFIED"], [1, "INITIALIZING"], [2, "COPYING"], [3, "COMPLETED"], [4, "CREATING_SEARCH_FILTERS"], [5, "COPYING_SEARCH_STATE"], [6, "COPYING_TREE_STATE"], [7, "SYNCING_COPY"]], 1),
      Jm = (0, u.QT)(a.proto3, Qc, "GetCopyStatusResponse.CompletedStatus", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "FAILURE"]], 1);
    class Sm extends Yc {
      constructor(t) {
        super(), this.path = "", this.diff = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sm, t, r);
      }
      static $() {
        return ["IndexedFile|1 path 9|2 diff 9*"];
      }
    }
    class Bm extends Yc {
      constructor(t) {
        super(), this.prNumber = 0, this.sha = "", this.message = "", this.changedFiles = [], this.generation = 0, this.commitSecret = "", this.unixTimestamp = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bm, t, r);
      }
      static $() {
        return ["IndexedPullRequest|1 pr_number 13|2 sha 9|3 message 9|4 changed_files #0*|5 generation 13|6 commit_secret 9|7 unix_timestamp 3|8 title 9?|9 author 9?", Sm];
      }
    }
    class qm extends Yc {
      constructor(t) {
        super(), this.origin = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qm, t, r);
      }
      static $() {
        return ["RepoHistoryInitHandshakeRequest|1 repository #0|2 origin 9|3 test_origin_commit 9?|4 test_origin_commit_secret 9?|5 send_copy_candidates 8?", mm];
      }
    }
    class bm extends Yc {
      constructor(t) {
        super(), this.historyId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bm, t, r);
      }
      static $() {
        return ["RepoHistoryInfo|1 history_id 9|2 branch_name 9?|3 last_indexed_commit 9?|4 last_indexed_commit_generation 13?|5 sync_bitmap 12?"];
      }
    }
    class vm extends Yc {
      constructor(t) {
        super(), this.status = km.UNSPECIFIED, this.histories = [], this.copyCandidates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vm, t, r);
      }
      static $() {
        return ["RepoHistoryInitHandshakeResponse|1 status #0|2 histories #1*|3 copy_candidate_nonce 9?|4 copy_candidates 9*|5 error_message 9?", km, bm];
      }
    }
    var km = (0, u.QT)(a.proto3, Qc, "RepoHistoryInitHandshakeResponse.Status", [[0, "UNSPECIFIED"], [1, "FAILURE"], [2, "SUCCESS"], [3, "TEST_CANDIDATES"], [4, "NO_INDEXING"]], 1);
    class Pm extends Yc {
      constructor(t) {
        super(), this.historyId = "", this.pullRequests = [], this.ignoreCommits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pm, t, r);
      }
      static $() {
        return ["RepoHistorySyncOneRequest|1 history_id 9|2 pull_requests #0*|3 ignore_commits 13*", Bm];
      }
    }
    class Im extends Yc {
      constructor(t) {
        super(), this.status = Tm.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Im().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Im().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Im().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Im, t, r);
      }
      static $() {
        return ["RepoHistorySyncOneResponse|1 status #0", Tm];
      }
    }
    var Tm = (0, u.QT)(a.proto3, Qc, "RepoHistorySyncOneResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "PARTIAL_SUCCESS"], [4, "NOT_INDEXING"]], 1);
    class xm extends Yc {
      constructor(t) {
        super(), this.syncedHistories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xm, t, r);
      }
      static $() {
        return ["RepoHistorySyncCompleteRequest|1 synced_histories #0*", Rm];
      }
    }
    var Em = (0, u.QT)(a.proto3, Qc, "RepoHistorySyncCompleteRequest.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "TOTAL_FAILURE"], [4, "INTERRUPTED"]], 1);
    class Rm extends Yc {
      constructor(t) {
        super(), this.historyId = "", this.status = Em.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rm, t, r);
      }
      static $() {
        return ["RepoHistorySyncCompleteRequest.SyncedHistory|1 history_id 9|2 status #0|3 last_indexed_commit 9?|4 last_indexed_commit_secret 9?|5 last_indexed_commit_generation 13?", Em];
      }
    }
    class Cm extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cm, t, r);
      }
      static $() {
        return ["RepoHistorySyncCompleteResponse"];
      }
    }
    class Um extends Yc {
      constructor(t) {
        super(), this.query = "", this.topK = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Um().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Um().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Um().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Um, t, r);
      }
      static $() {
        return ["SearchPRHistoryRequest|1 repository #0|2 query 9|3 top_k 5", mm];
      }
    }
    class Am extends Yc {
      constructor(t) {
        super(), this.filePath = "", this.startLineNumberZeroIndexed = 0, this.endLineNumberZeroIndexedExclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Am().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Am().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Am().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Am, t, r);
      }
      static $() {
        return ["PRDiffChunkPointer|1 file_path 9|2 start_line_number_zero_indexed 5|3 end_line_number_zero_indexed_exclusive 5"];
      }
    }
    class Om extends Yc {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Om().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Om().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Om().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Om, t, r);
      }
      static $() {
        return ["SearchPRHistoryResponse|1 results #0*|2 git_height 13?", Nm];
      }
    }
    class Nm extends Yc {
      constructor(t) {
        super(), this.commitHash = "", this.score = 0, this.diffChunks = [], this.changedFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nm, t, r);
      }
      static $() {
        return ["SearchPRHistoryResponse.PRSearchResult|1 commit_hash 9|2 score 2|3 diff_chunks #0*|4 title 9?|5 summary 9?|6 pr_number 13?|7 author 9?|8 date 9?|9 changed_files 9*", Am];
      }
    }
    class Mm extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mm, t, r);
      }
      static $() {
        return ["RemoveRepoHistoryRequest|1 repository #0", mm];
      }
    }
    class $m extends Yc {
      constructor(t) {
        super(), this.status = Dm.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $m().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $m().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $m().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($m, t, r);
      }
      static $() {
        return ["RemoveRepoHistoryResponse|1 status #0", Dm];
      }
    }
    var Dm = (0, u.QT)(a.proto3, Qc, "RemoveRepoHistoryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "NOT_AUTHORIZED"], [3, "PARTIAL_SUCCESS"], [4, "SUCCESS"]], 1);
    class Fm extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fm, t, r);
      }
      static $() {
        return ["GetPRIndexingStatusRequest|1 repository #0", mm];
      }
    }