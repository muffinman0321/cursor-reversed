88470(e, t, r) {
      "use strict";

      r.d(t, {
        o: () => de,
        C: () => fe
      });
      var n = r(95981),
        s = r(95226),
        o = r(14101),
        i = r(98739),
        a = r(3355),
        c = r(73877),
        l = r(27322),
        u = r(24804),
        d = r(14170),
        p = r(37949),
        m = r(46144),
        h = r(69584),
        f = r(86209),
        g = r(5289),
        y = r(90991),
        w = r(28780),
        v = r(33002),
        _ = r(17479);
      const b = (0, p.h)("@anysphere/agent-host:local-loop-agent-event-tracker"),
        S = (0, m.Pu)("agent_host.local_loop.agent_event", {
          description: "AgentEventTracker calls made by the local loop, by what happened to them: forwarded to the backend, declined by an attempt whose sink would not take them, or dropped and why",
          labelNames: ["outcome", "method"]
        }),
        k = (0, m.Pu)("agent_host.local_loop.agent_event.field_truncated", {
          description: "Text fields on local loop tracker calls cut to the wire cap before forwarding, so the event is recorded truncated rather than dropped",
          labelNames: ["method", "field"]
        });
      var I = r(34472);
      const x = "default";
      function E(e, t, r, s) {
        const o = t.conversationId,
          i = t.conversationGroupId ?? o,
          a = function (e) {
            return "auto-smart" === e.modelId && e.parameters.some(e => "optimize_for" === e.id && "cost" === e.value) ? x : e.modelId;
          }(r),
          c = a.replaceAll(".", "-");
        return e.with(n.txo, "local_loop").with(n.kuS, s).with(n.UIk, t.parentRequestId).with(n.OR_, t.rootParentRequestId).with(n.Ah6, t.parentAgentToolCallId).with(n.A6C, o).with(n.bGt, i).with(n.dfP, r.modelId).with(n.RQ8, r.maxMode).with(n.vJE, a === x).with(n.b9P, "premium" === c).with(I.u, {
          conversationId: o,
          composerId: i,
          requestId: s,
          modelName: r.modelId,
          ...(t.parentAgentToolCallId ? {
            parentToolCallId: t.parentAgentToolCallId
          } : {})
        });
      }
      var C,
        T,
        P,
        A,
        J = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        },
        R = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        };
      const B = (0, p.h)("@anysphere/agent-host:local-loop-attempt-release"),
        M = {
          turnCompleted: !1
        };
      class q {
        constructor(e) {
          C.add(this), this.ctx = e, T.set(this, void 0), P.set(this, Promise.resolve());
        }
        hold(e) {
          void 0 !== J(this, T, "f") && this.release(M), R(this, T, e, "f");
        }
        release(e) {
          const t = J(this, T, "f");
          return R(this, T, void 0, "f"), void 0 !== t && R(this, P, J(this, P, "f").then(() => J(this, C, "m", A).call(this, t, e)), "f"), J(this, P, "f");
        }
        async park(e, t, r) {
          const n = J(this, T, "f");
          if (R(this, T, void 0, "f"), void 0 === n) return;
          const [s, o] = this.ctx.withDetached().withTimeoutAndCancel(t),
            i = new Promise(e => {
              s.signal.addEventListener("abort", () => e("timeout"), {
                once: !0
              });
            });
          try {
            const t = await Promise.race([e.then(() => "settled", () => "settled"), i]);
            B.info(this.ctx, "[summarization-hold] Releasing the held attempt", {
              outcome: t
            });
          } finally {
            o(), await J(this, C, "m", A).call(this, n, r);
          }
        }
      }
      T = new WeakMap(), P = new WeakMap(), C = new WeakSet(), A = async function (e, t) {
        try {
          await e.finish(t);
        } catch (e) {
          B.warn(this.ctx, "Local loop attempt finish failed", {
            error: e instanceof Error ? e.stack ?? e.message : String(e)
          });
        }
      };
      var O,
        D,
        N,
        U,
        F,
        $ = r(91417),
        L = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        },
        j = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      class G {
        constructor(e) {
          O.add(this), D.set(this, void 0), N.set(this, void 0), U.set(this, []), L(this, D, e, "f");
        }
        record(e, t) {
          j(this, O, "m", F).call(this, function (e, t, r) {
            return {
              injectionId: e,
              outcome: t.kind,
              ...("rejected" === t.kind ? {
                reason: t.reason
              } : {}),
              runId: r
            };
          }(e, t, j(this, D, "f")));
        }
        attach(e) {
          L(this, N, e, "f");
          for (const e of j(this, U, "f").splice(0)) j(this, O, "m", F).call(this, e);
        }
      }
      D = new WeakMap(), N = new WeakMap(), U = new WeakMap(), O = new WeakSet(), F = function (e) {
        void 0 !== j(this, N, "f") && "declined" !== j(this, N, "f").forwardOrDecline("trackContextInjectionLifecycle", e) || j(this, U, "f").length < 64 && j(this, U, "f").push(e);
      };
      var z = r(57736);
      var H = r(56151);
      function W(e) {
        const t = e.isBackendRouted?.bind(e);
        return {
          execute(t, r, n) {
            if (!r.skipApproval) return e.execute(t, r, n);
            const s = r.clone();
            return s.skipApproval = !1, e.execute(t, s, n);
          },
          ...(void 0 === t ? {} : {
            isBackendRouted: t
          })
        };
      }
      var K = r(74071);
      const V = 28e5,
        Y = 1e6,
        Z = {
          enableRetryUncategorizedErrors: !0,
          enableReduceInputsRetry: !0,
          useRelaxedSplitIndexGuard: !1,
          preserveLastUserMessage: !0,
          summaryAfterUnfinishedRequest: !0,
          maxOutputTokens: 32e3,
          throwOnRetryExhaustion: !1,
          alwaysRetryOutputTokenLimit: !0,
          enableDeterministicFallback: !0,
          deterministicFallbackWindowRatio: .02
        },
        Q = {
          enableReduceInputsRetry: !1,
          enableRetryUncategorizedErrors: !0,
          enableRetryNoSummaryResponse: !0,
          openAiCompactionEnableRetryNoSummaryResponse: !1,
          anthropicCompactionEnableRetryNoSummaryResponse: !1
        };
      function X(e) {
        return void 0 === e || !Number.isFinite(e) || e <= 0 || e >= Y ? V : Math.floor(V * (e / Y));
      }
      const ee = (0, p.h)("@anysphere/agent-host:local-loop-telemetry-blob-store"),
        te = (0, m.v5)("agent_client.local_loop.kvblob_telemetry.flush.blob_count", {
          description: "Blobs per conversation-blob telemetry upload from the local loop",
          labelNames: ["outcome"]
        }),
        re = (0, m.Pu)("agent_client.local_loop.kvblob_telemetry.deduped_blob_count", {
          description: "Blob writes the local loop's telemetry mirror skipped as already published this turn"
        }),
        ne = (0, m.Pu)("agent_client.local_loop.kvblob_telemetry.dropped_blob_count", {
          description: "Buffered blobs the local loop dropped because the server declined the telemetry"
        });
      class se {
        constructor(e) {
          this.options = e, this.pending = new Map(), this.published = new Set(), this.sequenceNumber = 0, this.inflight = new Set();
        }
        decide(e, t) {
          void 0 === this.decision && (this.decision = t, !t && this.pending.size > 0 && (ne.increment(e, this.pending.size), this.pending.clear()));
        }
        setAttemptRequestId(e) {
          this.attemptRequestId = e;
        }
        async getBlob(e, t) {}
        async setBlob(e, t, r) {
          if (!1 === this.decision) return;
          const n = (0, l.nk)(t);
          this.published.has(n) ? re.increment(e, 1) : this.pending.set(n, {
            id: t,
            value: r
          });
        }
        async setBlobLocallyOnly(e, t, r) {
          return this.setBlob(e, t, r);
        }
        async flush(e) {
          this.pending.size <= 100 || this.flushAllPending(e);
        }
        flushAllPending(e) {
          if (!0 !== this.decision || 0 === this.pending.size) return;
          const t = this.attemptRequestId;
          if (void 0 === t) return;
          const r = Array.from(this.pending.values()),
            n = Array.from(this.pending.keys());
          this.pending = new Map();
          for (const e of n) this.published.add(e);
          const s = this.sequenceNumber;
          this.sequenceNumber += 1;
          const o = this.options.uploader.upload(e, {
            conversationId: this.options.conversationId,
            attemptRequestId: t,
            sequenceNumber: s,
            blobs: r
          }).then(() => {
            te.histogram(e, r.length, {
              outcome: "uploaded"
            });
          }, n => {
            te.histogram(e, r.length, {
              outcome: "failed"
            }), ee.warn(e, "Conversation blob telemetry upload failed; dropped", {
              conversationId: this.options.conversationId,
              attemptRequestId: t,
              sequenceNumber: s,
              blobCount: r.length,
              error: (0, _.g)(n)
            });
          });
          this.inflight.add(o), o.finally(() => {
            this.inflight.delete(o);
          });
        }
        async settled() {
          for (; this.inflight.size > 0;) await Promise.all(Array.from(this.inflight));
        }
      }
      const oe = (0, p.h)("@anysphere/agent-host:root-prompt-blob-cache");
      class ie {
        constructor(e = 33554432, t = 8388608) {
          this.maxBytes = e, this.maxEntryBytes = t, this.entries = new Map(), this.keptBytes = 0, this.turns = 0;
        }
        wrap(e) {
          return this.turns += 1, new ae(e, this, this.turns);
        }
        get size() {
          return this.keptBytes;
        }
        get(e, t) {
          const r = this.entries.get(e);
          if (void 0 !== r) return this.entries.delete(e), this.entries.set(e, r), r.turn = t, r.bytes.slice();
        }
        async admit(e, t, r, n) {
          if (!this.mayKeep(e, r.byteLength, n)) return;
          const s = r.slice();
          if (function (e, t) {
            if (e.byteLength !== t.byteLength) return !1;
            for (let r = 0; r < e.byteLength; r++) if (e[r] !== t[r]) return !1;
            return !0;
          }(await (0, l.Bk)(s), t) && this.mayKeep(e, s.byteLength, n)) {
            for (const [e, t] of this.entries) {
              if (this.keptBytes + s.byteLength <= this.maxBytes) break;
              this.entries.delete(e), this.keptBytes -= t.bytes.byteLength;
            }
            this.entries.set(e, {
              bytes: s,
              turn: n
            }), this.keptBytes += s.byteLength;
          }
        }
        mayKeep(e, t, r) {
          if (t > this.maxEntryBytes || this.entries.has(e)) return !1;
          let n = this.keptBytes;
          for (const e of this.entries.values()) {
            if (n + t <= this.maxBytes || e.turn === r) break;
            n -= e.bytes.byteLength;
          }
          return n + t <= this.maxBytes;
        }
      }
      class ae {
        constructor(e, t, r) {
          this.inner = e, this.cache = t, this.turn = r, this.readBodies = [];
        }
        async getBlob(e, t) {
          if ("root_prompt_message" !== e.get(l.oe)) return this.inner.getBlob(e, t);
          const r = (0, l.nj)(t),
            n = this.cache.get(r, this.turn);
          if (void 0 !== n) return n;
          const s = await this.inner.getBlob(e, t);
          return void 0 !== s && this.readBodies.push({
            key: r,
            blobId: t,
            blob: s
          }), s;
        }
        async keepReadBodies(e) {
          const t = this.readBodies;
          this.readBodies = [];
          try {
            for (const {
              key: e,
              blobId: r,
              blob: n
            } of t) await this.cache.admit(e, r, n, this.turn);
          } catch (t) {
            oe.warn(e, "Failed to keep root prompt message bodies", {
              error: t
            });
          }
        }
        setBlob(e, t, r) {
          return this.inner.setBlob(e, t, r);
        }
        setBlobLocallyOnly(e, t, r) {
          return this.inner.setBlobLocallyOnly(e, t, r);
        }
        flush(e) {
          return this.inner.flush(e);
        }
        isBlobDurable(e) {
          return this.inner.isBlobDurable?.(e) ?? !0;
        }
      }
      var ce = r(1837);
      const le = (0, p.h)("@anysphere/agent-host:local-loop-agent-client"),
        ue = (0, m.Pu)("agent_host.local_loop.agent_event_tracker_unbound", {
          description: "Local loop attempts whose AgentEventTracker had no destination and were not allowlisted; every product event of the attempt was dropped",
          labelNames: ["reason"]
        });
      class de {
        constructor(e) {
          this.options = e, this.pendingGenerationOwners = new WeakMap(), this.rootPromptBlobs = new ie(), this.orphanedSummaryHoldTimeoutMs = e.orphanedSummaryHoldTimeoutMs ?? 3e5, this.pendingSummaries = (0, n.j3k)({
            detachedGenerationTimeoutMs: this.orphanedSummaryHoldTimeoutMs
          });
          const t = this.rootPromptBlobs;
          this.memory = new ce.Ax({
            ...e.memoryTelemetry,
            blobCacheBytes: () => t.size
          });
        }
        pendingSummaryStoreFor(e) {
          const t = this.pendingSummaries;
          return {
            ...t,
            trackPendingGeneration: r => {
              this.pendingGenerationOwners.set(r.promiseInfo, e), t.trackPendingGeneration?.(r);
            }
          };
        }
        orphanedGenerationOf(e, t) {
          const r = this.pendingSummaries.peekPendingGeneration(e);
          if (void 0 !== r && this.pendingGenerationOwners.get(r.promiseInfo) === t) return r;
        }
        bindAgentEvents(e, t, r, s) {
          const o = this.options.agentEvents,
            i = t.attempt?.agentEvents;
          let a;
          if (e.get(n.ZaD) === (0, v.q6)().get(n.ZaD) ? a = "tracker_replaced" : "source" in o && void 0 === i && (a = "sink_missing"), r(i), "unbound" in o && le.debug(e, "Local loop agent events unbound by policy", {
            requestId: s.requestId,
            attemptRequestId: s.attemptRequestId,
            reason: o.unbound.reason
          }), void 0 === a) return;
          const c = "tracker_replaced" === a ? "Local loop attempt context lost its AgentEventTracker binding; product analytics for this attempt are dropped" : "Local loop attempt handle carries no agent event sink and the client is not allowlisted; product analytics for this attempt are dropped";
          if (s.isRunningInTest) throw new Error(`${c} (${a})`);
          ue.increment(e, 1, {
            reason: a
          }), le.error(e, c, {
            requestId: s.requestId,
            attemptRequestId: s.attemptRequestId,
            violation: a
          });
        }
        async run(e, t, r, p, m, I, x, C, T, P, A) {
          const J = A.generationUUID ?? crypto.randomUUID(),
            R = function (e, t) {
              if (t.requestedModel?.modelId) return t.requestedModel.clone();
              if (e?.modelId) return new f.G4({
                modelId: e.modelId,
                maxMode: e.maxMode ?? !1
              });
              throw new s.SK("Local agent requires a model");
            }(p, A),
            B = R.modelId,
            O = this.resolvePrivacyMode(e, J),
            D = this.createTurnLabeling({
              ctx: e,
              requestId: J,
              conversationId: A.conversationId,
              conversationState: t,
              blobStore: x
            }),
            N = (0, u.nb)(e, x, t.turns),
            U = (0, H.lJ)({
              ctx: e,
              requestId: J,
              onTtftBreakdown: A.onTtftBreakdown
            }),
            F = (0, a.u)((0, o.wH)(U.wrapListener(m), new o.xc(A.nextInteractionQueryId)), O),
            [L, j] = e.withCancel(),
            V = new G(J),
            Y = new i.D$(L, new i.FC(32), () => j("cancel_action"), {
              contextInjection: {
                activeRunId: J,
                onInjectionStateChange: (t, r) => {
                  V.record(t, r), F.sendUpdate(e, c.P.contextInjectionState(O, t, r)).catch(r => {
                    le.warn(e, "Failed to send context injection state update", {
                      requestId: J,
                      injectionId: t,
                      error: r
                    });
                  });
                }
              }
            });
          C.run(L, {
            write: async e => {
              Y.push((0, y.p46)(e, O));
            }
          }).catch(t => {
            le.warn(e, "Conversation action pump ended with an error", {
              requestId: J,
              error: t
            });
          });
          const ee = () => {
            Y.endRun(), j(C.signal.reason);
          };
          C.signal.aborted ? ee() : C.signal.addEventListener("abort", ee, {
            once: !0
          });
          let te,
            re = "success";
          const ne = void 0 !== this.options.conversationBlobUploader && O === g.Y.USAGE_CODEBASE_TRAINING_ALLOWED && "" !== A.conversationId ? new se({
              conversationId: A.conversationId,
              uploader: this.options.conversationBlobUploader
            }) : void 0,
            oe = this.rootPromptBlobs.wrap(x),
            ie = void 0 === ne ? oe : new l.l9(oe, ne);
          let ae = {};
          const ce = new H.eS(L.get(H.n8)),
            ue = new q(L);
          let de;
          try {
            await (0, s.fZ)({
              ctx: L,
              state: t,
              action: r,
              checkpointHandler: T,
              runOptions: A,
              requestId: A.firstAttemptRequestId ?? J,
              originalRequestId: J,
              loop: "local_loop",
              ...("delegated" === this.options.retryLogging ? {} : {
                logging: {
                  tag: this.options.retryLogging?.tag ?? "local_loop_agent_retries",
                  diagnostics: e => ({
                    ...ge(e),
                    ...ae
                  })
                }
              }),
              cancellation: {
                shortCircuit: () => L.canceled,
                toCancelledError: (e, t) => function (e, t) {
                  return e instanceof s.cc ? e : new s.cc("Local agent request cancelled", {
                    cause: e instanceof Error ? e : void 0,
                    requestId: t
                  });
                }(e, t)
              },
              hooks: {
                beginAttempt: () => {
                  ae = {};
                },
                runAttempt: async e => {
                  ce.dropHeld(), await ue.release(M), de = void 0, U.beginAttempt(e.attempt);
                  try {
                    A.onNetworkPhaseStart?.();
                  } catch (e) {
                    le.warn(L, "onNetworkPhaseStart callback failed", {
                      requestId: J,
                      error: e instanceof Error ? e.stack ?? e.message : String(e)
                    });
                  }
                  const t = function () {
                      let e,
                        t = !1,
                        r = [],
                        s = (0, v.q6)();
                      const o = (t, r, n, s) => {
                          if (void 0 === e) return S.increment(t, 1, {
                            outcome: "no_sink",
                            method: r
                          }), "declined";
                          try {
                            const o = e.emit(r, n, s);
                            return S.increment(t, 1, {
                              outcome: o ? "forwarded" : "sink_declined",
                              method: r
                            }), o ? "forwarded" : "declined";
                          } catch (e) {
                            return S.increment(t, 1, {
                              outcome: "sink_threw",
                              method: r
                            }), b.debug(t, "Local loop agent event sink threw; event dropped", {
                              methodName: r,
                              error: (0, _.g)(e)
                            }), "dropped";
                          }
                        },
                        i = (e, t, r) => {
                          const s = (0, n.gB_)(t, r, r => k.increment(e, 1, {
                            method: t,
                            field: r
                          }));
                          return void 0 === s && S.increment(e, 1, {
                            outcome: "oversized",
                            method: t
                          }), s;
                        },
                        a = (e, n, s) => {
                          const a = Date.now(),
                            c = i(e, n, s);
                          void 0 !== c && (t ? o(e, n, c, a) : void 0 !== r && r.length < 256 ? r.push({
                            ctx: e,
                            methodName: n,
                            optionsJson: c,
                            clientReportedAtMs: a
                          }) : S.increment(e, 1, {
                            outcome: "buffer_full",
                            method: n
                          }));
                        };
                      return {
                        tracker: {
                          trackUnfinishedTodos: (e, t) => a(e, "trackUnfinishedTodos", t),
                          trackUnfinishedTodosWhenCreatedTodos: (e, t) => a(e, "trackUnfinishedTodosWhenCreatedTodos", t),
                          trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: (e, t) => a(e, "trackUnfinishedTodosWhenHadUnfinishedTodosAtStart", t),
                          trackSummarizationTriggered: (e, t) => a(e, "trackSummarizationTriggered", t),
                          trackSummaryLifecycle: () => {},
                          trackPromptTokens: (e, t) => a(e, "trackPromptTokens", t),
                          trackNumberOfToolCalls: (e, t) => a(e, "trackNumberOfToolCalls", t),
                          trackToolCallStarted: (e, t) => a(e, "trackToolCallStarted", t),
                          trackToolCallResult: (e, t) => a(e, "trackToolCallResult", t),
                          trackComputerUseExecution: (e, t) => a(e, "trackComputerUseExecution", t),
                          trackRecordScreenExecution: (e, t) => a(e, "trackRecordScreenExecution", t),
                          trackLoopDetected: (e, t) => a(e, "trackLoopDetected", t),
                          trackSubagentCreated: (e, t) => a(e, "trackSubagentCreated", t),
                          trackSubagentCompleted: (e, t) => a(e, "trackSubagentCompleted", t),
                          trackShellSandboxResult: (e, t) => a(e, "trackShellSandboxResult", t),
                          trackSkillUsed: (e, t) => a(e, "trackSkillUsed", t),
                          trackSkillApplied: (e, t) => a(e, "trackSkillApplied", t),
                          trackHookExecuted: (e, t) => a(e, "trackHookExecuted", t),
                          trackSmartModeClassifierCall: (e, t) => a(e, "trackSmartModeClassifierCall", t),
                          trackUnauthorizedAccessJudgeVerdict: (e, t) => a(e, "trackUnauthorizedAccessJudgeVerdict", t),
                          trackPlanModeModelFinished: (e, t) => a(e, "trackPlanModeModelFinished", t),
                          trackMcpToolCall: (e, t) => a(e, "trackMcpToolCall", t),
                          trackMcpToolCallResult: (e, t) => a(e, "trackMcpToolCallResult", t),
                          trackContextInjectionLifecycle: (e, t) => a(e, "trackContextInjectionLifecycle", t)
                        },
                        bind: (n, i) => {
                          e = n, t = !0, void 0 !== i && (s = i);
                          const a = r;
                          r = void 0;
                          for (const e of a ?? []) o(e.ctx, e.methodName, e.optionsJson, e.clientReportedAtMs);
                        },
                        forwardOrDecline: (e, r) => {
                          if (!t) return "declined";
                          const n = Date.now(),
                            a = i(s, e, r);
                          return void 0 === a ? "dropped" : o(s, e, a, n);
                        }
                      };
                    }(),
                    r = (0, H.mX)(E(L, A, R, e.attemptRequestId)).with(n.ZaD, t.tracker).with(n.rgi, ce.sink),
                    o = {
                      ...A,
                      onHeader: e => {
                        const t = e.get(d.E);
                        null !== t && (ae = {
                          transportMode: t
                        }), A.onHeader?.(e);
                      }
                    },
                    i = new AbortController(),
                    a = () => i.abort(L.signal.reason);
                  L.signal.aborted ? a() : L.signal.addEventListener("abort", a, {
                    once: !0
                  });
                  const c = {
                      requestedModel: R,
                      runOptions: o,
                      attempt: e.attempt,
                      attemptRequestId: e.attemptRequestId,
                      originalRequestId: J,
                      conversationState: e.state,
                      action: e.action,
                      previousRequestId: await N,
                      signal: i.signal,
                      ctx: r,
                      onFirstInvocationStart: () => U.markFirstInvocationStart()
                    },
                    l = this.options.prepareAttemptContext?.(r, c) ?? r,
                    u = this.memory.instrumentAttemptContext(l),
                    m = await this.options.createPromptSession({
                      ...c,
                      ctx: u
                    }),
                    f = this.memory.beginAttempt(u);
                  de = f, ue.hold(f?.releasingWith(m.attempt) ?? m.attempt), this.bindAgentEvents(u, m, e => {
                    t.bind(e, u), V.attach(t);
                  }, {
                    requestId: J,
                    attemptRequestId: e.attemptRequestId,
                    isRunningInTest: !0 === A.isRunningInTest
                  }), e.notifyConnected(), void 0 !== ne && (ne.setAttemptRequestId(e.attemptRequestId), ne.decide(u, !0 === m.attempt?.kvBlobTelemetryEnabled));
                  const x = {
                      ...F,
                      sendUpdate: (t, r) => ((0, s.qi)(r) && e.notifyApplicationProgress(), F.sendUpdate(t, r))
                    },
                    C = (0, H.ct)(u, {
                      ...m.attempt?.metricLabels,
                      transport_mode: ae.transportMode ?? H.rJ
                    }),
                    T = f?.withRestoreRecorder(C) ?? C,
                    q = await this.options.createAgentConfig({
                      modelId: B,
                      originalRequestId: J,
                      modelDetails: p,
                      requestedModel: R,
                      resolvedModel: m.attempt?.resolvedModel,
                      resolvedModelMetadata: m.attempt?.resolvedModelMetadata,
                      nonFileRules: m.attempt?.nonFileRules,
                      conversationState: e.state,
                      action: e.action,
                      runOptions: A,
                      projectFolder: A.projectFolder,
                      resolveCustomSubagentModels: m.attempt?.resolveCustomSubagentModels,
                      agentEventsRecorded: void 0 !== m.attempt?.agentEvents && !0 === m.attempt.agentEventsAccepted,
                      ctx: T
                    }),
                    $ = q.config,
                    j = m.attempt?.backgroundSummarizationProps,
                    G = m.selfSummaryPromptSession,
                    ee = void 0 === G ? m.promptToolSession : {
                      getExecutor: e => new n.Ycw(G.getExecutor(e))
                    },
                    re = {},
                    se = A.conversationId,
                    oe = void 0 !== se && O !== g.Y.NO_STORAGE ? {
                      conversationId: $.conversationId ?? se,
                      pendingSummaryStore: this.pendingSummaryStoreFor(re)
                    } : void 0,
                    pe = {
                      ...$,
                      ...(!0 === m.attempt?.supportsSelfSummary ? {
                        selfSummaryConfig: {
                          promptSession: ee,
                          canUseSelfSummary: () => !0,
                          ...Q
                        }
                      } : {}),
                      ...(void 0 === j ? {} : {
                        backgroundSummarizationProps: j
                      }),
                      ...oe
                    },
                    me = m.attempt?.routedModelDisplayName;
                  void 0 !== me && me.length > 0 && (0, n.nl9)(e.action) && (await F.sendUpdate(T, (0, y.btc)(new h.Uq({
                    message: {
                      case: "routedModel",
                      value: new h.IQS({
                        displayName: me
                      })
                    }
                  }), O)));
                  const he = (0, y.p46)(e.action, O);
                  (0, n.fSq)(he, q.resolvedSubagentSystemReminder);
                  const fe = (0, w.D)(e.action);
                  void 0 !== q.prepareRequestContext && void 0 !== fe && (await q.prepareRequestContext(T, fe));
                  const ge = function (e, t, r) {
                      if (void 0 === r) return e;
                      const n = {
                        async execute(n, s, o) {
                          const i = await e.get(z.MZM).execute(n, s, o),
                            a = "success" === i.result.case ? i.result.value.requestContext : void 0;
                          return void 0 !== a && (await r(t, a)), i;
                        }
                      };
                      return new z.dSv(e, [(0, z.VNS)(z.MZM, n)]);
                    }(function (e, t) {
                      if (void 0 === t) return e;
                      const r = n.mgV.withSmartModeMcpApprovalStore(n.mgV.withSmartModeShellApprovalStore(new z.dSv(e, [(0, z.VNS)(z.XPF, t.executor)]), new n.mgV.InMemorySmartModeShellApprovalStore()), new n.mgV.InMemorySmartModeMcpApprovalStore());
                      return t.enforceReadOnlyCap ? new z.dSv(r, [(0, z.VNS)(z.Yib, W(e.get(z.Yib)))]) : r;
                    }(void 0 !== q.allowedWritePrefixes && q.allowedWritePrefixes.length > 0 ? (0, n.W07)(I, q.allowedWritePrefixes) : I, q.smartModeClassifier), T, q.prepareRequestContext),
                    ye = D?.wrapPromptToolSession(m.promptToolSession, {
                      resolvedModelId: m.attempt?.resolvedModel.modelId
                    }) ?? m.promptToolSession;
                  m.attempt?.reportAgentRunRequest?.(() => new h.Mpn({
                    conversationState: e.state,
                    action: e.action,
                    modelDetails: p,
                    mcpTools: (0, s.W7)(P),
                    conversationId: A.conversationId
                  }));
                  const we = new n.XJX(pe, ye, x, ge, ie, function (e) {
                    const {
                      summarization: t
                    } = e;
                    return void 0 !== t ? new K.o5(t.promptSession, t.isFallbackToMainModel, {
                      ...Z,
                      maxPromptChars: t.maxPromptChars ?? X(t.isFallbackToMainModel ? e.contextWindowTokens : void 0)
                    }) : new K.o5(e.promptSession, !0, {
                      ...Z,
                      maxPromptChars: X(e.contextWindowTokens)
                    });
                  }({
                    promptSession: m.summarizationPromptSession ?? m.promptSession,
                    summarization: m.attempt?.summarization,
                    contextWindowTokens: m.attempt?.resolvedModelMetadata?.agentTokenLimit
                  }), Y);
                  f?.trackAgent(we), U.markRunStreamStart(), te = await we.runStream(T, (0, y.bvF)(e.state, O), he, P, (t, r) => e.checkpointHandler.handleCheckpoint(t, r)), Y.endRun();
                  const ve = void 0 === oe ? void 0 : this.orphanedGenerationOf(oe.conversationId, re);
                  if (void 0 === ve) return await ue.release({
                    turnCompleted: !0
                  }), void L.signal.removeEventListener("abort", a);
                  L.signal.removeEventListener("abort", a), le.info(T, "[summarization-hold] Keeping the attempt open for the background summarization still running at turn end", {
                    requestId: J,
                    attemptRequestId: e.attemptRequestId,
                    summarizerModel: ve.promiseInfo.modelId,
                    holdTimeoutMs: this.orphanedSummaryHoldTimeoutMs
                  }), f?.markHeld("summary"), ue.park(ve.promiseInfo.promise, this.orphanedSummaryHoldTimeoutMs, {
                    turnCompleted: !0
                  });
                },
                classify: (e, t) => {
                  if (de?.markHeld("failed"), e instanceof n.i6m) {
                    const r = {
                      cause: e,
                      requestId: t.attemptRequestId
                    };
                    return {
                      action: "throw",
                      error: e.maxSteps === A.maxSteps ? new s.i6(e.maxSteps, r) : new s.SK(e.message, r)
                    };
                  }
                  const r = (0, s.gZ)(e, (0, s.uu)(A, t, this.options.retryCaps), {
                    ...t,
                    retriesEnabled: !0 === A.enableAgentRetries,
                    abortOrigin: pe(e),
                    ...(void 0 === ae.transportMode ? {} : {
                      attemptTransportMode: ae.transportMode
                    })
                  });
                  return "throw" === r.action && he.set(r.error, {
                    transport: !0 === r.countAsTransportError,
                    ...me(e),
                    ...(void 0 === r.transportFailureKind ? {} : {
                      transportFailureKind: r.transportFailureKind
                    }),
                    loop: "local_loop",
                    ...ae
                  }), r;
                },
                buildNonRetriedErrorInfo: e => ({
                  ...e,
                  stallAborted: (0, $.h)(e.error),
                  abortSources: (0, $.h)(e.error) ? ["stall_detector"] : []
                }),
                reconnectTrigger: (e, t, r) => {
                  const n = me(e);
                  return {
                    errorClass: n.errorName,
                    connectCode: n.connectCode,
                    connectCodeName: n.connectCodeName,
                    countAsServerError: t.countAsServerError,
                    countAsTransportError: t.countAsTransportError,
                    stallAborted: n.stallAborted,
                    originatingRequestId: r.originalRequestId,
                    attemptRequestId: r.failedAttemptRequestId,
                    ...ae,
                    ...(void 0 === this.options.reconnectEndpoint ? {} : {
                      endpointUrl: this.options.reconnectEndpoint
                    })
                  };
                }
              }
            });
          } catch (e) {
            throw re = L.canceled || e instanceof s.cc ? "aborted" : "errored", e;
          } finally {
            ce.flushHeld(L), Y.endRun(), await ue.release(M), this.memory.noteTurnEnded(), C.signal.removeEventListener("abort", ee), ne?.flushAllPending(e), oe.keepReadBodies(e);
            try {
              D?.onRunFinished(re, te);
            } catch (t) {
              le.warn(e, "Local loop turn labeling failed", {
                requestId: J,
                error: t
              });
            }
            try {
              await this.options.onRunFinished?.(e, {
                requestId: J,
                status: re
              });
            } catch (t) {
              le.error(e, "Local loop onRunFinished hook failed", {
                requestId: J,
                error: t
              });
            }
          }
        }
        createTurnLabeling(e) {
          try {
            return this.options.createTurnLabeling?.(e);
          } catch (t) {
            return void le.warn(e.ctx, "Local loop turn labeling setup failed", {
              requestId: e.requestId,
              error: t
            });
          }
        }
        resolvePrivacyMode(e, t) {
          let r;
          try {
            r = this.options.getPrivacyMode();
          } catch {
            r = void 0;
          }
          return void 0 === r ? (le.warn(e, "Privacy mode unresolved; assuming NO_STORAGE", {
            requestId: t
          }), g.Y.NO_STORAGE) : r;
        }
      }
      function pe(e) {
        return (0, $.h)(e) ? "stall_detector" : "none";
      }
      function me(e) {
        const {
          errorName: t,
          underlyingConnectError: r
        } = (0, s.EF)(e);
        return {
          errorName: t ?? typeof e,
          stallAborted: (0, $.h)(e),
          connectCode: r?.code,
          connectCodeName: r?.codeName,
          connectCause: r?.cause
        };
      }
      const he = new WeakMap();
      function fe(e) {
        return he.get(e) ?? {
          transport: !1,
          ...me(e)
        };
      }
      function ge(e) {
        return {
          ...(0, s.P_)(me(e)),
          abortOrigin: pe(e)
        };
      }
    }