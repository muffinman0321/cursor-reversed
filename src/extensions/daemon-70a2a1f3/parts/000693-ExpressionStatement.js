AgentStoreWriteInstruction = class _AgentStoreWriteInstruction extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.url = "";
        this.headers = {};
        this.expiresAtMs = protoInt64.zero;
        this.primaryPreconditionFailed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreWriteInstruction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreWriteInstruction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreWriteInstruction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreWriteInstruction, a, b2);
      }
      static $() {
        return ["AgentStoreWriteInstruction|1 rel_path 9|2 url 9|3 headers 9,9|4 expires_at_ms 3|5 conflict #0?|6 lock_redirect #1?|7 multipart #2?|8 primary_precondition_failed 8", AgentStoreConflictWriteInstruction, AgentStoreLockRedirect, AgentStoreMultipartWriteInstruction];
      }
    };
    AgentStoreMultipartWriteInstruction = class _AgentStoreMultipartWriteInstruction extends __protoMessage3141 {
      constructor(data) {
        super();
        this.parts = [];
        this.partUrlsExpiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartWriteInstruction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartWriteInstruction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartWriteInstruction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteInstruction, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartWriteInstruction|1 context #0|2 parts #1*|3 part_urls_expires_at_ms 3", AgentStoreMultipartUploadContext, AgentStoreMultipartUploadPartInstruction];
      }
    };
    AgentStoreMultipartUploadPartInstruction = class _AgentStoreMultipartUploadPartInstruction extends __protoMessage3141 {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.url = "";
        this.headers = {};
        this.offsetBytes = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartUploadPartInstruction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartUploadPartInstruction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartUploadPartInstruction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadPartInstruction, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartUploadPartInstruction|1 part_number 13|2 url 9|3 headers 9,9|4 offset_bytes 3|5 size_bytes 3"];
      }
    };
    AgentStoreMultipartUploadContext = class _AgentStoreMultipartUploadContext extends __protoMessage3141 {
      constructor(data) {
        super();
        this.uploadId = "";
        this.storeId = "";
        this.relPath = "";
        this.sizeBytes = protoInt64.zero;
        this.sha = "";
        this.expectedPartCount = 0;
        this.precondition = {
          case: void 0
        };
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartUploadContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartUploadContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartUploadContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadContext, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartUploadContext|1 upload_id 9|2 store_id 9|3 rel_path 9|4 size_bytes 3|5 sha 9|6 expected_part_count 13|7 base_etag 9 precondition|8 expect_absent 8 precondition|9 session_id 9"];
      }
    };
    PresignAgentStoreWritesRequest = class _PresignAgentStoreWritesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.agentId = "";
        this.files = [];
        this.supportsSignedContentLength = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignAgentStoreWritesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignAgentStoreWritesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignAgentStoreWritesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreWritesRequest, a, b2);
      }
      static $() {
        return ["PresignAgentStoreWritesRequest|1 agent_id 9|2 files #0*|3 store_id 9?|4 lock_token 9?|5 lock_client_uuid 9?|6 supports_signed_content_length 8", AgentStoreWriteFileEntry];
      }
    };
    PresignAgentStoreWritesResponse = class _PresignAgentStoreWritesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.instructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignAgentStoreWritesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignAgentStoreWritesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignAgentStoreWritesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreWritesResponse, a, b2);
      }
      static $() {
        return ["PresignAgentStoreWritesResponse|1 instructions #0*", AgentStoreWriteInstruction];
      }
    };
    AgentStoreMultipartUploadedPart = class _AgentStoreMultipartUploadedPart extends __protoMessage3141 {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.etag = "";
        this.checksumSha256 = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartUploadedPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartUploadedPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartUploadedPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadedPart, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartUploadedPart|1 part_number 13|2 etag 9|3 checksum_sha256 12"];
      }
    };
    AgentStoreMultipartWriteCompletion = class _AgentStoreMultipartWriteCompletion extends __protoMessage3141 {
      constructor(data) {
        super();
        this.parts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartWriteCompletion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartWriteCompletion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartWriteCompletion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteCompletion, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartWriteCompletion|1 context #0|2 parts #1*", AgentStoreMultipartUploadContext, AgentStoreMultipartUploadedPart];
      }
    };
    CompleteAgentStoreMultipartWritesRequest = class _CompleteAgentStoreMultipartWritesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.completions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteAgentStoreMultipartWritesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteAgentStoreMultipartWritesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteAgentStoreMultipartWritesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteAgentStoreMultipartWritesRequest, a, b2);
      }
      static $() {
        return ["CompleteAgentStoreMultipartWritesRequest|1 store_id 9|2 completions #0*", AgentStoreMultipartWriteCompletion];
      }
    };
    AgentStoreMultipartWriteSuccess = class _AgentStoreMultipartWriteSuccess extends __protoMessage3141 {
      constructor(data) {
        super();
        this.etag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartWriteSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartWriteSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartWriteSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteSuccess, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartWriteSuccess|1 etag 9"];
      }
    };
    AgentStoreMultipartOperationFailure = class _AgentStoreMultipartOperationFailure extends __protoMessage3141 {
      constructor(data) {
        super();
        this.code = AgentStoreMultipartOperationFailureCode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartOperationFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartOperationFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartOperationFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartOperationFailure, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartOperationFailure|1 code #0", AgentStoreMultipartOperationFailureCode];
      }
    };
    AgentStoreMultipartWriteResult = class _AgentStoreMultipartWriteResult extends __protoMessage3141 {
      constructor(data) {
        super();
        this.inputIndex = 0;
        this.relPath = "";
        this.outcome = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartWriteResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartWriteResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartWriteResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteResult, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartWriteResult|1 input_index 13|2 rel_path 9|3 success #0 outcome|4 failure #1 outcome", AgentStoreMultipartWriteSuccess, AgentStoreMultipartOperationFailure];
      }
    };
    CompleteAgentStoreMultipartWritesResponse = class _CompleteAgentStoreMultipartWritesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteAgentStoreMultipartWritesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteAgentStoreMultipartWritesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteAgentStoreMultipartWritesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteAgentStoreMultipartWritesResponse, a, b2);
      }
      static $() {
        return ["CompleteAgentStoreMultipartWritesResponse|1 results #0*", AgentStoreMultipartWriteResult];
      }
    };
    AgentStoreMultipartWriteAbort = class _AgentStoreMultipartWriteAbort extends __protoMessage3141 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartWriteAbort().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartWriteAbort().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartWriteAbort().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteAbort, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartWriteAbort|1 context #0", AgentStoreMultipartUploadContext];
      }
    };
    AbortAgentStoreMultipartWritesRequest = class _AbortAgentStoreMultipartWritesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.uploads = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortAgentStoreMultipartWritesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortAgentStoreMultipartWritesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortAgentStoreMultipartWritesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAgentStoreMultipartWritesRequest, a, b2);
      }
      static $() {
        return ["AbortAgentStoreMultipartWritesRequest|1 store_id 9|2 uploads #0*", AgentStoreMultipartWriteAbort];
      }
    };
    AgentStoreMultipartAbortSuccess = class _AgentStoreMultipartAbortSuccess extends __protoMessage3141 {
      constructor(data) {
        super();
        this.alreadyFinished = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartAbortSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartAbortSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartAbortSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartAbortSuccess, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartAbortSuccess|1 already_finished 8"];
      }
    };
    AgentStoreMultipartAbortResult = class _AgentStoreMultipartAbortResult extends __protoMessage3141 {
      constructor(data) {
        super();
        this.inputIndex = 0;
        this.relPath = "";
        this.outcome = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartAbortResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartAbortResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartAbortResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartAbortResult, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartAbortResult|1 input_index 13|2 rel_path 9|3 success #0 outcome|4 failure #1 outcome", AgentStoreMultipartAbortSuccess, AgentStoreMultipartOperationFailure];
      }
    };
    AbortAgentStoreMultipartWritesResponse = class _AbortAgentStoreMultipartWritesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortAgentStoreMultipartWritesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortAgentStoreMultipartWritesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortAgentStoreMultipartWritesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAgentStoreMultipartWritesResponse, a, b2);
      }
      static $() {
        return ["AbortAgentStoreMultipartWritesResponse|1 results #0*", AgentStoreMultipartAbortResult];
      }
    };
    AgentStoreFileLockHolder = class _AgentStoreFileLockHolder extends __protoMessage3141 {
      constructor(data) {
        super();
        this.clientUuid = "";
        this.pid = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreFileLockHolder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreFileLockHolder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreFileLockHolder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreFileLockHolder, a, b2);
      }
      static $() {
        return ["AgentStoreFileLockHolder|1 client_uuid 9|2 pid 13"];
      }
    };
    AcquireAgentStoreFileLockRequest = class _AcquireAgentStoreFileLockRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        this.acquisitionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcquireAgentStoreFileLockRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcquireAgentStoreFileLockRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcquireAgentStoreFileLockRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcquireAgentStoreFileLockRequest, a, b2);
      }
      static $() {
        return ["AcquireAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9|3 holder #0|4 acquisition_id 9|5 ttl_seconds 3?", AgentStoreFileLockHolder];
      }
    };
    AcquireAgentStoreFileLockResponse = class _AcquireAgentStoreFileLockResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.acquired = false;
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcquireAgentStoreFileLockResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcquireAgentStoreFileLockResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcquireAgentStoreFileLockResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcquireAgentStoreFileLockResponse, a, b2);
      }
      static $() {
        return ["AcquireAgentStoreFileLockResponse|1 acquired 8|2 lock_token 9?|3 current_holder #0?|4 expires_at_ms 3", AgentStoreFileLockHolder];
      }
    };
    RenewAgentStoreFileLockRequest = class _RenewAgentStoreFileLockRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        this.lockToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenewAgentStoreFileLockRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenewAgentStoreFileLockRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenewAgentStoreFileLockRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenewAgentStoreFileLockRequest, a, b2);
      }
      static $() {
        return ["RenewAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9|3 lock_token 9"];
      }
    };
    RenewAgentStoreFileLockResponse = class _RenewAgentStoreFileLockResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.renewed = false;
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenewAgentStoreFileLockResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenewAgentStoreFileLockResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenewAgentStoreFileLockResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenewAgentStoreFileLockResponse, a, b2);
      }
      static $() {
        return ["RenewAgentStoreFileLockResponse|1 renewed 8|2 expires_at_ms 3"];
      }
    };
    ReleaseAgentStoreFileLockRequest = class _ReleaseAgentStoreFileLockRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        this.lockToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReleaseAgentStoreFileLockRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReleaseAgentStoreFileLockRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReleaseAgentStoreFileLockRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleaseAgentStoreFileLockRequest, a, b2);
      }
      static $() {
        return ["ReleaseAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9|3 lock_token 9"];
      }
    };
    ReleaseAgentStoreFileLockResponse = class _ReleaseAgentStoreFileLockResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.released = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReleaseAgentStoreFileLockResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReleaseAgentStoreFileLockResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReleaseAgentStoreFileLockResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleaseAgentStoreFileLockResponse, a, b2);
      }
      static $() {
        return ["ReleaseAgentStoreFileLockResponse|1 released 8"];
      }
    };
    GetAgentStoreFileLockRequest = class _GetAgentStoreFileLockRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStoreFileLockRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStoreFileLockRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStoreFileLockRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStoreFileLockRequest, a, b2);
      }
      static $() {
        return ["GetAgentStoreFileLockRequest|1 store_id 9|2 rel_path 9"];
      }
    };
    GetAgentStoreFileLockResponse = class _GetAgentStoreFileLockResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.held = false;
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStoreFileLockResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStoreFileLockResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStoreFileLockResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStoreFileLockResponse, a, b2);
      }
      static $() {
        return ["GetAgentStoreFileLockResponse|1 held 8|2 holder #0?|3 expires_at_ms 3", AgentStoreFileLockHolder];
      }
    };
    AgentStoreDeleteFileEntry = class _AgentStoreDeleteFileEntry extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.baseEtag = "";
        this.deleteCurrent = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreDeleteFileEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreDeleteFileEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreDeleteFileEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreDeleteFileEntry, a, b2);
      }
      static $() {
        return ["AgentStoreDeleteFileEntry|1 rel_path 9|2 base_etag 9|3 mutation_id 9?|4 delete_current 8"];
      }
    };
    AgentStoreDeleteFileResult = class _AgentStoreDeleteFileResult extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.status = AgentStoreDeleteFileStatus.UNSPECIFIED;
        this.tombstoneEtag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreDeleteFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreDeleteFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreDeleteFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreDeleteFileResult, a, b2);
      }
      static $() {
        return ["AgentStoreDeleteFileResult|1 rel_path 9|2 status #0|3 tombstone_etag 9|4 current_etag 9?", AgentStoreDeleteFileStatus];
      }
    };
    DeleteAgentStoreFilesRequest = class _DeleteAgentStoreFilesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteAgentStoreFilesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteAgentStoreFilesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteAgentStoreFilesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAgentStoreFilesRequest, a, b2);
      }
      static $() {
        return ["DeleteAgentStoreFilesRequest|1 store_id 9?|2 files #0*", AgentStoreDeleteFileEntry];
      }
    };
    DeleteAgentStoreFilesResponse = class _DeleteAgentStoreFilesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteAgentStoreFilesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteAgentStoreFilesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteAgentStoreFilesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAgentStoreFilesResponse, a, b2);
      }
      static $() {
        return ["DeleteAgentStoreFilesResponse|1 results #0*", AgentStoreDeleteFileResult];
      }
    };
    RmdirAgentStoreRequest = class _RmdirAgentStoreRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RmdirAgentStoreRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RmdirAgentStoreRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RmdirAgentStoreRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RmdirAgentStoreRequest, a, b2);
      }
      static $() {
        return ["RmdirAgentStoreRequest|1 store_id 9?|2 share_id 9?|3 rel_path 9"];
      }
    };
    RmdirAgentStoreResponse = class _RmdirAgentStoreResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RmdirAgentStoreResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RmdirAgentStoreResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RmdirAgentStoreResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RmdirAgentStoreResponse, a, b2);
      }
      static $() {
        return ["RmdirAgentStoreResponse"];
      }
    };
    AgentStoreUndeleteFileEntry = class _AgentStoreUndeleteFileEntry extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.tombstoneEtag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreUndeleteFileEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreUndeleteFileEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreUndeleteFileEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreUndeleteFileEntry, a, b2);
      }
      static $() {
        return ["AgentStoreUndeleteFileEntry|1 rel_path 9|2 tombstone_etag 9|3 mutation_id 9?"];
      }
    };
    AgentStoreUndeleteFileResult = class _AgentStoreUndeleteFileResult extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.status = AgentStoreUndeleteFileStatus.UNSPECIFIED;
        this.restoredEtag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreUndeleteFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreUndeleteFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreUndeleteFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreUndeleteFileResult, a, b2);
      }
      static $() {
        return ["AgentStoreUndeleteFileResult|1 rel_path 9|2 status #0|3 restored_etag 9|4 current_etag 9?", AgentStoreUndeleteFileStatus];
      }
    };
    UndeleteAgentStoreFilesRequest = class _UndeleteAgentStoreFilesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndeleteAgentStoreFilesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndeleteAgentStoreFilesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndeleteAgentStoreFilesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndeleteAgentStoreFilesRequest, a, b2);
      }
      static $() {
        return ["UndeleteAgentStoreFilesRequest|1 store_id 9?|2 files #0*", AgentStoreUndeleteFileEntry];
      }
    };
    UndeleteAgentStoreFilesResponse = class _UndeleteAgentStoreFilesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndeleteAgentStoreFilesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndeleteAgentStoreFilesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndeleteAgentStoreFilesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndeleteAgentStoreFilesResponse, a, b2);
      }
      static $() {
        return ["UndeleteAgentStoreFilesResponse|1 results #0*", AgentStoreUndeleteFileResult];
      }
    };
    ListAgentStoreTombstonesRequest = class _ListAgentStoreTombstonesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.pageSize = 0;
        this.pageToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreTombstonesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreTombstonesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreTombstonesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreTombstonesRequest, a, b2);
      }
      static $() {
        return ["ListAgentStoreTombstonesRequest|1 store_id 9|2 page_size 5|3 page_token 9"];
      }
    };