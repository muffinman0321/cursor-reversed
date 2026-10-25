function sn(t) {
      const r = function (t) {
        let r = 0,
          e = 0,
          n = 0;
        const s = new Uint8Array(Math.floor(t.length / 4 * 3)),
          i = t => {
            switch (e) {
              case 3:
                s[n++] = r | t, e = 0;
                break;
              case 2:
                s[n++] = r | t >>> 2, r = t << 6, e = 3;
                break;
              case 1:
                s[n++] = r | t >>> 4, r = t << 4, e = 2;
                break;
              default:
                r = t << 2, e = 1;
            }
          };
        for (let r = 0; r < t.length; r++) {
          const e = t.charCodeAt(r);
          if (e >= 65 && e <= 90) i(e - 65);else if (e >= 97 && e <= 122) i(e - 97 + 26);else if (e >= 48 && e <= 57) i(e - 48 + 52);else if (43 === e || 45 === e) i(62);else {
            if (47 !== e && 95 !== e) {
              if (61 === e) break;
              throw new SyntaxError(`Unexpected base64 character ${t[r]}`);
            }
            i(63);
          }
        }
        const o = n;
        for (; e > 0;) i(0);
        return s.subarray(0, o);
      }(t.split(".")[1]);
      return JSON.parse(nn.decode(r));
    }
    const on = "agent.v1.";
    class an extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return on;
      }
    }
    var un = (0, u.QT)(a.proto3, on, "CustomSubagentPermissionMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "READONLY"], [3, "AGENT_ONLY"]], 1),
      cn = (0, u.QT)(a.proto3, on, "SubagentExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1),
      ln = (0, u.QT)(a.proto3, on, "SubagentBackgroundReason", [[0, "UNSPECIFIED"], [1, "AGENT_REQUEST"], [2, "USER_REQUEST"], [3, "QUEUED_FOLLOW_UP"]], 1),
      mn = (0, u.QT)(a.proto3, on, "BackgroundTaskCompletionReason", [[0, "UNSPECIFIED"], [1, "TASK_FINISHED"], [2, "TASK_PROGRESS"], [3, "WORKER_REPARENTED"], [4, "WORKER_MESSAGE"], [5, "WORKER_NEEDS_ATTENTION"]], 1),
      dn = (0, u.QT)(a.proto3, on, "TaskMode", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "PLAN"]], 1);
    class fn extends an {
      constructor(t) {
        super(), this.type = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fn, t, r);
      }
      static $() {
        return ["SubagentType|1 unspecified #0 type|2 computer_use #1 type|3 custom #2 type|4 explore #3 type|5 media_review #4 type|6 bash #5 type|7 browser_use #6 type|8 shell #7 type|9 vm_setup_helper #8 type|10 debug #9 type|11 cursor_guide #10 type|12 watch_video #11 type", pn, hn, vn, gn, _n, yn, Jn, wn, Sn, Bn, qn, bn];
      }
    }
    class pn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pn, t, r);
      }
      static $() {
        return ["SubagentTypeUnspecified"];
      }
    }
    class hn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hn, t, r);
      }
      static $() {
        return ["SubagentTypeComputerUse"];
      }
    }
    class gn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gn, t, r);
      }
      static $() {
        return ["SubagentTypeExplore"];
      }
    }
    class _n extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _n().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _n().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _n().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_n, t, r);
      }
      static $() {
        return ["SubagentTypeMediaReview"];
      }
    }
    class yn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yn, t, r);
      }
      static $() {
        return ["SubagentTypeBash"];
      }
    }
    class wn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wn, t, r);
      }
      static $() {
        return ["SubagentTypeShell"];
      }
    }
    class Jn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jn, t, r);
      }
      static $() {
        return ["SubagentTypeBrowserUse"];
      }
    }
    class Sn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sn, t, r);
      }
      static $() {
        return ["SubagentTypeVmSetupHelper"];
      }
    }
    class Bn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bn, t, r);
      }
      static $() {
        return ["SubagentTypeDebug"];
      }
    }
    class qn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qn, t, r);
      }
      static $() {
        return ["SubagentTypeCursorGuide"];
      }
    }
    class bn extends an {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bn, t, r);
      }
      static $() {
        return ["SubagentTypeWatchVideo"];
      }
    }
    class vn extends an {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vn, t, r);
      }
      static $() {
        return ["SubagentTypeCustom|1 name 9"];
      }
    }
    class kn extends an {
      constructor(t) {
        super(), this.fullPath = "", this.name = "", this.description = "", this.tools = [], this.model = "", this.prompt = "", this.permissionMode = un.UNSPECIFIED, this.isBackground = !1, this.forceDefaultModel = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kn, t, r);
      }
      static $() {
        return ["CustomSubagent|1 full_path 9|2 name 9|3 description 9|4 tools 9*|5 model 9|6 prompt 9|7 permission_mode #0|8 is_background 8|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 force_default_model 8|14 source 9?", un];
      }
    }
    const Pn = "agent.v1.";
    class In extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Pn;
      }
    }
    class Tn extends In {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tn, t, r);
      }
      static $() {
        return ["NetworkPolicyLoggingConfig|1 decision_log_path 9?|2 log_format 9?"];
      }
    }
    class xn extends In {
      constructor(t) {
        super(), this.deny = [], this.allow = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xn, t, r);
      }
      static $() {
        return ["NetworkPolicy|1 version 13?|2 default_action #0?|3 deny 9*|4 allow 9*|5 logging #1?", En, Tn];
      }
    }
    var En = (0, u.QT)(a.proto3, Pn, "NetworkPolicy.DefaultAction", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "DENY"]], 1);
    class Rn extends In {
      constructor(t) {
        super(), this.type = Cn.UNSPECIFIED, this.additionalReadwritePaths = [], this.additionalReadonlyPaths = [], this.readBoundary = Un.UNSPECIFIED, this.additionalReadPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rn, t, r);
      }
      static $() {
        return ["SandboxPolicy|1 type #0|2 network_access 8?|3 additional_readwrite_paths 9*|4 additional_readonly_paths 9*|5 debug_output_dir 9?|7 disable_tmp_write 8?|8 allowlist_escalated 8?|9 enable_shared_build_cache 8?|10 network_policy #1?|11 network_policy_strict 8?|12 capture_denies 8?|13 skip_statsig_defaults 8?|14 read_boundary #2|15 additional_read_paths 9*", Cn, xn, Un];
      }
    }
    var Cn = (0, u.QT)(a.proto3, Pn, "SandboxPolicy.Type", [[0, "UNSPECIFIED"], [1, "INSECURE_NONE"], [2, "WORKSPACE_READWRITE"], [3, "WORKSPACE_READONLY"]], 1),
      Un = (0, u.QT)(a.proto3, Pn, "SandboxPolicy.ReadBoundaryMode", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WORKSPACE"]], 1);
    class An extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class On extends An {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new On().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new On().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new On().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(On, t, r);
      }
      static $() {
        return ["Range|1 start #0|2 end #0", Nn];
      }
    }
    class Nn extends An {
      constructor(t) {
        super(), this.line = 0, this.column = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nn, t, r);
      }
      static $() {
        return ["Position|1 line 13|2 column 13"];
      }
    }
    class Mn extends An {
      constructor(t) {
        super(), this.filePath = "", this.sizeBytes = a.protoInt64.zero, this.lineCount = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mn, t, r);
      }
      static $() {
        return ["OutputLocation|1 file_path 9|2 size_bytes 3|3 line_count 3"];
      }
    }
    class $n extends An {
      constructor(t) {
        super(), this.requestId = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $n().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $n().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $n().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($n, t, r);
      }
      static $() {
        return ["SmartModeApproval|1 request_id 9|2 reason 9"];
      }
    }
    class Dn extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Fn extends Dn {
      constructor(t) {
        super(), this.hookEventName = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fn, t, r);
      }
      static $() {
        return ["HookAdditionalContext|1 hook_event_name 9|2 content 9"];
      }
    }
    const Ln = "agent.v1.";
    class Gn extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Ln;
      }
    }
    var zn = (0, u.QT)(a.proto3, Ln, "TimeoutBehavior", [[0, "UNSPECIFIED"], [1, "CANCEL"], [2, "BACKGROUND"]], 1),
      Kn = (0, u.QT)(a.proto3, Ln, "ShellBackgroundReason", [[0, "UNSPECIFIED"], [1, "TIMEOUT"], [2, "USER_REQUEST"]], 1),
      jn = (0, u.QT)(a.proto3, Ln, "ForceBackgroundShellStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"]], 1),
      Vn = (0, u.QT)(a.proto3, Ln, "ShellAbortReason", [[0, "UNSPECIFIED"], [1, "USER_ABORT"], [2, "TIMEOUT"]], 1);
    class Hn extends Gn {
      constructor(t) {
        super(), this.parsingFailed = !1, this.executableCommands = [], this.hasRedirects = !1, this.hasCommandSubstitution = !1, this.redirects = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hn, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult|1 parsing_failed 8|2 executable_commands #0*|3 has_redirects 8|4 has_command_substitution 8|5 all_redirects_are_dev_null 8?|6 redirects #1*", Qn, Yn];
      }
    }
    class Wn extends Gn {
      constructor(t) {
        super(), this.type = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wn, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommandArg|1 type 9|2 value 9"];
      }
    }
    class Qn extends Gn {
      constructor(t) {
        super(), this.name = "", this.args = [], this.fullText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qn, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommand|1 name 9|2 args #0*|3 full_text 9", Wn];
      }
    }
    class Yn extends Gn {
      constructor(t) {
        super(), this.operator = "", this.destinationFds = [], this.targetNodeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yn, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult.Redirect|1 operator 9|2 destination_fds 13*|3 target_node_type 9|4 target_text 9?"];
      }
    }
    class Xn extends Gn {
      constructor(t) {
        super(), this.commands = [], this.suggestedSandboxMode = Zn.UNSPECIFIED, this.classificationFailed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xn().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xn().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xn().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xn, t, r);
      }
      static $() {
        return ["CommandClassifierResult|1 commands #0*|2 suggested_sandbox_mode #1|3 classification_failed 8", ts, Zn];
      }
    }
    var Zn = (0, u.QT)(a.proto3, Ln, "CommandClassifierResult.SuggestedSandboxMode", [[0, "UNSPECIFIED"], [1, "SANDBOX"], [2, "NO_SANDBOX"], [3, "UNDETERMINED"]], 1);
    class ts extends Gn {
      constructor(t) {
        super(), this.name = "", this.arguments = [], this.subcommandTokens = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ts().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ts().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ts().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ts, t, r);
      }
      static $() {
        return ["CommandClassifierResult.ClassifiedCommand|1 name 9|2 arguments 9*|3 suggested_allowlist_entry 9?|4 subcommand_tokens 9*"];
      }
    }
    class rs extends Gn {
      constructor(t) {
        super(), this.pattern = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rs, t, r);
      }
      static $() {
        return ["ShellOutputNotificationConfig|1 pattern 9|2 reason 9|3 debounce 1?|4 notification_limit 5?"];
      }
    }
    class es extends Gn {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new es().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new es().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new es().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(es, t, r);
      }
      static $() {
        return ["ForceBackgroundShellArgs|1 tool_call_id 9"];
      }
    }
    class ns extends Gn {
      constructor(t) {
        super(), this.status = jn.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ns().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ns().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ns().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ns, t, r);
      }
      static $() {
        return ["ForceBackgroundShellResult|1 status #0|2 shell_result #1?", jn, as];
      }
    }
    class ss extends Gn {
      constructor(t) {
        super(), this.kind = is.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ss().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ss().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ss().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ss, t, r);
      }
      static $() {
        return ["ShellHookApprovalRequirement|1 kind #0|2 reason 9?", is];
      }
    }
    var is = (0, u.QT)(a.proto3, Ln, "ShellHookApprovalRequirement.Kind", [[0, "UNSPECIFIED"], [1, "FORCE_PROMPT"]], 1);
    class os extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.timeout = 0, this.toolCallId = "", this.simpleCommands = [], this.hasInputRedirect = !1, this.hasOutputRedirect = !1, this.isBackground = !1, this.skipApproval = !1, this.timeoutBehavior = zn.UNSPECIFIED, this.closeStdin = !1, this.adminCommandDenylist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new os().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new os().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new os().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(os, t, r);
      }
      static $() {
        return ["ShellArgs|1 command 9|2 working_directory 9|3 timeout 5|4 tool_call_id 9|5 simple_commands 9*|6 has_input_redirect 8|7 has_output_redirect 8|8 parsing_result #0|9 requested_sandbox_policy #1?|10 file_output_threshold_bytes 4?|11 is_background 8|12 skip_approval 8|13 timeout_behavior #2|14 hard_timeout 5?|15 description 9?|16 classifier_result #3?|17 close_stdin 8|18 output_notification #4?|19 smart_mode_approval #5?|20 hook_approval_requirement #6?|21 conversation_id 9?|22 admin_command_denylist 9*|23 request_id 9?|24 secret_scope_id 9?", Hn, Rn, zn, Xn, rs, $n, ss];
      }
    }
    class as extends Gn {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new as().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new as().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new as().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(as, t, r);
      }
      static $() {
        return ["ShellResult|1 success #0 result|2 failure #1 result|3 timeout #2 result|4 rejected #3 result|5 spawn_error #4 result|7 permission_denied #5 result|101 sandbox_policy #6?|102 is_background 8?|103 terminals_folder 9?|104 pid 13?", ys, ws, Js, Ss, qs, Bs, Rn];
      }
    }
    class us extends Gn {
      constructor(t) {
        super(), this.kind = cs.UNSPECIFIED, this.memoryLimitBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new us().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new us().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new us().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(us, t, r);
      }
      static $() {
        return ["ShellOomKill|1 kind #0|2 memory_limit_bytes 4", cs];
      }
    }
    var cs = (0, u.QT)(a.proto3, Ln, "ShellOomKill.Kind", [[0, "UNSPECIFIED"], [1, "COMMAND_KILLED"], [2, "COMMAND_FAILED"], [3, "UNCONFIRMED"]], 1);
    class ls extends Gn {
      constructor(t) {
        super(), this.data = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ls().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ls().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ls().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ls, t, r);
      }
      static $() {
        return ["ShellStreamStdout|1 data 9"];
      }
    }
    class ms extends Gn {
      constructor(t) {
        super(), this.data = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ms().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ms().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ms().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ms, t, r);
      }
      static $() {
        return ["ShellStreamStderr|1 data 9"];
      }
    }
    class ds extends Gn {
      constructor(t) {
        super(), this.code = 0, this.cwd = "", this.aborted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ds().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ds().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ds().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ds, t, r);
      }
      static $() {
        return ["ShellStreamExit|1 code 13|2 cwd 9|3 output_location #0?|4 aborted 8|5 abort_reason #1?|6 local_execution_time_ms 5?|7 oom_kill #2?", Mn, Vn, us];
      }
    }
    class fs extends Gn {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fs, t, r);
      }
      static $() {
        return ["ShellStreamStart|1 sandbox_policy #0?|2 command 9?", Rn];
      }
    }
    class ps extends Gn {
      constructor(t) {
        super(), this.shellId = 0, this.command = "", this.workingDirectory = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ps().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ps().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ps().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ps, t, r);
      }
      static $() {
        return ["ShellStreamBackgrounded|1 shell_id 13|2 command 9|3 working_directory 9|4 pid 13?|5 ms_to_wait 5?|6 reason #0?", Kn];
      }
    }
    class hs extends Gn {
      constructor(t) {
        super(), this.hookAdditionalContexts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hs, t, r);
      }
      static $() {
        return ["ShellStreamHookContext|1 hook_additional_contexts #0*", Fn];
      }
    }
    class gs extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.sandboxPolicyType = "", this.reason = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gs, t, r);
      }
      static $() {
        return ["ShellSandboxUnsupported|1 command 9|2 working_directory 9|3 sandbox_policy_type 9|4 reason 9|5 is_readonly 8"];
      }
    }
    class _s extends Gn {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _s().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _s().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _s().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_s, t, r);
      }
      static $() {
        return ["ShellStream|1 stdout #0 event|2 stderr #1 event|3 exit #2 event|4 start #3 event|5 rejected #4 event|6 permission_denied #5 event|7 backgrounded #6 event|8 hook_context #7 event|9 sandbox_unsupported #8 event", ls, ms, ds, fs, Ss, Bs, ps, hs, gs];
      }
    }
    class ys extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.exitCode = 0, this.signal = "", this.stdout = "", this.stderr = "", this.executionTime = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ys().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ys().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ys().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ys, t, r);
      }
      static $() {
        return ["ShellSuccess|1 command 9|2 working_directory 9|3 exit_code 5|4 signal 9|5 stdout 9|6 stderr 9|7 execution_time 5|8 output_location #0?|9 shell_id 13?|10 interleaved_output 9?|11 pid 13?|12 ms_to_wait 5?|13 local_execution_time_ms 5?|14 background_reason #1?|15 output_head 9?|16 output_tail 9?|17 elided_chars 13?", Mn, Kn];
      }
    }
    class ws extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.exitCode = 0, this.signal = "", this.stdout = "", this.stderr = "", this.executionTime = 0, this.aborted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ws().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ws().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ws().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ws, t, r);
      }
      static $() {
        return ["ShellFailure|1 command 9|2 working_directory 9|3 exit_code 5|4 signal 9|5 stdout 9|6 stderr 9|7 execution_time 5|8 output_location #0?|9 interleaved_output 9?|10 abort_reason #1?|11 aborted 8|12 local_execution_time_ms 5?|13 output_head 9?|14 output_tail 9?|15 elided_chars 13?|16 oom_kill #2?", Mn, Vn, us];
      }
    }
    class Js extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.timeoutMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Js().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Js().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Js().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Js, t, r);
      }
      static $() {
        return ["ShellTimeout|1 command 9|2 working_directory 9|3 timeout_ms 5"];
      }
    }
    class Ss extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.reason = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ss().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ss().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ss().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ss, t, r);
      }
      static $() {
        return ["ShellRejected|1 command 9|2 working_directory 9|3 reason 9|4 is_readonly 8"];
      }
    }
    class Bs extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.error = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bs, t, r);
      }
      static $() {
        return ["ShellPermissionDenied|1 command 9|2 working_directory 9|3 error 9|4 is_readonly 8"];
      }
    }
    class qs extends Gn {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qs().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qs().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qs().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qs, t, r);
      }
      static $() {
        return ["ShellSpawnError|1 command 9|2 working_directory 9|3 error 9"];
      }
    }
    class bs extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }