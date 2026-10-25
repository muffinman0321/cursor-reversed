class Tb extends gb {
      constructor(e) {
        super(), this.content = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Tb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Tb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Tb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Tb, e, t);
      }
      static $() {
        return ["McpToolResultContentItem|1 text #0 content|2 image #1 content", Eb, xb];
      }
    }
    class Ib extends gb {
      constructor(e) {
        super(), this.body = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ib().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ib().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ib().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ib, e, t);
      }
      static $() {
        return ["SystemReminder|1 body 9"];
      }
    }
    class Pb extends gb {
      constructor(e) {
        super(), this.content = [], this.isError = !1, this.systemReminders = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Pb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Pb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Pb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Pb, e, t);
      }
      static $() {
        return ["McpSuccess|1 content #0*|2 is_error 8|3 structured_content #1|4 system_reminders #2*", Tb, Fr.Struct, Ib];
      }
    }
    class Ob extends gb {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ob().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ob().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ob().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ob, e, t);
      }
      static $() {
        return ["McpError|1 error 9|2 needs_auth 8?|3 recovery #0?|4 http_status 5?|5 retry_after_ms 13?|6 not_dialed 8?", Cb];
      }
    }
    class Cb extends gb {
      constructor(e) {
        super(), this.outcome = Ab.UNSPECIFIED, this.availableTools = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Cb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Cb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Cb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Cb, e, t);
      }
      static $() {
        return ["McpRecovery|1 outcome #0|2 fresh_input_schema_json 9?|3 available_tools 9*", Ab];
      }
    }
    var Ab = zr(Fr.proto3, mb, "McpRecovery.Outcome", [[0, "UNSPECIFIED"], [1, "CHANGED"], [2, "REMOVED"], [3, "UNCHANGED"], [4, "REFRESH_FAILED"]], 1);
    class Rb extends gb {
      constructor(e) {
        super(), this.reason = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Rb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Rb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Rb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Rb, e, t);
      }
      static $() {
        return ["McpRejected|1 reason 9|2 is_readonly 8"];
      }
    }
    class $b extends gb {
      constructor(e) {
        super(), this.error = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new $b().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new $b().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new $b().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals($b, e, t);
      }
      static $() {
        return ["McpPermissionDenied|1 error 9|2 is_readonly 8"];
      }
    }
    class Nb extends gb {
      constructor(e) {
        super(), this.serverIdentifiers = [], this.kickOnly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Nb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Nb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Nb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Nb, e, t);
      }
      static $() {
        return ["McpStateExecArgs|1 server_identifiers 9*|2 kick_only 8|3 refresh_policy #0?", yb];
      }
    }
    class Mb extends gb {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Mb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Mb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Mb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Mb, e, t);
      }
      static $() {
        return ["McpStateExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", jb, Db, Fb];
      }
    }
    class Jb extends gb {
      constructor(e) {
        super(), this.serverName = "", this.serverIdentifier = "", this.tools = [], this.instructions = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Jb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Jb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Jb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Jb, e, t);
      }
      static $() {
        return ["McpStateServer|1 server_name 9|2 server_identifier 9|3 plugin 9?|4 marketplace 9?|5 tools #0*|6 instructions #1*|7 status 9?|8 error_message 9?|9 pending_sign_in 8?", Vr, Kr];
      }
    }
    class jb extends gb {
      constructor(e) {
        super(), this.servers = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new jb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new jb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new jb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(jb, e, t);
      }
      static $() {
        return ["McpStateSuccess|1 servers #0*", Jb];
      }
    }
    class Db extends gb {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Db().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Db().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Db().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Db, e, t);
      }
      static $() {
        return ["McpStateError|1 error 9"];
      }
    }
    class Fb extends gb {
      constructor(e) {
        super(), this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Fb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Fb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Fb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Fb, e, t);
      }
      static $() {
        return ["McpStateRejected|1 reason 9"];
      }
    }
    class qb extends gb {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new qb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new qb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new qb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(qb, e, t);
      }
      static $() {
        return ["ListMcpResourcesExecArgs|1 server 9?"];
      }
    }
    class Ub extends gb {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ub().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ub().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ub().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ub, e, t);
      }
      static $() {
        return ["ListMcpResourcesExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", zb, Lb, Vb];
      }
    }
    class Bb extends gb {
      constructor(e) {
        super(), this.uri = "", this.server = "", this.annotations = {}, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Bb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Bb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Bb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Bb, e, t);
      }
      static $() {
        return ["ListMcpResourcesExecResult.McpResource|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 server 9|6 annotations 9,9"];
      }
    }
    class zb extends gb {
      constructor(e) {
        super(), this.resources = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new zb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new zb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new zb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(zb, e, t);
      }
      static $() {
        return ["ListMcpResourcesSuccess|1 resources #0*", Bb];
      }
    }
    class Lb extends gb {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Lb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Lb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Lb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Lb, e, t);
      }
      static $() {
        return ["ListMcpResourcesError|1 error 9"];
      }
    }
    class Vb extends gb {
      constructor(e) {
        super(), this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Vb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Vb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Vb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Vb, e, t);
      }
      static $() {
        return ["ListMcpResourcesRejected|1 reason 9"];
      }
    }
    class Kb extends gb {
      constructor(e) {
        super(), this.server = "", this.uri = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Kb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Kb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Kb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Kb, e, t);
      }
      static $() {
        return ["ReadMcpResourceExecArgs|1 server 9|2 uri 9|3 download_path 9?|4 tool_call_id 9|5 smart_mode_approval #0?", C_];
      }
    }
    class Wb extends gb {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Wb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Wb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Wb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Wb, e, t);
      }
      static $() {
        return ["ReadMcpResourceExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 not_found #3 result", Hb, Yb, Zb, Gb];
      }
    }
    class Hb extends gb {
      constructor(e) {
        super(), this.uri = "", this.content = {
          case: void 0
        }, this.annotations = {}, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Hb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Hb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Hb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Hb, e, t);
      }
      static $() {
        return ["ReadMcpResourceSuccess|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 text 9 content|6 blob 12 content|7 annotations 9,9|8 download_path 9?|9 output_location #0?|10 meta_json 9?", O_];
      }
    }
    class Yb extends gb {
      constructor(e) {
        super(), this.uri = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Yb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Yb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Yb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Yb, e, t);
      }
      static $() {
        return ["ReadMcpResourceError|1 uri 9|2 error 9"];
      }
    }
    class Zb extends gb {
      constructor(e) {
        super(), this.uri = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Zb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Zb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Zb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Zb, e, t);
      }
      static $() {
        return ["ReadMcpResourceRejected|1 uri 9|2 reason 9"];
      }
    }
    class Gb extends gb {
      constructor(e) {
        super(), this.uri = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Gb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Gb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Gb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Gb, e, t);
      }
      static $() {
        return ["ReadMcpResourceNotFound|1 uri 9"];
      }
    }
    class Xb extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Qb extends Xb {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.toolCallId = "", this.enableWriteShellStdinTool = !1, this.skipApproval = !1, this.adminCommandDenylist = [], this.suppressStdinLogging = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Qb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Qb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Qb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Qb, e, t);
      }
      static $() {
        return ["BackgroundShellSpawnArgs|1 command 9|2 working_directory 9|3 tool_call_id 9|4 parsing_result #0|5 sandbox_policy #1?|6 enable_write_shell_stdin_tool 8|7 description 9?|8 classifier_result #2?|9 output_notification #3?|10 smart_mode_approval #4?|11 hook_approval_requirement #5?|12 skip_approval 8|13 conversation_id 9?|14 admin_command_denylist 9*|15 request_id 9?|16 suppress_stdin_logging 8|17 secret_scope_id 9?", F_, k_, z_, K_, C_, Y_];
      }
    }
    class eS extends Xb {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new eS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new eS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new eS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(eS, e, t);
      }
      static $() {
        return ["BackgroundShellSpawnResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 permission_denied #3 result|5 sandbox_unsupported #4 result", tS, rS, pv, fv, av];
      }
    }
    class tS extends Xb {
      constructor(e) {
        super(), this.shellId = 0, this.command = "", this.workingDirectory = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tS, e, t);
      }
      static $() {
        return ["BackgroundShellSpawnSuccess|1 shell_id 13|2 command 9|3 working_directory 9|4 pid 13?"];
      }
    }
    class rS extends Xb {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rS, e, t);
      }
      static $() {
        return ["BackgroundShellSpawnError|1 command 9|2 working_directory 9|3 error 9"];
      }
    }
    class nS extends Xb {
      constructor(e) {
        super(), this.shellId = 0, this.chars = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nS, e, t);
      }
      static $() {
        return ["WriteShellStdinArgs|1 shell_id 13|2 chars 9"];
      }
    }
    class sS extends Xb {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sS, e, t);
      }
      static $() {
        return ["WriteShellStdinResult|1 success #0 result|2 error #1 result", oS, iS];
      }
    }
    class oS extends Xb {
      constructor(e) {
        super(), this.shellId = 0, this.terminalFileLengthBeforeInputWritten = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new oS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new oS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new oS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(oS, e, t);
      }
      static $() {
        return ["WriteShellStdinSuccess|1 shell_id 13|2 terminal_file_length_before_input_written 13"];
      }
    }
    class iS extends Xb {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new iS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new iS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new iS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(iS, e, t);
      }
      static $() {
        return ["WriteShellStdinError|1 error 9"];
      }
    }
    class aS extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class cS extends aS {
      constructor(e) {
        super(), this.url = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cS, e, t);
      }
      static $() {
        return ["FetchArgs|1 url 9|2 tool_call_id 9"];
      }
    }
    class uS extends aS {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new uS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new uS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new uS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(uS, e, t);
      }
      static $() {
        return ["FetchResult|1 success #0 result|2 error #1 result", lS, dS];
      }
    }
    class lS extends aS {
      constructor(e) {
        super(), this.url = "", this.content = "", this.statusCode = 0, this.contentType = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lS, e, t);
      }
      static $() {
        return ["FetchSuccess|1 url 9|2 content 9|3 status_code 5|4 content_type 9"];
      }
    }
    class dS extends aS {
      constructor(e) {
        super(), this.url = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new dS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new dS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new dS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(dS, e, t);
      }
      static $() {
        return ["FetchError|1 url 9|2 error 9"];
      }
    }
    const pS = "agent.v1.";
    class fS extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return pS;
      }
    }
    var hS = zr(Fr.proto3, pS, "RecordingMode", [[0, "UNSPECIFIED"], [1, "START_RECORDING"], [2, "SAVE_RECORDING"], [3, "DISCARD_RECORDING"]], 1),
      mS = zr(Fr.proto3, pS, "RequestedFilePathRejectedReason", [[0, "UNSPECIFIED"], [1, "SLASHES_NOT_ALLOWED"]], 1);
    class gS extends fS {
      constructor(e) {
        super(), this.mode = hS.UNSPECIFIED, this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new gS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new gS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new gS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(gS, e, t);
      }
      static $() {
        return ["RecordScreenArgs|1 mode #0|2 tool_call_id 9|3 save_as_filename 9?", hS];
      }
    }
    class yS extends fS {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new yS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new yS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new yS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(yS, e, t);
      }
      static $() {
        return ["RecordScreenResult|1 start_success #0 result|2 save_success #1 result|3 discard_success #2 result|4 failure #3 result", _S, vS, wS, bS];
      }
    }
    class _S extends fS {
      constructor(e) {
        super(), this.wasPriorRecordingCancelled = !1, this.wasSaveAsFilenameIgnored = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new _S().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new _S().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new _S().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(_S, e, t);
      }
      static $() {
        return ["RecordScreenStartSuccess|1 was_prior_recording_cancelled 8|2 was_save_as_filename_ignored 8"];
      }
    }
    class vS extends fS {
      constructor(e) {
        super(), this.path = "", this.recordingDurationMs = Fr.protoInt64.zero, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new vS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new vS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new vS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(vS, e, t);
      }
      static $() {
        return ["RecordScreenSaveSuccess|1 path 9|2 recording_duration_ms 3|3 requested_file_path_rejected_reason #0?", mS];
      }
    }
    class wS extends fS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new wS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new wS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new wS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(wS, e, t);
      }
      static $() {
        return ["RecordScreenDiscardSuccess"];
      }
    }
    class bS extends fS {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bS, e, t);
      }
      static $() {
        return ["RecordScreenFailure|1 error 9"];
      }
    }
    const SS = "agent.v1.";
    class kS extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return SS;
      }
    }
    var ES = zr(Fr.proto3, SS, "MouseButton", [[0, "UNSPECIFIED"], [1, "LEFT"], [2, "RIGHT"], [3, "MIDDLE"], [4, "BACK"], [5, "FORWARD"]], 1),
      xS = zr(Fr.proto3, SS, "ScrollDirection", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "LEFT"], [4, "RIGHT"]], 1),
      TS = zr(Fr.proto3, SS, "KeyStroke", [[0, "UNSPECIFIED"], [1, "TAP"], [2, "DOWN"], [3, "UP"]], 1),
      IS = zr(Fr.proto3, SS, "ComputerUseDriver", [[0, "UNSPECIFIED"], [1, "XDOTOOL"], [2, "NATIVE_X11"]], 1);
    class PS extends kS {
      constructor(e) {
        super(), this.x = 0, this.y = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new PS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new PS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new PS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(PS, e, t);
      }
      static $() {
        return ["Coordinate|1 x 5|2 y 5"];
      }
    }
    class OS extends kS {
      constructor(e) {
        super(), this.toolCallId = "", this.actions = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new OS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new OS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new OS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(OS, e, t);
      }
      static $() {
        return ["ComputerUseArgs|1 tool_call_id 9|2 actions #0*|3 description 9?|4 bind_unmapped_characters 8?|5 desktop_lease_actor_id 9?|6 screenshot_settle_ms 5?|10 native_x11_driver #1?", AS, CS];
      }
    }
    class CS extends kS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new CS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new CS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new CS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(CS, e, t);
      }
      static $() {
        return ["NativeX11Driver|1 typing_delay_ms 5?|2 allow_fallback 8?"];
      }
    }
    class AS extends kS {
      constructor(e) {
        super(), this.action = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new AS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new AS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new AS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(AS, e, t);
      }
      static $() {
        return ["ComputerUseAction|1 mouse_move #0 action|2 click #1 action|3 mouse_down #2 action|4 mouse_up #3 action|5 drag #4 action|6 scroll #5 action|7 type #6 action|8 key #7 action|9 wait #8 action|10 screenshot #9 action|11 cursor_position #10 action", RS, $S, NS, MS, JS, jS, DS, FS, qS, US, BS];
      }
    }
    class RS extends kS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new RS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new RS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new RS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(RS, e, t);
      }
      static $() {
        return ["MouseMoveAction|1 coordinate #0", PS];
      }
    }
    class $S extends kS {
      constructor(e) {
        super(), this.button = ES.UNSPECIFIED, this.count = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new $S().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new $S().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new $S().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals($S, e, t);
      }
      static $() {
        return ["ClickAction|1 coordinate #0?|2 button #1|3 count 5|4 modifier_keys 9?", PS, ES];
      }
    }
    class NS extends kS {
      constructor(e) {
        super(), this.button = ES.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new NS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new NS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new NS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(NS, e, t);
      }
      static $() {
        return ["MouseDownAction|1 button #0", ES];
      }
    }
    class MS extends kS {
      constructor(e) {
        super(), this.button = ES.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new MS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new MS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new MS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(MS, e, t);
      }
      static $() {
        return ["MouseUpAction|1 button #0", ES];
      }
    }
    class JS extends kS {
      constructor(e) {
        super(), this.path = [], this.button = ES.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new JS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new JS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new JS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(JS, e, t);
      }
      static $() {
        return ["DragAction|1 path #0*|2 button #1|3 modifier_keys 9?", PS, ES];
      }
    }
    class jS extends kS {
      constructor(e) {
        super(), this.direction = xS.UNSPECIFIED, this.amount = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new jS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new jS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new jS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(jS, e, t);
      }
      static $() {
        return ["ScrollAction|1 coordinate #0?|2 direction #1|3 amount 5|4 modifier_keys 9?", PS, xS];
      }
    }
    class DS extends kS {
      constructor(e) {
        super(), this.text = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new DS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new DS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new DS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(DS, e, t);
      }
      static $() {
        return ["TypeAction|1 text 9"];
      }
    }
    class FS extends kS {
      constructor(e) {
        super(), this.key = "", this.stroke = TS.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new FS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new FS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new FS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(FS, e, t);
      }
      static $() {
        return ["KeyAction|1 key 9|2 hold_duration_ms 5?|3 stroke #0", TS];
      }
    }
    class qS extends kS {
      constructor(e) {
        super(), this.durationMs = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new qS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new qS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new qS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(qS, e, t);
      }
      static $() {
        return ["WaitAction|1 duration_ms 5"];
      }
    }
    class US extends kS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new US().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new US().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new US().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(US, e, t);
      }
      static $() {
        return ["ScreenshotAction"];
      }
    }