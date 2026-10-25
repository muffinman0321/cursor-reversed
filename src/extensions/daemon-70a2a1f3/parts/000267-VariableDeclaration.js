var init_cached_blob_store = __esm({
  "../agent-kv/dist/cached-blob-store.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_blob_store();
    logger2 = createLogger("@anysphere/agent-kv");
    cachedGetBlobLatency = createHistogram("agent_kv.cached.get_blob.duration_ms", {
      description: "Duration of CachedBlobStore getBlob operations in milliseconds"
    });
    cachedSetBlobLatency = createHistogram("agent_kv.cached.set_blob.duration_ms", {
      description: "Duration of CachedBlobStore setBlob operations in milliseconds"
    });
    cachedFlushLatency = createHistogram("agent_kv.cached.flush.duration_ms", {
      description: "Duration of CachedBlobStore flush operations in milliseconds"
    });
    cachedCacheBytes = createHistogram("agent_kv.cached.cache_bytes", {
      description: "Resident bytes held in the CachedBlobStore in-memory cache, sampled on flush"
    });
    cachedGetBlobResults = createCounter("agent_kv.cached.get_blob.results", {
      description: "Number of CachedBlobStore getBlob operations by cache result type",
      labelNames: ["cache_type"]
    });
    cachedNearbyDecryptErrors = createCounter("agent_kv.nearby.decrypt_errors", {
      description: "Number of nearby blob reads that found ciphertext but failed to decrypt it (wrong encryption key)"
    });
    cachedNearbyDecryptFallbackSuccess = createCounter("agent_kv.nearby.decrypt_fallback_success", {
      description: "Number of nearby blob reads where the primary encryption key failed but the fallback key decrypted the blob"
    });
    encryptedGetBlobLatency = createHistogram("agent_kv.encrypted.get_blob.duration_ms", {
      description: "Duration of EncryptedBlobStore getBlob operations in milliseconds"
    });
    encryptedSetBlobLatency = createHistogram("agent_kv.encrypted.set_blob.duration_ms", {
      description: "Duration of EncryptedBlobStore setBlob operations in milliseconds"
    });
    NearbyBlobDecryptError = class extends Error {
      constructor(cause) {
        super("Failed to decrypt nearby blob (encryption key mismatch)", {
          cause
        });
        this.name = "NearbyBlobDecryptError";
      }
    };
    EncryptedBlobStore = class _EncryptedBlobStore {
      constructor(blobStore, encryptionKeyStr, fallbackDecryptKeyStr = null) {
        this.blobStore = blobStore;
        this.encryptionKeyStr = encryptionKeyStr;
        this.fallbackDecryptKeyStr = fallbackDecryptKeyStr;
      }
      static async deriveKey(keyStr) {
        const encoder2 = new TextEncoder();
        const keyMaterial = encoder2.encode(keyStr);
        const keyHash = await crypto.subtle.digest("SHA-256", keyMaterial);
        return crypto.subtle.importKey("raw", keyHash, {
          name: _EncryptedBlobStore.ALGORITHM,
          length: 256
        }, true, ["encrypt", "decrypt"]);
      }
      async getEncryptionKey() {
        if (this.encryptionKey === void 0) {
          this.encryptionKey = await _EncryptedBlobStore.deriveKey(this.encryptionKeyStr);
        }
        return this.encryptionKey;
      }
      async getFallbackDecryptKey() {
        if (this.fallbackDecryptKeyStr === null) {
          return null;
        }
        if (this.fallbackDecryptKey === void 0) {
          this.fallbackDecryptKey = await _EncryptedBlobStore.deriveKey(this.fallbackDecryptKeyStr);
        }
        return this.fallbackDecryptKey;
      }
      async getBlob(ctx, blobId) {
        const startTime = performance.now();
        try {
          const encryptedValue = await this.blobStore.getBlob(ctx, blobId);
          if (encryptedValue === void 0) {
            return void 0;
          }
          const iv = encryptedValue.slice(0, _EncryptedBlobStore.IV_LENGTH);
          const ciphertext = encryptedValue.slice(_EncryptedBlobStore.IV_LENGTH);
          let decryptedValue;
          try {
            decryptedValue = await crypto.subtle.decrypt({
              name: _EncryptedBlobStore.ALGORITHM,
              iv
            }, await this.getEncryptionKey(), ciphertext);
          } catch (primaryError) {
            const fallbackKey = await this.getFallbackDecryptKey();
            if (fallbackKey === null) {
              throw new NearbyBlobDecryptError(primaryError);
            }
            try {
              decryptedValue = await crypto.subtle.decrypt({
                name: _EncryptedBlobStore.ALGORITHM,
                iv
              }, fallbackKey, ciphertext);
              cachedNearbyDecryptFallbackSuccess.increment(ctx, 1);
            } catch {
              throw new NearbyBlobDecryptError(primaryError);
            }
          }
          return new Uint8Array(decryptedValue);
        } finally {
          const duration3 = performance.now() - startTime;
          encryptedGetBlobLatency.histogram(ctx, duration3);
        }
      }
      async encryptBlob(blobData) {
        const iv = crypto.getRandomValues(new Uint8Array(_EncryptedBlobStore.IV_LENGTH));
        const encryptedValue = await crypto.subtle.encrypt({
          name: _EncryptedBlobStore.ALGORITHM,
          iv
        }, await this.getEncryptionKey(), toUint8Array(blobData));
        const combined = new Uint8Array(iv.length + encryptedValue.byteLength);
        combined.set(iv, 0);
        combined.set(new Uint8Array(encryptedValue), iv.length);
        return combined;
      }
      async setBlob(ctx, blobId, blobData) {
        const startTime = performance.now();
        try {
          const encryptedBlob = await this.encryptBlob(blobData);
          await this.blobStore.setBlob(ctx, blobId, encryptedBlob);
        } finally {
          const duration3 = performance.now() - startTime;
          encryptedSetBlobLatency.histogram(ctx, duration3);
        }
      }
      async setBlobLocallyOnly(ctx, blobId, blobData) {
        const startTime = performance.now();
        try {
          const encryptedBlob = await this.encryptBlob(blobData);
          await this.blobStore.setBlobLocallyOnly(ctx, blobId, encryptedBlob);
        } finally {
          const duration3 = performance.now() - startTime;
          encryptedSetBlobLatency.histogram(ctx, duration3);
        }
      }
      async flush(ctx) {
        return await this.blobStore.flush(ctx);
      }
    };
    EncryptedBlobStore.ALGORITHM = "AES-GCM";
    EncryptedBlobStore.IV_LENGTH = 12;
  }
});
var __protoPackage88, __protoMessage387, WriteArgs, WriteResult, WriteSuccess, WritePermissionDenied, WriteNoSpace, WriteError, WriteRejected;
var init_write_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/write_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage88 = "agent.v1.";
    __protoMessage387 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage88;
      }
    };
    WriteArgs = class _WriteArgs extends __protoMessage387 {
      constructor(data) {
        super();
        this.path = "";
        this.fileText = "";
        this.toolCallId = "";
        this.returnFileContentAfterWrite = false;
        this.fileBytes = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteArgs, a, b2);
      }
      static $() {
        return ["WriteArgs|1 path 9|2 file_text 9|3 tool_call_id 9|4 return_file_content_after_write 8|5 file_bytes 12|6 encoding_hint 9?"];
      }
    };
    WriteResult = class _WriteResult extends __protoMessage387 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteResult, a, b2);
      }
      static $() {
        return ["WriteResult|1 success #0 result|3 permission_denied #1 result|4 no_space #2 result|5 error #3 result|6 rejected #4 result", WriteSuccess, WritePermissionDenied, WriteNoSpace, WriteError, WriteRejected];
      }
    };
    WriteSuccess = class _WriteSuccess extends __protoMessage387 {
      constructor(data) {
        super();
        this.path = "";
        this.linesCreated = 0;
        this.fileSize = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteSuccess, a, b2);
      }
      static $() {
        return ["WriteSuccess|1 path 9|2 lines_created 5|3 file_size 5|4 file_content_after_write 9?"];
      }
    };
    WritePermissionDenied = class _WritePermissionDenied extends __protoMessage387 {
      constructor(data) {
        super();
        this.path = "";
        this.directory = "";
        this.operation = "";
        this.error = "";
        this.isReadonly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WritePermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WritePermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WritePermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WritePermissionDenied, a, b2);
      }
      static $() {
        return ["WritePermissionDenied|1 path 9|2 directory 9|3 operation 9|4 error 9|5 is_readonly 8"];
      }
    };
    WriteNoSpace = class _WriteNoSpace extends __protoMessage387 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteNoSpace().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteNoSpace().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteNoSpace().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteNoSpace, a, b2);
      }
      static $() {
        return ["WriteNoSpace|1 path 9"];
      }
    };
    WriteError = class _WriteError extends __protoMessage387 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteError, a, b2);
      }
      static $() {
        return ["WriteError|1 path 9|2 error 9"];
      }
    };
    WriteRejected = class _WriteRejected extends __protoMessage387 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteRejected, a, b2);
      }
      static $() {
        return ["WriteRejected|1 path 9|2 reason 9"];
      }
    };
  }
});
var __protoPackage89, __protoMessage388, ReadArgs, ReadResult, ReadSuccess, ReadError, ReadRejected, ReadFileNotFound, ReadPermissionDenied, ReadInvalidFile;
var init_read_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/read_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage89 = "agent.v1.";
    __protoMessage388 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage89;
      }
    };
    ReadArgs = class _ReadArgs extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadArgs, a, b2);
      }
      static $() {
        return ["ReadArgs|1 path 9|2 tool_call_id 9|4 offset 5?|5 limit 13?|6 encoding_hint 9?|7 digest_only 8?"];
      }
    };
    ReadResult = class _ReadResult extends __protoMessage388 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadResult, a, b2);
      }
      static $() {
        return ["ReadResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result|6 invalid_file #5 result", ReadSuccess, ReadError, ReadRejected, ReadFileNotFound, ReadPermissionDenied, ReadInvalidFile];
      }
    };
    ReadSuccess = class _ReadSuccess extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        this.output = {
          case: void 0
        };
        this.totalLines = 0;
        this.fileSize = protoInt64.zero;
        this.truncated = false;
        this.rangeApplied = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSuccess, a, b2);
      }
      static $() {
        return ["ReadSuccess|1 path 9|2 content 9 output|5 data 12 output|3 total_lines 5|4 file_size 3|6 truncated 8|7 output_blob_id 12?|8 range_applied 8|9 sha256 9?|10 size_bytes 3?"];
      }
    };
    ReadError = class _ReadError extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadError, a, b2);
      }
      static $() {
        return ["ReadError|1 path 9|2 error 9"];
      }
    };
    ReadRejected = class _ReadRejected extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadRejected, a, b2);
      }
      static $() {
        return ["ReadRejected|1 path 9|2 reason 9"];
      }
    };
    ReadFileNotFound = class _ReadFileNotFound extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileNotFound().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileNotFound().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileNotFound().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileNotFound, a, b2);
      }
      static $() {
        return ["ReadFileNotFound|1 path 9"];
      }
    };
    ReadPermissionDenied = class _ReadPermissionDenied extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadPermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadPermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadPermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadPermissionDenied, a, b2);
      }
      static $() {
        return ["ReadPermissionDenied|1 path 9"];
      }
    };
    ReadInvalidFile = class _ReadInvalidFile extends __protoMessage388 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadInvalidFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadInvalidFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadInvalidFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadInvalidFile, a, b2);
      }
      static $() {
        return ["ReadInvalidFile|1 path 9|2 reason 9"];
      }
    };
  }
});
var __protoPackage90, __protoMessage389, ForceBackgroundSubagentStatus, SubagentArgs, ClientContinuationConfig, SubagentResult, SubagentAwaitArgs, SubagentAwaitResult, SubagentAwaitComplete, SubagentAwaitStillRunning, SubagentAwaitNotFound, SubagentAwaitError, SubagentSuccess, SubagentError, ForceBackgroundSubagentArgs, ForceBackgroundSubagentResult;
var init_subagent_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/subagent_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_requested_model_pb();
    init_subagents_pb();
    init_selected_context_pb();
    init_compact();
    __protoPackage90 = "agent.v1.";
    __protoMessage389 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage90;
      }
    };
    ForceBackgroundSubagentStatus = enumType2(proto3, __protoPackage90, "ForceBackgroundSubagentStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"]], 1);
    SubagentArgs = class _SubagentArgs extends __protoMessage389 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.subagentType = "";
        this.modelId = "";
        this.prompt = "";
        this.readonly = false;
        this.credentials = {
          case: void 0
        };
        this.mode = TaskMode.UNSPECIFIED;
        this.environment = SubagentExecutionEnvironment.UNSPECIFIED;
        this.modelParameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentArgs, a, b2);
      }
      static $() {
        return ["SubagentArgs|1 tool_call_id 9|2 subagent_type 9|3 model_id 9|4 prompt 9|5 readonly 8|6 resume_agent_id 9?|7 run_in_background 8?|8 continuation_config #0|9 parent_conversation_id 9?|10 api_key_credentials #1 credentials|11 azure_credentials #2 credentials|12 bedrock_credentials #3 credentials|13 interrupt 8?|14 mode #4|15 fork_agent_id 9?|16 root_parent_conversation_id 9?|17 selected_context #5?|18 direct_meta_parent_child_subagent 8?|19 environment #6|20 cloud_base_branch 9?|21 model_parameters #7*", ClientContinuationConfig, ApiKeyCredentials, AzureCredentials, BedrockCredentials, TaskMode, SelectedContext, SubagentExecutionEnvironment, RequestedModel_ModelParameterValue];
      }
    };
    ClientContinuationConfig = class _ClientContinuationConfig extends __protoMessage389 {
      constructor(data) {
        super();
        this.idleThreshold = 0;
        this.maxLoops = 0;
        this.nudgeMessage = "";
        this.escapeMessageTemplate = "";
        this.collectBackgroundChildren = false;
        this.childrenCompletedMessageTemplate = "";
        this.continuationRoundDelayMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientContinuationConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientContinuationConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientContinuationConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientContinuationConfig, a, b2);
      }
      static $() {
        return ["ClientContinuationConfig|1 idle_threshold 5|2 max_loops 5|3 nudge_message 9|4 escape_message_template 9|5 collect_background_children 8|6 children_completed_message_template 9|7 continuation_round_delay_ms 5"];
      }
    };
    SubagentResult = class _SubagentResult extends __protoMessage389 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentResult, a, b2);
      }
      static $() {
        return ["SubagentResult|1 success #0 result|2 error #1 result", SubagentSuccess, SubagentError];
      }
    };
    SubagentAwaitArgs = class _SubagentAwaitArgs extends __protoMessage389 {
      constructor(data) {
        super();
        this.agentId = "";
        this.timeoutMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentAwaitArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentAwaitArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentAwaitArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentAwaitArgs, a, b2);
      }
      static $() {
        return ["SubagentAwaitArgs|1 agent_id 9|2 timeout_ms 13"];
      }
    };
    SubagentAwaitResult = class _SubagentAwaitResult extends __protoMessage389 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentAwaitResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentAwaitResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentAwaitResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentAwaitResult, a, b2);
      }
      static $() {
        return ["SubagentAwaitResult|1 complete #0 result|2 still_running #1 result|3 not_found #2 result|4 error #3 result", SubagentAwaitComplete, SubagentAwaitStillRunning, SubagentAwaitNotFound, SubagentAwaitError];
      }
    };
    SubagentAwaitComplete = class _SubagentAwaitComplete extends __protoMessage389 {
      constructor(data) {
        super();
        this.agentId = "";
        this.toolCallCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentAwaitComplete().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentAwaitComplete().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentAwaitComplete().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentAwaitComplete, a, b2);
      }
      static $() {
        return ["SubagentAwaitComplete|1 agent_id 9|2 transcript_path 9?|3 tool_call_count 5|4 final_message 9?"];
      }
    };
    SubagentAwaitStillRunning = class _SubagentAwaitStillRunning extends __protoMessage389 {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentAwaitStillRunning().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentAwaitStillRunning().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentAwaitStillRunning().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentAwaitStillRunning, a, b2);
      }
      static $() {
        return ["SubagentAwaitStillRunning|1 agent_id 9|2 transcript_path 9?"];
      }
    };
    SubagentAwaitNotFound = class _SubagentAwaitNotFound extends __protoMessage389 {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentAwaitNotFound().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentAwaitNotFound().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentAwaitNotFound().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentAwaitNotFound, a, b2);
      }
      static $() {
        return ["SubagentAwaitNotFound|1 agent_id 9"];
      }
    };
    SubagentAwaitError = class _SubagentAwaitError extends __protoMessage389 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentAwaitError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentAwaitError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentAwaitError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentAwaitError, a, b2);
      }
      static $() {
        return ["SubagentAwaitError|1 agent_id 9?|2 error 9"];
      }
    };
    SubagentSuccess = class _SubagentSuccess extends __protoMessage389 {
      constructor(data) {
        super();
        this.agentId = "";
        this.toolCallCount = 0;
        this.backgroundReason = SubagentBackgroundReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentSuccess, a, b2);
      }
      static $() {
        return ["SubagentSuccess|1 agent_id 9|2 final_message 9?|3 tool_call_count 5|4 background_reason #0|5 transcript_path 9?", SubagentBackgroundReason];
      }
    };
    SubagentError = class _SubagentError extends __protoMessage389 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentError, a, b2);
      }
      static $() {
        return ["SubagentError|1 agent_id 9?|2 error 9"];
      }
    };
    ForceBackgroundSubagentArgs = class _ForceBackgroundSubagentArgs extends __protoMessage389 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ForceBackgroundSubagentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ForceBackgroundSubagentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ForceBackgroundSubagentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForceBackgroundSubagentArgs, a, b2);
      }
      static $() {
        return ["ForceBackgroundSubagentArgs|1 tool_call_id 9"];
      }
    };
    ForceBackgroundSubagentResult = class _ForceBackgroundSubagentResult extends __protoMessage389 {
      constructor(data) {
        super();
        this.status = ForceBackgroundSubagentStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ForceBackgroundSubagentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ForceBackgroundSubagentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ForceBackgroundSubagentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForceBackgroundSubagentResult, a, b2);
      }
      static $() {
        return ["ForceBackgroundSubagentResult|1 status #0", ForceBackgroundSubagentStatus];
      }
    };
  }
});
var __protoPackage91, __protoMessage390, SmartModeClassifierDecision, SmartModeClassifierRuleEffect, SmartModeClassifierRuleSource, SmartModeClassifierConversationMessage, SmartModeClassifierArgs, SmartModeRiskTarget, SmartModeClassifierResult, SmartModeClassifierSuccess, SmartModeClassifierAppliedRule, SmartModeClassifierError;