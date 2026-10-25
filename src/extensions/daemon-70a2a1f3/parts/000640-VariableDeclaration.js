var init_bugbot_pb = __esm({
  "../proto/dist/generated/aiserver/v1/bugbot_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb2();
    init_compact();
    __protoPackage139 = "aiserver.v1.";
    __protoMessage3131 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage139;
      }
    };
    BugLocation = class _BugLocation extends __protoMessage3131 {
      constructor(data) {
        super();
        this.file = "";
        this.startLine = 0;
        this.endLine = 0;
        this.codeLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugLocation, a, b2);
      }
      static $() {
        return ["BugLocation|1 file 9|2 start_line 5|3 end_line 5|4 code_lines 9*"];
      }
    };
    BugReport = class _BugReport extends __protoMessage3131 {
      constructor(data) {
        super();
        this.locations = [];
        this.id = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugReport().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugReport().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugReport().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReport, a, b2);
      }
      static $() {
        return ["BugReport|1 locations #0*|2 id 9|3 description 9|4 confidence 2?|5 category 9?|6 severity 9?|7 title 9?|9 rationale 9?|10 triggered_by_rule_id 9?|11 model_confidence 2?", BugLocation];
      }
    };
    BugReports = class _BugReports extends __protoMessage3131 {
      constructor(data) {
        super();
        this.bugReports = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugReports().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugReports().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugReports().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReports, a, b2);
      }
      static $() {
        return ["BugReports|1 bug_reports #0*", BugReport];
      }
    };
    StreamBugBotRequest = class _StreamBugBotRequest extends __protoMessage3131 {
      constructor(data) {
        super();
        this.contextFiles = [];
        this.inBackgroundSubsidized = false;
        this.hasTelemetry = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBugBotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBugBotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBugBotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotRequest, a, b2);
      }
      static $() {
        return ["StreamBugBotRequest|1 git_diff #0|13 context_files #1*|2 model_details #2|3 user_instructions 9?|4 bug_detection_guidelines 9?|5 iterations 5?|12 unified_context_lines 5?|6 in_background_subsidized 8|7 session_id 9?|8 price_id 9?|9 has_telemetry 8|10 constrain_to_file 9?|11 constrain_to_range #3?|14 deep_review 8?", GitDiff, CodeBlock, ModelDetails, StreamBugBotRequest_Range];
      }
    };
    StreamBugBotRequest_Range = class _StreamBugBotRequest_Range extends __protoMessage3131 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBugBotRequest_Range().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBugBotRequest_Range().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBugBotRequest_Range().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotRequest_Range, a, b2);
      }
      static $() {
        return ["StreamBugBotRequest.Range|1 start_line 5|2 end_line_inclusive 5"];
      }
    };
  }
});
var __protoPackage140, __protoMessage3132, LspSubgraphPosition, LspSubgraphRange, LspSubgraphContextItem, LspSubgraphFullContext;
var init_lsp_subgraph_pb = __esm({
  "../proto/dist/generated/aiserver/v1/lsp_subgraph_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage140 = "aiserver.v1.";
    __protoMessage3132 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage140;
      }
    };
    LspSubgraphPosition = class _LspSubgraphPosition extends __protoMessage3132 {
      constructor(data) {
        super();
        this.line = 0;
        this.character = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSubgraphPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSubgraphPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSubgraphPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphPosition, a, b2);
      }
      static $() {
        return ["LspSubgraphPosition|1 line 5|2 character 5"];
      }
    };
    LspSubgraphRange = class _LspSubgraphRange extends __protoMessage3132 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.startCharacter = 0;
        this.endLine = 0;
        this.endCharacter = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSubgraphRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSubgraphRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSubgraphRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphRange, a, b2);
      }
      static $() {
        return ["LspSubgraphRange|1 start_line 5|2 start_character 5|3 end_line 5|4 end_character 5"];
      }
    };
    LspSubgraphContextItem = class _LspSubgraphContextItem extends __protoMessage3132 {
      constructor(data) {
        super();
        this.type = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSubgraphContextItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSubgraphContextItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSubgraphContextItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphContextItem, a, b2);
      }
      static $() {
        return ["LspSubgraphContextItem|1 uri 9?|2 type 9|3 content 9|4 range #0?", LspSubgraphRange];
      }
    };
    LspSubgraphFullContext = class _LspSubgraphFullContext extends __protoMessage3132 {
      constructor(data) {
        super();
        this.uri = "";
        this.symbolName = "";
        this.positions = [];
        this.contextItems = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSubgraphFullContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSubgraphFullContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSubgraphFullContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphFullContext, a, b2);
      }
      static $() {
        return ["LspSubgraphFullContext|1 uri 9|2 symbol_name 9|3 positions #0*|4 context_items #1*|5 score 2", LspSubgraphPosition, LspSubgraphContextItem];
      }
    };
  }
});
var __protoPackage141, __protoMessage3133, FSUploadErrorType, FSSyncErrorType, FSUploadFileRequest, FSUploadFileResponse, FilesyncUpdateWithModelVersion, SingleUpdateRequest, FSSyncFileRequest, FSSyncFileResponse, FSIsEnabledForUserRequest, FSIsEnabledForUserResponse, FSGetFileContentsRequest, FSGetFileContentsResponse, FileRequest, FSGetMultiFileContentsRequest, FileRetrieved, FSGetMultiFileContentsResponse, FSInternalHealthCheckRequest, FSInternalHealthCheckResponse, FSConfigRequest, FSConfigResponse;
var init_filesyncserver_pb = __esm({
  "../proto/dist/generated/aiserver/v1/filesyncserver_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb2();
    init_compact();
    __protoPackage141 = "aiserver.v1.";
    __protoMessage3133 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage141;
      }
    };
    FSUploadErrorType = enumType2(proto3, __protoPackage141, "FSUploadErrorType", [[0, "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"], [1, "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"], [2, "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"]]);
    FSSyncErrorType = enumType2(proto3, __protoPackage141, "FSSyncErrorType", [[0, "FS_SYNC_ERROR_TYPE_UNSPECIFIED"], [1, "FS_SYNC_ERROR_TYPE_NON_EXISTANT"], [2, "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"]]);
    FSUploadFileRequest = class _FSUploadFileRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.uuid = "";
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.modelVersion = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSUploadFileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSUploadFileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSUploadFileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSUploadFileRequest, a, b2);
      }
      static $() {
        return ["FSUploadFileRequest|1 uuid 9|2 relative_workspace_path 9|3 contents 9|4 model_version 5|5 sha256_hash 9?"];
      }
    };
    FSUploadFileResponse = class _FSUploadFileResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.error = FSUploadErrorType.FS_UPLOAD_ERROR_TYPE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSUploadFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSUploadFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSUploadFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSUploadFileResponse, a, b2);
      }
      static $() {
        return ["FSUploadFileResponse|1 error #0", FSUploadErrorType];
      }
    };
    FilesyncUpdateWithModelVersion = class _FilesyncUpdateWithModelVersion extends __protoMessage3133 {
      constructor(data) {
        super();
        this.modelVersion = 0;
        this.relativeWorkspacePath = "";
        this.updates = [];
        this.expectedFileLength = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FilesyncUpdateWithModelVersion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FilesyncUpdateWithModelVersion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FilesyncUpdateWithModelVersion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FilesyncUpdateWithModelVersion, a, b2);
      }
      static $() {
        return ["FilesyncUpdateWithModelVersion|1 model_version 5|2 relative_workspace_path 9|3 updates #0*|4 expected_file_length 5", SingleUpdateRequest];
      }
    };
    SingleUpdateRequest = class _SingleUpdateRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.startPosition = 0;
        this.endPosition = 0;
        this.changeLength = 0;
        this.replacedString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SingleUpdateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SingleUpdateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SingleUpdateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SingleUpdateRequest, a, b2);
      }
      static $() {
        return ["SingleUpdateRequest|1 start_position 5|2 end_position 5|3 change_length 5|4 replaced_string 9|5 range #0", SimpleRange];
      }
    };
    FSSyncFileRequest = class _FSSyncFileRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.uuid = "";
        this.relativeWorkspacePath = "";
        this.modelVersion = 0;
        this.filesyncUpdates = [];
        this.sha256Hash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSSyncFileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSSyncFileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSSyncFileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSSyncFileRequest, a, b2);
      }
      static $() {
        return ["FSSyncFileRequest|1 uuid 9|2 relative_workspace_path 9|3 model_version 5|4 filesync_updates #0*|5 sha256_hash 9", FilesyncUpdateWithModelVersion];
      }
    };
    FSSyncFileResponse = class _FSSyncFileResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.error = FSSyncErrorType.FS_SYNC_ERROR_TYPE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSSyncFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSSyncFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSSyncFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSSyncFileResponse, a, b2);
      }
      static $() {
        return ["FSSyncFileResponse|1 error #0", FSSyncErrorType];
      }
    };
    FSIsEnabledForUserRequest = class _FSIsEnabledForUserRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSIsEnabledForUserRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSIsEnabledForUserRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSIsEnabledForUserRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSIsEnabledForUserRequest, a, b2);
      }
      static $() {
        return ["FSIsEnabledForUserRequest|1 uuid 9"];
      }
    };
    FSIsEnabledForUserResponse = class _FSIsEnabledForUserResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSIsEnabledForUserResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSIsEnabledForUserResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSIsEnabledForUserResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSIsEnabledForUserResponse, a, b2);
      }
      static $() {
        return ["FSIsEnabledForUserResponse|1 enabled 8"];
      }
    };
    FSGetFileContentsRequest = class _FSGetFileContentsRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.uuid = "";
        this.authId = "";
        this.relativeWorkspacePath = "";
        this.modelVersion = 0;
        this.filesyncUpdates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSGetFileContentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSGetFileContentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSGetFileContentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetFileContentsRequest, a, b2);
      }
      static $() {
        return ["FSGetFileContentsRequest|1 uuid 9|2 auth_id 9|3 relative_workspace_path 9|4 model_version 5|5 filesync_updates #0*|6 sha256_hash 9?|7 earliest_time #1?", FilesyncUpdateWithModelVersion, Timestamp];
      }
    };
    FSGetFileContentsResponse = class _FSGetFileContentsResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSGetFileContentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSGetFileContentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSGetFileContentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetFileContentsResponse, a, b2);
      }
      static $() {
        return ["FSGetFileContentsResponse|1 contents 9|2 sha256_hash 9?"];
      }
    };
    FileRequest = class _FileRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.required = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileRequest, a, b2);
      }
      static $() {
        return ["FileRequest|1 relative_workspace_path 9|2 requested_version 5?|3 sha256_hash 9?|4 required 8|5 earliest_time #0?", Timestamp];
      }
    };
    FSGetMultiFileContentsRequest = class _FSGetMultiFileContentsRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        this.authId = "";
        this.filesyncUpdates = [];
        this.fileRequests = [];
        this.getAllRecentFiles = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSGetMultiFileContentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSGetMultiFileContentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSGetMultiFileContentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetMultiFileContentsRequest, a, b2);
      }
      static $() {
        return ["FSGetMultiFileContentsRequest|1 auth_id 9|2 filesync_updates #0*|3 file_requests #1*|4 get_all_recent_files 8", FilesyncUpdateWithModelVersion, FileRequest];
      }
    };
    FileRetrieved = class _FileRetrieved extends __protoMessage3133 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.modelVersion = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileRetrieved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileRetrieved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileRetrieved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileRetrieved, a, b2);
      }
      static $() {
        return ["FileRetrieved|1 relative_workspace_path 9|2 contents 9|3 model_version 5|4 last_modified #0", Timestamp];
      }
    };
    FSGetMultiFileContentsResponse = class _FSGetMultiFileContentsResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSGetMultiFileContentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSGetMultiFileContentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSGetMultiFileContentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetMultiFileContentsResponse, a, b2);
      }
      static $() {
        return ["FSGetMultiFileContentsResponse|1 files #0*", FileRetrieved];
      }
    };
    FSInternalHealthCheckRequest = class _FSInternalHealthCheckRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSInternalHealthCheckRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSInternalHealthCheckRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSInternalHealthCheckRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSInternalHealthCheckRequest, a, b2);
      }
      static $() {
        return ["FSInternalHealthCheckRequest|1 from_server 8?"];
      }
    };
    FSInternalHealthCheckResponse = class _FSInternalHealthCheckResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSInternalHealthCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSInternalHealthCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSInternalHealthCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSInternalHealthCheckResponse, a, b2);
      }
      static $() {
        return ["FSInternalHealthCheckResponse|1 success 8"];
      }
    };
    FSConfigRequest = class _FSConfigRequest extends __protoMessage3133 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSConfigRequest, a, b2);
      }
      static $() {
        return ["FSConfigRequest"];
      }
    };
    FSConfigResponse = class _FSConfigResponse extends __protoMessage3133 {
      constructor(data) {
        super();
        this.checkFilesyncHashPercent = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FSConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FSConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FSConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSConfigResponse, a, b2);
      }
      static $() {
        return ["FSConfigResponse|1 check_filesync_hash_percent 2|2 rate_limiter_breaker_reset_time_ms 5?|3 rate_limiter_rps 5?|4 rate_limiter_burst_capacity 5?|5 max_recent_updates_stored 5?|6 max_model_version_cache_size 5?|7 max_file_size_to_sync_bytes 5?|8 sync_retry_max_attempts 5?|9 sync_retry_initial_delay_ms 5?|10 sync_retry_time_multiplier 5?|11 file_sync_status_max_cache_size 5?|12 successive_syncs_required_for_reliance 5?|13 extra_successful_syncs_needed_after_errors 5?|14 big_change_stripping_threshold_bytes 5?|15 last_n_updates_to_send 5?|16 file_sync_status_ttl_ms 5?|17 sync_debounce_ms 5?|18 sync_update_threshold 5?"];
      }
    };
  }
});
var __protoPackage142, __protoMessage3134, CppSource, CppIntentInfo, LspSuggestion, LspSuggestedItems, ShouldTurnOnCppOnboardingRequest, ShouldTurnOnCppOnboardingResponse, StreamCppRequest, StreamCppRequest_ControlToken, StreamCppResponse, StreamCppResponse_CursorPredictionTarget, StreamCppResponse_ModelInfo, CppConfigRequest, CppConfigResponse, CppConfigResponse_Heuristic, CppConfigResponse_ImportPredictionConfig, CppConfigResponse_MergeBehavior, CppConfigResponse_RecentlyRejectedEditThresholds, CppConfigResponse_SuggestionHintConfig, SuggestedEdit, GetCppEditClassificationRequest, GetCppEditClassificationResponse, GetCppEditClassificationResponse_LogProbs, GetCppEditClassificationResponse_ScoredEdit, AdditionalFile, CppFileDiffHistory, RefreshTabContextRequest, RefreshTabContextResponse, CppContextItem, CppParameterHint, IRange, OneIndexedPosition, CursorSelection, ModelChange, CurrentlyShownCppSuggestion, CppAcceptEventNew, RecoverableCppData, CppSuggestEvent, CppTriggerEvent, FinishedCppGenerationEvent, CppRejectEventNew, Edit, CppPartialAcceptEvent, CursorPrediction, CursorPrediction_CursorPredictionSource, SuggestCursorPredictionEvent, AcceptCursorPredictionEvent, RejectCursorPredictionEvent, MaybeDefinedPointInTimeModel, PointInTimeModel, CppManualTriggerEventNew, CppStoppedTrackingModelEvent, CppStoppedTrackingModelEvent_StoppedTrackingModelReason, CppLinterErrorEvent, CppDebouncedCursorMovementEvent, CppEditorChangedEvent, CppCopyEvent, CppQuickActionCommand, CppQuickAction, CppQuickAction_Edit, CppChangeQuickActionEvent, CppQuickActionFireEvent, CmdKEvent, CmdKEvent_SubmitPrompt, CmdKEvent_EndOfGeneration, CmdKEvent_InterruptGeneration, CmdKEvent_AcceptDiffs, CmdKEvent_RejectDiffs, CmdKEvent_AcceptPartialDiff, CmdKEvent_RejectPartialDiff, CmdKEvent_AfterReject, ChatEvent, ChatEvent_SubmitPrompt, ChatEvent_EndOfAnyGeneration, ChatEvent_EndOfUninterruptedGeneration, BugBotLinterEvent, BugBotLinterEvent_Started, BugBotLinterEvent_LintGenerated, BugBotLinterEvent_LintDismissed, BugBotLinterEvent_UserFeedback, BugBotLinterEvent_ViewedReport, BugBotLinterEvent_UnviewedReport, BugBotLinterEvent_NotShownBecauseHeuristic, BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic, BugBotEvent, BugBotEvent_BackgroundIntervalInterruptedReason, BugBotEvent_Started, BugBotEvent_ReportsGenerated, BugBotEvent_PressedFixInComposer, BugBotEvent_PressedAddToChat, BugBotEvent_PressedOpenInEditor, BugBotEvent_ViewedReport, BugBotEvent_ViewedReport_ReportView, BugBotEvent_UserFeedback, BugBotEvent_BackgroundIntervalStarted, BugBotEvent_BackgroundIntervalEnded, BugBotEvent_BackgroundIntervalInterrupted, BugBotEvent_BackgroundIntervalErrored, AiRequestEvent, AiRequestEvent_RequestType, AiRequestEvent_Source, ModelOpenedEvent, BackgroundFilesEvent, BackgroundFilesEvent_BackgroundFile, ScrollEvent, EditorCloseEvent, TabCloseEvent, ModelAddedEvent, AnythingQuickAccessItem, AnythingQuickAccessItem_Resource, AnythingQuickAccessSelectionEvent, LspSuggestionEvent, CppSessionEvent, BeforeAiEditEvent, CppAppendRequest, CppAppendResponse, EditHistoryAppendChangesRequest, EditHistoryAppendChangesRequest_PrivacyModeStatus, EditHistoryAppendChangesResponse, CppEditHistoryStatusRequest, CppEditHistoryStatusResponse, BlockDiffPatch, BlockDiffPatch_Change, BlockDiffPatch_ModelWindow, CppHistoryAppendEvent, CppManualTriggerEvent, CppAcceptEvent, CppRejectEvent, CppSuggestion, TerminalEvent, TerminalEvent_Create, TerminalEvent_Exit, TerminalEvent_CommandStart, TerminalEvent_CommandFinish, BrowserEvent, BrowserEvent_TabCreated, BrowserEvent_TabClosed, BrowserEvent_Navigation, BrowserEvent_ToolAction, BrowserEvent_ToolAction_Source, NtpEvent, RepoEvent, RepoEvent_Type, GitEvent, GitEvent_OperationType, WorktreeEvent, WorktreeEvent_EventType, WorktreeEvent_WorktreeComposerMapping, WorktreeEvent_BackgroundAgentComposerMapping, ReviewChangesOpenedEvent, ToolCallEvent, SearchMatch, SearchResultFile, SearchEvent;