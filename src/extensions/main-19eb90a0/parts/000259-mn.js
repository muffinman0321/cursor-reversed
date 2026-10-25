class mn {
        constructor(e, t, r, n, s, o = !1, i) {
          this.interactionProvider = e, this.toolCallRecorder = t, this.invocationId = r, this.overrideSignal = n, this.thinkingStyle = s, this.onThinkingCompleted = i, this.latestToolCallsById = new Map(), this.shouldPreserveArgsOnErrorCallIds = new Set(), this.toolCallStartedAtMsByCallId = new Map(), this.leftoverTokenCharCount = 0, this.singleMessageLoopPolicy = function (e) {
            if (void 0 !== e && !1 !== e) return !0 === e ? {
              responseAction: "retry_once"
            } : e;
          }(o);
        }
        async sendToolRequestsListed(e, t) {
          await this.interactionProvider.sendUpdate(e, s.L.toolRequestsListed(t));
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
            return void 0 === e ? t : pn(t, e);
          }
          const n = dn(r);
          if (void 0 === n) return t;
          return "createAgentToolCall" === t.tool.case || "sendToAgentToolCall" === t.tool.case || void 0 === dn(t) ? pn(t, n) : t;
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
          n.args ??= new Ve.g$(), n.args.streamContent = (n.args.streamContent ?? "") + t.delta.value.streamContentDelta;
        }
        withToolCallMetadata(e, t, r) {
          const n = void 0 !== r?.startedAtMs ? BigInt(r.startedAtMs) : void 0,
            s = void 0 !== r?.completedAtMs ? BigInt(r.completedAtMs) : void 0;
          if (!(t.toolCallId !== e || void 0 !== n && t.startedAtMs !== n || void 0 !== s && t.completedAtMs !== s)) return t;
          const o = function (e) {
            const t = sn(e),
              r = t?.structuredContent;
            if (void 0 === t || void 0 === r) return e.clone();
            t.structuredContent = void 0;
            try {
              const t = e.clone(),
                n = sn(t);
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
          this.leftoverTokenCharCount = r % 4, n > 0 && (await this.interactionProvider.sendUpdate(e, s.L.tokenDelta(n)));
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
            i = "",
            a = !1,
            c = "",
            u = !1;
          const d = this.singleMessageLoopPolicy,
            p = Qr(e),
            m = void 0 !== d ? new qe() : null,
            h = void 0 !== d ? new qe() : null,
            f = d?.isOutboundMessageTool,
            g = new Map(),
            y = new Map(),
            w = (t, r, n) => {
              if (void 0 === f || !f(r)) return;
              let s = y.get(t);
              void 0 === s && (s = {
                args: new Xe(),
                detector: new qe()
              }, y.set(t, s));
              const o = s.args.push(n);
              if (0 === o.length) return;
              const i = De({
                ctx: e,
                newText: o,
                detector: s.detector,
                caller: p,
                reporting: d?.reporting
              });
              if (i.loopDetected && "retry_once" === d?.responseAction) throw new be({
                loopType: "singleMessage",
                loopKind: i.loopKind ?? "single_message_multi_line",
                repetitions: i.repetitions ?? 0,
                period: i.period,
                evidenceFingerprint: i.evidenceFingerprint
              });
            },
            v = async () => {
              if (!a || void 0 === n) return;
              a = !1;
              const t = BigInt(n),
                s = BigInt(Date.now());
              n = void 0, void 0 === r.completeOpenMessageStep ? await r.recordText(e, "", t, s) : r.completeOpenMessageStep(s);
            },
            _ = async () => {
              if (!u || void 0 === o) return;
              u = !1, null !== h && De({
                ctx: e,
                newText: "\n",
                detector: h,
                caller: p,
                channel: "reasoning",
                reporting: d?.reporting
              });
              const t = Date.now(),
                n = Math.max(1, t - o),
                i = BigInt(o);
              await this.interactionProvider.sendUpdate(e, s.L.thinkingCompleted(n, i)), await r.recordThinking(e, "", n, i, BigInt(t)), o = void 0;
              const a = c;
              c = "", this.onThinkingCompleted?.(e, {
                text: a,
                durationMs: n
              }).catch(t => {
                rn.warn(e, "afterAgentThought hook callback failed", {
                  error: t instanceof Error ? t.message : String(t)
                });
              });
            };
          try {
            for await (const l of t) if ("reasoning-signature" !== l.type) {
              if (u && !on.includes(l.type) && (await _()), a && "text-delta" !== l.type && (await v()), "text-delta" === l.type) {
                a && void 0 !== n || (n = Date.now(), a = !0);
                const t = BigInt(n);
                if (i += l.textDelta, null !== m) {
                  const t = De({
                    ctx: e,
                    newText: l.textDelta,
                    detector: m,
                    caller: p,
                    reporting: d?.reporting
                  });
                  if (t.loopDetected && "retry_once" === d?.responseAction) throw new be({
                    loopType: "singleMessage",
                    loopKind: t.loopKind ?? "single_message_multi_line",
                    repetitions: t.repetitions ?? 0,
                    period: t.period,
                    evidenceFingerprint: t.evidenceFingerprint
                  });
                }
                await this.interactionProvider.sendUpdate(e, s.L.textDelta(l.textDelta, t)), await this.emitTokenDeltaFromChars(e, l.textDelta), await r.recordText(e, l.textDelta, t);
              } else if (on.includes(l.type)) {
                let t = o;
                u && void 0 !== t || (t = Date.now(), o = t, u = !0);
                const n = BigInt(t);
                let i = "";
                "reasoning" === l.type && (i = l.textDelta), c += i;
                const a = "reasoning" === l.type && !0 === l.providerOptions?.cursor?.isAlreadySummarizedThinking;
                if (null !== h && i.length > 0 && !a) {
                  const t = De({
                    ctx: e,
                    newText: i,
                    detector: h,
                    caller: p,
                    channel: "reasoning",
                    reporting: d?.reporting
                  });
                  if (t.loopDetected && "single_message_reasoning_single_line" === t.loopKind && "retry_once" === d?.responseAction) throw new be({
                    loopType: "singleMessage",
                    loopKind: t.loopKind,
                    repetitions: t.repetitions ?? 0,
                    period: t.period,
                    evidenceFingerprint: t.evidenceFingerprint
                  });
                }
                await this.interactionProvider.sendUpdate(e, s.L.thinkingDelta(i, this.thinkingStyle, n)), await this.emitTokenDeltaFromChars(e, i), await r.recordThinking(e, i, void 0, n);
              } else "tool-call-streaming-start" === l.type ? g.set(l.toolCallId, l.toolName) : "tool-call-delta" === l.type && (w(l.toolCallId, l.toolName || (g.get(l.toolCallId) ?? ""), l.argsTextDelta), await this.emitTokenDeltaFromChars(e, l.argsTextDelta));
            } else await v(), c.length > 0 && (await _());
          } catch (t) {
            if (t instanceof be && "singleMessage" === t.loopType) throw t;
            if (t instanceof l.R1) return void rn.warn(e, "InputTokenLimitError will trigger blocking summarization", {
              error: t
            });
            const r = e.reason;
            if (e.canceled && (0, Ke.Sc)(e.reason) ? rn.info(e, "consumeStream aborted (intentional cancellation)", {
              error: t,
              intentionalAbort: !0,
              abortReason: r?.reason
            }) : !function (e) {
              return e instanceof B.T ? (e.code === M.C.Aborted || e.code === M.C.Canceled) && e.rawMessage === nn : e instanceof Error && ("UserAbortedError" === e.name || e.message === nn);
            }(t) ? e.canceled ? rn.warn(e, "consumeStream aborted", {
              error: t,
              intentionalAbort: !1,
              abortReason: r?.reason
            }) : rn.error(e, "Error in consumeStream", t) : rn.info(e, "consumeStream aborted (user abort)", {
              error: t,
              intentionalAbort: !0,
              abortReason: "user_abort_error"
            }), this.isConsumerSideError(t)) throw t;
          } finally {
            await _(), await v(), r.completeOpenMessageStep?.(BigInt(Date.now()));
          }
        }
        async emitPartialToolCall(e, t, r) {
          const n = this.getOrCreateToolCallStartedAtMs(t, r.startedAtMs),
            o = this.withToolCallMetadata(t, r, {
              startedAtMs: n
            });
          this.rememberLatestToolCall(t, o), await this.interactionProvider.sendUpdate(e, s.L.partialToolCall(t, o, this.invocationId));
        }
        async recordPendingToolCall(e, t, r) {
          const n = this.getOrCreateToolCallStartedAtMs(t, r.startedAtMs),
            s = this.withToolCallMetadata(t, r, {
              startedAtMs: n
            }),
            o = (0, Ze.sO1)(s, Ye.Y.UNSPECIFIED);
          void 0 === this.toolCallRecorder.recordPendingToolCall ? await this.upsertRecordedToolCall(e, t, o) : await this.toolCallRecorder.recordPendingToolCall(e, o, t);
        }
        async emitToolCallDelta(e, t, r) {
          this.applyDeltaToLatestToolCall(t, r);
          const n = this.getOrCreateToolCallStartedAtMs(t, void 0);
          await this.interactionProvider.sendUpdate(e, s.L.toolCallDelta(t, r, this.invocationId, BigInt(n)));
        }
        async emitToolCallError(e, t, r) {
          const n = this.shouldPreserveArgsOnErrorCallIds.has(t) ? this.applyArgsFromLatestToolCall(t, r) : r,
            o = this.getOrCreateToolCallStartedAtMs(t, n.startedAtMs),
            i = this.withToolCallMetadata(t, n, {
              startedAtMs: o,
              completedAtMs: Date.now()
            });
          this.toolCallStartedAtMsByCallId.delete(t), this.latestToolCallsById.delete(t), this.shouldPreserveArgsOnErrorCallIds.delete(t), await this.interactionProvider.sendUpdate(e, s.L.toolCallCompleted(t, i, this.invocationId));
          const a = (0, Ze.sO1)(i, Ye.Y.UNSPECIFIED);
          "askQuestionToolCall" === i.tool.case || "mcpAuthToolCall" === i.tool.case ? await this.upsertRecordedToolCall(e, t, a) : this.toolCallRecorder.recordToolCall(a, t);
        }
        async recordToolCallResult(e, t, r, n) {
          let s = 0;
          for (const r of t.content) "text" === r.type && (s += r.text.length, await this.emitTokenDeltaFromChars(e, r.text));
          if (s > 0) {
            const t = Math.floor(s / 4);
            ln.histogram(e, t, {
              tool_name: r
            }), un.histogram(e, t, {
              tool_name: r,
              success: void 0 === n ? "true" : "false"
            });
          }
        }
        async sendHeartbeat(e) {
          await this.interactionProvider.sendUpdate(e, s.L.heartbeat());
        }
        async executeToolCall(e, t, r, n, o, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            if (e.get(tn)) throw new Dr({
              intentional: !0,
              reason: "tool execution disabled for this run"
            });
            const c = Xr(a, (0, d.VI)(e.withName("executeToolCall")), !1).ctx,
              l = this.getOrCreateToolCallStartedAtMs(r, t.startedAtMs),
              u = Date.now();
            {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const n = Xr(e, (0, d.VI)(c.withName("executeToolCall.sendStartUpdate")), !1),
                  o = this.withToolCallMetadata(r, t, {
                    startedAtMs: l
                  });
                this.rememberLatestToolCall(r, o), await this.interactionProvider.sendUpdate(n.ctx, s.L.toolCallStarted(r, o, this.invocationId));
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                en(e);
              }
            }
            const p = Date.now() - u;
            p > 1e3 && rn.warn(c, "nal.await_stall.start_send_slow", {
              callId: r,
              toolName: t.tool?.case ?? "unknown",
              startSendMs: p
            });
            const m = Date.now();
            let h;
            const f = this.getAbortSignal(c),
              g = Promise.withResolvers();
            if (f.aborted) throw new Dr();
            f.addEventListener("abort", () => {
              g.reject(new Dr());
            }, {
              once: !0
            }), n(c).then(e => {
              h = e;
              const t = o(e);
              i && i.length > 0 && t.hookAdditionalContexts.push(...i), g.resolve(t);
            }).catch(e => {
              g.reject(e);
            });
            const y = this.withToolCallMetadata(r, await g.promise, {
              startedAtMs: l,
              completedAtMs: Date.now()
            });
            this.toolCallStartedAtMsByCallId.delete(r), this.rememberLatestToolCall(r, y);
            const w = Date.now() - m,
              v = t.tool?.case ?? "unknown",
              _ = {
                tool_name: v,
                harness_tool_name: c.get(q) ?? "unknown"
              };
            an.histogram(c, w, _), cn.increment(c, 1, _);
            const b = Date.now();
            {
              const e = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const t = Xr(e, (0, d.VI)(c.withName("executeToolCall.sendCompletionUpdate")), !1);
                await this.interactionProvider.sendUpdate(t.ctx, s.L.toolCallCompleted(r, y, this.invocationId));
              } catch (t) {
                e.error = t, e.hasError = !0;
              } finally {
                en(e);
              }
            }
            const S = Date.now() - b;
            S > 1e3 && rn.warn(c, "nal.await_stall.completion_send_slow", {
              callId: r,
              toolName: v,
              toolExecutionMs: w,
              completionSendMs: S
            });
            const k = (0, Ze.sO1)(y, Ye.Y.UNSPECIFIED);
            return "askQuestionToolCall" === y.tool.case || "mcpAuthToolCall" === y.tool.case ? await this.upsertRecordedToolCall(c, r, k) : this.toolCallRecorder.recordToolCall(k, r), this.latestToolCallsById.delete(r), this.shouldPreserveArgsOnErrorCallIds.delete(r), h;
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            en(a);
          }
        }
        async query(e, t) {
          return this.interactionProvider.query(e, t);
        }
      }
      var hn = r(28117),
        fn = function (e, t, r) {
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
        gn = function (e) {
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
      const yn = (0, u.h)("@anysphere/agent"),
        wn = (0, p.v5)("self_summary.input_token", {
          description: "Input tokens consumed during self-summarization",
          labelNames: ["membershiptype"]
        }),
        vn = (0, p.v5)("self_summary.output_token", {
          description: "Output tokens generated during self-summarization",
          labelNames: ["membershiptype"]
        }),
        _n = (0, p.v5)("self_summary.cache_read_token", {
          description: "Cache read tokens during self-summarization",
          labelNames: ["membershiptype"]
        }),
        bn = (0, p.v5)("self_summary.cache_write_token", {
          description: "Cache write tokens during self-summarization",
          labelNames: ["membershiptype"]
        }),
        Sn = (0, p.v5)("self_summary.time_taken_ms", {
          description: "Time taken for self-summarization in milliseconds",
          labelNames: ["membershiptype"]
        }),
        kn = (0, p.Pu)("self_summary.status", {
          description: "Count of self-summary attempts and their outcomes",
          labelNames: ["outcome", "errorKind", "membershiptype", "maxmode"]
        }),
        In = (0, p.Pu)("self_summary.try.attempts", {
          description: "Per-try self-summary attempts within the retry loop",
          labelNames: ["membershiptype"]
        }),
        xn = (0, p.Pu)("self_summary.try.success", {
          description: "Per-try successful self-summary attempts",
          labelNames: ["membershiptype"]
        }),
        En = (0, p.Pu)("self_summary.try.failures", {
          description: "Per-try failed self-summary attempts",
          labelNames: ["errorKind", "membershiptype"]
        }),
        Cn = (0, p.Pu)("self_summary.retries", {
          description: "Total retries (attempts beyond the first) that actually executed",
          labelNames: ["errorKind", "membershiptype"]
        }),
        Tn = (0, p.Pu)("self_summary.unexpected_tool_calls", {
          description: "Count of unexpected tool calls detected in self-summary response",
          labelNames: ["membershiptype"]
        });
      async function Pn(e, t, r, n, s, o, i) {
        const a = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const l = fn(a, (0, d.VI)(e.withName("executeSelfSummaryStream")), !1).ctx,
            u = (0, hn.uw)(l),
            p = {
              recordToolCall: () => {}
            },
            m = new mn((0, We.F)(n, r.getPrivacyMode()), p, u),
            h = t.executeToolStream(l, r, m, s, o, async () => {}, i ?? dr(s));
          h.extendedUsage.catch(e => {
            yn.error(l, "[self-summary] Error getting extended usage", e, {
              summarization: {
                invocationId: u
              }
            });
          }), h.usage.catch(e => {
            yn.error(l, "[self-summary] Error getting usage", e, {
              summarization: {
                invocationId: u
              }
            });
          }), h.providerMetadata.catch(e => {
            yn.error(l, "[self-summary] Error getting provider metadata", e, {
              summarization: {
                invocationId: u
              }
            });
          }), h.invocationId.catch(e => {
            yn.error(l, "[self-summary] Error getting invocation id", e, {
              summarization: {
                invocationId: u
              }
            });
          }), h.response.catch(e => {
            yn.error(l, "[self-summary] Error getting response", e, {
              summarization: {
                invocationId: u
              }
            });
          });
          for await (const e of h.fullStream);
          const f = await h.response,
            y = await h.extendedUsage,
            w = (0, O.b9)(l);
          if (wn.histogram(l, y.inputTokens, w), vn.histogram(l, y.outputTokens, w), _n.histogram(l, y.cacheReadTokens, w), bn.histogram(l, y.cacheWriteTokens, w), f.error) throw f.error;
          r.addTurnUsage({
            inputTokens: y.inputTokens,
            outputTokens: y.outputTokens,
            cacheReadTokens: y.cacheReadTokens,
            cacheWriteTokens: y.cacheWriteTokens,
            reasoningTokens: y.reasoningTokens
          });
          let v = !1;
          for (const e of f.messages) {
            "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type) && (v = !0, Tn.increment(l, 1, w));
          }
          v && yn.error(l, "[self-summary] unexpected tool calls detected in summarization response", {
            summarization: {
              invocationId: u
            }
          }), f.messages.length > 1 && yn.info(l, "[self-summary] self summary response stream contained more than one message", {
            summarization: {
              messageCount: f.messages.length,
              invocationId: u
            }
          });
          const _ = f.messages.at(-1);
          if ("assistant" !== _?.role) throw new c.to();
          return {
            assistantMessage: _,
            textContent: je((0, g.uT)(_, r.getPrivacyMode())).unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: y.inputTokens,
            outputTokens: y.outputTokens,
            cacheReadTokens: y.cacheReadTokens,
            cacheWriteTokens: y.cacheWriteTokens
          };
        } catch (e) {
          a.error = e, a.hasError = !0;
        } finally {
          gn(a);
        }
      }
      function An(e) {
        const t = e.slice(),
          r = t.at(-1);
        return void 0 === r || "tool" === r.role || "string" != typeof r.content ? e : (t[t.length - 1] = {
          ...r,
          content: `${r.content}${c.YU}`
        }, t);
      }
      function Jn(e, t) {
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
      async function Rn(e, t, r, n, s, o, i, a) {
        const l = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const u = fn(l, (0, d.VI)(e.withName("executeSelfSummaryWithRetry")), !1).ctx,
            p = (0, O.b9)(u),
            h = (0, O.$6)(u) ? "true" : "false";
          let f,
            g = s,
            y = !1;
          for (let e = 1; e <= 3; e++) {
            yn.info(u, "[self-summary] attempt started", {
              summarization: {
                attempt: e,
                maxRetries: 3,
                inputMessageCount: g.length,
                requestShorterOutput: y
              }
            }), In.increment(u, 1, p);
            try {
              const s = t.getExecutor();
              s.appendMessages(g);
              const c = await Pn(u, s, r, n, o, i, a.descriptionProps);
              if (c.textContent.trim().length > 0) return yn.info(u, "[self-summary] attempt succeeded", {
                summarization: {
                  attempt: e,
                  contentLength: c.textContent.length
                }
              }), xn.increment(u, 1, p), kn.increment(u, 1, {
                outcome: "success",
                errorKind: "Ok",
                ...p,
                maxmode: h
              }), c;
              const l = e < 3;
              if (f = "EmptyContent", En.increment(u, 1, {
                errorKind: "EmptyContent",
                ...p
              }), yn.warn(u, "[self-summary] empty content received", {
                summarization: {
                  attempt: e,
                  maxRetries: 3,
                  willRetry: l
                }
              }), !l) break;
              Cn.increment(u, 1, {
                errorKind: "EmptyContent",
                ...p
              });
            } catch (t) {
              const r = a.enableRetryNoSummaryResponse ?? !1,
                n = a.enableReduceInputsRetry ?? !0,
                s = a.enableRetryUncategorizedErrors ?? !0,
                o = (0, c.iM)(t, {
                  transientRetryDelayMs: 2e3,
                  enableRetryNoSummaryResponse: r,
                  enableReduceInputsRetry: n,
                  enableRetryUncategorizedErrors: s
                }),
                i = o.shouldRetry && e < 3;
              if (f = o.errorType, En.increment(u, 1, {
                errorKind: o.errorType,
                ...p
              }), yn.error(u, "[self-summary] attempt failed with error", t, {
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
              }), !i) throw kn.increment(u, 1, {
                outcome: "failed",
                errorKind: o.errorType,
                ...p,
                maxmode: h
              }), t;
              if (Cn.increment(u, 1, {
                errorKind: o.errorType,
                ...p
              }), o.requestShorterOutput && !y && (g = An(g), y = !0, yn.info(u, "[self-summary] retrying with shorter-output instruction", {
                summarization: {
                  attempt: e,
                  nextAttempt: e + 1
                }
              })), o.reduceInputs) {
                const t = Jn(g, a.preservedPrefixMessageCount);
                yn.info(u, "[self-summary] retrying with reduced inputs", {
                  summarization: {
                    attempt: e,
                    previousInputMessageCount: g.length,
                    nextInputMessageCount: t.length
                  }
                }), g = t;
              }
              o.retryDelayMs > 0 && (yn.info(u, "[self-summary] retrying after delay", {
                summarization: {
                  attempt: e,
                  retryDelayMs: o.retryDelayMs
                }
              }), await (0, m.cb)(o.retryDelayMs));
            }
          }
          throw yn.error(u, "[self-summary] all retries exhausted", {
            summarization: {
              maxRetries: 3
            }
          }), kn.increment(u, 1, {
            outcome: "failed",
            errorKind: f ?? "EmptyContent",
            ...p,
            maxmode: h
          }), new Error("[self-summary] all retries exhausted without valid content");
        } catch (e) {
          l.error = e, l.hasError = !0;
        } finally {
          gn(l);
        }
      }
      function Bn(e, t, r) {
        if (void 0 === r || !r.triggerReasons.includes(t.triggerReason)) return [];
        const n = He(e);
        return -1 === n ? [] : (0, c.K0)(e.slice(n + 1), r);
      }