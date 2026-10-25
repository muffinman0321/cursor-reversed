class D0 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.etag = "", this.sizeBytes = a.protoInt64.zero, this.lastModifiedMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D0, t, r);
      }
      static $() {
        return ["AgentStoreFileEntry|1 rel_path 9|2 etag 9|3 size_bytes 3|4 last_modified_ms 3"];
      }
    }
    class F0 extends m0 {
      constructor(t) {
        super(), this.agentId = "", this.tombstoneMode = g0.UNSPECIFIED, this.tombstonesSinceMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F0, t, r);
      }
      static $() {
        return ["ListAgentStoreFilesRequest|1 agent_id 9|2 share_id 9?|3 store_id 9?|4 tombstone_mode #0|5 tombstones_since_ms 3", g0];
      }
    }
    class L0 extends m0 {
      constructor(t) {
        super(), this.files = [], this.tombstones = [], this.listingComplete = !1, this.tombstoneWatermarkMs = a.protoInt64.zero, this.tombstoneFloorMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L0, t, r);
      }
      static $() {
        return ["ListAgentStoreFilesResponse|1 files #0*|2 tombstones #1*|3 listing_complete 8|4 tombstone_watermark_ms 3|5 tombstone_floor_ms 3", D0, G0];
      }
    }
    class G0 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.tombstoneEtag = "", this.deletedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G0, t, r);
      }
      static $() {
        return ["AgentStoreTombstone|1 rel_path 9|2 tombstone_etag 9|3 deleted_at_ms 3"];
      }
    }
    class z0 extends m0 {
      constructor(t) {
        super(), this.relativePath = "", this.pageSize = 0, this.pageToken = "", this.preferCompleteFlatStore = !1, this.tombstoneMode = g0.UNSPECIFIED, this.tombstonesSinceMs = a.protoInt64.zero, this.ifVersionEqual = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z0, t, r);
      }
      static $() {
        return ["ListAgentStoreDirectoryRequest|1 store_id 9?|2 share_id 9?|3 relative_path 9|4 page_size 5|5 page_token 9|6 prefer_complete_flat_store 8|7 tombstone_mode #0|8 tombstones_since_ms 3|9 if_version_equal 9", g0];
      }
    }
    class K0 extends m0 {
      constructor(t) {
        super(), this.files = [], this.subdirs = [], this.nextPageToken = "", this.mode = _0.UNSPECIFIED, this.tombstones = [], this.removedSubdirs = [], this.listingComplete = !1, this.tombstoneWatermarkMs = a.protoInt64.zero, this.tombstoneFloorMs = a.protoInt64.zero, this.version = "", this.notModified = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K0, t, r);
      }
      static $() {
        return ["ListAgentStoreDirectoryResponse|1 files #0*|2 subdirs 9*|3 next_page_token 9|4 mode #1|5 tombstones #2*|6 removed_subdirs 9*|7 listing_complete 8|8 tombstone_watermark_ms 3|9 tombstone_floor_ms 3|10 version 9|11 not_modified 8", D0, _0, G0];
      }
    }
    class j0 extends m0 {
      constructor(t) {
        super(), this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j0, t, r);
      }
      static $() {
        return ["CheckAgentStoreVersionsRequest|1 entries #0*", V0];
      }
    }
    class V0 extends m0 {
      constructor(t) {
        super(), this.requestId = "", this.token = "", this.version = "", this.preferCompleteFlatStore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V0, t, r);
      }
      static $() {
        return ["CheckAgentStoreVersionsRequest.Entry|1 request_id 9|2 store_id 9?|3 share_id 9?|4 token 9|5 version 9|6 prefer_complete_flat_store 8"];
      }
    }
    class H0 extends m0 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H0, t, r);
      }
      static $() {
        return ["CheckAgentStoreVersionsResponse|1 results #0*", Q0];
      }
    }
    var W0 = (0, u.QT)(a.proto3, l0, "CheckAgentStoreVersionsResponse.Status", [[0, "UNSPECIFIED"], [1, "UNCHANGED"], [2, "CHANGED"], [3, "UNAUTHORIZED"], [4, "ERROR"]], 1);
    class Q0 extends m0 {
      constructor(t) {
        super(), this.requestId = "", this.status = W0.UNSPECIFIED, this.version = "", this.tombstoneWatermarkMs = a.protoInt64.zero, this.tombstoneFloorMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q0, t, r);
      }
      static $() {
        return ["CheckAgentStoreVersionsResponse.Result|1 request_id 9|2 status #0|3 version 9|4 tombstone_watermark_ms 3|5 tombstone_floor_ms 3", W0];
      }
    }
    class Y0 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.url = "", this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y0, t, r);
      }
      static $() {
        return ["AgentStoreReadInstruction|1 rel_path 9|2 url 9|3 expires_at_ms 3"];
      }
    }
    class X0 extends m0 {
      constructor(t) {
        super(), this.agentId = "", this.relPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X0, t, r);
      }
      static $() {
        return ["PresignAgentStoreReadsRequest|1 agent_id 9|2 rel_paths 9*|3 share_id 9?|4 store_id 9?"];
      }
    }
    class Z0 extends m0 {
      constructor(t) {
        super(), this.instructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z0().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z0().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z0().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z0, t, r);
      }
      static $() {
        return ["PresignAgentStoreReadsResponse|1 instructions #0*", Y0];
      }
    }
    class t9 extends m0 {
      constructor(t) {
        super(), this.partNumber = 0, this.offsetBytes = a.protoInt64.zero, this.sizeBytes = a.protoInt64.zero, this.checksumSha256 = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartUploadPartDescriptor|1 part_number 13|2 offset_bytes 3|3 size_bytes 3|4 checksum_sha256 12"];
      }
    }
    class r9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.sizeBytes = a.protoInt64.zero, this.sha = "", this.precondition = {
          case: void 0
        }, this.multipartParts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r9, t, r);
      }
      static $() {
        return ["AgentStoreWriteFileEntry|1 rel_path 9|2 size_bytes 3|3 sha 9|4 base_etag 9 precondition|5 expect_absent 8 precondition|6 multipart_parts #0*", t9];
      }
    }
    class e9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.url = "", this.headers = {}, this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e9, t, r);
      }
      static $() {
        return ["AgentStoreConflictWriteInstruction|1 rel_path 9|2 url 9|3 headers 9,9|4 expires_at_ms 3|5 multipart #0?", i9];
      }
    }
    class n9 extends m0 {
      constructor(t) {
        super(), this.conflictRelPath = "", this.lockExpiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n9, t, r);
      }
      static $() {
        return ["AgentStoreLockRedirect|1 holder #0?|2 conflict_rel_path 9|3 lock_expires_at_ms 3", B9];
      }
    }
    class s9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.url = "", this.headers = {}, this.expiresAtMs = a.protoInt64.zero, this.primaryPreconditionFailed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s9, t, r);
      }
      static $() {
        return ["AgentStoreWriteInstruction|1 rel_path 9|2 url 9|3 headers 9,9|4 expires_at_ms 3|5 conflict #0?|6 lock_redirect #1?|7 multipart #2?|8 primary_precondition_failed 8", e9, n9, i9];
      }
    }
    class i9 extends m0 {
      constructor(t) {
        super(), this.parts = [], this.partUrlsExpiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartWriteInstruction|1 context #0|2 parts #1*|3 part_urls_expires_at_ms 3", a9, o9];
      }
    }
    class o9 extends m0 {
      constructor(t) {
        super(), this.partNumber = 0, this.url = "", this.headers = {}, this.offsetBytes = a.protoInt64.zero, this.sizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartUploadPartInstruction|1 part_number 13|2 url 9|3 headers 9,9|4 offset_bytes 3|5 size_bytes 3"];
      }
    }
    class a9 extends m0 {
      constructor(t) {
        super(), this.uploadId = "", this.storeId = "", this.relPath = "", this.sizeBytes = a.protoInt64.zero, this.sha = "", this.expectedPartCount = 0, this.precondition = {
          case: void 0
        }, this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartUploadContext|1 upload_id 9|2 store_id 9|3 rel_path 9|4 size_bytes 3|5 sha 9|6 expected_part_count 13|7 base_etag 9 precondition|8 expect_absent 8 precondition|9 session_id 9"];
      }
    }
    class u9 extends m0 {
      constructor(t) {
        super(), this.agentId = "", this.files = [], this.supportsSignedContentLength = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u9, t, r);
      }
      static $() {
        return ["PresignAgentStoreWritesRequest|1 agent_id 9|2 files #0*|3 store_id 9?|4 lock_token 9?|5 lock_client_uuid 9?|6 supports_signed_content_length 8", r9];
      }
    }
    class c9 extends m0 {
      constructor(t) {
        super(), this.instructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c9, t, r);
      }
      static $() {
        return ["PresignAgentStoreWritesResponse|1 instructions #0*", s9];
      }
    }
    class l9 extends m0 {
      constructor(t) {
        super(), this.partNumber = 0, this.etag = "", this.checksumSha256 = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartUploadedPart|1 part_number 13|2 etag 9|3 checksum_sha256 12"];
      }
    }
    class m9 extends m0 {
      constructor(t) {
        super(), this.parts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartWriteCompletion|1 context #0|2 parts #1*", a9, l9];
      }
    }
    class d9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.completions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d9, t, r);
      }
      static $() {
        return ["CompleteAgentStoreMultipartWritesRequest|1 store_id 9|2 completions #0*", m9];
      }
    }
    class f9 extends m0 {
      constructor(t) {
        super(), this.etag = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartWriteSuccess|1 etag 9"];
      }
    }
    class p9 extends m0 {
      constructor(t) {
        super(), this.code = y0.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartOperationFailure|1 code #0", y0];
      }
    }
    class h9 extends m0 {
      constructor(t) {
        super(), this.inputIndex = 0, this.relPath = "", this.outcome = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartWriteResult|1 input_index 13|2 rel_path 9|3 success #0 outcome|4 failure #1 outcome", f9, p9];
      }
    }
    class g9 extends m0 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g9, t, r);
      }
      static $() {
        return ["CompleteAgentStoreMultipartWritesResponse|1 results #0*", h9];
      }
    }
    class _9 extends m0 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartWriteAbort|1 context #0", a9];
      }
    }
    class y9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.uploads = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y9, t, r);
      }
      static $() {
        return ["AbortAgentStoreMultipartWritesRequest|1 store_id 9|2 uploads #0*", _9];
      }
    }
    class w9 extends m0 {
      constructor(t) {
        super(), this.alreadyFinished = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartAbortSuccess|1 already_finished 8"];
      }
    }
    class J9 extends m0 {
      constructor(t) {
        super(), this.inputIndex = 0, this.relPath = "", this.outcome = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J9, t, r);
      }
      static $() {
        return ["AgentStoreMultipartAbortResult|1 input_index 13|2 rel_path 9|3 success #0 outcome|4 failure #1 outcome", w9, p9];
      }
    }
    class S9 extends m0 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S9, t, r);
      }
      static $() {
        return ["AbortAgentStoreMultipartWritesResponse|1 results #0*", J9];
      }
    }
    class B9 extends m0 {
      constructor(t) {
        super(), this.clientUuid = "", this.pid = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B9, t, r);
      }
      static $() {
        return ["AgentStoreFileLockHolder|1 client_uuid 9|2 pid 13"];
      }
    }
    class q9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.relPath = "", this.acquisitionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q9, t, r);
      }
      static $() {
        return ["AcquireAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9|3 holder #0|4 acquisition_id 9|5 ttl_seconds 3?", B9];
      }
    }
    class b9 extends m0 {
      constructor(t) {
        super(), this.acquired = !1, this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b9, t, r);
      }
      static $() {
        return ["AcquireAgentStoreFileLockResponse|1 acquired 8|2 lock_token 9?|3 current_holder #0?|4 expires_at_ms 3", B9];
      }
    }
    class v9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.relPath = "", this.lockToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v9, t, r);
      }
      static $() {
        return ["RenewAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9|3 lock_token 9"];
      }
    }
    class k9 extends m0 {
      constructor(t) {
        super(), this.renewed = !1, this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k9, t, r);
      }
      static $() {
        return ["RenewAgentStoreFileLockResponse|1 renewed 8|2 expires_at_ms 3"];
      }
    }
    class P9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.relPath = "", this.lockToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P9, t, r);
      }
      static $() {
        return ["ReleaseAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9|3 lock_token 9"];
      }
    }
    class I9 extends m0 {
      constructor(t) {
        super(), this.released = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I9, t, r);
      }
      static $() {
        return ["ReleaseAgentStoreFileLockResponse|1 released 8"];
      }
    }
    class T9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.relPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T9, t, r);
      }
      static $() {
        return ["GetAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9"];
      }
    }
    class x9 extends m0 {
      constructor(t) {
        super(), this.held = !1, this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x9, t, r);
      }
      static $() {
        return ["GetAgentStoreFileLockResponse|1 held 8|2 holder #0?|3 expires_at_ms 3", B9];
      }
    }
    class E9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.baseEtag = "", this.deleteCurrent = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E9, t, r);
      }
      static $() {
        return ["AgentStoreDeleteFileEntry|1 rel_path 9|2 base_etag 9|3 mutation_id 9?|4 delete_current 8"];
      }
    }
    class R9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.status = w0.UNSPECIFIED, this.tombstoneEtag = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R9, t, r);
      }
      static $() {
        return ["AgentStoreDeleteFileResult|1 rel_path 9|2 status #0|3 tombstone_etag 9|4 current_etag 9?", w0];
      }
    }
    class C9 extends m0 {
      constructor(t) {
        super(), this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C9, t, r);
      }
      static $() {
        return ["DeleteAgentStoreFilesRequest|1 store_id 9?|2 files #0*", E9];
      }
    }
    class U9 extends m0 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U9, t, r);
      }
      static $() {
        return ["DeleteAgentStoreFilesResponse|1 results #0*", R9];
      }
    }
    class A9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A9, t, r);
      }
      static $() {
        return ["RmdirAgentStoreRequest|1 store_id 9?|2 share_id 9?|3 rel_path 9"];
      }
    }
    class O9 extends m0 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O9, t, r);
      }
      static $() {
        return ["RmdirAgentStoreResponse"];
      }
    }
    class N9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.tombstoneEtag = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N9, t, r);
      }
      static $() {
        return ["AgentStoreUndeleteFileEntry|1 rel_path 9|2 tombstone_etag 9|3 mutation_id 9?"];
      }
    }
    class M9 extends m0 {
      constructor(t) {
        super(), this.relPath = "", this.status = J0.UNSPECIFIED, this.restoredEtag = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M9, t, r);
      }
      static $() {
        return ["AgentStoreUndeleteFileResult|1 rel_path 9|2 status #0|3 restored_etag 9|4 current_etag 9?", J0];
      }
    }
    class $9 extends m0 {
      constructor(t) {
        super(), this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($9, t, r);
      }
      static $() {
        return ["UndeleteAgentStoreFilesRequest|1 store_id 9?|2 files #0*", N9];
      }
    }
    class D9 extends m0 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D9, t, r);
      }
      static $() {
        return ["UndeleteAgentStoreFilesResponse|1 results #0*", M9];
      }
    }
    class F9 extends m0 {
      constructor(t) {
        super(), this.storeId = "", this.pageSize = 0, this.pageToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F9, t, r);
      }
      static $() {
        return ["ListAgentStoreTombstonesRequest|1 store_id 9|2 page_size 5|3 page_token 9"];
      }
    }
    class L9 extends m0 {
      constructor(t) {
        super(), this.tombstones = [], this.nextPageToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L9, t, r);
      }
      static $() {
        return ["ListAgentStoreTombstonesResponse|1 tombstones #0*|2 next_page_token 9", G0];
      }
    }