SubagentReturnCall = class _SubagentReturnCall extends __protoMessage3115 {
      constructor(data) {
        super();
        this.subagentType = SubagentType2.UNSPECIFIED;
        this.returnValue = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentReturnCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentReturnCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentReturnCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentReturnCall, a, b2);
      }
      static $() {
        return ["SubagentReturnCall|1 subagent_type #0|2 deep_search_return_value #1 return_value|3 fix_lints_return_value #2 return_value|4 task_return_value #3 return_value|5 spec_return_value #4 return_value", SubagentType2, DeepSearchSubagentReturnValue, FixLintsSubagentReturnValue, TaskSubagentReturnValue, SpecSubagentReturnValue];
      }
    };
    SubagentInfo = class _SubagentInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.subagentType = SubagentType2.UNSPECIFIED;
        this.subagentId = "";
        this.params = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentInfo, a, b2);
      }
      static $() {
        return ["SubagentInfo|1 subagent_type #0|2 subagent_id 9|3 deep_search_params #1 params|4 fix_lints_params #2 params|6 task_params #3 params|7 spec_params #4 params|5 parent_request_id 9?", SubagentType2, DeepSearchSubagentParams, FixLintsSubagentParams, TaskSubagentParams, SpecSubagentParams];
      }
    };
    DeepSearchSubagentParams = class _DeepSearchSubagentParams extends __protoMessage3115 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchSubagentParams, a, b2);
      }
      static $() {
        return ["DeepSearchSubagentParams|1 query 9"];
      }
    };
    DeepSearchSubagentReturnValue = class _DeepSearchSubagentReturnValue extends __protoMessage3115 {
      constructor(data) {
        super();
        this.contextItems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchSubagentReturnValue, a, b2);
      }
      static $() {
        return ["DeepSearchSubagentReturnValue|1 context_items #0*", DeepSearchSubagentReturnValue_ContextItem];
      }
    };
    DeepSearchSubagentReturnValue_ContextItem = class _DeepSearchSubagentReturnValue_ContextItem extends __protoMessage3115 {
      constructor(data) {
        super();
        this.file = "";
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchSubagentReturnValue_ContextItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchSubagentReturnValue_ContextItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchSubagentReturnValue_ContextItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchSubagentReturnValue_ContextItem, a, b2);
      }
      static $() {
        return ["DeepSearchSubagentReturnValue.ContextItem|1 file 9|2 line_range #0?|3 explanation 9", LineRange];
      }
    };
    FixLintsSubagentParams = class _FixLintsSubagentParams extends __protoMessage3115 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsSubagentParams, a, b2);
      }
      static $() {
        return ["FixLintsSubagentParams"];
      }
    };
    FixLintsSubagentReturnValue = class _FixLintsSubagentReturnValue extends __protoMessage3115 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsSubagentReturnValue, a, b2);
      }
      static $() {
        return ["FixLintsSubagentReturnValue"];
      }
    };
    TaskSubagentParams = class _TaskSubagentParams extends __protoMessage3115 {
      constructor(data) {
        super();
        this.taskDescription = "";
        this.allowedWriteDirectories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSubagentParams, a, b2);
      }
      static $() {
        return ["TaskSubagentParams|1 task_description 9|2 allowed_write_directories 9*"];
      }
    };
    TaskSubagentReturnValue = class _TaskSubagentReturnValue extends __protoMessage3115 {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSubagentReturnValue, a, b2);
      }
      static $() {
        return ["TaskSubagentReturnValue|1 summary 9"];
      }
    };
    SpecSubagentParams = class _SpecSubagentParams extends __protoMessage3115 {
      constructor(data) {
        super();
        this.plan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpecSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpecSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpecSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpecSubagentParams, a, b2);
      }
      static $() {
        return ["SpecSubagentParams|1 plan 9"];
      }
    };
    SpecSubagentReturnValue = class _SpecSubagentReturnValue extends __protoMessage3115 {
      constructor(data) {
        super();
        this.summary = "";
        this.stringReplacements = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpecSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpecSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpecSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpecSubagentReturnValue, a, b2);
      }
      static $() {
        return ["SpecSubagentReturnValue|1 summary 9|2 string_replacements #0*", StringReplacement];
      }
    };
    StringReplacement = class _StringReplacement extends __protoMessage3115 {
      constructor(data) {
        super();
        this.oldString = "";
        this.newString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StringReplacement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StringReplacement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StringReplacement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StringReplacement, a, b2);
      }
      static $() {
        return ["StringReplacement|1 old_string 9|2 new_string 9"];
      }
    };
    ProjectLayout = class _ProjectLayout extends __protoMessage3115 {
      constructor(data) {
        super();
        this.rootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayout().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayout().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayout().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayout, a, b2);
      }
      static $() {
        return ["ProjectLayout|1 root_path 9|2 content #0|3 list_dir_v2_result #1?", ProjectLayoutDirectoryContent, ListDirV2Result];
      }
    };
    ProjectLayoutDirectoryContent = class _ProjectLayoutDirectoryContent extends __protoMessage3115 {
      constructor(data) {
        super();
        this.directories = [];
        this.files = [];
        this.hiddenFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayoutDirectoryContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayoutDirectoryContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayoutDirectoryContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayoutDirectoryContent, a, b2);
      }
      static $() {
        return ["ProjectLayoutDirectoryContent|1 directories #0*|2 files #1*|3 total_files 5?|4 total_subfolders 5?|5 hidden_files #1*", ProjectLayoutDirectory, ProjectLayoutFile];
      }
    };
    ProjectLayoutDirectory = class _ProjectLayoutDirectory extends __protoMessage3115 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayoutDirectory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayoutDirectory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayoutDirectory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayoutDirectory, a, b2);
      }
      static $() {
        return ["ProjectLayoutDirectory|1 name 9|2 content #0", ProjectLayoutDirectoryContent];
      }
    };
    ProjectLayoutFile = class _ProjectLayoutFile extends __protoMessage3115 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayoutFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayoutFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayoutFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayoutFile, a, b2);
      }
      static $() {
        return ["ProjectLayoutFile|1 name 9"];
      }
    };
    ConvertOALToNALRequest = class _ConvertOALToNALRequest extends __protoMessage3115 {
      constructor(data) {
        super();
        this.fileStates = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConvertOALToNALRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConvertOALToNALRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConvertOALToNALRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertOALToNALRequest, a, b2);
      }
      static $() {
        return ["ConvertOALToNALRequest|1 request #0|2 file_states 9,#1", StreamUnifiedChatRequest, FileState];
      }
    };
    ConvertOALToNALResponse = class _ConvertOALToNALResponse extends __protoMessage3115 {
      constructor(data) {
        super();
        this.blobs = {};
        this.bubbleCheckpoints = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConvertOALToNALResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConvertOALToNALResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConvertOALToNALResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertOALToNALResponse, a, b2);
      }
      static $() {
        return ["ConvertOALToNALResponse|1 conversation_state #0|2 blobs 9,12|3 bubble_checkpoints 9,#0", ConversationStateStructure];
      }
    };