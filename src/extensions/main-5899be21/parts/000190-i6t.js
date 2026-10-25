function i6t(t, r, e) {
      const n = !0 === r.hasEffectiveProxy,
        s = {
          subkey: "ws_dark_durability_probe",
          outcome: e.outcome,
          achievedConcurrency: e.achievedConcurrency,
          firstFailureBySocketIndex: e.firstFailureBySocketIndex,
          socketOutcomes: e.socketOutcomes,
          http1Reason: r.http1Reason,
          mode: r.mode,
          hasEffectiveProxy: n
        };
      try {
        en.info("transport", "Dark WebSocket durability probe", s);
      } catch (r) {
        t.debugLog.error("[wsReachabilityProbe] failed to emit durability log", r);
      }
      try {
        t.metricsIncrement({
          stat: "transport.ws_dark_durability_probe",
          tags: {
            outcome: e.outcome,
            achieved_concurrency: String(e.achievedConcurrency),
            first_failure_by_socket_index: e.firstFailureBySocketIndex,
            http1_reason: r.http1Reason,
            mode: r.mode,
            has_effective_proxy: n ? "true" : "false"
          }
        });
      } catch (r) {
        t.debugLog.error("[wsReachabilityProbe] failed to emit durability metric", r);
      }
    }
    function o6t(t, r) {
      const e = X8t[t];
      "scheduled" === e.state && e.owner === r && (void 0 !== e.timer && clearTimeout(e.timer), e.state = "idle", e.owner = void 0, e.controller = void 0, e.timer = void 0);
    }
    function a6t(t) {
      const {
          host: r,
          getContext: e,
          kind: n
        } = t,
        s = X8t[n];
      if ("idle" !== s.state || void 0 === e()) return;
      const i = Symbol(`ws-${n}-probe`),
        o = new AbortController();
      s.state = "scheduled", s.owner = i, s.controller = o;
      const a = t.delayMs ?? 1e4 + 2e4 * Math.random(),
        u = setTimeout(() => {
          Promise.resolve().then(async () => {
            if ("scheduled" !== s.state || s.owner !== i) return;
            if (void 0 === e() || void 0 === r.getCursorAuthToken()) return void o6t(n, i);
            const t = "reachability" === n ? "ws_reachability_probe" : "ws_dark_durability_probe",
              a = await r.checkFeatureGate(t);
            if ("scheduled" !== s.state || s.owner !== i) return;
            if (!a) return void o6t(n, i);
            const u = e(),
              c = r.getCursorAuthToken();
            if (void 0 === u || void 0 === c) return void o6t(n, i);
            if (s.state = "attempted", s.owner = void 0, s.timer = void 0, "reachability" === n) {
              const t = await r.runWithNetworkContext(() => function (t) {
                const {
                  backendUrl: r,
                  accessToken: e,
                  timeoutMs: n = G8t
                } = t;
                return new Promise(t => {
                  let s;
                  try {
                    s = new L8t.kb(e6t(r), {
                      followRedirects: !1,
                      perMessageDeflate: !1,
                      headers: {
                        Authorization: `Bearer ${e}`
                      }
                    });
                  } catch (r) {
                    return void t({
                      outcome: "network_error",
                      errorCode: r instanceof Error ? n6t(r) : void 0
                    });
                  }
                  const i = performance.now();
                  let o,
                    a,
                    u = !1;
                  const c = setTimeout(() => l({
                    outcome: "timeout",
                    handshakeMs: o
                  }), n);
                  function l(r) {
                    u || (u = !0, clearTimeout(c), s.removeAllListeners(), s.on("error", () => {}), s.terminate(), t({
                      tlsIssuer: a,
                      ...r
                    }));
                  }
                  function m(t) {
                    try {
                      const r = t.socket;
                      if ("function" != typeof r?.getPeerCertificate) return;
                      const e = r.getPeerCertificate()?.issuer;
                      if (void 0 === e) return;
                      const n = [e.O, e.CN].filter(t => "string" == typeof t && t.length > 0);
                      a = n.length > 0 ? n.join(" / ") : void 0;
                    } catch {}
                  }
                  c.unref(), s.once("upgrade", t => {
                    m(t);
                  }), s.once("unexpected-response", (t, r) => {
                    m(r), r.resume(), l({
                      outcome: "rejected",
                      httpStatus: r.statusCode,
                      handshakeMs: Math.round(performance.now() - i)
                    });
                  }), s.once("error", t => {
                    l({
                      outcome: "network_error",
                      handshakeMs: o,
                      errorCode: n6t(t)
                    });
                  }), s.once("close", () => {
                    l({
                      outcome: "closed_early",
                      handshakeMs: o
                    });
                  }), s.once("open", () => {
                    o = Math.round(performance.now() - i);
                    const t = (0, qe.randomBytes)(16),
                      r = performance.now();
                    s.once("message", e => {
                      (Array.isArray(e) ? Buffer.concat(e) : Buffer.isBuffer(e) ? e : Buffer.from(e)).equals(t) ? l({
                        outcome: "success",
                        handshakeMs: o,
                        echoRttMs: Math.round(performance.now() - r)
                      }) : l({
                        outcome: "echo_mismatch",
                        handshakeMs: o
                      });
                    });
                    try {
                      s.send(t);
                    } catch (t) {
                      l({
                        outcome: "network_error",
                        handshakeMs: o,
                        errorCode: t instanceof Error ? n6t(t) : void 0
                      });
                    }
                  });
                });
              }({
                backendUrl: u.backendUrl,
                accessToken: c
              }));
              return {
                kind: n,
                context: u,
                result: t
              };
            }
            const l = await Y8t(r);
            if ("attempted" !== s.state || o.signal.aborted) return;
            const m = await r.runWithNetworkContext(() => s6t({
              backendUrl: u.backendUrl,
              accessToken: c,
              signal: o.signal,
              holdMs: l.holdMs,
              timeoutMs: l.echoTimeoutMs,
              concurrency: l.concurrency
            }));
            return void 0 === m ? void 0 : {
              kind: n,
              context: u,
              result: m
            };
          }).then(t => {
            s.controller === o && (s.controller = void 0), void 0 !== t && ("reachability" === t.kind ? r6t(r, t.context, t.result) : i6t(r, t.context, t.result));
          }).catch(t => {
            ("scheduled" === s.state && s.owner === i || s.controller === o) && (void 0 !== s.timer && clearTimeout(s.timer), s.state = "idle", s.owner = void 0, s.controller = void 0, s.timer = void 0), r.debugLog.error(`[wsReachabilityProbe] unexpected ${n} probe failure`, t);
          });
        }, a);
      return s.timer = u, u.unref(), {
        dispose: () => {
          clearTimeout(u), o.abort(), o6t(n, i);
        }
      };
    }
    const u6t = {
        [e1t.methods.streamUnifiedChatWithTools.name]: e1t.methods.streamUnifiedChatWithToolsSSE,
        [e1t.methods.streamUnifiedChatWithToolsIdempotent.name]: e1t.methods.streamUnifiedChatWithToolsIdempotentSSE,
        [U1t.methods.streamBidi.name]: U1t.methods.streamBidiSSE,
        [l1.methods.streamStt.name]: l1.methods.streamSttSSE,
        [l1.methods.streamBugBotAgentic.name]: l1.methods.streamBugBotAgenticSSE,
        [l1.methods.streamUiBestOfNJudge.name]: l1.methods.streamUiBestOfNJudgeSSE,
        [RT.methods.run.name]: RT.methods.runSSE,
        [g9t.methods.runInference.name]: g9t.methods.runInferenceSSE
      },
      c6t = {
        [e1t.methods.streamUnifiedChatWithTools.name]: {
          ...e1t.methods.streamUnifiedChatWithToolsPoll,
          O: e1t.methods.streamUnifiedChatWithTools.O
        },
        [e1t.methods.streamUnifiedChatWithToolsIdempotent.name]: {
          ...e1t.methods.streamUnifiedChatWithToolsIdempotentPoll,
          O: e1t.methods.streamUnifiedChatWithToolsIdempotent.O
        },
        [U1t.methods.streamBidi.name]: {
          ...U1t.methods.streamBidiPoll,
          O: U1t.methods.streamBidi.O
        },
        [l1.methods.streamStt.name]: {
          ...l1.methods.streamSttPoll,
          O: l1.methods.streamSttSSE.O
        },
        [l1.methods.streamBugBotAgentic.name]: {
          ...l1.methods.streamBugBotAgenticPoll,
          O: l1.methods.streamBugBotAgenticSSE.O
        },
        [l1.methods.streamUiBestOfNJudge.name]: {
          ...l1.methods.streamUiBestOfNJudgePoll,
          O: l1.methods.streamUiBestOfNJudgeSSE.O
        },
        [RT.methods.run.name]: {
          ...RT.methods.runPoll,
          O: RT.methods.run.O
        },
        [g9t.methods.runInference.name]: {
          ...g9t.methods.runInferencePoll,
          O: g9t.methods.runInference.O
        }
      };