class Z {
      constructor() {
        this.next = BigInt(0);
      }
      accept(e) {
        if (e !== this.next) throw new Error(`Agent WebSocket sequence ${e} arrived out of order`);
        this.next += BigInt(1);
      }
    }
    class ee {
      constructor(e, t) {
        this.maxBufferedBytes = e, this.onReturn = t, this.values = [], this.readers = [], this.bufferedBytes = 0;
      }
      push(e, t) {
        if (void 0 !== this.terminal) return !0;
        const n = this.readers.shift();
        return void 0 !== n ? (n.resolve({
          done: !1,
          value: e
        }), !0) : !(this.bufferedBytes + t > this.maxBufferedBytes) && (this.bufferedBytes += t, this.values.push({
          value: e,
          bytes: t
        }), !0);
      }
      end() {
        this.settle(void 0);
      }
      error(e) {
        this.settle(e);
      }
      settle(e) {
        if (void 0 === this.terminal) {
          this.terminal = {
            error: e
          }, void 0 !== e && (this.values.length = 0, this.bufferedBytes = 0);
          for (const t of this.readers.splice(0)) void 0 === e ? t.resolve({
            done: !0,
            value: void 0
          }) : t.reject(e);
        }
      }
      [Symbol.asyncIterator]() {
        return {
          next: () => {
            const e = this.values.shift();
            if (void 0 !== e) return this.bufferedBytes -= e.bytes, Promise.resolve({
              done: !1,
              value: e.value
            });
            const t = this.terminal;
            return void 0 !== t ? void 0 === t.error ? Promise.resolve({
              done: !0,
              value: void 0
            }) : Promise.reject(t.error) : new Promise((e, t) => {
              this.readers.push({
                resolve: e,
                reject: t
              });
            });
          },
          return: async () => (await this.onReturn(), {
            done: !0,
            value: void 0
          })
        };
      }
    }
    const te = new Set(["acquisition aborted", "binary-frames-only", "cancelled", "client-closed", "context invalidated", "expired", "failed_precondition", "idle", "lease released while retiring", "lease retired", "manager closed", "manager closed during dial", "opening or handshake failed", "permission_denied", "released socket is not open", "resource_exhausted", "retiring idle socket", "run-complete", "socket error", "socket is not reusable", "write-unacknowledged"]);
    function ne(e) {
      if (void 0 === e || 0 === e.byteLength) return "none";
      const t = e.subarray(0, 128).toString("utf8");
      return te.has(t) ? t : `redacted:${e.byteLength}`;
    }
    function re(e) {
      if (void 0 === e) return "unknown";
      const t = {
        1e3: "normal",
        1001: "going-away",
        1002: "protocol-error",
        1003: "unsupported-data",
        1005: "no-status",
        1006: "abnormal",
        1007: "invalid-payload",
        1008: "policy-violation",
        1009: "message-too-big",
        1010: "extension-required",
        1011: "internal-error",
        1012: "service-restart",
        1013: "try-again-later",
        1014: "bad-gateway",
        1015: "tls-handshake"
      }[e];
      return void 0 !== t ? t : e >= 3e3 && e <= 3999 ? "registered" : e >= 4e3 && e <= 4999 ? "application" : "other";
    }
    const ie = {
      setTimeout: (e, t) => setTimeout(e, t),
      clearTimeout(e) {
        clearTimeout(e);
      }
    };
    function oe(e) {
      return e?.reason instanceof F.T ? e.reason : new F.T("Request canceled", $.C.Canceled);
    }
    function se(e) {
      if (e.byteLength > 5e7) throw new F.T("Agent WebSocket client message exceeds the 50 MB limit", $.C.ResourceExhausted);
    }
    function ae(e, t) {
      let n = !1;
      return {
        [Symbol.asyncIterator]() {
          if (n) throw new Error("Agent WebSocket fallback input is one-shot");
          n = !0;
          let r = !0;
          return {
            next: async () => r ? (r = !1, e) : t.next(),
            return: async () => (r = !1, (await t.return?.()) ?? {
              done: !0,
              value: void 0
            }),
            throw: async e => {
              if (r = !1, void 0 !== t.throw) return t.throw(e);
              throw await t.return?.(), e;
            }
          };
        }
      };
    }
    class ce {
      constructor(e) {
        this.leaseManager = e.leaseManager, this.connectionUsePolicy = e.connectionUsePolicy ?? "sequential-runs", this.acceptTimeoutMs = e.acceptTimeoutMs ?? 3e4, this.cancelFinalizationTimeoutMs = e.cancelFinalizationTimeoutMs ?? 5e3, this.maxBufferedBytes = e.maxBufferedBytes ?? 67108864, this.timers = e.timers ?? ie, this.observeFirstMessagePipeline = e.observeFirstMessagePipeline;
      }
      observePipeline(e) {
        try {
          this.observeFirstMessagePipeline?.(e);
        } catch {}
      }
      async run(e, t) {
        if (!0 === t.signal?.aborted) throw oe(t.signal);
        let n;
        try {
          n = await this.leaseManager.acquire(e, {
            signal: t.signal,
            contextInvalidationSignal: t.contextInvalidationSignal,
            ...(void 0 === t.reuseOnly ? {} : {
              reuseOnly: t.reuseOnly
            })
          });
        } catch (e) {
          if (e instanceof q && "aborted" === e.code) throw oe(t.signal);
          return e instanceof q && "pool_exhausted" === e.code ? {
            kind: "fallback",
            reason: "busy"
          } : e instanceof q && "no_idle_socket" === e.code ? {
            kind: "fallback",
            reason: "cold-pool"
          } : {
            kind: "fallback",
            reason: "lease-unavailable"
          };
        }
        try {
          const e = await this.startRun(n, t);
          return "fallback" === e.kind && n.retire(), e;
        } catch (e) {
          throw n.retire(), e;
        }
      }
      startRun(e, t) {
        const {
            identity: n
          } = t,
          r = e.socket;
        return new Promise((i, o) => {
          let s,
            a,
            c,
            l,
            d,
            u = !1,
            h = !1,
            f = !1,
            g = !1;
          const v = new Promise(e => {
              d = e;
            }),
            p = () => {
              this.timers.clearTimeout(s), r.off("message", S), r.off("error", _), r.off("close", A), t.signal?.removeEventListener("abort", P);
            },
            y = e => {
              u || (u = !0, p(), i(e));
            },
            k = e => {
              u || (u = !0, (e => {
                if (!g && void 0 !== c) {
                  g = !0;
                  try {
                    const t = void 0 !== c.throw ? c.throw(e) : c.return?.();
                    t?.catch(() => {});
                  } catch {}
                }
              })(e), p(), o(e));
            },
            b = (e, t) => {
              void 0 === a || h || (h = !0, this.observePipeline({
                outcome: "ambiguous"
              })), k(new Q(e, {
                cause: t
              }));
            },
            w = e => {
              d(e), b("Agent WebSocket write failed before RunAccepted", e);
            },
            S = r => {
              let i;
              try {
                i = x.fromBinary(Y(r)), M(i);
              } catch (e) {
                return void b("Agent WebSocket sent an unreadable frame before RunAccepted", e);
              }
              if ("runRejected" === i.frame.case) return H(n, i.frame.value.identity) ? (void 0 === a || h || (h = !0, this.observePipeline({
                outcome: "rejected"
              })), void y({
                kind: "fallback",
                reason: "run-rejected",
                ...(void 0 === l || void 0 === c ? {} : {
                  replayInput: ae(l, c)
                })
              })) : void b("Agent WebSocket rejected a different run");
              "runAccepted" === i.frame.case && H(n, i.frame.value.identity) ? (void 0 === a || h || (h = !0, this.observePipeline({
                outcome: "accepted",
                timeSavedMs: Math.max(0, Date.now() - a)
              })), void 0 !== l && void 0 !== c ? y({
                kind: "response",
                response: this.acceptRun({
                  lease: e,
                  request: t,
                  header: j(i.frame.value.headers),
                  inputIterator: c,
                  firstInput: l,
                  firstMessageQueuedBeforeAcceptance: f,
                  preacceptWriteFailure: v
                })
              }) : b("Agent WebSocket accepted before input was initialized")) : b("Agent WebSocket run was not accepted");
            },
            _ = e => {
              b("Agent WebSocket failed before RunAccepted", e);
            },
            A = () => {
              b("Agent WebSocket closed before RunAccepted");
            },
            P = () => {
              this.trySend(r, X(n.runId)), k(oe(t.signal));
            };
          r.on("message", S), r.on("error", _), r.on("close", A), t.signal?.addEventListener("abort", P, {
            once: !0
          }), s = this.timers.setTimeout(() => b("Agent WebSocket run was not accepted in time"), this.acceptTimeoutMs);
          try {
            const i = function (e, t, n) {
              const r = new Headers(t);
              return void 0 !== n && r.set("x-cursor-agent-websocket-reservation-id", n), new I({
                frame: {
                  case: "runStart",
                  value: new m({
                    identity: e,
                    headers: K(r)
                  })
                }
              });
            }(n, t.headers, e.preconnectReservationId);
            if (B(i), 1 !== r.readyState) throw new Error("Agent WebSocket is not open");
            if (!1 === t.canSendRunStart?.()) return void y({
              kind: "fallback",
              reason: "gate-disabled"
            });
            this.send(r, i, w);
          } catch {
            return void y({
              kind: "fallback",
              reason: "run-not-started"
            });
          }
          if (!u) {
            try {
              c = t.input[Symbol.asyncIterator](), l = Promise.resolve().then(() => c.next());
            } catch (e) {
              return void b("Agent WebSocket input could not start after RunStart", e);
            }
            l.then(e => {
              if (!u && !0 !== e.done) {
                try {
                  se(e.value);
                } catch (e) {
                  return this.trySend(r, X(n.runId)), void k(e);
                }
                a = Date.now(), this.observePipeline({
                  outcome: "attempted"
                });
                try {
                  this.send(r, z(n.runId, BigInt(0), e.value), w), f = !0;
                } catch (e) {
                  b("Agent WebSocket first client message could not be queued", e);
                }
              }
            }, e => {
              u || b("Agent WebSocket first input failed before RunAccepted", e);
            }), !0 === t.signal?.aborted && P();
          }
        });
      }
      acceptRun(e) {
        const {
            lease: t,
            request: n
          } = e,
          {
            identity: r
          } = n,
          i = t.socket,
          o = new Headers(),
          s = new Z(),
          a = e.inputIterator,
          c = Date.now(),
          l = {
            stage: e.firstMessageQueuedBeforeAcceptance ? "client-message-queued" : "awaiting-first-input",
            messagesQueued: e.firstMessageQueuedBeforeAcceptance ? 1 : 0,
            bytesQueued: 0
          };
        let d,
          u,
          h,
          f,
          m,
          g = !1,
          v = !1,
          p = !1;
        const y = new Promise(e => {
            m = e;
          }),
          k = e => {
            if (void 0 !== f) return f;
            const t = () => {};
            try {
              f = void 0 !== e && void 0 !== a.throw ? a.throw(e).then(t, t) : a.return?.().then(t, t) ?? Promise.resolve();
            } catch {
              f = Promise.resolve();
            }
            return f;
          },
          b = () => !g && (g = !0, this.timers.clearTimeout(h), this.timers.clearTimeout(u), i.off("message", C), i.off("error", E), i.off("close", W), n.signal?.removeEventListener("abort", B), !0),
          w = e => {
            e ? t.release() : t.retire(), m();
          },
          S = e => {
            b() && (k(e), w(!1));
          },
          _ = () => {
            if (b()) {
              if (k(), !p) try {
                this.send(i, V(r.runId)), p = !0;
              } catch {
                return void w(!1);
              }
              w(!0);
            }
          },
          I = (e, t, n) => {
            if (g) return;
            const r = function (e) {
                const {
                  code: t,
                  reason: n,
                  outbound: r,
                  elapsedMs: i
                } = e;
                return {
                  agentWsPhase: "accepted",
                  agentWsCloseCode: void 0 === t ? "none" : String(t),
                  agentWsCloseCategory: re(t),
                  agentWsCloseReason: ne(n),
                  agentWsOutboundStage: r.stage,
                  agentWsElapsedMs: String(Math.max(0, i)),
                  agentWsClientMessagesQueued: String(r.messagesQueued),
                  agentWsClientPayloadBytesQueued: String(r.bytesQueued)
                };
              }({
                code: n?.code,
                reason: n?.reason,
                outbound: l,
                elapsedMs: Date.now() - c
              }),
              i = new Q(e, {
                cause: t,
                diagnostics: r
              });
            P.error(i), S(i);
          },
          A = (e, t) => {
            g || v || (v = !0, t && P.error(e), k(e), this.trySend(i, X(r.runId)), h = this.timers.setTimeout(() => S(), this.cancelFinalizationTimeoutMs));
          },
          P = new ee(this.maxBufferedBytes, async () => {
            A(new F.T("Response iterator returned", $.C.Canceled), !1), await y;
          }),
          C = e => {
            if (g || void 0 !== d) return;
            let t;
            try {
              t = x.fromBinary(Y(e)), M(t);
            } catch (e) {
              return void I("Accepted Agent WebSocket run sent an unreadable frame", e);
            }
            if ("serverMessage" === t.frame.case) {
              const e = t.frame.value;
              if (e.runId !== r.runId) return void I("Agent WebSocket sent a message for a different run");
              try {
                s.accept(e.sequence);
              } catch (e) {
                return void I("Agent WebSocket sent messages out of order", e);
              }
              return void (P.push(e.message, e.message.byteLength) || I("Agent WebSocket receive buffer exceeded"));
            }
            if ("runEnd" !== t.frame.case || !H(r, t.frame.value.identity)) return void I("Agent WebSocket sent an invalid frame during an accepted run");
            if (j(t.frame.value.trailers).forEach((e, t) => {
              o.append(t, e);
            }), v) return void S();
            const n = t.frame.value.error;
            if (void 0 !== n) {
              const e = function (e) {
                const t = new F.T(e.rawMessage, e.code, j(e.metadata));
                return t.details = e.details.map(e => ({
                  type: e.typeName,
                  value: e.binaryValue
                })), t;
              }(n);
              return P.error(e), void S(e);
            }
            P.end(), "sequential-runs" === this.connectionUsePolicy && function (e) {
              const t = e.filter(e => "x-cursor-agent-websocket-reuse" === e.name.toLowerCase());
              return 1 === t.length && "sequential-v1" === t[0]?.value;
            }(t.frame.value.trailers) ? _() : S();
          },
          E = e => {
            v ? S() : (d ??= e, k(d), void 0 === u && (u = this.timers.setTimeout(() => {
              u = void 0;
              void 0 !== d && I("Accepted Agent WebSocket connection failed", d);
            }, 100)));
          },
          W = (e, t) => {
            v ? S() : I(void 0 === d ? "Accepted Agent WebSocket connection closed" : "Accepted Agent WebSocket connection failed", d, {
              code: e,
              reason: t
            });
          },
          B = () => {
            A(oe(n.signal), !0);
          };
        return i.on("message", C), i.on("error", E), i.on("close", W), n.signal?.addEventListener("abort", B, {
          once: !0
        }), e.preacceptWriteFailure.then(e => {
          g || I("Accepted Agent WebSocket write failed", e);
        }), this.pumpOutbound({
          socket: i,
          identity: r,
          inputIterator: a,
          firstInput: e.firstInput,
          firstMessageQueuedBeforeAcceptance: e.firstMessageQueuedBeforeAcceptance,
          outboundDiagnostics: l,
          isDone: () => v || g || void 0 !== d,
          onHalfCloseSent: () => {
            p = !0;
          },
          onAmbiguous: I
        }), !0 === n.signal?.aborted && B(), e.header.set(U.f, t.socketReuse), {
          header: e.header,
          trailer: o,
          message: P
        };
      }
      async pumpOutbound(e) {
        const {
          socket: t,
          identity: n,
          inputIterator: r,
          outboundDiagnostics: i,
          isDone: o
        } = e;
        try {
          {
            const r = e.firstInput;
            if (e.firstInput = void 0, void 0 === r) throw new Error("Agent WebSocket first input was already released");
            if (!(await this.pumpFirstOutbound({
              socket: t,
              identity: n,
              firstInput: r,
              firstMessageQueuedBeforeAcceptance: e.firstMessageQueuedBeforeAcceptance,
              outboundDiagnostics: i,
              isDone: o,
              onHalfCloseSent: e.onHalfCloseSent
            }))) return;
          }
          let s = BigInt(1);
          for (;;) {
            i.stage = "awaiting-next-input";
            const a = await r.next();
            if (o()) return;
            if (!0 === a.done) return this.send(t, V(n.runId)), i.stage = "half-close-queued", void e.onHalfCloseSent();
            se(a.value), i.stage = "input-ready", this.send(t, z(n.runId, s, a.value)), i.messagesQueued += 1, i.bytesQueued += a.value.byteLength, i.stage = "client-message-queued", s += BigInt(1);
          }
        } catch (t) {
          o() || e.onAmbiguous("Accepted Agent WebSocket outbound delivery became ambiguous", t);
        }
      }
      async pumpFirstOutbound(e) {
        const t = await e.firstInput;
        return !e.isDone() && (!0 === t.done ? (this.send(e.socket, V(e.identity.runId)), e.outboundDiagnostics.stage = "half-close-queued", e.onHalfCloseSent(), !1) : (se(t.value), e.firstMessageQueuedBeforeAcceptance ? e.outboundDiagnostics.bytesQueued = t.value.byteLength : (e.outboundDiagnostics.stage = "input-ready", this.send(e.socket, z(e.identity.runId, BigInt(0), t.value)), e.outboundDiagnostics.messagesQueued = 1, e.outboundDiagnostics.bytesQueued = t.value.byteLength, e.outboundDiagnostics.stage = "client-message-queued"), e.outboundDiagnostics.stage = "awaiting-next-input", !0));
      }
      send(e, t, n) {
        if (B(t), 1 !== e.readyState) throw new Error("Agent WebSocket is not open");
        const r = t.toBinary();
        void 0 !== n ? e.send(r, e => {
          null != e && n(e);
        }) : e.send(r);
      }
      trySend(e, t) {
        try {
          this.send(e, t);
        } catch {}
      }
    }
    function le(e) {
      const t = {};
      return e.forEach((e, n) => {
        t[n] = e;
      }), t;
    }
    function de(e, t) {
      return new r.kb(e.url, [t], {
        followRedirects: !1,
        perMessageDeflate: !1,
        headers: le(e.headers),
        ...(void 0 !== e.nodeOptions.ca ? {
          ca: [...e.nodeOptions.ca]
        } : {}),
        ...(void 0 !== e.nodeOptions.rejectUnauthorized ? {
          rejectUnauthorized: e.nodeOptions.rejectUnauthorized
        } : {})
      });
    }
    function ue(e, t) {
      if (e.connectionContext.endpoint !== t.connectionContext.endpoint) return "endpoint_changed";
      if (e.connectionContext.teamId !== t.connectionContext.teamId) return "team_changed";
      if (e.connectionContext.hasEffectiveProxy !== t.connectionContext.hasEffectiveProxy) return "proxy_changed";
      return (0, i.wN)(e.headers.get("authorization") ?? void 0) !== (0, i.wN)(t.headers.get("authorization") ?? void 0) ? "authorization_changed" : "connection_context_changed";
    }
    const he = e => {
      const t = e.createSocket ?? de,
        n = new O({
          createSocket: (n, r) => e.runWithNetworkContext(() => t(n, r)),
          contextsEqual: (e, t) => (0, i.Es)(e.connectionContext, t.connectionContext),
          classifyContextMismatch: ue,
          ...(void 0 !== e.maxConnections ? {
            maxConnections: e.maxConnections
          } : {}),
          ...(void 0 !== e.keepalivePingIntervalMs ? {
            keepalivePingIntervalMs: e.keepalivePingIntervalMs
          } : {}),
          ...(void 0 !== e.keepalivePingTimeoutMs ? {
            keepalivePingTimeoutMs: e.keepalivePingTimeoutMs
          } : {}),
          ...(void 0 !== e.timers ? {
            timers: e.timers
          } : {}),
          ...(void 0 === e.observePreconnect ? {} : {
            observePreconnect: e.observePreconnect
          }),
          ...(void 0 === e.onPoolWentCold ? {} : {
            onPoolWentCold: e.onPoolWentCold
          }),
          ...(void 0 === e.onIdleSocketsExhausted ? {} : {
            onIdleSocketsExhausted: e.onIdleSocketsExhausted
          }),
          ...(void 0 === e.observeLifecycle ? {} : {
            observeLifecycle: e.observeLifecycle
          })
        }),
        r = new ce({
          leaseManager: n,
          connectionUsePolicy: "sequential-runs",
          ...(void 0 !== e.timers ? {
            timers: e.timers
          } : {}),
          ...(void 0 !== e.observeFirstMessagePipeline ? {
            observeFirstMessagePipeline: e.observeFirstMessagePipeline
          } : {})
        });
      return {
        run: (e, t) => r.run(e, t),
        preconnect: (e, t = {}) => n.preconnect(e, {
          ...t,
          reservationId: e.requestId
        }),
        retireWhenIdle: e => n.retireWhenIdle(e),
        close: e => n.close(e)
      };
    };