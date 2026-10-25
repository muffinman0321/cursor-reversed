var init_delete_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/delete_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage7 = "agent.v1.";
    __protoMessage37 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage7;
      }
    };
    DeleteArgs = class _DeleteArgs extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteArgs, a, b2);
      }
      static $() {
        return ["DeleteArgs|1 path 9|2 tool_call_id 9"];
      }
    };
    DeleteResult = class _DeleteResult extends __protoMessage37 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteResult, a, b2);
      }
      static $() {
        return ["DeleteResult|1 success #0 result|2 file_not_found #1 result|3 not_file #2 result|4 permission_denied #3 result|5 file_busy #4 result|6 rejected #5 result|7 error #6 result", DeleteSuccess, DeleteFileNotFound, DeleteNotFile, DeletePermissionDenied, DeleteFileBusy, DeleteRejected, DeleteError];
      }
    };
    DeleteSuccess = class _DeleteSuccess extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        this.deletedFile = "";
        this.fileSize = protoInt64.zero;
        this.prevContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSuccess, a, b2);
      }
      static $() {
        return ["DeleteSuccess|1 path 9|2 deleted_file 9|3 file_size 3|4 prev_content 9"];
      }
    };
    DeleteFileNotFound = class _DeleteFileNotFound extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileNotFound().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileNotFound().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileNotFound().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileNotFound, a, b2);
      }
      static $() {
        return ["DeleteFileNotFound|1 path 9"];
      }
    };
    DeleteNotFile = class _DeleteNotFile extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        this.actualType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteNotFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteNotFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteNotFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteNotFile, a, b2);
      }
      static $() {
        return ["DeleteNotFile|1 path 9|2 actual_type 9"];
      }
    };
    DeletePermissionDenied = class _DeletePermissionDenied extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        this.clientVisibleError = "";
        this.isReadonly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePermissionDenied, a, b2);
      }
      static $() {
        return ["DeletePermissionDenied|1 path 9|2 client_visible_error 9|3 is_readonly 8"];
      }
    };
    DeleteFileBusy = class _DeleteFileBusy extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileBusy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileBusy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileBusy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileBusy, a, b2);
      }
      static $() {
        return ["DeleteFileBusy|1 path 9"];
      }
    };
    DeleteRejected = class _DeleteRejected extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteRejected, a, b2);
      }
      static $() {
        return ["DeleteRejected|1 path 9|2 reason 9"];
      }
    };
    DeleteError = class _DeleteError extends __protoMessage37 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteError, a, b2);
      }
      static $() {
        return ["DeleteError|1 path 9|2 error 9"];
      }
    };
  }
});
var __protoPackage8, __protoMessage38, DeleteToolCall;
var init_delete_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/delete_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_delete_exec_pb();
    init_compact();
    __protoPackage8 = "agent.v1.";
    __protoMessage38 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage8;
      }
    };
    DeleteToolCall = class _DeleteToolCall extends __protoMessage38 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteToolCall, a, b2);
      }
      static $() {
        return ["DeleteToolCall|1 args #0|2 result #1", DeleteArgs, DeleteResult];
      }
    };
  }
});
var __protoPackage9, __protoMessage39, GlobToolArgs, GlobToolResult, GlobToolError, GlobToolSuccess, GlobToolCall;
var init_glob_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/glob_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage9 = "agent.v1.";
    __protoMessage39 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage9;
      }
    };
    GlobToolArgs = class _GlobToolArgs extends __protoMessage39 {
      constructor(data) {
        super();
        this.globPattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolArgs, a, b2);
      }
      static $() {
        return ["GlobToolArgs|1 target_directory 9?|2 glob_pattern 9"];
      }
    };
    GlobToolResult = class _GlobToolResult extends __protoMessage39 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolResult, a, b2);
      }
      static $() {
        return ["GlobToolResult|1 success #0 result|2 error #1 result", GlobToolSuccess, GlobToolError];
      }
    };
    GlobToolError = class _GlobToolError extends __protoMessage39 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolError, a, b2);
      }
      static $() {
        return ["GlobToolError|1 error 9"];
      }
    };
    GlobToolSuccess = class _GlobToolSuccess extends __protoMessage39 {
      constructor(data) {
        super();
        this.pattern = "";
        this.path = "";
        this.files = [];
        this.totalFiles = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolSuccess, a, b2);
      }
      static $() {
        return ["GlobToolSuccess|1 pattern 9|2 path 9|3 files 9*|4 total_files 5|5 client_truncated 8|6 ripgrep_truncated 8"];
      }
    };
    GlobToolCall = class _GlobToolCall extends __protoMessage39 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolCall, a, b2);
      }
      static $() {
        return ["GlobToolCall|1 args #0|2 result #1", GlobToolArgs, GlobToolResult];
      }
    };
  }
});
var __protoPackage10, __protoMessage310, GrepArgs, GrepResult, GrepError, GrepSuccess, GrepUnionResult, GrepCountResult, GrepFileCount, GrepFilesResult, GrepContentResult, GrepFileMatch, GrepContentMatch;
var init_grep_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/grep_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_sandbox_pb();
    init_compact();
    __protoPackage10 = "agent.v1.";
    __protoMessage310 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage10;
      }
    };
    GrepArgs = class _GrepArgs extends __protoMessage310 {
      constructor(data) {
        super();
        this.pattern = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepArgs, a, b2);
      }
      static $() {
        return ["GrepArgs|1 pattern 9|2 path 9?|3 glob 9?|4 output_mode 9?|5 context_before 5?|6 context_after 5?|7 context 5?|8 case_insensitive 8?|9 type 9?|10 head_limit 5?|11 multiline 8?|12 sort 9?|13 sort_ascending 8?|14 tool_call_id 9|15 sandbox_policy #0?|16 offset 5?", SandboxPolicy];
      }
    };
    GrepResult = class _GrepResult extends __protoMessage310 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepResult, a, b2);
      }
      static $() {
        return ["GrepResult|1 success #0 result|2 error #1 result", GrepSuccess, GrepError];
      }
    };
    GrepError = class _GrepError extends __protoMessage310 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepError, a, b2);
      }
      static $() {
        return ["GrepError|1 error 9"];
      }
    };
    GrepSuccess = class _GrepSuccess extends __protoMessage310 {
      constructor(data) {
        super();
        this.pattern = "";
        this.path = "";
        this.outputMode = "";
        this.workspaceResults = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepSuccess, a, b2);
      }
      static $() {
        return ["GrepSuccess|1 pattern 9|2 path 9|3 output_mode 9|4 workspace_results 9,#0|5 active_editor_result #0?", GrepUnionResult];
      }
    };
    GrepUnionResult = class _GrepUnionResult extends __protoMessage310 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepUnionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepUnionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepUnionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepUnionResult, a, b2);
      }
      static $() {
        return ["GrepUnionResult|1 count #0 result|2 files #1 result|3 content #2 result", GrepCountResult, GrepFilesResult, GrepContentResult];
      }
    };
    GrepCountResult = class _GrepCountResult extends __protoMessage310 {
      constructor(data) {
        super();
        this.counts = [];
        this.totalFiles = 0;
        this.totalMatches = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepCountResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepCountResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepCountResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepCountResult, a, b2);
      }
      static $() {
        return ["GrepCountResult|1 counts #0*|2 total_files 5|3 total_matches 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", GrepFileCount];
      }
    };
    GrepFileCount = class _GrepFileCount extends __protoMessage310 {
      constructor(data) {
        super();
        this.file = "";
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepFileCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepFileCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepFileCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepFileCount, a, b2);
      }
      static $() {
        return ["GrepFileCount|1 file 9|2 count 5"];
      }
    };
    GrepFilesResult = class _GrepFilesResult extends __protoMessage310 {
      constructor(data) {
        super();
        this.files = [];
        this.totalFiles = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepFilesResult, a, b2);
      }
      static $() {
        return ["GrepFilesResult|1 files 9*|2 total_files 5|3 client_truncated 8|4 ripgrep_truncated 8|5 head_limit_applied 5?|6 offset_applied 5?"];
      }
    };
    GrepContentResult = class _GrepContentResult extends __protoMessage310 {
      constructor(data) {
        super();
        this.matches = [];
        this.totalLines = 0;
        this.totalMatchedLines = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepContentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepContentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepContentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepContentResult, a, b2);
      }
      static $() {
        return ["GrepContentResult|1 matches #0*|2 total_lines 5|3 total_matched_lines 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", GrepFileMatch];
      }
    };
    GrepFileMatch = class _GrepFileMatch extends __protoMessage310 {
      constructor(data) {
        super();
        this.file = "";
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepFileMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepFileMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepFileMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepFileMatch, a, b2);
      }
      static $() {
        return ["GrepFileMatch|1 file 9|2 matches #0*", GrepContentMatch];
      }
    };
    GrepContentMatch = class _GrepContentMatch extends __protoMessage310 {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.content = "";
        this.contentTruncated = false;
        this.isContextLine = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepContentMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepContentMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepContentMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepContentMatch, a, b2);
      }
      static $() {
        return ["GrepContentMatch|1 line_number 5|2 content 9|3 content_truncated 8|4 is_context_line 8"];
      }
    };
  }
});
var __protoPackage11, __protoMessage311, GrepToolCall;
var init_grep_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/grep_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_grep_exec_pb();
    init_compact();
    __protoPackage11 = "agent.v1.";
    __protoMessage311 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage11;
      }
    };
    GrepToolCall = class _GrepToolCall extends __protoMessage311 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepToolCall, a, b2);
      }
      static $() {
        return ["GrepToolCall|1 args #0|2 result #1", GrepArgs, GrepResult];
      }
    };
  }
});
var __protoPackage12, __protoMessage312, CursorRuleSource, CursorRuleTypeGlobal, CursorRuleTypeFileGlobs, CursorRuleTypeAgentFetched, CursorRuleTypeManuallyAttached, CursorRuleType, CursorRule;
var init_cursor_rules_pb = __esm({
  "../proto/dist/generated/agent/v1/cursor_rules_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage12 = "agent.v1.";
    __protoMessage312 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage12;
      }
    };
    CursorRuleSource = enumType2(proto3, __protoPackage12, "CursorRuleSource", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "USER"]], 1);
    CursorRuleTypeGlobal = class _CursorRuleTypeGlobal extends __protoMessage312 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRuleTypeGlobal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRuleTypeGlobal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRuleTypeGlobal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRuleTypeGlobal, a, b2);
      }
      static $() {
        return ["CursorRuleTypeGlobal"];
      }
    };
    CursorRuleTypeFileGlobs = class _CursorRuleTypeFileGlobs extends __protoMessage312 {
      constructor(data) {
        super();
        this.globs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRuleTypeFileGlobs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRuleTypeFileGlobs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRuleTypeFileGlobs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRuleTypeFileGlobs, a, b2);
      }
      static $() {
        return ["CursorRuleTypeFileGlobs|1 globs 9*"];
      }
    };
    CursorRuleTypeAgentFetched = class _CursorRuleTypeAgentFetched extends __protoMessage312 {
      constructor(data) {
        super();
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRuleTypeAgentFetched().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRuleTypeAgentFetched().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRuleTypeAgentFetched().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRuleTypeAgentFetched, a, b2);
      }
      static $() {
        return ["CursorRuleTypeAgentFetched|1 description 9"];
      }
    };
    CursorRuleTypeManuallyAttached = class _CursorRuleTypeManuallyAttached extends __protoMessage312 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRuleTypeManuallyAttached().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRuleTypeManuallyAttached().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRuleTypeManuallyAttached().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRuleTypeManuallyAttached, a, b2);
      }
      static $() {
        return ["CursorRuleTypeManuallyAttached"];
      }
    };
    CursorRuleType = class _CursorRuleType extends __protoMessage312 {
      constructor(data) {
        super();
        this.type = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRuleType().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRuleType().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRuleType().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRuleType, a, b2);
      }
      static $() {
        return ["CursorRuleType|1 global #0 type|2 file_globbed #1 type|3 agent_fetched #2 type|4 manually_attached #3 type", CursorRuleTypeGlobal, CursorRuleTypeFileGlobs, CursorRuleTypeAgentFetched, CursorRuleTypeManuallyAttached];
      }
    };
    CursorRule = class _CursorRule extends __protoMessage312 {
      constructor(data) {
        super();
        this.fullPath = "";
        this.content = "";
        this.source = CursorRuleSource.UNSPECIFIED;
        this.environments = [];
        this.disabledEnvironments = [];
        this.scopedTo = [];
        this.frontmatter = "";
        this.warnings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRule, a, b2);
      }
      static $() {
        return ["CursorRule|1 full_path 9|2 content 9|3 type #0|4 source #1|5 git_remote_origin 9?|6 parse_error 9?|7 environments 9*|8 disabled_environments 9*|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 scoped_to 9*|14 frontmatter 9|15 is_required 8?|16 warnings 9*", CursorRuleType, CursorRuleSource];
      }
    };
  }
});
var __protoPackage13, __protoMessage313, ReadToolCall, ReadToolArgs, ReadToolResult, ReadRange, ReadToolSuccess, ReadToolError;