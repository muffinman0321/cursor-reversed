class dx extends lx {
      constructor(e) {
        super(), this.oldText = "", this.newText = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new dx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new dx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new dx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(dx, e, t);
      }
      static $() {
        return ["PiEditReplacement|1 old_text 9|2 new_text 9"];
      }
    }
    class px extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class fx extends px {
      constructor(e) {
        super(), this.path = "", this.edits = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new fx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new fx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new fx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(fx, e, t);
      }
      static $() {
        return ["PiEditExecArgs|1 path 9|2 edits #0*", dx];
      }
    }
    class hx extends px {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new hx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new hx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new hx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(hx, e, t);
      }
      static $() {
        return ["PiEditExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", mx, gx, yx];
      }
    }
    class mx extends px {
      constructor(e) {
        super(), this.output = "", this.diff = "", this.patch = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new mx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new mx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new mx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(mx, e, t);
      }
      static $() {
        return ["PiEditExecSuccess|1 output 9|2 diff 9|3 patch 9|4 first_changed_line 13?"];
      }
    }
    class gx extends px {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new gx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new gx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new gx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(gx, e, t);
      }
      static $() {
        return ["PiEditExecError|1 error 9"];
      }
    }
    class yx extends px {
      constructor(e) {
        super(), this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new yx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new yx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new yx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(yx, e, t);
      }
      static $() {
        return ["PiEditExecRejected|1 reason 9"];
      }
    }
    class _x extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class vx extends _x {
      constructor(e) {
        super(), this.path = "", this.content = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new vx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new vx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new vx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(vx, e, t);
      }
      static $() {
        return ["PiWriteExecArgs|1 path 9|2 content 9"];
      }
    }
    class wx extends _x {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new wx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new wx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new wx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(wx, e, t);
      }
      static $() {
        return ["PiWriteExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", bx, Sx, kx];
      }
    }
    class bx extends _x {
      constructor(e) {
        super(), this.output = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bx, e, t);
      }
      static $() {
        return ["PiWriteExecSuccess|1 output 9"];
      }
    }
    class Sx extends _x {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Sx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Sx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Sx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Sx, e, t);
      }
      static $() {
        return ["PiWriteExecError|1 error 9"];
      }
    }
    class kx extends _x {
      constructor(e) {
        super(), this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new kx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new kx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new kx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(kx, e, t);
      }
      static $() {
        return ["PiWriteExecRejected|1 reason 9"];
      }
    }
    class Ex extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class xx extends Ex {
      constructor(e) {
        super(), this.pattern = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new xx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new xx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new xx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(xx, e, t);
      }
      static $() {
        return ["PiGrepExecArgs|1 pattern 9|2 path 9?|3 glob 9?|4 ignore_case 8?|5 literal 8?|6 context 5?|7 limit 5?"];
      }
    }
    class Tx extends Ex {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Tx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Tx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Tx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Tx, e, t);
      }
      static $() {
        return ["PiGrepExecResult|1 success #0 result|2 error #1 result", Ix, Px];
      }
    }
    class Ix extends Ex {
      constructor(e) {
        super(), this.output = "", this.linesTruncated = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ix().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ix().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ix().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ix, e, t);
      }
      static $() {
        return ["PiGrepExecSuccess|1 output 9|2 truncation #0?|3 match_limit_reached 13?|4 lines_truncated 8", QE];
      }
    }
    class Px extends Ex {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Px().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Px().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Px().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Px, e, t);
      }
      static $() {
        return ["PiGrepExecError|1 error 9"];
      }
    }
    class Ox extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Cx extends Ox {
      constructor(e) {
        super(), this.pattern = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Cx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Cx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Cx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Cx, e, t);
      }
      static $() {
        return ["PiFindExecArgs|1 pattern 9|2 path 9?|3 limit 5?"];
      }
    }
    class Ax extends Ox {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ax().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ax().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ax().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ax, e, t);
      }
      static $() {
        return ["PiFindExecResult|1 success #0 result|2 error #1 result", Rx, $x];
      }
    }
    class Rx extends Ox {
      constructor(e) {
        super(), this.output = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Rx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Rx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Rx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Rx, e, t);
      }
      static $() {
        return ["PiFindExecSuccess|1 output 9|2 truncation #0?|3 result_limit_reached 13?", QE];
      }
    }
    class $x extends Ox {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new $x().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new $x().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new $x().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals($x, e, t);
      }
      static $() {
        return ["PiFindExecError|1 error 9"];
      }
    }
    class Nx extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Mx extends Nx {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Mx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Mx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Mx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Mx, e, t);
      }
      static $() {
        return ["PiLsExecArgs|1 path 9?|2 limit 5?"];
      }
    }
    class Jx extends Nx {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Jx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Jx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Jx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Jx, e, t);
      }
      static $() {
        return ["PiLsExecResult|1 success #0 result|2 error #1 result", jx, Dx];
      }
    }
    class jx extends Nx {
      constructor(e) {
        super(), this.output = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new jx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new jx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new jx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(jx, e, t);
      }
      static $() {
        return ["PiLsExecSuccess|1 output 9|2 truncation #0?|3 entry_limit_reached 13?", QE];
      }
    }
    class Dx extends Nx {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Dx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Dx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Dx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Dx, e, t);
      }
      static $() {
        return ["PiLsExecError|1 error 9"];
      }
    }
    const Fx = "agent.v1.";
    class qx extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return Fx;
      }
    }
    var Ux = zr(Fr.proto3, Fx, "ConversationSearchSource", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD_CACHE"]], 1);
    class Bx extends qx {
      constructor(e) {
        super(), this.query = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Bx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Bx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Bx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Bx, e, t);
      }
      static $() {
        return ["ConversationSearchArgs|1 query 9|2 tool_call_id 9|3 limit 5?"];
      }
    }
    class zx extends qx {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new zx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new zx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new zx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(zx, e, t);
      }
      static $() {
        return ["ConversationSearchResult|1 success #0 result|2 error #1 result", Lx, Kx];
      }
    }
    class Lx extends qx {
      constructor(e) {
        super(), this.hits = [], this.truncated = !1, this.partial = !1, this.rebuilding = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Lx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Lx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Lx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Lx, e, t);
      }
      static $() {
        return ["ConversationSearchSuccess|1 hits #0*|2 truncated 8|3 partial 8|4 rebuilding 8", Vx];
      }
    }
    class Vx extends qx {
      constructor(e) {
        super(), this.conversationId = "", this.title = "", this.source = Ux.UNSPECIFIED, this.updatedAtMs = Fr.protoInt64.zero, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Vx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Vx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Vx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Vx, e, t);
      }
      static $() {
        return ["ConversationSearchHit|1 conversation_id 9|2 title 9|3 source #0|4 updated_at_ms 3|5 snippet 9?", Ux];
      }
    }
    class Kx extends qx {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Kx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Kx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Kx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Kx, e, t);
      }
      static $() {
        return ["ConversationSearchError|1 error 9"];
      }
    }
    class Wx extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Hx extends Wx {
      constructor(e) {
        super(), this.journalEpoch = "", this.seq = Fr.protoInt64.zero, this.lastEventId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Hx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Hx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Hx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Hx, e, t);
      }
      static $() {
        return ["AgentStoreConflictCursor|1 journal_epoch 9|2 seq 4|3 last_event_id 9"];
      }
    }
    class Yx extends Wx {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Yx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Yx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Yx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Yx, e, t);
      }
      static $() {
        return ["AgentStoreConflictArgs|1 cursor #0?|2 advance 8?|3 include_quota_notices 8?", Hx];
      }
    }
    class Zx extends Wx {
      constructor(e) {
        super(), this.v = 0, this.eventId = "", this.journalEpoch = "", this.seq = Fr.protoInt64.zero, this.tsMs = Fr.protoInt64.zero, this.kind = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Zx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Zx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Zx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Zx, e, t);
      }
      static $() {
        return ["AgentStoreConflictEvent|1 v 13|2 event_id 9|3 journal_epoch 9|4 seq 4|5 ts_ms 4|6 kind 9|7 store_id 9?|8 original_rel_path 9?|9 conflict_rel_path 9?|10 original_abs_path 9?|11 conflict_abs_path 9?|12 preserved_bytes 4?|13 scope_kind 9?|14 limit_bytes 4?|15 usage_bytes 4?"];
      }
    }
    class Gx extends Wx {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Gx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Gx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Gx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Gx, e, t);
      }
      static $() {
        return ["AgentStoreConflictResult|1 success #0 result|2 error #1 result", Xx, Qx];
      }
    }
    class Xx extends Wx {
      constructor(e) {
        super(), this.events = [], this.gap = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Xx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Xx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Xx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Xx, e, t);
      }
      static $() {
        return ["AgentStoreConflictSuccess|1 events #0*|2 next_cursor #1|3 gap 8", Zx, Hx];
      }
    }
    class Qx extends Wx {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Qx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Qx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Qx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Qx, e, t);
      }
      static $() {
        return ["AgentStoreConflictError|1 error 9"];
      }
    }
    class eT extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class tT extends eT {
      constructor(e) {
        super(), this.trigger = "", this.contextUsagePercent = 0, this.contextTokens = Fr.protoInt64.zero, this.contextWindowSize = Fr.protoInt64.zero, this.messageCount = 0, this.messagesToCompact = 0, this.isFirstCompaction = !1, this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tT, e, t);
      }
      static $() {
        return ["PreCompactRequestQuery|1 trigger 9|2 context_usage_percent 1|3 context_tokens 3|4 context_window_size 3|5 message_count 5|6 messages_to_compact 5|7 is_first_compaction 8|8 conversation_id 9?|9 generation_id 9?|10 model 9?|11 model_id 9?|12 model_params #0*", ZS];
      }
    }
    class rT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rT, e, t);
      }
      static $() {
        return ["PreCompactRequestResponse|1 user_message 9?"];
      }
    }
    class nT extends eT {
      constructor(e) {
        super(), this.subagentId = "", this.subagentType = "", this.task = "", this.parentConversationId = "", this.isParallelWorker = !1, this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nT, e, t);
      }
      static $() {
        return ["SubagentStartRequestQuery|1 subagent_id 9|2 subagent_type 9|3 task 9|4 parent_conversation_id 9|5 tool_call_id 9?|6 subagent_model 9?|7 is_parallel_worker 8|8 git_branch 9?|9 conversation_id 9?|10 generation_id 9?|11 model 9?|12 model_id 9?|13 model_params #0*", ZS];
      }
    }
    class sT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sT, e, t);
      }
      static $() {
        return ["SubagentStartRequestResponse|1 permission 9?|2 user_message 9?|3 additional_context 9?"];
      }
    }
    class oT extends eT {
      constructor(e) {
        super(), this.subagentId = "", this.subagentType = "", this.status = "", this.durationMs = Fr.protoInt64.zero, this.parentConversationId = "", this.messageCount = 0, this.toolCallCount = 0, this.modifiedFiles = [], this.loopCount = 0, this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new oT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new oT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new oT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(oT, e, t);
      }
      static $() {
        return ["SubagentStopRequestQuery|1 subagent_id 9|2 subagent_type 9|3 status 9|4 duration_ms 3|5 summary 9?|6 parent_conversation_id 9|7 message_count 5|8 tool_call_count 5|9 error_message 9?|10 modified_files 9*|11 git_branch 9?|12 conversation_id 9?|13 generation_id 9?|14 model 9?|15 loop_count 5|16 task 9?|17 description 9?|18 model_id 9?|19 model_params #0*|20 child_conversation_id 9?", ZS];
      }
    }
    class iT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new iT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new iT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new iT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(iT, e, t);
      }
      static $() {
        return ["SubagentStopRequestResponse|1 followup_message 9?|2 additional_context 9?"];
      }
    }
    class aT extends eT {
      constructor(e) {
        super(), this.type = "", this.filePath = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new aT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new aT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new aT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(aT, e, t);
      }
      static $() {
        return ["BeforeSubmitPromptAttachment|1 type 9|2 file_path 9"];
      }
    }
    class cT extends eT {
      constructor(e) {
        super(), this.prompt = "", this.attachments = [], this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cT, e, t);
      }
      static $() {
        return ["BeforeSubmitPromptRequestQuery|1 prompt 9|2 attachments #0*|3 composer_mode 9?|4 conversation_id 9?|5 generation_id 9?|6 model 9?|7 model_id 9?|8 model_params #1*", aT, ZS];
      }
    }
    class uT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new uT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new uT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new uT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(uT, e, t);
      }
      static $() {
        return ["BeforeSubmitPromptRequestResponse|1 continue 8?|2 user_message 9?|3 additional_context 9?"];
      }
    }
    class lT extends eT {
      constructor(e) {
        super(), this.text = "", this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lT, e, t);
      }
      static $() {
        return ["AfterAgentResponseRequestQuery|1 text 9|2 conversation_id 9?|3 generation_id 9?|4 model 9?|5 model_id 9?|6 model_params #0*|7 input_tokens 3?|8 output_tokens 3?|9 cache_read_tokens 3?|10 cache_write_tokens 3?", ZS];
      }
    }
    class dT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new dT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new dT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new dT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(dT, e, t);
      }
      static $() {
        return ["AfterAgentResponseRequestResponse"];
      }
    }
    class pT extends eT {
      constructor(e) {
        super(), this.text = "", this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new pT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new pT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new pT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(pT, e, t);
      }
      static $() {
        return ["AfterAgentThoughtRequestQuery|1 text 9|2 duration_ms 3?|3 conversation_id 9?|4 generation_id 9?|5 model 9?|6 model_id 9?|7 model_params #0*", ZS];
      }
    }
    class fT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new fT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new fT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new fT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(fT, e, t);
      }
      static $() {
        return ["AfterAgentThoughtRequestResponse"];
      }
    }
    class hT extends eT {
      constructor(e) {
        super(), this.status = "", this.loopCount = 0, this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new hT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new hT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new hT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(hT, e, t);
      }
      static $() {
        return ["StopRequestQuery|1 status 9|2 loop_count 5|3 conversation_id 9?|4 generation_id 9?|5 model 9?|6 model_id 9?|7 model_params #0*|8 input_tokens 3?|9 output_tokens 3?|10 cache_read_tokens 3?|11 cache_write_tokens 3?", ZS];
      }
    }
    class mT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new mT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new mT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new mT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(mT, e, t);
      }
      static $() {
        return ["StopRequestResponse|1 followup_message 9?"];
      }
    }
    class gT extends eT {
      constructor(e) {
        super(), this.toolName = "", this.toolUseId = "", this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new gT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new gT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new gT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(gT, e, t);
      }
      static $() {
        return ["PreToolUseRequestQuery|1 tool_name 9|2 tool_input #0|3 tool_use_id 9|4 cwd 9?|5 conversation_id 9?|6 generation_id 9?|7 model 9?|8 model_id 9?|9 model_params #1*|10 parent_tool_call_id 9?", Fr.Struct, ZS];
      }
    }
    class yT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new yT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new yT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new yT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(yT, e, t);
      }
      static $() {
        return ["PreToolUseRequestResponse|1 permission 9?|2 user_message 9?|3 agent_message 9?|4 updated_input 9?|5 additional_context 9?"];
      }
    }
    class _T extends eT {
      constructor(e) {
        super(), this.toolName = "", this.toolOutput = "", this.durationMs = Fr.protoInt64.zero, this.toolUseId = "", this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new _T().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new _T().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new _T().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(_T, e, t);
      }
      static $() {
        return ["PostToolUseRequestQuery|1 tool_name 9|2 tool_input #0|3 tool_output 9|4 duration_ms 3|5 tool_use_id 9|6 cwd 9?|7 conversation_id 9?|8 generation_id 9?|9 model 9?|10 model_id 9?|11 model_params #1*|12 parent_tool_call_id 9?", Fr.Struct, ZS];
      }
    }
    class vT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new vT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new vT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new vT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(vT, e, t);
      }
      static $() {
        return ["PostToolUseRequestResponse|1 additional_context 9?"];
      }
    }
    class wT extends eT {
      constructor(e) {
        super(), this.toolName = "", this.errorMessage = "", this.failureType = "", this.durationMs = Fr.protoInt64.zero, this.toolUseId = "", this.isInterrupt = !1, this.modelParams = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new wT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new wT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new wT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(wT, e, t);
      }
      static $() {
        return ["PostToolUseFailureRequestQuery|1 tool_name 9|2 tool_input #0|3 error_message 9|4 failure_type 9|5 duration_ms 3|6 tool_use_id 9|7 is_interrupt 8|8 conversation_id 9?|9 generation_id 9?|10 model 9?|11 model_id 9?|12 model_params #1*|13 parent_tool_call_id 9?", Fr.Struct, ZS];
      }
    }
    class bT extends eT {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bT().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bT().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bT().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bT, e, t);
      }
      static $() {
        return ["PostToolUseFailureRequestResponse|1 additional_context 9?"];
      }
    }
    class ST extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }