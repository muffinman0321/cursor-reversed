91448(e, t, r) {
      "use strict";

      r.d(t, {
        GL: () => c,
        HW: () => u,
        uX: () => l,
        yN: () => a
      });
      var n = r(13342),
        s = r(26885),
        o = r(8592);
      class i extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class a extends i {
        constructor(e) {
          super(), this.path = "", this.toolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["CanvasDiagnosticsArgs|1 path 9|2 tool_call_id 9"];
        }
      }
      class c extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["CanvasDiagnosticsResult|1 success #0 result|2 error #1 result|3 canvas_id 9?|4 title 9?|5 save_state 9?|6 save_detail 9?", l, u];
        }
      }
      class l extends i {
        constructor(e) {
          super(), this.path = "", this.diagnostics = [], n.proto3.util.initPartial(e, this);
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
          return ["CanvasDiagnosticsSuccess|1 path 9|2 diagnostics #0*", s.oQ];
        }
      }
      class u extends i {
        constructor(e) {
          super(), this.path = "", this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["CanvasDiagnosticsError|1 path 9|2 error 9"];
        }
      }
    },
    828(e, t, r) {
      "use strict";

      r.d(t, {
        $F: () => p,
        Kc: () => y,
        Kn: () => g,
        LM: () => b,
        M0: () => h,
        YH: () => u,
        Yn: () => l,
        a4: () => _,
        d: () => f,
        hR: () => d,
        p7: () => m,
        tk: () => v,
        y_: () => w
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
      var a = (0, s.QT)(n.proto3, o, "WriteCanvasFailReason", [[0, "UNSPECIFIED"], [1, "TYPECHECK_FAILED"], [2, "COMPILE_FAILED"], [3, "TOO_LARGE"], [4, "UNAVAILABLE"], [5, "NOT_FOUND"], [6, "REFUSED"]], 1),
        c = (0, s.QT)(n.proto3, o, "ReadCanvasFailReason", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "UNAVAILABLE"], [3, "REFUSED"], [4, "INVALID_REFERENCE"]], 1);
      class l extends i {
        constructor(e) {
          super(), this.line = 0, this.character = 0, n.proto3.util.initPartial(e, this);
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
          return ["CloudCanvasToolDiagnosticPosition|1 line 5|2 character 5"];
        }
      }
      class u extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CloudCanvasToolDiagnosticRange|1 start #0|2 end #0", l];
        }
      }
      class d extends i {
        constructor(e) {
          super(), this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["CloudCanvasToolDiagnostic|1 message 9|2 code 9?|3 severity 5?|4 range #0?", u];
        }
      }
      class p extends i {
        constructor(e) {
          super(), this.contents = "", n.proto3.util.initPartial(e, this);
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
          return ["WriteCanvasArgs|1 contents 9|2 canvas_id 9?|3 title 9?"];
        }
      }
      class m extends i {
        constructor(e) {
          super(), this.canvasId = "", this.url = "", n.proto3.util.initPartial(e, this);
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
          return ["WriteCanvasSuccess|1 canvas_id 9|2 title 9?|3 url 9"];
        }
      }
      class h extends i {
        constructor(e) {
          super(), this.reason = a.UNSPECIFIED, this.diagnostics = [], n.proto3.util.initPartial(e, this);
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
          return ["WriteCanvasFailure|1 reason #0|2 diagnostics #1*|3 detail 9?", a, d];
        }
      }
      class f extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["WriteCanvasResult|1 success #0 result|2 failure #1 result", m, h];
        }
      }
      class g extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["WriteCanvasToolCall|1 args #0|2 result #1", p, f];
        }
      }
      class y extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["ReadCanvasArgs|1 canvas_id 9?|2 url 9?"];
        }
      }
      class w extends i {
        constructor(e) {
          super(), this.canvasId = "", this.url = "", this.source = "", n.proto3.util.initPartial(e, this);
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
          return ["ReadCanvasSuccess|1 canvas_id 9|2 title 9?|3 url 9|4 source 9"];
        }
      }
      class v extends i {
        constructor(e) {
          super(), this.reason = c.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ReadCanvasFailure|1 reason #0|2 detail 9?", c];
        }
      }
      class _ extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["ReadCanvasResult|1 success #0 result|2 failure #1 result", w, v];
        }
      }
      class b extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ReadCanvasToolCall|1 args #0|2 result #1", y, _];
        }
      }
    },
    39129(e, t, r) {
      "use strict";

      r.d(t, {
        CH: () => l,
        H6: () => c,
        Y_: () => a,
        fd: () => u,
        kM: () => i
      });
      var n = r(13342),
        s = r(8592);
      class o extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class i extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
        static $() {
          return ["CommunicateUpdateArgs|1 current_step 9?|3 final_summary 9?|4 completed_subtitle 9?"];
        }
      }
      class a extends o {
        constructor(e) {
          super(), this.currentStep = "", this.messageIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["CommunicateUpdateSuccess|1 current_step 9|3 message_index 13"];
        }
      }
      class c extends o {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["CommunicateUpdateError|1 error 9"];
        }
      }
      class l extends o {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["CommunicateUpdateResult|1 success #0 result|2 error #1 result", a, c];
        }
      }
      class u extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CommunicateUpdateToolCall|1 args #0|2 result #1", i, l];
        }
      }
    },
    43643(e, t, r) {
      "use strict";

      r.d(t, {
        AA: () => m,
        Dc: () => f,
        Dh: () => c,
        EB: () => l,
        HC: () => x,
        I8: () => S,
        IC: () => _,
        Jb: () => C,
        K5: () => p,
        RC: () => v,
        Wd: () => T,
        Z8: () => u,
        _3: () => y,
        bG: () => w,
        hn: () => b,
        ho: () => h,
        ks: () => I,
        oQ: () => E,
        t8: () => P,
        vV: () => g,
        w3: () => a,
        wm: () => k,
        xp: () => d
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
      var a = (0, s.QT)(n.proto3, o, "MouseButton", [[0, "UNSPECIFIED"], [1, "LEFT"], [2, "RIGHT"], [3, "MIDDLE"], [4, "BACK"], [5, "FORWARD"]], 1),
        c = (0, s.QT)(n.proto3, o, "ScrollDirection", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "LEFT"], [4, "RIGHT"]], 1),
        l = (0, s.QT)(n.proto3, o, "KeyStroke", [[0, "UNSPECIFIED"], [1, "TAP"], [2, "DOWN"], [3, "UP"]], 1),
        u = (0, s.QT)(n.proto3, o, "ComputerUseDriver", [[0, "UNSPECIFIED"], [1, "XDOTOOL"], [2, "NATIVE_X11"]], 1);
      class d extends i {
        constructor(e) {
          super(), this.x = 0, this.y = 0, n.proto3.util.initPartial(e, this);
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
          return ["Coordinate|1 x 5|2 y 5"];
        }
      }
      class p extends i {
        constructor(e) {
          super(), this.toolCallId = "", this.actions = [], n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseArgs|1 tool_call_id 9|2 actions #0*|3 description 9?|4 bind_unmapped_characters 8?|5 desktop_lease_actor_id 9?|6 screenshot_settle_ms 5?|10 native_x11_driver #1?", h, m];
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
          return ["NativeX11Driver|1 typing_delay_ms 5?|2 allow_fallback 8?"];
        }
      }
      class h extends i {
        constructor(e) {
          super(), this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseAction|1 mouse_move #0 action|2 click #1 action|3 mouse_down #2 action|4 mouse_up #3 action|5 drag #4 action|6 scroll #5 action|7 type #6 action|8 key #7 action|9 wait #8 action|10 screenshot #9 action|11 cursor_position #10 action", f, g, y, w, v, _, b, S, k, x, E];
        }
      }
      class f extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["MouseMoveAction|1 coordinate #0", d];
        }
      }
      class g extends i {
        constructor(e) {
          super(), this.button = a.UNSPECIFIED, this.count = 0, n.proto3.util.initPartial(e, this);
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
          return ["ClickAction|1 coordinate #0?|2 button #1|3 count 5|4 modifier_keys 9?", d, a];
        }
      }
      class y extends i {
        constructor(e) {
          super(), this.button = a.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["MouseDownAction|1 button #0", a];
        }
      }
      class w extends i {
        constructor(e) {
          super(), this.button = a.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["MouseUpAction|1 button #0", a];
        }
      }
      class v extends i {
        constructor(e) {
          super(), this.path = [], this.button = a.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["DragAction|1 path #0*|2 button #1|3 modifier_keys 9?", d, a];
        }
      }
      class _ extends i {
        constructor(e) {
          super(), this.direction = c.UNSPECIFIED, this.amount = 0, n.proto3.util.initPartial(e, this);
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
          return ["ScrollAction|1 coordinate #0?|2 direction #1|3 amount 5|4 modifier_keys 9?", d, c];
        }
      }
      class b extends i {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["TypeAction|1 text 9"];
        }
      }
      class S extends i {
        constructor(e) {
          super(), this.key = "", this.stroke = l.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["KeyAction|1 key 9|2 hold_duration_ms 5?|3 stroke #0", l];
        }
      }
      class k extends i {
        constructor(e) {
          super(), this.durationMs = 0, n.proto3.util.initPartial(e, this);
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
          return ["WaitAction|1 duration_ms 5"];
        }
      }
      class x extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ScreenshotAction"];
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
          return ["CursorPositionAction"];
        }
      }
      class I extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseResult|1 success #0 result|2 error #1 result", T, C];
        }
      }
      class T extends i {
        constructor(e) {
          super(), this.actionCount = 0, this.durationMs = 0, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseSuccess|1 action_count 5|2 duration_ms 5|3 screenshot 9?|4 log 9?|5 screenshot_path 9?|6 cursor_position #0?|7 settle_ms 5?|9 driver #1?", d, u];
        }
      }
      class C extends i {
        constructor(e) {
          super(), this.error = "", this.actionCount = 0, this.durationMs = 0, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseError|1 error 9|2 action_count 5|3 duration_ms 5|4 log 9?|5 screenshot 9?|6 screenshot_path 9?|7 driver #0?", u];
        }
      }
      class P extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseToolCall|1 args #0|2 result #1", p, I];
        }
      }
    }