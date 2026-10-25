class DY extends Error {
        constructor({
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: t,
          error: r,
          systemReminders: n
        }) {
          super(r), this.clientVisibleErrorMessage = e, this.modelVisibleErrorMessage = t, this.systemReminders = n ?? [];
        }
      }
      DY.telemetryName = "ToolCallError";
      class NY extends DY {}
      NY.telemetryName = "ToolTimeoutError";
      class FY extends DY {
        constructor(e, t) {
          super(t), this.classification = e;
        }
      }
      FY.telemetryName = "CustomToolCallError";
      class LY extends DY {
        constructor(e, t, r) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          }), this.classification = t, this.issues = r;
        }
      }
      LY.telemetryName = "ToolCallArgParseError";
      class UY extends DY {
        constructor(e, t) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          }), this.classification = t;
        }
      }
      UY.telemetryName = "ToolCallRejectedError";
      class BY extends DY {
        constructor(e) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          });
        }
      }
      BY.telemetryName = "ToolCallUnexpectedEnvironmentError";
      class $Y extends DY {
        constructor(e) {
          super({
            clientVisibleErrorMessage: "Aborted",
            modelVisibleErrorMessage: "Aborted",
            error: "Aborted"
          }), this.abortReason = e;
        }
      }
      $Y.telemetryName = "ToolCallAbortedError";
      class qY extends Error {
        constructor(e, t) {
          super(e), this.isRetryable = !0, this.name = "RetryableToolOrchestrationError", this.classification = t?.classification, t?.cause && (this.cause = t.cause);
        }
      }
      class jY extends qY {
        constructor(e, t) {
          super(e, {
            ...t,
            classification: cY.UNEXPECTED_ENVIRONMENT
          }), this.name = "RetryableToolEnvironmentOrchestrationError", this.code = t?.code ?? "ENVIRONMENT_UNREACHABLE";
        }
      }
      function JY(e, t, r) {
        let n;
        try {
          n = JSON.parse(e);
        } catch (t) {
          const n = t instanceof Error ? t.message : "Invalid arguments",
            o = "zai" === r?.modelVendor && TY(e) ? ' Your arguments contain literal <arg_key>/<arg_value> tags; write nested objects as plain JSON, e.g. {"query": "x"}.' : "";
          throw new LY(`Tool call arguments were not valid JSON (${n}). Re-issue the call with arguments as a single well-formed JSON object.${o}`);
        }
        const o = t.safeParse(n);
        if (!o.success) {
          const e = o.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
          throw new LY(`Invalid arguments:\n${e.join("\n")}`, r?.classifyParseFailure?.(o.error.errors), o.error.errors);
        }
        return o.data;
      }
      const zY = (e, t, r, n) => async (o, s, i, a) => {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = !1 === n?.emitInitialPartialToolCall ? void 0 : s.emitPartialToolCall(o, a.toolCallId, r);
            let u,
              d = "";
            const p = r.tool?.case ?? "unknown",
              h = {
                tool_name: p,
                harness_tool_name: o.get(Rh) ?? "unknown"
              },
              m = new Jm();
            try {
              for await (const e of i) d += e;
              d = EY({
                ctx: o,
                args: d,
                toolName: p,
                isDsv3Model: kY(a)
              });
              const t = "function" == typeof e ? e(a) : e;
              u = m.run(() => JY(d, t, {
                classifyParseFailure: n?.classifyParseFailure,
                modelVendor: a.modelVendor
              }));
            } catch (e) {
              if (xY.histogram(o, 0, h), e instanceof LY) throw e;
              const t = e instanceof Error ? e.message : "Invalid arguments";
              throw new LY(t);
            } finally {
              m.flush(o);
            }
            const f = u;
            xY.histogram(o, 1, h);
            const g = vY(l, (0, ph.VI)(o.withName("coreExecute")), !1).ctx;
            void 0 !== c && (await c);
            return await t(g, s, f, a);
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            wY(l);
          }
        },
        HY = (e, t, r) => async (n, o, s, i) => {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = r?.onStreamingChunk(),
              c = r?.onStreamingDelta?.(),
              u = r?.onArgPreservationChunk?.();
            o.emitPartialToolCall(n, i.toolCallId, t);
            let d = "";
            for await (const e of s) {
              if (d += e, l) {
                const e = l(d);
                e && (bY.info(n, "sending partial tool call for raw arg", {
                  streamingToolCall: e
                }), o.emitPartialToolCall(n, i.toolCallId, e));
              }
              if (u) {
                const e = u(d);
                e && o.rememberToolCallForArgPreservation(i.toolCallId, e);
              }
              if (c) {
                const t = c(e);
                t && o.emitToolCallDelta(n, i.toolCallId, t);
              }
            }
            d = EY({
              ctx: n,
              args: d,
              toolName: t.tool?.case ?? "unknown",
              isDsv3Model: kY(i)
            });
            const p = vY(a, (0, ph.VI)(n.withName("coreExecute")), !1).ctx;
            return await e(p, o, d, i);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            wY(a);
          }
        };
      function WY({
        terminalsFolder: e,
        machineId: t
      }) {
        return "function" == typeof e ? e(t) : e;
      }
      const GY = "Registered machine identifier.";
      function YY(e, t) {
        if ("open" === t) return ys.Yj().describe(GY);
        const r = [...new Set(e)];
        return 0 !== r.length ? ys.k5(r).describe(GY) : void 0;
      }
      function VY(e, t, r) {
        if (void 0 === t) return e;
        if (!(e instanceof ys.bv)) throw new Error("Machine-aware tool parameters must use a Zod object");
        return e.extend({
          machineId: r ? t : t.optional()
        });
      }
      function KY(e, t, r = "enumerated") {
        return void 0 === t ? e : VY(e, YY(t, r), !1);
      }
      function ZY(e, t) {
        if (void 0 === e) return;
        if (0 === [...new Set(e)].length) throw new BY("No registered machines were available when this turn started. A connected machine can be used on the next turn.");
        return t.machineId;
      }
      const XY = ["gpt5-codex", "codex-cloud"];
      function QY(e) {
        return XY.includes(e);
      }
      const eV = (0, yt.cF)(Symbol.for("@anysphere/agent/loopRuntime"), "nal");
      function tV(e) {
        return e.get(eV);
      }
      var rV = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        nV = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const oV = (0, yt.cF)(Symbol("toolExecutionDisabled"), !1),
        sV = (0, dt.h)("interaction-handler"),
        iV = "User aborted request";
      function aV(e) {
        if ("mcpToolCall" !== e.tool.case) return;
        const t = e.tool.value.result?.result;
        return "success" === t?.case ? t.value : void 0;
      }
      const lV = ["reasoning", "reasoning-signature", "redacted-reasoning"],
        cV = (0, et.v5)("agent.tool_call.latency_ms", {
          description: "Latency of tool calls in milliseconds",
          labelNames: ["tool_name", "harness_tool_name"]
        }),
        uV = (0, et.Pu)("agent.tool_call.count", {
          description: "Total number of tool calls executed",
          labelNames: ["tool_name", "harness_tool_name"]
        }),
        dV = (0, et.v5)("agent.tool_call.output_tokens", {
          description: "Approximate number of tokens in tool call output (text.length / 4)",
          labelNames: ["tool_name"]
        }),
        pV = (0, et.v5)("agent.tool_call_result_tokens", {
          description: "Number of tokens in tool call result content",
          labelNames: ["tool_name", "success"]
        });
      function hV(e) {
        return e.tool.value?.args;
      }
      function mV(e, t) {
        const r = e.clone();
        return r.tool.value.args = t.clone(), r;
      }
      class fV {
        constructor(e, t, r, n, o, s = !1, i) {
          this.interactionProvider = e, this.toolCallRecorder = t, this.invocationId = r, this.overrideSignal = n, this.thinkingStyle = o, this.onThinkingCompleted = i, this.latestToolCallsById = new Map(), this.shouldPreserveArgsOnErrorCallIds = new Set(), this.toolCallStartedAtMsByCallId = new Map(), this.leftoverTokenCharCount = 0, this.singleMessageLoopPolicy = function (e) {
            if (void 0 !== e && !1 !== e) return !0 === e ? {
              responseAction: "retry_once"
            } : e;
          }(s);
        }
        async sendToolRequestsListed(e, t) {
          await this.interactionProvider.sendUpdate(e, je.toolRequestsListed(t));
        }
        getOrCreateToolCallStartedAtMs(e, t) {
          const r = this.toolCallStartedAtMsByCallId.get(e);
          if (void 0 !== r) return r;
          const n = void 0 === t ? void 0 : Number(t),
            o = void 0 !== n && Number.isSafeInteger(n) && n > 0 ? n : Date.now();
          return this.toolCallStartedAtMsByCallId.set(e, o), o;
        }
        get listener() {
          return this.interactionProvider;
        }
        getAbortSignal(e) {
          return this.overrideSignal ?? e.signal;
        }
        markToolCallForArgPreservation(e) {
          this.shouldPreserveArgsOnErrorCallIds.add(e);
        }
        rememberToolCallForArgPreservation(e, t) {
          this.rememberLatestToolCall(e, t);
        }
        applyArgsFromLatestToolCall(e, t) {
          const r = this.latestToolCallsById.get(e);
          if (void 0 === r || r.tool.case !== t.tool.case) return t;
          if ("editToolCall" === t.tool.case && "editToolCall" === r.tool.case) {
            const e = function (e) {
              const {
                incoming: t,
                streamed: r
              } = e;
              if (void 0 === r) return;
              if (void 0 === t) return r;
              const n = t.path.length > 0 ? t.path : r.path,
                o = t.streamContent ?? r.streamContent;
              if (n === t.path && o === t.streamContent) return;
              const s = t.clone();
              return s.path = n, s.streamContent = o, s;
            }({
              incoming: t.tool.value.args,
              streamed: r.tool.value.args
            });
            return void 0 === e ? t : mV(t, e);
          }
          const n = hV(r);
          if (void 0 === n) return t;
          return "createAgentToolCall" === t.tool.case || "sendToAgentToolCall" === t.tool.case || void 0 === hV(t) ? mV(t, n) : t;
        }
        rememberLatestToolCall(e, t) {
          if (!this.shouldPreserveArgsOnErrorCallIds.has(e)) return;
          const r = this.applyArgsFromLatestToolCall(e, t),
            n = "editToolCall" === r.tool.case && r === t ? t.clone() : r;
          this.latestToolCallsById.set(e, n);
        }
        async upsertRecordedToolCall(e, t, r) {
          void 0 === this.toolCallRecorder.upsertToolCall ? this.toolCallRecorder.recordToolCall(r, t) : await this.toolCallRecorder.upsertToolCall(e, r, t);
        }
        applyDeltaToLatestToolCall(e, t) {
          if (!this.shouldPreserveArgsOnErrorCallIds.has(e)) return;
          const r = this.latestToolCallsById.get(e);
          if ("editToolCall" !== r?.tool.case || "editToolCallDelta" !== t.delta.case) return;
          const n = r.tool.value;
          n.args ??= new Rx.g$(), n.args.streamContent = (n.args.streamContent ?? "") + t.delta.value.streamContentDelta;
        }
        withToolCallMetadata(e, t, r) {
          const n = void 0 !== r?.startedAtMs ? BigInt(r.startedAtMs) : void 0,
            o = void 0 !== r?.completedAtMs ? BigInt(r.completedAtMs) : void 0;
          if (!(t.toolCallId !== e || void 0 !== n && t.startedAtMs !== n || void 0 !== o && t.completedAtMs !== o)) return t;
          const s = function (e) {
            const t = aV(e),
              r = t?.structuredContent;
            if (void 0 === t || void 0 === r) return e.clone();
            t.structuredContent = void 0;
            try {
              const t = e.clone(),
                n = aV(t);
              return void 0 !== n && (n.structuredContent = r), t;
            } finally {
              t.structuredContent = r;
            }
          }(t);
          return s.toolCallId = e, void 0 !== n && (s.startedAtMs = n), void 0 !== o && (s.completedAtMs = o), s;
        }
        async emitTokenDeltaFromChars(e, t) {
          const r = this.leftoverTokenCharCount + t.length,
            n = Math.floor(r / 4);
          this.leftoverTokenCharCount = r % 4, n > 0 && (await this.interactionProvider.sendUpdate(e, je.tokenDelta(n)));
        }
        isConsumerSideError(e) {
          if (!(e instanceof Error)) return !1;
          if ("CacheRuntimeError" === e.name || e.message.includes("Cache operation") || e.message.includes("Redis") || e.message.includes("xadd")) return !0;
          const t = (e.stack ?? "").split("\n").slice(1).join("\n");
          return t.includes("sendUpdate") || t.includes("appendUpdateToConversationStreamAsync") || t.includes("pushAsync") || t.includes("conversationStream");
        }
        async consumeStream(e, t, r) {
          let n,
            o,
            s = "",
            i = !1,
            a = "",
            l = !1;
          const c = this.singleMessageLoopPolicy,
            u = tV(e),
            d = void 0 !== c ? new Pf() : null,
            p = void 0 !== c ? new Pf() : null,
            h = c?.isOutboundMessageTool,
            m = new Map(),
            f = new Map(),
            g = (t, r, n) => {
              if (void 0 === h || !h(r)) return;
              let o = f.get(t);
              void 0 === o && (o = {
                args: new zW(),
                detector: new Pf()
              }, f.set(t, o));
              const s = o.args.push(n);
              if (0 === s.length) return;
              const i = Rf({
                ctx: e,
                newText: s,
                detector: o.detector,
                caller: u,
                reporting: c?.reporting
              });
              if (i.loopDetected && "retry_once" === c?.responseAction) throw new xf({
                loopType: "singleMessage",
                loopKind: i.loopKind ?? "single_message_multi_line",
                repetitions: i.repetitions ?? 0,
                period: i.period,
                evidenceFingerprint: i.evidenceFingerprint
              });
            },
            y = async () => {
              if (!i || void 0 === n) return;
              i = !1;
              const t = BigInt(n),
                o = BigInt(Date.now());
              n = void 0, void 0 === r.completeOpenMessageStep ? await r.recordText(e, "", t, o) : r.completeOpenMessageStep(o);
            },
            v = async () => {
              if (!l || void 0 === o) return;
              l = !1, null !== p && Rf({
                ctx: e,
                newText: "\n",
                detector: p,
                caller: u,
                channel: "reasoning",
                reporting: c?.reporting
              });
              const t = Date.now(),
                n = Math.max(1, t - o),
                s = BigInt(o);
              await this.interactionProvider.sendUpdate(e, je.thinkingCompleted(n, s)), await r.recordThinking(e, "", n, s, BigInt(t)), o = void 0;
              const i = a;
              a = "", this.onThinkingCompleted?.(e, {
                text: i,
                durationMs: n
              }).catch(t => {
                sV.warn(e, "afterAgentThought hook callback failed", {
                  error: t instanceof Error ? t.message : String(t)
                });
              });
            };
          try {
            for await (const h of t) if ("reasoning-signature" !== h.type) {
              if (l && !lV.includes(h.type) && (await v()), i && "text-delta" !== h.type && (await y()), "text-delta" === h.type) {
                i && void 0 !== n || (n = Date.now(), i = !0);
                const t = BigInt(n);
                if (s += h.textDelta, null !== d) {
                  const t = Rf({
                    ctx: e,
                    newText: h.textDelta,
                    detector: d,
                    caller: u,
                    reporting: c?.reporting
                  });
                  if (t.loopDetected && "retry_once" === c?.responseAction) throw new xf({
                    loopType: "singleMessage",
                    loopKind: t.loopKind ?? "single_message_multi_line",
                    repetitions: t.repetitions ?? 0,
                    period: t.period,
                    evidenceFingerprint: t.evidenceFingerprint
                  });
                }
                await this.interactionProvider.sendUpdate(e, je.textDelta(h.textDelta, t)), await this.emitTokenDeltaFromChars(e, h.textDelta), await r.recordText(e, h.textDelta, t);
              } else if (lV.includes(h.type)) {
                let t = o;
                l && void 0 !== t || (t = Date.now(), o = t, l = !0);
                const n = BigInt(t);
                let s = "";
                "reasoning" === h.type && (s = h.textDelta), a += s;
                const i = "reasoning" === h.type && !0 === h.providerOptions?.cursor?.isAlreadySummarizedThinking;
                if (null !== p && s.length > 0 && !i) {
                  const t = Rf({
                    ctx: e,
                    newText: s,
                    detector: p,
                    caller: u,
                    channel: "reasoning",
                    reporting: c?.reporting
                  });
                  if (t.loopDetected && "single_message_reasoning_single_line" === t.loopKind && "retry_once" === c?.responseAction) throw new xf({
                    loopType: "singleMessage",
                    loopKind: t.loopKind,
                    repetitions: t.repetitions ?? 0,
                    period: t.period,
                    evidenceFingerprint: t.evidenceFingerprint
                  });
                }
                await this.interactionProvider.sendUpdate(e, je.thinkingDelta(s, this.thinkingStyle, n)), await this.emitTokenDeltaFromChars(e, s), await r.recordThinking(e, s, void 0, n);
              } else "tool-call-streaming-start" === h.type ? m.set(h.toolCallId, h.toolName) : "tool-call-delta" === h.type && (g(h.toolCallId, h.toolName || (m.get(h.toolCallId) ?? ""), h.argsTextDelta), await this.emitTokenDeltaFromChars(e, h.argsTextDelta));
            } else await y(), a.length > 0 && (await v());
          } catch (t) {
            if (t instanceof xf && "singleMessage" === t.loopType) throw t;
            if (t instanceof Jc) return void sV.warn(e, "InputTokenLimitError will trigger blocking summarization", {
              error: t
            });
            const r = e.reason;
            if (e.canceled && qW(e.reason) ? sV.info(e, "consumeStream aborted (intentional cancellation)", {
              error: t,
              intentionalAbort: !0,
              abortReason: r?.reason
            }) : !function (e) {
              return e instanceof Mh ? (e.code === Ih.Aborted || e.code === Ih.Canceled) && e.rawMessage === iV : e instanceof Error && ("UserAbortedError" === e.name || e.message === iV);
            }(t) ? e.canceled ? sV.warn(e, "consumeStream aborted", {
              error: t,
              intentionalAbort: !1,
              abortReason: r?.reason
            }) : sV.error(e, "Error in consumeStream", t) : sV.info(e, "consumeStream aborted (user abort)", {
              error: t,
              intentionalAbort: !0,
              abortReason: "user_abort_error"
            }), this.isConsumerSideError(t)) throw t;
          } finally {
            await v(), await y(), r.completeOpenMessageStep?.(BigInt(Date.now()));
          }
        }
        async emitPartialToolCall(e, t, r) {
          const n = this.getOrCreateToolCallStartedAtMs(t, r.startedAtMs),
            o = this.withToolCallMetadata(t, r, {
              startedAtMs: n
            });
          this.rememberLatestToolCall(t, o), await this.interactionProvider.sendUpdate(e, je.partialToolCall(t, o, this.invocationId));
        }
        async recordPendingToolCall(e, t, r) {
          const n = this.getOrCreateToolCallStartedAtMs(t, r.startedAtMs),
            o = _j(this.withToolCallMetadata(t, r, {
              startedAtMs: n
            }), bd.UNSPECIFIED);
          void 0 === this.toolCallRecorder.recordPendingToolCall ? await this.upsertRecordedToolCall(e, t, o) : await this.toolCallRecorder.recordPendingToolCall(e, o, t);
        }
        async emitToolCallDelta(e, t, r) {
          this.applyDeltaToLatestToolCall(t, r);
          const n = this.getOrCreateToolCallStartedAtMs(t, void 0);
          await this.interactionProvider.sendUpdate(e, je.toolCallDelta(t, r, this.invocationId, BigInt(n)));
        }
        async emitToolCallError(e, t, r) {
          const n = this.shouldPreserveArgsOnErrorCallIds.has(t) ? this.applyArgsFromLatestToolCall(t, r) : r,
            o = this.getOrCreateToolCallStartedAtMs(t, n.startedAtMs),
            s = this.withToolCallMetadata(t, n, {
              startedAtMs: o,
              completedAtMs: Date.now()
            });
          this.toolCallStartedAtMsByCallId.delete(t), this.latestToolCallsById.delete(t), this.shouldPreserveArgsOnErrorCallIds.delete(t), await this.interactionProvider.sendUpdate(e, je.toolCallCompleted(t, s, this.invocationId));
          const i = _j(s, bd.UNSPECIFIED);
          "askQuestionToolCall" === s.tool.case || "mcpAuthToolCall" === s.tool.case ? await this.upsertRecordedToolCall(e, t, i) : this.toolCallRecorder.recordToolCall(i, t);
        }
        async recordToolCallResult(e, t, r, n) {
          let o = 0;
          for (const r of t.content) "text" === r.type && (o += r.text.length, await this.emitTokenDeltaFromChars(e, r.text));
          if (o > 0) {
            const t = Math.floor(o / 4);
            dV.histogram(e, t, {
              tool_name: r
            }), pV.histogram(e, t, {
              tool_name: r,
              success: void 0 === n ? "true" : "false"
            });
          }
        }
        async sendHeartbeat(e) {
          await this.interactionProvider.sendUpdate(e, je.heartbeat());
        }
        async executeToolCall(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            if (e.get(oV)) throw new $Y({
              intentional: !0,
              reason: "tool execution disabled for this run"
            });
            const a = rV(i, (0, ph.VI)(e.withName("executeToolCall")), !1).ctx,
              l = this.getOrCreateToolCallStartedAtMs(r, t.startedAtMs),
              c = Date.now();
            {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const n = rV(e, (0, ph.VI)(a.withName("executeToolCall.sendStartUpdate")), !1),
                  o = this.withToolCallMetadata(r, t, {
                    startedAtMs: l
                  });
                this.rememberLatestToolCall(r, o), await this.interactionProvider.sendUpdate(n.ctx, je.toolCallStarted(r, o, this.invocationId));
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                nV(e);
              }
            }
            const u = Date.now() - c;
            u > 1e3 && sV.warn(a, "nal.await_stall.start_send_slow", {
              callId: r,
              toolName: t.tool?.case ?? "unknown",
              startSendMs: u
            });
            const d = Date.now();
            let p;
            const h = this.getAbortSignal(a),
              m = Promise.withResolvers();
            if (h.aborted) throw new $Y();
            h.addEventListener("abort", () => {
              m.reject(new $Y());
            }, {
              once: !0
            }), n(a).then(e => {
              p = e;
              const t = o(e);
              s && s.length > 0 && t.hookAdditionalContexts.push(...s), m.resolve(t);
            }).catch(e => {
              m.reject(e);
            });
            const f = this.withToolCallMetadata(r, await m.promise, {
              startedAtMs: l,
              completedAtMs: Date.now()
            });
            this.toolCallStartedAtMsByCallId.delete(r), this.rememberLatestToolCall(r, f);
            const g = Date.now() - d,
              y = t.tool?.case ?? "unknown",
              v = {
                tool_name: y,
                harness_tool_name: a.get(Rh) ?? "unknown"
              };
            cV.histogram(a, g, v), uV.increment(a, 1, v);
            const w = Date.now();
            {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const t = rV(e, (0, ph.VI)(a.withName("executeToolCall.sendCompletionUpdate")), !1);
                await this.interactionProvider.sendUpdate(t.ctx, je.toolCallCompleted(r, f, this.invocationId));
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                nV(e);
              }
            }
            const b = Date.now() - w;
            b > 1e3 && sV.warn(a, "nal.await_stall.completion_send_slow", {
              callId: r,
              toolName: y,
              toolExecutionMs: g,
              completionSendMs: b
            });
            const _ = _j(f, bd.UNSPECIFIED);
            return "askQuestionToolCall" === f.tool.case || "mcpAuthToolCall" === f.tool.case ? await this.upsertRecordedToolCall(a, r, _) : this.toolCallRecorder.recordToolCall(_, r), this.latestToolCallsById.delete(r), this.shouldPreserveArgsOnErrorCallIds.delete(r), p;
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            nV(i);
          }
        }
        async query(e, t) {
          return this.interactionProvider.query(e, t);
        }
      }
      var gV = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        yV = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const vV = (0, dt.h)("@anysphere/agent"),
        wV = (0, et.v5)("self_summary.input_token", {
          description: "Input tokens consumed during self-summarization",
          labelNames: ["membershiptype"]
        }),
        bV = (0, et.v5)("self_summary.output_token", {
          description: "Output tokens generated during self-summarization",
          labelNames: ["membershiptype"]
        }),
        _V = (0, et.v5)("self_summary.cache_read_token", {
          description: "Cache read tokens during self-summarization",
          labelNames: ["membershiptype"]
        }),
        SV = (0, et.v5)("self_summary.cache_write_token", {
          description: "Cache write tokens during self-summarization",
          labelNames: ["membershiptype"]
        }),
        xV = (0, et.v5)("self_summary.time_taken_ms", {
          description: "Time taken for self-summarization in milliseconds",
          labelNames: ["membershiptype"]
        }),
        kV = (0, et.Pu)("self_summary.status", {
          description: "Count of self-summary attempts and their outcomes",
          labelNames: ["outcome", "errorKind", "membershiptype", "maxmode"]
        }),
        TV = (0, et.Pu)("self_summary.try.attempts", {
          description: "Per-try self-summary attempts within the retry loop",
          labelNames: ["membershiptype"]
        }),
        EV = (0, et.Pu)("self_summary.try.success", {
          description: "Per-try successful self-summary attempts",
          labelNames: ["membershiptype"]
        }),
        CV = (0, et.Pu)("self_summary.try.failures", {
          description: "Per-try failed self-summary attempts",
          labelNames: ["errorKind", "membershiptype"]
        }),
        IV = (0, et.Pu)("self_summary.retries", {
          description: "Total retries (attempts beyond the first) that actually executed",
          labelNames: ["errorKind", "membershiptype"]
        }),
        AV = (0, et.Pu)("self_summary.unexpected_tool_calls", {
          description: "Count of unexpected tool calls detected in self-summary response",
          labelNames: ["membershiptype"]
        });
      async function PV(e, t, r, n, o, s, i) {
        const a = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const l = gV(a, (0, ph.VI)(e.withName("executeSelfSummaryStream")), !1).ctx,
            c = Bh(l),
            u = {
              recordToolCall: () => {}
            },
            d = new fV(BW(n, r.getPrivacyMode()), u, c),
            p = t.executeToolStream(l, r, d, o, s, async () => {}, i ?? mY(o));
          p.extendedUsage.catch(e => {
            vV.error(l, "[self-summary] Error getting extended usage", e, {
              summarization: {
                invocationId: c
              }
            });
          }), p.usage.catch(e => {
            vV.error(l, "[self-summary] Error getting usage", e, {
              summarization: {
                invocationId: c
              }
            });
          }), p.providerMetadata.catch(e => {
            vV.error(l, "[self-summary] Error getting provider metadata", e, {
              summarization: {
                invocationId: c
              }
            });
          }), p.invocationId.catch(e => {
            vV.error(l, "[self-summary] Error getting invocation id", e, {
              summarization: {
                invocationId: c
              }
            });
          }), p.response.catch(e => {
            vV.error(l, "[self-summary] Error getting response", e, {
              summarization: {
                invocationId: c
              }
            });
          });
          for await (const e of p.fullStream);
          const h = await p.response,
            m = await p.extendedUsage,
            f = gm(l);
          if (wV.histogram(l, m.inputTokens, f), bV.histogram(l, m.outputTokens, f), _V.histogram(l, m.cacheReadTokens, f), SV.histogram(l, m.cacheWriteTokens, f), h.error) throw h.error;
          r.addTurnUsage({
            inputTokens: m.inputTokens,
            outputTokens: m.outputTokens,
            cacheReadTokens: m.cacheReadTokens,
            cacheWriteTokens: m.cacheWriteTokens,
            reasoningTokens: m.reasoningTokens
          });
          let g = !1;
          for (const e of h.messages) {
            "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type) && (g = !0, AV.increment(l, 1, f));
          }
          g && vV.error(l, "[self-summary] unexpected tool calls detected in summarization response", {
            summarization: {
              invocationId: c
            }
          }), h.messages.length > 1 && vV.info(l, "[self-summary] self summary response stream contained more than one message", {
            summarization: {
              messageCount: h.messages.length,
              invocationId: c
            }
          });
          const y = h.messages.at(-1);
          if ("assistant" !== y?.role) throw new qd();
          return {
            assistantMessage: y,
            textContent: Df(Or(y, r.getPrivacyMode())).unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: m.inputTokens,
            outputTokens: m.outputTokens,
            cacheReadTokens: m.cacheReadTokens,
            cacheWriteTokens: m.cacheWriteTokens
          };
        } catch (e) {
          a.error = e, a.hasError = !0;
        } finally {
          yV(a);
        }
      }