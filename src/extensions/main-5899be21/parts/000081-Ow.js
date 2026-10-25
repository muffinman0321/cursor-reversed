class Ow extends zy {
      constructor(t) {
        super(), this.created = [], this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ow().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ow().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ow().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ow, t, r);
      }
      static $() {
        return ["CreateTrackedTasksSuccess|1 created #0*|2 message 9", Aw];
      }
    }
    class Nw extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nw, t, r);
      }
      static $() {
        return ["CreateTrackedTasksError|1 error 9"];
      }
    }
    class Mw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mw, t, r);
      }
      static $() {
        return ["CreateTrackedTasksResult|1 success #0 result|2 error #1 result", Ow, Nw];
      }
    }
    class $w extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $w().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $w().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $w().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($w, t, r);
      }
      static $() {
        return ["CreateTrackedTasksToolCall|1 args #0|2 result #1", Uw, Mw];
      }
    }
    class Dw extends zy {
      constructor(t) {
        super(), this.anchor = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dw, t, r);
      }
      static $() {
        return ["TrackedTaskPosition|1 before_key 9 anchor|2 after_key 9 anchor"];
      }
    }
    class Fw extends zy {
      constructor(t) {
        super(), this.key = "", this.addLinks = [], this.removeLinks = [], this.version = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fw, t, r);
      }
      static $() {
        return ["TrackedTaskUpdate|1 key 9|2 title 9?|3 status 9?|4 owner 9?|5 parent 9?|6 position #0?|7 add_links #1*|8 remove_links #1*|9 version 4", Dw, Bw];
      }
    }
    class Lw extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.updates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lw, t, r);
      }
      static $() {
        return ["UpdateTrackedTasksArgs|1 tool_call_id 9|2 updates #0*", Fw];
      }
    }
    class Gw extends zy {
      constructor(t) {
        super(), this.key = "", this.field = "", this.currentValue = "", this.changedBy = "", this.changedAtMs = a.protoInt64.zero, this.currentVersion = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gw, t, r);
      }
      static $() {
        return ["TrackedTaskConflict|1 key 9|2 field 9|3 current_value 9|4 changed_by 9|5 changed_at_ms 4|6 current_version 4"];
      }
    }
    class zw extends zy {
      constructor(t) {
        super(), this.key = "", this.version = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zw, t, r);
      }
      static $() {
        return ["TrackedTaskUpdated|1 key 9|2 version 4"];
      }
    }
    class Kw extends zy {
      constructor(t) {
        super(), this.updated = [], this.conflicts = [], this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kw, t, r);
      }
      static $() {
        return ["UpdateTrackedTasksSuccess|1 updated #0*|2 conflicts #1*|3 message 9", zw, Gw];
      }
    }
    class jw extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jw, t, r);
      }
      static $() {
        return ["UpdateTrackedTasksError|1 error 9"];
      }
    }
    class Vw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vw, t, r);
      }
      static $() {
        return ["UpdateTrackedTasksResult|1 success #0 result|2 error #1 result", Kw, jw];
      }
    }
    class Hw extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hw, t, r);
      }
      static $() {
        return ["UpdateTrackedTasksToolCall|1 args #0|2 result #1", Lw, Vw];
      }
    }
    class Ww extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.keys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ww().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ww().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ww().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ww, t, r);
      }
      static $() {
        return ["DeleteTrackedTasksArgs|1 tool_call_id 9|2 keys 9*"];
      }
    }
    class Qw extends zy {
      constructor(t) {
        super(), this.deletedKeys = [], this.unparentedKeys = [], this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qw, t, r);
      }
      static $() {
        return ["DeleteTrackedTasksSuccess|1 deleted_keys 9*|2 unparented_keys 9*|3 message 9"];
      }
    }
    class Yw extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yw, t, r);
      }
      static $() {
        return ["DeleteTrackedTasksError|1 error 9"];
      }
    }
    class Xw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xw, t, r);
      }
      static $() {
        return ["DeleteTrackedTasksResult|1 success #0 result|2 error #1 result", Qw, Yw];
      }
    }
    class Zw extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zw, t, r);
      }
      static $() {
        return ["DeleteTrackedTasksToolCall|1 args #0|2 result #1", Ww, Xw];
      }
    }
    class tJ extends zy {
      constructor(t) {
        super(), this.label = "", this.category = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tJ, t, r);
      }
      static $() {
        return ["TrackedTaskStatusInput|1 id 9?|2 label 9|3 icon 9?|4 category 9"];
      }
    }
    class rJ extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.statuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rJ, t, r);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesArgs|1 tool_call_id 9|2 statuses #0*", tJ];
      }
    }
    class eJ extends zy {
      constructor(t) {
        super(), this.statuses = [], this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eJ, t, r);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesSuccess|1 statuses #0*|2 message 9", kw];
      }
    }
    class nJ extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nJ, t, r);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesError|1 error 9"];
      }
    }
    class sJ extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sJ, t, r);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesResult|1 success #0 result|2 error #1 result", eJ, nJ];
      }
    }
    class iJ extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iJ, t, r);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesToolCall|1 args #0|2 result #1", rJ, sJ];
      }
    }
    const oJ = "agent.v1.";
    class aJ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return oJ;
      }
    }
    var uJ = (0, u.QT)(a.proto3, oJ, "WriteCanvasFailReason", [[0, "UNSPECIFIED"], [1, "TYPECHECK_FAILED"], [2, "COMPILE_FAILED"], [3, "TOO_LARGE"], [4, "UNAVAILABLE"], [5, "NOT_FOUND"], [6, "REFUSED"]], 1),
      cJ = (0, u.QT)(a.proto3, oJ, "ReadCanvasFailReason", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "UNAVAILABLE"], [3, "REFUSED"], [4, "INVALID_REFERENCE"]], 1);
    class lJ extends aJ {
      constructor(t) {
        super(), this.line = 0, this.character = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lJ, t, r);
      }
      static $() {
        return ["CloudCanvasToolDiagnosticPosition|1 line 5|2 character 5"];
      }
    }
    class mJ extends aJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mJ, t, r);
      }
      static $() {
        return ["CloudCanvasToolDiagnosticRange|1 start #0|2 end #0", lJ];
      }
    }
    class dJ extends aJ {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dJ, t, r);
      }
      static $() {
        return ["CloudCanvasToolDiagnostic|1 message 9|2 code 9?|3 severity 5?|4 range #0?", mJ];
      }
    }
    class fJ extends aJ {
      constructor(t) {
        super(), this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fJ, t, r);
      }
      static $() {
        return ["WriteCanvasArgs|1 contents 9|2 canvas_id 9?|3 title 9?"];
      }
    }
    class pJ extends aJ {
      constructor(t) {
        super(), this.canvasId = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pJ, t, r);
      }
      static $() {
        return ["WriteCanvasSuccess|1 canvas_id 9|2 title 9?|3 url 9"];
      }
    }
    class hJ extends aJ {
      constructor(t) {
        super(), this.reason = uJ.UNSPECIFIED, this.diagnostics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hJ, t, r);
      }
      static $() {
        return ["WriteCanvasFailure|1 reason #0|2 diagnostics #1*|3 detail 9?", uJ, dJ];
      }
    }
    class gJ extends aJ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gJ, t, r);
      }
      static $() {
        return ["WriteCanvasResult|1 success #0 result|2 failure #1 result", pJ, hJ];
      }
    }
    class _J extends aJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _J().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _J().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _J().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_J, t, r);
      }
      static $() {
        return ["WriteCanvasToolCall|1 args #0|2 result #1", fJ, gJ];
      }
    }
    class yJ extends aJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yJ, t, r);
      }
      static $() {
        return ["ReadCanvasArgs|1 canvas_id 9?|2 url 9?"];
      }
    }
    class wJ extends aJ {
      constructor(t) {
        super(), this.canvasId = "", this.url = "", this.source = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wJ, t, r);
      }
      static $() {
        return ["ReadCanvasSuccess|1 canvas_id 9|2 title 9?|3 url 9|4 source 9"];
      }
    }
    class JJ extends aJ {
      constructor(t) {
        super(), this.reason = cJ.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JJ, t, r);
      }
      static $() {
        return ["ReadCanvasFailure|1 reason #0|2 detail 9?", cJ];
      }
    }
    class SJ extends aJ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SJ, t, r);
      }
      static $() {
        return ["ReadCanvasResult|1 success #0 result|2 failure #1 result", wJ, JJ];
      }
    }
    class BJ extends aJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BJ, t, r);
      }
      static $() {
        return ["ReadCanvasToolCall|1 args #0|2 result #1", yJ, SJ];
      }
    }
    class qJ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class bJ extends qJ {
      constructor(t) {
        super(), this.prompt = "", this.referenceImagePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bJ, t, r);
      }
      static $() {
        return ["GenerateVideoArgs|1 prompt 9|2 file_path 9?|3 image_path 9?|4 reference_image_paths 9*|5 duration_seconds 13?|6 aspect_ratio 9?|7 resolution 9?|8 last_frame_path 9?"];
      }
    }
    class vJ extends qJ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vJ, t, r);
      }
      static $() {
        return ["GenerateVideoResult|1 success #0 result|2 error #1 result", kJ, PJ];
      }
    }
    class kJ extends qJ {
      constructor(t) {
        super(), this.filePath = "", this.durationSeconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kJ, t, r);
      }
      static $() {
        return ["GenerateVideoSuccess|1 file_path 9|2 duration_seconds 13"];
      }
    }
    class PJ extends qJ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PJ, t, r);
      }
      static $() {
        return ["GenerateVideoError|1 error 9"];
      }
    }
    class IJ extends qJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IJ, t, r);
      }
      static $() {
        return ["GenerateVideoToolCall|1 args #0|2 result #1", bJ, vJ];
      }
    }
    class TJ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class xJ extends TJ {
      constructor(t) {
        super(), this.query = "", this.allowedXHandles = [], this.excludedXHandles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xJ, t, r);
      }
      static $() {
        return ["XSearchArgs|1 query 9|2 from_date 9?|3 to_date 9?|4 allowed_x_handles 9*|5 excluded_x_handles 9*"];
      }
    }
    class EJ extends TJ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EJ, t, r);
      }
      static $() {
        return ["XSearchResult|1 success #0 result|2 error #1 result|3 rejected #2 result", RJ, UJ, AJ];
      }
    }
    class RJ extends TJ {
      constructor(t) {
        super(), this.answer = "", this.citations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RJ, t, r);
      }
      static $() {
        return ["XSearchSuccess|1 answer 9|2 citations #0*", CJ];
      }
    }
    class CJ extends TJ {
      constructor(t) {
        super(), this.url = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CJ, t, r);
      }
      static $() {
        return ["XSearchCitation|1 url 9|2 title 9"];
      }
    }
    class UJ extends TJ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UJ, t, r);
      }
      static $() {
        return ["XSearchError|1 error 9"];
      }
    }
    class AJ extends TJ {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AJ, t, r);
      }
      static $() {
        return ["XSearchRejected|1 reason 9"];
      }
    }
    class OJ extends TJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OJ, t, r);
      }
      static $() {
        return ["XSearchToolCall|1 args #0|2 result #1", xJ, EJ];
      }
    }
    class NJ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class MJ extends NJ {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MJ, t, r);
      }
      static $() {
        return ["GetPrCodeTourArgs|1 tool_call_id 9|2 revision_id 9?|3 section_id 9?|4 head_sha 9?|5 pr_url 9?"];
      }
    }
    class $J extends NJ {
      constructor(t) {
        super(), this.revisionId = "", this.status = "", this.headSha = "", this.feedback = "", this.updatedAtMs = a.protoInt64.zero, this.isCurrent = !1, this.markdown = "", this.source = "", this.prUrl = "", this.editedByBcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $J().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $J().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $J().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($J, t, r);
      }
      static $() {
        return ["PrCodeTourRevisionSnapshot|1 revision_id 9|2 status 9|3 head_sha 9|4 feedback 9|5 updated_at_ms 3|6 is_current 8|7 markdown 9|8 source 9|9 pr_url 9|10 edited_by_bc_id 9"];
      }
    }
    class DJ extends NJ {
      constructor(t) {
        super(), this.revisions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DJ, t, r);
      }
      static $() {
        return ["GetPrCodeTourSuccess|1 revisions #0*|2 section_id 9?", $J];
      }
    }
    class FJ extends NJ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FJ, t, r);
      }
      static $() {
        return ["GetPrCodeTourError|1 error 9"];
      }
    }
    class LJ extends NJ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LJ, t, r);
      }
      static $() {
        return ["GetPrCodeTourResult|1 success #0 result|2 error #1 result", DJ, FJ];
      }
    }
    class GJ extends NJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GJ, t, r);
      }
      static $() {
        return ["GetPrCodeTourToolCall|1 args #0|2 result #1", MJ, LJ];
      }
    }
    const zJ = "agent.v1.";
    class KJ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return zJ;
      }
    }
    var jJ = (0, u.QT)(a.proto3, zJ, "UpdatePrCodeTourExecutionMode", [[0, "UNSPECIFIED"], [1, "SERVER_SCHEDULED"], [2, "CLIENT_REQUIRED"], [3, "SKIPPED"], [4, "EDITED"]], 1);
    class VJ extends KJ {
      constructor(t) {
        super(), this.feedback = "", this.toolCallId = "", this.scopeCommitHashes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VJ, t, r);
      }
      static $() {
        return ["UpdatePrCodeTourArgs|1 feedback 9|2 tool_call_id 9|3 base_sha 9?|4 head_sha 9?|5 source_revision_id 9?|6 revision_id 9?|7 markdown 9?|8 heading 9?|9 artifact_path 9?|10 artifact_alt 9?|11 scope_commit_hashes 9*|12 explicit_user_prompt 9?|13 pr_url 9?"];
      }
    }
    class HJ extends KJ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HJ, t, r);
      }
      static $() {
        return ["UpdatePrCodeTourResult|1 success #0 result|2 error #1 result", WJ, QJ];
      }
    }
    class WJ extends KJ {
      constructor(t) {
        super(), this.revisionId = "", this.message = "", this.executionMode = jJ.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WJ, t, r);
      }
      static $() {
        return ["UpdatePrCodeTourSuccess|1 revision_id 9|2 message 9|3 execution_mode #0", jJ];
      }
    }