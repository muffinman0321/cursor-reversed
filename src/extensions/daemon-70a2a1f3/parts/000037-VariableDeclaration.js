var init_diagnostics_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/diagnostics_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb();
    init_compact();
    __protoPackage18 = "agent.v1.";
    __protoMessage318 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage18;
      }
    };
    DiagnosticSeverity = enumType2(proto3, __protoPackage18, "DiagnosticSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFORMATION"], [4, "HINT"]], 1);
    DiagnosticsArgs = class _DiagnosticsArgs extends __protoMessage318 {
      constructor(data) {
        super();
        this.path = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsArgs, a, b2);
      }
      static $() {
        return ["DiagnosticsArgs|1 path 9|2 tool_call_id 9"];
      }
    };
    DiagnosticsResult = class _DiagnosticsResult extends __protoMessage318 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsResult, a, b2);
      }
      static $() {
        return ["DiagnosticsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result", DiagnosticsSuccess, DiagnosticsError, DiagnosticsRejected, DiagnosticsFileNotFound, DiagnosticsPermissionDenied];
      }
    };
    DiagnosticsSuccess = class _DiagnosticsSuccess extends __protoMessage318 {
      constructor(data) {
        super();
        this.path = "";
        this.diagnostics = [];
        this.totalDiagnostics = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsSuccess, a, b2);
      }
      static $() {
        return ["DiagnosticsSuccess|1 path 9|2 diagnostics #0*|3 total_diagnostics 5", Diagnostic];
      }
    };
    Diagnostic = class _Diagnostic extends __protoMessage318 {
      constructor(data) {
        super();
        this.severity = DiagnosticSeverity.UNSPECIFIED;
        this.message = "";
        this.source = "";
        this.code = "";
        this.isStale = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Diagnostic().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Diagnostic().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Diagnostic().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Diagnostic, a, b2);
      }
      static $() {
        return ["Diagnostic|1 severity #0|2 range #1|3 message 9|4 source 9|5 code 9|6 is_stale 8", DiagnosticSeverity, Range2];
      }
    };
    DiagnosticsError = class _DiagnosticsError extends __protoMessage318 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsError, a, b2);
      }
      static $() {
        return ["DiagnosticsError|1 path 9|2 error 9"];
      }
    };
    DiagnosticsRejected = class _DiagnosticsRejected extends __protoMessage318 {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsRejected, a, b2);
      }
      static $() {
        return ["DiagnosticsRejected|1 path 9|2 reason 9"];
      }
    };
    DiagnosticsFileNotFound = class _DiagnosticsFileNotFound extends __protoMessage318 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsFileNotFound().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsFileNotFound().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsFileNotFound().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsFileNotFound, a, b2);
      }
      static $() {
        return ["DiagnosticsFileNotFound|1 path 9"];
      }
    };
    DiagnosticsPermissionDenied = class _DiagnosticsPermissionDenied extends __protoMessage318 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticsPermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticsPermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticsPermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticsPermissionDenied, a, b2);
      }
      static $() {
        return ["DiagnosticsPermissionDenied|1 path 9"];
      }
    };
  }
});
var __protoPackage19, __protoMessage319, ReadLintsToolCall, ReadLintsToolArgs, ReadLintsToolResult, ReadLintsToolSuccess, FileDiagnostics, DiagnosticItem, DiagnosticRange, ReadLintsToolError;
var init_read_lints_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/read_lints_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_diagnostics_exec_pb();
    init_utils_pb();
    init_compact();
    __protoPackage19 = "agent.v1.";
    __protoMessage319 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage19;
      }
    };
    ReadLintsToolCall = class _ReadLintsToolCall extends __protoMessage319 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolCall, a, b2);
      }
      static $() {
        return ["ReadLintsToolCall|1 args #0|2 result #1", ReadLintsToolArgs, ReadLintsToolResult];
      }
    };
    ReadLintsToolArgs = class _ReadLintsToolArgs extends __protoMessage319 {
      constructor(data) {
        super();
        this.paths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolArgs, a, b2);
      }
      static $() {
        return ["ReadLintsToolArgs|1 paths 9*"];
      }
    };
    ReadLintsToolResult = class _ReadLintsToolResult extends __protoMessage319 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolResult, a, b2);
      }
      static $() {
        return ["ReadLintsToolResult|1 success #0 result|2 error #1 result", ReadLintsToolSuccess, ReadLintsToolError];
      }
    };
    ReadLintsToolSuccess = class _ReadLintsToolSuccess extends __protoMessage319 {
      constructor(data) {
        super();
        this.fileDiagnostics = [];
        this.totalFiles = 0;
        this.totalDiagnostics = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolSuccess, a, b2);
      }
      static $() {
        return ["ReadLintsToolSuccess|1 file_diagnostics #0*|2 total_files 5|3 total_diagnostics 5", FileDiagnostics];
      }
    };
    FileDiagnostics = class _FileDiagnostics extends __protoMessage319 {
      constructor(data) {
        super();
        this.path = "";
        this.diagnostics = [];
        this.diagnosticsCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileDiagnostics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileDiagnostics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileDiagnostics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileDiagnostics, a, b2);
      }
      static $() {
        return ["FileDiagnostics|1 path 9|2 diagnostics #0*|3 diagnostics_count 5", DiagnosticItem];
      }
    };
    DiagnosticItem = class _DiagnosticItem extends __protoMessage319 {
      constructor(data) {
        super();
        this.severity = DiagnosticSeverity.UNSPECIFIED;
        this.message = "";
        this.source = "";
        this.code = "";
        this.isStale = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticItem, a, b2);
      }
      static $() {
        return ["DiagnosticItem|1 severity #0|2 range #1|3 message 9|4 source 9|5 code 9|6 is_stale 8", DiagnosticSeverity, DiagnosticRange];
      }
    };
    DiagnosticRange = class _DiagnosticRange extends __protoMessage319 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticRange, a, b2);
      }
      static $() {
        return ["DiagnosticRange|1 start #0|2 end #0", Position];
      }
    };
    ReadLintsToolError = class _ReadLintsToolError extends __protoMessage319 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolError, a, b2);
      }
      static $() {
        return ["ReadLintsToolError|1 error_message 9"];
      }
    };
  }
});
var __protoPackage20, __protoMessage320, McpToolDefinition, McpTools, McpInstructions, McpDescriptor, McpToolDescriptor, McpFileSystemOptions, McpMetaToolOptions;
var init_mcp_pb = __esm({
  "../proto/dist/generated/agent/v1/mcp_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage20 = "agent.v1.";
    __protoMessage320 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage20;
      }
    };
    McpToolDefinition = class _McpToolDefinition extends __protoMessage320 {
      constructor(data) {
        super();
        this.name = "";
        this.providerIdentifier = "";
        this.toolName = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolDefinition, a, b2);
      }
      static $() {
        return ["McpToolDefinition|1 name 9|4 provider_identifier 9|5 tool_name 9|2 description 9|3 input_schema #0|6 input_schema_json 9?|7 output_schema_json 9?|8 annotations_json 9?|9 meta_json 9?", Value];
      }
    };
    McpTools = class _McpTools extends __protoMessage320 {
      constructor(data) {
        super();
        this.mcpTools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpTools().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpTools().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpTools().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpTools, a, b2);
      }
      static $() {
        return ["McpTools|1 mcp_tools #0*", McpToolDefinition];
      }
    };
    McpInstructions = class _McpInstructions extends __protoMessage320 {
      constructor(data) {
        super();
        this.serverName = "";
        this.instructions = "";
        this.serverIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpInstructions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpInstructions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpInstructions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpInstructions, a, b2);
      }
      static $() {
        return ["McpInstructions|1 server_name 9|2 instructions 9|3 server_identifier 9"];
      }
    };
    McpDescriptor = class _McpDescriptor extends __protoMessage320 {
      constructor(data) {
        super();
        this.serverName = "";
        this.serverIdentifier = "";
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpDescriptor, a, b2);
      }
      static $() {
        return ["McpDescriptor|1 server_name 9|2 server_identifier 9|3 folder_path 9?|4 server_use_instructions 9?|5 tools #0*|7 plugin 9?|8 marketplace 9?|9 plugin_db_id 9?|10 marketplace_id 9?", McpToolDescriptor];
      }
    };
    McpToolDescriptor = class _McpToolDescriptor extends __protoMessage320 {
      constructor(data) {
        super();
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolDescriptor, a, b2);
      }
      static $() {
        return ["McpToolDescriptor|1 tool_name 9|2 definition_path 9?|3 description 9?|4 input_schema #0?|5 input_schema_json 9?|6 annotations_json 9?", Value];
      }
    };
    McpFileSystemOptions = class _McpFileSystemOptions extends __protoMessage320 {
      constructor(data) {
        super();
        this.enabled = false;
        this.workspaceProjectDir = "";
        this.mcpDescriptors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpFileSystemOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpFileSystemOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpFileSystemOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpFileSystemOptions, a, b2);
      }
      static $() {
        return ["McpFileSystemOptions|1 enabled 8|2 workspace_project_dir 9|3 mcp_descriptors #0*", McpDescriptor];
      }
    };
    McpMetaToolOptions = class _McpMetaToolOptions extends __protoMessage320 {
      constructor(data) {
        super();
        this.enabled = false;
        this.mcpDescriptors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpMetaToolOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpMetaToolOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpMetaToolOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpMetaToolOptions, a, b2);
      }
      static $() {
        return ["McpMetaToolOptions|1 enabled 8|2 mcp_descriptors #0*", McpDescriptor];
      }
    };
  }
});
var __protoPackage21, __protoMessage321, McpRefreshPolicy, McpArgs, McpSymbolicPathArgument, McpResult, McpApproved, McpToolNotFound, McpServerNotFound, McpTextContent, McpImageContent, McpToolResultContentItem, SystemReminder, McpSuccess, McpError, McpRecovery, McpRecovery_Outcome, McpRejected, McpPermissionDenied, McpStateExecArgs, McpStateExecResult, McpStateServer, McpStateSuccess, McpStateError, McpStateRejected, ListMcpResourcesExecArgs, ListMcpResourcesExecResult, ListMcpResourcesExecResult_McpResource, ListMcpResourcesSuccess, ListMcpResourcesError, ListMcpResourcesRejected, ReadMcpResourceExecArgs, ReadMcpResourceExecResult, ReadMcpResourceSuccess, ReadMcpResourceError, ReadMcpResourceRejected, ReadMcpResourceNotFound;