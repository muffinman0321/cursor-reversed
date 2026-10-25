75345(e, t, r) {
      "use strict";

      r.d(t, {
        l: () => s
      });
      const n = Symbol("privateInferenceCreateAgentHost");
      function s(e) {
        return Object.defineProperty(e, n, {
          value: !0
        }), e;
      }
    },
    57618(e, t, r) {
      "use strict";

      r.d(t, {
        R2: () => R,
        hj: () => N,
        bL: () => D
      });
      var n = r(95226),
        s = r(37949),
        o = r(33002),
        i = r(98875),
        a = r(60431),
        c = r(46144),
        l = r(17714),
        u = r(4410),
        d = r(67918),
        p = r(98106),
        m = r(16090),
        h = r(21901),
        f = r(14254),
        g = r(56151),
        y = r(33624),
        w = r(56215),
        v = r(70656),
        _ = r(67963),
        b = r(48826),
        S = r(88405),
        k = r(37120);
      function I({
        wrapper: e,
        inner: t,
        mapThrown: r = e => e
      }) {
        const n = t.return?.bind(t);
        void 0 !== n && (e.return = n);
        const s = t.throw?.bind(t);
        return void 0 !== s && (e.throw = e => s(r(e))), e;
      }
      var x,
        E,
        C,
        T,
        P = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      class A {
        constructor() {
          x.add(this), E.set(this, new Map());
        }
        recordSent(e) {
          const t = function (e) {
            if ("conversationAction" !== e.message.case) return;
            const t = e.message.value.action;
            return "injectContextAction" === t.case && "" !== t.value.injectionId ? t.value.injectionId : void 0;
          }(e);
          void 0 !== t && P(this, E, "f").set(t, {
            frame: e,
            state: "settled"
          });
        }
        beginCall() {
          const e = [];
          for (const [t, r] of P(this, E, "f")) "settled" !== r.state && (P(this, E, "f").set(t, {
            frame: r.frame,
            state: "handedOver",
            ack: r.ack
          }), e.push(r.frame));
          const t = {
            handedOver: e,
            admit: e => P(this, x, "m", C).call(this, t, e),
            end: () => P(this, x, "m", T).call(this, t)
          };
          return t;
        }
        unclaimedAcks() {
          return [...P(this, E, "f").values()].flatMap(e => "settled" === e.state ? [] : [e.ack.update]);
        }
      }
      E = new WeakMap(), x = new WeakSet(), C = function (e, t) {
        const r = function (e) {
            if ("interactionUpdate" !== e.message.case) return;
            const t = e.message.value;
            return "contextInjectionState" === t.message.case ? {
              injectionId: t.message.value.injectionId,
              state: t.message.value.state?.state.case,
              message: e,
              update: t
            } : void 0;
          }(t),
          n = void 0 === r ? void 0 : P(this, E, "f").get(r.injectionId);
        return void 0 === r || void 0 === n ? function (e) {
          return "interactionUpdate" === e.message.case && "contextInjectionState" !== e.message.value.message.case;
        }(t) ? [...P(this, x, "m", T).call(this, e), t] : [t] : "handedOver" === n.state && "queued" === r.state ? [] : "queuedForNextTurn" === r.state ? (P(this, E, "f").set(r.injectionId, {
          frame: n.frame,
          state: "held",
          ack: r,
          by: e
        }), []) : (P(this, E, "f").set(r.injectionId, {
          frame: n.frame,
          state: "settled"
        }), [t]);
      }, T = function (e) {
        const t = [];
        for (const [r, n] of P(this, E, "f")) "held" === n.state && n.by === e && (P(this, E, "f").set(r, {
          frame: n.frame,
          state: "settled"
        }), t.push(n.ack.message));
        return t;
      };
      const J = (0, s.h)("HarnessAgentClient");
      class R extends n.SK {
        constructor(e, t) {
          const r = `Module ${e.label} (${(0, S.rw)(e.generation)}) failed`;
          super(`${r}: ${t.reason}`, {
            cause: t.cause instanceof Error ? t.cause : void 0,
            displayInfo: {
              title: r,
              detail: t.reason,
              isRetryable: !1
            }
          }), this.reason = t.reason, this.errorClass = t.errorClass, this.early = t.early, this.module = e;
        }
      }
      const B = new Set([p.C.Unknown, p.C.Internal, p.C.InvalidArgument, p.C.Unimplemented, p.C.DataLoss]);
      function M(e) {
        if (!(e instanceof m.T)) return e;
        const t = (0, v._)(e.rawMessage, e.code);
        if (t === e.rawMessage) return e;
        const r = new m.T(t, e.code, e.metadata, void 0, e.cause);
        return r.details = e.details, r;
      }
      function q(e, t, r = {
        crossed: !1,
        faults: []
      }, n = () => performance.now()) {
        let s = !1;
        const o = () => !0 !== t?.aborted,
          i = (t, r) => {
            const n = o() ? function (e) {
              if (e instanceof m.T && B.has(e.code) && !(e.findDetails(d.vj).length > 0)) return {
                reason: e.rawMessage,
                errorClass: (0, f.s)(e.code)
              };
            }(t) ?? (function (e) {
              return e instanceof m.T && "loop" === e.metadata.get(w.mj);
            }(t) ? {
              reason: t.rawMessage,
              errorClass: "loop"
            } : void 0) : void 0;
            return void 0 === n ? t : new R(e, {
              ...n,
              early: r,
              cause: t
            });
          };
        return {
          requests: e => ({
            [Symbol.asyncIterator]() {
              const t = e[Symbol.asyncIterator]();
              let n = !1;
              return I({
                wrapper: {
                  next: async () => {
                    const e = await t.next();
                    return n ||= !0 !== e.done, e;
                  }
                },
                inner: t,
                mapThrown: e => i(M(e), !n && !r.crossed)
              });
            }
          }),
          responses: t => ({
            [Symbol.asyncIterator]() {
              const a = t[Symbol.asyncIterator]();
              return I({
                wrapper: {
                  async next() {
                    let t;
                    try {
                      t = await a.next();
                    } catch (e) {
                      const t = i(M(e), !r.crossed);
                      throw t instanceof R && r.faults.push(t), t;
                    }
                    if (!0 === t.done) {
                      if (!s && o()) {
                        const t = new R(e, {
                          reason: "stream ended without turnEnded",
                          errorClass: "no_turn_ended",
                          early: !r.crossed
                        });
                        throw r.faults.push(t), t;
                      }
                      return t;
                    }
                    const c = t.value.message,
                      l = "interactionUpdate" === c.case ? c.value.message.case : void 0;
                    return "heartbeat" !== l && (r.crossed = !0, r.lastProgressAt = n()), "turnEnded" === l && (s = !0), t;
                  }
                },
                inner: a
              });
            }
          })
        };
      }
      const O = (0, o.cF)(Symbol("moduleTurn"), void 0);
      function D(e, t) {
        return {
          unary: (t, r, n, s, o, i, a) => e.unary(t, r, n, s, o, i, a),
          stream: async (r, n, s, o, i, a, c) => {
            const l = await e.stream(r, n, s, o, i, a, c);
            return r.typeName === u.h.typeName && n.name === u.h.methods.runInference.name && t.get(new Headers(i).get("x-original-request-id") ?? "")?.(l.header), l;
          }
        };
      }
      function N(e, t, r, o, u, {
        onQuietStop: d,
        turnFailureHolds: p,
        now: m = () => performance.now()
      } = {}) {
        const f = (0, a.Zj)(l.N, function (e) {
            return (0, h.o)({
              httpClient: e.call,
              baseUrl: "https://agent-harness.local",
              useBinaryFormat: !0,
              interceptors: [],
              acceptCompression: [],
              sendCompression: null,
              compressMinBytes: _.k,
              readMaxBytes: _.k,
              writeMaxBytes: _.k
            });
          }(e), {
            injectTraceHeaders: !1,
            extractHeaders: e => e.get(O)?.callerTraceHeaders ?? {}
          }),
          w = new n.PW({
            run: (e, r, n) => {
              const s = e.get(O);
              if (void 0 === s) throw new Error("The harness client's transport serves only its own client's turns");
              s.watchStop();
              const o = new Headers(n?.headers).get("x-request-id");
              null !== o && s.failureHold.beginAttempt(o);
              const i = q(t, n?.signal, s.guard, m),
                a = function (e) {
                  const t = e.beginCall();
                  return {
                    requests: r => ({
                      [Symbol.asyncIterator]() {
                        const n = r[Symbol.asyncIterator](),
                          s = [];
                        let o = !1;
                        return I({
                          wrapper: {
                            next: async () => {
                              const r = s.shift();
                              if (void 0 !== r) return {
                                done: !1,
                                value: r
                              };
                              const i = await n.next();
                              return !0 !== i.done && (e.recordSent(i.value), o || (o = !0, s.push(...t.handedOver))), i;
                            }
                          },
                          inner: n
                        });
                      }
                    }),
                    responses: e => ({
                      [Symbol.asyncIterator]() {
                        const r = e[Symbol.asyncIterator](),
                          n = [];
                        let s = !1;
                        return I({
                          wrapper: {
                            async next() {
                              for (;;) {
                                const e = n.shift();
                                if (void 0 !== e) return {
                                  done: !1,
                                  value: e
                                };
                                if (s) return {
                                  done: !0,
                                  value: void 0
                                };
                                const o = await r.next();
                                !0 === o.done ? (s = !0, n.push(...t.end())) : n.push(...t.admit(o.value));
                              }
                            }
                          },
                          inner: r
                        });
                      }
                    })
                  };
                }(s.steers);
              return i.responses(a.responses(f.run(e, i.requests(a.requests(r)), n)));
            }
          }, y.q.reconnectEndpoint, {
            loop: "module",
            retryLogging: {
              tag: y.q.logTag,
              includeErrorObjects: !1
            },
            decorateAttempt: b.zy,
            prepareAttemptContext: (e, {
              attemptRequestId: t,
              runOptions: r
            }) => (0, g.qo)((0, g.Am)(e, {
              attemptRequestId: t,
              composerId: r.conversationGroupId ?? r.conversationId
            }))
          });
        return {
          run: async (e, t, n, a, l, h, f, y, v, _, {
            onHeader: b,
            ...S
          }) => {
            const I = function (e, t) {
              const r = (0, s.o1)(e, t).with(i.b6, {
                ...e.get(i.b6),
                ...t
              });
              return r.with(c.Fm, (0, c.ts)({
                backend: r.get(c.Fm),
                labels: {
                  ...t
                }
              }));
            }(e, u);
            let x;
            const E = () => {
                x ??= m() - (P.guard.lastProgressAt ?? m());
              },
              C = new Set(),
              T = e => {
                C.has(e) || (C.add(e), e.aborted ? E() : e.addEventListener("abort", E, {
                  once: !0
                }));
              },
              P = {
                guard: {
                  crossed: !1,
                  faults: [],
                  lastProgressAt: m()
                },
                steers: new A(),
                callerTraceHeaders: (0, g.qk)(I),
                watchStop: () => T(y.signal),
                failureHold: new k.X()
              };
            T(e.signal);
            const R = S.generationUUID ?? crypto.randomUUID();
            p?.start(R, P.failureHold), void 0 !== b && o.set(R, e => {
              try {
                b(e);
              } catch (e) {
                J.warn(I, "RunInference onHeader callback threw", {
                  error: String(e)
                });
              }
            });
            try {
              await w.run(I.with(O, P), t, n, a, l, h, f, y, v, _, {
                ...S,
                generationUUID: R,
                requestContextBlobTransportMode: "legacy"
              });
            } finally {
              o.delete(R), p?.end(R, P.failureHold), P.failureHold.flushHeld(I);
              for (const e of P.steers.unclaimedAcks()) await l.sendUpdate(I, e).catch(e => {
                J.warn(I, "Unclaimed steer's ack not delivered", {
                  error: String(e)
                });
              });
              for (const e of C) e.removeEventListener("abort", E);
              if (void 0 !== x && x >= 12e4) try {
                d?.(x);
              } catch (e) {
                J.warn(I, "Quiet stop not reported", {
                  error: String(e)
                });
              }
            }
            r(P.guard.faults);
          }
        };
      }
    },
    59950(e, t, r) {
      "use strict";

      r.d(t, {
        r: () => s
      });
      var n = r(17479);
      function s(e, t) {
        return {
          increment(r, s) {
            try {
              e?.increment?.({
                stat: r,
                value: 1,
                tags: s
              });
            } catch (e) {
              t(`${r} counter not emitted: ${(0, n.g)(e)}`);
            }
          },
          distribution(r, s, o) {
            try {
              e?.distribution({
                stat: r,
                value: s,
                tags: o
              });
            } catch (e) {
              t(`${r} distribution not emitted: ${(0, n.g)(e)}`);
            }
          }
        };
      }
    },
    92893(e, t, r) {
      "use strict";

      r.d(t, {
        k: () => l
      });
      var n = r(37949),
        s = r(56215),
        o = r(17479),
        i = r(36781),
        a = r(81888);
      const c = new Set(s.g3);
      function l(e, t) {
        const r = (0, a.y)(e.info, e.channel, e.sequence),
          {
            metrics: s,
            loopLogContext: l
          } = t,
          d = e => n => {
            try {
              e({
                ...n,
                tags: {
                  ...r,
                  ...n.tags
                }
              });
            } catch (e) {
              t.log(`${n.stat} not emitted: ${(0, o.g)(e)}`);
            }
          };
        return {
          backendTransport: t.backendTransport,
          getPrivacyModeEnum: t.getPrivacyModeEnum,
          ...(void 0 === t.checkFeatureGate ? {} : {
            checkFeatureGate: t.checkFeatureGate
          }),
          spanAttributes: r,
          log: e => {
            const {
              logger: s
            } = e;
            if (void 0 === s || !c.has(e.level)) return void t.log(function (e) {
              const t = "info" === e.level ? "" : `${e.level} `,
                r = void 0 === e.logger ? "" : `${e.logger}: `,
                n = void 0 === e.metadata ? "" : ` ${e.metadata}`,
                s = void 0 === e.error ? "" : ` error=${e.error}`;
              return `${t}${r}${e.message}${n}${s}`;
            }(e));
            const o = l();
            var a;
            o.get(n._O).log(o, {
              level: e.level,
              message: e.message,
              timestamp: new Date(),
              context: o,
              logger: s,
              metadata: {
                ...r,
                ...(a = e.metadata, void 0 === a ? {} : (0, i.d)(a) ?? {
                  metadata: a
                })
              },
              ...(void 0 === e.error ? {} : {
                error: u(e.error, e)
              })
            });
          },
          metrics: {
            increment: d(e => s?.increment?.(e)),
            distribution: d(e => s?.distribution(e)),
            gauge: d(e => s?.gauge?.(e))
          },
          holdTurnFailure: t.turnFailureHolds.lend(t.log)
        };
      }
      function u(e, t) {
        const r = new Error(t.errorMessage ?? e.split("\n", 1)[0]);
        return void 0 !== t.errorName && (r.name = t.errorName), r.stack = e, r;
      }
    }