class bh extends ct {
        constructor(e) {
          super(), this.totalConnected = 0, this.inUse = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bh, e, t);
        }
        static $() {
          return ["TeamWorkerSummary|1 total_connected 5|2 in_use 5"];
        }
      }
      class Sh extends ct {
        constructor(e) {
          super(), this.totalConnected = 0, this.maxWorkers = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sh, e, t);
        }
        static $() {
          return ["TeamWorkerLimitSummary|1 total_connected 5|2 max_workers 5"];
        }
      }
      class kh extends ct {
        constructor(e) {
          super(), this.workerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kh, e, t);
        }
        static $() {
          return ["GetPrivateWorkerRequest|1 worker_id 9"];
        }
      }
      class xh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xh, e, t);
        }
        static $() {
          return ["GetPrivateWorkerResponse|1 worker #0", Vm];
        }
      }
      class Eh extends ct {
        constructor(e) {
          super(), this.workerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eh, e, t);
        }
        static $() {
          return ["ReleasePrivateWorkerRequest|1 worker_id 9"];
        }
      }
      class Ih extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ih().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ih().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ih().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ih, e, t);
        }
        static $() {
          return ["ReleasePrivateWorkerResponse"];
        }
      }
      class Th extends ct {
        constructor(e) {
          super(), this.bcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Th().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Th().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Th().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Th, e, t);
        }
        static $() {
          return ["BatchRefreshPullRequestStatusRequest|1 bc_ids 9*"];
        }
      }
      class Ch extends ct {
        constructor(e) {
          super(), this.results = {}, this.failedBcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ch().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ch().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ch().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ch, e, t);
        }
        static $() {
          return ["BatchRefreshPullRequestStatusResponse|1 results 9,#0|2 failed_bc_ids 9*", Id];
        }
      }
      class Ph extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ph().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ph().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ph().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ph, e, t);
        }
        static $() {
          return ["AttachAgentStartupTraceRequest|1 bc_id 9|2 last_event_id 9?"];
        }
      }
      class Ah extends ct {
        constructor(e) {
          super(), this.eventId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ah().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ah().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ah().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ah, e, t);
        }
        static $() {
          return ["AttachAgentStartupTraceResponse|1 event_id 9|3 trace_event #0", tt];
        }
      }
      class Rh extends ct {
        constructor(e) {
          super(), this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rh, e, t);
        }
        static $() {
          return ["CloudCanvasDiagnostic|1 message 9|2 code 9?|3 severity 5?|4 range #0?", Mh];
        }
      }
      class Mh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mh, e, t);
        }
        static $() {
          return ["CloudCanvasDiagnosticRange|1 start #0|2 end #0", Jh];
        }
      }
      class Jh extends ct {
        constructor(e) {
          super(), this.line = 0, this.character = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jh, e, t);
        }
        static $() {
          return ["CloudCanvasDiagnosticPosition|1 line 5|2 character 5"];
        }
      }
      class Oh extends ct {
        constructor(e) {
          super(), this.source = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oh, e, t);
        }
        static $() {
          return ["WriteCanvasRequest|1 source 9|2 canvas_id 9?|3 title 9?|4 if_match 9?"];
        }
      }
      class Bh extends ct {
        constructor(e) {
          super(), this.canvasId = "", this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bh, e, t);
        }
        static $() {
          return ["WriteCanvasOk|1 canvas_id 9|2 title 9?|3 url 9|4 etag 9?"];
        }
      }
      class Dh extends ct {
        constructor(e) {
          super(), this.reason = yr.UNSPECIFIED, this.diagnostics = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dh, e, t);
        }
        static $() {
          return ["WriteCanvasFailure|1 reason #0|2 diagnostics #1*|3 detail 9?", yr, Rh];
        }
      }
      class qh extends ct {
        constructor(e) {
          super(), this.outcome = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qh, e, t);
        }
        static $() {
          return ["WriteCanvasResponse|1 ok #0 outcome|2 failure #1 outcome", Bh, Dh];
        }
      }
      class Nh extends ct {
        constructor(e) {
          super(), this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nh, e, t);
        }
        static $() {
          return ["ReadCanvasRequest|1 canvas_id 9|2 store_id 9?"];
        }
      }
      class Fh extends ct {
        constructor(e) {
          super(), this.canvasId = "", this.url = "", this.source = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fh, e, t);
        }
        static $() {
          return ["ReadCanvasOk|1 canvas_id 9|2 title 9?|3 url 9|4 source 9|5 etag 9?"];
        }
      }
      class Uh extends ct {
        constructor(e) {
          super(), this.reason = wr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uh, e, t);
        }
        static $() {
          return ["ReadCanvasFailure|1 reason #0|2 detail 9?", wr];
        }
      }
      class Lh extends ct {
        constructor(e) {
          super(), this.outcome = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lh, e, t);
        }
        static $() {
          return ["ReadCanvasResponse|1 ok #0 outcome|2 failure #1 outcome", Fh, Uh];
        }
      }
      class $h extends ct {
        constructor(e) {
          super(), this.partNumber = 0, this.url = "", this.offsetBytes = n.protoInt64.zero, this.sizeBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($h, e, t);
        }
        static $() {
          return ["PromptUploadPart|1 part_number 5|2 url 9|3 offset_bytes 3|4 size_bytes 3"];
        }
      }
      class jh extends ct {
        constructor(e) {
          super(), this.filename = "", this.mimeType = "", this.contentLengthBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jh, e, t);
        }
        static $() {
          return ["PresignPromptUploadRequest|1 filename 9|2 mime_type 9|3 content_length_bytes 3|4 team_id 5?"];
        }
      }
      class Gh extends ct {
        constructor(e) {
          super(), this.uploadId = "", this.urlsExpireAtMs = n.protoInt64.zero, this.upload = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gh, e, t);
        }
        static $() {
          return ["PresignPromptUploadResponse|1 upload_id 9|3 urls_expire_at_ms 3|5 multipart #0 upload", zh];
        }
      }
      class zh extends ct {
        constructor(e) {
          super(), this.s3UploadId = "", this.parts = [], this.partSizeBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zh, e, t);
        }
        static $() {
          return ["PresignPromptUploadResponse.Multipart|1 s3_upload_id 9|2 parts #0*|3 part_size_bytes 3", $h];
        }
      }
      class Wh extends ct {
        constructor(e) {
          super(), this.uploadId = "", this.s3UploadId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wh, e, t);
        }
        static $() {
          return ["CompletePromptUploadRequest|1 upload_id 9|2 s3_upload_id 9"];
        }
      }
      class Hh extends ct {
        constructor(e) {
          super(), this.status = vr.UNSPECIFIED, this.sizeBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hh, e, t);
        }
        static $() {
          return ["CompletePromptUploadResponse|1 status #0|2 size_bytes 3", vr];
        }
      }
      class Kh extends ct {
        constructor(e) {
          super(), this.uploadId = "", this.s3UploadId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kh, e, t);
        }
        static $() {
          return ["AbortPromptUploadRequest|1 upload_id 9|2 s3_upload_id 9"];
        }
      }
      class Vh extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vh, e, t);
        }
        static $() {
          return ["AbortPromptUploadResponse"];
        }
      }
      class Yh extends ct {
        constructor(e) {
          super(), this.publicId = "", this.name = "", this.scope = _r.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.secretCount = 0, this.canManage = !1, this.canAttach = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yh, e, t);
        }
        static $() {
          return ["Keyring|1 public_id 9|2 name 9|3 scope #0|4 owning_team 5?|5 owning_user 5?|6 created_at_ms 3|7 updated_at_ms 3|8 secret_count 5|9 created_by_user_id 5?|10 can_manage 8|11 can_attach 8", _r];
        }
      }
      class Qh extends ct {
        constructor(e) {
          super(), this.mode = br.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qh, e, t);
        }
        static $() {
          return ["ListKeyringsRequest|1 mode #0", br];
        }
      }
      class Xh extends ct {
        constructor(e) {
          super(), this.keyrings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xh, e, t);
        }
        static $() {
          return ["ListKeyringsResponse|1 keyrings #0*", Yh];
        }
      }
      class Zh extends ct {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zh, e, t);
        }
        static $() {
          return ["GetKeyringRequest|1 public_id 9"];
        }
      }
      class ef extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ef().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ef().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ef().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ef, e, t);
        }
        static $() {
          return ["GetKeyringResponse|1 keyring #0?", Yh];
        }
      }
      class tf extends ct {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tf, e, t);
        }
        static $() {
          return ["CreateKeyringRequest|1 name 9"];
        }
      }
      class rf extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rf, e, t);
        }
        static $() {
          return ["CreateKeyringResponse|1 keyring #0", Yh];
        }
      }
      class nf extends ct {
        constructor(e) {
          super(), this.name = "", this.secretNames = [], this.initialGrants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nf, e, t);
        }
        static $() {
          return ["CreateKeyringFromTeamSecretsRequest|1 name 9|2 secret_names 9*|3 initial_grants #0*", bf];
        }
      }
      class sf extends ct {
        constructor(e) {
          super(), this.copiedSecretCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sf, e, t);
        }
        static $() {
          return ["CreateKeyringFromTeamSecretsResponse|1 keyring #0|2 copied_secret_count 5", Yh];
        }
      }
      class of extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.secretNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new of().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new of().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new of().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(of, e, t);
        }
        static $() {
          return ["CopyTeamSecretsToKeyringRequest|1 keyring_public_id 9|2 secret_names 9*"];
        }
      }
      class af extends ct {
        constructor(e) {
          super(), this.copiedSecretCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new af().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new af().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new af().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(af, e, t);
        }
        static $() {
          return ["CopyTeamSecretsToKeyringResponse|1 copied_secret_count 5"];
        }
      }
      class cf extends ct {
        constructor(e) {
          super(), this.publicId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cf, e, t);
        }
        static $() {
          return ["RenameKeyringRequest|1 public_id 9|2 name 9"];
        }
      }
      class lf extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lf, e, t);
        }
        static $() {
          return ["RenameKeyringResponse|1 keyring #0", Yh];
        }
      }
      class uf extends ct {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uf, e, t);
        }
        static $() {
          return ["DeleteKeyringRequest|1 public_id 9"];
        }
      }
      class df extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new df().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new df().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new df().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(df, e, t);
        }
        static $() {
          return ["DeleteKeyringResponse"];
        }
      }
      class pf extends ct {
        constructor(e) {
          super(), this.name = "", this.level = Ge.zeL.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pf, e, t);
        }
        static $() {
          return ["KeyringSecret|1 name 9|2 level #0|3 created_at_ms 3|4 updated_at_ms 3", Ge.zeL];
        }
      }
      class mf extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mf, e, t);
        }
        static $() {
          return ["ListKeyringSecretsRequest|1 keyring_public_id 9"];
        }
      }
      class hf extends ct {
        constructor(e) {
          super(), this.secrets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hf, e, t);
        }
        static $() {
          return ["ListKeyringSecretsResponse|1 secrets #0*", pf];
        }
      }
      class ff extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.name = "", this.value = "", this.level = Ge.zeL.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ff().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ff().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ff().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ff, e, t);
        }
        static $() {
          return ["CreateKeyringSecretRequest|1 keyring_public_id 9|2 name 9|3 value 9|4 level #0", Ge.zeL];
        }
      }
      class gf extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gf, e, t);
        }
        static $() {
          return ["CreateKeyringSecretResponse"];
        }
      }
      class yf extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yf, e, t);
        }
        static $() {
          return ["UpdateKeyringSecretRequest|1 keyring_public_id 9|2 name 9|3 value 9?|4 level #0?", Ge.zeL];
        }
      }
      class wf extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wf, e, t);
        }
        static $() {
          return ["UpdateKeyringSecretResponse"];
        }
      }
      class vf extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vf, e, t);
        }
        static $() {
          return ["RevokeKeyringSecretRequest|1 keyring_public_id 9|2 name 9"];
        }
      }
      class _f extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_f, e, t);
        }
        static $() {
          return ["RevokeKeyringSecretResponse"];
        }
      }
      class bf extends ct {
        constructor(e) {
          super(), this.principalType = Sr.UNSPECIFIED, this.principalId = "", this.accessLevel = kr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bf, e, t);
        }
        static $() {
          return ["KeyringGrant|1 principal_type #0|2 principal_id 9|3 access_level #1", Sr, kr];
        }
      }
      class Sf extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sf, e, t);
        }
        static $() {
          return ["ListKeyringGrantsRequest|1 keyring_public_id 9"];
        }
      }
      class kf extends ct {
        constructor(e) {
          super(), this.grants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kf, e, t);
        }
        static $() {
          return ["ListKeyringGrantsResponse|1 grants #0*", bf];
        }
      }
      class xf extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.principalType = Sr.UNSPECIFIED, this.principalId = "", this.accessLevel = kr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xf, e, t);
        }
        static $() {
          return ["GrantKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9|4 access_level #1", Sr, kr];
        }
      }
      class Ef extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ef().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ef().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ef().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ef, e, t);
        }
        static $() {
          return ["GrantKeyringPermissionsResponse"];
        }
      }