class Lh extends Oh {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lh, t, r);
      }
      static $() {
        return ["AwaitResult|1 complete #0 result|2 still_running #1 result|3 error #2 result|4 success #3 result", Mh, $h, Dh, Fh];
      }
    }
    class Gh extends Oh {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gh, t, r);
      }
      static $() {
        return ["AwaitToolCall|1 args #0|2 result #1", Nh, Lh];
      }
    }
    class zh extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Kh extends zh {
      constructor(t) {
        super(), this.filePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kh, t, r);
      }
      static $() {
        return ["BlameByFilePathArgs|1 file_path 9|2 start_line 5?|3 end_line 5?"];
      }
    }
    class jh extends zh {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jh, t, r);
      }
      static $() {
        return ["BlameByFilePathSuccess|1 content 9"];
      }
    }
    class Vh extends zh {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vh, t, r);
      }
      static $() {
        return ["BlameByFilePathError|1 error_message 9"];
      }
    }
    class Hh extends zh {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hh, t, r);
      }
      static $() {
        return ["BlameByFilePathResult|1 success #0 result|2 error #1 result", jh, Vh];
      }
    }
    class Wh extends zh {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wh, t, r);
      }
      static $() {
        return ["BlameByFilePathToolCall|1 args #0|2 result #1", Kh, Hh];
      }
    }
    class Qh extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Yh extends Qh {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yh, t, r);
      }
      static $() {
        return ["GetMcpToolsArgs|1 server 9?|2 tool_name 9?|3 pattern 9?|4 tool_call_id 9"];
      }
    }
    class Xh extends Qh {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xh, t, r);
      }
      static $() {
        return ["GetMcpToolsAgentResult|1 success #0 result|2 error #1 result", Zh, tg];
      }
    }
    class Zh extends Qh {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zh, t, r);
      }
      static $() {
        return ["GetMcpToolsSuccess|1 content 9|2 output_file_path 9?"];
      }
    }
    class tg extends Qh {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tg, t, r);
      }
      static $() {
        return ["GetMcpToolsError|1 error 9"];
      }
    }
    class rg extends Qh {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rg, t, r);
      }
      static $() {
        return ["GetMcpToolsToolCall|1 args #0|2 result #1", Yh, Xh];
      }
    }
    class eg extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class ng extends eg {
      constructor(t) {
        super(), this.title = "", this.file = "", this.startLine = 0, this.endLine = 0, this.description = "", this.severity = "", this.category = "", this.rationale = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ng().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ng().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ng().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ng, t, r);
      }
      static $() {
        return ["ReportBugArgs|1 title 9|2 file 9|3 start_line 5|4 end_line 5|5 description 9|6 severity 9|7 category 9|8 rationale 9"];
      }
    }
    class sg extends eg {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sg, t, r);
      }
      static $() {
        return ["ReportBugSuccess|1 output 9"];
      }
    }
    class ig extends eg {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ig().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ig().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ig().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ig, t, r);
      }
      static $() {
        return ["ReportBugError|1 error_message 9"];
      }
    }
    class og extends eg {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new og().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new og().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new og().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(og, t, r);
      }
      static $() {
        return ["ReportBugResult|1 success #0 result|2 error #1 result", sg, ig];
      }
    }
    class ag extends eg {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ag().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ag().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ag().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ag, t, r);
      }
      static $() {
        return ["ReportBugToolCall|1 args #0|2 result #1", ng, og];
      }
    }
    class ug extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class cg extends ug {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cg, t, r);
      }
      static $() {
        return ["CommunicateUpdateArgs|1 current_step 9?|3 final_summary 9?|4 completed_subtitle 9?"];
      }
    }
    class lg extends ug {
      constructor(t) {
        super(), this.currentStep = "", this.messageIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lg, t, r);
      }
      static $() {
        return ["CommunicateUpdateSuccess|1 current_step 9|3 message_index 13"];
      }
    }
    class mg extends ug {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mg, t, r);
      }
      static $() {
        return ["CommunicateUpdateError|1 error 9"];
      }
    }
    class dg extends ug {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dg, t, r);
      }
      static $() {
        return ["CommunicateUpdateResult|1 success #0 result|2 error #1 result", lg, mg];
      }
    }
    class fg extends ug {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fg, t, r);
      }
      static $() {
        return ["CommunicateUpdateToolCall|1 args #0|2 result #1", cg, dg];
      }
    }
    class pg extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class hg extends pg {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hg, t, r);
      }
      static $() {
        return ["SendFinalSummaryArgs|1 final_summary 9?"];
      }
    }
    class gg extends pg {
      constructor(t) {
        super(), this.finalSummary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gg, t, r);
      }
      static $() {
        return ["SendFinalSummarySuccess|1 final_summary 9"];
      }
    }
    class _g extends pg {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _g().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _g().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _g().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_g, t, r);
      }
      static $() {
        return ["SendFinalSummaryError|1 error 9"];
      }
    }
    class yg extends pg {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yg, t, r);
      }
      static $() {
        return ["SendFinalSummaryResult|1 success #0 result|2 error #1 result", gg, _g];
      }
    }
    class wg extends pg {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wg, t, r);
      }
      static $() {
        return ["SendFinalSummaryToolCall|1 args #0|2 result #1", hg, yg];
      }
    }
    const Jg = "agent.v1.";
    class Sg extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Jg;
      }
    }
    var Bg = (0, u.QT)(a.proto3, Jg, "ReplaceEnvMode", [[0, "UNSPECIFIED"], [1, "CUSTOM"], [2, "CLEAN_SLATE"], [3, "DEFAULT"]], 1);
    class qg extends Sg {
      constructor(t) {
        super(), this.repoUrl = "", this.ref = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qg, t, r);
      }
      static $() {
        return ["RepoCheckoutRefOverride|1 repo_url 9|2 ref 9"];
      }
    }
    class bg extends Sg {
      constructor(t) {
        super(), this.installScript = "", this.dockerfileContents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bg, t, r);
      }
      static $() {
        return ["ReplaceEnvConfig|1 install_script 9|2 dockerfile_contents 9"];
      }
    }
    class vg extends Sg {
      constructor(t) {
        super(), this.mode = Bg.UNSPECIFIED, this.checkoutRefOverrides = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vg, t, r);
      }
      static $() {
        return ["ReplaceEnvArgs|1 config #0|2 mode #1|3 checkout_ref_overrides #2*", bg, Bg, qg];
      }
    }
    class kg extends Sg {
      constructor(t) {
        super(), this.setupLogs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kg, t, r);
      }
      static $() {
        return ["ReplaceEnvSuccess|1 setup_logs 9"];
      }
    }
    class Pg extends Sg {
      constructor(t) {
        super(), this.errorMessage = "", this.setupLogs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pg, t, r);
      }
      static $() {
        return ["ReplaceEnvFailure|1 error_message 9|2 setup_logs 9"];
      }
    }
    class Ig extends Sg {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ig().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ig().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ig().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ig, t, r);
      }
      static $() {
        return ["ReplaceEnvResult|1 success #0 result|2 failure #1 result", kg, Pg];
      }
    }
    class Tg extends Sg {
      constructor(t) {
        super(), this.associatedPodKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tg, t, r);
      }
      static $() {
        return ["ReplaceEnvToolCall|1 args #0|2 result #1|3 associated_pod_key 9", vg, Ig];
      }
    }
    class xg extends Sg {
      constructor(t) {
        super(), this.associatedPodKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xg, t, r);
      }
      static $() {
        return ["ReplaceEnvToolCallDelta|1 associated_pod_key 9"];
      }
    }
    class Eg extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Rg extends Eg {
      constructor(t) {
        super(), this.toolCallId = "", this.prUrl = "", this.addLabels = [], this.removeLabels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rg, t, r);
      }
      static $() {
        return ["EditPrLabelsArgs|1 tool_call_id 9|2 pr_url 9|4 add_labels 9*|5 remove_labels 9*"];
      }
    }
    class Cg extends Eg {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cg, t, r);
      }
      static $() {
        return ["EditPrLabelsResult|1 success #0 result|2 error #1 result", Ug, Ag];
      }
    }
    class Ug extends Eg {
      constructor(t) {
        super(), this.prUrl = "", this.prNumber = 0, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ug().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ug().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ug().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ug, t, r);
      }
      static $() {
        return ["EditPrLabelsSuccess|1 pr_url 9|2 pr_number 5|3 message 9"];
      }
    }
    class Ag extends Eg {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ag().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ag().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ag().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ag, t, r);
      }
      static $() {
        return ["EditPrLabelsError|1 error 9"];
      }
    }
    class Og extends Eg {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Og().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Og().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Og().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Og, t, r);
      }
      static $() {
        return ["EditPrLabelsToolCall|1 args #0|2 result #1", Rg, Cg];
      }
    }
    class Ng extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Mg extends Ng {
      constructor(t) {
        super(), this.checkName = "", this.tldr = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mg, t, r);
      }
      static $() {
        return ["RecordCiInvestigationFinding|1 check_name 9|2 details_url 9?|3 tldr 9|4 root_cause 9?|5 failing_signal 9?|6 suggested_next_step 9?|7 diff_relation 9?|8 diff_relation_evidence 9?|9 flake_assessment 9?|10 flake_evidence 9?|11 rerun_available 8?|12 rerun_evidence 9?|13 recommended_action 9?|14 recommended_action_evidence 9?|15 confidence 9?"];
      }
    }
    class $g extends Ng {
      constructor(t) {
        super(), this.summary = "", this.themes = [], this.checkKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $g().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $g().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $g().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($g, t, r);
      }
      static $() {
        return ["RecordCiInvestigationOverall|1 summary 9|2 themes 9*|3 recommended_action 9?|4 recommended_action_evidence 9?|5 check_keys 9*"];
      }
    }
    class Dg extends Ng {
      constructor(t) {
        super(), this.findings = [], this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dg, t, r);
      }
      static $() {
        return ["RecordCiInvestigationFindingsArgs|1 findings #0*|2 overall #1?|3 tool_call_id 9", Mg, $g];
      }
    }
    class Fg extends Ng {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fg, t, r);
      }
      static $() {
        return ["RecordCiInvestigationFindingsSuccess|1 message 9"];
      }
    }
    class Lg extends Ng {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lg, t, r);
      }
      static $() {
        return ["RecordCiInvestigationFindingsError|1 error 9"];
      }
    }
    class Gg extends Ng {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gg, t, r);
      }
      static $() {
        return ["RecordCiInvestigationFindingsResult|1 success #0 result|2 error #1 result", Fg, Lg];
      }
    }
    class zg extends Ng {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zg, t, r);
      }
      static $() {
        return ["RecordCiInvestigationFindingsToolCall|1 args #0|2 result #1", Dg, Gg];
      }
    }
    class Kg extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class jg extends Kg {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jg, t, r);
      }
      static $() {
        return ["SendMessageText|1 content 9"];
      }
    }
    class Vg extends Kg {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vg, t, r);
      }
      static $() {
        return ["SendMessageAttachment|1 url 9|2 alt 9?"];
      }
    }
    class Hg extends Kg {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hg, t, r);
      }
      static $() {
        return ["SendMessageArgs|1 text #0 message|2 attachment #1 message|3 reply_to 9?", jg, Vg];
      }
    }
    class Wg extends Kg {
      constructor(t) {
        super(), this.timestamp = a.protoInt64.zero, this.messageId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wg, t, r);
      }
      static $() {
        return ["SendMessageSuccess|1 timestamp 4|2 message_id 9"];
      }
    }
    class Qg extends Kg {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qg, t, r);
      }
      static $() {
        return ["SendMessageError|1 error 9"];
      }
    }
    class Yg extends Kg {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yg, t, r);
      }
      static $() {
        return ["SendMessageResult|1 success #0 result|2 error #1 result", Wg, Qg];
      }
    }
    class Xg extends Kg {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xg().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xg().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xg().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xg, t, r);
      }
      static $() {
        return ["SendMessageToolCall|1 args #0|2 result #1", Hg, Yg];
      }
    }
    class Zg extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class t_ extends Zg {
      constructor(t) {
        super(), this.bcIds = [], this.sources = [], this.statuses = [], this.includeTeamWide = !1, this.includeArchived = !1, this.includeTranscript = !1, this.activeSince = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t_, t, r);
      }
      static $() {
        return ["FetchCloudAgentDataArgs|4 bc_ids 9*|6 sources 9*|7 statuses 9*|8 include_team_wide 8|9 include_archived 8|10 limit 5?|12 include_transcript 8|13 active_since 9"];
      }
    }
    class r_ extends Zg {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r_, t, r);
      }
      static $() {
        return ["FetchCloudAgentDataResult|1 success #0 result|2 error #1 result", e_, n_];
      }
    }
    class e_ extends Zg {
      constructor(t) {
        super(), this.summary = "", this.agentCount = 0, this.writtenPaths = [], this.unavailableBcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e_, t, r);
      }
      static $() {
        return ["FetchCloudAgentDataSuccess|1 summary 9|2 agent_count 5|3 written_paths 9*|4 unavailable_bc_ids 9*"];
      }
    }
    class n_ extends Zg {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n_, t, r);
      }
      static $() {
        return ["FetchCloudAgentDataError|1 error 9"];
      }
    }