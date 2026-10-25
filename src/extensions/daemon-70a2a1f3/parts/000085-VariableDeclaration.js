var __protoPackage75, __protoMessage375, WriteCanvasFailReason, ReadCanvasFailReason, CloudCanvasToolDiagnosticPosition, CloudCanvasToolDiagnosticRange, CloudCanvasToolDiagnostic, WriteCanvasArgs, WriteCanvasSuccess, WriteCanvasFailure, WriteCanvasResult, WriteCanvasToolCall, ReadCanvasArgs, ReadCanvasSuccess, ReadCanvasFailure, ReadCanvasResult, ReadCanvasToolCall;
var init_cloud_canvas_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/cloud_canvas_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage75 = "agent.v1.";
    __protoMessage375 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage75;
      }
    };
    WriteCanvasFailReason = enumType2(proto3, __protoPackage75, "WriteCanvasFailReason", [[0, "UNSPECIFIED"], [1, "TYPECHECK_FAILED"], [2, "COMPILE_FAILED"], [3, "TOO_LARGE"], [4, "UNAVAILABLE"], [5, "NOT_FOUND"], [6, "REFUSED"]], 1);
    ReadCanvasFailReason = enumType2(proto3, __protoPackage75, "ReadCanvasFailReason", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "UNAVAILABLE"], [3, "REFUSED"], [4, "INVALID_REFERENCE"]], 1);
    CloudCanvasToolDiagnosticPosition = class _CloudCanvasToolDiagnosticPosition extends __protoMessage375 {
      constructor(data) {
        super();
        this.line = 0;
        this.character = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasToolDiagnosticPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasToolDiagnosticPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasToolDiagnosticPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasToolDiagnosticPosition, a, b2);
      }
      static $() {
        return ["CloudCanvasToolDiagnosticPosition|1 line 5|2 character 5"];
      }
    };
    CloudCanvasToolDiagnosticRange = class _CloudCanvasToolDiagnosticRange extends __protoMessage375 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasToolDiagnosticRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasToolDiagnosticRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasToolDiagnosticRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasToolDiagnosticRange, a, b2);
      }
      static $() {
        return ["CloudCanvasToolDiagnosticRange|1 start #0|2 end #0", CloudCanvasToolDiagnosticPosition];
      }
    };
    CloudCanvasToolDiagnostic = class _CloudCanvasToolDiagnostic extends __protoMessage375 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasToolDiagnostic().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasToolDiagnostic().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasToolDiagnostic().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasToolDiagnostic, a, b2);
      }
      static $() {
        return ["CloudCanvasToolDiagnostic|1 message 9|2 code 9?|3 severity 5?|4 range #0?", CloudCanvasToolDiagnosticRange];
      }
    };
    WriteCanvasArgs = class _WriteCanvasArgs extends __protoMessage375 {
      constructor(data) {
        super();
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasArgs, a, b2);
      }
      static $() {
        return ["WriteCanvasArgs|1 contents 9|2 canvas_id 9?|3 title 9?"];
      }
    };
    WriteCanvasSuccess = class _WriteCanvasSuccess extends __protoMessage375 {
      constructor(data) {
        super();
        this.canvasId = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasSuccess, a, b2);
      }
      static $() {
        return ["WriteCanvasSuccess|1 canvas_id 9|2 title 9?|3 url 9"];
      }
    };
    WriteCanvasFailure = class _WriteCanvasFailure extends __protoMessage375 {
      constructor(data) {
        super();
        this.reason = WriteCanvasFailReason.UNSPECIFIED;
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasFailure, a, b2);
      }
      static $() {
        return ["WriteCanvasFailure|1 reason #0|2 diagnostics #1*|3 detail 9?", WriteCanvasFailReason, CloudCanvasToolDiagnostic];
      }
    };
    WriteCanvasResult = class _WriteCanvasResult extends __protoMessage375 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasResult, a, b2);
      }
      static $() {
        return ["WriteCanvasResult|1 success #0 result|2 failure #1 result", WriteCanvasSuccess, WriteCanvasFailure];
      }
    };
    WriteCanvasToolCall = class _WriteCanvasToolCall extends __protoMessage375 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasToolCall, a, b2);
      }
      static $() {
        return ["WriteCanvasToolCall|1 args #0|2 result #1", WriteCanvasArgs, WriteCanvasResult];
      }
    };
    ReadCanvasArgs = class _ReadCanvasArgs extends __protoMessage375 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasArgs, a, b2);
      }
      static $() {
        return ["ReadCanvasArgs|1 canvas_id 9?|2 url 9?"];
      }
    };
    ReadCanvasSuccess = class _ReadCanvasSuccess extends __protoMessage375 {
      constructor(data) {
        super();
        this.canvasId = "";
        this.url = "";
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasSuccess, a, b2);
      }
      static $() {
        return ["ReadCanvasSuccess|1 canvas_id 9|2 title 9?|3 url 9|4 source 9"];
      }
    };
    ReadCanvasFailure = class _ReadCanvasFailure extends __protoMessage375 {
      constructor(data) {
        super();
        this.reason = ReadCanvasFailReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasFailure, a, b2);
      }
      static $() {
        return ["ReadCanvasFailure|1 reason #0|2 detail 9?", ReadCanvasFailReason];
      }
    };
    ReadCanvasResult = class _ReadCanvasResult extends __protoMessage375 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasResult, a, b2);
      }
      static $() {
        return ["ReadCanvasResult|1 success #0 result|2 failure #1 result", ReadCanvasSuccess, ReadCanvasFailure];
      }
    };
    ReadCanvasToolCall = class _ReadCanvasToolCall extends __protoMessage375 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasToolCall, a, b2);
      }
      static $() {
        return ["ReadCanvasToolCall|1 args #0|2 result #1", ReadCanvasArgs, ReadCanvasResult];
      }
    };
  }
});
var __protoPackage76, __protoMessage376, GenerateVideoArgs, GenerateVideoResult, GenerateVideoSuccess, GenerateVideoError, GenerateVideoToolCall;
var init_generate_video_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/generate_video_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage76 = "agent.v1.";
    __protoMessage376 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage76;
      }
    };
    GenerateVideoArgs = class _GenerateVideoArgs extends __protoMessage376 {
      constructor(data) {
        super();
        this.prompt = "";
        this.referenceImagePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateVideoArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateVideoArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateVideoArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateVideoArgs, a, b2);
      }
      static $() {
        return ["GenerateVideoArgs|1 prompt 9|2 file_path 9?|3 image_path 9?|4 reference_image_paths 9*|5 duration_seconds 13?|6 aspect_ratio 9?|7 resolution 9?|8 last_frame_path 9?"];
      }
    };
    GenerateVideoResult = class _GenerateVideoResult extends __protoMessage376 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateVideoResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateVideoResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateVideoResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateVideoResult, a, b2);
      }
      static $() {
        return ["GenerateVideoResult|1 success #0 result|2 error #1 result", GenerateVideoSuccess, GenerateVideoError];
      }
    };
    GenerateVideoSuccess = class _GenerateVideoSuccess extends __protoMessage376 {
      constructor(data) {
        super();
        this.filePath = "";
        this.durationSeconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateVideoSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateVideoSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateVideoSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateVideoSuccess, a, b2);
      }
      static $() {
        return ["GenerateVideoSuccess|1 file_path 9|2 duration_seconds 13"];
      }
    };
    GenerateVideoError = class _GenerateVideoError extends __protoMessage376 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateVideoError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateVideoError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateVideoError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateVideoError, a, b2);
      }
      static $() {
        return ["GenerateVideoError|1 error 9"];
      }
    };
    GenerateVideoToolCall = class _GenerateVideoToolCall extends __protoMessage376 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateVideoToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateVideoToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateVideoToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateVideoToolCall, a, b2);
      }
      static $() {
        return ["GenerateVideoToolCall|1 args #0|2 result #1", GenerateVideoArgs, GenerateVideoResult];
      }
    };
  }
});
var __protoPackage77, __protoMessage377, XSearchArgs, XSearchResult, XSearchSuccess, XSearchCitation, XSearchError, XSearchRejected, XSearchToolCall;
var init_x_search_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/x_search_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage77 = "agent.v1.";
    __protoMessage377 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage77;
      }
    };
    XSearchArgs = class _XSearchArgs extends __protoMessage377 {
      constructor(data) {
        super();
        this.query = "";
        this.allowedXHandles = [];
        this.excludedXHandles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchArgs, a, b2);
      }
      static $() {
        return ["XSearchArgs|1 query 9|2 from_date 9?|3 to_date 9?|4 allowed_x_handles 9*|5 excluded_x_handles 9*"];
      }
    };
    XSearchResult = class _XSearchResult extends __protoMessage377 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchResult, a, b2);
      }
      static $() {
        return ["XSearchResult|1 success #0 result|2 error #1 result|3 rejected #2 result", XSearchSuccess, XSearchError, XSearchRejected];
      }
    };
    XSearchSuccess = class _XSearchSuccess extends __protoMessage377 {
      constructor(data) {
        super();
        this.answer = "";
        this.citations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchSuccess, a, b2);
      }
      static $() {
        return ["XSearchSuccess|1 answer 9|2 citations #0*", XSearchCitation];
      }
    };
    XSearchCitation = class _XSearchCitation extends __protoMessage377 {
      constructor(data) {
        super();
        this.url = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchCitation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchCitation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchCitation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchCitation, a, b2);
      }
      static $() {
        return ["XSearchCitation|1 url 9|2 title 9"];
      }
    };
    XSearchError = class _XSearchError extends __protoMessage377 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchError, a, b2);
      }
      static $() {
        return ["XSearchError|1 error 9"];
      }
    };
    XSearchRejected = class _XSearchRejected extends __protoMessage377 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchRejected, a, b2);
      }
      static $() {
        return ["XSearchRejected|1 reason 9"];
      }
    };
    XSearchToolCall = class _XSearchToolCall extends __protoMessage377 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XSearchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XSearchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XSearchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XSearchToolCall, a, b2);
      }
      static $() {
        return ["XSearchToolCall|1 args #0|2 result #1", XSearchArgs, XSearchResult];
      }
    };
  }
});
var __protoPackage78, __protoMessage378, GetPrCodeTourArgs, PrCodeTourRevisionSnapshot, GetPrCodeTourSuccess, GetPrCodeTourError, GetPrCodeTourResult, GetPrCodeTourToolCall;
var init_get_pr_code_tour_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/get_pr_code_tour_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage78 = "agent.v1.";
    __protoMessage378 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage78;
      }
    };
    GetPrCodeTourArgs = class _GetPrCodeTourArgs extends __protoMessage378 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrCodeTourArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrCodeTourArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrCodeTourArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrCodeTourArgs, a, b2);
      }
      static $() {
        return ["GetPrCodeTourArgs|1 tool_call_id 9|2 revision_id 9?|3 section_id 9?|4 head_sha 9?|5 pr_url 9?"];
      }
    };
    PrCodeTourRevisionSnapshot = class _PrCodeTourRevisionSnapshot extends __protoMessage378 {
      constructor(data) {
        super();
        this.revisionId = "";
        this.status = "";
        this.headSha = "";
        this.feedback = "";
        this.updatedAtMs = protoInt64.zero;
        this.isCurrent = false;
        this.markdown = "";
        this.source = "";
        this.prUrl = "";
        this.editedByBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrCodeTourRevisionSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrCodeTourRevisionSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrCodeTourRevisionSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrCodeTourRevisionSnapshot, a, b2);
      }
      static $() {
        return ["PrCodeTourRevisionSnapshot|1 revision_id 9|2 status 9|3 head_sha 9|4 feedback 9|5 updated_at_ms 3|6 is_current 8|7 markdown 9|8 source 9|9 pr_url 9|10 edited_by_bc_id 9"];
      }
    };
    GetPrCodeTourSuccess = class _GetPrCodeTourSuccess extends __protoMessage378 {
      constructor(data) {
        super();
        this.revisions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrCodeTourSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrCodeTourSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrCodeTourSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrCodeTourSuccess, a, b2);
      }
      static $() {
        return ["GetPrCodeTourSuccess|1 revisions #0*|2 section_id 9?", PrCodeTourRevisionSnapshot];
      }
    };
    GetPrCodeTourError = class _GetPrCodeTourError extends __protoMessage378 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrCodeTourError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrCodeTourError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrCodeTourError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrCodeTourError, a, b2);
      }
      static $() {
        return ["GetPrCodeTourError|1 error 9"];
      }
    };
    GetPrCodeTourResult = class _GetPrCodeTourResult extends __protoMessage378 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrCodeTourResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrCodeTourResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrCodeTourResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrCodeTourResult, a, b2);
      }
      static $() {
        return ["GetPrCodeTourResult|1 success #0 result|2 error #1 result", GetPrCodeTourSuccess, GetPrCodeTourError];
      }
    };
    GetPrCodeTourToolCall = class _GetPrCodeTourToolCall extends __protoMessage378 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrCodeTourToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrCodeTourToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrCodeTourToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrCodeTourToolCall, a, b2);
      }
      static $() {
        return ["GetPrCodeTourToolCall|1 args #0|2 result #1", GetPrCodeTourArgs, GetPrCodeTourResult];
      }
    };
  }
});
var __protoPackage79, __protoMessage379, UpdatePrCodeTourExecutionMode, UpdatePrCodeTourArgs, UpdatePrCodeTourResult, UpdatePrCodeTourSuccess, UpdatePrCodeTourError, UpdatePrCodeTourToolCall;
var init_update_pr_code_tour_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/update_pr_code_tour_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage79 = "agent.v1.";
    __protoMessage379 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage79;
      }
    };
    UpdatePrCodeTourExecutionMode = enumType2(proto3, __protoPackage79, "UpdatePrCodeTourExecutionMode", [[0, "UNSPECIFIED"], [1, "SERVER_SCHEDULED"], [2, "CLIENT_REQUIRED"], [3, "SKIPPED"], [4, "EDITED"]], 1);
    UpdatePrCodeTourArgs = class _UpdatePrCodeTourArgs extends __protoMessage379 {
      constructor(data) {
        super();
        this.feedback = "";
        this.toolCallId = "";
        this.scopeCommitHashes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourArgs, a, b2);
      }
      static $() {
        return ["UpdatePrCodeTourArgs|1 feedback 9|2 tool_call_id 9|3 base_sha 9?|4 head_sha 9?|5 source_revision_id 9?|6 revision_id 9?|7 markdown 9?|8 heading 9?|9 artifact_path 9?|10 artifact_alt 9?|11 scope_commit_hashes 9*|12 explicit_user_prompt 9?|13 pr_url 9?"];
      }
    };
    UpdatePrCodeTourResult = class _UpdatePrCodeTourResult extends __protoMessage379 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourResult, a, b2);
      }
      static $() {
        return ["UpdatePrCodeTourResult|1 success #0 result|2 error #1 result", UpdatePrCodeTourSuccess, UpdatePrCodeTourError];
      }
    };
    UpdatePrCodeTourSuccess = class _UpdatePrCodeTourSuccess extends __protoMessage379 {
      constructor(data) {
        super();
        this.revisionId = "";
        this.message = "";
        this.executionMode = UpdatePrCodeTourExecutionMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourSuccess, a, b2);
      }
      static $() {
        return ["UpdatePrCodeTourSuccess|1 revision_id 9|2 message 9|3 execution_mode #0", UpdatePrCodeTourExecutionMode];
      }
    };
    UpdatePrCodeTourError = class _UpdatePrCodeTourError extends __protoMessage379 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourError, a, b2);
      }
      static $() {
        return ["UpdatePrCodeTourError|1 error 9"];
      }
    };
    UpdatePrCodeTourToolCall = class _UpdatePrCodeTourToolCall extends __protoMessage379 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourToolCall, a, b2);
      }
      static $() {
        return ["UpdatePrCodeTourToolCall|1 args #0|2 result #1", UpdatePrCodeTourArgs, UpdatePrCodeTourResult];
      }
    };
  }
});
var __protoPackage80, PackageType;
var init_cursor_packages_pb = __esm({
  "../proto/dist/generated/agent/v1/cursor_packages_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage80 = "agent.v1.";
    PackageType = enumType2(proto3, __protoPackage80, "PackageType", [[0, "UNSPECIFIED"], [1, "CURSOR_PROJECT"], [2, "CURSOR_PERSONAL"], [3, "CLAUDE_SKILL"], [4, "CLAUDE_PLUGIN"]], 1);
  }
});
var __protoPackage81, __protoMessage380, RepositoryIndexingInfo;
var init_repo_pb = __esm({
  "../proto/dist/generated/agent/v1/repo_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage81 = "agent.v1.";
    __protoMessage380 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage81;
      }
    };
    RepositoryIndexingInfo = class _RepositoryIndexingInfo extends __protoMessage380 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.remoteUrls = [];
        this.remoteNames = [];
        this.repoName = "";
        this.repoOwner = "";
        this.isTracked = false;
        this.isLocal = false;
        this.workspaceUri = "";
        this.pathEncryptionKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepositoryIndexingInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepositoryIndexingInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepositoryIndexingInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepositoryIndexingInfo, a, b2);
      }
      static $() {
        return ["RepositoryIndexingInfo|1 relative_workspace_path 9|2 remote_urls 9*|3 remote_names 9*|4 repo_name 9|5 repo_owner 9|6 is_tracked 8|7 is_local 8|8 orthogonal_transform_seed 1?|9 workspace_uri 9|10 path_encryption_key 9"];
      }
    };
  }
});
var __protoPackage82, __protoMessage381, AgentSkill, AgentSkillMetadata;