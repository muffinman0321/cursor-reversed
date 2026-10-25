class a4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a4t, t, r);
      }
      static $() {
        return ["GetPagesRequest|1 doc_identifier 9"];
      }
    }
    class u4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u4t, t, r);
      }
      static $() {
        return ["GetDocRequest|1 doc_identifier 9"];
      }
    }
    class c4t extends t4t {
      constructor(t) {
        super(), this.id = 0, this.uuid = "", this.docIdentifier = "", this.docName = "", this.docUrlRoot = "", this.docUrlPrefix = "", this.isDifferentPrefix = !1, this.createdAt = "", this.updatedAt = "", this.lastUploadedAt = "", this.showToAllUsers = !1, this.teamId = 0, this.customInstructions = "", this.pages = [], this.publishToTeam = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c4t, t, r);
      }
      static $() {
        return ["ProtoDoc|1 id 5|2 uuid 9|3 doc_identifier 9|4 doc_name 9|5 doc_url_root 9|6 doc_url_prefix 9|7 is_different_prefix 8|8 created_at 9|9 updated_at 9|10 last_uploaded_at 9|11 upload_status #0|12 show_to_all_users 8|13 team_id 5|14 custom_instructions 9|15 pages #1*|16 publish_to_team 8", g4t, l4t];
      }
    }
    class l4t extends t4t {
      constructor(t) {
        super(), this.url = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l4t, t, r);
      }
      static $() {
        return ["ProtoDocPage|1 url 9|2 title 9"];
      }
    }
    class m4t extends t4t {
      constructor(t) {
        super(), this.pages = [], this.pageUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m4t, t, r);
      }
      static $() {
        return ["Pages|1 pages 9*|2 page_urls 9*"];
      }
    }
    class d4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", this.password = "", this.docName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d4t, t, r);
      }
      static $() {
        return ["MarkAsPublicRequest|1 doc_identifier 9|2 password 9|3 doc_name 9"];
      }
    }
    class f4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", this.ignorePrefixes = [], this.ignoreUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f4t, t, r);
      }
      static $() {
        return ["NewDocumentationRequest|1 doc_identifier 9|2 metadata #0|4 ignore_prefixes 9*|5 ignore_urls 9*|6 custom_instructions 9?|7 publish_to_team 8?|8 client_handles_uuid 8?", fA];
      }
    }
    class p4t extends t4t {
      constructor(t) {
        super(), this.status = h4t.UNSPECIFIED, this.progress = 0, this.similarDocIdentifier = "", this.uploadedPages = [], this.docUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p4t, t, r);
      }
      static $() {
        return ["UploadResponse|1 status #0|2 progress 2|3 similar_doc_identifier 9|4 uploaded_pages 9*|5 doc_uuid 9", h4t];
      }
    }
    var h4t = (0, u.QT)(a.proto3, Z5t, "UploadResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "ALREADY_EXISTS"], [4, "SIMILAR_ALREADY_EXISTS"]], 1);
    class g4t extends t4t {
      constructor(t) {
        super(), this.status = _4t.UNSPECIFIED, this.uploadedPages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g4t, t, r);
      }
      static $() {
        return ["UploadedStatus|1 status #0|2 uploaded_pages 9*", _4t];
      }
    }
    var _4t = (0, u.QT)(a.proto3, Z5t, "UploadedStatus.Status", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "NOT_FOUND"]], 1);
    class y4t extends t4t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y4t, t, r);
      }
      static $() {
        return ["UpsertDocsRequest|1 upload_status #0?|2 ignore_index_prefix 9?|3 doc_id 5?", r4t];
      }
    }
    class w4t extends t4t {
      constructor(t) {
        super(), this.responses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w4t, t, r);
      }
      static $() {
        return ["UpsertDocsResponse|1 responses #0*", p4t];
      }
    }
    const J4t = "aiserver.v1.UploadService";
    a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary;
    var S4t = e(8485),
      B4t = e(4991);
    const q4t = require("node:util"),
      b4t = require("node:zlib"),
      v4t = (0, q4t.promisify)(b4t.gzip),
      k4t = {
        ...Rt,
        compress(t) {
          const r = function (t) {
            const r = t.subarray(0, 4096);
            return b4t.deflateRawSync(r, {
              level: b4t.constants.Z_BEST_SPEED
            }).byteLength < .9 * r.byteLength;
          }(t) ? b4t.constants.Z_DEFAULT_COMPRESSION : b4t.constants.Z_NO_COMPRESSION;
          return v4t(t, {
            level: r
          });
        }
      };
    var P4t = e(4170);
    const I4t = "nal_websocket_client",
      T4t = "nal_websocket_client_pool",
      x4t = new Set(["https://api.playground.cursor.sh", "https://api2.cursor.sh"]);
    function E4t(t) {
      let r;
      try {
        r = new URL(t);
      } catch {
        return;
      }
      if (!("https:" === r.protocol && x4t.has(r.origin) && "" === r.port && "" === r.username && "" === r.password && ("" === r.pathname || "/" === r.pathname) && "" === r.search && "" === r.hash && (t === r.origin || t === `${r.origin}/`))) return;
      const e = new URL("/agent/v1/run", r);
      return e.protocol = "wss:", e.toString();
    }
    function R4t(t, r) {
      return "number" == typeof t && Number.isInteger(t) && t >= r && t <= 6e4 ? t : void 0;
    }
    function C4t(t) {
      const r = new Headers();
      if (void 0 === t) return r;
      if (t instanceof Headers) return t.forEach((t, e) => {
        r.append(e, t);
      }), r;
      if (Array.isArray(t)) {
        for (const [e, n] of t) r.append(e, n);
        return r;
      }
      for (const [e, n] of Object.entries(t)) for (const t of Array.isArray(n) ? n : [n]) r.append(e, t);
      return r;
    }
    async function* U4t(t, r) {
      for await (const e of t) yield e instanceof r ? e.toBinary() : new r(e).toBinary();
    }
    async function* A4t(t, r, e) {
      try {
        for await (const e of t) yield r.fromBinary(e);
      } finally {
        e();
      }
    }
    class O4t extends V.T {
      constructor() {
        super("Agent WebSocket transport was closed", H.C.Canceled);
      }
    }
    function N4t(t) {
      return t.reason instanceof Error ? t.reason : new V.T("Request canceled", H.C.Canceled);
    }
    function M4t(t, r) {
      const e = r.filter(t => void 0 !== t),
        n = e.find(t => t.aborted);
      return void 0 !== n ? Promise.reject(N4t(n)) : 0 === e.length ? t : new Promise((r, n) => {
        let s = !1;
        const i = new Map(),
          o = t => {
            if (!s) {
              s = !0;
              for (const [t, r] of i) t.removeEventListener("abort", r);
              t();
            }
          };
        for (const t of e) {
          const r = () => o(() => n(N4t(t)));
          i.set(t, r), t.addEventListener("abort", r, {
            once: !0
          });
        }
        t.then(t => o(() => r(t)), t => o(() => n(t)));
      });
    }
    class $4t {
      constructor(t) {
        this.options = t, this.closedController = new AbortController(), this.webSocketAdmissionGeneration = 0, this.poolConfigRefreshGeneration = 0, this.gateAllowsWebSocketCached = !1, this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.preconnectFailures = 0, this.preconnectPending = !1, this.observedConnectionSignals = new WeakSet(), this.draining = !1, this.closed = !1, this.connectionContextTracker = new B4t.tH(t.connectionContext, t => this.emitMetric({
          stat: "transport.agent_websocket_context_change",
          tags: {
            cause: t.cause,
            identity_changed: String(t.identityChanged)
          }
        }), () => this.gateAllowsWebSocketCached), this.websocketUrl = t.agentUsesHttp2 ? void 0 : E4t(t.baseUrl), this.loadRunSessionFactory = t.loadRunSessionFactory ?? (async () => (await e.e(254).then(e.bind(e, 254))).createAgentWebSocketRunSession), this.now = t.now ?? Date.now, this.gateChangeSubscription = void 0 === this.websocketUrl ? void 0 : t.onDidChangeFeatureGate?.(I4t, () => {
          this.gateAllowsWebSocketCached = !1, this.cancelPreconnect();
          try {
            this.connectionContextTracker.pause();
          } catch (t) {
            this.options.debugLog.info("[AgentRunWebSocket] context subscription cleanup failed while disabling the gate", t);
          }
          const t = ++this.webSocketAdmissionGeneration;
          this.refreshGateSnapshot(t);
        }), this.poolConfigChangeSubscription = void 0 === this.websocketUrl || void 0 === t.getDynamicConfigValue ? void 0 : t.onDidChangeDynamicConfig?.(T4t, () => {
          !this.closed && this.gateAllowsWebSocketCached && this.refreshMaxConnectionsSnapshot(++this.poolConfigRefreshGeneration);
        }), void 0 !== this.gateChangeSubscription && this.refreshGateSnapshot(this.webSocketAdmissionGeneration);
      }
      unary(t, r, e, n, s, i, o) {
        return this.options.httpTransport.unary(t, r, e, n, s, i, o);
      }
      async stream(t, r, e, n, s, i, o) {
        const a = (n, s, a = i) => this.options.httpTransport.stream(t, r, e, s, n, a, o),
          u = this.websocketUrl,
          c = void 0 === u || !function (t, r) {
            return t.typeName === RT.typeName && r.name === RT.methods.run.name;
          }(t, r) || this.draining || !0 === e?.aborted || void 0 !== n && n <= 0;
        if (c) return a(s, n);
        this.assertOpen();
        const l = this.webSocketAdmissionGeneration;
        if (!this.isWebSocketAdmissionCurrent(l)) return a(s, n);
        const m = this.now(),
          d = () => void 0 === n ? void 0 : Math.max(0, n - (this.now() - m)),
          f = () => {
            const t = d();
            if (void 0 !== t && t <= 0) throw new V.T("Agent WebSocket deadline exceeded", H.C.DeadlineExceeded);
            return t;
          },
          p = function (t, r) {
            if (void 0 === r) return {
              signal: t,
              dispose: () => {}
            };
            const e = new AbortController();
            let n;
            const s = () => {
                void 0 !== n && (clearTimeout(n), n = void 0), t?.removeEventListener("abort", o);
              },
              i = t => {
                e.signal.aborted || e.abort(t), s();
              };
            function o() {
              i(t?.reason);
            }
            return !0 === t?.aborted ? i(t.reason) : (t?.addEventListener("abort", o, {
              once: !0
            }), n = setTimeout(() => i(new V.T("Agent WebSocket deadline exceeded", H.C.DeadlineExceeded)), r)), {
              signal: e.signal,
              dispose: s
            };
          }(e, n),
          h = C4t(s);
        let g, _, y;
        try {
          if (g = await M4t(this.loadSessionFactory(), [p.signal, this.closedController.signal]), this.assertOpen(), !this.isWebSocketAdmissionCurrent(l)) return p.dispose(), a(s, f());
          this.throwIfCanceled(p.signal), y = this.connectionContextTracker.current();
          const t = void 0 === p.signal ? y.signal : AbortSignal.any([p.signal, y.signal]);
          _ = await M4t(this.options.prepareUpgrade({
            callerHeaders: h,
            signal: t
          }), [t, this.closedController.signal]), this.assertOpen(), this.throwIfCanceled(p.signal);
        } catch (t) {
          if (p.dispose(), t instanceof O4t) throw t;
          return this.assertOpen(), this.throwIfCanceled(p.signal), this.options.debugLog.info("[AgentRunWebSocket] preparation failed before dialing; using HTTP", t), a(s, f());
        }
        const w = () => {
          const t = C4t(h);
          return t.set("x-request-id", _.requestId), t;
        };
        if (!this.isConnectionGenerationCurrent(y)) return p.dispose(), a(w(), f());
        if (!this.isWebSocketAdmissionCurrent(l)) return p.dispose(), a(w(), f());
        const J = this.ensureSession(g);
        let S;
        try {
          S = await J.run({
            url: u,
            requestId: _.requestId,
            connectionContext: {
              ...y.context,
              credentialFingerprint: _.credentialFingerprint
            },
            headers: _.headers,
            nodeOptions: _.nodeOptions
          }, {
            identity: {
              runId: h.get("x-original-request-id") ?? _.requestId,
              requestId: _.requestId
            },
            headers: _.runHeaders,
            input: U4t(i, r.I),
            canSendRunStart: () => this.isWebSocketAdmissionCurrent(l) && this.isConnectionGenerationCurrent(y),
            contextInvalidationSignal: y.signal,
            reuseOnly: this.fallbackOnColdPoolCached,
            ...(void 0 !== p.signal ? {
              signal: p.signal
            } : {})
          });
        } catch (t) {
          throw p.dispose(), t;
        }
        if ("fallback" === S.kind) {
          p.dispose();
          const t = void 0 === S.replayInput ? void 0 : function (t) {
            let r,
              e = !1,
              n = !1;
            const s = () => {
              if (e) throw new Error("Agent WebSocket replay input is one-shot");
              return e = !0, r = t[Symbol.asyncIterator](), r;
            };
            return {
              input: {
                [Symbol.asyncIterator]: s
              },
              stop(t) {
                if (!n) {
                  n = !0;
                  try {
                    const e = r ?? s(),
                      n = void 0 !== e.throw ? e.throw(t) : e.return?.();
                    n?.catch(() => {});
                  } catch {}
                }
              }
            };
          }(S.replayInput);
          "cold-pool" === S.reason && this.schedulePreconnect();
          try {
            return this.assertOpen(), this.throwIfCanceled(p.signal), this.options.debugLog.info(`[AgentRunWebSocket] run did not start (${S.reason}); using HTTP`), a(w(), f(), void 0 === t ? i : async function* (t, r) {
              for await (const e of t) yield r.fromBinary(e);
            }(t.input, r.I));
          } catch (r) {
            throw t?.stop(r), r;
          }
        }
        return S.response.header.set(P4t.E, "websocket"), {
          stream: !0,
          service: t,
          method: r,
          header: S.response.header,
          trailer: S.response.trailer,
          message: A4t(S.response.message, r.O, () => p.dispose())
        };
      }
      drain() {
        if (!this.closed && !this.draining) {
          this.draining = !0, this.gateAllowsWebSocketCached = !1, this.cancelPreconnect(), this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.poolConfigRefreshGeneration += 1, this.webSocketAdmissionGeneration += 1;
          try {
            this.gateChangeSubscription?.dispose();
          } finally {
            try {
              this.poolConfigChangeSubscription?.dispose();
            } finally {
              try {
                this.connectionContextTracker.invalidate();
              } finally {
                this.session?.retireWhenIdle("selection_drained");
              }
            }
          }
        }
      }
      dispose() {
        if (this.closed) return;
        this.closed = !0, this.draining = !1, this.gateAllowsWebSocketCached = !1, this.cancelPreconnect();
        const t = this.session;
        this.session = void 0;
        try {
          this.gateChangeSubscription?.dispose();
        } finally {
          try {
            this.poolConfigChangeSubscription?.dispose();
          } finally {
            this.closedController.abort(new O4t());
            try {
              this.connectionContextTracker.invalidate();
            } finally {
              t?.close("selection_disposed");
            }
          }
        }
      }
      isWebSocketAdmissionCurrent(t) {
        return !this.closed && !this.draining && this.gateAllowsWebSocketCached && t === this.webSocketAdmissionGeneration;
      }
      isConnectionGenerationCurrent(t) {
        if (t.signal.aborted) return !1;
        try {
          return this.connectionContextTracker.current().signal === t.signal;
        } catch (t) {
          return this.options.debugLog.info("[AgentRunWebSocket] could not verify connection context; using HTTP", t), !1;
        }
      }
      refreshGateSnapshot(t) {
        Promise.resolve().then(() => this.options.checkFeatureGate(I4t)).then(r => {
          if (!this.closed && !this.draining && t === this.webSocketAdmissionGeneration) {
            const t = !0 === r;
            this.gateAllowsWebSocketCached = t, t ? (this.preconnectFailures = 0, this.preconnectOncePoolConfigSettles()) : (this.poolConfigRefreshGeneration += 1, this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.retireCurrentSessionWhenIdle("gate_disabled"));
          }
        }, r => {
          this.closed || this.draining || t !== this.webSocketAdmissionGeneration || (this.gateAllowsWebSocketCached = !1, this.poolConfigRefreshGeneration += 1, this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.retireCurrentSessionWhenIdle("gate_lookup_failed"), this.options.debugLog.info(`[AgentRunWebSocket] could not resolve ${I4t}; using HTTP`, r));
        });
      }
      preconnectOncePoolConfigSettles() {
        this.refreshMaxConnectionsSnapshot(++this.poolConfigRefreshGeneration).then(() => this.schedulePreconnect(), () => this.schedulePreconnect());
      }
      refreshMaxConnectionsSnapshot(t) {
        const r = this.options.getDynamicConfigValue;
        return void 0 === r ? Promise.resolve() : (e = Promise.resolve().then(() => r(T4t)), n = this.options.poolConfigTimeoutMs ?? 1e3, new Promise((t, r) => {
          const s = setTimeout(() => r(new Error(`timed out after ${n}ms`)), n);
          e.then(t, r).finally(() => clearTimeout(s));
        })).then(r => {
          if (this.closed || this.draining || !this.gateAllowsWebSocketCached || t !== this.poolConfigRefreshGeneration) return;
          const e = function (t) {
            if ("object" != typeof t || null === t) return 1;
            const r = t.maxConnections;
            return "number" != typeof r || !Number.isInteger(r) || r < 1 || r > 4 ? 1 : r;
          }(r);
          this.applyKeepalive(function (t) {
            if ("object" != typeof t || null === t) return {};
            const r = t,
              e = R4t(r.keepalivePingIntervalMs, 0),
              n = R4t(r.keepalivePingTimeoutMs, 1e3);
            return {
              ...(void 0 === e ? {} : {
                pingIntervalMs: e
              }),
              ...(void 0 === n ? {} : {
                pingTimeoutMs: n
              })
            };
          }(r)), this.applyMaxConnections(e), this.preconnectMaxRetryDelayCached = function (t) {
            if ("object" != typeof t || null === t) return;
            const r = t.preconnectMaxRetryDelayMs;
            return "number" == typeof r && Number.isInteger(r) && r >= 1e3 && r <= 18e5 ? r : void 0;
          }(r), this.fallbackOnColdPoolCached = function (t) {
            return "object" == typeof t && null !== t && !0 === t.fallbackOnColdPool;
          }(r), this.warmSpareOnLeaseCached = function (t) {
            return "object" == typeof t && null !== t && !0 === t.warmSpareOnLease;
          }(r), 1 !== e && this.options.debugLog.info(`[AgentRunWebSocket] sizing new sessions to ${e} connections`);
        }, r => {
          this.closed || this.draining || !this.gateAllowsWebSocketCached || t !== this.poolConfigRefreshGeneration || (this.applyKeepalive({}), this.applyMaxConnections(1), this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.options.debugLog.info(`[AgentRunWebSocket] could not resolve ${T4t}; using one connection`, r));
        });
        var e, n;
      }
      applyMaxConnections(t) {
        this.maxConnectionsCached !== t && (this.maxConnectionsCached = t, this.retireCurrentSessionWhenIdle("pool_resized"));
      }
      applyKeepalive(t) {
        this.keepaliveCached.pingIntervalMs === t.pingIntervalMs && this.keepaliveCached.pingTimeoutMs === t.pingTimeoutMs || (this.keepaliveCached = t, this.retireCurrentSessionWhenIdle("keepalive_reconfigured"));
      }
      retireCurrentSessionWhenIdle(t) {
        const r = this.session;
        void 0 !== r && (this.session = void 0, r.retireWhenIdle(t));
      }
      preconnectRetryDelayMs() {
        const t = Math.max(1, this.options.preconnectRetryBaseMs ?? 1e3),
          r = Math.max(t, this.options.preconnectMaxRetryDelayMs ?? this.preconnectMaxRetryDelayCached ?? 3e5),
          e = Math.min(Math.max(0, this.preconnectFailures - 1), 30);
        return Math.min(t * 2 ** e, r);
      }
      schedulePreconnect(t = 0) {
        if (!this.closed && !this.draining && this.gateAllowsWebSocketCached && void 0 !== this.websocketUrl && !0 !== this.options.preconnectDisabled) return void 0 !== this.preconnectPromise ? (this.preconnectPending = !0, void (this.preconnectPendingDelayMs = void 0 === this.preconnectPendingDelayMs ? t : Math.min(this.preconnectPendingDelayMs, t))) : void (void 0 === this.preconnectRetryTimer && (this.preconnectRetryTimer = setTimeout(() => {
          this.preconnectRetryTimer = void 0, this.startPreconnect();
        }, Math.max(0, t))));
      }
      startPreconnect() {
        if (this.closed || this.draining || !this.gateAllowsWebSocketCached || void 0 === this.websocketUrl || !0 === this.options.preconnectDisabled) return;
        this.emitPreconnect({
          outcome: "attempted"
        });
        const t = new AbortController();
        this.preconnectController = t;
        const r = this.webSocketAdmissionGeneration,
          e = this.performPreconnect(t.signal, r).then(t => {
            if (void 0 === t) return this.preconnectFailures = 0, void this.emitPreconnect({
              outcome: "succeeded"
            });
            this.closed || this.draining || !this.isWebSocketAdmissionCurrent(r) || (this.emitPreconnect({
              outcome: "failed",
              failureCategory: t
            }), "context_invalidated" !== t && "stale" !== t ? (this.preconnectFailures += 1, this.schedulePreconnect(this.preconnectRetryDelayMs())) : this.preconnectFailures = 0);
          });
        this.preconnectPromise = e, e.finally(() => {
          if (this.preconnectController === t && (this.preconnectController = void 0), this.preconnectPromise === e && (this.preconnectPromise = void 0), this.preconnectPending) {
            const t = this.preconnectPendingDelayMs ?? 0;
            this.preconnectPending = !1, this.preconnectPendingDelayMs = void 0, this.schedulePreconnect(t);
          }
        });
      }
      async performPreconnect(t, r) {
        const e = this.websocketUrl;
        if (void 0 === e) return "stale";
        let n,
          s = "load";
        const i = new AbortController(),
          o = setTimeout(() => i.abort(), Math.max(1, this.options.preconnectAttemptTimeoutMs ?? 1e4)),
          a = AbortSignal.any([t, i.signal, this.closedController.signal]);
        try {
          const t = await M4t(this.loadSessionFactory(), [a]);
          if (!this.isWebSocketAdmissionCurrent(r)) return "stale";
          s = "preparation", n = this.connectionContextTracker.current(), this.observeConnectionGeneration(n);
          const i = AbortSignal.any([a, n.signal]),
            o = await M4t(this.options.prepareUpgrade({
              callerHeaders: new Headers(),
              signal: i
            }), [i]);
          if (!this.isWebSocketAdmissionCurrent(r) || !this.isConnectionGenerationCurrent(n)) return "stale";
          const u = this.ensureSession(t);
          return await u.preconnect({
            url: e,
            requestId: o.requestId,
            connectionContext: {
              ...n.context,
              credentialFingerprint: o.credentialFingerprint
            },
            headers: o.headers,
            nodeOptions: o.nodeOptions
          }, {
            signal: i,
            contextInvalidationSignal: n.signal
          }), this.isWebSocketAdmissionCurrent(r) && this.isConnectionGenerationCurrent(n) ? void 0 : (u.retireWhenIdle(n.signal.aborted ? "context_invalidated" : "preconnect_stale"), n.signal.aborted ? "context_invalidated" : "stale");
        } catch (t) {
          return !0 === n?.signal.aborted ? "context_invalidated" : i.signal.aborted ? "attempt_timeout" : this.preconnectLifecycleCategory(t) ?? s;
        } finally {
          clearTimeout(o);
        }
      }
      observeConnectionGeneration(t) {
        this.observedConnectionSignals.has(t.signal) || (this.observedConnectionSignals.add(t.signal), t.signal.addEventListener("abort", () => {
          if (this.closed || this.draining || !this.gateAllowsWebSocketCached) return;
          const t = void 0 !== this.preconnectPromise;
          this.cancelPreconnect(), this.preconnectFailures = 0, t ? (this.preconnectPending = !0, this.preconnectPendingDelayMs = 0) : this.schedulePreconnect();
        }, {
          once: !0
        }));
      }
      preconnectLifecycleCategory(t) {
        if ("object" != typeof t || null === t || !("code" in t)) return;
        const r = t.code;
        switch (r) {
          case "aborted":
          case "context_invalidated":
          case "handshake_failed":
          case "handshake_timeout":
          case "manager_closed":
          case "open_failed":
          case "open_timeout":
          case "pool_exhausted":
            return r;
          default:
            return;
        }
      }
      cancelPreconnect() {
        void 0 !== this.preconnectRetryTimer && (clearTimeout(this.preconnectRetryTimer), this.preconnectRetryTimer = void 0), this.preconnectPending = !1, this.preconnectPendingDelayMs = void 0, this.preconnectController?.abort(), this.preconnectController = void 0;
      }
      emitPreconnect(t) {
        try {
          this.options.observePreconnect?.(t);
        } catch {}
      }
      emitMetric(t) {
        try {
          this.options.metricsIncrement?.(t);
        } catch {}
      }
      emitLifecycle(t) {
        switch (t.type) {
          case "acquire":
            return void this.emitMetric({
              stat: "transport.agent_websocket_acquire",
              tags: {
                outcome: t.outcome,
                failure_category: "failed" === t.outcome ? t.failureCategory : "none",
                miss_reason: "reused" === t.outcome ? "none" : t.missReason,
                idle_age_bucket: "reused" === t.outcome ? t.idleAgeBucket : "none"
              }
            });
          case "retired":
            return void this.emitMetric({
              stat: "transport.agent_websocket_retired",
              tags: {
                cause: t.cause,
                phase: t.phase,
                socket_age_bucket: t.socketAgeBucket,
                idle_age_bucket: t.idleAgeBucket,
                last_claimed_idle_age_bucket: t.lastClaimedIdleAgeBucket,
                lease_count_bucket: t.leaseCountBucket
              }
            });
          case "peer_closed":
            return void this.emitMetric({
              stat: "transport.agent_websocket_peer_close",
              tags: {
                close_code_category: t.closeCodeCategory,
                has_reason: String(t.hasReason),
                phase: t.phase,
                socket_age_bucket: t.socketAgeBucket,
                idle_age_bucket: t.idleAgeBucket,
                last_claimed_idle_age_bucket: t.lastClaimedIdleAgeBucket,
                lease_count_bucket: t.leaseCountBucket
              }
            });
          default:
            return;
        }
      }
      throwIfCanceled(t) {
        if (!0 === t?.aborted) throw N4t(t);
      }
      loadSessionFactory() {
        return this.sessionFactory ??= this.loadRunSessionFactory(), this.sessionFactory;
      }
      ensureSession(t) {
        return this.session ??= t({
          runWithNetworkContext: t => this.options.runWithNetworkContext(t),
          maxConnections: this.maxConnectionsCached,
          ...(void 0 === this.keepaliveCached.pingIntervalMs ? {} : {
            keepalivePingIntervalMs: this.keepaliveCached.pingIntervalMs
          }),
          ...(void 0 === this.keepaliveCached.pingTimeoutMs ? {} : {
            keepalivePingTimeoutMs: this.keepaliveCached.pingTimeoutMs
          }),
          onPoolWentCold: () => this.schedulePreconnect(),
          onIdleSocketsExhausted: () => {
            this.warmSpareOnLeaseCached && this.schedulePreconnect();
          },
          observePreconnect: t => {
            this.emitPreconnect({
              outcome: t
            }), "expired" === t && this.schedulePreconnect(this.preconnectRetryDelayMs());
          },
          observeLifecycle: t => this.emitLifecycle(t),
          observeFirstMessagePipeline: t => {
            try {
              this.options.metricsIncrement?.({
                stat: "transport.agent_websocket_first_message_pipeline",
                tags: {
                  outcome: t.outcome
                }
              }), "accepted" === t.outcome && this.options.metricsIncrement?.({
                stat: "transport.agent_websocket_first_message_pipeline_time_saved_ms",
                value: t.timeSavedMs
              });
            } catch {}
          }
        }), this.session;
      }
      assertOpen() {
        if (this.closed) throw new O4t();
      }
    }
    function D4t(t, r, e, n = Math.random) {
      const s = r * 2 ** t,
        i = Math.min(s, e);
      return n() * i;
    }
    const F4t = {
      typeName: "aiserver.v1.BidiService",
      methods: {
        bidiAppend: {
          name: "BidiAppend",
          I: IT,
          O: TT,
          kind: a.MethodKind.Unary
        }
      }
    };
    class L4t {
      constructor(t) {
        this.timeoutMs = t, this.queue = [], this.queueHead = 0, this.resolve = void 0, this.reject = void 0, this._end = !1, this.e = void 0, this.basicPromise = new Promise((t, r) => {
          this.resolve = t, this.reject = r;
        });
      }
      hasQueuedValue() {
        return this.queueHead < this.queue.length;
      }
      shiftQueuedValue() {
        const t = this.queue[this.queueHead];
        return this.queue[this.queueHead] = void 0, this.queueHead++, this.queueHead > 64 && 2 * this.queueHead >= this.queue.length && (this.queue = this.queue.slice(this.queueHead), this.queueHead = 0), t;
      }
      push(t) {
        this.queue.push(t), this.resolve && this.resolve();
      }
      end() {
        this.resolve && this.resolve(), this._end = !0;
      }
      error(t) {
        this.reject && this.reject(t), this.e = t;
      }
      resetPromise() {
        this.basicPromise = new Promise((t, r) => {
          this.resolve = t, this.reject = r;
        }).catch(t => {
          this.e = t;
        });
      }
      [Symbol.asyncIterator]() {
        const t = this.timeoutMs;
        return {
          next: async () => {
            try {
              if (void 0 !== this.e) throw this.e;
              if (this.hasQueuedValue()) return {
                done: !1,
                value: this.shiftQueuedValue()
              };
              if (this._end) return {
                done: !0,
                value: void 0
              };
              const r = await async function (t, r) {
                let e;
                try {
                  return await Promise.race([t.then(() => !1), new Promise(t => {
                    e = setTimeout(() => t(!0), r);
                  })]);
                } finally {
                  void 0 !== e && clearTimeout(e);
                }
              }(this.basicPromise, t);
              if (void 0 !== this.e) throw this.e;
              if (this.hasQueuedValue()) return {
                done: !1,
                value: this.shiftQueuedValue()
              };
              if (r || this._end) return {
                done: !0,
                value: void 0
              };
              throw new Error("AsyncIterPushable: should not be here");
            } finally {
              this.resetPromise();
            }
          },
          throw: async t => (this.error(t), this._end = !0, this.resetPromise(), {
            done: !0,
            value: void 0
          })
        };
      }
    }
    function G4t(t) {
      return t.http2Disabled ? t.http1SseDisabled ? "http1_poll" : "http1_sse" : "http2";
    }