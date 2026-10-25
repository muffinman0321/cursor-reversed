class bk extends _k {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bk, t, r);
      }
      static $() {
        return ["SmartModeClassifierResult|1 success #0 result|2 error #1 result", vk, Pk];
      }
    }
    class vk extends _k {
      constructor(t) {
        super(), this.decision = yk.UNSPECIFIED, this.appliedRules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vk, t, r);
      }
      static $() {
        return ["SmartModeClassifierSuccess|1 decision #0|2 block_reason 9?|3 proposed_allow_rule 9?|4 applied_rules #1*|5 proposed_allow_rule_replaces 9?", yk, kk];
      }
    }
    class kk extends _k {
      constructor(t) {
        super(), this.effect = wk.UNSPECIFIED, this.text = "", this.source = Jk.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kk, t, r);
      }
      static $() {
        return ["SmartModeClassifierAppliedRule|1 effect #0|2 text 9|3 source #1", wk, Jk];
      }
    }
    class Pk extends _k {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pk, t, r);
      }
      static $() {
        return ["SmartModeClassifierError|1 error 9"];
      }
    }
    class Ik extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Tk extends Ik {
      constructor(t) {
        super(), this.path = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tk, t, r);
      }
      static $() {
        return ["CanvasDiagnosticsArgs|1 path 9|2 tool_call_id 9"];
      }
    }
    class xk extends Ik {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xk, t, r);
      }
      static $() {
        return ["CanvasDiagnosticsResult|1 success #0 result|2 error #1 result|3 canvas_id 9?|4 title 9?|5 save_state 9?|6 save_detail 9?", Ek, Rk];
      }
    }
    class Ek extends Ik {
      constructor(t) {
        super(), this.path = "", this.diagnostics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ek().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ek().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ek().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ek, t, r);
      }
      static $() {
        return ["CanvasDiagnosticsSuccess|1 path 9|2 diagnostics #0*", po];
      }
    }
    class Rk extends Ik {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rk, t, r);
      }
      static $() {
        return ["CanvasDiagnosticsError|1 path 9|2 error 9"];
      }
    }
    class Ck extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Uk extends Ck {
      constructor(t) {
        super(), this.command = "", this.workingDirectory = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uk, t, r);
      }
      static $() {
        return ["ShellAllowlistPrecheckArgs|1 command 9|2 working_directory 9|3 parsing_result #0|4 classifier_result #1?|5 tool_call_id 9?", Hn, Xn];
      }
    }
    class Ak extends Ck {
      constructor(t) {
        super(), this.allowlisted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ak().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ak().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ak().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ak, t, r);
      }
      static $() {
        return ["ShellAllowlistPrecheckResult|1 allowlisted 8"];
      }
    }
    class Ok extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Nk extends Ok {
      constructor(t) {
        super(), this.providerIdentifier = "", this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nk, t, r);
      }
      static $() {
        return ["McpAllowlistPrecheckArgs|1 provider_identifier 9|2 tool_name 9|3 tool_call_id 9?|4 annotations_json 9?"];
      }
    }
    class Mk extends Ok {
      constructor(t) {
        super(), this.allowlisted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mk, t, r);
      }
      static $() {
        return ["McpAllowlistPrecheckResult|1 allowlisted 8"];
      }
    }
    class $k extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Dk extends $k {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dk, t, r);
      }
      static $() {
        return ["WebFetchAllowlistPrecheckArgs|1 url 9|2 tool_call_id 9?"];
      }
    }
    class Fk extends $k {
      constructor(t) {
        super(), this.allowlisted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fk, t, r);
      }
      static $() {
        return ["WebFetchAllowlistPrecheckResult|1 allowlisted 8"];
      }
    }
    class Lk extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Gk extends Lk {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gk, t, r);
      }
      static $() {
        return ["PiReadExecArgs|1 path 9|2 offset 5?|3 limit 5?"];
      }
    }
    class zk extends Lk {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zk, t, r);
      }
      static $() {
        return ["PiReadExecResult|1 success #0 result|2 error #1 result", Kk, jk];
      }
    }
    class Kk extends Lk {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kk, t, r);
      }
      static $() {
        return ["PiReadExecSuccess|1 output 9|2 truncation #0?", d_];
      }
    }
    class jk extends Lk {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jk, t, r);
      }
      static $() {
        return ["PiReadExecError|1 error 9"];
      }
    }
    class Vk extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Hk extends Vk {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hk, t, r);
      }
      static $() {
        return ["PiBashExecArgs|1 command 9|2 timeout 1?"];
      }
    }
    class Wk extends Vk {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wk, t, r);
      }
      static $() {
        return ["PiBashExecResult|1 success #0 result|2 error #1 result", Qk, Yk];
      }
    }
    class Qk extends Vk {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qk, t, r);
      }
      static $() {
        return ["PiBashExecSuccess|1 output 9|2 truncation #0?|3 full_output_path 9?", d_];
      }
    }
    class Yk extends Vk {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yk, t, r);
      }
      static $() {
        return ["PiBashExecError|1 error 9|2 truncation #0?|3 full_output_path 9?", d_];
      }
    }
    class Xk extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Zk extends Xk {
      constructor(t) {
        super(), this.path = "", this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zk, t, r);
      }
      static $() {
        return ["PiEditExecArgs|1 path 9|2 edits #0*", k_];
      }
    }
    class tP extends Xk {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tP, t, r);
      }
      static $() {
        return ["PiEditExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", rP, eP, nP];
      }
    }
    class rP extends Xk {
      constructor(t) {
        super(), this.output = "", this.diff = "", this.patch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rP, t, r);
      }
      static $() {
        return ["PiEditExecSuccess|1 output 9|2 diff 9|3 patch 9|4 first_changed_line 13?"];
      }
    }
    class eP extends Xk {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eP, t, r);
      }
      static $() {
        return ["PiEditExecError|1 error 9"];
      }
    }
    class nP extends Xk {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nP, t, r);
      }
      static $() {
        return ["PiEditExecRejected|1 reason 9"];
      }
    }
    class sP extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class iP extends sP {
      constructor(t) {
        super(), this.path = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iP, t, r);
      }
      static $() {
        return ["PiWriteExecArgs|1 path 9|2 content 9"];
      }
    }
    class oP extends sP {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oP, t, r);
      }
      static $() {
        return ["PiWriteExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", aP, uP, cP];
      }
    }
    class aP extends sP {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aP, t, r);
      }
      static $() {
        return ["PiWriteExecSuccess|1 output 9"];
      }
    }
    class uP extends sP {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uP, t, r);
      }
      static $() {
        return ["PiWriteExecError|1 error 9"];
      }
    }
    class cP extends sP {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cP, t, r);
      }
      static $() {
        return ["PiWriteExecRejected|1 reason 9"];
      }
    }
    class lP extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class mP extends lP {
      constructor(t) {
        super(), this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mP, t, r);
      }
      static $() {
        return ["PiGrepExecArgs|1 pattern 9|2 path 9?|3 glob 9?|4 ignore_case 8?|5 literal 8?|6 context 5?|7 limit 5?"];
      }
    }
    class dP extends lP {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dP, t, r);
      }
      static $() {
        return ["PiGrepExecResult|1 success #0 result|2 error #1 result", fP, pP];
      }
    }
    class fP extends lP {
      constructor(t) {
        super(), this.output = "", this.linesTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fP, t, r);
      }
      static $() {
        return ["PiGrepExecSuccess|1 output 9|2 truncation #0?|3 match_limit_reached 13?|4 lines_truncated 8", d_];
      }
    }
    class pP extends lP {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pP, t, r);
      }
      static $() {
        return ["PiGrepExecError|1 error 9"];
      }
    }
    class hP extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class gP extends hP {
      constructor(t) {
        super(), this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gP, t, r);
      }
      static $() {
        return ["PiFindExecArgs|1 pattern 9|2 path 9?|3 limit 5?"];
      }
    }
    class _P extends hP {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _P().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _P().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _P().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_P, t, r);
      }
      static $() {
        return ["PiFindExecResult|1 success #0 result|2 error #1 result", yP, wP];
      }
    }
    class yP extends hP {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yP, t, r);
      }
      static $() {
        return ["PiFindExecSuccess|1 output 9|2 truncation #0?|3 result_limit_reached 13?", d_];
      }
    }
    class wP extends hP {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wP, t, r);
      }
      static $() {
        return ["PiFindExecError|1 error 9"];
      }
    }
    class JP extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class SP extends JP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SP, t, r);
      }
      static $() {
        return ["PiLsExecArgs|1 path 9?|2 limit 5?"];
      }
    }
    class BP extends JP {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BP, t, r);
      }
      static $() {
        return ["PiLsExecResult|1 success #0 result|2 error #1 result", qP, bP];
      }
    }
    class qP extends JP {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qP, t, r);
      }
      static $() {
        return ["PiLsExecSuccess|1 output 9|2 truncation #0?|3 entry_limit_reached 13?", d_];
      }
    }
    class bP extends JP {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bP, t, r);
      }
      static $() {
        return ["PiLsExecError|1 error 9"];
      }
    }
    class vP extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class kP extends vP {
      constructor(t) {
        super(), this.journalEpoch = "", this.seq = a.protoInt64.zero, this.lastEventId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kP, t, r);
      }
      static $() {
        return ["AgentStoreConflictCursor|1 journal_epoch 9|2 seq 4|3 last_event_id 9"];
      }
    }
    class PP extends vP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PP, t, r);
      }
      static $() {
        return ["AgentStoreConflictArgs|1 cursor #0?|2 advance 8?|3 include_quota_notices 8?", kP];
      }
    }
    class IP extends vP {
      constructor(t) {
        super(), this.v = 0, this.eventId = "", this.journalEpoch = "", this.seq = a.protoInt64.zero, this.tsMs = a.protoInt64.zero, this.kind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IP, t, r);
      }
      static $() {
        return ["AgentStoreConflictEvent|1 v 13|2 event_id 9|3 journal_epoch 9|4 seq 4|5 ts_ms 4|6 kind 9|7 store_id 9?|8 original_rel_path 9?|9 conflict_rel_path 9?|10 original_abs_path 9?|11 conflict_abs_path 9?|12 preserved_bytes 4?|13 scope_kind 9?|14 limit_bytes 4?|15 usage_bytes 4?"];
      }
    }
    class TP extends vP {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TP, t, r);
      }
      static $() {
        return ["AgentStoreConflictResult|1 success #0 result|2 error #1 result", xP, EP];
      }
    }
    class xP extends vP {
      constructor(t) {
        super(), this.events = [], this.gap = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xP, t, r);
      }
      static $() {
        return ["AgentStoreConflictSuccess|1 events #0*|2 next_cursor #1|3 gap 8", IP, kP];
      }
    }
    class EP extends vP {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EP, t, r);
      }
      static $() {
        return ["AgentStoreConflictError|1 error 9"];
      }
    }
    class RP extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class CP extends RP {
      constructor(t) {
        super(), this.trigger = "", this.contextUsagePercent = 0, this.contextTokens = a.protoInt64.zero, this.contextWindowSize = a.protoInt64.zero, this.messageCount = 0, this.messagesToCompact = 0, this.isFirstCompaction = !1, this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CP, t, r);
      }
      static $() {
        return ["PreCompactRequestQuery|1 trigger 9|2 context_usage_percent 1|3 context_tokens 3|4 context_window_size 3|5 message_count 5|6 messages_to_compact 5|7 is_first_compaction 8|8 conversation_id 9?|9 generation_id 9?|10 model 9?|11 model_id 9?|12 model_params #0*", MB];
      }
    }
    class UP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UP, t, r);
      }
      static $() {
        return ["PreCompactRequestResponse|1 user_message 9?"];
      }
    }
    class AP extends RP {
      constructor(t) {
        super(), this.subagentId = "", this.subagentType = "", this.task = "", this.parentConversationId = "", this.isParallelWorker = !1, this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AP, t, r);
      }
      static $() {
        return ["SubagentStartRequestQuery|1 subagent_id 9|2 subagent_type 9|3 task 9|4 parent_conversation_id 9|5 tool_call_id 9?|6 subagent_model 9?|7 is_parallel_worker 8|8 git_branch 9?|9 conversation_id 9?|10 generation_id 9?|11 model 9?|12 model_id 9?|13 model_params #0*", MB];
      }
    }
    class OP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OP, t, r);
      }
      static $() {
        return ["SubagentStartRequestResponse|1 permission 9?|2 user_message 9?|3 additional_context 9?"];
      }
    }
    class NP extends RP {
      constructor(t) {
        super(), this.subagentId = "", this.subagentType = "", this.status = "", this.durationMs = a.protoInt64.zero, this.parentConversationId = "", this.messageCount = 0, this.toolCallCount = 0, this.modifiedFiles = [], this.loopCount = 0, this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NP, t, r);
      }
      static $() {
        return ["SubagentStopRequestQuery|1 subagent_id 9|2 subagent_type 9|3 status 9|4 duration_ms 3|5 summary 9?|6 parent_conversation_id 9|7 message_count 5|8 tool_call_count 5|9 error_message 9?|10 modified_files 9*|11 git_branch 9?|12 conversation_id 9?|13 generation_id 9?|14 model 9?|15 loop_count 5|16 task 9?|17 description 9?|18 model_id 9?|19 model_params #0*|20 child_conversation_id 9?", MB];
      }
    }
    class MP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MP, t, r);
      }
      static $() {
        return ["SubagentStopRequestResponse|1 followup_message 9?|2 additional_context 9?"];
      }
    }