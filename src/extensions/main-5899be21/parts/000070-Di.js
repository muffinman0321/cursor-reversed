class Di extends Ni {
      constructor(t) {
        super(), this.path = "", this.afterFullFileContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Di().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Di().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Di().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Di, t, r);
      }
      static $() {
        return ["EditSuccess|1 path 9|3 lines_added 5?|4 lines_removed 5?|5 diff_string 9?|6 before_full_file_content 9?|7 after_full_file_content 9|8 message 9?"];
      }
    }
    class Fi extends Ni {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fi, t, r);
      }
      static $() {
        return ["EditFileNotFound|1 path 9"];
      }
    }
    class Li extends Ni {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Li().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Li().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Li().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Li, t, r);
      }
      static $() {
        return ["EditReadPermissionDenied|1 path 9"];
      }
    }
    class Gi extends Ni {
      constructor(t) {
        super(), this.path = "", this.error = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gi, t, r);
      }
      static $() {
        return ["EditWritePermissionDenied|1 path 9|2 error 9|3 is_readonly 8"];
      }
    }
    class zi extends Ni {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zi, t, r);
      }
      static $() {
        return ["EditRejected|1 path 9|2 reason 9"];
      }
    }
    class Ki extends Ni {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ki().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ki().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ki().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ki, t, r);
      }
      static $() {
        return ["EditError|1 path 9|2 error 9|5 model_visible_error 9?"];
      }
    }
    class ji extends Ni {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ji().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ji().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ji().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ji, t, r);
      }
      static $() {
        return ["EditToolCall|1 args #0|2 result #1", Mi, $i];
      }
    }
    class Vi extends Ni {
      constructor(t) {
        super(), this.streamContentDelta = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vi, t, r);
      }
      static $() {
        return ["EditToolCallDelta|1 stream_content_delta 9"];
      }
    }
    class Hi extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Wi extends Hi {
      constructor(t) {
        super(), this.path = "", this.ignore = [], this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wi, t, r);
      }
      static $() {
        return ["LsArgs|1 path 9|2 ignore 9*|3 tool_call_id 9|4 sandbox_policy #0?|5 timeout_ms 13?", Rn];
      }
    }
    class Qi extends Hi {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qi, t, r);
      }
      static $() {
        return ["LsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 timeout #3 result", Yi, to, ro, eo];
      }
    }
    class Yi extends Hi {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yi, t, r);
      }
      static $() {
        return ["LsSuccess|1 directory_tree_root #0", Xi];
      }
    }
    class Xi extends Hi {
      constructor(t) {
        super(), this.absPath = "", this.childrenDirs = [], this.childrenFiles = [], this.childrenWereProcessed = !1, this.fullSubtreeExtensionCounts = {}, this.numFiles = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xi, t, r);
      }
      static $() {
        return ["LsDirectoryTreeNode|1 abs_path 9|2 children_dirs #0*|3 children_files #1*|4 children_were_processed 8|5 full_subtree_extension_counts 9,5|6 num_files 5", Xi, Zi];
      }
    }
    class Zi extends Hi {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zi, t, r);
      }
      static $() {
        return ["LsDirectoryTreeNode.File|1 name 9|2 terminal_metadata #0?", no];
      }
    }
    class to extends Hi {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new to().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new to().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new to().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(to, t, r);
      }
      static $() {
        return ["LsError|1 path 9|2 error 9"];
      }
    }
    class ro extends Hi {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ro().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ro().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ro().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ro, t, r);
      }
      static $() {
        return ["LsRejected|1 path 9|2 reason 9"];
      }
    }
    class eo extends Hi {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eo, t, r);
      }
      static $() {
        return ["LsTimeout|1 directory_tree_root #0", Xi];
      }
    }
    class no extends Hi {
      constructor(t) {
        super(), this.lastCommands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new no().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new no().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new no().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(no, t, r);
      }
      static $() {
        return ["TerminalMetadata|1 cwd 9?|2 last_commands #0*|3 last_modified_ms 3?|4 current_command #0?", so];
      }
    }
    class so extends Hi {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new so().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new so().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new so().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(so, t, r);
      }
      static $() {
        return ["TerminalMetadata.Command|1 command 9|2 exit_code 5?|3 timestamp_ms 3?|4 duration_ms 3?"];
      }
    }
    class io extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class oo extends io {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oo, t, r);
      }
      static $() {
        return ["LsToolCall|1 args #0|2 result #1", Wi, Qi];
      }
    }
    const ao = "agent.v1.";
    class uo extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return ao;
      }
    }
    var co = (0, u.QT)(a.proto3, ao, "DiagnosticSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFORMATION"], [4, "HINT"]], 1);
    class lo extends uo {
      constructor(t) {
        super(), this.path = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lo, t, r);
      }
      static $() {
        return ["DiagnosticsArgs|1 path 9|2 tool_call_id 9"];
      }
    }
    class mo extends uo {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mo, t, r);
      }
      static $() {
        return ["DiagnosticsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result", fo, ho, go, _o, yo];
      }
    }
    class fo extends uo {
      constructor(t) {
        super(), this.path = "", this.diagnostics = [], this.totalDiagnostics = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fo, t, r);
      }
      static $() {
        return ["DiagnosticsSuccess|1 path 9|2 diagnostics #0*|3 total_diagnostics 5", po];
      }
    }
    class po extends uo {
      constructor(t) {
        super(), this.severity = co.UNSPECIFIED, this.message = "", this.source = "", this.code = "", this.isStale = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new po().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new po().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new po().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(po, t, r);
      }
      static $() {
        return ["Diagnostic|1 severity #0|2 range #1|3 message 9|4 source 9|5 code 9|6 is_stale 8", co, On];
      }
    }
    class ho extends uo {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ho().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ho().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ho().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ho, t, r);
      }
      static $() {
        return ["DiagnosticsError|1 path 9|2 error 9"];
      }
    }
    class go extends uo {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new go().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new go().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new go().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(go, t, r);
      }
      static $() {
        return ["DiagnosticsRejected|1 path 9|2 reason 9"];
      }
    }
    class _o extends uo {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _o().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _o().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _o().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_o, t, r);
      }
      static $() {
        return ["DiagnosticsFileNotFound|1 path 9"];
      }
    }
    class yo extends uo {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yo, t, r);
      }
      static $() {
        return ["DiagnosticsPermissionDenied|1 path 9"];
      }
    }
    class wo extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Jo extends wo {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jo, t, r);
      }
      static $() {
        return ["ReadLintsToolCall|1 args #0|2 result #1", So, Bo];
      }
    }
    class So extends wo {
      constructor(t) {
        super(), this.paths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new So().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new So().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new So().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(So, t, r);
      }
      static $() {
        return ["ReadLintsToolArgs|1 paths 9*"];
      }
    }
    class Bo extends wo {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bo, t, r);
      }
      static $() {
        return ["ReadLintsToolResult|1 success #0 result|2 error #1 result", qo, Po];
      }
    }
    class qo extends wo {
      constructor(t) {
        super(), this.fileDiagnostics = [], this.totalFiles = 0, this.totalDiagnostics = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qo, t, r);
      }
      static $() {
        return ["ReadLintsToolSuccess|1 file_diagnostics #0*|2 total_files 5|3 total_diagnostics 5", bo];
      }
    }
    class bo extends wo {
      constructor(t) {
        super(), this.path = "", this.diagnostics = [], this.diagnosticsCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bo, t, r);
      }
      static $() {
        return ["FileDiagnostics|1 path 9|2 diagnostics #0*|3 diagnostics_count 5", vo];
      }
    }
    class vo extends wo {
      constructor(t) {
        super(), this.severity = co.UNSPECIFIED, this.message = "", this.source = "", this.code = "", this.isStale = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vo, t, r);
      }
      static $() {
        return ["DiagnosticItem|1 severity #0|2 range #1|3 message 9|4 source 9|5 code 9|6 is_stale 8", co, ko];
      }
    }
    class ko extends wo {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ko().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ko().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ko().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ko, t, r);
      }
      static $() {
        return ["DiagnosticRange|1 start #0|2 end #0", Nn];
      }
    }
    class Po extends wo {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Po().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Po().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Po().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Po, t, r);
      }
      static $() {
        return ["ReadLintsToolError|1 error_message 9"];
      }
    }
    class Io extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class To extends Io {
      constructor(t) {
        super(), this.name = "", this.providerIdentifier = "", this.toolName = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new To().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new To().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new To().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(To, t, r);
      }
      static $() {
        return ["McpToolDefinition|1 name 9|4 provider_identifier 9|5 tool_name 9|2 description 9|3 input_schema #0|6 input_schema_json 9?|7 output_schema_json 9?|8 annotations_json 9?|9 meta_json 9?", a.Value];
      }
    }
    class xo extends Io {
      constructor(t) {
        super(), this.mcpTools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xo, t, r);
      }
      static $() {
        return ["McpTools|1 mcp_tools #0*", To];
      }
    }
    class Eo extends Io {
      constructor(t) {
        super(), this.serverName = "", this.instructions = "", this.serverIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eo, t, r);
      }
      static $() {
        return ["McpInstructions|1 server_name 9|2 instructions 9|3 server_identifier 9"];
      }
    }
    class Ro extends Io {
      constructor(t) {
        super(), this.serverName = "", this.serverIdentifier = "", this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ro().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ro().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ro().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ro, t, r);
      }
      static $() {
        return ["McpDescriptor|1 server_name 9|2 server_identifier 9|3 folder_path 9?|4 server_use_instructions 9?|5 tools #0*|7 plugin 9?|8 marketplace 9?|9 plugin_db_id 9?|10 marketplace_id 9?", Co];
      }
    }
    class Co extends Io {
      constructor(t) {
        super(), this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Co().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Co().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Co().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Co, t, r);
      }
      static $() {
        return ["McpToolDescriptor|1 tool_name 9|2 definition_path 9?|3 description 9?|4 input_schema #0?|5 input_schema_json 9?|6 annotations_json 9?", a.Value];
      }
    }
    class Uo extends Io {
      constructor(t) {
        super(), this.enabled = !1, this.workspaceProjectDir = "", this.mcpDescriptors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uo, t, r);
      }
      static $() {
        return ["McpFileSystemOptions|1 enabled 8|2 workspace_project_dir 9|3 mcp_descriptors #0*", Ro];
      }
    }
    class Ao extends Io {
      constructor(t) {
        super(), this.enabled = !1, this.mcpDescriptors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ao().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ao().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ao().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ao, t, r);
      }
      static $() {
        return ["McpMetaToolOptions|1 enabled 8|2 mcp_descriptors #0*", Ro];
      }
    }
    const Oo = "agent.v1.";
    class No extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Oo;
      }
    }
    var Mo = (0, u.QT)(a.proto3, Oo, "McpRefreshPolicy", [[0, "UNSPECIFIED"], [1, "FORCE_IF_MISSING"], [2, "FORCE"]], 1);
    class $o extends No {
      constructor(t) {
        super(), this.name = "", this.args = {}, this.toolCallId = "", this.providerIdentifier = "", this.toolName = "", this.smartModeApprovalOnly = !1, this.skipApproval = !1, this.serverIdentifier = "", this.symbolicPathArguments = [], this.argumentsRepaired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $o().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $o().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $o().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($o, t, r);
      }
      static $() {
        return ["McpArgs|1 name 9|2 args 9,#0|3 tool_call_id 9|4 provider_identifier 9|5 tool_name 9|6 smart_mode_approval #1?|7 smart_mode_approval_only 8|8 skip_approval 8|9 server_identifier 9|10 symbolic_path_arguments #2*|11 arguments_repaired 8", a.Value, $n, Do];
      }
    }
    class Do extends No {
      constructor(t) {
        super(), this.path = "", this.sha256 = "", this.sizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Do().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Do().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Do().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Do, t, r);
      }
      static $() {
        return ["McpSymbolicPathArgument|1 path 9|2 sha256 9|3 size_bytes 3"];
      }
    }
    class Fo extends No {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fo, t, r);
      }
      static $() {
        return ["McpResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 permission_denied #3 result|5 tool_not_found #4 result|6 server_not_found #5 result|7 approved #6 result", Wo, Qo, Zo, ta, Go, zo, Lo];
      }
    }
    class Lo extends No {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lo, t, r);
      }
      static $() {
        return ["McpApproved"];
      }
    }
    class Go extends No {
      constructor(t) {
        super(), this.name = "", this.availableTools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Go().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Go().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Go().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Go, t, r);
      }
      static $() {
        return ["McpToolNotFound|1 name 9|2 available_tools 9*|3 recovery #0?", Yo];
      }
    }
    class zo extends No {
      constructor(t) {
        super(), this.name = "", this.availableServers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zo, t, r);
      }
      static $() {
        return ["McpServerNotFound|1 name 9|2 available_servers 9*"];
      }
    }
    class Ko extends No {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ko().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ko().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ko().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ko, t, r);
      }
      static $() {
        return ["McpTextContent|1 text 9|2 output_location #0?", Mn];
      }
    }
    class jo extends No {
      constructor(t) {
        super(), this.data = new Uint8Array(0), this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jo, t, r);
      }
      static $() {
        return ["McpImageContent|1 data 12|2 mime_type 9"];
      }
    }
    class Vo extends No {
      constructor(t) {
        super(), this.content = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vo, t, r);
      }
      static $() {
        return ["McpToolResultContentItem|1 text #0 content|2 image #1 content", Ko, jo];
      }
    }
    class Ho extends No {
      constructor(t) {
        super(), this.body = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ho().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ho().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ho().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ho, t, r);
      }
      static $() {
        return ["SystemReminder|1 body 9"];
      }
    }
    class Wo extends No {
      constructor(t) {
        super(), this.content = [], this.isError = !1, this.systemReminders = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wo, t, r);
      }
      static $() {
        return ["McpSuccess|1 content #0*|2 is_error 8|3 structured_content #1|4 system_reminders #2*", Vo, a.Struct, Ho];
      }
    }
    class Qo extends No {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qo, t, r);
      }
      static $() {
        return ["McpError|1 error 9|2 needs_auth 8?|3 recovery #0?|4 http_status 5?|5 retry_after_ms 13?|6 not_dialed 8?", Yo];
      }
    }
    class Yo extends No {
      constructor(t) {
        super(), this.outcome = Xo.UNSPECIFIED, this.availableTools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yo, t, r);
      }
      static $() {
        return ["McpRecovery|1 outcome #0|2 fresh_input_schema_json 9?|3 available_tools 9*", Xo];
      }
    }
    var Xo = (0, u.QT)(a.proto3, Oo, "McpRecovery.Outcome", [[0, "UNSPECIFIED"], [1, "CHANGED"], [2, "REMOVED"], [3, "UNCHANGED"], [4, "REFRESH_FAILED"]], 1);
    class Zo extends No {
      constructor(t) {
        super(), this.reason = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zo().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zo().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zo().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zo, t, r);
      }
      static $() {
        return ["McpRejected|1 reason 9|2 is_readonly 8"];
      }
    }
    class ta extends No {
      constructor(t) {
        super(), this.error = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ta().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ta().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ta().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ta, t, r);
      }
      static $() {
        return ["McpPermissionDenied|1 error 9|2 is_readonly 8"];
      }
    }