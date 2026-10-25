"use strict";

      r.d(t, {
        $C: () => Me,
        A8: () => ue,
        AY: () => ge,
        A_: () => le,
        Ad: () => re,
        B6: () => F,
        BO: () => Te,
        CR: () => Ce,
        DS: () => H,
        Fp: () => Ue,
        GB: () => Ee,
        GX: () => ze,
        L7: () => Ne,
        LO: () => Pe,
        Lf: () => se,
        MD: () => w,
        P5: () => Oe,
        PT: () => he,
        Ri: () => j,
        Ss: () => B,
        W$: () => pe,
        WS: () => Qe,
        XM: () => Q,
        YH: () => $e,
        bD: () => xe,
        bn: () => Se,
        bq: () => me,
        do: () => P,
        eI: () => y,
        eh: () => ie,
        em: () => Xe,
        fP: () => K,
        fh: () => O,
        g$: () => Ve,
        hZ: () => ee,
        i$: () => ae,
        ic: () => f,
        iq: () => ne,
        j1: () => ye,
        jq: () => _e,
        jw: () => q,
        lm: () => te,
        lp: () => x,
        m1: () => We,
        p5: () => U,
        pD: () => oe,
        qA: () => M,
        qO: () => v,
        rL: () => S,
        se: () => p,
        v0: () => b,
        wj: () => Ge,
        xq: () => h,
        yX: () => fe,
        yk: () => Ye
      });
      var n = r(13342),
        s = r(67918),
        o = r(85035),
        i = r(8592);
      const a = "aiserver.v1.";
      class c extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return a;
        }
      }
      var l = (0, i.QT)(n.proto3, a, "ChunkingStrategy", [[0, "UNSPECIFIED"], [1, "DEFAULT"]], 1),
        u = (0, i.QT)(n.proto3, a, "SimilarityMetricType", [[0, "UNSPECIFIED"], [1, "SIMHASH"]], 1),
        d = (0, i.QT)(n.proto3, a, "PathKeyHashType", [[0, "UNSPECIFIED"], [1, "SHA256"]], 1),
        p = (0, i.QT)(n.proto3, a, "RerankerAlgorithm", [[0, "UNSPECIFIED"], [1, "LULEA"], [2, "UMEA"], [3, "NONE"], [4, "LLAMA"], [5, "STARCODER_V1"], [6, "GPT_3_5_LOGPROBS"], [7, "LULEA_HAIKU"], [8, "COHERE"], [9, "VOYAGE"], [10, "VOYAGE_EMBEDS"], [11, "IDENTITY"], [12, "ADA_EMBEDS"]], 1),
        m = (0, i.QT)(n.proto3, a, "DatabaseProvider", [[0, "UNSPECIFIED"], [1, "AURORA"], [2, "PLANETSCALE"]], 1),
        h = (0, i.QT)(n.proto3, a, "RechunkerChoice", [[0, "RECHUNKER_CHOICE_UNSPECIFIED"], [1, "RECHUNKER_CHOICE_IDENTITY"], [2, "RECHUNKER_CHOICE_600_TOKS"], [3, "RECHUNKER_CHOICE_2400_TOKS"], [4, "RECHUNKER_CHOICE_4000_TOKS"]]);
      class f extends c {
        constructor(e) {
          super(), this.readmes = [], this.topLevelRelativeWorkspacePaths = [], this.workspaceRootPath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["GetHighLevelFolderDescriptionRequest|1 readmes #0*|2 top_level_relative_workspace_paths 9*|4 workspace_root_path 9", g];
        }
      }
      class g extends c {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["GetHighLevelFolderDescriptionRequest.Readme|1 relative_workspace_path 9|2 contents 9"];
        }
      }
      class y extends c {
        constructor(e) {
          super(), this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["GetHighLevelFolderDescriptionResponse|1 description 9"];
        }
      }
      class w extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["EnsureIndexCreatedRequest|1 repository #0", Se];
        }
      }
      class v extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["EnsureIndexCreatedResponse"];
        }
      }
      class _ extends c {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.hashOfNode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["PartialPathItem|1 relative_workspace_path 9|2 hash_of_node 9"];
        }
      }
      class b extends c {
        constructor(e) {
          super(), this.rootHash = "", this.potentialLegacyRepoName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["FastRepoInitHandshakeRequest|1 repository #0|2 root_hash 9|3 potential_legacy_repo_name 9", Se];
        }
      }
      class S extends c {
        constructor(e) {
          super(), this.status = k.UNSPECIFIED, this.repoName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["FastRepoInitHandshakeResponse|1 status #0|2 repo_name 9", k];
        }
      }
      var k = (0, i.QT)(n.proto3, a, "FastRepoInitHandshakeResponse.Status", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "FAILURE"], [4, "EMPTY"]], 1);
      class I extends c {
        constructor(e) {
          super(), this.encryptedRelativePath = "", this.hash = "", this.children = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["LocalCodebaseFileInfo|1 encrypted_relative_path 9|2 hash 9|3 children #0*|4 separator 9?", I];
        }
      }
      class x extends c {
        constructor(e) {
          super(), this.rootHash = "", this.similarityMetricType = u.UNSPECIFIED, this.similarityMetric = [], this.pathKeyHash = "", this.pathKeyHashType = d.UNSPECIFIED, this.doCopy = !1, this.pathKey = "", this.returnAfterBackgroundCopyStarted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x, e, t);
        }
        static $() {
          return ["FastRepoInitHandshakeV2Request|1 repository #0|2 root_hash 9|3 similarity_metric_type #1|4 similarity_metric 2*|5 path_key_hash 9|6 path_key_hash_type #2|7 do_copy 8|8 path_key 9|9 local_codebase_root_info #3|10 return_after_background_copy_started 8", Se, u, d, I];
        }
      }
      class E extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E, e, t);
        }
        static $() {
          return ["QueryOnlyRepositoryInfo|1 repository #0|2 query_only_repo_access #1", Se, me];
        }
      }
      class C extends c {
        constructor(e) {
          super(), this.codebaseId = "", this.status = T.UNSPECIFIED, this.copyTaskHandle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C, e, t);
        }
        static $() {
          return ["RepositoryCodebaseInfo|1 codebase_id 9|2 status #0|3 query_only_similar_repo #1|4 copy_task_handle 9", T, E];
        }
      }
      var T = (0, i.QT)(n.proto3, a, "RepositoryCodebaseInfo.Status", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "EMPTY"], [4, "EMPTY_WITH_COPY_AVAILABLE"], [5, "COPY_IN_PROGRESS"]], 1);
      class P extends c {
        constructor(e) {
          super(), this.status = A.UNSPECIFIED, this.codebases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P, e, t);
        }
        static $() {
          return ["FastRepoInitHandshakeV2Response|1 status #0|2 codebases #1*", A, C];
        }
      }
      var A = (0, i.QT)(n.proto3, a, "FastRepoInitHandshakeV2Response.Status", [[0, "UNSPECIFIED"], [1, "FAILURE"], [2, "SUCCESS"]], 1);
      class J extends c {
        constructor(e) {
          super(), this.codebaseId = "", this.status = R.UNSPECIFIED, this.similarityMetricType = u.UNSPECIFIED, this.similarityMetric = [], this.pathKeyHash = "", this.pathKeyHashType = d.UNSPECIFIED, this.failedUploadCount = 0, this.failedDeleteCount = 0, this.totalUploadCount = 0, this.totalDeleteCount = 0, this.failedSubtreeCount = 0, this.totalSubtreeCount = 0, this.hitIterationLimit = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J, e, t);
        }
        static $() {
          return ["RepositoryCodebaseSyncStatus|1 codebase_id 9|2 status #0|3 similarity_metric_type #1|4 similarity_metric 2*|5 path_key_hash 9|6 path_key_hash_type #2|7 failed_upload_count 5|8 failed_delete_count 5|9 total_upload_count 5|10 total_delete_count 5|11 failed_subtree_count 5|12 total_subtree_count 5|13 hit_iteration_limit 8", R, u, d];
        }
      }
      var R = (0, i.QT)(n.proto3, a, "RepositoryCodebaseSyncStatus.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"]], 1);
      class B extends c {
        constructor(e) {
          super(), this.codebases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B, e, t);
        }
        static $() {
          return ["FastRepoSyncCompleteRequest|1 codebases #0*", J];
        }
      }
      class M extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M, e, t);
        }
        static $() {
          return ["FastRepoSyncCompleteResponse"];
        }
      }
      class q extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeRequest|1 repository #0|2 local_partial_path #1", Se, _];
        }
      }
      class O extends c {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeResponse|1 match 8 result|2 mismatch #0 result", D];
        }
      }
      class D extends c {
        constructor(e) {
          super(), this.children = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeResponse.Mismatch|1 children #0*", _];
        }
      }
      class N extends c {
        constructor(e) {
          super(), this.orthogonalTransformSeed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N, e, t);
        }
        static $() {
          return ["ClientRepositoryInfo|1 orthogonal_transform_seed 1"];
        }
      }
      class U extends c {
        constructor(e) {
          super(), this.codebaseId = "", this.localPartialPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeV2Request|1 client_repository_info #0|2 codebase_id 9|3 local_partial_path #1|4 local_partial_paths #1*", N, _];
        }
      }
      class F extends c {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeV2Response|1 match 8 result|2 mismatch #0 result|3 results #1*", $, L];
        }
      }
      class $ extends c {
        constructor(e) {
          super(), this.children = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeV2Response.Mismatch|1 children #0*", _];
        }
      }
      class L extends c {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L, e, t);
        }
        static $() {
          return ["SyncMerkleSubtreeV2Response.PartialPathResult|1 match 8 result|2 mismatch #0 result|3 response_size_limit_exceeded 8 result", $];
        }
      }
      class j extends c {
        constructor(e) {
          super(), this.partialPath = {
            case: void 0
          }, this.ancestorSpline = [], this.updateType = G.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j, e, t);
        }
        static $() {
          return ["FastUpdateFileRequest|1 repository #0|2 directory #1 partial_path|3 local_file #2 partial_path|4 ancestor_spline #1*|5 update_type #3", Se, _, z, G];
        }
      }
      var G = (0, i.QT)(n.proto3, a, "FastUpdateFileRequest.UpdateType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "DELETE"], [3, "MODIFY"]], 1);
      class z extends c {
        constructor(e) {
          super(), this.hash = "", this.unencryptedRelativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z, e, t);
        }
        static $() {
          return ["FastUpdateFileRequest.LocalFile|1 file #0|2 hash 9|3 unencrypted_relative_workspace_path 9", s.ZH];
        }
      }
      class H extends c {
        constructor(e) {
          super(), this.status = W.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H, e, t);
        }
        static $() {
          return ["FastUpdateFileResponse|1 status #0", W];
        }
      }
      var W = (0, i.QT)(n.proto3, a, "FastUpdateFileResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "EXPECTED_FAILURE"]], 1);
      class K extends c {
        constructor(e) {
          super(), this.codebaseId = "", this.partialPath = {
            case: void 0
          }, this.ancestorSpline = [], this.updateType = V.UNSPECIFIED, this.fileUpdates = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K, e, t);
        }
        static $() {
          return ["FastUpdateFileV2Request|1 client_repository_info #0|2 codebase_id 9|3 directory #1 partial_path|4 local_file #2 partial_path|5 ancestor_spline #1*|6 update_type #3|7 file_updates #4*", N, _, Y, V, Z];
        }
      }
      var V = (0, i.QT)(n.proto3, a, "FastUpdateFileV2Request.UpdateType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "DELETE"], [3, "MODIFY"], [4, "BATCH"]], 1);
      class Y extends c {
        constructor(e) {
          super(), this.hash = "", this.unencryptedRelativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["FastUpdateFileV2Request.LocalFile|1 file #0|2 hash 9|3 unencrypted_relative_workspace_path 9", s.ZH];
        }
      }
      class Z extends c {
        constructor(e) {
          super(), this.partialPath = {
            case: void 0
          }, this.ancestorSpline = [], this.updateType = V.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["FastUpdateFileV2Request.FileUpdate|1 directory #0 partial_path|2 local_file #1 partial_path|3 ancestor_spline #0*|4 update_type #2", _, Y, V];
        }
      }
      class Q extends c {
        constructor(e) {
          super(), this.status = X.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["FastUpdateFileV2Response|1 status #0", X];
        }
      }
      var X = (0, i.QT)(n.proto3, a, "FastUpdateFileV2Response.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "EXPECTED_FAILURE"]], 1);
      class ee extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ee, e, t);
        }
        static $() {
          return ["GetUploadLimitsRequest|1 repository #0?", Se];
        }
      }
      class te extends c {
        constructor(e) {
          super(), this.softLimit = 0, this.hardLimit = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(te, e, t);
        }
        static $() {
          return ["GetUploadLimitsResponse|1 soft_limit 5|2 hard_limit 5"];
        }
      }
      class re extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(re, e, t);
        }
        static $() {
          return ["GetNumFilesToSendRequest|1 repository #0", Se];
        }
      }
      class ne extends c {
        constructor(e) {
          super(), this.numFiles = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ne, e, t);
        }
        static $() {
          return ["GetNumFilesToSendResponse|1 num_files 5"];
        }
      }
      class se extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(se, e, t);
        }
        static $() {
          return ["GetAvailableChunkingStrategiesRequest|1 repository #0", Se];
        }
      }
      class oe extends c {
        constructor(e) {
          super(), this.chunkingStrategies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oe, e, t);
        }
        static $() {
          return ["GetAvailableChunkingStrategiesResponse|1 chunking_strategies #0*", l];
        }
      }
      class ie extends c {
        constructor(e) {
          super(), this.texts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ie, e, t);
        }
        static $() {
          return ["GetEmbeddingsRequest|1 texts 9*"];
        }
      }
      class ae extends c {
        constructor(e) {
          super(), this.embeddings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ae, e, t);
        }
        static $() {
          return ["GetEmbeddingsResponse|2 embeddings #0*", ce];
        }
      }
      class ce extends c {
        constructor(e) {
          super(), this.embedding = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ce, e, t);
        }
        static $() {
          return ["GetEmbeddingsResponse.Embedding|1 embedding 2*"];
        }
      }
      n.proto3;
      n.proto3;
      n.proto3;
      n.proto3;
      n.proto3;
      n.proto3;
      n.proto3;
      n.proto3;
      class le extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(le, e, t);
        }
        static $() {
          return ["RemoveRepositoryRequest|1 repository #0", Se];
        }
      }
      class ue extends c {
        constructor(e) {
          super(), this.status = de.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ue, e, t);
        }
        static $() {
          return ["RemoveRepositoryResponse|1 status #0", de];
        }
      }
      var de = (0, i.QT)(n.proto3, a, "RemoveRepositoryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "NOT_AUTHORIZED"], [3, "STARTED"], [4, "SUCCESS"]], 1);
      n.proto3;
      class pe extends c {
        constructor(e) {
          super(), this.query = "", this.topK = 0, this.rerank = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pe, e, t);
        }
        static $() {
          return ["SearchRepositoryRequest|1 query 9|2 repository #0|3 top_k 5|4 model_details #1|5 rerank 8|6 context_cache_request 8?|7 glob_filter 9?|8 not_glob_filter 9?|9 race_n_requests 5?|10 query_only_repo_access #2", Se, s.Gm, me];
        }
      }
      class me extends c {
        constructor(e) {
          super(), this.ownerAuthId = "", this.accessToken = "", this.userRepoOwner = "", this.userRepoName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(me, e, t);
        }
        static $() {
          return ["QueryOnlyRepoAccess|1 owner_auth_id 9|2 access_token 9|3 user_repo_owner 9|4 user_repo_name 9"];
        }
      }
      class he extends c {
        constructor(e) {
          super(), this.score = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new he().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new he().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new he().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(he, e, t);
        }
        static $() {
          return ["CodeResult|1 code_block #0|2 score 2", s.NG];
        }
      }
      class fe extends c {
        constructor(e) {
          super(), this.score = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fe, e, t);
        }
        static $() {
          return ["FileResult|1 file #0|2 score 2", s.ZH];
        }
      }
      class ge extends c {
        constructor(e) {
          super(), this.codeResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ge, e, t);
        }
        static $() {
          return ["SearchRepositoryResponse|1 code_results #0*", he];
        }
      }
      class ye extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ye, e, t);
        }
        static $() {
          return ["SemSearchRequest|1 request #0", pe];
        }
      }
      class we extends c {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new we().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new we().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new we().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(we, e, t);
        }
        static $() {
          return ["CodeResultWithClassificationInfo|1 code_result #0|2 line_number_classification #1?", he, ve];
        }
      }