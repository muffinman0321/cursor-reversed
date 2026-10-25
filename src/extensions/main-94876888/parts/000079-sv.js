class sv extends N_ {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sv, e, t);
      }
      static $() {
        return ["ShellStreamStart|1 sandbox_policy #0?|2 command 9?", k_];
      }
    }
    class ov extends N_ {
      constructor(e) {
        super(), this.shellId = 0, this.command = "", this.workingDirectory = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ov().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ov().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ov().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ov, e, t);
      }
      static $() {
        return ["ShellStreamBackgrounded|1 shell_id 13|2 command 9|3 working_directory 9|4 pid 13?|5 ms_to_wait 5?|6 reason #0?", J_];
      }
    }
    class iv extends N_ {
      constructor(e) {
        super(), this.hookAdditionalContexts = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new iv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new iv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new iv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(iv, e, t);
      }
      static $() {
        return ["ShellStreamHookContext|1 hook_additional_contexts #0*", R_];
      }
    }
    class av extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.sandboxPolicyType = "", this.reason = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new av().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new av().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new av().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(av, e, t);
      }
      static $() {
        return ["ShellSandboxUnsupported|1 command 9|2 working_directory 9|3 sandbox_policy_type 9|4 reason 9|5 is_readonly 8"];
      }
    }
    class cv extends N_ {
      constructor(e) {
        super(), this.event = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cv, e, t);
      }
      static $() {
        return ["ShellStream|1 stdout #0 event|2 stderr #1 event|3 exit #2 event|4 start #3 event|5 rejected #4 event|6 permission_denied #5 event|7 backgrounded #6 event|8 hook_context #7 event|9 sandbox_unsupported #8 event", tv, rv, nv, sv, pv, fv, ov, iv, av];
      }
    }
    class uv extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.exitCode = 0, this.signal = "", this.stdout = "", this.stderr = "", this.executionTime = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new uv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new uv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new uv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(uv, e, t);
      }
      static $() {
        return ["ShellSuccess|1 command 9|2 working_directory 9|3 exit_code 5|4 signal 9|5 stdout 9|6 stderr 9|7 execution_time 5|8 output_location #0?|9 shell_id 13?|10 interleaved_output 9?|11 pid 13?|12 ms_to_wait 5?|13 local_execution_time_ms 5?|14 background_reason #1?|15 output_head 9?|16 output_tail 9?|17 elided_chars 13?", O_, J_];
      }
    }
    class lv extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.exitCode = 0, this.signal = "", this.stdout = "", this.stderr = "", this.executionTime = 0, this.aborted = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lv, e, t);
      }
      static $() {
        return ["ShellFailure|1 command 9|2 working_directory 9|3 exit_code 5|4 signal 9|5 stdout 9|6 stderr 9|7 execution_time 5|8 output_location #0?|9 interleaved_output 9?|10 abort_reason #1?|11 aborted 8|12 local_execution_time_ms 5?|13 output_head 9?|14 output_tail 9?|15 elided_chars 13?|16 oom_kill #2?", O_, D_, Q_];
      }
    }
    class dv extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.timeoutMs = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new dv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new dv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new dv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(dv, e, t);
      }
      static $() {
        return ["ShellTimeout|1 command 9|2 working_directory 9|3 timeout_ms 5"];
      }
    }
    class pv extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.reason = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new pv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new pv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new pv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(pv, e, t);
      }
      static $() {
        return ["ShellRejected|1 command 9|2 working_directory 9|3 reason 9|4 is_readonly 8"];
      }
    }
    class fv extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.error = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new fv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new fv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new fv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(fv, e, t);
      }
      static $() {
        return ["ShellPermissionDenied|1 command 9|2 working_directory 9|3 error 9|4 is_readonly 8"];
      }
    }
    class hv extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new hv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new hv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new hv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(hv, e, t);
      }
      static $() {
        return ["ShellSpawnError|1 command 9|2 working_directory 9|3 error 9"];
      }
    }
    class mv extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class gv extends mv {
      constructor(e) {
        super(), this.path = "", this.fileText = "", this.toolCallId = "", this.returnFileContentAfterWrite = !1, this.fileBytes = new Uint8Array(0), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new gv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new gv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new gv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(gv, e, t);
      }
      static $() {
        return ["WriteArgs|1 path 9|2 file_text 9|3 tool_call_id 9|4 return_file_content_after_write 8|5 file_bytes 12|6 encoding_hint 9?"];
      }
    }
    class yv extends mv {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new yv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new yv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new yv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(yv, e, t);
      }
      static $() {
        return ["WriteResult|1 success #0 result|3 permission_denied #1 result|4 no_space #2 result|5 error #3 result|6 rejected #4 result", _v, vv, wv, bv, Sv];
      }
    }
    class _v extends mv {
      constructor(e) {
        super(), this.path = "", this.linesCreated = 0, this.fileSize = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new _v().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new _v().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new _v().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(_v, e, t);
      }
      static $() {
        return ["WriteSuccess|1 path 9|2 lines_created 5|3 file_size 5|4 file_content_after_write 9?"];
      }
    }
    class vv extends mv {
      constructor(e) {
        super(), this.path = "", this.directory = "", this.operation = "", this.error = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new vv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new vv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new vv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(vv, e, t);
      }
      static $() {
        return ["WritePermissionDenied|1 path 9|2 directory 9|3 operation 9|4 error 9|5 is_readonly 8"];
      }
    }
    class wv extends mv {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new wv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new wv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new wv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(wv, e, t);
      }
      static $() {
        return ["WriteNoSpace|1 path 9"];
      }
    }
    class bv extends mv {
      constructor(e) {
        super(), this.path = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bv, e, t);
      }
      static $() {
        return ["WriteError|1 path 9|2 error 9"];
      }
    }
    class Sv extends mv {
      constructor(e) {
        super(), this.path = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Sv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Sv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Sv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Sv, e, t);
      }
      static $() {
        return ["WriteRejected|1 path 9|2 reason 9"];
      }
    }
    class kv extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Ev extends kv {
      constructor(e) {
        super(), this.path = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ev().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ev().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ev().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ev, e, t);
      }
      static $() {
        return ["DeleteArgs|1 path 9|2 tool_call_id 9"];
      }
    }
    class xv extends kv {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new xv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new xv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new xv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(xv, e, t);
      }
      static $() {
        return ["DeleteResult|1 success #0 result|2 file_not_found #1 result|3 not_file #2 result|4 permission_denied #3 result|5 file_busy #4 result|6 rejected #5 result|7 error #6 result", Tv, Iv, Pv, Ov, Cv, Av, Rv];
      }
    }
    class Tv extends kv {
      constructor(e) {
        super(), this.path = "", this.deletedFile = "", this.fileSize = Fr.protoInt64.zero, this.prevContent = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Tv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Tv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Tv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Tv, e, t);
      }
      static $() {
        return ["DeleteSuccess|1 path 9|2 deleted_file 9|3 file_size 3|4 prev_content 9"];
      }
    }
    class Iv extends kv {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Iv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Iv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Iv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Iv, e, t);
      }
      static $() {
        return ["DeleteFileNotFound|1 path 9"];
      }
    }
    class Pv extends kv {
      constructor(e) {
        super(), this.path = "", this.actualType = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Pv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Pv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Pv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Pv, e, t);
      }
      static $() {
        return ["DeleteNotFile|1 path 9|2 actual_type 9"];
      }
    }
    class Ov extends kv {
      constructor(e) {
        super(), this.path = "", this.clientVisibleError = "", this.isReadonly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ov().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ov().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ov().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ov, e, t);
      }
      static $() {
        return ["DeletePermissionDenied|1 path 9|2 client_visible_error 9|3 is_readonly 8"];
      }
    }
    class Cv extends kv {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Cv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Cv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Cv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Cv, e, t);
      }
      static $() {
        return ["DeleteFileBusy|1 path 9"];
      }
    }
    class Av extends kv {
      constructor(e) {
        super(), this.path = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Av().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Av().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Av().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Av, e, t);
      }
      static $() {
        return ["DeleteRejected|1 path 9|2 reason 9"];
      }
    }
    class Rv extends kv {
      constructor(e) {
        super(), this.path = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Rv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Rv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Rv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Rv, e, t);
      }
      static $() {
        return ["DeleteError|1 path 9|2 error 9"];
      }
    }
    class $v extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Nv extends $v {
      constructor(e) {
        super(), this.pattern = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Nv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Nv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Nv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Nv, e, t);
      }
      static $() {
        return ["GrepArgs|1 pattern 9|2 path 9?|3 glob 9?|4 output_mode 9?|5 context_before 5?|6 context_after 5?|7 context 5?|8 case_insensitive 8?|9 type 9?|10 head_limit 5?|11 multiline 8?|12 sort 9?|13 sort_ascending 8?|14 tool_call_id 9|15 sandbox_policy #0?|16 offset 5?", k_];
      }
    }
    class Mv extends $v {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Mv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Mv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Mv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Mv, e, t);
      }
      static $() {
        return ["GrepResult|1 success #0 result|2 error #1 result", jv, Jv];
      }
    }
    class Jv extends $v {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Jv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Jv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Jv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Jv, e, t);
      }
      static $() {
        return ["GrepError|1 error 9"];
      }
    }
    class jv extends $v {
      constructor(e) {
        super(), this.pattern = "", this.path = "", this.outputMode = "", this.workspaceResults = {}, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new jv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new jv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new jv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(jv, e, t);
      }
      static $() {
        return ["GrepSuccess|1 pattern 9|2 path 9|3 output_mode 9|4 workspace_results 9,#0|5 active_editor_result #0?", Dv];
      }
    }
    class Dv extends $v {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Dv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Dv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Dv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Dv, e, t);
      }
      static $() {
        return ["GrepUnionResult|1 count #0 result|2 files #1 result|3 content #2 result", Fv, Uv, Bv];
      }
    }
    class Fv extends $v {
      constructor(e) {
        super(), this.counts = [], this.totalFiles = 0, this.totalMatches = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Fv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Fv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Fv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Fv, e, t);
      }
      static $() {
        return ["GrepCountResult|1 counts #0*|2 total_files 5|3 total_matches 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", qv];
      }
    }
    class qv extends $v {
      constructor(e) {
        super(), this.file = "", this.count = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new qv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new qv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new qv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(qv, e, t);
      }
      static $() {
        return ["GrepFileCount|1 file 9|2 count 5"];
      }
    }
    class Uv extends $v {
      constructor(e) {
        super(), this.files = [], this.totalFiles = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Uv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Uv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Uv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Uv, e, t);
      }
      static $() {
        return ["GrepFilesResult|1 files 9*|2 total_files 5|3 client_truncated 8|4 ripgrep_truncated 8|5 head_limit_applied 5?|6 offset_applied 5?"];
      }
    }
    class Bv extends $v {
      constructor(e) {
        super(), this.matches = [], this.totalLines = 0, this.totalMatchedLines = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Bv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Bv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Bv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Bv, e, t);
      }
      static $() {
        return ["GrepContentResult|1 matches #0*|2 total_lines 5|3 total_matched_lines 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", zv];
      }
    }
    class zv extends $v {
      constructor(e) {
        super(), this.file = "", this.matches = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new zv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new zv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new zv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(zv, e, t);
      }
      static $() {
        return ["GrepFileMatch|1 file 9|2 matches #0*", Lv];
      }
    }
    class Lv extends $v {
      constructor(e) {
        super(), this.lineNumber = 0, this.content = "", this.contentTruncated = !1, this.isContextLine = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Lv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Lv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Lv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Lv, e, t);
      }
      static $() {
        return ["GrepContentMatch|1 line_number 5|2 content 9|3 content_truncated 8|4 is_context_line 8"];
      }
    }
    class Vv extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Kv extends Vv {
      constructor(e) {
        super(), this.path = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Kv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Kv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Kv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Kv, e, t);
      }
      static $() {
        return ["ReadArgs|1 path 9|2 tool_call_id 9|4 offset 5?|5 limit 13?|6 encoding_hint 9?|7 digest_only 8?"];
      }
    }
    class Wv extends Vv {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Wv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Wv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Wv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Wv, e, t);
      }
      static $() {
        return ["ReadResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result|6 invalid_file #5 result", Hv, Yv, Zv, Gv, Xv, Qv];
      }
    }
    class Hv extends Vv {
      constructor(e) {
        super(), this.path = "", this.output = {
          case: void 0
        }, this.totalLines = 0, this.fileSize = Fr.protoInt64.zero, this.truncated = !1, this.rangeApplied = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Hv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Hv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Hv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Hv, e, t);
      }
      static $() {
        return ["ReadSuccess|1 path 9|2 content 9 output|5 data 12 output|3 total_lines 5|4 file_size 3|6 truncated 8|7 output_blob_id 12?|8 range_applied 8|9 sha256 9?|10 size_bytes 3?"];
      }
    }
    class Yv extends Vv {
      constructor(e) {
        super(), this.path = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Yv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Yv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Yv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Yv, e, t);
      }
      static $() {
        return ["ReadError|1 path 9|2 error 9"];
      }
    }
    class Zv extends Vv {
      constructor(e) {
        super(), this.path = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Zv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Zv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Zv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Zv, e, t);
      }
      static $() {
        return ["ReadRejected|1 path 9|2 reason 9"];
      }
    }
    class Gv extends Vv {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Gv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Gv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Gv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Gv, e, t);
      }
      static $() {
        return ["ReadFileNotFound|1 path 9"];
      }
    }
    class Xv extends Vv {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Xv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Xv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Xv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Xv, e, t);
      }
      static $() {
        return ["ReadPermissionDenied|1 path 9"];
      }
    }
    class Qv extends Vv {
      constructor(e) {
        super(), this.path = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Qv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Qv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Qv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Qv, e, t);
      }
      static $() {
        return ["ReadInvalidFile|1 path 9|2 reason 9"];
      }
    }
    class ew extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class tw extends ew {
      constructor(e) {
        super(), this.path = "", this.ignore = [], this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tw, e, t);
      }
      static $() {
        return ["LsArgs|1 path 9|2 ignore 9*|3 tool_call_id 9|4 sandbox_policy #0?|5 timeout_ms 13?", k_];
      }
    }
    class rw extends ew {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rw, e, t);
      }
      static $() {
        return ["LsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 timeout #3 result", nw, iw, aw, cw];
      }
    }
    class nw extends ew {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nw, e, t);
      }
      static $() {
        return ["LsSuccess|1 directory_tree_root #0", sw];
      }
    }
    class sw extends ew {
      constructor(e) {
        super(), this.absPath = "", this.childrenDirs = [], this.childrenFiles = [], this.childrenWereProcessed = !1, this.fullSubtreeExtensionCounts = {}, this.numFiles = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sw, e, t);
      }
      static $() {
        return ["LsDirectoryTreeNode|1 abs_path 9|2 children_dirs #0*|3 children_files #1*|4 children_were_processed 8|5 full_subtree_extension_counts 9,5|6 num_files 5", sw, ow];
      }
    }
    class ow extends ew {
      constructor(e) {
        super(), this.name = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ow().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ow().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ow().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ow, e, t);
      }
      static $() {
        return ["LsDirectoryTreeNode.File|1 name 9|2 terminal_metadata #0?", uw];
      }
    }
    class iw extends ew {
      constructor(e) {
        super(), this.path = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new iw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new iw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new iw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(iw, e, t);
      }
      static $() {
        return ["LsError|1 path 9|2 error 9"];
      }
    }
    class aw extends ew {
      constructor(e) {
        super(), this.path = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new aw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new aw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new aw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(aw, e, t);
      }
      static $() {
        return ["LsRejected|1 path 9|2 reason 9"];
      }
    }
    class cw extends ew {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cw, e, t);
      }
      static $() {
        return ["LsTimeout|1 directory_tree_root #0", sw];
      }
    }
    class uw extends ew {
      constructor(e) {
        super(), this.lastCommands = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new uw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new uw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new uw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(uw, e, t);
      }
      static $() {
        return ["TerminalMetadata|1 cwd 9?|2 last_commands #0*|3 last_modified_ms 3?|4 current_command #0?", lw];
      }
    }