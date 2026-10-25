var init_read_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/read_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_cursor_rules_pb();
    init_compact();
    __protoPackage13 = "agent.v1.";
    __protoMessage313 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage13;
      }
    };
    ReadToolCall = class _ReadToolCall extends __protoMessage313 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolCall, a, b2);
      }
      static $() {
        return ["ReadToolCall|1 args #0|2 result #1", ReadToolArgs, ReadToolResult];
      }
    };
    ReadToolArgs = class _ReadToolArgs extends __protoMessage313 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolArgs, a, b2);
      }
      static $() {
        return ["ReadToolArgs|1 path 9|2 offset 5?|3 limit 5?|5 include_line_numbers 8?"];
      }
    };
    ReadToolResult = class _ReadToolResult extends __protoMessage313 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolResult, a, b2);
      }
      static $() {
        return ["ReadToolResult|1 success #0 result|2 error #1 result", ReadToolSuccess, ReadToolError];
      }
    };
    ReadRange = class _ReadRange extends __protoMessage313 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadRange, a, b2);
      }
      static $() {
        return ["ReadRange|1 start_line 13|2 end_line 13"];
      }
    };
    ReadToolSuccess = class _ReadToolSuccess extends __protoMessage313 {
      constructor(data) {
        super();
        this.output = {
          case: void 0
        };
        this.isEmpty = false;
        this.exceededLimit = false;
        this.totalLines = 0;
        this.fileSize = 0;
        this.path = "";
        this.relatedCursorRulePaths = [];
        this.relatedCursorRules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolSuccess, a, b2);
      }
      static $() {
        return ["ReadToolSuccess|1 content 9 output|6 data 12 output|9 data_blob_id 12 output|10 content_blob_id 12 output|2 is_empty 8|3 exceeded_limit 8|4 total_lines 13|5 file_size 13|7 path 9|8 read_range #0?|11 include_line_numbers 8?|12 related_cursor_rule_paths 9*|13 related_cursor_rules #1*", ReadRange, CursorRule];
      }
    };
    ReadToolError = class _ReadToolError extends __protoMessage313 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolError, a, b2);
      }
      static $() {
        return ["ReadToolError|1 error_message 9"];
      }
    };
  }
});
var __protoPackage14, __protoMessage314, TodoStatus, TodoItem, UpdateTodosToolCall, UpdateTodosArgs, UpdateTodosResult, UpdateTodosSuccess, UpdateTodosError, ReadTodosToolCall, ReadTodosArgs, ReadTodosResult, ReadTodosSuccess, ReadTodosError;
var init_todo_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/todo_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage14 = "agent.v1.";
    __protoMessage314 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage14;
      }
    };
    TodoStatus = enumType2(proto3, __protoPackage14, "TodoStatus", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "IN_PROGRESS"], [3, "COMPLETED"], [4, "CANCELLED"]], 1);
    TodoItem = class _TodoItem extends __protoMessage314 {
      constructor(data) {
        super();
        this.id = "";
        this.content = "";
        this.status = TodoStatus.UNSPECIFIED;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        this.dependencies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoItem, a, b2);
      }
      static $() {
        return ["TodoItem|1 id 9|2 content 9|3 status #0|4 created_at 3|5 updated_at 3|6 dependencies 9*", TodoStatus];
      }
    };
    UpdateTodosToolCall = class _UpdateTodosToolCall extends __protoMessage314 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTodosToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTodosToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTodosToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTodosToolCall, a, b2);
      }
      static $() {
        return ["UpdateTodosToolCall|1 args #0|2 result #1", UpdateTodosArgs, UpdateTodosResult];
      }
    };
    UpdateTodosArgs = class _UpdateTodosArgs extends __protoMessage314 {
      constructor(data) {
        super();
        this.todos = [];
        this.merge = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTodosArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTodosArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTodosArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTodosArgs, a, b2);
      }
      static $() {
        return ["UpdateTodosArgs|1 todos #0*|2 merge 8", TodoItem];
      }
    };
    UpdateTodosResult = class _UpdateTodosResult extends __protoMessage314 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTodosResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTodosResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTodosResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTodosResult, a, b2);
      }
      static $() {
        return ["UpdateTodosResult|1 success #0 result|2 error #1 result", UpdateTodosSuccess, UpdateTodosError];
      }
    };
    UpdateTodosSuccess = class _UpdateTodosSuccess extends __protoMessage314 {
      constructor(data) {
        super();
        this.todos = [];
        this.totalCount = 0;
        this.wasMerge = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTodosSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTodosSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTodosSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTodosSuccess, a, b2);
      }
      static $() {
        return ["UpdateTodosSuccess|1 todos #0*|2 total_count 5|3 was_merge 8", TodoItem];
      }
    };
    UpdateTodosError = class _UpdateTodosError extends __protoMessage314 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTodosError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTodosError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTodosError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTodosError, a, b2);
      }
      static $() {
        return ["UpdateTodosError|1 error 9"];
      }
    };
    ReadTodosToolCall = class _ReadTodosToolCall extends __protoMessage314 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadTodosToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadTodosToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadTodosToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTodosToolCall, a, b2);
      }
      static $() {
        return ["ReadTodosToolCall|1 args #0|2 result #1", ReadTodosArgs, ReadTodosResult];
      }
    };
    ReadTodosArgs = class _ReadTodosArgs extends __protoMessage314 {
      constructor(data) {
        super();
        this.statusFilter = [];
        this.idFilter = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadTodosArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadTodosArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadTodosArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTodosArgs, a, b2);
      }
      static $() {
        return ["ReadTodosArgs|1 status_filter #0*|2 id_filter 9*", TodoStatus];
      }
    };
    ReadTodosResult = class _ReadTodosResult extends __protoMessage314 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadTodosResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadTodosResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadTodosResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTodosResult, a, b2);
      }
      static $() {
        return ["ReadTodosResult|1 success #0 result|2 error #1 result", ReadTodosSuccess, ReadTodosError];
      }
    };
    ReadTodosSuccess = class _ReadTodosSuccess extends __protoMessage314 {
      constructor(data) {
        super();
        this.todos = [];
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadTodosSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadTodosSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadTodosSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTodosSuccess, a, b2);
      }
      static $() {
        return ["ReadTodosSuccess|1 todos #0*|2 total_count 5", TodoItem];
      }
    };
    ReadTodosError = class _ReadTodosError extends __protoMessage314 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadTodosError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadTodosError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadTodosError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTodosError, a, b2);
      }
      static $() {
        return ["ReadTodosError|1 error 9"];
      }
    };
  }
});
var __protoPackage15, __protoMessage315, EditArgs, EditResult, EditSuccess, EditFileNotFound, EditReadPermissionDenied, EditWritePermissionDenied, EditRejected, EditError, EditToolCall, EditToolCallDelta;
var init_edit_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/edit_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage15 = "agent.v1.";
    __protoMessage315 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage15;
      }
    };
    EditArgs = class _EditArgs extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditArgs, a, b2);
      }
      static $() {
        return ["EditArgs|1 path 9|6 stream_content 9?"];
      }
    };
    EditResult = class _EditResult extends __protoMessage315 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult, a, b2);
      }
      static $() {
        return ["EditResult|1 success #0 result|2 file_not_found #1 result|3 read_permission_denied #2 result|4 write_permission_denied #3 result|6 rejected #4 result|7 error #5 result", EditSuccess, EditFileNotFound, EditReadPermissionDenied, EditWritePermissionDenied, EditRejected, EditError];
      }
    };
    EditSuccess = class _EditSuccess extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        this.afterFullFileContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditSuccess, a, b2);
      }
      static $() {
        return ["EditSuccess|1 path 9|3 lines_added 5?|4 lines_removed 5?|5 diff_string 9?|6 before_full_file_content 9?|7 after_full_file_content 9|8 message 9?"];
      }
    };
    EditFileNotFound = class _EditFileNotFound extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileNotFound().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileNotFound().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileNotFound().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileNotFound, a, b2);
      }
      static $() {
        return ["EditFileNotFound|1 path 9"];
      }
    };
    EditReadPermissionDenied = class _EditReadPermissionDenied extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditReadPermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditReadPermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditReadPermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditReadPermissionDenied, a, b2);
      }
      static $() {
        return ["EditReadPermissionDenied|1 path 9"];
      }
    };
    EditWritePermissionDenied = class _EditWritePermissionDenied extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        this.isReadonly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditWritePermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditWritePermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditWritePermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditWritePermissionDenied, a, b2);
      }
      static $() {
        return ["EditWritePermissionDenied|1 path 9|2 error 9|3 is_readonly 8"];
      }
    };
    EditRejected = class _EditRejected extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditRejected, a, b2);
      }
      static $() {
        return ["EditRejected|1 path 9|2 reason 9"];
      }
    };
    EditError = class _EditError extends __protoMessage315 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditError, a, b2);
      }
      static $() {
        return ["EditError|1 path 9|2 error 9|5 model_visible_error 9?"];
      }
    };
    EditToolCall = class _EditToolCall extends __protoMessage315 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditToolCall, a, b2);
      }
      static $() {
        return ["EditToolCall|1 args #0|2 result #1", EditArgs, EditResult];
      }
    };
    EditToolCallDelta = class _EditToolCallDelta extends __protoMessage315 {
      constructor(data) {
        super();
        this.streamContentDelta = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditToolCallDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditToolCallDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditToolCallDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditToolCallDelta, a, b2);
      }
      static $() {
        return ["EditToolCallDelta|1 stream_content_delta 9"];
      }
    };
  }
});
var __protoPackage16, __protoMessage316, LsArgs, LsResult, LsSuccess, LsDirectoryTreeNode, LsDirectoryTreeNode_File, LsError, LsRejected, LsTimeout, TerminalMetadata, TerminalMetadata_Command;
var init_ls_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/ls_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_sandbox_pb();
    init_compact();
    __protoPackage16 = "agent.v1.";
    __protoMessage316 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage16;
      }
    };
    LsArgs = class _LsArgs extends __protoMessage316 {
      constructor(data) {
        super();
        this.path = "";
        this.ignore = [];
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsArgs, a, b2);
      }
      static $() {
        return ["LsArgs|1 path 9|2 ignore 9*|3 tool_call_id 9|4 sandbox_policy #0?|5 timeout_ms 13?", SandboxPolicy];
      }
    };
    LsResult = class _LsResult extends __protoMessage316 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsResult, a, b2);
      }
      static $() {
        return ["LsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 timeout #3 result", LsSuccess, LsError, LsRejected, LsTimeout];
      }
    };
    LsSuccess = class _LsSuccess extends __protoMessage316 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsSuccess, a, b2);
      }
      static $() {
        return ["LsSuccess|1 directory_tree_root #0", LsDirectoryTreeNode];
      }
    };
    LsDirectoryTreeNode = class _LsDirectoryTreeNode extends __protoMessage316 {
      constructor(data) {
        super();
        this.absPath = "";
        this.childrenDirs = [];
        this.childrenFiles = [];
        this.childrenWereProcessed = false;
        this.fullSubtreeExtensionCounts = {};
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsDirectoryTreeNode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsDirectoryTreeNode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsDirectoryTreeNode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsDirectoryTreeNode, a, b2);
      }
      static $() {
        return ["LsDirectoryTreeNode|1 abs_path 9|2 children_dirs #0*|3 children_files #1*|4 children_were_processed 8|5 full_subtree_extension_counts 9,5|6 num_files 5", _LsDirectoryTreeNode, LsDirectoryTreeNode_File];
      }
    };
    LsDirectoryTreeNode_File = class _LsDirectoryTreeNode_File extends __protoMessage316 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsDirectoryTreeNode_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsDirectoryTreeNode_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsDirectoryTreeNode_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsDirectoryTreeNode_File, a, b2);
      }
      static $() {
        return ["LsDirectoryTreeNode.File|1 name 9|2 terminal_metadata #0?", TerminalMetadata];
      }
    };
    LsError = class _LsError extends __protoMessage316 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsError, a, b2);
      }
      static $() {
        return ["LsError|1 path 9|2 error 9"];
      }
    };
    LsRejected = class _LsRejected extends __protoMessage316 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsRejected, a, b2);
      }
      static $() {
        return ["LsRejected|1 path 9|2 reason 9"];
      }
    };
    LsTimeout = class _LsTimeout extends __protoMessage316 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsTimeout().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsTimeout().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsTimeout().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsTimeout, a, b2);
      }
      static $() {
        return ["LsTimeout|1 directory_tree_root #0", LsDirectoryTreeNode];
      }
    };
    TerminalMetadata = class _TerminalMetadata extends __protoMessage316 {
      constructor(data) {
        super();
        this.lastCommands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalMetadata, a, b2);
      }
      static $() {
        return ["TerminalMetadata|1 cwd 9?|2 last_commands #0*|3 last_modified_ms 3?|4 current_command #0?", TerminalMetadata_Command];
      }
    };
    TerminalMetadata_Command = class _TerminalMetadata_Command extends __protoMessage316 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalMetadata_Command().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalMetadata_Command().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalMetadata_Command().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalMetadata_Command, a, b2);
      }
      static $() {
        return ["TerminalMetadata.Command|1 command 9|2 exit_code 5?|3 timestamp_ms 3?|4 duration_ms 3?"];
      }
    };
  }
});
var __protoPackage17, __protoMessage317, LsToolCall;
var init_ls_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/ls_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_ls_exec_pb();
    init_compact();
    __protoPackage17 = "agent.v1.";
    __protoMessage317 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage17;
      }
    };
    LsToolCall = class _LsToolCall extends __protoMessage317 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsToolCall, a, b2);
      }
      static $() {
        return ["LsToolCall|1 args #0|2 result #1", LsArgs, LsResult];
      }
    };
  }
});
var __protoPackage18, __protoMessage318, DiagnosticSeverity, DiagnosticsArgs, DiagnosticsResult, DiagnosticsSuccess, Diagnostic, DiagnosticsError, DiagnosticsRejected, DiagnosticsFileNotFound, DiagnosticsPermissionDenied;