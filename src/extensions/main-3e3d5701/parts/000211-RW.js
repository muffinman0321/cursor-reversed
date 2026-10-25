class RW {
        constructor(e, t, r, n, s, o = !1, i) {
          this.interactionProvider = e, this.toolCallRecorder = t, this.invocationId = r, this.overrideSignal = n, this.thinkingStyle = s, this.onThinkingCompleted = i, this.latestToolCallsById = new Map(), this.shouldPreserveArgsOnErrorCallIds = new Set(), this.toolCallStartedAtMsByCallId = new Map(), this.leftoverTokenCharCount = 0, this.singleMessageLoopPolicy = function (e) {
            if (void 0 !== e && !1 !== e) return !0 === e ? {
              responseAction: "retry_once"
            } : e;
          }(o);
        }
        async sendToolRequestsListed(e, t) {
          await this.interactionProvider.sendUpdate(e, $.toolRequestsListed(t));
        }
        getOrCreateToolCallStartedAtMs(e, t) {
          const r = this.toolCallStartedAtMsByCallId.get(e);
          if (void 0 !== r) return r;
          const n = void 0 === t ? void 0 : Number(t),
            s = void 0 !== n && Number.isSafeInteger(n) && n > 0 ? n : Date.now();
          return this.toolCallStartedAtMsByCallId.set(e, s), s;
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
                s = t.streamContent ?? r.streamContent;
              if (n === t.path && s === t.streamContent) return;
              const o = t.clone();
              return o.path = n, o.streamContent = s, o;
            }({
              incoming: t.tool.value.args,
              streamed: r.tool.value.args
            });
            return void 0 === e ? t : AW(t, e);
          }
          const n = PW(r);
          if (void 0 === n) return t;
          return "createAgentToolCall" === t.tool.case || "sendToAgentToolCall" === t.tool.case || void 0 === PW(t) ? AW(t, n) : t;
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
          n.args ??= new Z_.g$(), n.args.streamContent = (n.args.streamContent ?? "") + t.delta.value.streamContentDelta;
        }
        withToolCallMetadata(e, t, r) {
          const n = void 0 !== r?.startedAtMs ? BigInt(r.startedAtMs) : void 0,
            s = void 0 !== r?.completedAtMs ? BigInt(r.completedAtMs) : void 0;
          if (!(t.toolCallId !== e || void 0 !== n && t.startedAtMs !== n || void 0 !== s && t.completedAtMs !== s)) return t;
          const o = function (e) {
            const t = kW(e),
              r = t?.structuredContent;
            if (void 0 === t || void 0 === r) return e.clone();
            t.structuredContent = void 0;
            try {
              const t = e.clone(),
                n = kW(t);
              return void 0 !== n && (n.structuredContent = r), t;
            } finally {
              t.structuredContent = r;
            }
          }(t);
          return o.toolCallId = e, void 0 !== n && (o.startedAtMs = n), void 0 !== s && (o.completedAtMs = s), o;
        }
        async emitTokenDeltaFromChars(e, t) {
          const r = this.leftoverTokenCharCount + t.length,
            n = Math.floor(r / 4);
          this.leftoverTokenCharCount = r % 4, n > 0 && (await this.interactionProvider.sendUpdate(e, $.tokenDelta(n)));
        }
        isConsumerSideError(e) {
          if (!(e instanceof Error)) return !1;
          if ("CacheRuntimeError" === e.name || e.message.includes("Cache operation") || e.message.includes("Redis") || e.message.includes("xadd")) return !0;
          const t = (e.stack ?? "").split("\n").slice(1).join("\n");
          return t.includes("sendUpdate") || t.includes("appendUpdateToConversationStreamAsync") || t.includes("pushAsync") || t.includes("conversationStream");
        }
        async consumeStream(e, t, r) {
          let n,
            s,
            o = "",
            i = !1,
            a = "",
            c = !1;
          const l = this.singleMessageLoopPolicy,
            u = yW(e),
            d = void 0 !== l ? new Hp() : null,
            p = void 0 !== l ? new Hp() : null,
            m = l?.isOutboundMessageTool,
            h = new Map(),
            f = new Map(),
            g = (t, r, n) => {
              if (void 0 === m || !m(r)) return;
              let s = f.get(t);
              void 0 === s && (s = {
                args: new SG(),
                detector: new Hp()
              }, f.set(t, s));
              const o = s.args.push(n);
              if (0 === o.length) return;
              const i = Vp({
                ctx: e,
                newText: o,
                detector: s.detector,
                caller: u,
                reporting: l?.reporting
              });
              if (i.loopDetected && "retry_once" === l?.responseAction) throw new Up({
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
                s = BigInt(Date.now());
              n = void 0, void 0 === r.completeOpenMessageStep ? await r.recordText(e, "", t, s) : r.completeOpenMessageStep(s);
            },
            w = async () => {
              if (!c || void 0 === s) return;
              c = !1, null !== p && Vp({
                ctx: e,
                newText: "\n",
                detector: p,
                caller: u,
                channel: "reasoning",
                reporting: l?.reporting
              });
              const t = Date.now(),
                n = Math.max(1, t - s),
                o = BigInt(s);
              await this.interactionProvider.sendUpdate(e, $.thinkingCompleted(n, o)), await r.recordThinking(e, "", n, o, BigInt(t)), s = void 0;
              const i = a;
              a = "", this.onThinkingCompleted?.(e, {
                text: i,
                durationMs: n
              }).catch(t => {
                bW.warn(e, "afterAgentThought hook callback failed", {
                  error: t instanceof Error ? t.message : String(t)
                });
              });
            };
          try {
            for await (const m of t) if ("reasoning-signature" !== m.type) {
              if (c && !xW.includes(m.type) && (await w()), i && "text-delta" !== m.type && (await y()), "text-delta" === m.type) {
                i && void 0 !== n || (n = Date.now(), i = !0);
                const t = BigInt(n);
                if (o += m.textDelta, null !== d) {
                  const t = Vp({
                    ctx: e,
                    newText: m.textDelta,
                    detector: d,
                    caller: u,
                    reporting: l?.reporting
                  });
                  if (t.loopDetected && "retry_once" === l?.responseAction) throw new Up({
                    loopType: "singleMessage",
                    loopKind: t.loopKind ?? "single_message_multi_line",
                    repetitions: t.repetitions ?? 0,
                    period: t.period,
                    evidenceFingerprint: t.evidenceFingerprint
                  });
                }
                await this.interactionProvider.sendUpdate(e, $.textDelta(m.textDelta, t)), await this.emitTokenDeltaFromChars(e, m.textDelta), await r.recordText(e, m.textDelta, t);
              } else if (xW.includes(m.type)) {
                let t = s;
                c && void 0 !== t || (t = Date.now(), s = t, c = !0);
                const n = BigInt(t);
                let o = "";
                "reasoning" === m.type && (o = m.textDelta), a += o;
                const i = "reasoning" === m.type && !0 === m.providerOptions?.cursor?.isAlreadySummarizedThinking;
                if (null !== p && o.length > 0 && !i) {
                  const t = Vp({
                    ctx: e,
                    newText: o,
                    detector: p,
                    caller: u,
                    channel: "reasoning",
                    reporting: l?.reporting
                  });
                  if (t.loopDetected && "single_message_reasoning_single_line" === t.loopKind && "retry_once" === l?.responseAction) throw new Up({
                    loopType: "singleMessage",
                    loopKind: t.loopKind,
                    repetitions: t.repetitions ?? 0,
                    period: t.period,
                    evidenceFingerprint: t.evidenceFingerprint
                  });
                }
                await this.interactionProvider.sendUpdate(e, $.thinkingDelta(o, this.thinkingStyle, n)), await this.emitTokenDeltaFromChars(e, o), await r.recordThinking(e, o, void 0, n);
              } else "tool-call-streaming-start" === m.type ? h.set(m.toolCallId, m.toolName) : "tool-call-delta" === m.type && (g(m.toolCallId, m.toolName || (h.get(m.toolCallId) ?? ""), m.argsTextDelta), await this.emitTokenDeltaFromChars(e, m.argsTextDelta));
            } else await y(), a.length > 0 && (await w());
          } catch (t) {
            if (t instanceof Up && "singleMessage" === t.loopType) throw t;
            if (t instanceof ac) return void bW.warn(e, "InputTokenLimitError will trigger blocking summarization", {
              error: t
            });
            const r = e.reason;
            if (e.canceled && vG(e.reason) ? bW.info(e, "consumeStream aborted (intentional cancellation)", {
              error: t,
              intentionalAbort: !0,
              abortReason: r?.reason
            }) : !function (e) {
              return e instanceof Qu.T ? (e.code === Xu.C.Aborted || e.code === Xu.C.Canceled) && e.rawMessage === SW : e instanceof Error && ("UserAbortedError" === e.name || e.message === SW);
            }(t) ? e.canceled ? bW.warn(e, "consumeStream aborted", {
              error: t,
              intentionalAbort: !1,
              abortReason: r?.reason
            }) : bW.error(e, "Error in consumeStream", t) : bW.info(e, "consumeStream aborted (user abort)", {
              error: t,
              intentionalAbort: !0,
              abortReason: "user_abort_error"
            }), this.isConsumerSideError(t)) throw t;
          } finally {
            await w(), await y(), r.completeOpenMessageStep?.(BigInt(Date.now()));
          }
        }
        async emitPartialToolCall(e, t, r) {
          const n = this.getOrCreateToolCallStartedAtMs(t, r.startedAtMs),
            s = this.withToolCallMetadata(t, r, {
              startedAtMs: n
            });
          this.rememberLatestToolCall(t, s), await this.interactionProvider.sendUpdate(e, $.partialToolCall(t, s, this.invocationId));
        }
        async recordPendingToolCall(e, t, r) {
          const n = this.getOrCreateToolCallStartedAtMs(t, r.startedAtMs),
            s = ZF(this.withToolCallMetadata(t, r, {
              startedAtMs: n
            }), Vc.Y.UNSPECIFIED);
          void 0 === this.toolCallRecorder.recordPendingToolCall ? await this.upsertRecordedToolCall(e, t, s) : await this.toolCallRecorder.recordPendingToolCall(e, s, t);
        }
        async emitToolCallDelta(e, t, r) {
          this.applyDeltaToLatestToolCall(t, r);
          const n = this.getOrCreateToolCallStartedAtMs(t, void 0);
          await this.interactionProvider.sendUpdate(e, $.toolCallDelta(t, r, this.invocationId, BigInt(n)));
        }
        async emitToolCallError(e, t, r) {
          const n = this.shouldPreserveArgsOnErrorCallIds.has(t) ? this.applyArgsFromLatestToolCall(t, r) : r,
            s = this.getOrCreateToolCallStartedAtMs(t, n.startedAtMs),
            o = this.withToolCallMetadata(t, n, {
              startedAtMs: s,
              completedAtMs: Date.now()
            });
          this.toolCallStartedAtMsByCallId.delete(t), this.latestToolCallsById.delete(t), this.shouldPreserveArgsOnErrorCallIds.delete(t), await this.interactionProvider.sendUpdate(e, $.toolCallCompleted(t, o, this.invocationId));
          const i = ZF(o, Vc.Y.UNSPECIFIED);
          "askQuestionToolCall" === o.tool.case || "mcpAuthToolCall" === o.tool.case ? await this.upsertRecordedToolCall(e, t, i) : this.toolCallRecorder.recordToolCall(i, t);
        }
        async recordToolCallResult(e, t, r, n) {
          let s = 0;
          for (const r of t.content) "text" === r.type && (s += r.text.length, await this.emitTokenDeltaFromChars(e, r.text));
          if (s > 0) {
            const t = Math.floor(s / 4);
            TW.histogram(e, t, {
              tool_name: r
            }), CW.histogram(e, t, {
              tool_name: r,
              success: void 0 === n ? "true" : "false"
            });
          }
        }
        async sendHeartbeat(e) {
          await this.interactionProvider.sendUpdate(e, $.heartbeat());
        }
        async executeToolCall(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            if (e.get(_W)) throw new rW({
              intentional: !0,
              reason: "tool execution disabled for this run"
            });
            const a = wW(i, (0, Ju.VI)(e.withName("executeToolCall")), !1).ctx,
              c = this.getOrCreateToolCallStartedAtMs(r, t.startedAtMs),
              l = Date.now();
            {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const n = wW(e, (0, Ju.VI)(a.withName("executeToolCall.sendStartUpdate")), !1),
                  s = this.withToolCallMetadata(r, t, {
                    startedAtMs: c
                  });
                this.rememberLatestToolCall(r, s), await this.interactionProvider.sendUpdate(n.ctx, $.toolCallStarted(r, s, this.invocationId));
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                vW(e);
              }
            }
            const u = Date.now() - l;
            u > 1e3 && bW.warn(a, "nal.await_stall.start_send_slow", {
              callId: r,
              toolName: t.tool?.case ?? "unknown",
              startSendMs: u
            });
            const d = Date.now();
            let p;
            const m = this.getAbortSignal(a),
              h = Promise.withResolvers();
            if (m.aborted) throw new rW();
            m.addEventListener("abort", () => {
              h.reject(new rW());
            }, {
              once: !0
            }), n(a).then(e => {
              p = e;
              const t = s(e);
              o && o.length > 0 && t.hookAdditionalContexts.push(...o), h.resolve(t);
            }).catch(e => {
              h.reject(e);
            });
            const f = this.withToolCallMetadata(r, await h.promise, {
              startedAtMs: c,
              completedAtMs: Date.now()
            });
            this.toolCallStartedAtMsByCallId.delete(r), this.rememberLatestToolCall(r, f);
            const g = Date.now() - d,
              y = t.tool?.case ?? "unknown",
              w = {
                tool_name: y,
                harness_tool_name: a.get(Zu) ?? "unknown"
              };
            EW.histogram(a, g, w), IW.increment(a, 1, w);
            const v = Date.now();
            {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const t = wW(e, (0, Ju.VI)(a.withName("executeToolCall.sendCompletionUpdate")), !1);
                await this.interactionProvider.sendUpdate(t.ctx, $.toolCallCompleted(r, f, this.invocationId));
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                vW(e);
              }
            }
            const _ = Date.now() - v;
            _ > 1e3 && bW.warn(a, "nal.await_stall.completion_send_slow", {
              callId: r,
              toolName: y,
              toolExecutionMs: g,
              completionSendMs: _
            });
            const b = ZF(f, Vc.Y.UNSPECIFIED);
            return "askQuestionToolCall" === f.tool.case || "mcpAuthToolCall" === f.tool.case ? await this.upsertRecordedToolCall(a, r, b) : this.toolCallRecorder.recordToolCall(b, r), this.latestToolCallsById.delete(r), this.shouldPreserveArgsOnErrorCallIds.delete(r), p;
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            vW(i);
          }
        }
        async query(e, t) {
          return this.interactionProvider.query(e, t);
        }
      }
      var MW = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        JW = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const OW = (0, pe.h)("@anysphere/agent"),
        BW = (0, te.v5)("self_summary.input_token", {
          description: "Input tokens consumed during self-summarization",
          labelNames: ["membershiptype"]
        }),
        DW = (0, te.v5)("self_summary.output_token", {
          description: "Output tokens generated during self-summarization",
          labelNames: ["membershiptype"]
        }),
        qW = (0, te.v5)("self_summary.cache_read_token", {
          description: "Cache read tokens during self-summarization",
          labelNames: ["membershiptype"]
        }),
        NW = (0, te.v5)("self_summary.cache_write_token", {
          description: "Cache write tokens during self-summarization",
          labelNames: ["membershiptype"]
        }),
        FW = (0, te.v5)("self_summary.time_taken_ms", {
          description: "Time taken for self-summarization in milliseconds",
          labelNames: ["membershiptype"]
        }),
        UW = (0, te.Pu)("self_summary.status", {
          description: "Count of self-summary attempts and their outcomes",
          labelNames: ["outcome", "errorKind", "membershiptype", "maxmode"]
        }),
        LW = (0, te.Pu)("self_summary.try.attempts", {
          description: "Per-try self-summary attempts within the retry loop",
          labelNames: ["membershiptype"]
        }),
        $W = (0, te.Pu)("self_summary.try.success", {
          description: "Per-try successful self-summary attempts",
          labelNames: ["membershiptype"]
        }),
        jW = (0, te.Pu)("self_summary.try.failures", {
          description: "Per-try failed self-summary attempts",
          labelNames: ["errorKind", "membershiptype"]
        }),
        GW = (0, te.Pu)("self_summary.retries", {
          description: "Total retries (attempts beyond the first) that actually executed",
          labelNames: ["errorKind", "membershiptype"]
        }),
        zW = (0, te.Pu)("self_summary.unexpected_tool_calls", {
          description: "Count of unexpected tool calls detected in self-summary response",
          labelNames: ["membershiptype"]
        });
      async function WW(e, t, r, n, s, o, i) {
        const a = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const c = MW(a, (0, Ju.VI)(e.withName("executeSelfSummaryStream")), !1).ctx,
            l = id(c),
            u = {
              recordToolCall: () => {}
            },
            d = new RW(yG(n, r.getPrivacyMode()), u, l),
            p = t.executeToolStream(c, r, d, s, o, async () => {}, i ?? Az(s));
          p.extendedUsage.catch(e => {
            OW.error(c, "[self-summary] Error getting extended usage", e, {
              summarization: {
                invocationId: l
              }
            });
          }), p.usage.catch(e => {
            OW.error(c, "[self-summary] Error getting usage", e, {
              summarization: {
                invocationId: l
              }
            });
          }), p.providerMetadata.catch(e => {
            OW.error(c, "[self-summary] Error getting provider metadata", e, {
              summarization: {
                invocationId: l
              }
            });
          }), p.invocationId.catch(e => {
            OW.error(c, "[self-summary] Error getting invocation id", e, {
              summarization: {
                invocationId: l
              }
            });
          }), p.response.catch(e => {
            OW.error(c, "[self-summary] Error getting response", e, {
              summarization: {
                invocationId: l
              }
            });
          });
          for await (const e of p.fullStream);
          const m = await p.response,
            h = await p.extendedUsage,
            f = qd(c);
          if (BW.histogram(c, h.inputTokens, f), DW.histogram(c, h.outputTokens, f), qW.histogram(c, h.cacheReadTokens, f), NW.histogram(c, h.cacheWriteTokens, f), m.error) throw m.error;
          r.addTurnUsage({
            inputTokens: h.inputTokens,
            outputTokens: h.outputTokens,
            cacheReadTokens: h.cacheReadTokens,
            cacheWriteTokens: h.cacheWriteTokens,
            reasoningTokens: h.reasoningTokens
          });
          let g = !1;
          for (const e of m.messages) {
            "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type) && (g = !0, zW.increment(c, 1, f));
          }
          g && OW.error(c, "[self-summary] unexpected tool calls detected in summarization response", {
            summarization: {
              invocationId: l
            }
          }), m.messages.length > 1 && OW.info(c, "[self-summary] self summary response stream contained more than one message", {
            summarization: {
              messageCount: m.messages.length,
              invocationId: l
            }
          });
          const y = m.messages.at(-1);
          if ("assistant" !== y?.role) throw new cl();
          return {
            assistantMessage: y,
            textContent: Qp(Ot(y, r.getPrivacyMode())).unwrap(Xe.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: h.inputTokens,
            outputTokens: h.outputTokens,
            cacheReadTokens: h.cacheReadTokens,
            cacheWriteTokens: h.cacheWriteTokens
          };
        } catch (e) {
          a.error = e, a.hasError = !0;
        } finally {
          JW(a);
        }
      }
      function HW(e) {
        const t = e.slice(),
          r = t.at(-1);
        return void 0 === r || "tool" === r.role || "string" != typeof r.content ? e : (t[t.length - 1] = {
          ...r,
          content: `${r.content}${Kl}`
        }, t);
      }
      function KW(e, t) {
        if (e.length <= t + 1) return e;
        const r = e.slice(0, t),
          n = e.at(-1),
          s = e.slice(t, -1);
        if (void 0 === n || 0 === s.length) return e;
        const o = s.filter(e => "tool" === e.role).length;
        if (o > 0 && o / s.length >= .25) {
          const e = s.filter(e => "tool" !== e.role && !(e => "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type))(e));
          return [...r, ...e, n];
        }
        if (1 === s.length) {
          const t = s[0];
          if ("tool" === t.role || "string" != typeof t.content || t.content.length < 2) return e;
          const o = t.content.slice(Math.floor(t.content.length / 2));
          return [...r, {
            ...t,
            content: o
          }, n];
        }
        let i = Math.floor(s.length / 2);
        for (; i < s.length && "tool" === s[i]?.role;) i++;
        const a = s.slice(i);
        return [...r, ...a, n];
      }
      async function VW(e, t, r, n, s, o, i, a) {
        const c = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const l = MW(c, (0, Ju.VI)(e.withName("executeSelfSummaryWithRetry")), !1).ctx,
            u = qd(l),
            d = function (e) {
              return !0 === e.get($d);
            }(l) ? "true" : "false";
          let p,
            m = s,
            h = !1;
          for (let e = 1; e <= 3; e++) {
            OW.info(l, "[self-summary] attempt started", {
              summarization: {
                attempt: e,
                maxRetries: 3,
                inputMessageCount: m.length,
                requestShorterOutput: h
              }
            }), LW.increment(l, 1, u);
            try {
              const s = t.getExecutor();
              s.appendMessages(m);
              const c = await WW(l, s, r, n, o, i, a.descriptionProps);
              if (c.textContent.trim().length > 0) return OW.info(l, "[self-summary] attempt succeeded", {
                summarization: {
                  attempt: e,
                  contentLength: c.textContent.length
                }
              }), $W.increment(l, 1, u), UW.increment(l, 1, {
                outcome: "success",
                errorKind: "Ok",
                ...u,
                maxmode: d
              }), c;
              const h = e < 3;
              if (p = "EmptyContent", jW.increment(l, 1, {
                errorKind: "EmptyContent",
                ...u
              }), OW.warn(l, "[self-summary] empty content received", {
                summarization: {
                  attempt: e,
                  maxRetries: 3,
                  willRetry: h
                }
              }), !h) break;
              GW.increment(l, 1, {
                errorKind: "EmptyContent",
                ...u
              });
            } catch (t) {
              const r = a.enableRetryNoSummaryResponse ?? !1,
                n = a.enableReduceInputsRetry ?? !0,
                s = a.enableRetryUncategorizedErrors ?? !0,
                o = kl(t, {
                  transientRetryDelayMs: 2e3,
                  enableRetryNoSummaryResponse: r,
                  enableReduceInputsRetry: n,
                  enableRetryUncategorizedErrors: s
                }),
                i = o.shouldRetry && e < 3;
              if (p = o.errorType, jW.increment(l, 1, {
                errorKind: o.errorType,
                ...u
              }), OW.error(l, "[self-summary] attempt failed with error", t, {
                summarization: {
                  attempt: e,
                  maxRetries: 3,
                  errorType: o.errorType,
                  willRetry: i,
                  retryDelayMs: o.retryDelayMs,
                  requestShorterOutput: o.requestShorterOutput,
                  reduceInputs: o.reduceInputs,
                  options: {
                    enableReduceInputsRetry: n,
                    enableRetryNoSummaryResponse: r,
                    enableRetryUncategorizedErrors: s
                  }
                }
              }), !i) throw UW.increment(l, 1, {
                outcome: "failed",
                errorKind: o.errorType,
                ...u,
                maxmode: d
              }), t;
              if (GW.increment(l, 1, {
                errorKind: o.errorType,
                ...u
              }), o.requestShorterOutput && !h && (m = HW(m), h = !0, OW.info(l, "[self-summary] retrying with shorter-output instruction", {
                summarization: {
                  attempt: e,
                  nextAttempt: e + 1
                }
              })), o.reduceInputs) {
                const t = KW(m, a.preservedPrefixMessageCount);
                OW.info(l, "[self-summary] retrying with reduced inputs", {
                  summarization: {
                    attempt: e,
                    previousInputMessageCount: m.length,
                    nextInputMessageCount: t.length
                  }
                }), m = t;
              }
              o.retryDelayMs > 0 && (OW.info(l, "[self-summary] retrying after delay", {
                summarization: {
                  attempt: e,
                  retryDelayMs: o.retryDelayMs
                }
              }), await (0, Ec.cb)(o.retryDelayMs));
            }
          }
          throw OW.error(l, "[self-summary] all retries exhausted", {
            summarization: {
              maxRetries: 3
            }
          }), UW.increment(l, 1, {
            outcome: "failed",
            errorKind: p ?? "EmptyContent",
            ...u,
            maxmode: d
          }), new Error("[self-summary] all retries exhausted without valid content");
        } catch (e) {
          c.error = e, c.hasError = !0;
        } finally {
          JW(c);
        }
      }
      function YW(e, t, r) {
        if (void 0 === r || !r.triggerReasons.includes(t.triggerReason)) return [];
        const n = em(e);
        return -1 === n ? [] : function (e, t) {
          if (t.maxCalls <= 0) return [];
          const r = new Map();
          for (const t of e) if ("tool" === t.role) for (const e of t.content) r.has(e.toolCallId) || r.set(e.toolCallId, {
            part: e,
            message: t
          });
          const n = [];
          let s = t.maxCalls;
          for (let o = e.length - 1; o >= 0 && s > 0; o--) {
            const i = e[o];
            if ("assistant" !== i.role || !Array.isArray(i.content)) continue;
            const a = i.content.filter(e => "tool-call" === e.type && r.has(e.toolCallId) && t.isDeliveryToolCall(Mu(e)));
            if (0 === a.length) continue;
            const c = a.slice(-s);
            s -= c.length;
            const l = c.map(e => r.get(e.toolCallId)),
              u = {
                _privacyMode: i._privacyMode,
                role: "assistant",
                content: c,
                ...(void 0 === i.id ? {} : {
                  id: i.id
                })
              },
              d = {
                _privacyMode: l[0].message._privacyMode,
                role: "tool",
                content: l.map(e => e.part)
              };
            n.unshift(u, d);
          }
          return n;
        }(e.slice(n + 1), r);
      }