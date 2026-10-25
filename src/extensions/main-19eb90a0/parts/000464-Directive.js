"use strict";

      r.d(t, {
        $T: () => C,
        $b: () => De,
        AY: () => pe,
        BW: () => se,
        BZ: () => D,
        CD: () => v,
        D7: () => Jt,
        EM: () => bt,
        Ev: () => vt,
        F0: () => Xt,
        Fg: () => ht,
        G_: () => Be,
        Gb: () => Ge,
        H0: () => Rt,
        Ht: () => k,
        Hz: () => J,
        IO: () => Mt,
        J3: () => qe,
        J4: () => Ee,
        J6: () => me,
        JK: () => Et,
        JW: () => Gt,
        Jn: () => ve,
        LX: () => Z,
        Lk: () => Vt,
        M: () => je,
        Ml: () => et,
        Mt: () => Ve,
        N9: () => F,
        NX: () => I,
        NY: () => It,
        Nu: () => $t,
        OC: () => ue,
        OZ: () => At,
        Ot: () => we,
        P4: () => Yt,
        PF: () => rr,
        PY: () => Zt,
        Pg: () => Dt,
        Pi: () => A,
        Qf: () => _t,
        Qk: () => U,
        R1: () => q,
        TQ: () => P,
        Th: () => He,
        To: () => Ie,
        Tq: () => Ft,
        V4: () => le,
        VA: () => Ut,
        Wn: () => qt,
        X: () => tt,
        X7: () => Ke,
        XO: () => Y,
        Xi: () => xt,
        Yv: () => fe,
        ZS: () => xe,
        Zb: () => nr,
        Ze: () => b,
        Zg: () => er,
        Zi: () => Bt,
        aq: () => Ot,
        bq: () => $,
        bt: () => Wt,
        cK: () => N,
        c_: () => ut,
        cj: () => S,
        cp: () => Lt,
        cy: () => z,
        d9: () => ne,
        dC: () => Te,
        fF: () => mt,
        g6: () => y,
        gW: () => Kt,
        gv: () => de,
        hV: () => he,
        hq: () => Q,
        j$: () => Xe,
        j2: () => Ce,
        jz: () => T,
        k2: () => Fe,
        k4: () => dt,
        k9: () => ft,
        kc: () => ge,
        kr: () => _,
        ky: () => ye,
        lX: () => nt,
        m$: () => rt,
        mX: () => Ht,
        mY: () => be,
        mq: () => _e,
        n4: () => ke,
        nK: () => ze,
        nP: () => ee,
        oX: () => Ue,
        pI: () => L,
        pZ: () => at,
        re: () => X,
        s: () => Oe,
        tP: () => Qt,
        ty: () => Se,
        uQ: () => tr,
        uT: () => it,
        vC: () => pt,
        vG: () => Le,
        vb: () => $e,
        vq: () => Re,
        w3: () => g,
        wy: () => x,
        x5: () => Me,
        yE: () => Nt,
        yu: () => Ne,
        z4: () => St,
        zF: () => O,
        zU: () => zt
      });
      var n = r(13342),
        s = r(69584),
        o = r(83133),
        i = r(86209),
        a = r(43955),
        c = r(89396),
        l = r(89582),
        u = r(5289),
        d = r(67918),
        p = r(38427),
        m = r(8592);
      const h = "agent.v1.";
      class f extends m.HL {
        static get runtime() {
          return (0, m.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return h;
        }
      }
      var g = (0, m.QT)(n.proto3, h, "SubagentInteractionPolicy", [[0, "UNSPECIFIED"], [1, "AUTO_REJECT"], [2, "BUBBLE_TO_PARENT"], [3, "SURFACE_TO_USER"]], 1),
        y = (0, m.QT)(n.proto3, h, "AgentHostSessionStatus", [[0, "UNSPECIFIED"], [1, "IDLE"], [2, "RUNNING"], [3, "AWAITING_INPUT"]], 1),
        w = (0, m.QT)(n.proto3, h, "AgentHostSkillSource", [[0, "UNSPECIFIED"], [1, "USER"], [2, "WORKSPACE"], [3, "NESTED_WORKSPACE"], [4, "TEAM"], [5, "BUILT_IN"], [6, "PLUGIN"]], 1),
        v = (0, m.QT)(n.proto3, h, "AgentHostSendDelivery", [[0, "UNSPECIFIED"], [1, "QUEUE"], [2, "NOW"], [3, "STEERED"], [4, "INTERRUPTED"]], 1),
        _ = (0, m.QT)(n.proto3, h, "AgentHostApprovalBlockReason", [[0, "UNSPECIFIED"], [1, "OUT_OF_WORKSPACE"], [2, "PROTECTED_CONFIG"], [3, "WORKSPACE_WRITE"]], 1),
        b = (0, m.QT)(n.proto3, h, "AgentHostApprovalHookSource", [[0, "UNSPECIFIED"], [1, "USER"], [2, "PROJECT"], [3, "ENTERPRISE"], [4, "TEAM"]], 1),
        S = (0, m.QT)(n.proto3, h, "AgentHostApprovalOperationType", [[0, "UNSPECIFIED"], [1, "WRITE"], [2, "READ"], [3, "SHELL"], [4, "DELETE"], [5, "MCP"]], 1),
        k = (0, m.QT)(n.proto3, h, "AgentHostInteractionResponseStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "ALREADY_RESOLVED"], [3, "NOT_FOUND"]], 1),
        I = (0, m.QT)(n.proto3, h, "AgentHostBackgroundWorkKind", [[0, "UNSPECIFIED"], [1, "SHELL"], [2, "SUBAGENT"]], 1),
        x = (0, m.QT)(n.proto3, h, "AgentHostBackgroundWorkState", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "QUEUED"]], 1),
        E = (0, m.QT)(n.proto3, h, "AgentHostShellLifecycleState", [[0, "UNSPECIFIED"], [1, "STARTING"], [2, "RUNNING"], [3, "EXITED"], [4, "ABORTED"]], 1),
        C = (0, m.QT)(n.proto3, h, "AgentHostGatewayRequestOutcome", [[0, "UNSPECIFIED"], [1, "OK"], [2, "HTTP_ERROR"], [3, "ERROR"], [4, "ABORTED"]], 1),
        T = (0, m.QT)(n.proto3, h, "AgentHostTurnOutcome", [[0, "UNSPECIFIED"], [1, "COMPLETED"], [2, "INTERRUPTED"], [3, "FAILED"]], 1),
        P = (0, m.QT)(n.proto3, h, "AgentHostTurnInterruptInitiator", [[0, "UNSPECIFIED"], [1, "USER_STOP"], [2, "FOLLOW_UP"], [3, "CLIENT_ERROR"], [4, "HOST"]], 1),
        A = (0, m.QT)(n.proto3, h, "AgentHostTurnStopReason", [[0, "UNSPECIFIED"], [1, "MAX_STEPS_REACHED"]], 1);
      class J extends f {
        constructor(e) {
          super(), this.sessionId = "", this.clientInstanceId = "", n.proto3.util.initPartial(e, this);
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
          return ["CreateAgentHostSessionRequest|1 session_id 9|2 initial_history #0?|3 session_options #1?|4 client_instance_id 9", s.Y9z, R];
        }
      }
      class R extends f {
        constructor(e) {
          super(), this.workspacePaths = [], this.hostedMcpLocalGrantIdentifiers = [], n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSessionOptions|1 workspace_paths 9*|2 worktree_main_path 9?|3 is_glass_root 8?|4 interaction_policy #0?|5 owning_project #1?|6 local_subagent_limits #2?|7 hosted_mcp_routing_enabled 8?|8 hosted_mcp_local_grant_identifiers 9*", g, M, B];
        }
      }
      class B extends f {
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
          return ["AgentHostLocalSubagentLimits|1 max_running 13?"];
        }
      }
      class M extends f {
        constructor(e) {
          super(), this.projectAgentId = "", n.proto3.util.initPartial(e, this);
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
          return ["AgentHostOwningProject|1 project_agent_id 9|2 project_name 9?"];
        }
      }
      class q extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CreateAgentHostSessionResponse"];
        }
      }
      class O extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["ForkAgentHostSessionRequest|1 session_id 9|2 through_turn_id 9?|3 workspace #0?", Q];
        }
      }
      class D extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["ForkAgentHostSessionResponse|1 session_id 9"];
        }
      }
      class N extends f {
        constructor(e) {
          super(), this.workspacePathsFilter = [], this.matchAnyWorkspaceRoot = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostSessionsRequest|1 include_children 8?|2 parent_session_id 9?|3 limit 13?|4 workspace_paths_filter 9*|5 match_any_workspace_root 8|6 owner_client_instance_id 9?|7 include_owner_unrooted_sessions 8?"];
        }
      }
      class U extends f {
        constructor(e) {
          super(), this.sessions = [], n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostSessionsResponse|1 sessions #0*", G];
        }
      }
      class F extends f {
        constructor(e) {
          super(), this.workspacePathsFilter = [], this.matchAnyWorkspaceRoot = !1, n.proto3.util.initPartial(e, this);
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
          return ["WatchAgentHostSessionsRequest|1 workspace_paths_filter 9*|2 match_any_workspace_root 8|3 owner_client_instance_id 9?|4 include_owner_unrooted_sessions 8?"];
        }
      }
      class $ extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["HasAgentHostSessionRequest|1 session_id 9"];
        }
      }
      class L extends f {
        constructor(e) {
          super(), this.exists = !1, n.proto3.util.initPartial(e, this);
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
          return ["HasAgentHostSessionResponse|1 exists 8"];
        }
      }
      class j extends f {
        constructor(e) {
          super(), this.parentSessionId = "", this.parentToolCallId = "", this.rootSessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["SessionParent|1 parent_session_id 9|2 parent_tool_call_id 9|3 root_session_id 9"];
        }
      }
      class G extends f {
        constructor(e) {
          super(), this.sessionId = "", this.status = y.UNSPECIFIED, this.lastEventId = n.protoInt64.zero, this.queuedTurnIds = [], n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSession|1 session_id 9|2 status #0|3 last_event_id 4|4 forked_from_session_id 9?|5 parent #1?|6 title 9?|7 updated_at #2?|8 model_id 9?|11 running_turn_id 9?|12 queued_turn_ids 9*|13 workspace #3?|15 requested_model #4?", y, j, n.Timestamp, Q, le];
        }
      }
      class z extends f {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["WatchAgentHostSessionsEvent|1 snapshot #0 event|2 added #1 event|3 updated #2 event|4 deleted #3 event|5 keepalive 8?", H, W, K, V];
        }
      }
      class H extends f {
        constructor(e) {
          super(), this.sessions = [], n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSessionsSnapshot|1 sessions #0*", G];
        }
      }
      class W extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSessionAdded|1 session #0", G];
        }
      }
      class K extends f {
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
          return ["AgentHostSessionUpdated|1 session #0", G];
        }
      }
      class V extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSessionDeleted|1 session_id 9"];
        }
      }
      class Y extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostWorkspacesRequest"];
        }
      }
      class Z extends f {
        constructor(e) {
          super(), this.workspaces = [], n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostWorkspacesResponse|1 workspaces #0*", Q];
        }
      }
      class Q extends f {
        constructor(e) {
          super(), this.workspacePaths = [], n.proto3.util.initPartial(e, this);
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
          return ["AgentHostWorkspace|1 workspace_paths 9*|2 worktree_main_path 9?|3 display_path 9?"];
        }
      }
      class X extends f {
        constructor(e) {
          super(), this.sessionId = "", this.workspacePaths = [], this.refresh = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostSkillsRequest|1 session_id 9|2 workspace_paths 9*|3 refresh 8"];
        }
      }
      class ee extends f {
        constructor(e) {
          super(), this.skills = [], this.scanErrors = [], this.workspacePaths = [], n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostSkillsResponse|1 skills #0*|2 scan_errors #1*|3 workspace_paths 9*", te, re];
        }
      }
      class te extends f {
        constructor(e) {
          super(), this.qualifiedName = "", this.isDefault = !1, this.source = w.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSkill|1 skill #0|2 qualified_name 9|3 is_default 8|4 source #1", o.Q, w];
        }
      }
      class re extends f {
        constructor(e) {
          super(), this.path = "", this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["AgentHostSkillScanError|1 path 9|2 message 9"];
        }
      }
      class ne extends f {
        constructor(e) {
          super(), this.refresh = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostModelsRequest|1 refresh 8"];
        }
      }
      class se extends f {
        constructor(e) {
          super(), this.models = [], n.proto3.util.initPartial(e, this);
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
          return ["ListAgentHostModelsResponse|1 models #0*|2 default_model_id 9?", oe];
        }
      }
      class oe extends f {
        constructor(e) {
          super(), this.modelId = "", this.displayName = "", this.parameters = [], this.variants = [], this.maxModeOnly = !1, n.proto3.util.initPartial(e, this);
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
          return ["AgentHostModel|1 model_id 9|2 display_name 9|3 context_token_limit 13?|4 parameters #0*|5 variants #1*|6 max_mode_only 8", ie, ce];
        }
      }
      class ie extends f {
        constructor(e) {
          super(), this.id = "", this.displayName = "", this.isCycleable = !1, this.isBoolean = !1, this.options = [], n.proto3.util.initPartial(e, this);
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
          return ["AgentHostModelParameter|1 id 9|2 display_name 9|3 is_cycleable 8|4 is_boolean 8|5 options #0*", ae];
        }
      }
      class ae extends f {
        constructor(e) {
          super(), this.value = "", this.displayName = "", this.increasesModelCost = !1, n.proto3.util.initPartial(e, this);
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
          return ["AgentHostModelParameterOption|1 value 9|2 display_name 9|3 increases_model_cost 8"];
        }
      }
      class ce extends f {
        constructor(e) {
          super(), this.parameters = [], this.isMaxMode = !1, this.isDefaultNonMax = !1, this.isDefaultMax = !1, n.proto3.util.initPartial(e, this);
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
          return ["AgentHostModelVariant|1 parameters #0*|2 is_max_mode 8|3 is_default_non_max 8|4 is_default_max 8", i.SR];
        }
      }
      class le extends f {
        constructor(e) {
          super(), this.modelId = "", this.maxMode = !1, this.parameters = [], n.proto3.util.initPartial(e, this);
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
          return ["AgentHostRequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*", i.SR];
        }
      }
      class ue extends f {
        constructor(e) {
          super(), this.modelId = "", this.currentParameters = [], this.changedParameters = [], this.maxMode = !1, n.proto3.util.initPartial(e, this);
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
          return ["ResolveAgentHostModelRequest|1 model_id 9|2 current_parameters #0*|3 changed_parameters #0*|4 max_mode 8", i.SR];
        }
      }
      class de extends f {
        constructor(e) {
          super(), this.unappliedParameterIds = [], n.proto3.util.initPartial(e, this);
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
          return ["ResolveAgentHostModelResponse|1 requested_model #0|2 unapplied_parameter_ids 9*", le];
        }
      }
      class pe extends f {
        constructor(e) {
          super(), this.sessionId = "", this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["SendAgentHostMessageRequest|1 session_id 9|2 text 9|3 model_id 9?|4 model_details #0?|5 turn_options #1?|6 requested_model #2?|7 message_id 9?|8 client_instance_id 9?", s.Gmx, mr, i.G4];
        }
      }
      class me extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["SendAgentHostActionRequest|1 session_id 9|2 action #0|3 model_id 9?|4 model_details #1?|5 turn_options #2?|6 requested_model #3?|7 base_history #4?|8 request_context_decoration #5?|9 delivery #6?|10 replace_queued_turn_id 9?|11 client_instance_id 9?", s.QFf, s.Gmx, mr, i.G4, s.Y9z, he, v];
        }
      }
      class he extends f {
        constructor(e) {
          super(), this.disabledTeamRules = [], this.appendedRules = [], this.filteredBrowserMcpProviderIds = [], this.prefetchFileUris = [], n.proto3.util.initPartial(e, this);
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
          return ["RequestContextDecoration|1 smart_mode_classifier_auto_mode_enabled 8?|2 disabled_team_rules 9*|3 admin_command_denylist #0?|4 commit_attribution_message 9?|5 pr_attribution_message 9?|6 mounted_agent_stores #1?|7 web_search_enabled 8?|8 web_fetch_enabled 8?|9 read_lints_enabled 8?|10 search_conversations_enabled 8?|11 appended_rules #2*|12 filtered_browser_mcp_provider_ids 9*|13 git_repo_branch_ancestry #3?|14 admin_permissions_auto_run #4?|15 user_permissions_auto_run #4?|16 project_permissions_auto_run #4?|17 hooks_config #5?|18 hooks_additional_context 9?|19 debug_mode_config #6?|20 recently_added_plugin #7?|21 prefetch_file_uris 9*|22 sandbox_enabled 8?", fe, ge, a.DX, ye, c.ag, c.Jy, c.TT, c.iT];
        }
      }
      class fe extends f {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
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
          return ["StringListOverlay|1 values 9*"];
        }
      }
      class ge extends f {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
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
          return ["MountedAgentStoreListOverlay|1 values #0*", c.Lz];
        }
      }
      class ye extends f {
        constructor(e) {
          super(), this.repoPath = "", this.currentBranch = "", this.isAncestor = !1, n.proto3.util.initPartial(e, this);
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
          return ["GitRepoBranchAncestry|1 repo_path 9|2 current_branch 9|3 is_ancestor 8"];
        }
      }
      class we extends f {
        constructor(e) {
          super(), this.turnId = "", n.proto3.util.initPartial(e, this);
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
          return ["SendAgentHostMessageResponse|1 turn_id 9|2 delivered_as #0?", v];
        }
      }
      class ve extends f {
        constructor(e) {
          super(), this.turnId = "", n.proto3.util.initPartial(e, this);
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
          return ["SendAgentHostActionResponse|1 turn_id 9|2 delivered_as #0?", v];
        }
      }
      class _e extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["DeleteAgentHostSessionRequest|1 session_id 9"];
        }
      }
      class be extends f {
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
          return ["DeleteAgentHostSessionResponse"];
        }
      }
      class Se extends f {
        constructor(e) {
          super(), this.sessionId = "", this.turnId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Se, e, t);
        }
        static $() {
          return ["InterruptAgentHostTurnRequest|1 session_id 9|2 turn_id 9|3 reason 9?|4 session_tree 8?|5 initiated_by #0?", P];
        }
      }