class Lm extends Yc {
      constructor(t) {
        super(), this.status = Gm.UNSPECIFIED, this.syncPercentage = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lm, t, r);
      }
      static $() {
        return ["GetPRIndexingStatusResponse|1 status #0|2 sync_percentage 2|3 last_indexed_commit 9?|4 last_indexed_generation 13?|5 total_commits 13?|6 indexing_rate 2?|7 last_updated_timestamp 3?|8 index_version 13?", Gm];
      }
    }
    var Gm = (0, u.QT)(a.proto3, Qc, "GetPRIndexingStatusResponse.Status", [[0, "UNSPECIFIED"], [1, "EMPTY"], [2, "SYNCING"], [3, "SYNCED"], [4, "PARTIAL"]], 1);
    class zm extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Km extends zm {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Km().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Km().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Km().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Km, t, r);
      }
      static $() {
        return ["SemSearchToolCall|1 args #0|2 result #1", jm, Vm];
      }
    }
    class jm extends zm {
      constructor(t) {
        super(), this.query = "", this.targetDirectories = [], this.explanation = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jm, t, r);
      }
      static $() {
        return ["SemSearchToolArgs|1 query 9|2 target_directories 9*|3 explanation 9"];
      }
    }
    class Vm extends zm {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vm, t, r);
      }
      static $() {
        return ["SemSearchToolResult|1 success #0 result|2 error #1 result", Hm, Wm];
      }
    }
    class Hm extends zm {
      constructor(t) {
        super(), this.results = "", this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hm, t, r);
      }
      static $() {
        return ["SemSearchToolSuccess|1 results 9|2 code_results #0*", nm];
      }
    }
    class Wm extends zm {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wm, t, r);
      }
      static $() {
        return ["SemSearchToolError|1 error_message 9"];
      }
    }
    class Qm extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Ym extends Qm {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ym().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ym().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ym().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ym, t, r);
      }
      static $() {
        return ["CreatePlanToolCall|1 args #0|2 result #1", Zm, td];
      }
    }
    class Xm extends Qm {
      constructor(t) {
        super(), this.name = "", this.todos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xm, t, r);
      }
      static $() {
        return ["Phase|1 name 9|2 todos #0*", ki];
      }
    }
    class Zm extends Qm {
      constructor(t) {
        super(), this.plan = "", this.todos = [], this.overview = "", this.name = "", this.isProject = !1, this.phases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zm().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zm().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zm().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zm, t, r);
      }
      static $() {
        return ["CreatePlanArgs|1 plan 9|2 todos #0*|3 overview 9|4 name 9|5 is_project 8|6 phases #1*", ki, Xm];
      }
    }
    class td extends Qm {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, this.planUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new td().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new td().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new td().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(td, t, r);
      }
      static $() {
        return ["CreatePlanResult|1 success #0 result|2 error #1 result|3 plan_uri 9", rd, ed];
      }
    }
    class rd extends Qm {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rd, t, r);
      }
      static $() {
        return ["CreatePlanSuccess"];
      }
    }
    class ed extends Qm {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ed().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ed().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ed().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ed, t, r);
      }
      static $() {
        return ["CreatePlanError|1 error 9"];
      }
    }
    class nd extends Qm {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nd, t, r);
      }
      static $() {
        return ["CreatePlanRequestQuery|1 args #0|2 tool_call_id 9", Zm];
      }
    }
    class sd extends Qm {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sd, t, r);
      }
      static $() {
        return ["CreatePlanRequestResponse|1 result #0", td];
      }
    }
    class id extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class od extends id {
      constructor(t) {
        super(), this.searchTerm = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new od().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new od().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new od().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(od, t, r);
      }
      static $() {
        return ["WebSearchArgs|1 search_term 9|2 tool_call_id 9"];
      }
    }
    class ad extends id {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ad().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ad().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ad().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ad, t, r);
      }
      static $() {
        return ["WebSearchResult|1 success #0 result|2 error #1 result|3 rejected #2 result", ud, cd, ld];
      }
    }
    class ud extends id {
      constructor(t) {
        super(), this.references = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ud().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ud().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ud().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ud, t, r);
      }
      static $() {
        return ["WebSearchSuccess|1 references #0*", md];
      }
    }
    class cd extends id {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cd, t, r);
      }
      static $() {
        return ["WebSearchError|1 error 9"];
      }
    }
    class ld extends id {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ld().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ld().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ld().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ld, t, r);
      }
      static $() {
        return ["WebSearchRejected|1 reason 9"];
      }
    }
    class md extends id {
      constructor(t) {
        super(), this.title = "", this.url = "", this.chunk = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new md().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new md().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new md().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(md, t, r);
      }
      static $() {
        return ["WebSearchReference|1 title 9|2 url 9|3 chunk 9"];
      }
    }
    class dd extends id {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dd, t, r);
      }
      static $() {
        return ["WebSearchToolCall|1 args #0|2 result #1", od, ad];
      }
    }
    class fd extends id {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fd, t, r);
      }
      static $() {
        return ["WebSearchRequestQuery|1 args #0", od];
      }
    }
    class pd extends id {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pd, t, r);
      }
      static $() {
        return ["WebSearchRequestResponse|1 approved #0 result|2 rejected #1 result", hd, gd];
      }
    }
    class hd extends id {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hd, t, r);
      }
      static $() {
        return ["WebSearchRequestResponse.Approved"];
      }
    }
    class gd extends id {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gd, t, r);
      }
      static $() {
        return ["WebSearchRequestResponse.Rejected|1 reason 9"];
      }
    }
    class _d extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class yd extends _d {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yd, t, r);
      }
      static $() {
        return ["ListMcpResourcesToolCall|1 args #0|2 result #1", aa, ua];
      }
    }
    class wd extends _d {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wd, t, r);
      }
      static $() {
        return ["ReadMcpResourceToolCall|1 args #0|2 result #1", fa, pa];
      }
    }
    const Jd = "agent.v1.";
    class Sd extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Jd;
      }
    }
    class Bd extends Sd {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bd, t, r);
      }
      static $() {
        return ["ApplyAgentDiffToolCall|1 args #0|2 result #1", qd, bd];
      }
    }
    class qd extends Sd {
      constructor(t) {
        super(), this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qd, t, r);
      }
      static $() {
        return ["ApplyAgentDiffArgs|1 agent_id 9"];
      }
    }
    class bd extends Sd {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bd, t, r);
      }
      static $() {
        return ["ApplyAgentDiffResult|1 success #0 result|2 error #1 result", vd, Id];
      }
    }
    class vd extends Sd {
      constructor(t) {
        super(), this.appliedChanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vd, t, r);
      }
      static $() {
        return ["ApplyAgentDiffSuccess|1 applied_changes #0*", kd];
      }
    }
    class kd extends Sd {
      constructor(t) {
        super(), this.path = "", this.changeType = Pd.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kd, t, r);
      }
      static $() {
        return ["AppliedAgentChange|1 path 9|2 change_type #0|3 before_content 9?|4 after_content 9?|5 error 9?|6 message_for_model 9?", Pd];
      }
    }
    var Pd = (0, u.QT)(a.proto3, Jd, "AppliedAgentChange.ChangeType", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "MODIFIED"], [3, "DELETED"]], 1);
    class Id extends Sd {
      constructor(t) {
        super(), this.error = "", this.appliedChanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Id().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Id().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Id().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Id, t, r);
      }
      static $() {
        return ["ApplyAgentDiffError|1 error 9|2 applied_changes #0*", kd];
      }
    }
    class Td extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class xd extends Td {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xd, t, r);
      }
      static $() {
        return ["AskQuestionToolCall|1 args #0|2 result #1", Ed, Ad];
      }
    }
    class Ed extends Td {
      constructor(t) {
        super(), this.title = "", this.questions = [], this.runAsync = !1, this.asyncOriginalToolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ed().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ed().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ed().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ed, t, r);
      }
      static $() {
        return ["AskQuestionArgs|1 title 9|2 questions #0*|5 run_async 8|6 async_original_tool_call_id 9", Rd];
      }
    }
    class Rd extends Td {
      constructor(t) {
        super(), this.id = "", this.prompt = "", this.options = [], this.allowMultiple = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rd, t, r);
      }
      static $() {
        return ["AskQuestionArgs.Question|1 id 9|2 prompt 9|3 options #0*|4 allow_multiple 8", Cd];
      }
    }
    class Cd extends Td {
      constructor(t) {
        super(), this.id = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cd, t, r);
      }
      static $() {
        return ["AskQuestionArgs.Option|1 id 9|2 label 9"];
      }
    }
    class Ud extends Td {
      constructor(t) {
        super(), this.interactionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ud().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ud().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ud().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ud, t, r);
      }
      static $() {
        return ["AskQuestionAsync|1 interaction_id 9"];
      }
    }
    class Ad extends Td {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ad().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ad().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ad().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ad, t, r);
      }
      static $() {
        return ["AskQuestionResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 async #3 result", Od, Md, $d, Ud];
      }
    }
    class Od extends Td {
      constructor(t) {
        super(), this.answers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Od().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Od().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Od().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Od, t, r);
      }
      static $() {
        return ["AskQuestionSuccess|1 answers #0*", Nd];
      }
    }
    class Nd extends Td {
      constructor(t) {
        super(), this.questionId = "", this.selectedOptionIds = [], this.freeformText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nd, t, r);
      }
      static $() {
        return ["AskQuestionSuccess.Answer|1 question_id 9|2 selected_option_ids 9*|3 freeform_text 9"];
      }
    }
    class Md extends Td {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Md().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Md().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Md().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Md, t, r);
      }
      static $() {
        return ["AskQuestionError|1 error_message 9"];
      }
    }
    class $d extends Td {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $d().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $d().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $d().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($d, t, r);
      }
      static $() {
        return ["AskQuestionRejected|1 reason 9"];
      }
    }
    class Dd extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Fd extends Dd {
      constructor(t) {
        super(), this.url = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fd, t, r);
      }
      static $() {
        return ["FetchArgs|1 url 9|2 tool_call_id 9"];
      }
    }
    class Ld extends Dd {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ld().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ld().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ld().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ld, t, r);
      }
      static $() {
        return ["FetchResult|1 success #0 result|2 error #1 result", Gd, zd];
      }
    }
    class Gd extends Dd {
      constructor(t) {
        super(), this.url = "", this.content = "", this.statusCode = 0, this.contentType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gd, t, r);
      }
      static $() {
        return ["FetchSuccess|1 url 9|2 content 9|3 status_code 5|4 content_type 9"];
      }
    }
    class zd extends Dd {
      constructor(t) {
        super(), this.url = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zd, t, r);
      }
      static $() {
        return ["FetchError|1 url 9|2 error 9"];
      }
    }
    class Kd extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class jd extends Kd {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jd, t, r);
      }
      static $() {
        return ["FetchToolCall|1 args #0|2 result #1", Fd, Ld];
      }
    }
    class Vd extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Hd extends Vd {
      constructor(t) {
        super(), this.targetModeId = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hd, t, r);
      }
      static $() {
        return ["SwitchModeArgs|1 target_mode_id 9|2 explanation 9?|3 tool_call_id 9"];
      }
    }
    class Wd extends Vd {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wd, t, r);
      }
      static $() {
        return ["SwitchModeResult|1 success #0 result|2 error #1 result|3 rejected #2 result", Qd, Yd, Xd];
      }
    }
    class Qd extends Vd {
      constructor(t) {
        super(), this.fromModeId = "", this.toModeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qd, t, r);
      }
      static $() {
        return ["SwitchModeSuccess|1 from_mode_id 9|2 to_mode_id 9"];
      }
    }
    class Yd extends Vd {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yd, t, r);
      }
      static $() {
        return ["SwitchModeError|1 error 9"];
      }
    }
    class Xd extends Vd {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xd, t, r);
      }
      static $() {
        return ["SwitchModeRejected|1 reason 9"];
      }
    }
    class Zd extends Vd {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zd().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zd().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zd().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zd, t, r);
      }
      static $() {
        return ["SwitchModeToolCall|1 args #0|2 result #1", Hd, Wd];
      }
    }
    class tf extends Vd {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tf, t, r);
      }
      static $() {
        return ["SwitchModeRequestQuery|1 args #0", Hd];
      }
    }
    class rf extends Vd {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rf, t, r);
      }
      static $() {
        return ["SwitchModeRequestResponse|1 approved #0 result|2 rejected #1 result", ef, nf];
      }
    }
    class ef extends Vd {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ef().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ef().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ef().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ef, t, r);
      }
      static $() {
        return ["SwitchModeRequestResponse.Approved"];
      }
    }
    class nf extends Vd {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nf().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nf().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nf().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nf, t, r);
      }
      static $() {
        return ["SwitchModeRequestResponse.Rejected|1 reason 9"];
      }
    }
    class sf extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class of extends sf {
      constructor(t) {
        super(), this.description = "", this.referenceImagePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new of().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new of().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new of().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(of, t, r);
      }
      static $() {
        return ["GenerateImageArgs|1 description 9|2 file_path 9?|5 reference_image_paths 9*|6 aspect_ratio 9?"];
      }
    }