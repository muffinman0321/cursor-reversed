class Wn {
        constructor(e) {
          this.options = e, this.closedController = new AbortController(), this.webSocketAdmissionGeneration = 0, this.poolConfigRefreshGeneration = 0, this.gateAllowsWebSocketCached = !1, this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.preconnectFailures = 0, this.preconnectPending = !1, this.observedConnectionSignals = new WeakSet(), this.draining = !1, this.closed = !1, this.connectionContextTracker = new An.tH(e.connectionContext, e => this.emitMetric({
            stat: "transport.agent_websocket_context_change",
            tags: {
              cause: e.cause,
              identity_changed: String(e.identityChanged)
            }
          }), () => this.gateAllowsWebSocketCached), this.websocketUrl = e.agentUsesHttp2 ? void 0 : Un(e.baseUrl), this.loadRunSessionFactory = e.loadRunSessionFactory ?? (async () => (await r.e(254).then(r.bind(r, 60254))).createAgentWebSocketRunSession), this.now = e.now ?? Date.now, this.gateChangeSubscription = void 0 === this.websocketUrl ? void 0 : e.onDidChangeFeatureGate?.(On, () => {
            this.gateAllowsWebSocketCached = !1, this.cancelPreconnect();
            try {
              this.connectionContextTracker.pause();
            } catch (e) {
              this.options.debugLog.info("[AgentRunWebSocket] context subscription cleanup failed while disabling the gate", e);
            }
            const e = ++this.webSocketAdmissionGeneration;
            this.refreshGateSnapshot(e);
          }), this.poolConfigChangeSubscription = void 0 === this.websocketUrl || void 0 === e.getDynamicConfigValue ? void 0 : e.onDidChangeDynamicConfig?.(Dn, () => {
            !this.closed && this.gateAllowsWebSocketCached && this.refreshMaxConnectionsSnapshot(++this.poolConfigRefreshGeneration);
          }), void 0 !== this.gateChangeSubscription && this.refreshGateSnapshot(this.webSocketAdmissionGeneration);
        }
        unary(e, t, r, n, s, o, i) {
          return this.options.httpTransport.unary(e, t, r, n, s, o, i);
        }
        async stream(e, t, r, n, s, o, i) {
          const a = (n, s, a = o) => this.options.httpTransport.stream(e, t, r, s, n, a, i),
            c = this.websocketUrl,
            l = void 0 === c || !function (e, t) {
              return e.typeName === Ee.N.typeName && t.name === Ee.N.methods.run.name;
            }(e, t) || this.draining || !0 === r?.aborted || void 0 !== n && n <= 0;
          if (l) return a(s, n);
          this.assertOpen();
          const u = this.webSocketAdmissionGeneration;
          if (!this.isWebSocketAdmissionCurrent(u)) return a(s, n);
          const d = this.now(),
            h = () => void 0 === n ? void 0 : Math.max(0, n - (this.now() - d)),
            f = () => {
              const e = h();
              if (void 0 !== e && e <= 0) throw new p.T("Agent WebSocket deadline exceeded", m.C.DeadlineExceeded);
              return e;
            },
            g = function (e, t) {
              if (void 0 === t) return {
                signal: e,
                dispose: () => {}
              };
              const r = new AbortController();
              let n;
              const s = () => {
                  void 0 !== n && (clearTimeout(n), n = void 0), e?.removeEventListener("abort", i);
                },
                o = e => {
                  r.signal.aborted || r.abort(e), s();
                };
              function i() {
                o(e?.reason);
              }
              return !0 === e?.aborted ? o(e.reason) : (e?.addEventListener("abort", i, {
                once: !0
              }), n = setTimeout(() => o(new p.T("Agent WebSocket deadline exceeded", m.C.DeadlineExceeded)), t)), {
                signal: r.signal,
                dispose: s
              };
            }(r, n),
            y = $n(s);
          let w, v, _;
          try {
            if (w = await Hn(this.loadSessionFactory(), [g.signal, this.closedController.signal]), this.assertOpen(), !this.isWebSocketAdmissionCurrent(u)) return g.dispose(), a(s, f());
            this.throwIfCanceled(g.signal), _ = this.connectionContextTracker.current();
            const e = void 0 === g.signal ? _.signal : AbortSignal.any([g.signal, _.signal]);
            v = await Hn(this.options.prepareUpgrade({
              callerHeaders: y,
              signal: e
            }), [e, this.closedController.signal]), this.assertOpen(), this.throwIfCanceled(g.signal);
          } catch (e) {
            if (g.dispose(), e instanceof Gn) throw e;
            return this.assertOpen(), this.throwIfCanceled(g.signal), this.options.debugLog.info("[AgentRunWebSocket] preparation failed before dialing; using HTTP", e), a(s, f());
          }
          const b = () => {
            const e = $n(y);
            return e.set("x-request-id", v.requestId), e;
          };
          if (!this.isConnectionGenerationCurrent(_)) return g.dispose(), a(b(), f());
          if (!this.isWebSocketAdmissionCurrent(u)) return g.dispose(), a(b(), f());
          const S = this.ensureSession(w);
          let k;
          try {
            k = await S.run({
              url: c,
              requestId: v.requestId,
              connectionContext: {
                ..._.context,
                credentialFingerprint: v.credentialFingerprint
              },
              headers: v.headers,
              nodeOptions: v.nodeOptions
            }, {
              identity: {
                runId: y.get("x-original-request-id") ?? v.requestId,
                requestId: v.requestId
              },
              headers: v.runHeaders,
              input: Ln(o, t.I),
              canSendRunStart: () => this.isWebSocketAdmissionCurrent(u) && this.isConnectionGenerationCurrent(_),
              contextInvalidationSignal: _.signal,
              reuseOnly: this.fallbackOnColdPoolCached,
              ...(void 0 !== g.signal ? {
                signal: g.signal
              } : {})
            });
          } catch (e) {
            throw g.dispose(), e;
          }
          if ("fallback" === k.kind) {
            g.dispose();
            const e = void 0 === k.replayInput ? void 0 : function (e) {
              let t,
                r = !1,
                n = !1;
              const s = () => {
                if (r) throw new Error("Agent WebSocket replay input is one-shot");
                return r = !0, t = e[Symbol.asyncIterator](), t;
              };
              return {
                input: {
                  [Symbol.asyncIterator]: s
                },
                stop(e) {
                  if (!n) {
                    n = !0;
                    try {
                      const r = t ?? s(),
                        n = void 0 !== r.throw ? r.throw(e) : r.return?.();
                      n?.catch(() => {});
                    } catch {}
                  }
                }
              };
            }(k.replayInput);
            "cold-pool" === k.reason && this.schedulePreconnect();
            try {
              return this.assertOpen(), this.throwIfCanceled(g.signal), this.options.debugLog.info(`[AgentRunWebSocket] run did not start (${k.reason}); using HTTP`), a(b(), f(), void 0 === e ? o : async function* (e, t) {
                for await (const r of e) yield t.fromBinary(r);
              }(e.input, t.I));
            } catch (t) {
              throw e?.stop(t), t;
            }
          }
          return k.response.header.set(qn.E, "websocket"), {
            stream: !0,
            service: e,
            method: t,
            header: k.response.header,
            trailer: k.response.trailer,
            message: jn(k.response.message, t.O, () => g.dispose())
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
          const e = this.session;
          this.session = void 0;
          try {
            this.gateChangeSubscription?.dispose();
          } finally {
            try {
              this.poolConfigChangeSubscription?.dispose();
            } finally {
              this.closedController.abort(new Gn());
              try {
                this.connectionContextTracker.invalidate();
              } finally {
                e?.close("selection_disposed");
              }
            }
          }
        }
        isWebSocketAdmissionCurrent(e) {
          return !this.closed && !this.draining && this.gateAllowsWebSocketCached && e === this.webSocketAdmissionGeneration;
        }
        isConnectionGenerationCurrent(e) {
          if (e.signal.aborted) return !1;
          try {
            return this.connectionContextTracker.current().signal === e.signal;
          } catch (e) {
            return this.options.debugLog.info("[AgentRunWebSocket] could not verify connection context; using HTTP", e), !1;
          }
        }
        refreshGateSnapshot(e) {
          Promise.resolve().then(() => this.options.checkFeatureGate(On)).then(t => {
            if (!this.closed && !this.draining && e === this.webSocketAdmissionGeneration) {
              const e = !0 === t;
              this.gateAllowsWebSocketCached = e, e ? (this.preconnectFailures = 0, this.preconnectOncePoolConfigSettles()) : (this.poolConfigRefreshGeneration += 1, this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.retireCurrentSessionWhenIdle("gate_disabled"));
            }
          }, t => {
            this.closed || this.draining || e !== this.webSocketAdmissionGeneration || (this.gateAllowsWebSocketCached = !1, this.poolConfigRefreshGeneration += 1, this.maxConnectionsCached = 1, this.keepaliveCached = {}, this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.retireCurrentSessionWhenIdle("gate_lookup_failed"), this.options.debugLog.info(`[AgentRunWebSocket] could not resolve ${On}; using HTTP`, t));
          });
        }
        preconnectOncePoolConfigSettles() {
          this.refreshMaxConnectionsSnapshot(++this.poolConfigRefreshGeneration).then(() => this.schedulePreconnect(), () => this.schedulePreconnect());
        }
        refreshMaxConnectionsSnapshot(e) {
          const t = this.options.getDynamicConfigValue;
          return void 0 === t ? Promise.resolve() : (r = Promise.resolve().then(() => t(Dn)), n = this.options.poolConfigTimeoutMs ?? 1e3, new Promise((e, t) => {
            const s = setTimeout(() => t(new Error(`timed out after ${n}ms`)), n);
            r.then(e, t).finally(() => clearTimeout(s));
          })).then(t => {
            if (this.closed || this.draining || !this.gateAllowsWebSocketCached || e !== this.poolConfigRefreshGeneration) return;
            const r = function (e) {
              if ("object" != typeof e || null === e) return 1;
              const t = e.maxConnections;
              return "number" != typeof t || !Number.isInteger(t) || t < 1 || t > 4 ? 1 : t;
            }(t);
            this.applyKeepalive(function (e) {
              if ("object" != typeof e || null === e) return {};
              const t = e,
                r = Fn(t.keepalivePingIntervalMs, 0),
                n = Fn(t.keepalivePingTimeoutMs, 1e3);
              return {
                ...(void 0 === r ? {} : {
                  pingIntervalMs: r
                }),
                ...(void 0 === n ? {} : {
                  pingTimeoutMs: n
                })
              };
            }(t)), this.applyMaxConnections(r), this.preconnectMaxRetryDelayCached = function (e) {
              if ("object" != typeof e || null === e) return;
              const t = e.preconnectMaxRetryDelayMs;
              return "number" == typeof t && Number.isInteger(t) && t >= 1e3 && t <= 18e5 ? t : void 0;
            }(t), this.fallbackOnColdPoolCached = function (e) {
              return "object" == typeof e && null !== e && !0 === e.fallbackOnColdPool;
            }(t), this.warmSpareOnLeaseCached = function (e) {
              return "object" == typeof e && null !== e && !0 === e.warmSpareOnLease;
            }(t), 1 !== r && this.options.debugLog.info(`[AgentRunWebSocket] sizing new sessions to ${r} connections`);
          }, t => {
            this.closed || this.draining || !this.gateAllowsWebSocketCached || e !== this.poolConfigRefreshGeneration || (this.applyKeepalive({}), this.applyMaxConnections(1), this.preconnectMaxRetryDelayCached = void 0, this.fallbackOnColdPoolCached = !1, this.warmSpareOnLeaseCached = !1, this.options.debugLog.info(`[AgentRunWebSocket] could not resolve ${Dn}; using one connection`, t));
          });
          var r, n;
        }
        applyMaxConnections(e) {
          this.maxConnectionsCached !== e && (this.maxConnectionsCached = e, this.retireCurrentSessionWhenIdle("pool_resized"));
        }
        applyKeepalive(e) {
          this.keepaliveCached.pingIntervalMs === e.pingIntervalMs && this.keepaliveCached.pingTimeoutMs === e.pingTimeoutMs || (this.keepaliveCached = e, this.retireCurrentSessionWhenIdle("keepalive_reconfigured"));
        }
        retireCurrentSessionWhenIdle(e) {
          const t = this.session;
          void 0 !== t && (this.session = void 0, t.retireWhenIdle(e));
        }
        preconnectRetryDelayMs() {
          const e = Math.max(1, this.options.preconnectRetryBaseMs ?? 1e3),
            t = Math.max(e, this.options.preconnectMaxRetryDelayMs ?? this.preconnectMaxRetryDelayCached ?? 3e5),
            r = Math.min(Math.max(0, this.preconnectFailures - 1), 30);
          return Math.min(e * 2 ** r, t);
        }
        schedulePreconnect(e = 0) {
          if (!this.closed && !this.draining && this.gateAllowsWebSocketCached && void 0 !== this.websocketUrl && !0 !== this.options.preconnectDisabled) return void 0 !== this.preconnectPromise ? (this.preconnectPending = !0, void (this.preconnectPendingDelayMs = void 0 === this.preconnectPendingDelayMs ? e : Math.min(this.preconnectPendingDelayMs, e))) : void (void 0 === this.preconnectRetryTimer && (this.preconnectRetryTimer = setTimeout(() => {
            this.preconnectRetryTimer = void 0, this.startPreconnect();
          }, Math.max(0, e))));
        }
        startPreconnect() {
          if (this.closed || this.draining || !this.gateAllowsWebSocketCached || void 0 === this.websocketUrl || !0 === this.options.preconnectDisabled) return;
          this.emitPreconnect({
            outcome: "attempted"
          });
          const e = new AbortController();
          this.preconnectController = e;
          const t = this.webSocketAdmissionGeneration,
            r = this.performPreconnect(e.signal, t).then(e => {
              if (void 0 === e) return this.preconnectFailures = 0, void this.emitPreconnect({
                outcome: "succeeded"
              });
              this.closed || this.draining || !this.isWebSocketAdmissionCurrent(t) || (this.emitPreconnect({
                outcome: "failed",
                failureCategory: e
              }), "context_invalidated" !== e && "stale" !== e ? (this.preconnectFailures += 1, this.schedulePreconnect(this.preconnectRetryDelayMs())) : this.preconnectFailures = 0);
            });
          this.preconnectPromise = r, r.finally(() => {
            if (this.preconnectController === e && (this.preconnectController = void 0), this.preconnectPromise === r && (this.preconnectPromise = void 0), this.preconnectPending) {
              const e = this.preconnectPendingDelayMs ?? 0;
              this.preconnectPending = !1, this.preconnectPendingDelayMs = void 0, this.schedulePreconnect(e);
            }
          });
        }
        async performPreconnect(e, t) {
          const r = this.websocketUrl;
          if (void 0 === r) return "stale";
          let n,
            s = "load";
          const o = new AbortController(),
            i = setTimeout(() => o.abort(), Math.max(1, this.options.preconnectAttemptTimeoutMs ?? 1e4)),
            a = AbortSignal.any([e, o.signal, this.closedController.signal]);
          try {
            const e = await Hn(this.loadSessionFactory(), [a]);
            if (!this.isWebSocketAdmissionCurrent(t)) return "stale";
            s = "preparation", n = this.connectionContextTracker.current(), this.observeConnectionGeneration(n);
            const o = AbortSignal.any([a, n.signal]),
              i = await Hn(this.options.prepareUpgrade({
                callerHeaders: new Headers(),
                signal: o
              }), [o]);
            if (!this.isWebSocketAdmissionCurrent(t) || !this.isConnectionGenerationCurrent(n)) return "stale";
            const c = this.ensureSession(e);
            return await c.preconnect({
              url: r,
              requestId: i.requestId,
              connectionContext: {
                ...n.context,
                credentialFingerprint: i.credentialFingerprint
              },
              headers: i.headers,
              nodeOptions: i.nodeOptions
            }, {
              signal: o,
              contextInvalidationSignal: n.signal
            }), this.isWebSocketAdmissionCurrent(t) && this.isConnectionGenerationCurrent(n) ? void 0 : (c.retireWhenIdle(n.signal.aborted ? "context_invalidated" : "preconnect_stale"), n.signal.aborted ? "context_invalidated" : "stale");
          } catch (e) {
            return !0 === n?.signal.aborted ? "context_invalidated" : o.signal.aborted ? "attempt_timeout" : this.preconnectLifecycleCategory(e) ?? s;
          } finally {
            clearTimeout(i);
          }
        }
        observeConnectionGeneration(e) {
          this.observedConnectionSignals.has(e.signal) || (this.observedConnectionSignals.add(e.signal), e.signal.addEventListener("abort", () => {
            if (this.closed || this.draining || !this.gateAllowsWebSocketCached) return;
            const e = void 0 !== this.preconnectPromise;
            this.cancelPreconnect(), this.preconnectFailures = 0, e ? (this.preconnectPending = !0, this.preconnectPendingDelayMs = 0) : this.schedulePreconnect();
          }, {
            once: !0
          }));
        }
        preconnectLifecycleCategory(e) {
          if ("object" != typeof e || null === e || !("code" in e)) return;
          const t = e.code;
          switch (t) {
            case "aborted":
            case "context_invalidated":
            case "handshake_failed":
            case "handshake_timeout":
            case "manager_closed":
            case "open_failed":
            case "open_timeout":
            case "pool_exhausted":
              return t;
            default:
              return;
          }
        }
        cancelPreconnect() {
          void 0 !== this.preconnectRetryTimer && (clearTimeout(this.preconnectRetryTimer), this.preconnectRetryTimer = void 0), this.preconnectPending = !1, this.preconnectPendingDelayMs = void 0, this.preconnectController?.abort(), this.preconnectController = void 0;
        }
        emitPreconnect(e) {
          try {
            this.options.observePreconnect?.(e);
          } catch {}
        }
        emitMetric(e) {
          try {
            this.options.metricsIncrement?.(e);
          } catch {}
        }
        emitLifecycle(e) {
          switch (e.type) {
            case "acquire":
              return void this.emitMetric({
                stat: "transport.agent_websocket_acquire",
                tags: {
                  outcome: e.outcome,
                  failure_category: "failed" === e.outcome ? e.failureCategory : "none",
                  miss_reason: "reused" === e.outcome ? "none" : e.missReason,
                  idle_age_bucket: "reused" === e.outcome ? e.idleAgeBucket : "none"
                }
              });
            case "retired":
              return void this.emitMetric({
                stat: "transport.agent_websocket_retired",
                tags: {
                  cause: e.cause,
                  phase: e.phase,
                  socket_age_bucket: e.socketAgeBucket,
                  idle_age_bucket: e.idleAgeBucket,
                  last_claimed_idle_age_bucket: e.lastClaimedIdleAgeBucket,
                  lease_count_bucket: e.leaseCountBucket
                }
              });
            case "peer_closed":
              return void this.emitMetric({
                stat: "transport.agent_websocket_peer_close",
                tags: {
                  close_code_category: e.closeCodeCategory,
                  has_reason: String(e.hasReason),
                  phase: e.phase,
                  socket_age_bucket: e.socketAgeBucket,
                  idle_age_bucket: e.idleAgeBucket,
                  last_claimed_idle_age_bucket: e.lastClaimedIdleAgeBucket,
                  lease_count_bucket: e.leaseCountBucket
                }
              });
            default:
              return;
          }
        }
        throwIfCanceled(e) {
          if (!0 === e?.aborted) throw zn(e);
        }
        loadSessionFactory() {
          return this.sessionFactory ??= this.loadRunSessionFactory(), this.sessionFactory;
        }
        ensureSession(e) {
          return this.session ??= e({
            runWithNetworkContext: e => this.options.runWithNetworkContext(e),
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
            observePreconnect: e => {
              this.emitPreconnect({
                outcome: e
              }), "expired" === e && this.schedulePreconnect(this.preconnectRetryDelayMs());
            },
            observeLifecycle: e => this.emitLifecycle(e),
            observeFirstMessagePipeline: e => {
              try {
                this.options.metricsIncrement?.({
                  stat: "transport.agent_websocket_first_message_pipeline",
                  tags: {
                    outcome: e.outcome
                  }
                }), "accepted" === e.outcome && this.options.metricsIncrement?.({
                  stat: "transport.agent_websocket_first_message_pipeline_time_saved_ms",
                  value: e.timeSavedMs
                });
              } catch {}
            }
          }), this.session;
        }
        assertOpen() {
          if (this.closed) throw new Gn();
        }
      }
      var Kn = r(11485);
      const Vn = {
        typeName: "aiserver.v1.BidiService",
        methods: {
          bidiAppend: {
            name: "BidiAppend",
            I: Ae.Qd,
            O: Ae.yq,
            kind: L.MethodKind.Unary
          }
        }
      };
      var Yn = r(50081);
      class Zn {
        constructor(e) {
          this.timeoutMs = e, this.queue = [], this.queueHead = 0, this.resolve = void 0, this.reject = void 0, this._end = !1, this.e = void 0, this.basicPromise = new Promise((e, t) => {
            this.resolve = e, this.reject = t;
          });
        }
        hasQueuedValue() {
          return this.queueHead < this.queue.length;
        }
        shiftQueuedValue() {
          const e = this.queue[this.queueHead];
          return this.queue[this.queueHead] = void 0, this.queueHead++, this.queueHead > 64 && 2 * this.queueHead >= this.queue.length && (this.queue = this.queue.slice(this.queueHead), this.queueHead = 0), e;
        }
        push(e) {
          this.queue.push(e), this.resolve && this.resolve();
        }
        end() {
          this.resolve && this.resolve(), this._end = !0;
        }
        error(e) {
          this.reject && this.reject(e), this.e = e;
        }
        resetPromise() {
          this.basicPromise = new Promise((e, t) => {
            this.resolve = e, this.reject = t;
          }).catch(e => {
            this.e = e;
          });
        }
        [Symbol.asyncIterator]() {
          const e = this.timeoutMs;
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
                const t = await async function (e, t) {
                  let r;
                  try {
                    return await Promise.race([e.then(() => !1), new Promise(e => {
                      r = setTimeout(() => e(!0), t);
                    })]);
                  } finally {
                    void 0 !== r && clearTimeout(r);
                  }
                }(this.basicPromise, e);
                if (void 0 !== this.e) throw this.e;
                if (this.hasQueuedValue()) return {
                  done: !1,
                  value: this.shiftQueuedValue()
                };
                if (t || this._end) return {
                  done: !0,
                  value: void 0
                };
                throw new Error("AsyncIterPushable: should not be here");
              } finally {
                this.resetPromise();
              }
            },
            throw: async e => (this.error(e), this._end = !0, this.resetPromise(), {
              done: !0,
              value: void 0
            })
          };
        }
      }
      function Qn(e) {
        return e.http2Disabled ? e.http1SseDisabled ? "http1_poll" : "http1_sse" : "http2";
      }
      function Xn(e, t, r) {
        try {
          e.metricsIncrement({
            stat: t,
            value: 1,
            tags: r
          });
        } catch {}
      }
      function es(e, t) {
        try {
          if (void 0 !== e.logStructured) return void e.logStructured({
            key: "transport",
            ...t
          });
          switch (t.level) {
            case "debug":
              ke.debug("transport", t.message, t.metadata);
              break;
            case "info":
              ke.info("transport", t.message, t.metadata);
              break;
            case "warn":
              ke.warn("transport", t.message, t.metadata);
              break;
            case "error":
              ke.error("transport", t.message, t.error, t.metadata);
          }
        } catch {}
      }
      class ts {
        constructor(e, t) {
          this.transport = e, this.mode = t;
        }
        unary(e, t, r, n, s, o, i) {
          return this.transport.unary(e, t, r, n, s, o, i);
        }
        async stream(e, t, r, n, s, o, i) {
          const a = await this.transport.stream(e, t, r, n, s, o, i);
          return a.header.set(qn.E, this.mode), a;
        }
      }
      const rs = "bidi_append_fix";
      function ns(e) {
        return e instanceof Error ? e : new Error(String(e));
      }
      function ss(e) {
        return e instanceof p.T ? m.C[e.code] : "non_connect";
      }
      function os(e) {
        return e instanceof p.T ? {
          connectCode: m.C[e.code]
        } : {};
      }
      function is(e) {
        try {
          Object.defineProperty(e, "cursorBidiAppendFatal", {
            value: !0,
            enumerable: !1,
            configurable: !0
          });
        } catch {}
        return e;
      }
      function as(e, t) {
        const r = t.filter(e => void 0 !== e);
        return e <= 0 ? Promise.resolve(!r.some(e => e.aborted)) : new Promise(t => {
          let n;
          function s() {
            void 0 !== n && clearTimeout(n);
            for (const e of r) e.removeEventListener("abort", o);
          }
          function o() {
            s(), t(!1);
          }
          n = setTimeout(() => {
            s(), t(!0);
          }, e);
          for (const e of r) e.addEventListener("abort", o, {
            once: !0
          });
          r.some(e => e.aborted) && (s(), t(!1));
        });
      }
      class cs {
        constructor(e) {
          this.waiting = [], this.permits = e;
        }
        async acquire() {
          if (!(this.permits > 0)) return new Promise(e => {
            this.waiting.push(e);
          });
          this.permits--;
        }
        release() {
          if (this.waiting.length > 0) {
            this.waiting.shift()();
          } else this.permits++;
        }
      }