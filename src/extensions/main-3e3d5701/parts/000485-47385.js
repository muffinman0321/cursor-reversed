47385(e, t, r) {
      "use strict";

      r.d(t, {
        $y: () => P,
        As: () => ge,
        Cs: () => V,
        D: () => c,
        DX: () => se,
        Dp: () => U,
        FG: () => W,
        GC: () => X,
        K2: () => l,
        Km: () => z,
        LQ: () => F,
        NT: () => I,
        Os: () => _e,
        PL: () => _,
        Pj: () => le,
        Ps: () => j,
        Pw: () => w,
        Q1: () => N,
        RY: () => L,
        Rz: () => he,
        Tw: () => D,
        UR: () => B,
        Vc: () => ve,
        Wy: () => d,
        Yc: () => k,
        Zd: () => S,
        _M: () => we,
        _O: () => Q,
        _k: () => H,
        b6: () => R,
        bI: () => te,
        bY: () => O,
        c6: () => h,
        cd: () => ee,
        eJ: () => g,
        f_: () => ie,
        fw: () => K,
        g8: () => ue,
        h2: () => T,
        hA: () => b,
        hM: () => Z,
        i5: () => ce,
        iN: () => v,
        jz: () => ne,
        kX: () => m,
        lC: () => u,
        lm: () => M,
        mE: () => J,
        nK: () => ae,
        nQ: () => de,
        ny: () => be,
        o3: () => C,
        oP: () => fe,
        oV: () => A,
        qp: () => oe,
        r6: () => $,
        rE: () => re,
        rL: () => x,
        sM: () => f,
        uC: () => me,
        vo: () => q,
        wb: () => ye,
        wj: () => Y,
        wm: () => E,
        xX: () => p,
        y0: () => G,
        zr: () => pe
      });
      var n = r(13342),
        s = r(8592);
      const o = "agent.v1.";
      class i extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return o;
        }
      }
      var a = (0, s.QT)(n.proto3, o, "CreateAgentPlacementApprovalState", [[0, "UNSPECIFIED"], [1, "REQUIRED"], [2, "DENIED"]], 1);
      class c extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.agentIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["GetAgentStatusArgs|1 tool_call_id 9|2 agent_ids 9*"];
        }
      }
      class l extends i {
        constructor(e) {
          super(), this.bcId = "", this.name = "", this.lifecycle = "", this.turnInFlight = !1, this.lastTerminalTurnStatus = "", this.prUrl = "", this.lastActivityAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l, e, t);
        }
        static $() {
          return ["GetAgentStatusWorker|1 bc_id 9|2 name 9|3 lifecycle 9|4 turn_in_flight 8|5 last_terminal_turn_status 9|6 pr_url 9|7 last_activity_at_ms 4"];
        }
      }
      class u extends i {
        constructor(e) {
          super(), this.workers = [], this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["GetAgentStatusSuccess|1 workers #0*|2 message 9", l];
        }
      }
      class d extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["GetAgentStatusError|1 error 9"];
        }
      }
      class p extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["GetAgentStatusResult|1 success #0 result|2 error #1 result", u, d];
        }
      }
      class m extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["GetAgentStatusToolCall|1 args #0|2 result #1", c, p];
        }
      }
      class h extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.agentId = "", this.message = "", this.delivery = "", this.title = "", this.trackedTaskKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["SendToAgentArgs|1 tool_call_id 9|2 agent_id 9|3 message 9|4 delivery 9|5 title 9|6 model 9?|7 tracked_task_keys 9*"];
        }
      }
      class f extends i {
        constructor(e) {
          super(), this.workerBcId = "", this.deliveredAs = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["SendToAgentSuccess|1 worker_bc_id 9|2 delivered_as 9|3 message 9|4 recipient #0?", g];
        }
      }
      class g extends i {
        constructor(e) {
          super(), this.kind = y.UNSPECIFIED, this.id = "", this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["SendToAgentRecipient|1 kind #0|2 id 9|3 display_name 9", y];
        }
      }
      var y = (0, s.QT)(n.proto3, o, "SendToAgentRecipient.Kind", [[0, "UNSPECIFIED"], [1, "MAIN_BOT"]], 1);
      class w extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["SendToAgentError|1 error 9"];
        }
      }
      class v extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["SendToAgentResult|1 success #0 result|2 error #1 result", f, w];
        }
      }
      class _ extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["SendToAgentToolCall|1 args #0|2 result #1", h, v];
        }
      }
      class b extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.agentId = "", this.mode = "", this.maxTurns = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["ReadAgentTranscriptArgs|1 tool_call_id 9|2 agent_id 9|3 mode 9|4 max_turns 13"];
        }
      }
      class S extends i {
        constructor(e) {
          super(), this.transcript = "", this.truncated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["ReadAgentTranscriptSuccess|1 transcript 9|2 truncated 8"];
        }
      }
      class k extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["ReadAgentTranscriptError|1 error 9"];
        }
      }
      class x extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x, e, t);
        }
        static $() {
          return ["ReadAgentTranscriptResult|1 success #0 result|2 error #1 result", S, k];
        }
      }
      class E extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E, e, t);
        }
        static $() {
          return ["ReadAgentTranscriptToolCall|1 args #0|2 result #1", b, x];
        }
      }
      class I extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.prompt = "", this.labels = {}, this.trackedTaskKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["CreateAgentArgs|1 tool_call_id 9|2 prompt 9|3 name 9?|4 model 9?|5 base_branch 9?|6 machine_type 9?|7 worker_id 9?|8 pool 9?|9 labels 9,9|10 environment_build_id 9?|11 environment_id 9?|12 repo_url 9?|13 tracked_task_keys 9*"];
        }
      }
      class T extends i {
        constructor(e) {
          super(), this.agentId = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T, e, t);
        }
        static $() {
          return ["CreateAgentSuccess|1 agent_id 9|2 message 9"];
        }
      }
      class C extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C, e, t);
        }
        static $() {
          return ["CreateAgentError|1 error 9|2 placement_approval_state #0?", a];
        }
      }
      class P extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P, e, t);
        }
        static $() {
          return ["CreateAgentResult|1 success #0 result|2 error #1 result", T, C];
        }
      }
      class A extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A, e, t);
        }
        static $() {
          return ["CreateAgentToolCall|1 args #0|2 result #1", I, P];
        }
      }
      class R extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.agentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R, e, t);
        }
        static $() {
          return ["StopAgentArgs|1 tool_call_id 9|2 agent_id 9"];
        }
      }
      class M extends i {
        constructor(e) {
          super(), this.workerBcId = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M, e, t);
        }
        static $() {
          return ["StopAgentSuccess|1 worker_bc_id 9|2 message 9"];
        }
      }
      class J extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J, e, t);
        }
        static $() {
          return ["StopAgentError|1 error 9"];
        }
      }
      class O extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O, e, t);
        }
        static $() {
          return ["StopAgentResult|1 success #0 result|2 error #1 result", M, J];
        }
      }
      class B extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B, e, t);
        }
        static $() {
          return ["StopAgentToolCall|1 args #0|2 result #1", R, O];
        }
      }
      class D extends i {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D, e, t);
        }
        static $() {
          return ["TrackedTaskDocumentInput|1 path 9|2 label 9?"];
        }
      }
      class q extends i {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q, e, t);
        }
        static $() {
          return ["TrackedTaskUrlInput|1 url 9|2 label 9?"];
        }
      }
      class N extends i {
        constructor(e) {
          super(), this.target = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N, e, t);
        }
        static $() {
          return ["TrackedTaskLinkInput|1 agent_id 9 target|2 pr_url 9 target|3 document #0 target|4 url #1 target", D, q];
        }
      }
      class F extends i {
        constructor(e) {
          super(), this.url = "", this.openedByAgentId = "", this.countsForCompletion = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F, e, t);
        }
        static $() {
          return ["TrackedTaskPrLinkView|1 url 9|2 opened_by_agent_id 9|3 counts_for_completion 8"];
        }
      }
      class U extends i {
        constructor(e) {
          super(), this.target = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U, e, t);
        }
        static $() {
          return ["TrackedTaskLinkView|1 agent_id 9 target|2 pr #0 target|3 document #1 target|4 url #2 target", F, D, q];
        }
      }
      class L extends i {
        constructor(e) {
          super(), this.key = "", this.title = "", this.statusId = "", this.statusLabel = "", this.owner = "", this.parentKey = "", this.links = [], this.updatedAtMs = n.protoInt64.zero, this.ownerSessionId = "", this.version = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L, e, t);
        }
        static $() {
          return ["TrackedTaskView|1 key 9|2 title 9|3 status_id 9|4 status_label 9|5 owner 9|6 parent_key 9|7 links #0*|8 updated_at_ms 4|9 owner_session_id 9|10 version 4", U];
        }
      }
      class $ extends i {
        constructor(e) {
          super(), this.id = "", this.label = "", this.category = "", this.taskCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($, e, t);
        }
        static $() {
          return ["TrackedTaskStatusView|1 id 9|2 label 9|3 category 9|4 task_count 13"];
        }
      }
      class j extends i {
        constructor(e) {
          super(), this.name = "", this.sessionId = "", this.isYou = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j, e, t);
        }
        static $() {
          return ["TrackedTaskMemberView|1 name 9|2 session_id 9|3 is_you 8"];
        }
      }
      class G extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.keys = [], this.statusCategories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(G, e, t);
        }
        static $() {
          return ["ListTrackedTasksArgs|1 tool_call_id 9|2 keys 9*|3 status_categories 9*|4 owner 9?|5 linked_agent_id 9?"];
        }
      }
      class z extends i {
        constructor(e) {
          super(), this.tasks = [], this.statuses = [], this.members = [], this.olderClosedCount = 0, this.truncated = !1, this.matchingCount = 0, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z, e, t);
        }
        static $() {
          return ["ListTrackedTasksSuccess|1 tasks #0*|2 statuses #1*|3 members #2*|4 older_closed_count 13|5 truncated 8|6 matching_count 13|7 message 9", L, $, j];
        }
      }
      class W extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W, e, t);
        }
        static $() {
          return ["ListTrackedTasksError|1 error 9"];
        }
      }
      class H extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H, e, t);
        }
        static $() {
          return ["ListTrackedTasksResult|1 success #0 result|2 error #1 result", z, W];
        }
      }
      class K extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K, e, t);
        }
        static $() {
          return ["ListTrackedTasksToolCall|1 args #0|2 result #1", G, H];
        }
      }
      class V extends i {
        constructor(e) {
          super(), this.title = "", this.links = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V, e, t);
        }
        static $() {
          return ["NewTrackedTask|1 client_ref 9?|2 title 9|3 status 9?|4 owner 9?|5 parent 9?|6 links #0*", N];
        }
      }
      class Y extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.tasks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["CreateTrackedTasksArgs|1 tool_call_id 9|2 tasks #0*", V];
        }
      }
      class Q extends i {
        constructor(e) {
          super(), this.clientRef = "", this.key = "", this.version = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["TrackedTaskCreated|1 client_ref 9|2 key 9|3 version 4"];
        }
      }
      class X extends i {
        constructor(e) {
          super(), this.created = [], this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X, e, t);
        }
        static $() {
          return ["CreateTrackedTasksSuccess|1 created #0*|2 message 9", Q];
        }
      }
      class Z extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["CreateTrackedTasksError|1 error 9"];
        }
      }
      class ee extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ee, e, t);
        }
        static $() {
          return ["CreateTrackedTasksResult|1 success #0 result|2 error #1 result", X, Z];
        }
      }
      class te extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(te, e, t);
        }
        static $() {
          return ["CreateTrackedTasksToolCall|1 args #0|2 result #1", Y, ee];
        }
      }
      class re extends i {
        constructor(e) {
          super(), this.anchor = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(re, e, t);
        }
        static $() {
          return ["TrackedTaskPosition|1 before_key 9 anchor|2 after_key 9 anchor"];
        }
      }
      class ne extends i {
        constructor(e) {
          super(), this.key = "", this.addLinks = [], this.removeLinks = [], this.version = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ne, e, t);
        }
        static $() {
          return ["TrackedTaskUpdate|1 key 9|2 title 9?|3 status 9?|4 owner 9?|5 parent 9?|6 position #0?|7 add_links #1*|8 remove_links #1*|9 version 4", re, N];
        }
      }
      class se extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.updates = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(se, e, t);
        }
        static $() {
          return ["UpdateTrackedTasksArgs|1 tool_call_id 9|2 updates #0*", ne];
        }
      }
      class oe extends i {
        constructor(e) {
          super(), this.key = "", this.field = "", this.currentValue = "", this.changedBy = "", this.changedAtMs = n.protoInt64.zero, this.currentVersion = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oe, e, t);
        }
        static $() {
          return ["TrackedTaskConflict|1 key 9|2 field 9|3 current_value 9|4 changed_by 9|5 changed_at_ms 4|6 current_version 4"];
        }
      }
      class ie extends i {
        constructor(e) {
          super(), this.key = "", this.version = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ie, e, t);
        }
        static $() {
          return ["TrackedTaskUpdated|1 key 9|2 version 4"];
        }
      }
      class ae extends i {
        constructor(e) {
          super(), this.updated = [], this.conflicts = [], this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ae, e, t);
        }
        static $() {
          return ["UpdateTrackedTasksSuccess|1 updated #0*|2 conflicts #1*|3 message 9", ie, oe];
        }
      }
      class ce extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ce, e, t);
        }
        static $() {
          return ["UpdateTrackedTasksError|1 error 9"];
        }
      }
      class le extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(le, e, t);
        }
        static $() {
          return ["UpdateTrackedTasksResult|1 success #0 result|2 error #1 result", ae, ce];
        }
      }
      class ue extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ue, e, t);
        }
        static $() {
          return ["UpdateTrackedTasksToolCall|1 args #0|2 result #1", se, le];
        }
      }
      class de extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.keys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new de().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new de().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new de().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(de, e, t);
        }
        static $() {
          return ["DeleteTrackedTasksArgs|1 tool_call_id 9|2 keys 9*"];
        }
      }
      class pe extends i {
        constructor(e) {
          super(), this.deletedKeys = [], this.unparentedKeys = [], this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pe, e, t);
        }
        static $() {
          return ["DeleteTrackedTasksSuccess|1 deleted_keys 9*|2 unparented_keys 9*|3 message 9"];
        }
      }
      class me extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(me, e, t);
        }
        static $() {
          return ["DeleteTrackedTasksError|1 error 9"];
        }
      }
      class he extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new he().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new he().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new he().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(he, e, t);
        }
        static $() {
          return ["DeleteTrackedTasksResult|1 success #0 result|2 error #1 result", pe, me];
        }
      }
      class fe extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fe, e, t);
        }
        static $() {
          return ["DeleteTrackedTasksToolCall|1 args #0|2 result #1", de, he];
        }
      }
      class ge extends i {
        constructor(e) {
          super(), this.label = "", this.category = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ge, e, t);
        }
        static $() {
          return ["TrackedTaskStatusInput|1 id 9?|2 label 9|3 icon 9?|4 category 9"];
        }
      }
      class ye extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.statuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ye, e, t);
        }
        static $() {
          return ["UpdateTrackedTaskStatusesArgs|1 tool_call_id 9|2 statuses #0*", ge];
        }
      }
      class we extends i {
        constructor(e) {
          super(), this.statuses = [], this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new we().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new we().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new we().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(we, e, t);
        }
        static $() {
          return ["UpdateTrackedTaskStatusesSuccess|1 statuses #0*|2 message 9", $];
        }
      }
      class ve extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ve, e, t);
        }
        static $() {
          return ["UpdateTrackedTaskStatusesError|1 error 9"];
        }
      }
      class _e extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_e, e, t);
        }
        static $() {
          return ["UpdateTrackedTaskStatusesResult|1 success #0 result|2 error #1 result", we, ve];
        }
      }
      class be extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(be, e, t);
        }
        static $() {
          return ["UpdateTrackedTaskStatusesToolCall|1 args #0|2 result #1", ye, _e];
        }
      }
    }