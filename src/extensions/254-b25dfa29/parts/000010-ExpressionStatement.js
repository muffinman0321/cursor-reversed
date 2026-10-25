n.r(t), n.d(t, {
      createAgentWebSocketRunSession: () => he
    });
    var r = n(47670),
      i = n(64991),
      o = n(13342),
      s = n(8592);
    const a = "agent.v1.";
    class c extends s.HL {
      static get runtime() {
        return (0, s.kU)(this, "runtime", o.proto3);
      }
      static $p() {
        return a;
      }
    }
    var l = (0, s.QT)(o.proto3, a, "AgentWebSocketProtocolVersion", [[0, "UNSPECIFIED"], [1, "V1"]], 1),
      d = (0, s.QT)(o.proto3, a, "AgentWebSocketConnectCode", [[0, "UNSPECIFIED"], [1, "CANCELED"], [2, "UNKNOWN"], [3, "INVALID_ARGUMENT"], [4, "DEADLINE_EXCEEDED"], [5, "NOT_FOUND"], [6, "ALREADY_EXISTS"], [7, "PERMISSION_DENIED"], [8, "RESOURCE_EXHAUSTED"], [9, "FAILED_PRECONDITION"], [10, "ABORTED"], [11, "OUT_OF_RANGE"], [12, "UNIMPLEMENTED"], [13, "INTERNAL"], [14, "UNAVAILABLE"], [15, "DATA_LOSS"], [16, "UNAUTHENTICATED"]], 1);
    class u extends c {
      constructor(e) {
        super(), this.protocolVersion = l.UNSPECIFIED, o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(u, e, t);
      }
      static $() {
        return ["AgentWebSocketHello|1 protocol_version #0", l];
      }
    }
    class h extends c {
      constructor(e) {
        super(), this.runId = "", this.requestId = "", o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(h, e, t);
      }
      static $() {
        return ["AgentWebSocketRunIdentity|1 run_id 9|2 request_id 9"];
      }
    }
    class f extends c {
      constructor(e) {
        super(), this.name = "", this.value = "", o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(f, e, t);
      }
      static $() {
        return ["AgentWebSocketHeader|1 name 9|2 value 9"];
      }
    }
    class m extends c {
      constructor(e) {
        super(), this.headers = [], o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(m, e, t);
      }
      static $() {
        return ["AgentWebSocketRunStart|1 identity #0|2 headers #1*", h, f];
      }
    }
    class g extends c {
      constructor(e) {
        super(), this.runId = "", this.sequence = o.protoInt64.zero, this.message = new Uint8Array(0), o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(g, e, t);
      }
      static $() {
        return ["AgentWebSocketClientMessage|1 run_id 9|2 sequence 4|3 message 12"];
      }
    }
    class v extends c {
      constructor(e) {
        super(), this.runId = "", o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(v, e, t);
      }
      static $() {
        return ["AgentWebSocketClientHalfClose|1 run_id 9"];
      }
    }
    class p extends c {
      constructor(e) {
        super(), this.runId = "", o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(p, e, t);
      }
      static $() {
        return ["AgentWebSocketCancelRun|1 run_id 9"];
      }
    }
    class y extends c {
      constructor(e) {
        super(), this.headers = [], o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(y, e, t);
      }
      static $() {
        return ["AgentWebSocketRunAccepted|1 identity #0|2 headers #1*", h, f];
      }
    }
    class k extends c {
      constructor(e) {
        super(), this.runId = "", this.sequence = o.protoInt64.zero, this.message = new Uint8Array(0), o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(k, e, t);
      }
      static $() {
        return ["AgentWebSocketServerMessage|1 run_id 9|2 sequence 4|3 message 12"];
      }
    }
    class b extends c {
      constructor(e) {
        super(), this.typeName = "", this.binaryValue = new Uint8Array(0), o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(b, e, t);
      }
      static $() {
        return ["AgentWebSocketConnectErrorDetail|1 type_name 9|2 binary_value 12"];
      }
    }
    class w extends c {
      constructor(e) {
        super(), this.code = d.UNSPECIFIED, this.rawMessage = "", this.metadata = [], this.details = [], o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(w, e, t);
      }
      static $() {
        return ["AgentWebSocketConnectError|1 code #0|2 raw_message 9|3 metadata #1*|4 details #2*", d, f, b];
      }
    }
    class S extends c {
      constructor(e) {
        super(), this.trailers = [], o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(S, e, t);
      }
      static $() {
        return ["AgentWebSocketRunEnd|1 identity #0|2 trailers #1*|3 error #2?", h, f, w];
      }
    }
    class _ extends c {
      constructor(e) {
        super(), o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(_, e, t);
      }
      static $() {
        return ["AgentWebSocketRunRejected|1 identity #0|2 error #1", h, w];
      }
    }
    class I extends c {
      constructor(e) {
        super(), this.frame = {
          case: void 0
        }, o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(I, e, t);
      }
      static $() {
        return ["AgentWebSocketClientFrame|1 hello #0 frame|2 run_start #1 frame|3 client_message #2 frame|4 half_close #3 frame|5 cancel_run #4 frame", u, m, g, v, p];
      }
    }
    class x extends c {
      constructor(e) {
        super(), this.frame = {
          case: void 0
        }, o.proto3.util.initPartial(e, this);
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
        return o.proto3.util.equals(x, e, t);
      }
      static $() {
        return ["AgentWebSocketServerFrame|1 hello #0 frame|2 run_accepted #1 frame|3 server_message #2 frame|4 run_end #3 frame|5 run_rejected #4 frame", u, y, k, S, _];
      }
    }
    const A = l.V1;
    function P({
      value: e,
      field: t
    }) {
      if (0 === e.length) throw new Error(`missing Agent WebSocket ${t}`);
    }
    function C(e) {
      if (e.protocolVersion !== A) throw new Error("unsupported Agent WebSocket protocol version");
    }
    function E(e) {
      if (void 0 === e) throw new Error("missing Agent WebSocket run identity");
      P({
        value: e.runId,
        field: "run_id"
      }), P({
        value: e.requestId,
        field: "request_id"
      });
    }
    function W(e) {
      if (void 0 === e) throw new Error("missing Agent WebSocket Connect error");
      if (e.code < d.CANCELED || e.code > d.UNAUTHENTICATED) throw new Error("invalid Agent WebSocket Connect error code");
      for (const t of e.details) P({
        value: t.typeName,
        field: "Connect error detail type_name"
      });
    }
    function B(e) {
      switch (e.frame.case) {
        case "hello":
          return void C(e.frame.value);
        case "runStart":
          return void E(e.frame.value.identity);
        case "clientMessage":
          if (P({
            value: e.frame.value.runId,
            field: "client message run_id"
          }), 0 === e.frame.value.message.byteLength) throw new Error("missing Agent WebSocket client message bytes");
          return;
        case "halfClose":
          return void P({
            value: e.frame.value.runId,
            field: "half-close run_id"
          });
        case "cancelRun":
          return void P({
            value: e.frame.value.runId,
            field: "cancel run_id"
          });
        default:
          throw new Error("missing Agent WebSocket client frame variant");
      }
    }
    function M(e) {
      switch (e.frame.case) {
        case "hello":
          return void C(e.frame.value);
        case "runAccepted":
          return void E(e.frame.value.identity);
        case "serverMessage":
          if (P({
            value: e.frame.value.runId,
            field: "server message run_id"
          }), 0 === e.frame.value.message.byteLength) throw new Error("missing Agent WebSocket server message bytes");
          return;
        case "runEnd":
          return E(e.frame.value.identity), void (void 0 !== e.frame.value.error && W(e.frame.value.error));
        case "runRejected":
          return E(e.frame.value.identity), void W(e.frame.value.error);
        default:
          throw new Error("missing Agent WebSocket server frame variant");
      }
    }
    class q extends Error {
      constructor(e, t) {
        super(t), this.name = "AgentWebSocketLifecycleError", this.code = e;
      }
    }
    const T = {
      setTimeout: (e, t) => setTimeout(e, t),
      clearTimeout(e) {
        clearTimeout(e);
      }
    };
    function L(e, t) {
      const n = t instanceof Error && t.message.length > 0 ? `: ${t.message}` : "";
      return new q(e, {
        aborted: "Agent WebSocket acquisition aborted",
        context_invalidated: "Agent WebSocket context invalidated",
        handshake_failed: `Agent WebSocket hello handshake failed${n}`,
        handshake_timeout: "Agent WebSocket hello handshake timed out",
        manager_closed: "Agent WebSocket lease manager is closed",
        no_idle_socket: "Agent WebSocket pool had no warm socket to reuse",
        open_failed: `Agent WebSocket failed to open${n}`,
        open_timeout: "Agent WebSocket opening timed out",
        pool_exhausted: "Agent WebSocket connection pool is at capacity"
      }[e]);
    }
    function R(e) {
      return !0 === e?.aborted;
    }
    function D(e, t) {
      return "number" == typeof e && Number.isFinite(e) && e > 0 ? e : t;
    }
    function J(e, t) {
      if (void 0 === e) return "none";
      const n = Math.max(0, t - e);
      return n < 1e3 ? "under_1s" : n < 1e4 ? "1s_to_10s" : n < 6e4 ? "10s_to_1m" : n < 3e5 ? "1m_to_5m" : "5m_plus";
    }
    function G(e) {
      return 0 === e ? "none" : 1e3 === e ? "normal" : 1001 === e ? "going_away" : 1006 === e ? "abnormal" : 1008 === e ? "policy" : 1012 === e ? "restart" : "other";
    }
    function N(e, t) {
      e.activePhaseSocketEventOwner === t && (e.activePhaseSocketEventOwner = void 0);
    }
    class O {
      constructor(e) {
        this.generations = [], this.closingSockets = new Set(), this.reservations = 0, this.retirementDepth = 0, this.closed = !1, this.createSocket = e.createSocket, this.contextsEqual = e.contextsEqual ?? Object.is, this.classifyContextMismatch = e.classifyContextMismatch;
        const t = D(e.maxConnections, 1);
        var n, r;
        this.maxConnections = Math.max(1, Math.trunc(t)), this.openTimeoutMs = D(e.openTimeoutMs, 1e4), this.handshakeTimeoutMs = D(e.handshakeTimeoutMs, 1e4), this.closeGraceTimeoutMs = D(e.closeGraceTimeoutMs, 5e3), this.keepalivePingIntervalMs = (n = e.keepalivePingIntervalMs, r = 1e4, "number" == typeof n && Number.isFinite(n) && n >= 0 ? n : r), this.keepalivePingTimeoutMs = D(e.keepalivePingTimeoutMs, 2e4), this.timers = e.timers ?? T, this.now = e.now ?? Date.now, this.observePreconnect = e.observePreconnect, this.onPoolWentCold = e.onPoolWentCold, this.onIdleSocketsExhausted = e.onIdleSocketsExhausted, this.observeLifecycle = e.observeLifecycle;
      }
      async acquire(e, t = {}) {
        let n,
          r = "no_idle_socket";
        try {
          if (this.closed) throw L("manager_closed");
          if (this.retirementDepth > 0) throw L("pool_exhausted");
          if (R(t.signal)) throw L("aborted");
          if (R(t.contextInvalidationSignal)) throw L("context_invalidated");
          const i = this.claimIdleGeneration(e, t.contextInvalidationSignal);
          r = i.missReason;
          const o = i.generation;
          if (void 0 === o && !0 === t.reuseOnly) throw L(this.occupancy() >= this.maxConnections ? "pool_exhausted" : "no_idle_socket");
          const s = o ?? (await this.openGeneration(e, t, "cursor-agent-v1"));
          if (n = s, R(t.signal)) throw this.retireGeneration(s, "acquisition aborted", "acquisition_aborted"), L("aborted");
          if (R(t.contextInvalidationSignal)) throw this.retireGeneration(s, "context invalidated", "context_invalidated"), L("context_invalidated");
          if ("ready" !== s.state || 1 !== s.socket.readyState || !this.generations.includes(s)) throw this.retireGeneration(s, "socket is not reusable", "socket_unusable"), L("open_failed");
          let a;
          s.leased = !0, s.leaseCount += 1, s.lastClaimedIdleAgeBucket = void 0 === o ? "none" : i.idleAgeBucket, this.exitIdle(s), s.preconnectReady && !s.preconnectClaimed && (s.preconnectClaimed = !0, a = s.preconnectReservationId, this.emitPreconnect("claimed"));
          const c = void 0 === o ? "opened" : s.leaseCount <= 1 ? "preconnected" : "reused",
            l = this.createLease(s, c, a);
          return this.emitLifecycle(void 0 === o ? {
            type: "acquire",
            outcome: "opened",
            missReason: r
          } : {
            type: "acquire",
            outcome: "reused",
            idleAgeBucket: i.idleAgeBucket
          }), this.maybeEmitIdleSocketsExhausted(), l;
        } catch (e) {
          throw this.emitLifecycle({
            type: "acquire",
            outcome: "failed",
            failureCategory: e instanceof q ? e.code : "unknown",
            missReason: r
          }), e;
        } finally {
          void 0 !== n && (n.acquiring = !1);
        }
      }
      async preconnect(e, t) {
        if (this.closed) throw L("manager_closed");
        if (this.retirementDepth > 0) throw L("pool_exhausted");
        if (R(t.signal)) throw L("aborted");
        if (R(t.contextInvalidationSignal)) throw L("context_invalidated");
        const n = this.claimIdleGeneration(e, t.contextInvalidationSignal).generation;
        if (void 0 !== n) return void (n.acquiring = !1);
        const r = await this.openGeneration(e, t, "cursor-agent-preconnect-v1", t.reservationId);
        if (R(t.signal)) throw this.retireGeneration(r, "preconnect aborted", "preconnect_aborted"), L("aborted");
        if (R(t.contextInvalidationSignal)) throw this.retireGeneration(r, "preconnect context invalidated", "context_invalidated"), L("context_invalidated");
        if ("ready" !== r.state || 1 !== r.socket.readyState || !this.generations.includes(r)) throw this.retireGeneration(r, "preconnected socket is not reusable", "preconnect_unusable"), L("open_failed");
        if (r.preconnectReady = !0, r.acquiring = !1, this.enterIdle(r), r.retireAfterLease) throw this.retireGeneration(r, "preconnect completed while retiring", r.deferredRetirementCause ?? "preconnect_stale"), L("open_failed");
      }
      close(e = "manager_closed") {
        if (!this.closed) {
          this.closed = !0;
          for (const t of [...this.generations]) this.retireGeneration(t, "manager closed", e);
        }
      }
      retireWhenIdle(e = "unknown") {
        this.retirementDepth += 1;
        try {
          for (const t of [...this.generations]) t.retireAfterLease = !0, t.deferredRetirementCause ??= e;
          for (const t of [...this.generations]) this.isIdle(t) && this.retireGeneration(t, "retiring idle socket", e);
        } finally {
          this.retirementDepth -= 1;
        }
      }
      isIdle(e) {
        return "ready" === e.state && !e.leased && !e.acquiring;
      }
      occupancy() {
        return this.generations.length + this.closingSockets.size + this.reservations;
      }
      claimIdleGeneration(e, t) {
        this.retirementDepth += 1;
        try {
          return this.claimIdleGenerationDuringRetirement(e, t);
        } finally {
          this.retirementDepth -= 1;
        }
      }
      claimIdleGenerationDuringRetirement(e, t) {
        let n,
          r = "none";
        const i = new Set(),
          o = [];
        for (const s of [...this.generations]) {
          if (!this.isIdle(s)) continue;
          s.acquiring = !0;
          let a = !1;
          const c = s.contextInvalidationSignal === t;
          try {
            a = c && this.contextsEqual(s.context, e);
          } finally {
            a && void 0 === n || (s.acquiring = !1);
          }
          a ? "ready" === s.state && this.generations.includes(s) ? s.retireAfterLease || 1 !== s.socket.readyState ? (s.acquiring = !1, i.add("idle_unusable"), this.terminateIdleGeneration(s, "idle_unusable")) : void 0 === n && (n = s, r = J(s.idleSinceMs, this.readNow())) : s.acquiring = !1 : (i.add(c ? this.contextMismatchReason(s.context, e) : "context_generation_changed"), o.push(s));
        }
        if (void 0 !== n) return {
          generation: n,
          idleAgeBucket: r,
          missReason: "no_idle_socket"
        };
        for (const e of o) {
          if (this.occupancy() < this.maxConnections) break;
          this.terminateIdleGeneration(e, "context_mismatch");
        }
        let s = "no_idle_socket";
        if (i.size > 1) s = "multiple_idle_mismatches";else for (const e of i) s = e;
        return {
          generation: void 0,
          idleAgeBucket: "none",
          missReason: s
        };
      }
      dialGeneration(e, t, n, r) {
        if (this.closed) throw L("manager_closed");
        if (this.occupancy() >= this.maxConnections) throw L("pool_exhausted");
        this.reservations += 1;
        try {
          let i;
          try {
            i = this.createSocket(e, n);
          } catch (e) {
            throw L("open_failed", e);
          }
          const o = {
            context: e,
            contextInvalidationSignal: t.contextInvalidationSignal,
            socket: i,
            subprotocol: n,
            preconnectReservationId: r,
            createdAtMs: this.readNow(),
            state: "opening",
            acquiring: !0,
            leased: !1,
            preconnectReady: !1,
            preconnectClaimed: !1,
            retireAfterLease: !1,
            deferredRetirementCause: void 0,
            idleSinceMs: void 0,
            lastClaimedIdleAgeBucket: "none",
            leaseCount: 0,
            keepalivePingTimeout: void 0,
            keepalivePongTimeout: void 0,
            onKeepalivePong: void 0,
            activePhaseSocketEventOwner: void 0,
            cancelPending: void 0,
            onContextInvalidated: void 0,
            durableLifecycleListeners: void 0
          };
          if (this.generations.push(o), this.attachDurableGenerationLifecycleListeners(o), this.closed) throw this.retireGeneration(o, "manager closed during dial", "manager_closed"), L("manager_closed");
          return o;
        } finally {
          this.reservations -= 1;
        }
      }
      async openGeneration(e, t, n, r) {
        const i = this.dialGeneration(e, t, n, r);
        try {
          await this.waitForOpen(i, t.signal);
          const e = i.socket;
          if (this.assertPooled(i), e.protocol !== n) throw L("handshake_failed", new Error(`server did not negotiate ${n}`));
          if (await this.exchangeHello(i, t.signal), !0 === i.contextInvalidationSignal?.aborted) throw L("context_invalidated");
          return this.assertPooled(i), i.state = "ready", this.attachContextInvalidation(i), i;
        } catch (e) {
          throw this.retireGeneration(i, "opening or handshake failed", "open_or_handshake_failed"), e;
        }
      }
      waitForOpen(e, t) {
        return 1 === e.socket.readyState ? Promise.resolve() : new Promise((n, r) => {
          let i,
            o = !1;
          const s = u => {
              o || (o = !0, this.timers.clearTimeout(i), e.socket.off("open", a), N(e, d), t?.removeEventListener("abort", c), e.contextInvalidationSignal?.removeEventListener("abort", l), e.cancelPending === s && (e.cancelPending = void 0), void 0 === u ? n() : r(u));
            },
            a = () => s(),
            c = () => s(L("aborted")),
            l = () => s(L("context_invalidated")),
            d = {
              phase: "opening",
              onError: e => s(L("open_failed", e)),
              onClose: () => s(L("open_failed"))
            };
          e.socket.on("open", a), e.activePhaseSocketEventOwner = d, t?.addEventListener("abort", c, {
            once: !0
          }), e.contextInvalidationSignal?.addEventListener("abort", l, {
            once: !0
          }), e.cancelPending = s, i = this.timers.setTimeout(() => s(L("open_timeout")), this.openTimeoutMs), !0 === t?.aborted ? c() : !0 === e.contextInvalidationSignal?.aborted && l();
        });
      }
      exchangeHello(e, t) {
        return new Promise((n, r) => {
          let i,
            o = !1;
          const s = u => {
              o || (o = !0, this.timers.clearTimeout(i), e.socket.off("message", a), N(e, d), t?.removeEventListener("abort", c), e.contextInvalidationSignal?.removeEventListener("abort", l), e.cancelPending === s && (e.cancelPending = void 0), void 0 === u ? n() : r(u));
            },
            a = e => {
              try {
                const t = x.fromBinary(function (e) {
                  return Array.isArray(e) ? Buffer.concat(e) : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
                }(e));
                if (M(t), "hello" !== t.frame.case) throw new Error("first server frame was not hello");
                s();
              } catch (e) {
                s(L("handshake_failed", e));
              }
            },
            c = () => s(L("aborted")),
            l = () => s(L("context_invalidated")),
            d = {
              phase: "hello-handshake",
              onError: e => s(L("handshake_failed", e)),
              onClose: () => s(L("handshake_failed"))
            };
          e.socket.on("message", a), e.activePhaseSocketEventOwner = d, t?.addEventListener("abort", c, {
            once: !0
          }), e.contextInvalidationSignal?.addEventListener("abort", l, {
            once: !0
          }), e.cancelPending = s, i = this.timers.setTimeout(() => s(L("handshake_timeout")), this.handshakeTimeoutMs);
          try {
            const t = new I({
              frame: {
                case: "hello",
                value: new u({
                  protocolVersion: A
                })
              }
            });
            B(t), e.socket.send(t.toBinary());
          } catch (e) {
            s(L("handshake_failed", e));
          }
          !0 === t?.aborted ? c() : !0 === e.contextInvalidationSignal?.aborted && l();
        });
      }
      attachContextInvalidation(e) {
        const t = e.contextInvalidationSignal;
        if (void 0 === t) return;
        const n = () => {
          if (e.leased) return e.retireAfterLease = !0, void (e.deferredRetirementCause ??= "context_invalidated");
          this.retireGeneration(e, "context invalidated", "context_invalidated");
        };
        e.onContextInvalidated = n, t.addEventListener("abort", n, {
          once: !0
        });
      }
      attachDurableGenerationLifecycleListeners(e) {
        const t = t => {
            const n = e.activePhaseSocketEventOwner;
            void 0 === n ? this.retireGeneration(e, "socket error", "socket_error") : n.onError(t);
          },
          n = (t, n) => {
            this.emitPeerClosed(e, t ?? 0, (n?.length ?? 0) > 0);
            const r = e.activePhaseSocketEventOwner;
            void 0 === r ? this.abandonGeneration(e) : r.onClose();
          };
        e.durableLifecycleListeners = {
          onSocketError: t,
          onSocketClose: n
        }, e.socket.on("error", t), e.socket.on("close", n);
      }
      createLease(e, t, n) {
        let r = !1;
        return {
          socket: e.socket,
          socketReuse: t,
          ...(void 0 === n ? {} : {
            preconnectReservationId: n
          }),
          release: () => {
            r || (r = !0, "retired" !== e.state && (e.leased = !1, e.retireAfterLease ? this.retireGeneration(e, "lease released while retiring", e.deferredRetirementCause ?? "unknown") : 1 !== e.socket.readyState ? this.retireGeneration(e, "released socket is not open", "released_socket_not_open") : this.enterIdle(e)));
          },
          retire: () => {
            r || (r = !0, e.leased = !1, this.retireGeneration(e, "lease retired", "lease_retired"));
          }
        };
      }
      assertPooled(e) {
        if ("retired" === e.state || !this.generations.includes(e) || this.closed) throw L(this.closed ? "manager_closed" : "open_failed");
      }
      enterIdle(e) {
        e.idleSinceMs = this.readNow(), this.armKeepalive(e);
      }
      exitIdle(e) {
        e.idleSinceMs = void 0, this.clearKeepalive(e);
      }
      armKeepalive(e) {
        this.keepalivePingIntervalMs <= 0 || (this.clearKeepalive(e), e.keepalivePingTimeout = this.timers.setTimeout(() => {
          e.keepalivePingTimeout = void 0, this.sendKeepalivePing(e);
        }, this.keepalivePingIntervalMs));
      }
      clearKeepalive(e) {
        void 0 !== e.keepalivePingTimeout && (this.timers.clearTimeout(e.keepalivePingTimeout), e.keepalivePingTimeout = void 0), void 0 !== e.keepalivePongTimeout && (this.timers.clearTimeout(e.keepalivePongTimeout), e.keepalivePongTimeout = void 0), void 0 !== e.onKeepalivePong && (e.socket.off("pong", e.onKeepalivePong), e.onKeepalivePong = void 0);
      }
      sendKeepalivePing(e) {
        if (this.closed || !this.isIdle(e)) return;
        if (1 !== e.socket.readyState) return void this.retireGeneration(e, "idle socket is not open", "socket_unusable");
        const t = () => {
          this.clearKeepalive(e), !this.closed && this.isIdle(e) && this.armKeepalive(e);
        };
        e.onKeepalivePong = t, e.socket.on("pong", t), e.keepalivePongTimeout = this.timers.setTimeout(() => {
          e.keepalivePongTimeout = void 0, this.terminateIdleGeneration(e, "keepalive_timeout");
        }, this.keepalivePingTimeoutMs);
        try {
          e.socket.ping();
        } catch {
          this.clearKeepalive(e), this.retireGeneration(e, "keepalive ping failed", "socket_unusable");
        }
      }
      abandonGeneration(e) {
        if ("retired" === e.state) return;
        this.clearKeepalive(e), e.state = "retired", e.leased = !1, e.preconnectReady && !e.preconnectClaimed && (e.preconnectClaimed = !0, this.emitPreconnect("expired"));
        const t = e.cancelPending;
        e.cancelPending = void 0, t?.(L(this.closed ? "manager_closed" : "open_failed")), e.activePhaseSocketEventOwner = void 0, this.detachDurableGenerationLifecycleListeners(e);
        const n = this.generations.indexOf(e);
        -1 !== n && this.generations.splice(n, 1), e.socket.on("error", () => {}), 3 === e.socket.readyState && this.maybeEmitPoolWentCold();
      }
      maybeEmitPoolWentCold() {
        if (!(this.closed || this.occupancy() > 0)) try {
          this.onPoolWentCold?.();
        } catch {}
      }
      maybeEmitIdleSocketsExhausted() {
        if (!(this.closed || void 0 === this.onIdleSocketsExhausted || 0 === this.occupancy() || this.occupancy() >= this.maxConnections)) {
          for (const e of this.generations) if (this.isIdle(e)) return;
          try {
            this.onIdleSocketsExhausted();
          } catch {}
        }
      }
      emitPreconnect(e) {
        try {
          this.observePreconnect?.(e);
        } catch {}
      }
      lifecycleDimensions(e) {
        const t = this.readNow(),
          n = e.activePhaseSocketEventOwner;
        return {
          phase: "hello-handshake" === n?.phase ? "hello_handshake" : "opening" === e.state ? "opening" : e.leased ? "leased" : e.preconnectReady && !e.preconnectClaimed ? "preconnect_idle" : "idle",
          socketAgeBucket: (i = Math.max(0, t - e.createdAtMs), i < 1e4 ? "under_10s" : i < 6e4 ? "10s_to_1m" : i < 3e5 ? "1m_to_5m" : i < 6e5 ? "5m_to_10m" : i < 12e5 ? "10m_to_20m" : "20m_plus"),
          idleAgeBucket: J(e.idleSinceMs, t),
          lastClaimedIdleAgeBucket: e.lastClaimedIdleAgeBucket,
          leaseCountBucket: (r = e.leaseCount, r <= 0 ? "0" : 1 === r ? "1" : r <= 4 ? "2_to_4" : r <= 8 ? "5_to_8" : r <= 16 ? "9_to_16" : "17_plus")
        };
        var r, i;
      }
      contextMismatchReason(e, t) {
        try {
          return this.classifyContextMismatch?.(e, t) ?? "connection_context_changed";
        } catch {
          return "connection_context_changed";
        }
      }
      readNow() {
        try {
          return this.now();
        } catch {
          return Date.now();
        }
      }
      emitLifecycle(e) {
        try {
          this.observeLifecycle?.(e);
        } catch {}
      }
      emitPeerClosed(e, t, n) {
        this.emitLifecycle({
          type: "peer_closed",
          closeCodeCategory: G(t),
          hasReason: n,
          ...this.lifecycleDimensions(e)
        });
      }
      terminateIdleGeneration(e, t) {
        if ("retired" !== e.state && (this.emitLifecycle({
          type: "retired",
          cause: t,
          ...this.lifecycleDimensions(e)
        }), this.abandonGeneration(e), 3 !== e.socket.readyState)) try {
          e.socket.terminate();
        } catch {
          this.trackClosingSocket(e.socket);
        }
      }
      retireGeneration(e, t, n) {
        if ("retired" === e.state) return;
        if (this.emitLifecycle({
          type: "retired",
          cause: n,
          ...this.lifecycleDimensions(e)
        }), this.abandonGeneration(e), 3 === e.socket.readyState) return;
        const r = this.trackClosingSocket(e.socket);
        try {
          e.socket.close(1e3, t);
        } catch {
          try {
            e.socket.terminate();
          } catch {
            return;
          }
          return void (void 0 !== r && this.releaseClosingSocket(r));
        }
        void 0 !== r && 3 === e.socket.readyState && this.releaseClosingSocket(r);
      }
      trackClosingSocket(e) {
        if (3 === e.readyState) return;
        const t = {
          socket: e,
          onClose: () => {
            this.releaseClosingSocket(t);
          },
          timeout: void 0
        };
        return this.closingSockets.add(t), e.on("close", t.onClose), t.timeout = this.timers.setTimeout(() => {
          try {
            e.terminate();
          } catch {
            return;
          }
          this.releaseClosingSocket(t);
        }, this.closeGraceTimeoutMs), t;
      }
      releaseClosingSocket(e) {
        this.closingSockets.delete(e) && (this.timers.clearTimeout(e.timeout), e.socket.off("close", e.onClose), this.maybeEmitPoolWentCold());
      }
      detachDurableGenerationLifecycleListeners(e) {
        void 0 !== e.onContextInvalidated && (e.contextInvalidationSignal?.removeEventListener("abort", e.onContextInvalidated), e.onContextInvalidated = void 0);
        const t = e.durableLifecycleListeners;
        void 0 !== t && (e.socket.off("error", t.onSocketError), e.socket.off("close", t.onSocketClose), e.durableLifecycleListeners = void 0);
      }
    }
    var U = n(14170),
      F = n(16090),
      $ = n(98106);
    class Q extends Error {
      constructor(e, t) {
        super(e), Object.defineProperty(this, "message", {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          value: e
        }), void 0 !== t && "cause" in t && Object.defineProperty(this, "cause", {
          configurable: !0,
          writable: !0,
          value: t.cause
        }), this.agentWebSocketDiagnostics = t?.diagnostics, this.name = "AgentWebSocketDeliveryAmbiguousError";
      }
    }
    function H(e, t) {
      return void 0 !== t && t.runId === e.runId && t.requestId === e.requestId;
    }
    function K(e) {
      const t = [];
      return e.forEach((e, n) => {
        t.push(new f({
          name: n,
          value: e
        }));
      }), t;
    }
    function j(e) {
      const t = new Headers();
      for (const n of e) t.append(n.name, n.value);
      return t;
    }
    function z(e, t, n) {
      return new I({
        frame: {
          case: "clientMessage",
          value: new g({
            runId: e,
            sequence: t,
            message: n
          })
        }
      });
    }
    function V(e) {
      return new I({
        frame: {
          case: "halfClose",
          value: new v({
            runId: e
          })
        }
      });
    }
    function X(e) {
      return new I({
        frame: {
          case: "cancelRun",
          value: new p({
            runId: e
          })
        }
      });
    }
    function Y(e) {
      return Array.isArray(e) ? Buffer.concat(e) : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
    }