class vs extends bs {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vs, t, r);
      }
      static $() {
        return ["ShellToolCall|1 args #0|2 result #1|3 description 9?", os, as];
      }
    }
    class ks extends bs {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ks().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ks().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ks().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ks, t, r);
      }
      static $() {
        return ["ShellToolCallStdoutDelta|1 content 9"];
      }
    }
    class Ps extends bs {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ps().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ps().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ps().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ps, t, r);
      }
      static $() {
        return ["ShellToolCallStderrDelta|1 content 9"];
      }
    }
    class Is extends bs {
      constructor(t) {
        super(), this.delta = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Is().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Is().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Is().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Is, t, r);
      }
      static $() {
        return ["ShellToolCallDelta|1 stdout #0 delta|2 stderr #1 delta", ks, Ps];
      }
    }
    class Ts extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class xs extends Ts {
      constructor(t) {
        super(), this.path = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xs, t, r);
      }
      static $() {
        return ["DeleteArgs|1 path 9|2 tool_call_id 9"];
      }
    }
    class Es extends Ts {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Es().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Es().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Es().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Es, t, r);
      }
      static $() {
        return ["DeleteResult|1 success #0 result|2 file_not_found #1 result|3 not_file #2 result|4 permission_denied #3 result|5 file_busy #4 result|6 rejected #5 result|7 error #6 result", Rs, Cs, Us, As, Os, Ns, Ms];
      }
    }
    class Rs extends Ts {
      constructor(t) {
        super(), this.path = "", this.deletedFile = "", this.fileSize = a.protoInt64.zero, this.prevContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rs, t, r);
      }
      static $() {
        return ["DeleteSuccess|1 path 9|2 deleted_file 9|3 file_size 3|4 prev_content 9"];
      }
    }
    class Cs extends Ts {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cs, t, r);
      }
      static $() {
        return ["DeleteFileNotFound|1 path 9"];
      }
    }
    class Us extends Ts {
      constructor(t) {
        super(), this.path = "", this.actualType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Us().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Us().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Us().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Us, t, r);
      }
      static $() {
        return ["DeleteNotFile|1 path 9|2 actual_type 9"];
      }
    }
    class As extends Ts {
      constructor(t) {
        super(), this.path = "", this.clientVisibleError = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new As().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new As().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new As().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(As, t, r);
      }
      static $() {
        return ["DeletePermissionDenied|1 path 9|2 client_visible_error 9|3 is_readonly 8"];
      }
    }
    class Os extends Ts {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Os().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Os().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Os().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Os, t, r);
      }
      static $() {
        return ["DeleteFileBusy|1 path 9"];
      }
    }
    class Ns extends Ts {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ns().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ns().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ns().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ns, t, r);
      }
      static $() {
        return ["DeleteRejected|1 path 9|2 reason 9"];
      }
    }
    class Ms extends Ts {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ms().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ms().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ms().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ms, t, r);
      }
      static $() {
        return ["DeleteError|1 path 9|2 error 9"];
      }
    }
    class $s extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Ds extends $s {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ds().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ds().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ds().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ds, t, r);
      }
      static $() {
        return ["DeleteToolCall|1 args #0|2 result #1", xs, Es];
      }
    }
    class Fs extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Ls extends Fs {
      constructor(t) {
        super(), this.globPattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ls().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ls().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ls().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ls, t, r);
      }
      static $() {
        return ["GlobToolArgs|1 target_directory 9?|2 glob_pattern 9"];
      }
    }
    class Gs extends Fs {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gs, t, r);
      }
      static $() {
        return ["GlobToolResult|1 success #0 result|2 error #1 result", Ks, zs];
      }
    }
    class zs extends Fs {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zs, t, r);
      }
      static $() {
        return ["GlobToolError|1 error 9"];
      }
    }
    class Ks extends Fs {
      constructor(t) {
        super(), this.pattern = "", this.path = "", this.files = [], this.totalFiles = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ks().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ks().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ks().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ks, t, r);
      }
      static $() {
        return ["GlobToolSuccess|1 pattern 9|2 path 9|3 files 9*|4 total_files 5|5 client_truncated 8|6 ripgrep_truncated 8"];
      }
    }
    class js extends Fs {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new js().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new js().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new js().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(js, t, r);
      }
      static $() {
        return ["GlobToolCall|1 args #0|2 result #1", Ls, Gs];
      }
    }
    class Vs extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Hs extends Vs {
      constructor(t) {
        super(), this.pattern = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hs, t, r);
      }
      static $() {
        return ["GrepArgs|1 pattern 9|2 path 9?|3 glob 9?|4 output_mode 9?|5 context_before 5?|6 context_after 5?|7 context 5?|8 case_insensitive 8?|9 type 9?|10 head_limit 5?|11 multiline 8?|12 sort 9?|13 sort_ascending 8?|14 tool_call_id 9|15 sandbox_policy #0?|16 offset 5?", Rn];
      }
    }
    class Ws extends Vs {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ws().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ws().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ws().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ws, t, r);
      }
      static $() {
        return ["GrepResult|1 success #0 result|2 error #1 result", Ys, Qs];
      }
    }
    class Qs extends Vs {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qs, t, r);
      }
      static $() {
        return ["GrepError|1 error 9"];
      }
    }
    class Ys extends Vs {
      constructor(t) {
        super(), this.pattern = "", this.path = "", this.outputMode = "", this.workspaceResults = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ys().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ys().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ys().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ys, t, r);
      }
      static $() {
        return ["GrepSuccess|1 pattern 9|2 path 9|3 output_mode 9|4 workspace_results 9,#0|5 active_editor_result #0?", Xs];
      }
    }
    class Xs extends Vs {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xs, t, r);
      }
      static $() {
        return ["GrepUnionResult|1 count #0 result|2 files #1 result|3 content #2 result", Zs, ri, ei];
      }
    }
    class Zs extends Vs {
      constructor(t) {
        super(), this.counts = [], this.totalFiles = 0, this.totalMatches = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zs, t, r);
      }
      static $() {
        return ["GrepCountResult|1 counts #0*|2 total_files 5|3 total_matches 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", ti];
      }
    }
    class ti extends Vs {
      constructor(t) {
        super(), this.file = "", this.count = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ti().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ti().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ti().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ti, t, r);
      }
      static $() {
        return ["GrepFileCount|1 file 9|2 count 5"];
      }
    }
    class ri extends Vs {
      constructor(t) {
        super(), this.files = [], this.totalFiles = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ri().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ri().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ri().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ri, t, r);
      }
      static $() {
        return ["GrepFilesResult|1 files 9*|2 total_files 5|3 client_truncated 8|4 ripgrep_truncated 8|5 head_limit_applied 5?|6 offset_applied 5?"];
      }
    }
    class ei extends Vs {
      constructor(t) {
        super(), this.matches = [], this.totalLines = 0, this.totalMatchedLines = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ei().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ei().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ei().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ei, t, r);
      }
      static $() {
        return ["GrepContentResult|1 matches #0*|2 total_lines 5|3 total_matched_lines 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", ni];
      }
    }
    class ni extends Vs {
      constructor(t) {
        super(), this.file = "", this.matches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ni().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ni().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ni().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ni, t, r);
      }
      static $() {
        return ["GrepFileMatch|1 file 9|2 matches #0*", si];
      }
    }
    class si extends Vs {
      constructor(t) {
        super(), this.lineNumber = 0, this.content = "", this.contentTruncated = !1, this.isContextLine = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new si().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new si().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new si().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(si, t, r);
      }
      static $() {
        return ["GrepContentMatch|1 line_number 5|2 content 9|3 content_truncated 8|4 is_context_line 8"];
      }
    }
    class ii extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class oi extends ii {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oi, t, r);
      }
      static $() {
        return ["GrepToolCall|1 args #0|2 result #1", Hs, Ws];
      }
    }
    const ai = "agent.v1.";
    class ui extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return ai;
      }
    }
    var ci = (0, u.QT)(a.proto3, ai, "CursorRuleSource", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "USER"]], 1);
    class li extends ui {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new li().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new li().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new li().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(li, t, r);
      }
      static $() {
        return ["CursorRuleTypeGlobal"];
      }
    }
    class mi extends ui {
      constructor(t) {
        super(), this.globs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mi, t, r);
      }
      static $() {
        return ["CursorRuleTypeFileGlobs|1 globs 9*"];
      }
    }
    class di extends ui {
      constructor(t) {
        super(), this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new di().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new di().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new di().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(di, t, r);
      }
      static $() {
        return ["CursorRuleTypeAgentFetched|1 description 9"];
      }
    }
    class fi extends ui {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fi, t, r);
      }
      static $() {
        return ["CursorRuleTypeManuallyAttached"];
      }
    }
    class pi extends ui {
      constructor(t) {
        super(), this.type = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pi, t, r);
      }
      static $() {
        return ["CursorRuleType|1 global #0 type|2 file_globbed #1 type|3 agent_fetched #2 type|4 manually_attached #3 type", li, mi, di, fi];
      }
    }
    class hi extends ui {
      constructor(t) {
        super(), this.fullPath = "", this.content = "", this.source = ci.UNSPECIFIED, this.environments = [], this.disabledEnvironments = [], this.scopedTo = [], this.frontmatter = "", this.warnings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hi, t, r);
      }
      static $() {
        return ["CursorRule|1 full_path 9|2 content 9|3 type #0|4 source #1|5 git_remote_origin 9?|6 parse_error 9?|7 environments 9*|8 disabled_environments 9*|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 scoped_to 9*|14 frontmatter 9|15 is_required 8?|16 warnings 9*", pi, ci];
      }
    }
    class gi extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class _i extends gi {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _i().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _i().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _i().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_i, t, r);
      }
      static $() {
        return ["ReadToolCall|1 args #0|2 result #1", yi, wi];
      }
    }
    class yi extends gi {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yi, t, r);
      }
      static $() {
        return ["ReadToolArgs|1 path 9|2 offset 5?|3 limit 5?|5 include_line_numbers 8?"];
      }
    }
    class wi extends gi {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wi, t, r);
      }
      static $() {
        return ["ReadToolResult|1 success #0 result|2 error #1 result", Si, Bi];
      }
    }
    class Ji extends gi {
      constructor(t) {
        super(), this.startLine = 0, this.endLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ji().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ji().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ji().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ji, t, r);
      }
      static $() {
        return ["ReadRange|1 start_line 13|2 end_line 13"];
      }
    }
    class Si extends gi {
      constructor(t) {
        super(), this.output = {
          case: void 0
        }, this.isEmpty = !1, this.exceededLimit = !1, this.totalLines = 0, this.fileSize = 0, this.path = "", this.relatedCursorRulePaths = [], this.relatedCursorRules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Si().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Si().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Si().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Si, t, r);
      }
      static $() {
        return ["ReadToolSuccess|1 content 9 output|6 data 12 output|9 data_blob_id 12 output|10 content_blob_id 12 output|2 is_empty 8|3 exceeded_limit 8|4 total_lines 13|5 file_size 13|7 path 9|8 read_range #0?|11 include_line_numbers 8?|12 related_cursor_rule_paths 9*|13 related_cursor_rules #1*", Ji, hi];
      }
    }
    class Bi extends gi {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bi, t, r);
      }
      static $() {
        return ["ReadToolError|1 error_message 9"];
      }
    }
    const qi = "agent.v1.";
    class bi extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return qi;
      }
    }
    var vi = (0, u.QT)(a.proto3, qi, "TodoStatus", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "IN_PROGRESS"], [3, "COMPLETED"], [4, "CANCELLED"]], 1);
    class ki extends bi {
      constructor(t) {
        super(), this.id = "", this.content = "", this.status = vi.UNSPECIFIED, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.dependencies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ki().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ki().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ki().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ki, t, r);
      }
      static $() {
        return ["TodoItem|1 id 9|2 content 9|3 status #0|4 created_at 3|5 updated_at 3|6 dependencies 9*", vi];
      }
    }
    class Pi extends bi {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pi, t, r);
      }
      static $() {
        return ["UpdateTodosToolCall|1 args #0|2 result #1", Ii, Ti];
      }
    }
    class Ii extends bi {
      constructor(t) {
        super(), this.todos = [], this.merge = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ii().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ii().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ii().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ii, t, r);
      }
      static $() {
        return ["UpdateTodosArgs|1 todos #0*|2 merge 8", ki];
      }
    }
    class Ti extends bi {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ti().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ti().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ti().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ti, t, r);
      }
      static $() {
        return ["UpdateTodosResult|1 success #0 result|2 error #1 result", xi, Ei];
      }
    }
    class xi extends bi {
      constructor(t) {
        super(), this.todos = [], this.totalCount = 0, this.wasMerge = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xi, t, r);
      }
      static $() {
        return ["UpdateTodosSuccess|1 todos #0*|2 total_count 5|3 was_merge 8", ki];
      }
    }
    class Ei extends bi {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ei().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ei().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ei().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ei, t, r);
      }
      static $() {
        return ["UpdateTodosError|1 error 9"];
      }
    }
    class Ri extends bi {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ri().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ri().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ri().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ri, t, r);
      }
      static $() {
        return ["ReadTodosToolCall|1 args #0|2 result #1", Ci, Ui];
      }
    }
    class Ci extends bi {
      constructor(t) {
        super(), this.statusFilter = [], this.idFilter = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ci().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ci().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ci().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ci, t, r);
      }
      static $() {
        return ["ReadTodosArgs|1 status_filter #0*|2 id_filter 9*", vi];
      }
    }
    class Ui extends bi {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ui().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ui().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ui().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ui, t, r);
      }
      static $() {
        return ["ReadTodosResult|1 success #0 result|2 error #1 result", Ai, Oi];
      }
    }
    class Ai extends bi {
      constructor(t) {
        super(), this.todos = [], this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ai().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ai().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ai().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ai, t, r);
      }
      static $() {
        return ["ReadTodosSuccess|1 todos #0*|2 total_count 5", ki];
      }
    }
    class Oi extends bi {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oi, t, r);
      }
      static $() {
        return ["ReadTodosError|1 error 9"];
      }
    }
    class Ni extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Mi extends Ni {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mi().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mi().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mi().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mi, t, r);
      }
      static $() {
        return ["EditArgs|1 path 9|6 stream_content 9?"];
      }
    }
    class $i extends Ni {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $i().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $i().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $i().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($i, t, r);
      }
      static $() {
        return ["EditResult|1 success #0 result|2 file_not_found #1 result|3 read_permission_denied #2 result|4 write_permission_denied #3 result|6 rejected #4 result|7 error #5 result", Di, Fi, Li, Gi, zi, Ki];
      }
    }