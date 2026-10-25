47902(e, t, r) {
      "use strict";

      r.d(t, {
        KW: () => z,
        bJ: () => G
      });
      var n = r(95981),
        s = r(24804),
        o = r(83360),
        i = r(28963),
        a = r(51635),
        c = r(8844);
      function l(e) {
        if ("userMessageAction" !== e.action.case) return [];
        if (!(0, n.nl9)(e)) return [];
        const t = e.action.value.userMessage?.text;
        return void 0 === t || 0 === t.trim().length ? [] : [new c.S0({
          role: c.R8.USER,
          text: t
        })];
      }
      var u = r(26814),
        d = r(95226),
        p = r(27322),
        m = r(14170),
        h = r(37949),
        f = r(46144),
        g = r(86209),
        y = r(65716),
        w = r(16090),
        v = r(98106),
        _ = r(50081),
        b = r(17479),
        S = r(91417),
        k = r(1837),
        I = r(56151);
      const x = (0, h.h)("@anysphere/agent-host:run-inference-session"),
        E = (0, f.Pu)("agent_client.run_inference.client_heartbeat", {
          description: "Client heartbeat frames on the RunInference request stream, by outcome",
          labelNames: ["outcome", "transport_mode", "loop"]
        }),
        C = (0, f.Pu)("agent_client.run_inference.agent_event", {
          description: "RunInference agent_event frames by outcome: written to the attempt stream, dropped because the server does not accept them, or dropped on a closed stream",
          labelNames: ["outcome", "transport_mode", "loop"]
        }),
        T = (0, f.v5)("agent_client.run_inference.client_heartbeat.gap_ms", {
          description: "Observed gap between consecutive client heartbeat sends on one attempt",
          labelNames: ["transport_mode", "loop"]
        }),
        P = "local_loop",
        A = (0, f.Pu)("agent_client.run_inference.tool_call_events_dropped", {
          description: "Tool-call events a RunInference attempt could not attach to a client frame",
          labelNames: ["reason", "loop"]
        }),
        J = (0, f.Pu)("agent_client.run_inference.tool_call_events_written", {
          description: "Tool-call events written to the RunInference request stream on an invoke_model or finish_run frame",
          labelNames: ["loop"]
        });
      function R(e) {
        return new c.By({
          toolCallId: e.toolCallId,
          toolIdentifier: e.toolIdentifier,
          startedAtMs: BigInt(Math.round(e.startedAtMs)),
          endedAtMs: BigInt(Math.round(e.endedAtMs)),
          success: e.success,
          errorClass: e.errorClass,
          errorClassification: e.errorClassification,
          resultChars: e.resultChars,
          resultImages: e.resultImages
        });
      }
      function B(e) {
        return e.reduce((e, t) => e + t.toolCalls.length, 0);
      }
      function M(e) {
        if (void 0 !== e) return {
          unusedTokensThresholdToStartBackgroundSummarization: e.unusedTokensThresholdToStart,
          unusedPercentTokensThresholdToStartBackgroundSummarization: e.unusedPercentTokensThresholdToStart,
          unusedTokensThresholdToPersistBackgroundSummarization: e.unusedTokensThresholdToPersist,
          unusedPercentTokensThresholdToPersistBackgroundSummarization: e.unusedPercentTokensThresholdToPersist,
          requireTriggerThresholdForMidLoopPersist: e.requireTriggerThresholdForMidLoopPersist,
          discardOnError: e.discardOnError
        };
      }
      function q(e) {
        return new c.lj({
          conversationId: e.conversationId,
          conversationGroupId: e.conversationGroupId,
          requestedModel: N(e.requestedModel),
          routingConversation: Array.from(e.routingConversation),
          agentMode: e.agentMode,
          turnAgentMode: e.turnAgentMode,
          subagentTypeName: e.subagentTypeName || void 0,
          selectedSubagentModels: e.selectedSubagentModels.map(N),
          subagentModelOverrides: e.subagentModelOverrides.map(D),
          supportsLongReasoningReminder: !0,
          supportsAgentLoopError: !0,
          ...(!0 === e.isSummarizeAction ? {
            isSummarizeAction: !0
          } : {}),
          agentModule: e.agentModule,
          previousRequestId: e.previousRequestId,
          executePlan: O(e.executePlan)
        });
      }
      function O(e) {
        if (void 0 !== e && void 0 !== e.planFileContent) return new c.ni({
          planFileContent: e.planFileContent,
          planFileUri: e.planFileUri
        });
      }
      function D(e) {
        const t = e.selection;
        switch (t.case) {
          case "model":
            return new c.FT({
              subagentType: e.subagentType,
              selection: {
                case: "model",
                value: N(t.value)
              }
            });
          case "inherit":
          case "disabled":
            return new c.FT({
              subagentType: e.subagentType,
              selection: {
                case: t.case,
                value: t.value
              }
            });
          default:
            return new c.FT({
              subagentType: e.subagentType
            });
        }
      }
      function N(e) {
        return new c.RK({
          modelId: e.modelId,
          maxMode: e.maxMode,
          parameters: e.parameters.map(e => ({
            id: e.id,
            value: e.value
          })),
          builtInModel: e.builtInModel
        });
      }
      function U(e) {
        return new g.G4({
          modelId: e.modelId,
          maxMode: e.maxMode,
          parameters: e.parameters.map(e => new g.SR({
            id: e.id,
            value: e.value
          })),
          builtInModel: e.builtInModel
        });
      }
      function F(e) {
        const t = new w.T(e.message, e.code);
        for (const r of e.details) t.details.push({
          type: r.type,
          value: r.value
        });
        return (0, n.kwO)(t) ?? t;
      }
      function $(e) {
        return new c.jR({
          message: {
            case: "cancelInvocation",
            value: new c.G2({
              invocationId: e
            })
          }
        });
      }
      class L {
        constructor() {
          this.frames = [];
        }
        push(e) {
          void 0 === this.terminal && (this.frames.push(e), this.wake?.());
        }
        end(e) {
          void 0 === this.terminal && (this.terminal = {
            error: e
          }, this.wake?.());
        }
        async *[Symbol.asyncIterator]() {
          for (;;) {
            for (; this.frames.length > 0;) {
              const e = this.frames;
              this.frames = [], yield* e;
            }
            if (void 0 !== this.terminal) {
              if (void 0 !== this.terminal.error) throw this.terminal.error;
              return;
            }
            await new Promise(e => {
              this.wake = e;
            }), this.wake = void 0;
          }
        }
      }
      async function j(e, t) {
        if (t.signal.aborted) throw new w.T("Attempt already cancelled", v.C.Canceled);
        const r = new AbortController();
        let n,
          s = 0;
        const o = () => {
            s -= 1, 0 === s && n?.abort();
          },
          i = new AbortController(),
          a = (0, _.Jt)(),
          l = new Map(),
          u = new Map(),
          h = [],
          f = () => h.splice(0);
        let g = !1;
        const O = (e, r) => {
            if (0 !== e) try {
              r();
            } catch (e) {
              if (g) return;
              g = !0, x.debug(t.ctx, "RunInference tool-call event metric failed; continuing", {
                attemptRequestId: t.attemptRequestId,
                error: e instanceof Error ? e.message : String(e)
              });
            }
          },
          D = (e, r) => O(r, () => A.increment(t.ctx, r, {
            reason: e,
            loop: P
          })),
          N = e => {
            const r = B(e);
            O(r, () => J.increment(t.ctx, r, {
              loop: P
            }));
          };
        let j, G, z;
        const H = new Promise((e, t) => {
            G = e, z = t;
          }),
          {
            failThresholdMs: W,
            advisoryThresholdMs: K
          } = (0, d.By)(t.stallDetectorConfig, {
            isRunningInTest: t.isRunningInTest
          }),
          V = t.ctx.with(d.rS, {
            requestId: t.attemptRequestId,
            modelDetails: void 0
          }),
          Y = new d.r0(V, {
            thresholdMs: W,
            advisoryThresholdMs: K,
            heartbeatOnlyThresholdMs: 0,
            loop: "local_loop",
            onStall: () => {
              X(new S.S(`RunInference attempt stalled: no frames for ${W}ms`, W)), r.abort();
            }
          });
        let Z = !1;
        const Q = () => {
            Z || (Z = !0, Y[Symbol.dispose]());
          },
          X = e => {
            void 0 === j && (j = e, Q(), i.abort(), D("attempt_failed", B(f())), z?.(e), z = void 0, G = void 0, ee(e));
          },
          ee = e => {
            for (const t of l.values()) t.end(e);
            l.clear();
            for (const t of u.values()) t.reject(e);
            u.clear();
          },
          te = new Set(),
          re = e => {
            te.has(e) || (te.add(e), a.write($(e)).catch(() => {}));
          };
        let ne = !1,
          se = !1;
        const oe = () => {
          if (ne && se) {
            for (const e of l.keys()) re(e);
            ee(new w.T("RunInference attempt cancelled", v.C.Canceled, void 0, void 0, t.signal.reason));
          } else (e => {
            if (0 === s) return void r.abort(e);
            const t = new AbortController();
            n = t, (0, y.st)(250, t.signal).then(() => {
              n === t && (n = void 0), r.abort(e);
            });
          })(t.signal.reason);
        };
        t.signal.addEventListener("abort", oe, {
          once: !0
        });
        const ie = () => {
          t.signal.removeEventListener("abort", oe), Q(), i.abort(), n?.abort(), n = void 0, r.abort();
        };
        let ae = "unknown";
        const ce = e.runInference(a, {
            signal: r.signal,
            headers: {
              ...t.requestHeaders,
              "x-request-id": t.attemptRequestId,
              "x-original-request-id": t.originalRequestId,
              ...(0, d.PL)(t.lineage ?? {}),
              ...(0, I.qk)(t.ctx)
            },
            onHeader: e => {
              const r = e.get(m.E) ?? void 0;
              void 0 !== r && (ae = r, x.info(t.ctx, "RunInference attempt opened", {
                attemptRequestId: t.attemptRequestId,
                transportMode: ae
              }));
              try {
                t.onHeader?.(e);
              } catch (e) {
                x.warn(t.ctx, "RunInference onHeader callback threw", {
                  attemptRequestId: t.attemptRequestId,
                  error: e instanceof Error ? e.stack ?? e.message : String(e)
                });
              }
            }
          }),
          le = (async () => {
            try {
              for await (const e of ce) {
                const r = "heartbeat" === e.message.case;
                switch (r && Y.onServerSentHeartbeat(), Y.reset("inbound_message", e.message.case ?? "unknown", !r), e.message.case) {
                  case "heartbeat":
                    break;
                  case "runReady":
                    G?.(e), G = void 0, z = void 0;
                    break;
                  case "invocationResponse":
                    {
                      const r = e.message.value;
                      if (void 0 !== r.response) {
                        const e = r.response.response;
                        "toolCallPart" === e.case && e.value.isComplete && void 0 !== e.value.callSignature && e.value.callSignature.length > 0 && t.onSignedToolCall?.({
                          toolCallId: e.value.toolCallId,
                          callSignature: e.value.callSignature
                        }), l.get(r.invocationId)?.push(r.response);
                      }
                      break;
                    }
                  case "invocationEnd":
                    {
                      const t = e.message.value,
                        r = l.get(t.invocationId);
                      l.delete(t.invocationId), r?.end(void 0 === t.error ? void 0 : F(t.error));
                      break;
                    }
                  case "subagentModelsResolved":
                    {
                      const t = e.message.value,
                        r = u.get(t.resolutionId);
                      u.delete(t.resolutionId), r?.resolve(t);
                      break;
                    }
                }
              }
              Y.onStreamEnded(), X(new w.T("RunInference attempt ended", v.C.Unavailable));
            } catch (e) {
              X(t.signal.aborted ? new w.T("RunInference attempt cancelled", v.C.Canceled, void 0, void 0, e) : w.T.from(e));
            }
          })(),
          ue = async e => {
            let t;
            Y.reset("outbound_write", e.message.case ?? "unknown");
            try {
              t = await Promise.race([a.write(e).then(() => !0), le.then(() => !1)]);
            } catch (e) {
              throw j ?? w.T.from(e);
            }
            if (!t) throw j ?? new w.T("RunInference attempt ended", v.C.Unavailable);
          };
        let de;
        Y.reset("outbound_write", "runRequest"), a.write(new c.jR({
          message: {
            case: "runRequest",
            value: q(t)
          }
        })).catch(e => {
          X(w.T.from(e));
        });
        try {
          de = await H;
        } catch (e) {
          throw ie(), e;
        }
        const pe = "runReady" === de.message.case ? de.message.value : void 0,
          me = pe?.resolvedModel;
        if (void 0 === pe || void 0 === me) throw ie(), new w.T("RunInference attempt did not produce a resolved model", v.C.Internal);
        let he = !1;
        const fe = (e, r) => {
          try {
            const n = {
              transport_mode: ae,
              loop: P
            };
            void 0 !== r && T.histogram(t.ctx, r, n), E.increment(t.ctx, 1, {
              outcome: e,
              ...n
            });
          } catch (e) {
            if (he) return;
            he = !0, x.debug(t.ctx, "RunInference client heartbeat metrics failed; continuing", {
              attemptRequestId: t.attemptRequestId,
              error: (0, b.g)(e)
            });
          }
        };
        if (pe.acceptsClientHeartbeat) {
          const e = t.clientHeartbeatIntervalMs ?? 5e3;
          (async () => {
            let r = Date.now();
            for (; !i.signal.aborted;) {
              if (await (0, y.st)(e, i.signal), i.signal.aborted) return;
              try {
                await a.write(new c.jR({
                  message: {
                    case: "clientHeartbeat",
                    value: new c.IS()
                  }
                }));
              } catch (e) {
                return fe("write_failed"), void x.debug(t.ctx, "RunInference client heartbeat write failed; stopping", {
                  attemptRequestId: t.attemptRequestId,
                  error: (0, b.g)(e)
                });
              }
              Y.onClientSentHeartbeat();
              const n = Date.now();
              fe("sent", n - r), r = n;
            }
          })();
        } else fe("not_accepted"), x.warn(t.ctx, "RunInference server does not accept client heartbeats", {
          attemptRequestId: t.attemptRequestId,
          transportMode: ae
        });
        let ge = !1,
          ye = !1;
        let we,
          ve = !1,
          _e = !1;
        const be = e => {
            if (_e || ge || void 0 !== j) return;
            let r;
            _e = !0;
            try {
              r = new c.jR({
                message: {
                  case: "runRequestLog",
                  value: new c.Zf({
                    agentRunRequest: (0, p.Fo)(e().toBinary())
                  })
                }
              });
            } catch (e) {
              return void x.warn(t.ctx, "RunInference request log could not be built; skipping", {
                attemptRequestId: t.attemptRequestId,
                error: (0, b.g)(e)
              });
            }
            Y.reset("outbound_write", "runRequestLog"), a.write(r).catch(e => {
              x.debug(t.ctx, "RunInference request log write failed; dropped", {
                attemptRequestId: t.attemptRequestId,
                error: (0, b.g)(e)
              });
            });
          },
          Se = e => ({
            stream: (r, n) => {
              const s = r instanceof c.Zc ? r : new c.Zc(r),
                o = s.invocationId ?? crypto.randomUUID(),
                i = function (e) {
                  const t = Object.assign(new c.Zc(), e);
                  return t.requestedModel = void 0, t.modelId = void 0, t.conversationId = void 0, t.conversationGroupId = void 0, t.invocationId = void 0, t.automationId = void 0, t.inferenceReason = void 0, t;
                }(s),
                a = new L(),
                u = n?.signal;
              return async function* () {
                if (void 0 !== j) throw j;
                if (ge) throw new w.T("RunInference attempt already finished", v.C.FailedPrecondition);
                if (u?.aborted) throw new w.T("Invocation cancelled", v.C.Canceled);
                l.set(o, a);
                const r = () => re(o);
                u?.addEventListener("abort", r, {
                  once: !0
                });
                let n = !1;
                try {
                  const r = f();
                  t.ctx.get(k.t8)?.(t.ctx, e);
                  try {
                    await ue(new c.jR({
                      message: {
                        case: "invokeModel",
                        value: new c.YG({
                          invocationId: o,
                          request: i,
                          purpose: e,
                          toolCallBatches: r
                        })
                      }
                    }));
                  } catch (e) {
                    throw D("attempt_failed", B(r)), e;
                  }
                  N(r), e === c.NN.UNSPECIFIED && (() => {
                    if (ve) return;
                    ve = !0;
                    const e = we;
                    we = void 0, void 0 !== e && be(e);
                  })();
                  for await (const e of a) yield e;
                  n = !0;
                } finally {
                  u?.removeEventListener("abort", r), n || l.get(o) !== a || (l.delete(o), re(o));
                }
              }();
            }
          }),
          ke = function (e) {
            const t = e?.model;
            if (void 0 !== e && void 0 !== t) return {
              model: U(t),
              isFallbackToMainModel: e.isFallbackToMainModel,
              maxPromptChars: e.maxPromptChars > 0 ? e.maxPromptChars : void 0,
              backgroundProps: M(e.background)
            };
          }(pe.summarization),
          Ie = pe.acceptsAgentEvents;
        let xe = !1,
          Ee = !1;
        const Ce = e => {
            try {
              C.increment(t.ctx, 1, {
                outcome: e,
                transport_mode: ae,
                loop: P
              });
            } catch (e) {
              if (Ee) return;
              Ee = !0, x.debug(t.ctx, "RunInference agent event metrics failed; continuing", {
                attemptRequestId: t.attemptRequestId,
                error: (0, b.g)(e)
              });
            }
          },
          Te = {
            emit: (e, r, n) => Ie ? ge || void 0 !== j ? (Ce("write_failed"), !1) : (s += 1, a.write(new c.jR({
              message: {
                case: "agentEvent",
                value: new c.SD({
                  methodName: e,
                  optionsJson: r,
                  clientReportedAtMs: BigInt(n)
                })
              }
            })).then(() => Ce("written"), () => Ce("write_failed")).finally(o), !0) : (Ce("not_accepted"), xe || (xe = !0, x.warn(t.ctx, "RunInference server does not accept agent events", {
              attemptRequestId: t.attemptRequestId,
              transportMode: ae
            })), !1)
          };
        return ne = !0, se = pe.acceptsAbortedFinish, {
          resolvedModel: U(me),
          supportsSelfSummary: pe.supportsSelfSummary,
          routedModelDisplayName: pe.routedModelDisplayName,
          promptModelMetadata: pe.promptModelMetadata,
          summarization: void 0 === ke ? void 0 : {
            ...ke,
            inferenceClient: Se(c.NN.CONTEXT_SUMMARIZATION)
          },
          nonFileRules: pe.nonFileRules,
          metricLabels: pe.metricLabels,
          inferenceClient: Se(c.NN.UNSPECIFIED),
          recordToolCallEvents: e => {
            0 !== e.length && (pe.acceptsToolCallEvents ? ye ? D("after_finish", e.length) : void 0 === j ? h.push(...function (e) {
              const t = new Map();
              for (const r of e) {
                const e = t.get(r.invocationId);
                void 0 === e ? t.set(r.invocationId, new c.dU({
                  invocationId: r.invocationId,
                  toolCalls: [R(r)]
                })) : e.toolCalls.push(R(r));
              }
              return [...t.values()];
            }(e)) : D("attempt_failed", e.length) : D("not_accepted", e.length));
          },
          agentRunRequestLogRequested: pe.agentRunRequestLogRequested,
          kvBlobTelemetryEnabled: pe.kvBlobTelemetryEnabled,
          reportAgentRunRequest: e => {
            pe.agentRunRequestLogRequested && !_e && (ve ? be(e) : we = e);
          },
          agentEvents: Te,
          acceptsAgentEvents: Ie,
          resolveCustomSubagentModels: pe.acceptsSubagentModelResolution ? async e => {
            if (void 0 !== j) throw j;
            if (ge) throw new w.T("RunInference attempt already finished", v.C.FailedPrecondition);
            const t = crypto.randomUUID(),
              r = new Promise((e, r) => {
                u.set(t, {
                  resolve: e,
                  reject: r
                });
              }),
              n = new c.jR({
                message: {
                  case: "resolveSubagentModels",
                  value: new c.iv({
                    resolutionId: t,
                    requestedModels: [...e]
                  })
                }
              });
            try {
              const [, e] = await Promise.all([ue(n), r]);
              return new Map(e.models.map(e => [e.requested, void 0 === e.resolvedSlug || "" === e.resolvedSlug ? void 0 : e.resolvedSlug]));
            } catch (e) {
              throw u.delete(t), e;
            }
          } : void 0,
          finish: async e => {
            if (ge) return;
            ge = !0;
            const r = (async () => {
              for (const e of Array.from(l.keys())) await ue($(e));
              const r = f();
              ye = !0;
              try {
                await ue(new c.jR({
                  message: {
                    case: "finishRun",
                    value: new c.D4({
                      aborted: t.signal.aborted && se,
                      turnCompleted: !0 === e?.turnCompleted,
                      toolCallBatches: r
                    })
                  }
                }));
              } catch (e) {
                throw D("attempt_failed", B(r)), e;
              }
              N(r), a.close(), await le;
            })();
            try {
              await (0, y.wj)(r, 5e3);
            } catch {} finally {
              ie(), ye = !0, D("attempt_failed", B(f()));
            }
          }
        };
      }
      function G(e, t, r = {}) {
        return async c => {
          const {
              onSignedToolCall: d
            } = r,
            p = await j(e, {
              agentModule: t,
              ...(void 0 === d ? {} : {
                onSignedToolCall: e => d({
                  conversationId: c.runOptions.conversationId,
                  ...e
                })
              }),
              conversationId: c.runOptions.conversationId,
              conversationGroupId: c.runOptions.conversationGroupId,
              requestedModel: c.requestedModel,
              routingConversation: l(c.action),
              agentMode: (m = c.action, h = c.conversationState, (0, s.zn)((0, a.au)(m, h))),
              turnAgentMode: (0, i.p)(c.conversationState),
              subagentTypeName: c.runOptions.subagentTypeName || void 0,
              lineage: {
                parentRequestId: c.runOptions.parentRequestId || void 0,
                rootParentRequestId: c.runOptions.rootParentRequestId || void 0,
                parentAgentToolCallId: c.runOptions.parentAgentToolCallId || void 0,
                directMetaParentChildSubagent: !0 === c.runOptions.directMetaParentChildSubagent
              },
              selectedSubagentModels: c.runOptions.selectedSubagentModels ?? [],
              subagentModelOverrides: c.runOptions.subagentModelOverrides ?? [],
              isSummarizeAction: "summarizeAction" === c.action.action.case,
              previousRequestId: c.previousRequestId,
              executePlan: W(c.action),
              attemptRequestId: c.attemptRequestId,
              originalRequestId: c.originalRequestId,
              signal: c.signal,
              ctx: c.ctx,
              stallDetectorConfig: c.runOptions.stallDetectorConfig,
              isRunningInTest: c.runOptions.isRunningInTest,
              requestHeaders: c.runOptions.headers,
              onHeader: c.runOptions.onHeader,
              clientHeartbeatIntervalMs: c.runOptions.clientHeartbeatIntervalMs
            });
          var m, h;
          const f = (0, u.Wt)(p.promptModelMetadata, p.resolvedModel.modelId, c.ctx),
            {
              onFirstInvocationStart: g
            } = c,
            y = (0, o.Mm)(void 0 === g ? p.inferenceClient : function (e, t) {
              let r = !1;
              return {
                stream: (n, s) => (r || (r = !0, t()), e.stream(n, s))
              };
            }(p.inferenceClient, g), p.resolvedModel),
            w = y.getSession(z(f?.promptConfig)),
            v = (0, n.z9m)({
              onEvents: e => p.recordToolCallEvents(e),
              getModelId: () => p.resolvedModel.modelId
            }),
            _ = {
              getExecutor: e => v(new n.Ycw(w.getExecutor(e)))
            },
            b = (0, o.Mm)(p.inferenceClient, p.resolvedModel).getSession(z(f?.promptConfig)),
            S = p.summarization,
            k = void 0 === S ? void 0 : {
              promptSession: (0, o.Mm)(S.inferenceClient, S.model).getSession(H()),
              isFallbackToMainModel: S.isFallbackToMainModel,
              maxPromptChars: S.maxPromptChars
            };
          return {
            promptSession: w,
            promptToolSession: _,
            selfSummaryPromptSession: b,
            summarizationPromptSession: (0, o.Mm)(p.inferenceClient, p.resolvedModel).getSession(H()),
            attempt: {
              resolvedModel: p.resolvedModel,
              supportsSelfSummary: p.supportsSelfSummary,
              routedModelDisplayName: p.routedModelDisplayName,
              resolvedModelMetadata: f,
              nonFileRules: p.nonFileRules,
              metricLabels: p.metricLabels,
              ...(void 0 === k ? {} : {
                summarization: k
              }),
              ...(void 0 === S?.backgroundProps ? {} : {
                backgroundSummarizationProps: S.backgroundProps
              }),
              kvBlobTelemetryEnabled: p.kvBlobTelemetryEnabled,
              ...(p.agentRunRequestLogRequested ? {
                reportAgentRunRequest: p.reportAgentRunRequest
              } : {}),
              agentEvents: p.agentEvents,
              agentEventsAccepted: p.acceptsAgentEvents,
              ...(void 0 === p.resolveCustomSubagentModels ? {} : {
                resolveCustomSubagentModels: p.resolveCustomSubagentModels
              }),
              finish: p.finish
            }
          };
        };
      }
      function z(e) {
        return (0, n.sXH)((0, n.got)({
          imageResizing: {
            webpWithoutCodec: "passthrough"
          },
          configureDsv3Thinking: !1,
          isSlopPromptSession: !1,
          usesComposerFacade: !1,
          safeTokenizationEnabled: !1,
          ...(void 0 === e?.loopNudge ? {} : {
            loopNudge: e.loopNudge
          }),
          ...(void 0 === e?.progressReminderThreshold ? {} : {
            progressReminderThreshold: e.progressReminderThreshold
          }),
          ...(void 0 === e?.effortLevel ? {} : {
            effortLevel: e.effortLevel
          }),
          supportsAssistantMessagePrefill: e?.supportsAssistantMessagePrefill ?? !0
        }, {}));
      }
      function H() {
        return z(void 0);
      }
      function W(e) {
        if ("executePlanAction" === e.action.case) return {
          planFileUri: e.action.value.planFileUri,
          planFileContent: e.action.value.planFileContent
        };
      }
    }