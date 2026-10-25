65610(e, t, r) {
      "use strict";

      r.d(t, {
        KC: () => a,
        MZ: () => l,
        ci: () => c,
        wP: () => u
      });
      var n = r(13342),
        s = r(8592);
      const o = "aiserver.v1.";
      class i extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return o;
        }
      }
      class a extends i {
        constructor(e) {
          super(), this.prefixUrl = "", this.docName = "", this.isDifferentPrefixOrigin = !1, this.truePrefixUrl = "", this.public = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["DocumentationMetadata|1 prefix_url 9|2 doc_name 9|3 is_different_prefix_origin 8|4 true_prefix_url 9|5 public 8|6 team_id 5?"];
        }
      }
      class c extends i {
        constructor(e) {
          super(), this.docName = "", this.pageUrl = "", this.documentationChunk = "", this.score = 0, this.pageTitle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["DocumentationChunk|1 doc_name 9|2 page_url 9|3 documentation_chunk 9|4 score 2|5 page_title 9"];
        }
      }
      class l extends i {
        constructor(e) {
          super(), this.docIdentifier = "", this.query = "", this.topK = 0, this.rerankResults = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l, e, t);
        }
        static $() {
          return ["DocumentationQueryRequest|1 doc_identifier 9|2 query 9|3 top_k 13|4 rerank_results 8"];
        }
      }
      class u extends i {
        constructor(e) {
          super(), this.docIdentifier = "", this.docName = "", this.docChunks = [], this.status = d.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["DocumentationQueryResponse|1 doc_identifier 9|2 doc_name 9|3 doc_chunks #0*|4 status #1", c, d];
        }
      }
      var d = (0, s.QT)(n.proto3, o, "DocumentationQueryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "SUCCESS"], [3, "FAILURE"]], 1);
    },
    66637(e, t, r) {
      "use strict";

      r.d(t, {
        Gk: () => h,
        LD: () => v,
        M5: () => x,
        Ou: () => k,
        Yb: () => f,
        Zt: () => C,
        e9: () => y,
        h7: () => w,
        iz: () => g,
        m3: () => p,
        oF: () => I,
        sR: () => b,
        uh: () => u,
        vr: () => E,
        wY: () => d
      });
      var n = r(13342),
        s = r(67918),
        o = r(8592);
      const i = "aiserver.v1.";
      class a extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return i;
        }
      }
      var c = (0, o.QT)(n.proto3, i, "FSUploadErrorType", [[0, "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"], [1, "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"], [2, "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"]]),
        l = (0, o.QT)(n.proto3, i, "FSSyncErrorType", [[0, "FS_SYNC_ERROR_TYPE_UNSPECIFIED"], [1, "FS_SYNC_ERROR_TYPE_NON_EXISTANT"], [2, "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"]]);
      class u extends a {
        constructor(e) {
          super(), this.uuid = "", this.relativeWorkspacePath = "", this.contents = "", this.modelVersion = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["FSUploadFileRequest|1 uuid 9|2 relative_workspace_path 9|3 contents 9|4 model_version 5|5 sha256_hash 9?"];
        }
      }
      class d extends a {
        constructor(e) {
          super(), this.error = c.FS_UPLOAD_ERROR_TYPE_UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["FSUploadFileResponse|1 error #0", c];
        }
      }
      class p extends a {
        constructor(e) {
          super(), this.modelVersion = 0, this.relativeWorkspacePath = "", this.updates = [], this.expectedFileLength = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["FilesyncUpdateWithModelVersion|1 model_version 5|2 relative_workspace_path 9|3 updates #0*|4 expected_file_length 5", m];
        }
      }
      class m extends a {
        constructor(e) {
          super(), this.startPosition = 0, this.endPosition = 0, this.changeLength = 0, this.replacedString = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["SingleUpdateRequest|1 start_position 5|2 end_position 5|3 change_length 5|4 replaced_string 9|5 range #0", s._u];
        }
      }
      class h extends a {
        constructor(e) {
          super(), this.uuid = "", this.relativeWorkspacePath = "", this.modelVersion = 0, this.filesyncUpdates = [], this.sha256Hash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["FSSyncFileRequest|1 uuid 9|2 relative_workspace_path 9|3 model_version 5|4 filesync_updates #0*|5 sha256_hash 9", p];
        }
      }
      class f extends a {
        constructor(e) {
          super(), this.error = l.FS_SYNC_ERROR_TYPE_UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["FSSyncFileResponse|1 error #0", l];
        }
      }
      class g extends a {
        constructor(e) {
          super(), this.uuid = "", n.proto3.util.initPartial(e, this);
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
          return ["FSIsEnabledForUserRequest|1 uuid 9"];
        }
      }
      class y extends a {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["FSIsEnabledForUserResponse|1 enabled 8"];
        }
      }
      class w extends a {
        constructor(e) {
          super(), this.uuid = "", this.authId = "", this.relativeWorkspacePath = "", this.modelVersion = 0, this.filesyncUpdates = [], n.proto3.util.initPartial(e, this);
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
          return ["FSGetFileContentsRequest|1 uuid 9|2 auth_id 9|3 relative_workspace_path 9|4 model_version 5|5 filesync_updates #0*|6 sha256_hash 9?|7 earliest_time #1?", p, n.Timestamp];
        }
      }
      class v extends a {
        constructor(e) {
          super(), this.contents = "", n.proto3.util.initPartial(e, this);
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
          return ["FSGetFileContentsResponse|1 contents 9|2 sha256_hash 9?"];
        }
      }
      class _ extends a {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.required = !1, n.proto3.util.initPartial(e, this);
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
          return ["FileRequest|1 relative_workspace_path 9|2 requested_version 5?|3 sha256_hash 9?|4 required 8|5 earliest_time #0?", n.Timestamp];
        }
      }
      class b extends a {
        constructor(e) {
          super(), this.authId = "", this.filesyncUpdates = [], this.fileRequests = [], this.getAllRecentFiles = !1, n.proto3.util.initPartial(e, this);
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
          return ["FSGetMultiFileContentsRequest|1 auth_id 9|2 filesync_updates #0*|3 file_requests #1*|4 get_all_recent_files 8", p, _];
        }
      }
      class S extends a {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", this.modelVersion = 0, n.proto3.util.initPartial(e, this);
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
          return ["FileRetrieved|1 relative_workspace_path 9|2 contents 9|3 model_version 5|4 last_modified #0", n.Timestamp];
        }
      }
      class k extends a {
        constructor(e) {
          super(), this.files = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["FSGetMultiFileContentsResponse|1 files #0*", S];
        }
      }
      class I extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["FSInternalHealthCheckRequest|1 from_server 8?"];
        }
      }
      class x extends a {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["FSInternalHealthCheckResponse|1 success 8"];
        }
      }
      class E extends a {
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
          return ["FSConfigRequest"];
        }
      }
      class C extends a {
        constructor(e) {
          super(), this.checkFilesyncHashPercent = 0, n.proto3.util.initPartial(e, this);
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
          return ["FSConfigResponse|1 check_filesync_hash_percent 2|2 rate_limiter_breaker_reset_time_ms 5?|3 rate_limiter_rps 5?|4 rate_limiter_burst_capacity 5?|5 max_recent_updates_stored 5?|6 max_model_version_cache_size 5?|7 max_file_size_to_sync_bytes 5?|8 sync_retry_max_attempts 5?|9 sync_retry_initial_delay_ms 5?|10 sync_retry_time_multiplier 5?|11 file_sync_status_max_cache_size 5?|12 successive_syncs_required_for_reliance 5?|13 extra_successful_syncs_needed_after_errors 5?|14 big_change_stripping_threshold_bytes 5?|15 last_n_updates_to_send 5?|16 file_sync_status_ttl_ms 5?|17 sync_debounce_ms 5?|18 sync_update_threshold 5?"];
        }
      }
    },
    4410(e, t, r) {
      "use strict";

      var n = r(8844),
        s = r(13342),
        o = r(82537);
      const i = {
        typeName: "aiserver.v1.InferenceService",
        methods: {
          stream: {
            name: "Stream",
            I: n.Zc,
            O: n.jK,
            kind: s.MethodKind.ServerStreaming
          },
          recordAgentFollowupClassification: {
            name: "RecordAgentFollowupClassification",
            I: n.yJ,
            O: s.Empty,
            kind: s.MethodKind.Unary
          },
          recordAgentPostTurnLabeling: {
            name: "RecordAgentPostTurnLabeling",
            I: n.kG,
            O: s.Empty,
            kind: s.MethodKind.Unary
          },
          runInference: {
            name: "RunInference",
            I: n.jR,
            O: n.fJ,
            kind: s.MethodKind.BiDiStreaming
          },
          runInferenceSSE: {
            name: "RunInferenceSSE",
            I: o.$r,
            O: n.fJ,
            kind: s.MethodKind.ServerStreaming
          },
          runInferencePoll: {
            name: "RunInferencePoll",
            I: o.hD,
            O: o.xy,
            kind: s.MethodKind.ServerStreaming
          }
        }
      };
      r.d(t, ["h", 0, i]);
    }