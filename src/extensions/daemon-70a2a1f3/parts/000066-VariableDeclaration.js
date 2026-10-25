var init_ask_question_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/ask_question_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage31 = "agent.v1.";
    __protoMessage331 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage31;
      }
    };
    AskQuestionToolCall = class _AskQuestionToolCall extends __protoMessage331 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionToolCall, a, b2);
      }
      static $() {
        return ["AskQuestionToolCall|1 args #0|2 result #1", AskQuestionArgs, AskQuestionResult];
      }
    };
    AskQuestionArgs = class _AskQuestionArgs extends __protoMessage331 {
      constructor(data) {
        super();
        this.title = "";
        this.questions = [];
        this.runAsync = false;
        this.asyncOriginalToolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionArgs, a, b2);
      }
      static $() {
        return ["AskQuestionArgs|1 title 9|2 questions #0*|5 run_async 8|6 async_original_tool_call_id 9", AskQuestionArgs_Question];
      }
    };
    AskQuestionArgs_Question = class _AskQuestionArgs_Question extends __protoMessage331 {
      constructor(data) {
        super();
        this.id = "";
        this.prompt = "";
        this.options = [];
        this.allowMultiple = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionArgs_Question().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionArgs_Question().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionArgs_Question().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionArgs_Question, a, b2);
      }
      static $() {
        return ["AskQuestionArgs.Question|1 id 9|2 prompt 9|3 options #0*|4 allow_multiple 8", AskQuestionArgs_Option];
      }
    };
    AskQuestionArgs_Option = class _AskQuestionArgs_Option extends __protoMessage331 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionArgs_Option().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionArgs_Option().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionArgs_Option().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionArgs_Option, a, b2);
      }
      static $() {
        return ["AskQuestionArgs.Option|1 id 9|2 label 9"];
      }
    };
    AskQuestionAsync = class _AskQuestionAsync extends __protoMessage331 {
      constructor(data) {
        super();
        this.interactionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionAsync().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionAsync().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionAsync().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionAsync, a, b2);
      }
      static $() {
        return ["AskQuestionAsync|1 interaction_id 9"];
      }
    };
    AskQuestionResult = class _AskQuestionResult extends __protoMessage331 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionResult, a, b2);
      }
      static $() {
        return ["AskQuestionResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 async #3 result", AskQuestionSuccess, AskQuestionError, AskQuestionRejected, AskQuestionAsync];
      }
    };
    AskQuestionSuccess = class _AskQuestionSuccess extends __protoMessage331 {
      constructor(data) {
        super();
        this.answers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionSuccess, a, b2);
      }
      static $() {
        return ["AskQuestionSuccess|1 answers #0*", AskQuestionSuccess_Answer];
      }
    };
    AskQuestionSuccess_Answer = class _AskQuestionSuccess_Answer extends __protoMessage331 {
      constructor(data) {
        super();
        this.questionId = "";
        this.selectedOptionIds = [];
        this.freeformText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionSuccess_Answer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionSuccess_Answer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionSuccess_Answer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionSuccess_Answer, a, b2);
      }
      static $() {
        return ["AskQuestionSuccess.Answer|1 question_id 9|2 selected_option_ids 9*|3 freeform_text 9"];
      }
    };
    AskQuestionError = class _AskQuestionError extends __protoMessage331 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionError, a, b2);
      }
      static $() {
        return ["AskQuestionError|1 error_message 9"];
      }
    };
    AskQuestionRejected = class _AskQuestionRejected extends __protoMessage331 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionRejected, a, b2);
      }
      static $() {
        return ["AskQuestionRejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage32, __protoMessage332, FetchArgs, FetchResult, FetchSuccess, FetchError;
var init_fetch_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/fetch_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage32 = "agent.v1.";
    __protoMessage332 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage32;
      }
    };
    FetchArgs = class _FetchArgs extends __protoMessage332 {
      constructor(data) {
        super();
        this.url = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchArgs, a, b2);
      }
      static $() {
        return ["FetchArgs|1 url 9|2 tool_call_id 9"];
      }
    };
    FetchResult = class _FetchResult extends __protoMessage332 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchResult, a, b2);
      }
      static $() {
        return ["FetchResult|1 success #0 result|2 error #1 result", FetchSuccess, FetchError];
      }
    };
    FetchSuccess = class _FetchSuccess extends __protoMessage332 {
      constructor(data) {
        super();
        this.url = "";
        this.content = "";
        this.statusCode = 0;
        this.contentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchSuccess, a, b2);
      }
      static $() {
        return ["FetchSuccess|1 url 9|2 content 9|3 status_code 5|4 content_type 9"];
      }
    };
    FetchError = class _FetchError extends __protoMessage332 {
      constructor(data) {
        super();
        this.url = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchError, a, b2);
      }
      static $() {
        return ["FetchError|1 url 9|2 error 9"];
      }
    };
  }
});
var __protoPackage33, __protoMessage333, FetchToolCall;
var init_fetch_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/fetch_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_fetch_exec_pb();
    init_compact();
    __protoPackage33 = "agent.v1.";
    __protoMessage333 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage33;
      }
    };
    FetchToolCall = class _FetchToolCall extends __protoMessage333 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchToolCall, a, b2);
      }
      static $() {
        return ["FetchToolCall|1 args #0|2 result #1", FetchArgs, FetchResult];
      }
    };
  }
});
var __protoPackage34, __protoMessage334, SwitchModeArgs, SwitchModeResult, SwitchModeSuccess, SwitchModeError, SwitchModeRejected, SwitchModeToolCall, SwitchModeRequestQuery, SwitchModeRequestResponse, SwitchModeRequestResponse_Approved, SwitchModeRequestResponse_Rejected;
var init_switch_mode_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/switch_mode_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage34 = "agent.v1.";
    __protoMessage334 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage34;
      }
    };
    SwitchModeArgs = class _SwitchModeArgs extends __protoMessage334 {
      constructor(data) {
        super();
        this.targetModeId = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeArgs, a, b2);
      }
      static $() {
        return ["SwitchModeArgs|1 target_mode_id 9|2 explanation 9?|3 tool_call_id 9"];
      }
    };
    SwitchModeResult = class _SwitchModeResult extends __protoMessage334 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeResult, a, b2);
      }
      static $() {
        return ["SwitchModeResult|1 success #0 result|2 error #1 result|3 rejected #2 result", SwitchModeSuccess, SwitchModeError, SwitchModeRejected];
      }
    };
    SwitchModeSuccess = class _SwitchModeSuccess extends __protoMessage334 {
      constructor(data) {
        super();
        this.fromModeId = "";
        this.toModeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeSuccess, a, b2);
      }
      static $() {
        return ["SwitchModeSuccess|1 from_mode_id 9|2 to_mode_id 9"];
      }
    };
    SwitchModeError = class _SwitchModeError extends __protoMessage334 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeError, a, b2);
      }
      static $() {
        return ["SwitchModeError|1 error 9"];
      }
    };
    SwitchModeRejected = class _SwitchModeRejected extends __protoMessage334 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRejected, a, b2);
      }
      static $() {
        return ["SwitchModeRejected|1 reason 9"];
      }
    };
    SwitchModeToolCall = class _SwitchModeToolCall extends __protoMessage334 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeToolCall, a, b2);
      }
      static $() {
        return ["SwitchModeToolCall|1 args #0|2 result #1", SwitchModeArgs, SwitchModeResult];
      }
    };
    SwitchModeRequestQuery = class _SwitchModeRequestQuery extends __protoMessage334 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestQuery, a, b2);
      }
      static $() {
        return ["SwitchModeRequestQuery|1 args #0", SwitchModeArgs];
      }
    };
    SwitchModeRequestResponse = class _SwitchModeRequestResponse extends __protoMessage334 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestResponse, a, b2);
      }
      static $() {
        return ["SwitchModeRequestResponse|1 approved #0 result|2 rejected #1 result", SwitchModeRequestResponse_Approved, SwitchModeRequestResponse_Rejected];
      }
    };
    SwitchModeRequestResponse_Approved = class _SwitchModeRequestResponse_Approved extends __protoMessage334 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestResponse_Approved, a, b2);
      }
      static $() {
        return ["SwitchModeRequestResponse.Approved"];
      }
    };
    SwitchModeRequestResponse_Rejected = class _SwitchModeRequestResponse_Rejected extends __protoMessage334 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestResponse_Rejected, a, b2);
      }
      static $() {
        return ["SwitchModeRequestResponse.Rejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage35, __protoMessage335, GenerateImageArgs, GenerateImageResult, GenerateImageSuccess, GenerateImageError, GenerateImageToolCall, GenerateImageRequestQuery, GenerateImageRequestResponse, GenerateImageRequestResponse_Approved, GenerateImageRequestResponse_Rejected;
var init_generate_image_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/generate_image_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage35 = "agent.v1.";
    __protoMessage335 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage35;
      }
    };
    GenerateImageArgs = class _GenerateImageArgs extends __protoMessage335 {
      constructor(data) {
        super();
        this.description = "";
        this.referenceImagePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageArgs, a, b2);
      }
      static $() {
        return ["GenerateImageArgs|1 description 9|2 file_path 9?|5 reference_image_paths 9*|6 aspect_ratio 9?"];
      }
    };
    GenerateImageResult = class _GenerateImageResult extends __protoMessage335 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageResult, a, b2);
      }
      static $() {
        return ["GenerateImageResult|1 success #0 result|2 error #1 result", GenerateImageSuccess, GenerateImageError];
      }
    };
    GenerateImageSuccess = class _GenerateImageSuccess extends __protoMessage335 {
      constructor(data) {
        super();
        this.filePath = "";
        this.imageData = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageSuccess, a, b2);
      }
      static $() {
        return ["GenerateImageSuccess|1 file_path 9|2 image_data 9"];
      }
    };
    GenerateImageError = class _GenerateImageError extends __protoMessage335 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageError, a, b2);
      }
      static $() {
        return ["GenerateImageError|1 error 9"];
      }
    };
    GenerateImageToolCall = class _GenerateImageToolCall extends __protoMessage335 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageToolCall, a, b2);
      }
      static $() {
        return ["GenerateImageToolCall|1 args #0|2 result #1", GenerateImageArgs, GenerateImageResult];
      }
    };
    GenerateImageRequestQuery = class _GenerateImageRequestQuery extends __protoMessage335 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestQuery, a, b2);
      }
      static $() {
        return ["GenerateImageRequestQuery|1 args #0|2 tool_call_id 9", GenerateImageArgs];
      }
    };
    GenerateImageRequestResponse = class _GenerateImageRequestResponse extends __protoMessage335 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestResponse, a, b2);
      }
      static $() {
        return ["GenerateImageRequestResponse|1 approved #0 result|2 rejected #1 result", GenerateImageRequestResponse_Approved, GenerateImageRequestResponse_Rejected];
      }
    };
    GenerateImageRequestResponse_Approved = class _GenerateImageRequestResponse_Approved extends __protoMessage335 {
      constructor(data) {
        super();
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestResponse_Approved, a, b2);
      }
      static $() {
        return ["GenerateImageRequestResponse.Approved|1 description 9"];
      }
    };
    GenerateImageRequestResponse_Rejected = class _GenerateImageRequestResponse_Rejected extends __protoMessage335 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestResponse_Rejected, a, b2);
      }
      static $() {
        return ["GenerateImageRequestResponse.Rejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage36, __protoMessage336, RecordingMode, RequestedFilePathRejectedReason, RecordScreenArgs, RecordScreenResult, RecordScreenStartSuccess, RecordScreenSaveSuccess, RecordScreenDiscardSuccess, RecordScreenFailure;