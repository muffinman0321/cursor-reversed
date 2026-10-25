class s_ extends Zg {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s_, t, r);
      }
      static $() {
        return ["FetchCloudAgentDataToolCall|1 args #0|2 result #1", t_, r_];
      }
    }
    class i_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class o_ extends i_ {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o_, t, r);
      }
      static $() {
        return ["SendToUserArgs|1 message 9"];
      }
    }
    class a_ extends i_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a_, t, r);
      }
      static $() {
        return ["SendToUserSuccess"];
      }
    }
    class u_ extends i_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u_, t, r);
      }
      static $() {
        return ["SendToUserError|1 error 9"];
      }
    }
    class c_ extends i_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c_, t, r);
      }
      static $() {
        return ["SendToUserResult|1 success #0 result|2 error #1 result", a_, u_];
      }
    }
    class l_ extends i_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l_, t, r);
      }
      static $() {
        return ["SendToUserToolCall|1 args #0|2 result #1", o_, c_];
      }
    }
    class m_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class d_ extends m_ {
      constructor(t) {
        super(), this.truncated = !1, this.truncatedBy = "", this.totalLines = 0, this.outputLines = 0, this.outputBytes = 0, this.firstLineExceedsLimit = !1, this.lastLinePartial = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d_, t, r);
      }
      static $() {
        return ["PiTruncation|1 truncated 8|2 truncated_by 9|3 total_lines 13|4 output_lines 13|5 output_bytes 13|6 max_lines 13?|7 max_bytes 13?|8 first_line_exceeds_limit 8|9 last_line_partial 8"];
      }
    }
    class f_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class p_ extends f_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p_, t, r);
      }
      static $() {
        return ["PiReadToolCall|1 args #0|2 result #1", h_, g_];
      }
    }
    class h_ extends f_ {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h_, t, r);
      }
      static $() {
        return ["PiReadToolArgs|1 path 9|2 offset 5?|3 limit 5?"];
      }
    }
    class g_ extends f_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g_, t, r);
      }
      static $() {
        return ["PiReadToolResult|1 success #0 result|2 error #1 result", __, y_];
      }
    }
    class __ extends f_ {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new __().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new __().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new __().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(__, t, r);
      }
      static $() {
        return ["PiReadToolSuccess|1 output 9|2 truncation #0?", d_];
      }
    }
    class y_ extends f_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y_, t, r);
      }
      static $() {
        return ["PiReadToolError|1 error 9"];
      }
    }
    class w_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class J_ extends w_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J_, t, r);
      }
      static $() {
        return ["PiBashToolCall|1 args #0|2 result #1", S_, B_];
      }
    }
    class S_ extends w_ {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S_, t, r);
      }
      static $() {
        return ["PiBashToolArgs|1 command 9|2 timeout 1?"];
      }
    }
    class B_ extends w_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B_, t, r);
      }
      static $() {
        return ["PiBashToolResult|1 success #0 result|2 error #1 result", q_, b_];
      }
    }
    class q_ extends w_ {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q_, t, r);
      }
      static $() {
        return ["PiBashToolSuccess|1 output 9|2 truncation #0?|3 full_output_path 9?", d_];
      }
    }
    class b_ extends w_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b_, t, r);
      }
      static $() {
        return ["PiBashToolError|1 error 9|2 truncation #0?|3 full_output_path 9?", d_];
      }
    }
    class v_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class k_ extends v_ {
      constructor(t) {
        super(), this.oldText = "", this.newText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k_, t, r);
      }
      static $() {
        return ["PiEditReplacement|1 old_text 9|2 new_text 9"];
      }
    }
    class P_ extends v_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P_, t, r);
      }
      static $() {
        return ["PiEditToolCall|1 args #0|2 result #1", I_, T_];
      }
    }
    class I_ extends v_ {
      constructor(t) {
        super(), this.path = "", this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I_, t, r);
      }
      static $() {
        return ["PiEditToolArgs|1 path 9|2 edits #0*", k_];
      }
    }
    class T_ extends v_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T_, t, r);
      }
      static $() {
        return ["PiEditToolResult|1 success #0 result|2 error #1 result|3 rejected #2 result", x_, E_, R_];
      }
    }
    class x_ extends v_ {
      constructor(t) {
        super(), this.output = "", this.diff = "", this.patch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x_, t, r);
      }
      static $() {
        return ["PiEditToolSuccess|1 output 9|2 diff 9|3 patch 9|4 first_changed_line 13?"];
      }
    }
    class E_ extends v_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E_, t, r);
      }
      static $() {
        return ["PiEditToolError|1 error 9"];
      }
    }
    class R_ extends v_ {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R_, t, r);
      }
      static $() {
        return ["PiEditToolRejected|1 reason 9"];
      }
    }
    class C_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class U_ extends C_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U_, t, r);
      }
      static $() {
        return ["PiWriteToolCall|1 args #0|2 result #1", A_, O_];
      }
    }
    class A_ extends C_ {
      constructor(t) {
        super(), this.path = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A_, t, r);
      }
      static $() {
        return ["PiWriteToolArgs|1 path 9|2 content 9"];
      }
    }
    class O_ extends C_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O_, t, r);
      }
      static $() {
        return ["PiWriteToolResult|1 success #0 result|2 error #1 result|3 rejected #2 result", N_, M_, $_];
      }
    }
    class N_ extends C_ {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N_, t, r);
      }
      static $() {
        return ["PiWriteToolSuccess|1 output 9"];
      }
    }
    class M_ extends C_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M_, t, r);
      }
      static $() {
        return ["PiWriteToolError|1 error 9"];
      }
    }
    class $_ extends C_ {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($_, t, r);
      }
      static $() {
        return ["PiWriteToolRejected|1 reason 9"];
      }
    }
    class D_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class F_ extends D_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F_, t, r);
      }
      static $() {
        return ["PiGrepToolCall|1 args #0|2 result #1", L_, G_];
      }
    }
    class L_ extends D_ {
      constructor(t) {
        super(), this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L_, t, r);
      }
      static $() {
        return ["PiGrepToolArgs|1 pattern 9|2 path 9?|3 glob 9?|4 ignore_case 8?|5 literal 8?|6 context 5?|7 limit 5?"];
      }
    }
    class G_ extends D_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G_, t, r);
      }
      static $() {
        return ["PiGrepToolResult|1 success #0 result|2 error #1 result", z_, K_];
      }
    }
    class z_ extends D_ {
      constructor(t) {
        super(), this.output = "", this.linesTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z_, t, r);
      }
      static $() {
        return ["PiGrepToolSuccess|1 output 9|2 truncation #0?|3 match_limit_reached 13?|4 lines_truncated 8", d_];
      }
    }
    class K_ extends D_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K_, t, r);
      }
      static $() {
        return ["PiGrepToolError|1 error 9"];
      }
    }
    class j_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class V_ extends j_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V_, t, r);
      }
      static $() {
        return ["PiFindToolCall|1 args #0|2 result #1", H_, W_];
      }
    }
    class H_ extends j_ {
      constructor(t) {
        super(), this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H_, t, r);
      }
      static $() {
        return ["PiFindToolArgs|1 pattern 9|2 path 9?|3 limit 5?"];
      }
    }
    class W_ extends j_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W_, t, r);
      }
      static $() {
        return ["PiFindToolResult|1 success #0 result|2 error #1 result", Q_, Y_];
      }
    }
    class Q_ extends j_ {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q_, t, r);
      }
      static $() {
        return ["PiFindToolSuccess|1 output 9|2 truncation #0?|3 result_limit_reached 13?", d_];
      }
    }
    class Y_ extends j_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y_, t, r);
      }
      static $() {
        return ["PiFindToolError|1 error 9"];
      }
    }
    class X_ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Z_ extends X_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z_().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z_().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z_().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z_, t, r);
      }
      static $() {
        return ["PiLsToolCall|1 args #0|2 result #1", ty, ry];
      }
    }
    class ty extends X_ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ty().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ty().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ty().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ty, t, r);
      }
      static $() {
        return ["PiLsToolArgs|1 path 9?|2 limit 5?"];
      }
    }
    class ry extends X_ {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ry().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ry().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ry().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ry, t, r);
      }
      static $() {
        return ["PiLsToolResult|1 success #0 result|2 error #1 result", ey, ny];
      }
    }
    class ey extends X_ {
      constructor(t) {
        super(), this.output = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ey().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ey().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ey().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ey, t, r);
      }
      static $() {
        return ["PiLsToolSuccess|1 output 9|2 truncation #0?|3 entry_limit_reached 13?", d_];
      }
    }
    class ny extends X_ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ny().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ny().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ny().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ny, t, r);
      }
      static $() {
        return ["PiLsToolError|1 error 9"];
      }
    }
    class sy extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class iy extends sy {
      constructor(t) {
        super(), this.toolCallId = "", this.target = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iy, t, r);
      }
      static $() {
        return ["ConnectScmArgs|1 tool_call_id 9|2 github #0 target|3 gitlab #1 target|4 bitbucket #2 target|5 azure_devops #3 target|6 reconnect 8?|7 repo_url 9?|8 instance_host 9?", cy, oy, ay, uy];
      }
    }
    class oy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oy, t, r);
      }
      static $() {
        return ["ConnectScmGitlab|1 instance_id 9?"];
      }
    }
    class ay extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ay().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ay().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ay().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ay, t, r);
      }
      static $() {
        return ["ConnectScmBitbucket|1 instance_id 9?"];
      }
    }
    class uy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uy, t, r);
      }
      static $() {
        return ["ConnectScmAzureDevops"];
      }
    }
    class cy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cy, t, r);
      }
      static $() {
        return ["ConnectScmGithub|1 repository #0|2 ghe_application 9?", ly];
      }
    }
    class ly extends sy {
      constructor(t) {
        super(), this.owner = "", this.repo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ly().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ly().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ly().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ly, t, r);
      }
      static $() {
        return ["ConnectScmGithubRepository|1 owner 9|2 repo 9"];
      }
    }
    class my extends sy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new my().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new my().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new my().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(my, t, r);
      }
      static $() {
        return ["ConnectScmResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 scm_target 9?", dy, fy, py];
      }
    }
    class dy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dy, t, r);
      }
      static $() {
        return ["ConnectScmSuccess"];
      }
    }
    class fy extends sy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fy, t, r);
      }
      static $() {
        return ["ConnectScmError|1 error 9"];
      }
    }
    class py extends sy {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new py().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new py().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new py().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(py, t, r);
      }
      static $() {
        return ["ConnectScmRejected|1 reason 9"];
      }
    }
    class hy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hy, t, r);
      }
      static $() {
        return ["ConnectScmToolCall|1 args #0|2 result #1", iy, my];
      }
    }
    class gy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gy, t, r);
      }
      static $() {
        return ["ConnectScmRequestQuery|1 args #0", iy];
      }
    }
    class _y extends sy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _y().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _y().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _y().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_y, t, r);
      }
      static $() {
        return ["ConnectScmRequestResponse|1 approved #0 result|2 rejected #1 result|3 failed #2 result", yy, wy, Jy];
      }
    }
    class yy extends sy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yy, t, r);
      }
      static $() {
        return ["ConnectScmRequestResponse.Approved|1 scm_target 9?"];
      }
    }
    class wy extends sy {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wy, t, r);
      }
      static $() {
        return ["ConnectScmRequestResponse.Rejected|1 reason 9|2 recorded_args #0?", iy];
      }
    }
    class Jy extends sy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jy, t, r);
      }
      static $() {
        return ["ConnectScmRequestResponse.Failed|1 error 9"];
      }
    }
    const Sy = "agent.v1.";