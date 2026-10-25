MarkBackgroundComposerReadRequest = class _MarkBackgroundComposerReadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkBackgroundComposerReadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkBackgroundComposerReadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkBackgroundComposerReadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerReadRequest, a, b2);
      }
      static $() {
        return ["MarkBackgroundComposerReadRequest|1 bc_id 9"];
      }
    };
    MarkBackgroundComposerReadResponse = class _MarkBackgroundComposerReadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkBackgroundComposerReadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkBackgroundComposerReadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkBackgroundComposerReadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerReadResponse, a, b2);
      }
      static $() {
        return ["MarkBackgroundComposerReadResponse"];
      }
    };
    MarkBackgroundComposerUnreadRequest = class _MarkBackgroundComposerUnreadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkBackgroundComposerUnreadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkBackgroundComposerUnreadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkBackgroundComposerUnreadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerUnreadRequest, a, b2);
      }
      static $() {
        return ["MarkBackgroundComposerUnreadRequest|1 bc_id 9"];
      }
    };
    MarkBackgroundComposerUnreadResponse = class _MarkBackgroundComposerUnreadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkBackgroundComposerUnreadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkBackgroundComposerUnreadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkBackgroundComposerUnreadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerUnreadResponse, a, b2);
      }
      static $() {
        return ["MarkBackgroundComposerUnreadResponse"];
      }
    };
    AdvanceBackgroundComposerReadCursorRequest = class _AdvanceBackgroundComposerReadCursorRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.readUpToMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdvanceBackgroundComposerReadCursorRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdvanceBackgroundComposerReadCursorRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdvanceBackgroundComposerReadCursorRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdvanceBackgroundComposerReadCursorRequest, a, b2);
      }
      static $() {
        return ["AdvanceBackgroundComposerReadCursorRequest|1 bc_id 9|2 read_up_to_ms 3"];
      }
    };
    AdvanceBackgroundComposerReadCursorResponse = class _AdvanceBackgroundComposerReadCursorResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdvanceBackgroundComposerReadCursorResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdvanceBackgroundComposerReadCursorResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdvanceBackgroundComposerReadCursorResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdvanceBackgroundComposerReadCursorResponse, a, b2);
      }
      static $() {
        return ["AdvanceBackgroundComposerReadCursorResponse"];
      }
    };
    FetchBackgroundComposerRequest = class _FetchBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.startIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["FetchBackgroundComposerRequest|1 bc_id 9|2 start_index 5|3 limit 5?"];
      }
    };
    FetchBackgroundComposerResponse = class _FetchBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.responses = [];
        this.totalResponses = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["FetchBackgroundComposerResponse|1 responses #0*|2 total_responses 5", HeadlessAgenticComposerResponse];
      }
    };
    GetTurnSummaryBackgroundComposerRequest = class _GetTurnSummaryBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTurnSummaryBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTurnSummaryBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTurnSummaryBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTurnSummaryBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["GetTurnSummaryBackgroundComposerRequest|1 bc_id 9|2 source_type #0?", BackgroundComposerSource];
      }
    };
    GetTurnSummaryBackgroundComposerResponse = class _GetTurnSummaryBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTurnSummaryBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTurnSummaryBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTurnSummaryBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTurnSummaryBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["GetTurnSummaryBackgroundComposerResponse|1 summary 9"];
      }
    };
    GetBackgroundComposerNameRequest = class _GetBackgroundComposerNameRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerNameRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerNameRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerNameRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerNameRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerNameRequest|1 bc_id 9"];
      }
    };
    GetBackgroundComposerNameResponse = class _GetBackgroundComposerNameResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerNameResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerNameResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerNameResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerNameResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerNameResponse|1 name 9"];
      }
    };
    GetBackgroundComposerPromptRequest = class _GetBackgroundComposerPromptRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPromptRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerPromptRequest|1 bc_id 9"];
      }
    };
    GetBackgroundComposerPromptResponse = class _GetBackgroundComposerPromptResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPromptResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerPromptResponse|1 prompt #0", ConversationMessage];
      }
    };
    ListBackgroundComposerArtifactsRequest = class _ListBackgroundComposerArtifactsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerArtifactsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerArtifactsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerArtifactsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerArtifactsRequest, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerArtifactsRequest|1 bc_id 9"];
      }
    };
    BackgroundComposerArtifact = class _BackgroundComposerArtifact extends __protoMessage3146 {
      constructor(data) {
        super();
        this.absolutePath = "";
        this.sizeBytes = protoInt64.zero;
        this.updatedAtUnixMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerArtifact().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerArtifact().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerArtifact().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerArtifact, a, b2);
      }
      static $() {
        return ["BackgroundComposerArtifact|1 absolute_path 9|2 size_bytes 3|3 updated_at_unix_ms 3"];
      }
    };
    ListBackgroundComposerArtifactsResponse = class _ListBackgroundComposerArtifactsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.artifacts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerArtifactsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerArtifactsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerArtifactsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerArtifactsResponse, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerArtifactsResponse|1 artifacts #0*", BackgroundComposerArtifact];
      }
    };
    GetBackgroundComposerArtifactRequest = class _GetBackgroundComposerArtifactRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerArtifactRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerArtifactRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerArtifactRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9"];
      }
    };
    GetBackgroundComposerArtifactResponse = class _GetBackgroundComposerArtifactResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.url = "";
        this.expiresAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerArtifactResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerArtifactResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerArtifactResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerArtifactResponse|1 url 9|2 expires_at 9"];
      }
    };
    GetBackgroundComposerArtifactBytesRequest = class _GetBackgroundComposerArtifactBytesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerArtifactBytesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerArtifactBytesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerArtifactBytesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactBytesRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerArtifactBytesRequest|1 bc_id 9|2 absolute_path 9"];
      }
    };
    GetBackgroundComposerArtifactBytesResponse = class _GetBackgroundComposerArtifactBytesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.content = new Uint8Array(0);
        this.contentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerArtifactBytesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerArtifactBytesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerArtifactBytesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactBytesResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerArtifactBytesResponse|1 content 12|2 content_type 9"];
      }
    };
    ReadBinaryFileRequest = class _ReadBinaryFileRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadBinaryFileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadBinaryFileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadBinaryFileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadBinaryFileRequest, a, b2);
      }
      static $() {
        return ["ReadBinaryFileRequest|1 bc_id 9|2 path 9"];
      }
    };
    ReadBinaryFileResponse = class _ReadBinaryFileResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.content = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadBinaryFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadBinaryFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadBinaryFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadBinaryFileResponse, a, b2);
      }
      static $() {
        return ["ReadBinaryFileResponse|1 content 12"];
      }
    };
    StreamBackgroundComposerArtifactRequest = class _StreamBackgroundComposerArtifactRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBackgroundComposerArtifactRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBackgroundComposerArtifactRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBackgroundComposerArtifactRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBackgroundComposerArtifactRequest, a, b2);
      }
      static $() {
        return ["StreamBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9"];
      }
    };
    StreamBackgroundComposerArtifactResponse = class _StreamBackgroundComposerArtifactResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.contentChunk = new Uint8Array(0);
        this.contentType = "";
        this.totalSize = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBackgroundComposerArtifactResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBackgroundComposerArtifactResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBackgroundComposerArtifactResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBackgroundComposerArtifactResponse, a, b2);
      }
      static $() {
        return ["StreamBackgroundComposerArtifactResponse|1 content_chunk 12|2 content_type 9|3 total_size 3"];
      }
    };
    BackgroundComposerSharedArtifact = class _BackgroundComposerSharedArtifact extends __protoMessage3146 {
      constructor(data) {
        super();
        this.artifactId = "";
        this.sourceBcId = "";
        this.sourceAbsolutePath = "";
        this.publicUrl = "";
        this.title = "";
        this.contentType = "";
        this.shareSource = "";
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerSharedArtifact().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerSharedArtifact().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerSharedArtifact().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSharedArtifact, a, b2);
      }
      static $() {
        return ["BackgroundComposerSharedArtifact|1 artifact_id 9|2 source_bc_id 9|3 source_absolute_path 9|4 public_url 9|5 title 9|6 content_type 9|7 share_source 9|8 revoked_at_ms 3?|9 created_at_ms 3|10 updated_at_ms 3"];
      }
    };
    ListSharedBackgroundComposerArtifactsRequest = class _ListSharedBackgroundComposerArtifactsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedBackgroundComposerArtifactsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedBackgroundComposerArtifactsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedBackgroundComposerArtifactsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedBackgroundComposerArtifactsRequest, a, b2);
      }
      static $() {
        return ["ListSharedBackgroundComposerArtifactsRequest|1 bc_id 9"];
      }
    };
    ListSharedBackgroundComposerArtifactsResponse = class _ListSharedBackgroundComposerArtifactsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.artifacts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedBackgroundComposerArtifactsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedBackgroundComposerArtifactsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedBackgroundComposerArtifactsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedBackgroundComposerArtifactsResponse, a, b2);
      }
      static $() {
        return ["ListSharedBackgroundComposerArtifactsResponse|1 artifacts #0*", BackgroundComposerSharedArtifact];
      }
    };
    ShareBackgroundComposerArtifactRequest = class _ShareBackgroundComposerArtifactRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareBackgroundComposerArtifactRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareBackgroundComposerArtifactRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareBackgroundComposerArtifactRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareBackgroundComposerArtifactRequest, a, b2);
      }
      static $() {
        return ["ShareBackgroundComposerArtifactRequest|1 bc_id 9|2 absolute_path 9|3 title 9?"];
      }
    };
    ShareBackgroundComposerArtifactResponse = class _ShareBackgroundComposerArtifactResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareBackgroundComposerArtifactResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareBackgroundComposerArtifactResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareBackgroundComposerArtifactResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareBackgroundComposerArtifactResponse, a, b2);
      }
      static $() {
        return ["ShareBackgroundComposerArtifactResponse|1 artifact #0", BackgroundComposerSharedArtifact];
      }
    };
    UnshareBackgroundComposerArtifactRequest = class _UnshareBackgroundComposerArtifactRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.artifactId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnshareBackgroundComposerArtifactRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnshareBackgroundComposerArtifactRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnshareBackgroundComposerArtifactRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareBackgroundComposerArtifactRequest, a, b2);
      }
      static $() {
        return ["UnshareBackgroundComposerArtifactRequest|1 artifact_id 9"];
      }
    };
    UnshareBackgroundComposerArtifactResponse = class _UnshareBackgroundComposerArtifactResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnshareBackgroundComposerArtifactResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnshareBackgroundComposerArtifactResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnshareBackgroundComposerArtifactResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareBackgroundComposerArtifactResponse, a, b2);
      }
      static $() {
        return ["UnshareBackgroundComposerArtifactResponse|1 artifact #0?", BackgroundComposerSharedArtifact];
      }
    };
    GetPublicBackgroundComposerArtifactRequest = class _GetPublicBackgroundComposerArtifactRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.artifactId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicBackgroundComposerArtifactRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicBackgroundComposerArtifactRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicBackgroundComposerArtifactRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicBackgroundComposerArtifactRequest, a, b2);
      }
      static $() {
        return ["GetPublicBackgroundComposerArtifactRequest|1 artifact_id 9"];
      }
    };
    GetPublicBackgroundComposerArtifactResponse = class _GetPublicBackgroundComposerArtifactResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.url = "";
        this.contentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicBackgroundComposerArtifactResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicBackgroundComposerArtifactResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicBackgroundComposerArtifactResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicBackgroundComposerArtifactResponse, a, b2);
      }
      static $() {
        return ["GetPublicBackgroundComposerArtifactResponse|1 url 9|2 content_type 9|3 title 9?"];
      }
    };
    BackgroundComposerUserEgressPolicy = class _BackgroundComposerUserEgressPolicy extends __protoMessage3146 {
      constructor(data) {
        super();
        this.allowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerUserEgressPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerUserEgressPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerUserEgressPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerUserEgressPolicy, a, b2);
      }
      static $() {
        return ["BackgroundComposerUserEgressPolicy|1 allowlist 9*"];
      }
    };
    BackgroundComposerQuickActionSubagentSlot = class _BackgroundComposerQuickActionSubagentSlot extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.templateId = "";
        this.subagentType = "";
        this.enabled = false;
        this.order = 0;
        this.executionMode = BackgroundComposerQuickActionExecutionMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerQuickActionSubagentSlot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerQuickActionSubagentSlot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerQuickActionSubagentSlot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSubagentSlot, a, b2);
      }
      static $() {
        return ["BackgroundComposerQuickActionSubagentSlot|1 id 9|2 label 9|3 template_id 9|4 subagent_type 9|5 enabled 8|6 order 5|7 execution_mode #0", BackgroundComposerQuickActionExecutionMode];
      }
    };
    BackgroundComposerQuickActionSubagentTemplate = class _BackgroundComposerQuickActionSubagentTemplate extends __protoMessage3146 {
      constructor(data) {
        super();
        this.templateId = "";
        this.label = "";
        this.description = "";
        this.subagentType = "";
        this.scope = BackgroundComposerQuickActionSubagentTemplateScope.UNSPECIFIED;
        this.canEdit = false;
        this.canDelete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerQuickActionSubagentTemplate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerQuickActionSubagentTemplate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerQuickActionSubagentTemplate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSubagentTemplate, a, b2);
      }
      static $() {
        return ["BackgroundComposerQuickActionSubagentTemplate|1 template_id 9|2 label 9|3 description 9|4 subagent_type 9|5 prompt 9?|6 scope #0|7 can_edit 8|8 can_delete 8|9 icon_name 9?", BackgroundComposerQuickActionSubagentTemplateScope];
      }
    };
    BackgroundComposerQuickActionSubagentTemplateMutation = class _BackgroundComposerQuickActionSubagentTemplateMutation extends __protoMessage3146 {
      constructor(data) {
        super();
        this.operation = BackgroundComposerQuickActionSubagentTemplateOperation.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerQuickActionSubagentTemplateMutation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerQuickActionSubagentTemplateMutation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerQuickActionSubagentTemplateMutation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSubagentTemplateMutation, a, b2);
      }
      static $() {
        return ["BackgroundComposerQuickActionSubagentTemplateMutation|1 operation #0|2 template #1", BackgroundComposerQuickActionSubagentTemplateOperation, BackgroundComposerQuickActionSubagentTemplate];
      }
    };