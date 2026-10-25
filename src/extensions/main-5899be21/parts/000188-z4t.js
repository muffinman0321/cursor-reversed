function z4t(t, r, e) {
      try {
        t.metricsIncrement({
          stat: r,
          value: 1,
          tags: e
        });
      } catch {}
    }
    function K4t(t, r) {
      try {
        if (void 0 !== t.logStructured) return void t.logStructured({
          key: "transport",
          ...r
        });
        switch (r.level) {
          case "debug":
            en.debug("transport", r.message, r.metadata);
            break;
          case "info":
            en.info("transport", r.message, r.metadata);
            break;
          case "warn":
            en.warn("transport", r.message, r.metadata);
            break;
          case "error":
            en.error("transport", r.message, r.error, r.metadata);
        }
      } catch {}
    }
    class j4t {
      constructor(t, r) {
        this.transport = t, this.mode = r;
      }
      unary(t, r, e, n, s, i, o) {
        return this.transport.unary(t, r, e, n, s, i, o);
      }
      async stream(t, r, e, n, s, i, o) {
        const a = await this.transport.stream(t, r, e, n, s, i, o);
        return a.header.set(P4t.E, this.mode), a;
      }
    }
    const V4t = "bidi_append_fix";
    function H4t(t) {
      return t instanceof Error ? t : new Error(String(t));
    }
    function W4t(t) {
      return t instanceof V.T ? H.C[t.code] : "non_connect";
    }
    function Q4t(t) {
      return t instanceof V.T ? {
        connectCode: H.C[t.code]
      } : {};
    }
    function Y4t(t) {
      try {
        Object.defineProperty(t, "cursorBidiAppendFatal", {
          value: !0,
          enumerable: !1,
          configurable: !0
        });
      } catch {}
      return t;
    }
    function X4t(t) {
      return !(t instanceof V.T) || t.code === H.C.Unavailable || t.code === H.C.Internal || t.code === H.C.DeadlineExceeded || t.code === H.C.Aborted;
    }
    function Z4t(t, r) {
      const e = r.filter(t => void 0 !== t);
      return t <= 0 ? Promise.resolve(!e.some(t => t.aborted)) : new Promise(r => {
        let n;
        function s() {
          void 0 !== n && clearTimeout(n);
          for (const t of e) t.removeEventListener("abort", i);
        }
        function i() {
          s(), r(!1);
        }
        n = setTimeout(() => {
          s(), r(!0);
        }, t);
        for (const t of e) t.addEventListener("abort", i, {
          once: !0
        });
        e.some(t => t.aborted) && (s(), r(!1));
      });
    }
    class t8t {
      constructor(t) {
        this.waiting = [], this.permits = t;
      }
      async acquire() {
        if (!(this.permits > 0)) return new Promise(t => {
          this.waiting.push(t);
        });
        this.permits--;
      }
      release() {
        if (this.waiting.length > 0) {
          this.waiting.shift()();
        } else this.permits++;
      }
    }
    class r8t {
      constructor(t, r, e, n, s, i) {
        this.host = t, this.bidiEndpointMap = r, this.bidiClient = e, this.transport = n, this.mode = s, this.binaryEncoding = i, this.debugLog = t.debugLog;
      }
      telemetryTags(t) {
        return {
          transport_mode: t.transportMode,
          loop: t.loop,
          target_method: t.targetMethod
        };
      }
      recordAppend(t, r, e) {
        z4t(this.host, "agent_client.bidi_append", {
          ...this.telemetryTags(t),
          outcome: r,
          ...(void 0 === e ? {} : {
            connect_code: W4t(e)
          })
        });
      }
      recordPoll(t, r, e) {
        z4t(this.host, "agent_client.bidi_poll", {
          ...this.telemetryTags(t),
          outcome: r,
          ...(void 0 === e ? {} : {
            connect_code: W4t(e)
          })
        });
      }
      emitStreamLog(t, r, e, n, s) {
        K4t(this.host, {
          level: r,
          message: n,
          metadata: {
            service: "bidi_transport",
            subkey: e,
            requestId: t.requestId,
            transportMode: t.transportMode,
            loop: t.loop,
            targetMethod: t.targetMethod,
            ...s
          }
        });
      }
      async unary(t, r, e, n, s, i, o) {
        return this.transport.unary(t, r, e, n, s, i, o);
      }
      async stream(t, r, e, n, s, i, o) {
        const a = function (t) {
            const r = t instanceof Headers ? t.get("x-request-id") : Array.isArray(t) ? t.find(([t]) => "x-request-id" === t)?.[1] : t?.["x-request-id"];
            if ("string" == typeof r) return r;
            const e = (0, qe.randomUUID)();
            return t instanceof Headers ? t.set("x-request-id", e) : Array.isArray(t) ? t.push(["x-request-id", e]) : "object" == typeof t && null !== t && (t["x-request-id"] = e), e;
          }(s),
          u = (c = t.typeName, l = r.name, c === g9t.typeName && l === g9t.methods.runInference.name ? "local_loop" : c === RT.typeName && l === RT.methods.run.name ? "nal" : c === e1t.typeName ? "oal" : "other");
        var c, l;
        const m = this.bidiEndpointMap[r.name];
        m && (r = {
          ...m,
          O: r.O
        });
        const d = {
          requestId: a,
          transportMode: this.mode,
          loop: u,
          targetMethod: r.name
        };
        let f;
        const p = new Promise((t, r) => {
          f = r;
        });
        p.catch(() => {});
        const h = this.connectForStartOfStream(d, t, r, e, n, s, o);
        this.startYieldingInputsToTheServer(d, i, n, e, s, f);
        const g = await h,
          _ = g.message,
          y = {
            [Symbol.asyncIterator]() {
              const t = _[Symbol.asyncIterator]();
              return {
                next: () => Promise.race([t.next(), p]),
                return: r => t.return?.(r) ?? Promise.resolve({
                  done: !0,
                  value: void 0
                }),
                throw: r => t.throw?.(r) ?? Promise.resolve({
                  done: !0,
                  value: void 0
                })
              };
            }
          };
        return {
          ...g,
          message: y
        };
      }
      startYieldingInputsToTheServer(t, r, e = 6e5, n, s, i) {
        const {
          requestId: o
        } = t;
        this.debugLog.info(`[BidiTransport:${o}] starting to yield inputs to the server, with timeout ${e}ms`), n?.aborted ? this.debugLog.info(`[BidiTransport:${o}] already aborted, not starting`) : Promise.resolve().then(async () => {
          let a = !1;
          try {
            a = await this.host.checkFeatureGate(V4t);
          } catch (t) {
            this.debugLog.warn(`[BidiTransport:${o}] failed to check ${V4t} feature gate, keeping existing behavior`, t);
          }
          let u = 0,
            c = !1;
          const l = new AbortController(),
            m = r[Symbol.asyncIterator](),
            d = new t8t(32),
            f = [],
            p = (r, e, n) => {
              c || (c = !0, l.abort(), this.debugLog.error(`[BidiTransport:${o}] ${e}`), this.recordAppend(t, n.outcome, r), this.emitStreamLog(t, "warn", "bidi_append_fatal", "BidiAppend failed fatally", {
                outcome: n.outcome,
                seqno: n.seqno,
                failures: n.failures,
                ...Q4t(r)
              }), i(Y4t(H4t(r))));
            },
            h = n ? new Promise((t, r) => {
              n.addEventListener("abort", () => r(new Error("Aborted")), {
                once: !0
              });
            }) : void 0;
          for (h?.catch(() => {}); !c;) try {
            let r;
            const g = new Promise((t, n) => {
                r = setTimeout(() => n(new Error("Timeout waiting for next input")), e);
              }),
              _ = [m.next(), g];
            let y;
            h && _.push(h);
            try {
              y = await Promise.race(_);
            } finally {
              void 0 !== r && clearTimeout(r);
            }
            if (y.done) {
              this.debugLog.info(`[BidiTransport:${o}] iterator done, breaking loop`);
              break;
            }
            if (await d.acquire(), c) {
              d.release();
              break;
            }
            const w = u++,
              J = new PT({
                requestId: o
              }),
              S = y.value.toBinary(),
              B = this.binaryEncoding ? {
                requestId: J,
                appendSeqno: BigInt(w),
                dataBinary: S
              } : {
                requestId: J,
                appendSeqno: BigInt(w),
                data: Buffer.from(S).toString("hex")
              },
              q = async () => {
                await this.bidiClient.bidiAppend(B, {
                  headers: s
                });
              },
              b = (a ? (async () => {
                let r = 0;
                for (; !n?.aborted && !c;) try {
                  return await q(), void this.recordAppend(t, "ok");
                } catch (e) {
                  if (n?.aborted || c) return;
                  if (this.debugLog.error(`[BidiTransport:${o}] bidiAppend failed for seqno ${w}:`, e), !X4t(e)) return void p(e, `bidiAppend failed with non-retryable error for seqno ${w}, surfacing fatal append error`, {
                    outcome: "fatal_non_retryable",
                    seqno: w,
                    failures: r + 1
                  });
                  if (r++, r >= 5) return void p(e, `bidiAppend failed ${r} times for seqno ${w}, surfacing fatal append error`, {
                    outcome: "fatal_budget",
                    seqno: w,
                    failures: r
                  });
                  this.recordAppend(t, "retried", e);
                  const s = D4t(r - 1, 1e3, 3e4);
                  this.debugLog.info(`[BidiTransport:${o}] bidiAppend failure #${r}, backing off ${s}ms before retrying seqno ${w}`);
                  if (!(await Z4t(s, [n, l.signal]))) return;
                }
              })() : q().then(() => {
                this.recordAppend(t, "ok");
              }, r => {
                this.debugLog.error(`[BidiTransport:${o}] bidiAppend failed for seqno ${w}:`, r), this.recordAppend(t, "fatal_unretried", r), this.emitStreamLog(t, "warn", "bidi_append_fatal", "BidiAppend failed fatally", {
                  outcome: "fatal_unretried",
                  seqno: w,
                  failures: 1,
                  ...Q4t(r)
                }), i(Y4t(H4t(r)));
              })).finally(() => {
                d.release();
              });
            f.push(b);
          } catch (r) {
            if ("Timeout waiting for next input" === r.message) {
              this.debugLog.info(`[BidiTransport:${o}] timeout waiting for next input, breaking loop`), this.recordAppend(t, "input_idle_timeout"), this.emitStreamLog(t, "info", "bidi_append_input_idle", "BidiAppend pump closed on input idle", {
                timeoutMs: e,
                appendsSent: u
              });
              break;
            }
            if ("Aborted" === r.message) {
              this.debugLog.info(`[BidiTransport:${o}] aborted, breaking loop`);
              break;
            }
            throw this.debugLog.error(`[BidiTransport:${o}] error processing input:`, r), r;
          }
          await Promise.allSettled(f), this.debugLog.info(`[BidiTransport:${o}] finished yielding inputs to the server`);
        }).catch(t => {
          this.debugLog.error(`[BidiTransport:${o}] error in yield promise:`, t);
        });
      }
    }
    class e8t extends r8t {
      async connectForStartOfStream(t, r, e, n, s, i, o) {
        const a = pt([new PT({
          requestId: t.requestId
        })]);
        return this.transport.stream(r, e, n, s, i, a, o);
      }
    }
    class n8t extends r8t {
      async connectForStartOfStream(t, r, e, n, s, i, o) {
        const {
            requestId: a
          } = t,
          u = new PT({
            requestId: a
          }),
          c = pt([new xT({
            requestId: u,
            startRequest: !0
          })]),
          l = {
            ...e,
            O: ET
          };
        let m = await this.transport.stream(r, l, n, s, i, c, o);
        const d = new L4t(s ?? 6e5);
        return async function () {
          let c = !1;
          try {
            c = await this.host.checkFeatureGate(V4t);
          } catch (t) {
            this.debugLog.warn(`[BidiTransport:${a}] failed to check ${V4t} feature gate, keeping existing behavior`, t);
          }
          let f,
            p = !1,
            h = 0;
          const g = new xT({
            requestId: u
          });
          try {
            let u = BigInt(0);
            for (; !n?.aborted;) {
              let _ = !1;
              for await (const r of m.message) {
                if (_ = !0, r.eof || !0 === n?.aborted) {
                  p = !0;
                  break;
                }
                if (r.seqno !== u) {
                  f = r.seqno > u ? "seqno_gap" : "seqno_duplicate", this.emitStreamLog(t, "warn", "bidi_poll_seqno", "BidiPoll refused an out-of-order seqno", {
                    outcome: f,
                    expectedSeqno: u.toString(),
                    receivedSeqno: r.seqno.toString()
                  });
                  const e = `Unexpected seqno: ${r.seqno} != ${u}. Please try again, or contact support if the issue persists.`,
                    n = new Pu({
                      error: Iu.NETWORK_ERROR,
                      details: {
                        title: "Network Error",
                        detail: e,
                        isRetryable: !0
                      },
                      isExpected: !1
                    });
                  throw new V.T(e, H.C.Unavailable, void 0, [n]);
                }
                u += BigInt(1);
                const s = e.O.fromBinary(Buffer.from(r.data, "hex"));
                d.push(s);
              }
              if (p) {
                this.recordPoll(t, "eof");
                break;
              }
              if (this.recordPoll(t, _ ? "slice" : "empty"), c && _) h = 0;else if (c) {
                h++;
                const t = D4t(h - 1, 1e3, 3e4);
                this.debugLog.info(`[BidiTransport:${a}] empty poll response #${h}, backing off ${t}ms`);
                if (!(await Z4t(t, [n]))) break;
              }
              if (n?.aborted) break;
              const y = pt([g]);
              m = await this.transport.stream(r, l, n, s, i, y, o);
            }
          } catch (r) {
            this.recordPoll(t, f ?? (n?.aborted ? "cancelled" : "error"), r), d.error(r);
          } finally {
            d.end();
          }
        }.bind(this)(), {
          ...m,
          method: e,
          message: d
        };
      }
    }
    class s8t {
      constructor(t, r, e, n) {
        this.host = t, this.transportFactory = r, this.bidiSSEEndpointMap = e, this.bidiPollEndpointMap = n;
      }
      createTransport(t) {
        if (t.useHttp2) {
          const r = this.transportFactory.createTransport({
            ...t,
            pingConfig: t.pingConfig,
            usePooledConnections: t.usePooledConnections,
            connectionPoolSize: t.connectionPoolSize
          });
          return r.transport = new j4t(r.transport, "http2"), r;
        }
        const r = this.transportFactory.createTransport({
          ...t,
          useHttp2: !1,
          getHttp1KeepaliveDisabled: t.getHttp1KeepaliveDisabled,
          http1KeepaliveInitialDelayMs: t.http1KeepaliveInitialDelayMs
        });
        let e = t.bidiTransport?.transport;
        e || (e = r.transport);
        const n = wt(F4t, e),
          s = !0 === t.binaryEncoding;
        return !this.host.isHttp1SseDisabled() ? (r.transport = new e8t(this.host, this.bidiSSEEndpointMap, n, r.transport, "http1_sse", s), r.transport = new j4t(r.transport, "http1_sse")) : (r.transport = new n8t(this.host, this.bidiPollEndpointMap, n, r.transport, "http1_poll", s), r.transport = new j4t(r.transport, "http1_poll")), r;
      }
    }
    var i8t;
    !function (t) {
      t.BACKEND = "backend", t.BIDI = "bidi", t.REPO = "repo", t.HTTP2_REPO = "http2_repo", t.GEO_CPP = "geo_cpp", t.CPP_CONFIG = "cpp_config", t.CMDK = "cmdk", t.TELEM = "telem", t.AGENTIC_COMPOSER = "agentic_composer", t.AGENT = "agent", t.LOCAL_LOOP_INFERENCE = "local_loop_inference", t.ORIGIN = "origin", t.REMOTE_AGENT_HOST_PRESENCE = "remote_agent_host_presence", t.METRICS = "metrics", t.STRUCTURED_LOGS = "structured_logs", t.NETWORK_MONITOR = "network_monitor", t.BACKGROUND_COMPOSER_PROXY = "background_composer_proxy";
    }(i8t || (i8t = {}));
    const o8t = {
      pingIdleConnection: !0,
      pingIntervalMs: 1e4,
      pingTimeoutMs: 2e4,
      idleConnectionTimeoutMs: 3e5
    };
    async function a8t(t, r, e) {
      const n = e?.fallbackDefaults;
      try {
        const e = t.getDebugTimeoutPreventionMode();
        if ("always" === e) return void t.log.info(`[HTTP/2 Ping] Timeout prevention enabled by setting (${r})`);
        if ("local_only" === e && function (t) {
          const r = t.getCursorCreds()?.backendUrl;
          return !!r && (r.includes("localhost") || r.includes("lclhst.build"));
        }(t)) return void t.log.info(`[HTTP/2 Ping] Timeout prevention enabled for local backend (${r})`);
        const s = await t.getDynamicConfigValue("http2_ping_config");
        if (!s) return n;
        if (!(Array.isArray(s.enabled) ? s.enabled : []).includes(r)) return;
        const i = {
          pingIdleConnection: s.pingIdleConnection ?? n?.pingIdleConnection,
          pingIntervalMs: s.pingIntervalMs ?? n?.pingIntervalMs,
          pingTimeoutMs: s.pingTimeoutMs ?? n?.pingTimeoutMs,
          idleConnectionTimeoutMs: s.idleConnectionTimeoutMs ?? n?.idleConnectionTimeoutMs
        };
        return n && t.log.info(`[HTTP/2 Ping] ${r} interval=${i.pingIntervalMs} timeout=${i.pingTimeoutMs}`), i;
      } catch (e) {
        return t.log.error(`Failed to get HTTP/2 ping config from Statsig for ${r}`, e), n;
      }
    }
    function u8t(t) {
      try {
        return t();
      } catch (t) {
        return !1;
      }
    }
    class c8t {
      constructor(t, r, e) {
        this._networkId = 0;
      }
      get networkId() {
        return this._networkId;
      }
      async triggerCallbackIfDisconnected(t, r) {
        return {
          isDisconnected: !1
        };
      }
      dispose() {}
    }
    const l8t = "aiserver.v1.SCMService",
      m8t = (a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.ServerStreaming, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.ServerStreaming, {
        typeName: "scmapi.v0.ScmService",
        methods: {
          getPullRequest: {
            name: "GetPullRequest",
            I: zMt,
            O: KMt,
            kind: a.MethodKind.Unary
          },
          getPrAgentContext: {
            name: "GetPrAgentContext",
            I: jMt,
            O: YMt,
            kind: a.MethodKind.Unary
          },
          getPullRequestStack: {
            name: "GetPullRequestStack",
            I: XMt,
            O: ZMt,
            kind: a.MethodKind.Unary
          },
          batchGetPullRequests: {
            name: "BatchGetPullRequests",
            I: n$t,
            O: s$t,
            kind: a.MethodKind.Unary
          },
          batchGetPullRequestStatus: {
            name: "BatchGetPullRequestStatus",
            I: i$t,
            O: o$t,
            kind: a.MethodKind.Unary
          },
          getPullRequestDiff: {
            name: "GetPullRequestDiff",
            I: p$t,
            O: x$t,
            kind: a.MethodKind.Unary
          },
          streamPullRequestDiff: {
            name: "StreamPullRequestDiff",
            I: p$t,
            O: E$t,
            kind: a.MethodKind.ServerStreaming
          },
          getPullRequestFileContents: {
            name: "GetPullRequestFileContents",
            I: h$t,
            O: g$t,
            kind: a.MethodKind.Unary
          },
          getPullRequestChecks: {
            name: "GetPullRequestChecks",
            I: _$t,
            O: y$t,
            kind: a.MethodKind.Unary
          },
          getSCMPullRequestCommits: {
            name: "GetSCMPullRequestCommits",
            I: B$t,
            O: q$t,
            kind: a.MethodKind.Unary
          },
          getSCMPullRequestTimelineEvents: {
            name: "GetSCMPullRequestTimelineEvents",
            I: k$t,
            O: P$t,
            kind: a.MethodKind.Unary
          },
          internalGetPullRequest: {
            name: "InternalGetPullRequest",
            I: zMt,
            O: KMt,
            kind: a.MethodKind.Unary
          },
          internalGetPullRequestDiff: {
            name: "InternalGetPullRequestDiff",
            I: p$t,
            O: x$t,
            kind: a.MethodKind.Unary
          },
          internalGetPullRequestChecks: {
            name: "InternalGetPullRequestChecks",
            I: _$t,
            O: y$t,
            kind: a.MethodKind.Unary
          },
          internalGetSCMPullRequestCommits: {
            name: "InternalGetSCMPullRequestCommits",
            I: B$t,
            O: q$t,
            kind: a.MethodKind.Unary
          },
          getPullRequestCheckLogExcerpt: {
            name: "GetPullRequestCheckLogExcerpt",
            I: aDt,
            O: hDt,
            kind: a.MethodKind.Unary
          },
          getBranchComparison: {
            name: "GetBranchComparison",
            I: O$t,
            O: N$t,
            kind: a.MethodKind.Unary
          },
          getPullRequestForBranch: {
            name: "GetPullRequestForBranch",
            I: M$t,
            O: $$t,
            kind: a.MethodKind.Unary
          },
          batchGetPullRequestForBranch: {
            name: "BatchGetPullRequestForBranch",
            I: F$t,
            O: G$t,
            kind: a.MethodKind.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: K$t,
            O: j$t,
            kind: a.MethodKind.Unary
          },
          updatePullRequestTitle: {
            name: "UpdatePullRequestTitle",
            I: V$t,
            O: H$t,
            kind: a.MethodKind.Unary
          },
          makePullRequestReady: {
            name: "MakePullRequestReady",
            I: W$t,
            O: Q$t,
            kind: a.MethodKind.Unary
          },
          closePullRequest: {
            name: "ClosePullRequest",
            I: Y$t,
            O: X$t,
            kind: a.MethodKind.Unary
          },
          reopenPullRequest: {
            name: "ReopenPullRequest",
            I: Z$t,
            O: tDt,
            kind: a.MethodKind.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: rDt,
            O: eDt,
            kind: a.MethodKind.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: nDt,
            O: sDt,
            kind: a.MethodKind.Unary
          },
          removePullRequestFromMergeQueue: {
            name: "RemovePullRequestFromMergeQueue",
            I: iDt,
            O: oDt,
            kind: a.MethodKind.Unary
          },
          getPullRequestCodeowners: {
            name: "GetPullRequestCodeowners",
            I: uDt,
            O: lDt,
            kind: a.MethodKind.Unary
          },
          streamPullRequestUpdates: {
            name: "StreamPullRequestUpdates",
            I: mDt,
            O: pDt,
            kind: a.MethodKind.ServerStreaming
          }
        }
      }),
      d8t = "expected h2 session, but ALPN protocol failed to negotiate",
      f8t = "scm_api_direct_desktop";
    function p8t(t) {
      return t instanceof V.T && (t.code === H.C.Unavailable || t.code === H.C.Unimplemented) && [...t.metadata.keys()].length > 0 && !t.message.includes(d8t);
    }
    function h8t(t, r) {
      if (void 0 === t) return;
      const e = t - (Date.now() - r);
      if (e <= 0) throw new V.T("the operation timed out", H.C.DeadlineExceeded);
      return e;
    }
    function g8t(t) {
      return t.then(t => ({
        ok: !0,
        value: t
      }), t => ({
        ok: !1,
        error: t
      }));
    }
    async function* _8t(t) {
      yield* t;
    }
    async function* y8t(t, r) {
      if (!t.ok) throw t.error;
      !0 !== t.value.done && (yield t.value.value, yield* {
        [Symbol.asyncIterator]: () => r
      });
    }
    function w8t(t, r) {
      let e = !1,
        n = 0;
      const s = async () => {
        const r = ++n;
        try {
          const s = await t.checkFeatureGate(f8t);
          r === n && (e = s);
        } catch (r) {
          t.debugLog.error(`[ScmApiFirst] Error checking ${f8t}, keeping previous value`, r);
        }
      };
      s();
      const i = t.onDidChangeGates(t => {
          (void 0 === t.changedGates || t.changedGates.includes(f8t)) && s();
        }),
        o = (r, e) => {
          z4t(t, "transport.scm_api_fallback", {
            method: r,
            connect_code: H.C[e.code]
          }), t.debugLog.info(`[ScmApiFirst] ${r} fell back to ${l8t}`, e);
        };
      return {
        route: (t, n) => t !== l8t || !e || Vr(r()) ? n : function (t, r) {
          return {
            async unary(e, n, s, i, o, a, u) {
              if (e.typeName !== l8t) return t.unary(e, n, s, i, o, a, u);
              const c = Date.now();
              try {
                return await t.unary(m8t, n, s, i, o, a, u);
              } catch (l) {
                if (!0 === s?.aborted || !p8t(l)) throw l;
                const m = h8t(i, c);
                return r(n.name, l), t.unary(e, n, s, m, o, a, u);
              }
            },
            async stream(e, n, s, i, o, u, c) {
              if (e.typeName !== l8t || n.kind !== a.MethodKind.ServerStreaming) return t.stream(e, n, s, i, o, u, c);
              const l = Date.now(),
                m = await async function (t) {
                  const r = [];
                  for await (const e of t) r.push(e);
                  return r;
                }(u),
                d = t => !0 !== s?.aborted && p8t(t),
                f = a => {
                  const u = h8t(i, l);
                  return r(n.name, a), t.stream(e, n, s, u, o, _8t(m), c);
                },
                p = await g8t(t.stream(m8t, n, s, i, o, _8t(m), c));
              if (!p.ok) {
                if (!d(p.error)) throw p.error;
                return f(p.error);
              }
              const h = p.value.message[Symbol.asyncIterator](),
                g = await g8t(h.next());
              return !g.ok && d(g.error) ? f(g.error) : {
                ...p.value,
                message: y8t(g, h)
              };
            }
          };
        }(n, o),
        dispose: () => i.dispose()
      };
    }
    const J8t = "origin.v1.OriginService",
      S8t = (l1.methods.streamNextCursorPrediction.name, l1.methods.getCppEditClassification.name, l1.methods.streamCpp.name, l1.methods.cppConfig.name, l1.methods.cppEditHistoryAppend.name, l1.methods.cppAppend.name, e1t.methods.streamUnifiedChatWithTools.name, e1t.methods.streamUnifiedChatWithToolsIdempotent.name, e1t.methods.warmStreamUnifiedChatWithTools.name, l1.methods.streamStt.name, l1.methods.streamBugBotAgentic.name, l1.methods.streamUiBestOfNJudge.name, I1t.listBackgroundComposerSecrets.name, I1t.createBackgroundComposerSecret.name, I1t.revokeBackgroundComposerSecret.name, RT.methods.run.name, g9t.methods.runInference.name, require("node:tls"));
    function B8t(t) {
      return t.includes("api3.cursor.sh") || t.includes("api4.cursor.sh") || t.includes("gcpp.cursor.sh") || t.includes("api5.cursor.sh");
    }
    class q8t {
      constructor(t) {
        this.options = t, this.sessionOf = new WeakMap(), this.openStreams = new Set(), this.goawayWatched = new WeakSet(), this.now = t.now ?? (() => Date.now()), this.current = t.create(), this.lastResponseByteAt = this.now();
      }
      get authority() {
        return this.current.authority;
      }
      async request(t, r, e, n) {
        this.judgeClosedStreams();
        const s = this.current,
          i = this.now(),
          o = await this.requestWithEstablishTimeout(s, t, r, e, n);
        this.sessionOf.set(o, s);
        const a = {
          stream: o,
          session: s,
          openedAt: i,
          errored: !1
        };
        return this.openStreams.add(a), o.once("error", () => {
          a.errored = !0;
        }), o.once("close", () => this.judge(a)), this.watchGoaway(o.session), o;
      }
      watchGoaway(t) {
        const r = this.options.onGoaway;
        void 0 === r || void 0 === t || this.goawayWatched.has(t) || (this.goawayWatched.add(t), t.once("goaway", e => {
          if (e === Kr.constants.NGHTTP2_NO_ERROR) for (const e of this.openStreams) if (e.stream.session === t && !e.stream.closed) return void r();
        }));
      }
      judgeClosedStreams() {
        for (const t of this.openStreams) t.stream.closed && this.judge(t);
      }
      judge(t) {
        if (!this.openStreams.delete(t)) return;
        const {
          stream: r,
          session: e,
          openedAt: n
        } = t;
        if (t.errored || r.rstCode === Kr.constants.NGHTTP2_NO_ERROR || e !== this.current) return;
        const s = this.now() - Math.max(n, this.lastResponseByteAt);
        s < 15e3 || this.replace(e, s, "silent_stream_abandoned");
      }
      replace(t, r, e) {
        this.current = this.options.create(), this.lastResponseByteAt = this.now(), this.options.onReplaced(t, r, e);
      }
      async requestWithEstablishTimeout(t, r, e, n, s) {
        const i = this.options.establishTimeoutMs?.() ?? 0;
        if (!(i > 0)) return t.request(r, e, n, s);
        const o = this.now();
        let a;
        const u = () => {
          a = setTimeout(() => {
            const r = t.state();
            if ("connecting" === r || "verifying" === r) {
              const r = this.now() - o;
              t === this.current && this.replace(t, r, "establish_timeout"), t.abortCurrent(new V.T(`HTTP/2 session not established after ${Math.round(r)} ms`, H.C.Unavailable));
            }
            u();
          }, i), a.unref?.();
        };
        u();
        try {
          return await t.request(r, e, n, s);
        } finally {
          clearTimeout(a);
        }
      }
      notifyResponseByteRead(t) {
        const r = this.sessionOf.get(t);
        void 0 !== r ? (r === this.current && (this.lastResponseByteAt = this.now()), r.notifyResponseByteRead(t)) : this.current.notifyResponseByteRead(t);
      }
    }
    function b8t(t, r, e = "", n = 0) {
      const s = [];
      try {
        const o = t.getType();
        for (const a of o.fields.list()) {
          let u;
          if (a.oneof) {
            const r = t[a.oneof.localName];
            if (!r || r.case !== a.localName) continue;
            u = r.value;
          } else u = t[a.localName];
          if (null == u) continue;
          if (Array.isArray(u) && 0 === u.length) continue;
          const c = e ? `${e}.${a.localName}` : a.localName,
            l = (a.oneof ? new o({
              [a.oneof.localName]: {
                case: a.localName,
                value: u
              }
            }) : new o({
              [a.localName]: u
            })).toBinary().byteLength;
          if (n < 3 && null != (i = u) && "function" == typeof i.getType) {
            const t = b8t(u, r, c, n + 1);
            if (t.length > 0) {
              s.push(...t);
              continue;
            }
          }
          s.push({
            fieldName: c,
            sizeBytes: l,
            percentage: l / r * 100
          });
        }
      } catch (t) {
        const r = {
          subkey: "field_breakdown_failed",
          error: t instanceof Error ? t.message : String(t)
        };
        console.warn("[LargeProtoLoggingInterceptor] Failed to compute field breakdown", r), en.warn("transport", "[LargeProtoLoggingInterceptor] Failed to compute field breakdown", r);
      }
      var i;
      return s.sort((t, r) => r.sizeBytes - t.sizeBytes);
    }
    function v8t(t, r, e, n) {
      const s = performance.now(),
        i = b8t(t, r),
        o = performance.now() - s,
        a = i.slice(0, 5),
        u = (r / 1048576).toFixed(2),
        c = n + o,
        l = {
          service: "large_proto_interceptor",
          subkey: "large_proto_detected",
          method: e,
          typeName: t.getType?.()?.typeName ?? "unknown",
          totalSizeMB: parseFloat(u),
          topFields: a.map(t => ({
            field: t.fieldName,
            sizeBytes: t.sizeBytes,
            percentage: t.percentage
          })),
          timingMs: {
            toBinaryTimeMs: n,
            fieldBreakdownMs: o,
            totalMs: c
          }
        };
      console.warn("[LargeProtoLoggingInterceptor] Large proto message detected", l), en.warn("transport", "[LargeProtoLoggingInterceptor] Large proto message detected", l);
    }
    function k8t(t, r) {
      try {
        if ("function" != typeof t.toBinary) return;
        const e = performance.now(),
          n = t.toBinary().byteLength,
          s = performance.now() - e;
        n > 20971520 && v8t(t, n, r, s);
      } catch (t) {
        const e = {
          subkey: "check_message_size_failed",
          method: r,
          error: t instanceof Error ? t.message : String(t)
        };
        console.warn("[LargeProtoLoggingInterceptor] Failed to check proto message size", e), en.warn("transport", "[LargeProtoLoggingInterceptor] Failed to check proto message size", e);
      }
    }
    function P8t(t) {
      return r => async e => {
        let n = !1;
        try {
          n = await t.checkFeatureGate("large_proto_logging_enabled");
        } catch (t) {
          return r(e);
        }
        if (!n) return r(e);
        const s = e.method.name;
        if (e.method.kind === a.MethodKind.Unary || e.method.kind === a.MethodKind.ServerStreaming) return k8t(e.message, s), r(e);
        if (e.method.kind === a.MethodKind.BiDiStreaming || e.method.kind === a.MethodKind.ClientStreaming) {
          const t = function (t, r) {
              return {
                [Symbol.asyncIterator]() {
                  const e = t[Symbol.asyncIterator]();
                  return {
                    async next() {
                      const t = await e.next();
                      return !t.done && t.value && k8t(t.value, r), t;
                    },
                    return: e.return?.bind(e),
                    throw: e.throw?.bind(e)
                  };
                }
              };
            }(e.message, s),
            n = {
              ...e,
              message: t
            };
          return r(n);
        }
        return r(e);
      };
    }
    function I8t(t) {
      return new Promise(r => setTimeout(r, t));
    }
    function T8t(t, r, e, n) {
      if (n.retriableErrors && n.retriableErrors.length > 0) {
        const s = H.C[t];
        for (const t of n.retriableErrors) if (t.code === s) {
          if (t.method && t.method !== e) continue;
          if (!t.errorMessage) return !0;
          if (r.includes(t.errorMessage)) return !0;
        }
      }
      return !1;
    }
    function x8t(t, r) {
      if (!t) return;
      const e = parseInt(t, 10);
      return Number.isNaN(e) || e < r ? void 0 : e;
    }
    function E8t(t, r) {
      const e = t.header,
        n = e.get("X-Cursor-RetryInterceptor-Enabled");
      if (!n || "true" !== n) return null;
      const s = e.get("X-Cursor-RetryInterceptor-MaxRetries"),
        i = e.get("X-Cursor-RetryInterceptor-BaseDelayMs"),
        o = e.get("X-Cursor-RetryInterceptor-MaxDelayMs");
      return {
        maxRetries: x8t(s, 0) ?? r.maxRetries,
        baseDelayMs: x8t(i, 1) ?? r.baseDelayMs,
        maxDelayMs: x8t(o, 1) ?? r.maxDelayMs
      };
    }