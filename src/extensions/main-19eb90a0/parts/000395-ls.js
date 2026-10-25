class ls {
        constructor(e, t, r, n, s, o) {
          this.host = e, this.bidiEndpointMap = t, this.bidiClient = r, this.transport = n, this.mode = s, this.binaryEncoding = o, this.debugLog = e.debugLog;
        }
        telemetryTags(e) {
          return {
            transport_mode: e.transportMode,
            loop: e.loop,
            target_method: e.targetMethod
          };
        }
        recordAppend(e, t, r) {
          Xn(this.host, "agent_client.bidi_append", {
            ...this.telemetryTags(e),
            outcome: t,
            ...(void 0 === r ? {} : {
              connect_code: ss(r)
            })
          });
        }
        recordPoll(e, t, r) {
          Xn(this.host, "agent_client.bidi_poll", {
            ...this.telemetryTags(e),
            outcome: t,
            ...(void 0 === r ? {} : {
              connect_code: ss(r)
            })
          });
        }
        emitStreamLog(e, t, r, n, s) {
          es(this.host, {
            level: t,
            message: n,
            metadata: {
              service: "bidi_transport",
              subkey: r,
              requestId: e.requestId,
              transportMode: e.transportMode,
              loop: e.loop,
              targetMethod: e.targetMethod,
              ...s
            }
          });
        }
        async unary(e, t, r, n, s, o, i) {
          return this.transport.unary(e, t, r, n, s, o, i);
        }
        async stream(e, t, r, n, s, o, i) {
          const a = function (e) {
              const t = e instanceof Headers ? e.get("x-request-id") : Array.isArray(e) ? e.find(([e]) => "x-request-id" === e)?.[1] : e?.["x-request-id"];
              if ("string" == typeof t) return t;
              const r = (0, $.randomUUID)();
              return e instanceof Headers ? e.set("x-request-id", r) : Array.isArray(e) ? e.push(["x-request-id", r]) : "object" == typeof e && null !== e && (e["x-request-id"] = r), r;
            }(s),
            c = (l = e.typeName, u = t.name, l === Le.h.typeName && u === Le.h.methods.runInference.name ? "local_loop" : l === Ee.N.typeName && u === Ee.N.methods.run.name ? "nal" : l === Je.typeName ? "oal" : "other");
          var l, u;
          const d = this.bidiEndpointMap[t.name];
          d && (t = {
            ...d,
            O: t.O
          });
          const p = {
            requestId: a,
            transportMode: this.mode,
            loop: c,
            targetMethod: t.name
          };
          let m;
          const h = new Promise((e, t) => {
            m = t;
          });
          h.catch(() => {});
          const f = this.connectForStartOfStream(p, e, t, r, n, s, i);
          this.startYieldingInputsToTheServer(p, o, n, r, s, m);
          const g = await f,
            y = g.message,
            w = {
              [Symbol.asyncIterator]() {
                const e = y[Symbol.asyncIterator]();
                return {
                  next: () => Promise.race([e.next(), h]),
                  return: t => e.return?.(t) ?? Promise.resolve({
                    done: !0,
                    value: void 0
                  }),
                  throw: t => e.throw?.(t) ?? Promise.resolve({
                    done: !0,
                    value: void 0
                  })
                };
              }
            };
          return {
            ...g,
            message: w
          };
        }
        startYieldingInputsToTheServer(e, t, r = 6e5, n, s, o) {
          const {
            requestId: i
          } = e;
          this.debugLog.info(`[BidiTransport:${i}] starting to yield inputs to the server, with timeout ${r}ms`), n?.aborted ? this.debugLog.info(`[BidiTransport:${i}] already aborted, not starting`) : Promise.resolve().then(async () => {
            let a = !1;
            try {
              a = await this.host.checkFeatureGate(rs);
            } catch (e) {
              this.debugLog.warn(`[BidiTransport:${i}] failed to check ${rs} feature gate, keeping existing behavior`, e);
            }
            let c = 0,
              l = !1;
            const u = new AbortController(),
              d = t[Symbol.asyncIterator](),
              h = new cs(32),
              f = [],
              g = (t, r, n) => {
                l || (l = !0, u.abort(), this.debugLog.error(`[BidiTransport:${i}] ${r}`), this.recordAppend(e, n.outcome, t), this.emitStreamLog(e, "warn", "bidi_append_fatal", "BidiAppend failed fatally", {
                  outcome: n.outcome,
                  seqno: n.seqno,
                  failures: n.failures,
                  ...os(t)
                }), o(is(ns(t))));
              },
              y = n ? new Promise((e, t) => {
                n.addEventListener("abort", () => t(new Error("Aborted")), {
                  once: !0
                });
              }) : void 0;
            for (y?.catch(() => {}); !l;) try {
              let t;
              const w = new Promise((e, n) => {
                  t = setTimeout(() => n(new Error("Timeout waiting for next input")), r);
                }),
                v = [d.next(), w];
              let _;
              y && v.push(y);
              try {
                _ = await Promise.race(v);
              } finally {
                void 0 !== t && clearTimeout(t);
              }
              if (_.done) {
                this.debugLog.info(`[BidiTransport:${i}] iterator done, breaking loop`);
                break;
              }
              if (await h.acquire(), l) {
                h.release();
                break;
              }
              const b = c++,
                S = new Ae.$r({
                  requestId: i
                }),
                k = _.value.toBinary(),
                I = this.binaryEncoding ? {
                  requestId: S,
                  appendSeqno: BigInt(b),
                  dataBinary: k
                } : {
                  requestId: S,
                  appendSeqno: BigInt(b),
                  data: Buffer.from(k).toString("hex")
                },
                x = async () => {
                  await this.bidiClient.bidiAppend(I, {
                    headers: s
                  });
                },
                E = (a ? (async () => {
                  let t = 0;
                  for (; !n?.aborted && !l;) try {
                    return await x(), void this.recordAppend(e, "ok");
                  } catch (s) {
                    if (n?.aborted || l) return;
                    if (this.debugLog.error(`[BidiTransport:${i}] bidiAppend failed for seqno ${b}:`, s), (r = s) instanceof p.T && r.code !== m.C.Unavailable && r.code !== m.C.Internal && r.code !== m.C.DeadlineExceeded && r.code !== m.C.Aborted) return void g(s, `bidiAppend failed with non-retryable error for seqno ${b}, surfacing fatal append error`, {
                      outcome: "fatal_non_retryable",
                      seqno: b,
                      failures: t + 1
                    });
                    if (t++, t >= 5) return void g(s, `bidiAppend failed ${t} times for seqno ${b}, surfacing fatal append error`, {
                      outcome: "fatal_budget",
                      seqno: b,
                      failures: t
                    });
                    this.recordAppend(e, "retried", s);
                    const o = (0, Kn.w)(t - 1, 1e3, 3e4);
                    this.debugLog.info(`[BidiTransport:${i}] bidiAppend failure #${t}, backing off ${o}ms before retrying seqno ${b}`);
                    if (!(await as(o, [n, u.signal]))) return;
                  }
                  var r;
                })() : x().then(() => {
                  this.recordAppend(e, "ok");
                }, t => {
                  this.debugLog.error(`[BidiTransport:${i}] bidiAppend failed for seqno ${b}:`, t), this.recordAppend(e, "fatal_unretried", t), this.emitStreamLog(e, "warn", "bidi_append_fatal", "BidiAppend failed fatally", {
                    outcome: "fatal_unretried",
                    seqno: b,
                    failures: 1,
                    ...os(t)
                  }), o(is(ns(t)));
                })).finally(() => {
                  h.release();
                });
              f.push(E);
            } catch (t) {
              if ("Timeout waiting for next input" === t.message) {
                this.debugLog.info(`[BidiTransport:${i}] timeout waiting for next input, breaking loop`), this.recordAppend(e, "input_idle_timeout"), this.emitStreamLog(e, "info", "bidi_append_input_idle", "BidiAppend pump closed on input idle", {
                  timeoutMs: r,
                  appendsSent: c
                });
                break;
              }
              if ("Aborted" === t.message) {
                this.debugLog.info(`[BidiTransport:${i}] aborted, breaking loop`);
                break;
              }
              throw this.debugLog.error(`[BidiTransport:${i}] error processing input:`, t), t;
            }
            await Promise.allSettled(f), this.debugLog.info(`[BidiTransport:${i}] finished yielding inputs to the server`);
          }).catch(e => {
            this.debugLog.error(`[BidiTransport:${i}] error in yield promise:`, e);
          });
        }
      }
      class us extends ls {
        async connectForStartOfStream(e, t, r, n, s, o, i) {
          const a = new Ae.$r({
              requestId: e.requestId
            }),
            c = (0, Yn.T$)([a]);
          return this.transport.stream(t, r, n, s, o, c, i);
        }
      }
      class ds extends ls {
        async connectForStartOfStream(e, t, r, n, s, o, i) {
          const {
              requestId: a
            } = e,
            c = new Ae.$r({
              requestId: a
            }),
            l = new Ae.hD({
              requestId: c,
              startRequest: !0
            }),
            u = (0, Yn.T$)([l]),
            d = {
              ...r,
              O: Ae.xy
            };
          let h = await this.transport.stream(t, d, n, s, o, u, i);
          const f = new Zn(s ?? 6e5);
          return async function () {
            let l = !1;
            try {
              l = await this.host.checkFeatureGate(rs);
            } catch (e) {
              this.debugLog.warn(`[BidiTransport:${a}] failed to check ${rs} feature gate, keeping existing behavior`, e);
            }
            let u,
              g = !1,
              y = 0;
            const w = new Ae.hD({
              requestId: c
            });
            try {
              let c = BigInt(0);
              for (; !n?.aborted;) {
                let v = !1;
                for await (const t of h.message) {
                  if (v = !0, t.eof || !0 === n?.aborted) {
                    g = !0;
                    break;
                  }
                  if (t.seqno !== c) {
                    u = t.seqno > c ? "seqno_gap" : "seqno_duplicate", this.emitStreamLog(e, "warn", "bidi_poll_seqno", "BidiPoll refused an out-of-order seqno", {
                      outcome: u,
                      expectedSeqno: c.toString(),
                      receivedSeqno: t.seqno.toString()
                    });
                    const r = `Unexpected seqno: ${t.seqno} != ${c}. Please try again, or contact support if the issue persists.`,
                      n = new Ft.vj({
                        error: Ft.yM.NETWORK_ERROR,
                        details: {
                          title: "Network Error",
                          detail: r,
                          isRetryable: !0
                        },
                        isExpected: !1
                      });
                    throw new p.T(r, m.C.Unavailable, void 0, [n]);
                  }
                  c += BigInt(1);
                  const s = r.O.fromBinary(Buffer.from(t.data, "hex"));
                  f.push(s);
                }
                if (g) {
                  this.recordPoll(e, "eof");
                  break;
                }
                if (this.recordPoll(e, v ? "slice" : "empty"), l && v) y = 0;else if (l) {
                  y++;
                  const e = (0, Kn.w)(y - 1, 1e3, 3e4);
                  this.debugLog.info(`[BidiTransport:${a}] empty poll response #${y}, backing off ${e}ms`);
                  if (!(await as(e, [n]))) break;
                }
                if (n?.aborted) break;
                const _ = (0, Yn.T$)([w]);
                h = await this.transport.stream(t, d, n, s, o, _, i);
              }
            } catch (t) {
              this.recordPoll(e, u ?? (n?.aborted ? "cancelled" : "error"), t), f.error(t);
            } finally {
              f.end();
            }
          }.bind(this)(), {
            ...h,
            method: r,
            message: f
          };
        }
      }
      class ps {
        constructor(e, t, r, n) {
          this.host = e, this.transportFactory = t, this.bidiSSEEndpointMap = r, this.bidiPollEndpointMap = n;
        }
        createTransport(e) {
          if (e.useHttp2) {
            const t = this.transportFactory.createTransport({
              ...e,
              pingConfig: e.pingConfig,
              usePooledConnections: e.usePooledConnections,
              connectionPoolSize: e.connectionPoolSize
            });
            return t.transport = new ts(t.transport, "http2"), t;
          }
          const t = this.transportFactory.createTransport({
            ...e,
            useHttp2: !1,
            getHttp1KeepaliveDisabled: e.getHttp1KeepaliveDisabled,
            http1KeepaliveInitialDelayMs: e.http1KeepaliveInitialDelayMs
          });
          let r = e.bidiTransport?.transport;
          r || (r = t.transport);
          const n = (0, we.UU)(Vn, r),
            s = !0 === e.binaryEncoding;
          return !this.host.isHttp1SseDisabled() ? (t.transport = new us(this.host, this.bidiSSEEndpointMap, n, t.transport, "http1_sse", s), t.transport = new ts(t.transport, "http1_sse")) : (t.transport = new ds(this.host, this.bidiPollEndpointMap, n, t.transport, "http1_poll", s), t.transport = new ts(t.transport, "http1_poll")), t;
        }
      }
      var ms;
      !function (e) {
        e.BACKEND = "backend", e.BIDI = "bidi", e.REPO = "repo", e.HTTP2_REPO = "http2_repo", e.GEO_CPP = "geo_cpp", e.CPP_CONFIG = "cpp_config", e.CMDK = "cmdk", e.TELEM = "telem", e.AGENTIC_COMPOSER = "agentic_composer", e.AGENT = "agent", e.LOCAL_LOOP_INFERENCE = "local_loop_inference", e.ORIGIN = "origin", e.REMOTE_AGENT_HOST_PRESENCE = "remote_agent_host_presence", e.METRICS = "metrics", e.STRUCTURED_LOGS = "structured_logs", e.NETWORK_MONITOR = "network_monitor", e.BACKGROUND_COMPOSER_PROXY = "background_composer_proxy";
      }(ms || (ms = {}));
      const hs = {
        pingIdleConnection: !0,
        pingIntervalMs: 1e4,
        pingTimeoutMs: 2e4,
        idleConnectionTimeoutMs: 3e5
      };
      async function fs(e, t, r) {
        const n = r?.fallbackDefaults;
        try {
          const r = e.getDebugTimeoutPreventionMode();
          if ("always" === r) return void e.log.info(`[HTTP/2 Ping] Timeout prevention enabled by setting (${t})`);
          if ("local_only" === r && function (e) {
            const t = e.getCursorCreds()?.backendUrl;
            return !!t && (t.includes("localhost") || t.includes("lclhst.build"));
          }(e)) return void e.log.info(`[HTTP/2 Ping] Timeout prevention enabled for local backend (${t})`);
          const s = await e.getDynamicConfigValue("http2_ping_config");
          if (!s) return n;
          if (!(Array.isArray(s.enabled) ? s.enabled : []).includes(t)) return;
          const o = {
            pingIdleConnection: s.pingIdleConnection ?? n?.pingIdleConnection,
            pingIntervalMs: s.pingIntervalMs ?? n?.pingIntervalMs,
            pingTimeoutMs: s.pingTimeoutMs ?? n?.pingTimeoutMs,
            idleConnectionTimeoutMs: s.idleConnectionTimeoutMs ?? n?.idleConnectionTimeoutMs
          };
          return n && e.log.info(`[HTTP/2 Ping] ${t} interval=${o.pingIntervalMs} timeout=${o.pingTimeoutMs}`), o;
        } catch (r) {
          return e.log.error(`Failed to get HTTP/2 ping config from Statsig for ${t}`, r), n;
        }
      }
      function gs(e) {
        try {
          return e();
        } catch (e) {
          return !1;
        }
      }
      class ys {
        constructor(e, t, r) {
          this._networkId = 0;
        }
        get networkId() {
          return this._networkId;
        }
        async triggerCallbackIfDisconnected(e, t) {
          return {
            isDisconnected: !1
          };
        }
        dispose() {}
      }
      var ws = r(33122);
      const vs = "aiserver.v1.SCMService",
        _s = (ws.gg, ws.aH, L.MethodKind.Unary, ws.YW, ws.QM, L.MethodKind.Unary, ws.Wg, ws.uk, L.MethodKind.Unary, ws.RS, ws.TG, L.MethodKind.Unary, ws.KR, ws.ME, L.MethodKind.Unary, ws.dn, ws.Vc, L.MethodKind.Unary, ws.dn, ws.n3, L.MethodKind.ServerStreaming, ws.oM, ws.Wn, L.MethodKind.Unary, ws.Jm, ws.jI, L.MethodKind.Unary, ws.Zl, ws.XX, L.MethodKind.Unary, ws.Br, ws.Lj, L.MethodKind.Unary, ws.gg, ws.aH, L.MethodKind.Unary, ws.dn, ws.Vc, L.MethodKind.Unary, ws.Jm, ws.jI, L.MethodKind.Unary, ws.Zl, ws.XX, L.MethodKind.Unary, ws.xo, ws.FH, L.MethodKind.Unary, ws.Dg, ws.$5, L.MethodKind.Unary, ws.Iu, ws.Gj, L.MethodKind.Unary, ws.Y2, ws.q$, L.MethodKind.Unary, ws.Fh, ws.hQ, L.MethodKind.Unary, ws.IK, ws.w4, L.MethodKind.Unary, ws.o$, ws.Gs, L.MethodKind.Unary, ws.Di, ws.BM, L.MethodKind.Unary, ws.aL, ws.Sb, L.MethodKind.Unary, ws.$z, ws.f, L.MethodKind.Unary, ws.uC, ws.I5, L.MethodKind.Unary, ws.E6, ws.I2, L.MethodKind.Unary, ws.L3, ws.HW, L.MethodKind.Unary, ws.sJ, ws.gw, L.MethodKind.ServerStreaming, {
          typeName: "scmapi.v0.ScmService",
          methods: {
            getPullRequest: {
              name: "GetPullRequest",
              I: ws.gg,
              O: ws.aH,
              kind: L.MethodKind.Unary
            },
            getPrAgentContext: {
              name: "GetPrAgentContext",
              I: ws.YW,
              O: ws.QM,
              kind: L.MethodKind.Unary
            },
            getPullRequestStack: {
              name: "GetPullRequestStack",
              I: ws.Wg,
              O: ws.uk,
              kind: L.MethodKind.Unary
            },
            batchGetPullRequests: {
              name: "BatchGetPullRequests",
              I: ws.RS,
              O: ws.TG,
              kind: L.MethodKind.Unary
            },
            batchGetPullRequestStatus: {
              name: "BatchGetPullRequestStatus",
              I: ws.KR,
              O: ws.ME,
              kind: L.MethodKind.Unary
            },
            getPullRequestDiff: {
              name: "GetPullRequestDiff",
              I: ws.dn,
              O: ws.Vc,
              kind: L.MethodKind.Unary
            },
            streamPullRequestDiff: {
              name: "StreamPullRequestDiff",
              I: ws.dn,
              O: ws.n3,
              kind: L.MethodKind.ServerStreaming
            },
            getPullRequestFileContents: {
              name: "GetPullRequestFileContents",
              I: ws.oM,
              O: ws.Wn,
              kind: L.MethodKind.Unary
            },
            getPullRequestChecks: {
              name: "GetPullRequestChecks",
              I: ws.Jm,
              O: ws.jI,
              kind: L.MethodKind.Unary
            },
            getSCMPullRequestCommits: {
              name: "GetSCMPullRequestCommits",
              I: ws.Zl,
              O: ws.XX,
              kind: L.MethodKind.Unary
            },
            getSCMPullRequestTimelineEvents: {
              name: "GetSCMPullRequestTimelineEvents",
              I: ws.Br,
              O: ws.Lj,
              kind: L.MethodKind.Unary
            },
            internalGetPullRequest: {
              name: "InternalGetPullRequest",
              I: ws.gg,
              O: ws.aH,
              kind: L.MethodKind.Unary
            },
            internalGetPullRequestDiff: {
              name: "InternalGetPullRequestDiff",
              I: ws.dn,
              O: ws.Vc,
              kind: L.MethodKind.Unary
            },
            internalGetPullRequestChecks: {
              name: "InternalGetPullRequestChecks",
              I: ws.Jm,
              O: ws.jI,
              kind: L.MethodKind.Unary
            },
            internalGetSCMPullRequestCommits: {
              name: "InternalGetSCMPullRequestCommits",
              I: ws.Zl,
              O: ws.XX,
              kind: L.MethodKind.Unary
            },
            getPullRequestCheckLogExcerpt: {
              name: "GetPullRequestCheckLogExcerpt",
              I: ws.xo,
              O: ws.FH,
              kind: L.MethodKind.Unary
            },
            getBranchComparison: {
              name: "GetBranchComparison",
              I: ws.Dg,
              O: ws.$5,
              kind: L.MethodKind.Unary
            },
            getPullRequestForBranch: {
              name: "GetPullRequestForBranch",
              I: ws.Iu,
              O: ws.Gj,
              kind: L.MethodKind.Unary
            },
            batchGetPullRequestForBranch: {
              name: "BatchGetPullRequestForBranch",
              I: ws.Y2,
              O: ws.q$,
              kind: L.MethodKind.Unary
            },
            mergePullRequest: {
              name: "MergePullRequest",
              I: ws.Fh,
              O: ws.hQ,
              kind: L.MethodKind.Unary
            },
            updatePullRequestTitle: {
              name: "UpdatePullRequestTitle",
              I: ws.IK,
              O: ws.w4,
              kind: L.MethodKind.Unary
            },
            makePullRequestReady: {
              name: "MakePullRequestReady",
              I: ws.o$,
              O: ws.Gs,
              kind: L.MethodKind.Unary
            },
            closePullRequest: {
              name: "ClosePullRequest",
              I: ws.Di,
              O: ws.BM,
              kind: L.MethodKind.Unary
            },
            reopenPullRequest: {
              name: "ReopenPullRequest",
              I: ws.aL,
              O: ws.Sb,
              kind: L.MethodKind.Unary
            },
            enablePullRequestAutoMerge: {
              name: "EnablePullRequestAutoMerge",
              I: ws.$z,
              O: ws.f,
              kind: L.MethodKind.Unary
            },
            disablePullRequestAutoMerge: {
              name: "DisablePullRequestAutoMerge",
              I: ws.uC,
              O: ws.I5,
              kind: L.MethodKind.Unary
            },
            removePullRequestFromMergeQueue: {
              name: "RemovePullRequestFromMergeQueue",
              I: ws.E6,
              O: ws.I2,
              kind: L.MethodKind.Unary
            },
            getPullRequestCodeowners: {
              name: "GetPullRequestCodeowners",
              I: ws.L3,
              O: ws.HW,
              kind: L.MethodKind.Unary
            },
            streamPullRequestUpdates: {
              name: "StreamPullRequestUpdates",
              I: ws.sJ,
              O: ws.gw,
              kind: L.MethodKind.ServerStreaming
            }
          }
        }),
        bs = "expected h2 session, but ALPN protocol failed to negotiate",
        Ss = "scm_api_direct_desktop";
      function ks(e) {
        return e instanceof p.T && (e.code === m.C.Unavailable || e.code === m.C.Unimplemented) && [...e.metadata.keys()].length > 0 && !e.message.includes(bs);
      }
      function Is(e, t) {
        if (void 0 === e) return;
        const r = e - (Date.now() - t);
        if (r <= 0) throw new p.T("the operation timed out", m.C.DeadlineExceeded);
        return r;
      }
      function xs(e) {
        return e.then(e => ({
          ok: !0,
          value: e
        }), e => ({
          ok: !1,
          error: e
        }));
      }
      async function* Es(e) {
        yield* e;
      }
      async function* Cs(e, t) {
        if (!e.ok) throw e.error;
        !0 !== e.value.done && (yield e.value.value, yield* {
          [Symbol.asyncIterator]: () => t
        });
      }
      function Ts(e, t) {
        let r = !1,
          n = 0;
        const s = async () => {
          const t = ++n;
          try {
            const s = await e.checkFeatureGate(Ss);
            t === n && (r = s);
          } catch (t) {
            e.debugLog.error(`[ScmApiFirst] Error checking ${Ss}, keeping previous value`, t);
          }
        };
        s();
        const o = e.onDidChangeGates(e => {
            (void 0 === e.changedGates || e.changedGates.includes(Ss)) && s();
          }),
          i = (t, r) => {
            Xn(e, "transport.scm_api_fallback", {
              method: t,
              connect_code: m.C[r.code]
            }), e.debugLog.info(`[ScmApiFirst] ${t} fell back to ${vs}`, r);
          };
        return {
          route: (e, n) => e !== vs || !r || a(t()) ? n : function (e, t) {
            return {
              async unary(r, n, s, o, i, a, c) {
                if (r.typeName !== vs) return e.unary(r, n, s, o, i, a, c);
                const l = Date.now();
                try {
                  return await e.unary(_s, n, s, o, i, a, c);
                } catch (u) {
                  if (!0 === s?.aborted || !ks(u)) throw u;
                  const d = Is(o, l);
                  return t(n.name, u), e.unary(r, n, s, d, i, a, c);
                }
              },
              async stream(r, n, s, o, i, a, c) {
                if (r.typeName !== vs || n.kind !== L.MethodKind.ServerStreaming) return e.stream(r, n, s, o, i, a, c);
                const l = Date.now(),
                  u = await async function (e) {
                    const t = [];
                    for await (const r of e) t.push(r);
                    return t;
                  }(a),
                  d = e => !0 !== s?.aborted && ks(e),
                  p = a => {
                    const d = Is(o, l);
                    return t(n.name, a), e.stream(r, n, s, d, i, Es(u), c);
                  },
                  m = await xs(e.stream(_s, n, s, o, i, Es(u), c));
                if (!m.ok) {
                  if (!d(m.error)) throw m.error;
                  return p(m.error);
                }
                const h = m.value.message[Symbol.asyncIterator](),
                  f = await xs(h.next());
                return !f.ok && d(f.error) ? p(f.error) : {
                  ...m.value,
                  message: Cs(f, h)
                };
              }
            };
          }(n, i),
          dispose: () => o.dispose()
        };
      }
      const Ps = "origin.v1.OriginService";
      Ce.E.methods.streamNextCursorPrediction.name, Ce.E.methods.getCppEditClassification.name, Ce.E.methods.streamCpp.name, Ce.E.methods.cppConfig.name, Ce.E.methods.cppEditHistoryAppend.name, Ce.E.methods.cppAppend.name, Je.methods.streamUnifiedChatWithTools.name, Je.methods.streamUnifiedChatWithToolsIdempotent.name, Je.methods.warmStreamUnifiedChatWithTools.name, Ce.E.methods.streamStt.name, Ce.E.methods.streamBugBotAgentic.name, Ce.E.methods.streamUiBestOfNJudge.name, Me.I.methods.listBackgroundComposerSecrets.name, Me.I.methods.createBackgroundComposerSecret.name, Me.I.methods.revokeBackgroundComposerSecret.name, Ee.N.methods.run.name, Le.h.methods.runInference.name, Ut.B.typeName, Ut.U.typeName, Te._.typeName, Ee.N.typeName, je.q.typeName;
      var As = r(41692);
      function Js(e) {
        return e.includes("api3.cursor.sh") || e.includes("api4.cursor.sh") || e.includes("gcpp.cursor.sh") || e.includes("api5.cursor.sh");
      }
      class Rs {
        constructor(e) {
          this.options = e, this.sessionOf = new WeakMap(), this.openStreams = new Set(), this.goawayWatched = new WeakSet(), this.now = e.now ?? (() => Date.now()), this.current = e.create(), this.lastResponseByteAt = this.now();
        }
        get authority() {
          return this.current.authority;
        }
        async request(e, t, r, n) {
          this.judgeClosedStreams();
          const s = this.current,
            o = this.now(),
            i = await this.requestWithEstablishTimeout(s, e, t, r, n);
          this.sessionOf.set(i, s);
          const a = {
            stream: i,
            session: s,
            openedAt: o,
            errored: !1
          };
          return this.openStreams.add(a), i.once("error", () => {
            a.errored = !0;
          }), i.once("close", () => this.judge(a)), this.watchGoaway(i.session), i;
        }
        watchGoaway(e) {
          const t = this.options.onGoaway;
          void 0 === t || void 0 === e || this.goawayWatched.has(e) || (this.goawayWatched.add(e), e.once("goaway", r => {
            if (r === o.constants.NGHTTP2_NO_ERROR) for (const r of this.openStreams) if (r.stream.session === e && !r.stream.closed) return void t();
          }));
        }
        judgeClosedStreams() {
          for (const e of this.openStreams) e.stream.closed && this.judge(e);
        }
        judge(e) {
          if (!this.openStreams.delete(e)) return;
          const {
            stream: t,
            session: r,
            openedAt: n
          } = e;
          if (e.errored || t.rstCode === o.constants.NGHTTP2_NO_ERROR || r !== this.current) return;
          const s = this.now() - Math.max(n, this.lastResponseByteAt);
          s < 15e3 || this.replace(r, s, "silent_stream_abandoned");
        }
        replace(e, t, r) {
          this.current = this.options.create(), this.lastResponseByteAt = this.now(), this.options.onReplaced(e, t, r);
        }
        async requestWithEstablishTimeout(e, t, r, n, s) {
          const o = this.options.establishTimeoutMs?.() ?? 0;
          if (!(o > 0)) return e.request(t, r, n, s);
          const i = this.now();
          let a;
          const c = () => {
            a = setTimeout(() => {
              const t = e.state();
              if ("connecting" === t || "verifying" === t) {
                const t = this.now() - i;
                e === this.current && this.replace(e, t, "establish_timeout"), e.abortCurrent(new p.T(`HTTP/2 session not established after ${Math.round(t)} ms`, m.C.Unavailable));
              }
              c();
            }, o), a.unref?.();
          };
          c();
          try {
            return await e.request(t, r, n, s);
          } finally {
            clearTimeout(a);
          }
        }
        notifyResponseByteRead(e) {
          const t = this.sessionOf.get(e);
          void 0 !== t ? (t === this.current && (this.lastResponseByteAt = this.now()), t.notifyResponseByteRead(e)) : this.current.notifyResponseByteRead(e);
        }
      }
      function Bs(e, t, r = "", n = 0) {
        const s = [];
        try {
          const i = e.getType();
          for (const a of i.fields.list()) {
            let c;
            if (a.oneof) {
              const t = e[a.oneof.localName];
              if (!t || t.case !== a.localName) continue;
              c = t.value;
            } else c = e[a.localName];
            if (null == c) continue;
            if (Array.isArray(c) && 0 === c.length) continue;
            const l = r ? `${r}.${a.localName}` : a.localName,
              u = (a.oneof ? new i({
                [a.oneof.localName]: {
                  case: a.localName,
                  value: c
                }
              }) : new i({
                [a.localName]: c
              })).toBinary().byteLength;
            if (n < 3 && null != (o = c) && "function" == typeof o.getType) {
              const e = Bs(c, t, l, n + 1);
              if (e.length > 0) {
                s.push(...e);
                continue;
              }
            }
            s.push({
              fieldName: l,
              sizeBytes: u,
              percentage: u / t * 100
            });
          }
        } catch (e) {
          const t = {
            subkey: "field_breakdown_failed",
            error: e instanceof Error ? e.message : String(e)
          };
          console.warn("[LargeProtoLoggingInterceptor] Failed to compute field breakdown", t), ke.warn("transport", "[LargeProtoLoggingInterceptor] Failed to compute field breakdown", t);
        }
        var o;
        return s.sort((e, t) => t.sizeBytes - e.sizeBytes);
      }
      function Ms(e, t, r, n) {
        const s = performance.now(),
          o = Bs(e, t),
          i = performance.now() - s,
          a = o.slice(0, 5),
          c = (t / 1048576).toFixed(2),
          l = n + i,
          u = {
            service: "large_proto_interceptor",
            subkey: "large_proto_detected",
            method: r,
            typeName: e.getType?.()?.typeName ?? "unknown",
            totalSizeMB: parseFloat(c),
            topFields: a.map(e => ({
              field: e.fieldName,
              sizeBytes: e.sizeBytes,
              percentage: e.percentage
            })),
            timingMs: {
              toBinaryTimeMs: n,
              fieldBreakdownMs: i,
              totalMs: l
            }
          };
        console.warn("[LargeProtoLoggingInterceptor] Large proto message detected", u), ke.warn("transport", "[LargeProtoLoggingInterceptor] Large proto message detected", u);
      }
      function qs(e, t) {
        try {
          if ("function" != typeof e.toBinary) return;
          const r = performance.now(),
            n = e.toBinary().byteLength,
            s = performance.now() - r;
          n > 20971520 && Ms(e, n, t, s);
        } catch (e) {
          const r = {
            subkey: "check_message_size_failed",
            method: t,
            error: e instanceof Error ? e.message : String(e)
          };
          console.warn("[LargeProtoLoggingInterceptor] Failed to check proto message size", r), ke.warn("transport", "[LargeProtoLoggingInterceptor] Failed to check proto message size", r);
        }
      }
      function Os(e) {
        return t => async r => {
          let n = !1;
          try {
            n = await e.checkFeatureGate("large_proto_logging_enabled");
          } catch (e) {
            return t(r);
          }
          if (!n) return t(r);
          const s = r.method.name;
          if (r.method.kind === L.MethodKind.Unary || r.method.kind === L.MethodKind.ServerStreaming) return qs(r.message, s), t(r);
          if (r.method.kind === L.MethodKind.BiDiStreaming || r.method.kind === L.MethodKind.ClientStreaming) {
            const e = function (e, t) {
                return {
                  [Symbol.asyncIterator]() {
                    const r = e[Symbol.asyncIterator]();
                    return {
                      async next() {
                        const e = await r.next();
                        return !e.done && e.value && qs(e.value, t), e;
                      },
                      return: r.return?.bind(r),
                      throw: r.throw?.bind(r)
                    };
                  }
                };
              }(r.message, s),
              n = {
                ...r,
                message: e
              };
            return t(n);
          }
          return t(r);
        };
      }
      function Ds(e) {
        return new Promise(t => setTimeout(t, e));
      }
      function Ns(e, t, r, n) {
        if (n.retriableErrors && n.retriableErrors.length > 0) {
          const s = m.C[e];
          for (const e of n.retriableErrors) if (e.code === s) {
            if (e.method && e.method !== r) continue;
            if (!e.errorMessage) return !0;
            if (t.includes(e.errorMessage)) return !0;
          }
        }
        return !1;
      }
      function Us(e, t) {
        if (!e) return;
        const r = parseInt(e, 10);
        return Number.isNaN(r) || r < t ? void 0 : r;
      }
      function Fs(e, t) {
        const r = e.header,
          n = r.get("X-Cursor-RetryInterceptor-Enabled");
        if (!n || "true" !== n) return null;
        const s = r.get("X-Cursor-RetryInterceptor-MaxRetries"),
          o = r.get("X-Cursor-RetryInterceptor-BaseDelayMs"),
          i = r.get("X-Cursor-RetryInterceptor-MaxDelayMs");
        return {
          maxRetries: Us(s, 0) ?? t.maxRetries,
          baseDelayMs: Us(o, 1) ?? t.baseDelayMs,
          maxDelayMs: Us(i, 1) ?? t.maxDelayMs
        };
      }