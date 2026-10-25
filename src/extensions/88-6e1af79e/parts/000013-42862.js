42862(e, t, r) {
    r.d(t, {
      DY: () => I,
      G1: () => d,
      Gv: () => N,
      Hl: () => C,
      I: () => X,
      M: () => x,
      MC: () => de,
      Qm: () => ue,
      Rb: () => L,
      Uj: () => he,
      Zm: () => B,
      aB: () => P,
      ev: () => O,
      kj: () => oe,
      kp: () => ae,
      kz: () => pe,
      s6: () => $,
      tf: () => h,
      vG: () => D,
      wC: () => Y,
      wD: () => se,
      wt: () => R,
      ye: () => le
    });
    var s = r(13342),
      n = r(34175),
      i = r(95961),
      o = r(11197),
      a = r(24513),
      c = r(8592);
    const l = "aiserver.v1.";
    class u extends c.HL {
      static get runtime() {
        return (0, c.kU)(this, "runtime", s.proto3);
      }
      static $p() {
        return l;
      }
    }
    var d = (0, c.QT)(s.proto3, l, "McpToolCaller", [[0, "UNSPECIFIED"], [1, "IDE"], [2, "GLASS"], [3, "AGENT_HOST_LOCAL_LOOP"]], 1),
      h = (0, c.QT)(s.proto3, l, "McpPlacement", [[0, "UNSPECIFIED"], [1, "SERVER"], [2, "CLIENT"], [3, "UNDECIDED"]], 1),
      p = (0, c.QT)(s.proto3, l, "McpPlacementSource", [[0, "UNSPECIFIED"], [1, "EXPLICIT"], [2, "TEAM_DEFAULT"], [3, "PROBE"], [4, "MANUAL"], [5, "LOGIN"], [6, "CLIENT_PROBE"], [7, "NONE"], [8, "LOCAL_OVERRIDE"]], 1),
      f = (0, c.QT)(s.proto3, l, "McpLocalOverride", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "OWNER"], [3, "TEAM_ADMIN"]], 1),
      m = (0, c.QT)(s.proto3, l, "McpPlacementProbe", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "SERVER_CAPABLE"], [3, "UNREACHABLE"], [4, "INCONCLUSIVE"]], 1),
      g = (0, c.QT)(s.proto3, l, "McpPlacementRequestSource", [[0, "UNSPECIFIED"], [1, "MANUAL"], [2, "CLIENT_PROBE"]], 1),
      v = (0, c.QT)(s.proto3, l, "McpRowKind", [[0, "UNSPECIFIED"], [1, "PLUGIN"], [2, "CUSTOM"], [3, "TEAM"]], 1),
      w = (0, c.QT)(s.proto3, l, "McpLocalOverrideChange", [[0, "UNSPECIFIED"], [1, "SET"], [2, "CLEAR"]], 1),
      S = (0, c.QT)(s.proto3, l, "AddMcpServerSurface", [[0, "UNSPECIFIED"], [1, "CUSTOMIZE"], [2, "CUSTOMIZE_MOVE_LOCAL"], [3, "AUTOMATIONS"]], 1),
      y = (0, c.QT)(s.proto3, l, "AddMcpServerRefusalReason", [[0, "UNSPECIFIED"], [1, "NAME_TAKEN"], [2, "URL_TAKEN"], [3, "URL_PROVIDED"], [4, "TEAM_POLICY"], [5, "TEAM_CLIENT_PLACEMENT"], [6, "LIMIT_REACHED"]], 1);
    class I extends u {
      constructor(e) {
        super(), this.serverIdentifiers = [], s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(I, e, t);
      }
      static $() {
        return ["ListMcpToolsRequest|1 server_identifiers 9*|2 mcp_config_json 9?"];
      }
    }
    class C extends u {
      constructor(e) {
        super(), this.servers = [], s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(C, e, t);
      }
      static $() {
        return ["ListMcpToolsResponse|1 servers #0*", E];
      }
    }
    class E extends u {
      constructor(e) {
        super(), this.serverIdentifier = "", this.status = "", this.tools = [], this.accountLabel = "", this.rowServerIdentifier = "", this.servedBy = i.JLr.UNSPECIFIED, this.placement = h.UNSPECIFIED, this.url = "", this.placementSource = p.UNSPECIFIED, this.placementProbe = m.UNSPECIFIED, this.placementProbeReason = "", this.overriddenDeclaredPlacement = !1, this.rowKind = v.UNSPECIFIED, this.displayName = "", this.localOverride = f.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(E, e, t);
      }
      static $() {
        return ["ListMcpToolsResponse.Server|1 server_identifier 9|2 status 9|3 tools #0*|4 account_label 9|5 row_server_identifier 9|6 served_by #1|7 placement #2|8 url 9|9 placement_source #3|10 placement_probe #4|11 placement_probe_reason 9|12 overridden_declared_placement 8|13 row_kind #5|14 viewer_can_decide 8?|15 instructions 9?|16 plugin 9?|17 marketplace 9?|18 plugin_db_id 9?|19 marketplace_id 9?|20 display_name 9|21 grok_connector_id 9?|22 local_override #6", n.gd, i.JLr, h, p, m, v, f];
      }
    }
    class P extends u {
      constructor(e) {
        super(), this.serverIdentifier = "", this.toolName = "", this.accountKey = "", this.toolCallId = "", this.conversationId = "", this.caller = d.UNSPECIFIED, this.deviceTag = "", this.clientApproved = !1, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(P, e, t);
      }
      static $() {
        return ["CallMcpToolRequest|1 server_identifier 9|2 tool_name 9|3 args #0|4 account_key 9|5 tool_call_id 9|6 conversation_id 9|7 caller #1|8 device_tag 9|9 client_approved 8|10 mcp_config_json 9?", s.Struct, d];
      }
    }
    class M extends u {
      constructor(e) {
        super(), this.progress = 0, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(M, e, t);
      }
      static $() {
        return ["McpToolCallProgress|1 progress 1|2 total 1?|3 message 9?"];
      }
    }
    class k extends u {
      constructor(e) {
        super(), this.requestId = "", this.message = "", this.requestedSchemaJson = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(k, e, t);
      }
      static $() {
        return ["McpElicitationRequest|1 request_id 9|2 message 9|3 requested_schema_json 9"];
      }
    }
    class _ extends u {
      constructor(e) {
        super(), this.reason = R.UNSPECIFIED, this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(_, e, t);
      }
      static $() {
        return ["NotReachableFromBackend|1 reason #0|2 detail 9", R];
      }
    }
    var R = (0, c.QT)(s.proto3, l, "NotReachableFromBackend.Reason", [[0, "UNSPECIFIED"], [1, "DNS"], [2, "CONNECTION_REFUSED"], [3, "TLS"], [4, "TIMEOUT"], [5, "HTTP_5XX"], [6, "OTHER"]], 1);
    class b extends u {
      constructor(e) {
        super(), this.servedBy = i.JLr.UNSPECIFIED, this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(b, e, t);
      }
      static $() {
        return ["McpToolNeedsAuth|1 served_by #0|2 detail 9", i.JLr];
      }
    }
    class q extends u {
      constructor(e) {
        super(), this.servedBy = i.JLr.UNSPECIFIED, this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(q, e, t);
      }
      static $() {
        return ["McpToolNotRoutable|1 served_by #0|2 detail 9", i.JLr];
      }
    }
    class J extends u {
      constructor(e) {
        super(), this.placement = h.UNSPECIFIED, this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(J, e, t);
      }
      static $() {
        return ["McpToolNotDialed|1 placement #0|2 detail 9", h];
      }
    }
    class A extends u {
      constructor(e) {
        super(), this.outcome = {
          case: void 0
        }, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(A, e, t);
      }
      static $() {
        return ["CallMcpToolOutcome|1 result #0 outcome|2 not_reachable #1 outcome|3 needs_auth #2 outcome|4 not_routable #3 outcome|5 not_dialed #4 outcome", o.iz, _, b, q, J];
      }
    }
    class T extends u {
      constructor(e) {
        super(), this.requestId = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(T, e, t);
      }
      static $() {
        return ["McpElicitationClosed|1 request_id 9"];
      }
    }
    class N extends u {
      constructor(e) {
        super(), this.event = {
          case: void 0
        }, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(N, e, t);
      }
      static $() {
        return ["CallMcpToolResponse|1 progress #0 event|2 elicitation_request #1 event|3 outcome #2 event|4 elicitation_closed #3 event", M, k, A, T];
      }
    }
    class D extends u {
      constructor(e) {
        super(), this.action = x.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(D, e, t);
      }
      static $() {
        return ["McpElicitationResponse|1 action #0|2 content #1", x, s.Struct];
      }
    }
    var x = (0, c.QT)(s.proto3, l, "McpElicitationResponse.Action", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "DECLINE"], [3, "CANCEL"]], 1);
    class L extends u {
      constructor(e) {
        super(), this.toolCallId = "", this.requestId = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(L, e, t);
      }
      static $() {
        return ["RespondToMcpElicitationRequest|1 tool_call_id 9|2 request_id 9|3 response #0", D];
      }
    }
    class B extends u {
      constructor(e) {
        super(), this.status = U.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(B, e, t);
      }
      static $() {
        return ["RespondToMcpElicitationResponse|1 status #0", U];
      }
    }
    var U = (0, c.QT)(s.proto3, l, "RespondToMcpElicitationResponse.Status", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"], [3, "ALREADY_RESOLVED"], [4, "NOT_IMPLEMENTED"]], 1);
    class O extends u {
      constructor(e) {
        super(), this.serverUrl = "", this.refreshToken = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(O, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantRequest|1 server_url 9|2 refresh_token 9|3 client_information #0", a.Im];
      }
    }
    class F extends u {
      constructor(e) {
        super(), this.method = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(F, e, t);
      }
      static $() {
        return ["McpToolServiceNotImplemented|1 method 9"];
      }
    }
    class $ extends u {
      constructor(e) {
        super(), this.outcome = {
          case: void 0
        }, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals($, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse|1 migrated #0 outcome|2 server_copy_kept #1 outcome|3 invalid_grant #2 outcome|4 reuse_detected #3 outcome|5 provider_error #4 outcome|6 rejected_grok_row #5 outcome|7 not_implemented #6 outcome|8 persist_failed #7 outcome|9 rejected_client_placed #8 outcome", j, K, W, G, H, z, F, Q, V];
      }
    }
    class j extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(j, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.Migrated"];
      }
    }
    class K extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(K, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.ServerCopyKept"];
      }
    }
    class W extends u {
      constructor(e) {
        super(), this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(W, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.InvalidGrant|1 detail 9"];
      }
    }
    class G extends u {
      constructor(e) {
        super(), this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(G, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.ReuseDetected|1 detail 9"];
      }
    }
    class H extends u {
      constructor(e) {
        super(), this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(H, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.ProviderError|1 detail 9"];
      }
    }
    class z extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(z, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.RejectedGrokRow"];
      }
    }
    class Q extends u {
      constructor(e) {
        super(), this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(Q, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.PersistFailed|1 detail 9"];
      }
    }
    class V extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(V, e, t);
      }
      static $() {
        return ["MigrateMcpOAuthGrantResponse.RejectedClientPlaced"];
      }
    }
    class X extends u {
      constructor(e) {
        super(), this.serverIdentifier = "", this.placement = h.UNSPECIFIED, this.source = g.UNSPECIFIED, this.localOverride = w.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(X, e, t);
      }
      static $() {
        return ["SetMcpServerPlacementRequest|1 server_identifier 9|2 placement #0|3 source #1|4 local_override #2", h, g, w];
      }
    }
    class Y extends u {
      constructor(e) {
        super(), this.outcome = {
          case: void 0
        }, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(Y, e, t);
      }
      static $() {
        return ["SetMcpServerPlacementResponse|1 updated #0 outcome|2 precondition_failed #1 outcome|3 rejected_declared_placement #2 outcome|4 rejected_grok_row #3 outcome|5 not_implemented #4 outcome", Z, ee, te, re, F];
      }
    }
    class Z extends u {
      constructor(e) {
        super(), this.placement = h.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(Z, e, t);
      }
      static $() {
        return ["SetMcpServerPlacementResponse.Updated|1 placement #0", h];
      }
    }
    class ee extends u {
      constructor(e) {
        super(), this.detail = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(ee, e, t);
      }
      static $() {
        return ["SetMcpServerPlacementResponse.PreconditionFailed|1 detail 9"];
      }
    }
    class te extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(te, e, t);
      }
      static $() {
        return ["SetMcpServerPlacementResponse.RejectedDeclaredPlacement"];
      }
    }
    class re extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(re, e, t);
      }
      static $() {
        return ["SetMcpServerPlacementResponse.RejectedGrokRow"];
      }
    }
    class se extends u {
      constructor(e) {
        super(), this.name = "", this.serverConfigJson = "", this.surface = S.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(se, e, t);
      }
      static $() {
        return ["AddMcpServerRequest|1 name 9|2 server_config_json 9|3 surface #0", S];
      }
    }
    class ne extends u {
      constructor(e) {
        super(), this.reason = y.UNSPECIFIED, this.message = "", this.existingServerName = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(ne, e, t);
      }
      static $() {
        return ["AddMcpServerRefused|1 reason #0|2 message 9|3 existing_server_name 9", y];
      }
    }
    class ie extends u {
      constructor(e) {
        super(), this.serverId = s.protoInt64.zero, this.name = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(ie, e, t);
      }
      static $() {
        return ["AddMcpServerAdded|1 server_id 3|2 name 9"];
      }
    }
    class oe extends u {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(oe, e, t);
      }
      static $() {
        return ["AddMcpServerResponse|1 added #0 result|2 refused #1 result", ie, ne];
      }
    }
    class ae extends u {
      constructor(e) {
        super(), this.serverId = s.protoInt64.zero, this.name = "", this.serverConfigJson = "", this.surface = S.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(ae, e, t);
      }
      static $() {
        return ["UpdateMcpServerRequest|1 server_id 3|2 name 9|3 server_config_json 9|4 surface #0", S];
      }
    }
    class ce extends u {
      constructor(e) {
        super(), this.serverId = s.protoInt64.zero, this.name = "", this.signedOut = !1, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(ce, e, t);
      }
      static $() {
        return ["UpdateMcpServerUpdated|1 server_id 3|2 name 9|3 signed_out 8"];
      }
    }
    class le extends u {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(le, e, t);
      }
      static $() {
        return ["UpdateMcpServerResponse|1 updated #0 result|2 refused #1 result", ce, ne];
      }
    }
    class ue extends u {
      constructor(e) {
        super(), this.serverId = s.protoInt64.zero, this.surface = S.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(ue, e, t);
      }
      static $() {
        return ["DeleteMcpServerRequest|1 server_id 3|2 surface #0", S];
      }
    }
    class de extends u {
      constructor(e) {
        super(), this.signedOut = !1, this.signInKeptFor = "", s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(de, e, t);
      }
      static $() {
        return ["DeleteMcpServerResponse|1 signed_out 8|2 sign_in_kept_for 9"];
      }
    }
    class he extends u {
      constructor(e) {
        super(), this.serverId = s.protoInt64.zero, this.enabled = !1, this.surface = S.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(he, e, t);
      }
      static $() {
        return ["SetMcpServerEnabledRequest|1 server_id 3|2 enabled 8|3 surface #0", S];
      }
    }
    class pe extends u {
      constructor(e) {
        super(), s.proto3.util.initPartial(e, this);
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
        return s.proto3.util.equals(pe, e, t);
      }
      static $() {
        return ["SetMcpServerEnabledResponse"];
      }
    }
  }