async function ho(e) {
        const {
          backendUrl: t,
          accessToken: r,
          signal: n,
          holdMs: s = eo,
          timeoutMs: o = Qs,
          concurrency: i = Xs
        } = e;
        let a = 0,
          c = 0;
        const l = Array.from({
            length: i
          }, (e, t) => t),
          u = await Promise.all(l.map(() => function (e) {
            const {
              backendUrl: t,
              accessToken: r,
              holdMs: n,
              timeoutMs: s,
              signal: o,
              onOpen: i,
              onFinish: a
            } = e;
            return new Promise(e => {
              if (o.aborted) return void e(void 0);
              let c;
              try {
                c = new Zs.kb(po(t, "durability"), {
                  followRedirects: !1,
                  perMessageDeflate: !1,
                  headers: {
                    Authorization: `Bearer ${r}`
                  }
                });
              } catch {
                return void e("network_error");
              }
              let l,
                u,
                d = "handshake",
                p = !1,
                m = !1;
              const h = (e, t) => {
                  void 0 !== u && clearTimeout(u), u = setTimeout(e, t), u.unref();
                },
                f = t => {
                  m || (m = !0, void 0 !== u && clearTimeout(u), o.removeEventListener("abort", g), c.removeAllListeners(), c.on("error", () => {}), c.terminate(), p && a(), e(t));
                },
                g = () => f(void 0);
              o.addEventListener("abort", g, {
                once: !0
              });
              const y = e => {
                d = e, l = (0, $.randomBytes)(16), h(() => f("initial" === e ? "initial_echo_timeout" : "final_echo_timeout"), s);
                try {
                  c.send(l);
                } catch {
                  f("network_error");
                }
              };
              h(() => f("handshake_timeout"), s), c.once("unexpected-response", (e, t) => {
                t.resume(), f("rejected");
              }), c.once("error", () => f("network_error")), c.once("close", () => f("closed_early")), c.once("open", () => {
                p = !0, i(), y("initial");
              }), c.on("message", e => {
                if ("initial" !== d && "final" !== d) return void f("echo_mismatch");
                const t = Array.isArray(e) ? Buffer.concat(e) : Buffer.isBuffer(e) ? e : Buffer.from(e);
                void 0 !== l && t.equals(l) ? "initial" === d ? (d = "idle", l = void 0, h(() => y("final"), n)) : f("success") : f("echo_mismatch");
              });
            });
          }({
            backendUrl: t,
            accessToken: r,
            holdMs: s,
            timeoutMs: o,
            signal: n,
            onOpen: () => {
              a += 1, c = Math.max(c, a);
            },
            onFinish: () => {
              a -= 1;
            }
          })));
        if (n.aborted || u.some(e => void 0 === e)) return;
        const d = u.filter(e => void 0 !== e),
          p = d.filter(e => "success" === e).length,
          m = d.find(e => "success" !== e) ?? "none";
        return {
          outcome: p === i ? "success" : 0 === p ? "failure" : "partial",
          achievedConcurrency: c,
          firstFailureBySocketIndex: m,
          socketOutcomes: d
        };
      }
      function fo(e, t, r) {
        const n = !0 === t.hasEffectiveProxy,
          s = {
            subkey: "ws_dark_durability_probe",
            outcome: r.outcome,
            achievedConcurrency: r.achievedConcurrency,
            firstFailureBySocketIndex: r.firstFailureBySocketIndex,
            socketOutcomes: r.socketOutcomes,
            http1Reason: t.http1Reason,
            mode: t.mode,
            hasEffectiveProxy: n
          };
        try {
          ke.info("transport", "Dark WebSocket durability probe", s);
        } catch (t) {
          e.debugLog.error("[wsReachabilityProbe] failed to emit durability log", t);
        }
        try {
          e.metricsIncrement({
            stat: "transport.ws_dark_durability_probe",
            tags: {
              outcome: r.outcome,
              achieved_concurrency: String(r.achievedConcurrency),
              first_failure_by_socket_index: r.firstFailureBySocketIndex,
              http1_reason: t.http1Reason,
              mode: t.mode,
              has_effective_proxy: n ? "true" : "false"
            }
          });
        } catch (t) {
          e.debugLog.error("[wsReachabilityProbe] failed to emit durability metric", t);
        }
      }
      function go(e, t) {
        const r = ao[e];
        "scheduled" === r.state && r.owner === t && (void 0 !== r.timer && clearTimeout(r.timer), r.state = "idle", r.owner = void 0, r.controller = void 0, r.timer = void 0);
      }
      function yo(e) {
        const {
            host: t,
            getContext: r,
            kind: n
          } = e,
          s = ao[n];
        if ("idle" !== s.state || void 0 === r()) return;
        const o = Symbol(`ws-${n}-probe`),
          i = new AbortController();
        s.state = "scheduled", s.owner = o, s.controller = i;
        const a = e.delayMs ?? 1e4 + 2e4 * Math.random(),
          c = setTimeout(() => {
            Promise.resolve().then(async () => {
              if ("scheduled" !== s.state || s.owner !== o) return;
              if (void 0 === r() || void 0 === t.getCursorAuthToken()) return void go(n, o);
              const e = "reachability" === n ? "ws_reachability_probe" : "ws_dark_durability_probe",
                a = await t.checkFeatureGate(e);
              if ("scheduled" !== s.state || s.owner !== o) return;
              if (!a) return void go(n, o);
              const c = r(),
                l = t.getCursorAuthToken();
              if (void 0 === c || void 0 === l) return void go(n, o);
              if (s.state = "attempted", s.owner = void 0, s.timer = void 0, "reachability" === n) {
                const e = await t.runWithNetworkContext(() => function (e) {
                  const {
                    backendUrl: t,
                    accessToken: r,
                    timeoutMs: n = Qs
                  } = e;
                  return new Promise(e => {
                    let s;
                    try {
                      s = new Zs.kb(po(t), {
                        followRedirects: !1,
                        perMessageDeflate: !1,
                        headers: {
                          Authorization: `Bearer ${r}`
                        }
                      });
                    } catch (t) {
                      return void e({
                        outcome: "network_error",
                        errorCode: t instanceof Error ? mo(t) : void 0
                      });
                    }
                    const o = performance.now();
                    let i,
                      a,
                      c = !1;
                    const l = setTimeout(() => u({
                      outcome: "timeout",
                      handshakeMs: i
                    }), n);
                    function u(t) {
                      c || (c = !0, clearTimeout(l), s.removeAllListeners(), s.on("error", () => {}), s.terminate(), e({
                        tlsIssuer: a,
                        ...t
                      }));
                    }
                    function d(e) {
                      try {
                        const t = e.socket;
                        if ("function" != typeof t?.getPeerCertificate) return;
                        const r = t.getPeerCertificate()?.issuer;
                        if (void 0 === r) return;
                        const n = [r.O, r.CN].filter(e => "string" == typeof e && e.length > 0);
                        a = n.length > 0 ? n.join(" / ") : void 0;
                      } catch {}
                    }
                    l.unref(), s.once("upgrade", e => {
                      d(e);
                    }), s.once("unexpected-response", (e, t) => {
                      d(t), t.resume(), u({
                        outcome: "rejected",
                        httpStatus: t.statusCode,
                        handshakeMs: Math.round(performance.now() - o)
                      });
                    }), s.once("error", e => {
                      u({
                        outcome: "network_error",
                        handshakeMs: i,
                        errorCode: mo(e)
                      });
                    }), s.once("close", () => {
                      u({
                        outcome: "closed_early",
                        handshakeMs: i
                      });
                    }), s.once("open", () => {
                      i = Math.round(performance.now() - o);
                      const e = (0, $.randomBytes)(16),
                        t = performance.now();
                      s.once("message", r => {
                        (Array.isArray(r) ? Buffer.concat(r) : Buffer.isBuffer(r) ? r : Buffer.from(r)).equals(e) ? u({
                          outcome: "success",
                          handshakeMs: i,
                          echoRttMs: Math.round(performance.now() - t)
                        }) : u({
                          outcome: "echo_mismatch",
                          handshakeMs: i
                        });
                      });
                      try {
                        s.send(e);
                      } catch (e) {
                        u({
                          outcome: "network_error",
                          handshakeMs: i,
                          errorCode: e instanceof Error ? mo(e) : void 0
                        });
                      }
                    });
                  });
                }({
                  backendUrl: c.backendUrl,
                  accessToken: l
                }));
                return {
                  kind: n,
                  context: c,
                  result: e
                };
              }
              const u = await io(t);
              if ("attempted" !== s.state || i.signal.aborted) return;
              const d = await t.runWithNetworkContext(() => ho({
                backendUrl: c.backendUrl,
                accessToken: l,
                signal: i.signal,
                holdMs: u.holdMs,
                timeoutMs: u.echoTimeoutMs,
                concurrency: u.concurrency
              }));
              return void 0 === d ? void 0 : {
                kind: n,
                context: c,
                result: d
              };
            }).then(e => {
              s.controller === i && (s.controller = void 0), void 0 !== e && ("reachability" === e.kind ? uo(t, e.context, e.result) : fo(t, e.context, e.result));
            }).catch(e => {
              ("scheduled" === s.state && s.owner === o || s.controller === i) && (void 0 !== s.timer && clearTimeout(s.timer), s.state = "idle", s.owner = void 0, s.controller = void 0, s.timer = void 0), t.debugLog.error(`[wsReachabilityProbe] unexpected ${n} probe failure`, e);
            });
          }, a);
        return s.timer = c, c.unref(), {
          dispose: () => {
            clearTimeout(c), i.abort(), go(n, o);
          }
        };
      }
      const wo = {
          [Je.methods.streamUnifiedChatWithTools.name]: Je.methods.streamUnifiedChatWithToolsSSE,
          [Je.methods.streamUnifiedChatWithToolsIdempotent.name]: Je.methods.streamUnifiedChatWithToolsIdempotentSSE,
          [$e.methods.streamBidi.name]: $e.methods.streamBidiSSE,
          [Ce.E.methods.streamStt.name]: Ce.E.methods.streamSttSSE,
          [Ce.E.methods.streamBugBotAgentic.name]: Ce.E.methods.streamBugBotAgenticSSE,
          [Ce.E.methods.streamUiBestOfNJudge.name]: Ce.E.methods.streamUiBestOfNJudgeSSE,
          [Ee.N.methods.run.name]: Ee.N.methods.runSSE,
          [Le.h.methods.runInference.name]: Le.h.methods.runInferenceSSE
        },
        vo = {
          [Je.methods.streamUnifiedChatWithTools.name]: {
            ...Je.methods.streamUnifiedChatWithToolsPoll,
            O: Je.methods.streamUnifiedChatWithTools.O
          },
          [Je.methods.streamUnifiedChatWithToolsIdempotent.name]: {
            ...Je.methods.streamUnifiedChatWithToolsIdempotentPoll,
            O: Je.methods.streamUnifiedChatWithToolsIdempotent.O
          },
          [$e.methods.streamBidi.name]: {
            ...$e.methods.streamBidiPoll,
            O: $e.methods.streamBidi.O
          },
          [Ce.E.methods.streamStt.name]: {
            ...Ce.E.methods.streamSttPoll,
            O: Ce.E.methods.streamSttSSE.O
          },
          [Ce.E.methods.streamBugBotAgentic.name]: {
            ...Ce.E.methods.streamBugBotAgenticPoll,
            O: Ce.E.methods.streamBugBotAgenticSSE.O
          },
          [Ce.E.methods.streamUiBestOfNJudge.name]: {
            ...Ce.E.methods.streamUiBestOfNJudgePoll,
            O: Ce.E.methods.streamUiBestOfNJudgeSSE.O
          },
          [Ee.N.methods.run.name]: {
            ...Ee.N.methods.runPoll,
            O: Ee.N.methods.run.O
          },
          [Le.h.methods.runInference.name]: {
            ...Le.h.methods.runInferencePoll,
            O: Le.h.methods.runInference.O
          }
        };