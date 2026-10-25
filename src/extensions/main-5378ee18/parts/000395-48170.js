48170(e, t, r) {
      "use strict";

      r.d(t, {
        Ih: () => a,
        Jo: () => d,
        a0: () => l,
        bK: () => u,
        gz: () => m,
        iY: () => p,
        vR: () => h,
        zC: () => c
      });
      var n = r(13342),
        o = r(76222),
        s = r(8592);
      class i extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class a extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CreatePlanToolCall|1 args #0|2 result #1", c, u];
        }
      }
      class l extends i {
        constructor(e) {
          super(), this.name = "", this.todos = [], n.proto3.util.initPartial(e, this);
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
          return ["Phase|1 name 9|2 todos #0*", o.kW];
        }
      }
      class c extends i {
        constructor(e) {
          super(), this.plan = "", this.todos = [], this.overview = "", this.name = "", this.isProject = !1, this.phases = [], n.proto3.util.initPartial(e, this);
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
          return ["CreatePlanArgs|1 plan 9|2 todos #0*|3 overview 9|4 name 9|5 is_project 8|6 phases #1*", o.kW, l];
        }
      }
      class u extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, this.planUri = "", n.proto3.util.initPartial(e, this);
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
          return ["CreatePlanResult|1 success #0 result|2 error #1 result|3 plan_uri 9", d, p];
        }
      }
      class d extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CreatePlanSuccess"];
        }
      }
      class p extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["CreatePlanError|1 error 9"];
        }
      }
      class h extends i {
        constructor(e) {
          super(), this.toolCallId = "", n.proto3.util.initPartial(e, this);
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
          return ["CreatePlanRequestQuery|1 args #0|2 tool_call_id 9", c];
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
          return ["CreatePlanRequestResponse|1 result #0", u];
        }
      }
    },
    43955(e, t, r) {
      "use strict";

      r.d(t, {
        DX: () => h,
        Xo: () => u,
        _u: () => d,
        f5: () => p,
        gv: () => a,
        i9: () => l,
        uT: () => c
      });
      var n = r(13342),
        o = r(8592);
      const s = "agent.v1.";
      class i extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return s;
        }
      }
      var a = (0, o.QT)(n.proto3, s, "CursorRuleSource", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "USER"]], 1);
      class l extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CursorRuleTypeGlobal"];
        }
      }
      class c extends i {
        constructor(e) {
          super(), this.globs = [], n.proto3.util.initPartial(e, this);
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
          return ["CursorRuleTypeFileGlobs|1 globs 9*"];
        }
      }
      class u extends i {
        constructor(e) {
          super(), this.description = "", n.proto3.util.initPartial(e, this);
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
          return ["CursorRuleTypeAgentFetched|1 description 9"];
        }
      }
      class d extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CursorRuleTypeManuallyAttached"];
        }
      }
      class p extends i {
        constructor(e) {
          super(), this.type = {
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
          return ["CursorRuleType|1 global #0 type|2 file_globbed #1 type|3 agent_fetched #2 type|4 manually_attached #3 type", l, c, u, d];
        }
      }
      class h extends i {
        constructor(e) {
          super(), this.fullPath = "", this.content = "", this.source = a.UNSPECIFIED, this.environments = [], this.disabledEnvironments = [], this.scopedTo = [], this.frontmatter = "", this.warnings = [], n.proto3.util.initPartial(e, this);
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
          return ["CursorRule|1 full_path 9|2 content 9|3 type #0|4 source #1|5 git_remote_origin 9?|6 parse_error 9?|7 environments 9*|8 disabled_environments 9*|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 scoped_to 9*|14 frontmatter 9|15 is_required 8?|16 warnings 9*", p, a];
        }
      }
    },
    19260(e, t, r) {
      "use strict";

      r.d(t, {
        GU: () => m,
        LX: () => u,
        Pi: () => a,
        QG: () => d,
        dn: () => i,
        fl: () => l,
        iq: () => h,
        n0: () => c,
        vX: () => p
      });
      var n = r(13342),
        o = r(8592);
      class s extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class i extends s {
        constructor(e) {
          super(), this.path = "", this.toolCallId = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteArgs|1 path 9|2 tool_call_id 9"];
        }
      }
      class a extends s {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["DeleteResult|1 success #0 result|2 file_not_found #1 result|3 not_file #2 result|4 permission_denied #3 result|5 file_busy #4 result|6 rejected #5 result|7 error #6 result", l, c, u, d, p, h, m];
        }
      }
      class l extends s {
        constructor(e) {
          super(), this.path = "", this.deletedFile = "", this.fileSize = n.protoInt64.zero, this.prevContent = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteSuccess|1 path 9|2 deleted_file 9|3 file_size 3|4 prev_content 9"];
        }
      }
      class c extends s {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteFileNotFound|1 path 9"];
        }
      }
      class u extends s {
        constructor(e) {
          super(), this.path = "", this.actualType = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteNotFile|1 path 9|2 actual_type 9"];
        }
      }
      class d extends s {
        constructor(e) {
          super(), this.path = "", this.clientVisibleError = "", this.isReadonly = !1, n.proto3.util.initPartial(e, this);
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
          return ["DeletePermissionDenied|1 path 9|2 client_visible_error 9|3 is_readonly 8"];
        }
      }
      class p extends s {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteFileBusy|1 path 9"];
        }
      }
      class h extends s {
        constructor(e) {
          super(), this.path = "", this.reason = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteRejected|1 path 9|2 reason 9"];
        }
      }
      class m extends s {
        constructor(e) {
          super(), this.path = "", this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteError|1 path 9|2 error 9"];
        }
      }
    },
    50565(e, t, r) {
      "use strict";

      r.d(t, {
        Y: () => a
      });
      var n = r(13342),
        o = r(19260),
        s = r(8592);
      class i extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class a extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DeleteToolCall|1 args #0|2 result #1", o.dn, o.Pi];
        }
      }
    },
    26885(e, t, r) {
      "use strict";

      r.d(t, {
        Ek: () => u,
        Ho: () => h,
        J6: () => m,
        Mu: () => f,
        RP: () => g,
        _B: () => c,
        a1: () => d,
        h_: () => l,
        oQ: () => p
      });
      var n = r(13342),
        o = r(64500),
        s = r(8592);
      const i = "agent.v1.";
      class a extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return i;
        }
      }
      var l = (0, s.QT)(n.proto3, i, "DiagnosticSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFORMATION"], [4, "HINT"]], 1);
      class c extends a {
        constructor(e) {
          super(), this.path = "", this.toolCallId = "", n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsArgs|1 path 9|2 tool_call_id 9"];
        }
      }
      class u extends a {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result", d, h, m, f, g];
        }
      }
      class d extends a {
        constructor(e) {
          super(), this.path = "", this.diagnostics = [], this.totalDiagnostics = 0, n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsSuccess|1 path 9|2 diagnostics #0*|3 total_diagnostics 5", p];
        }
      }
      class p extends a {
        constructor(e) {
          super(), this.severity = l.UNSPECIFIED, this.message = "", this.source = "", this.code = "", this.isStale = !1, n.proto3.util.initPartial(e, this);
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
          return ["Diagnostic|1 severity #0|2 range #1|3 message 9|4 source 9|5 code 9|6 is_stale 8", l, o.Q6];
        }
      }
      class h extends a {
        constructor(e) {
          super(), this.path = "", this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsError|1 path 9|2 error 9"];
        }
      }
      class m extends a {
        constructor(e) {
          super(), this.path = "", this.reason = "", n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsRejected|1 path 9|2 reason 9"];
        }
      }
      class f extends a {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsFileNotFound|1 path 9"];
        }
      }
      class g extends a {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["DiagnosticsPermissionDenied|1 path 9"];
        }
      }
    },
    55525(e, t, r) {
      "use strict";

      r.d(t, {
        Kn: () => u,
        M2: () => c,
        TR: () => i,
        dT: () => l,
        xc: () => a
      });
      var n = r(13342),
        o = r(8592);
      class s extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class i extends s {
        constructor(e) {
          super(), this.toolCallId = "", this.prUrl = "", this.addLabels = [], this.removeLabels = [], n.proto3.util.initPartial(e, this);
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
          return ["EditPrLabelsArgs|1 tool_call_id 9|2 pr_url 9|4 add_labels 9*|5 remove_labels 9*"];
        }
      }
      class a extends s {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["EditPrLabelsResult|1 success #0 result|2 error #1 result", l, c];
        }
      }
      class l extends s {
        constructor(e) {
          super(), this.prUrl = "", this.prNumber = 0, this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["EditPrLabelsSuccess|1 pr_url 9|2 pr_number 5|3 message 9"];
        }
      }
      class c extends s {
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
          return ["EditPrLabelsError|1 error 9"];
        }
      }
      class u extends s {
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
          return ["EditPrLabelsToolCall|1 args #0|2 result #1", i, a];
        }
      }
    },
    6450(e, t, r) {
      "use strict";

      r.d(t, {
        F: () => h,
        Kc: () => a,
        SG: () => l,
        T6: () => m,
        fw: () => f,
        g$: () => i,
        kF: () => c,
        nF: () => u,
        pl: () => p,
        uK: () => d
      });
      var n = r(13342),
        o = r(8592);
      class s extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class i extends s {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["EditArgs|1 path 9|6 stream_content 9?"];
        }
      }
      class a extends s {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["EditResult|1 success #0 result|2 file_not_found #1 result|3 read_permission_denied #2 result|4 write_permission_denied #3 result|6 rejected #4 result|7 error #5 result", l, c, u, d, p, h];
        }
      }
      class l extends s {
        constructor(e) {
          super(), this.path = "", this.afterFullFileContent = "", n.proto3.util.initPartial(e, this);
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
          return ["EditSuccess|1 path 9|3 lines_added 5?|4 lines_removed 5?|5 diff_string 9?|6 before_full_file_content 9?|7 after_full_file_content 9|8 message 9?"];
        }
      }
      class c extends s {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["EditFileNotFound|1 path 9"];
        }
      }
      class u extends s {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["EditReadPermissionDenied|1 path 9"];
        }
      }
      class d extends s {
        constructor(e) {
          super(), this.path = "", this.error = "", this.isReadonly = !1, n.proto3.util.initPartial(e, this);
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
          return ["EditWritePermissionDenied|1 path 9|2 error 9|3 is_readonly 8"];
        }
      }
      class p extends s {
        constructor(e) {
          super(), this.path = "", this.reason = "", n.proto3.util.initPartial(e, this);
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
          return ["EditRejected|1 path 9|2 reason 9"];
        }
      }
      class h extends s {
        constructor(e) {
          super(), this.path = "", this.error = "", n.proto3.util.initPartial(e, this);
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
          return ["EditError|1 path 9|2 error 9|5 model_visible_error 9?"];
        }
      }
      class m extends s {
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
          return ["EditToolCall|1 args #0|2 result #1", i, a];
        }
      }
      class f extends s {
        constructor(e) {
          super(), this.streamContentDelta = "", n.proto3.util.initPartial(e, this);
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
          return ["EditToolCallDelta|1 stream_content_delta 9"];
        }
      }
    }