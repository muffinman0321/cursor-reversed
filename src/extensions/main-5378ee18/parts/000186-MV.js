function MV(e) {
        const t = e.slice(),
          r = t.at(-1);
        return void 0 === r || "tool" === r.role || "string" != typeof r.content ? e : (t[t.length - 1] = {
          ...r,
          content: `${r.content}${Cp}`
        }, t);
      }
      function RV(e, t) {
        if (e.length <= t + 1) return e;
        const r = e.slice(0, t),
          n = e.at(-1),
          o = e.slice(t, -1);
        if (void 0 === n || 0 === o.length) return e;
        const s = o.filter(e => "tool" === e.role).length;
        if (s > 0 && s / o.length >= .25) {
          const e = o.filter(e => "tool" !== e.role && !(e => "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type))(e));
          return [...r, ...e, n];
        }
        if (1 === o.length) {
          const t = o[0];
          if ("tool" === t.role || "string" != typeof t.content || t.content.length < 2) return e;
          const s = t.content.slice(Math.floor(t.content.length / 2));
          return [...r, {
            ...t,
            content: s
          }, n];
        }
        let i = Math.floor(o.length / 2);
        for (; i < o.length && "tool" === o[i]?.role;) i++;
        const a = o.slice(i);
        return [...r, ...a, n];
      }
      async function OV(e, t, r, n, o, s, i, a) {
        const l = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const c = gV(l, (0, ph.VI)(e.withName("executeSelfSummaryWithRetry")), !1).ctx,
            u = gm(c),
            d = function (e) {
              return !0 === e.get(_m);
            }(c) ? "true" : "false";
          let p,
            h = o,
            m = !1;
          for (let e = 1; e <= 3; e++) {
            vV.info(c, "[self-summary] attempt started", {
              summarization: {
                attempt: e,
                maxRetries: 3,
                inputMessageCount: h.length,
                requestShorterOutput: m
              }
            }), TV.increment(c, 1, u);
            try {
              const o = t.getExecutor();
              o.appendMessages(h);
              const l = await PV(c, o, r, n, s, i, a.descriptionProps);
              if (l.textContent.trim().length > 0) return vV.info(c, "[self-summary] attempt succeeded", {
                summarization: {
                  attempt: e,
                  contentLength: l.textContent.length
                }
              }), EV.increment(c, 1, u), kV.increment(c, 1, {
                outcome: "success",
                errorKind: "Ok",
                ...u,
                maxmode: d
              }), l;
              const m = e < 3;
              if (p = "EmptyContent", CV.increment(c, 1, {
                errorKind: "EmptyContent",
                ...u
              }), vV.warn(c, "[self-summary] empty content received", {
                summarization: {
                  attempt: e,
                  maxRetries: 3,
                  willRetry: m
                }
              }), !m) break;
              IV.increment(c, 1, {
                errorKind: "EmptyContent",
                ...u
              });
            } catch (t) {
              const r = a.enableRetryNoSummaryResponse ?? !1,
                n = a.enableReduceInputsRetry ?? !0,
                o = a.enableRetryUncategorizedErrors ?? !0,
                s = rp(t, {
                  transientRetryDelayMs: 2e3,
                  enableRetryNoSummaryResponse: r,
                  enableReduceInputsRetry: n,
                  enableRetryUncategorizedErrors: o
                }),
                i = s.shouldRetry && e < 3;
              if (p = s.errorType, CV.increment(c, 1, {
                errorKind: s.errorType,
                ...u
              }), vV.error(c, "[self-summary] attempt failed with error", t, {
                summarization: {
                  attempt: e,
                  maxRetries: 3,
                  errorType: s.errorType,
                  willRetry: i,
                  retryDelayMs: s.retryDelayMs,
                  requestShorterOutput: s.requestShorterOutput,
                  reduceInputs: s.reduceInputs,
                  options: {
                    enableReduceInputsRetry: n,
                    enableRetryNoSummaryResponse: r,
                    enableRetryUncategorizedErrors: o
                  }
                }
              }), !i) throw kV.increment(c, 1, {
                outcome: "failed",
                errorKind: s.errorType,
                ...u,
                maxmode: d
              }), t;
              if (IV.increment(c, 1, {
                errorKind: s.errorType,
                ...u
              }), s.requestShorterOutput && !m && (h = MV(h), m = !0, vV.info(c, "[self-summary] retrying with shorter-output instruction", {
                summarization: {
                  attempt: e,
                  nextAttempt: e + 1
                }
              })), s.reduceInputs) {
                const t = RV(h, a.preservedPrefixMessageCount);
                vV.info(c, "[self-summary] retrying with reduced inputs", {
                  summarization: {
                    attempt: e,
                    previousInputMessageCount: h.length,
                    nextInputMessageCount: t.length
                  }
                }), h = t;
              }
              s.retryDelayMs > 0 && (vV.info(c, "[self-summary] retrying after delay", {
                summarization: {
                  attempt: e,
                  retryDelayMs: s.retryDelayMs
                }
              }), await (0, au.cb)(s.retryDelayMs));
            }
          }
          throw vV.error(c, "[self-summary] all retries exhausted", {
            summarization: {
              maxRetries: 3
            }
          }), kV.increment(c, 1, {
            outcome: "failed",
            errorKind: p ?? "EmptyContent",
            ...u,
            maxmode: d
          }), new Error("[self-summary] all retries exhausted without valid content");
        } catch (e) {
          l.error = e, l.hasError = !0;
        } finally {
          yV(l);
        }
      }
      function DV(e, t, r) {
        if (void 0 === r || !r.triggerReasons.includes(t.triggerReason)) return [];
        const n = Lf(e);
        return -1 === n ? [] : function (e, t) {
          if (t.maxCalls <= 0) return [];
          const r = new Map();
          for (const t of e) if ("tool" === t.role) for (const e of t.content) r.has(e.toolCallId) || r.set(e.toolCallId, {
            part: e,
            message: t
          });
          const n = [];
          let o = t.maxCalls;
          for (let s = e.length - 1; s >= 0 && o > 0; s--) {
            const i = e[s];
            if ("assistant" !== i.role || !Array.isArray(i.content)) continue;
            const a = i.content.filter(e => "tool-call" === e.type && r.has(e.toolCallId) && t.isDeliveryToolCall(dh(e)));
            if (0 === a.length) continue;
            const l = a.slice(-o);
            o -= l.length;
            const c = l.map(e => r.get(e.toolCallId)),
              u = {
                _privacyMode: i._privacyMode,
                role: "assistant",
                content: l,
                ...(void 0 === i.id ? {} : {
                  id: i.id
                })
              },
              d = {
                _privacyMode: c[0].message._privacyMode,
                role: "tool",
                content: c.map(e => e.part)
              };
            n.unshift(u, d);
          }
          return n;
        }(e.slice(n + 1), r);
      }
      class NV {
        constructor(e, t, r, n, o, s, i, a, l, c) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = o, this.modelId = s, this.deliveryTail = c, this.retryOptions = i ?? {}, this.enableTranscriptEnrichment = a ?? !1, this.summarizationPrompt = wh(l);
        }
        getModelId() {
          return this.modelId;
        }
        getMetricsModelLabel() {
          return this.modelId;
        }
        partitionMessages(e, t) {
          if (e.length < 3) throw new Error(`Self-summary requires at least 3 messages, got ${e.length}`);
          const {
            systemMessage: r,
            userInfoMessage: n,
            messagesForSummarization: o
          } = gp(e);
          if (!r || "system" !== r.role) throw new Error("Expected system message in conversation");
          const s = e[Lf(e)],
            i = wp(o);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: o,
            preservedTailMessages: s ? [s] : [],
            trailingMessages: DV(e, t, this.deliveryTail),
            skillBlocks: i
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage,
            o = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: Sr(this.summarizationPrompt),
              providerOptions: Ip
            }],
            {
              assistantMessage: s
            } = await OV(e, this.promptSession, this.stateHandler, this.interactionListener, o.map(e => Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          return {
            text: Df(Or(s, this.stateHandler.getPrivacyMode())).unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = this.stateHandler.selfSummaryCount + 1,
            o = Ld("self-summary", r, {
              includeTranscript: this.enableTranscriptEnrichment
            }),
            s = `${$d("self-summary", o)}\n\nYour conversation was summarized due to context constraints. Here is the summary of the conversation so far:\n\n<summary_content>\n${e.text}\n</summary_content>${Bd("self-summary", o)}\n\nTotal summaries generated so far for this user query: ${n}\n\nIf the task is complete, respond to the user. Otherwise, continue working on the task.`;
          return {
            message: Or({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, (t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode()),
            summaryTextLength: s.length
          };
        }
        assembleFinalMessages(e, t) {
          if (!e.systemMessage) throw new Error("Expected system message in conversation");
          return [e.systemMessage, ...(e.userInfoMessage ? [e.userInfoMessage] : []), ...e.preservedTailMessages, t];
        }
        async summarize(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = gV(n, (0, ph.VI)(e.withName("SelfSummarizer.summarize")), !1).ctx,
              s = performance.now();
            vV.info(o, "[self-summary] SelfSummarizer.summarize starting", {
              summarization: {
                messageCount: t.length,
                modelId: this.modelId
              }
            });
            try {
              const e = await ap(this, o, t, r),
                n = br(e.rawSummary.text, Vt.CODE, "summary", this.stateHandler.getPrivacyMode());
              return vV.info(o, "[self-summary] SelfSummarizer.summarize completed", {
                summarization: {
                  summaryTextLength: e.rawSummary.text.length,
                  fullReplacementMessagesCount: e.fullReplacementMessages.length,
                  messagesActuallySummarizedCount: e.messagesActuallySummarized.length
                }
              }), {
                ...e,
                summary: {
                  summary: n
                },
                onPersisted: () => {
                  this.stateHandler.incrementSelfSummaryCount();
                }
              };
            } finally {
              xV.histogram(o, performance.now() - s, gm(o));
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            yV(n);
          }
        }
      }
      var FV = function (e, t, r) {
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
        LV = function (e) {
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
      const UV = (0, dt.h)("@anysphere/agent"),
        BV = {
          mode: "explicit"
        },
        $V = (0, et.v5)("anthropic_compaction.input_token", {
          description: "Input tokens consumed during Anthropic compaction",
          labelNames: ["mode"]
        }),
        qV = (0, et.v5)("anthropic_compaction.output_token", {
          description: "Output tokens generated during Anthropic compaction",
          labelNames: ["mode"]
        }),
        jV = (0, et.v5)("anthropic_compaction.cache_read_token", {
          description: "Cache read tokens during Anthropic compaction",
          labelNames: ["mode"]
        }),
        JV = (0, et.v5)("anthropic_compaction.cache_write_token", {
          description: "Cache write tokens during Anthropic compaction",
          labelNames: ["mode"]
        }),
        zV = (0, et.v5)("anthropic_compaction.time_taken_ms", {
          description: "Time taken for Anthropic compaction in milliseconds",
          labelNames: ["mode"]
        }),
        HV = (0, et.Pu)("anthropic_compaction.status", {
          description: "Count of Anthropic compaction attempts and their outcomes",
          labelNames: ["outcome", "errorKind", "mode"]
        });
      class WV {
        constructor(e, t, r, n, o, s, i = {}) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = o, this.modelId = s;
          const {
            deliveryTail: a,
            promptVariant: l,
            ...c
          } = i;
          this.retryOptions = c, this.deliveryTail = a, this.compactionPrompt = bh(l);
        }
        getModelId() {
          return this.modelId;
        }
        getMetricsModelLabel() {
          return this.modelId;
        }
        partitionMessages(e, t) {
          const {
              systemMessage: r,
              userInfoMessage: n,
              messagesForSummarization: o
            } = gp(e),
            s = wp(o);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: o,
            preservedTailMessages: [],
            trailingMessages: DV(e, t, this.deliveryTail),
            skillBlocks: s
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          UV.info(e, "[anthropic-compaction] generating summary via explicit user prompt");
          const o = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: Sr(this.compactionPrompt),
              providerOptions: Ip
            }],
            {
              assistantMessage: s,
              inputTokens: i,
              outputTokens: a,
              cacheReadTokens: l,
              cacheWriteTokens: c
            } = await OV(e, this.promptSession, this.stateHandler, this.interactionListener, o.map(e => Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          $V.histogram(e, i, BV), qV.histogram(e, a, BV), jV.histogram(e, l, BV), JV.histogram(e, c, BV);
          const u = Df(Or(s, this.stateHandler.getPrivacyMode())).unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
          let d = u.trim();
          if (d.startsWith("<analysis>")) {
            const e = d.indexOf("</analysis>");
            -1 !== e && (d = d.slice(e + 11));
          }
          if (d.trimEnd().endsWith("</analysis>")) {
            const e = d.lastIndexOf("<analysis>");
            -1 !== e && -1 !== d.lastIndexOf("</summary>", e) && (d = d.slice(0, e));
          }
          const p = d.indexOf("<summary>"),
            h = d.lastIndexOf("</summary>");
          return {
            text: -1 !== p && h > p ? d.slice(p + 9, h).trim() : d.trim() || u,
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = Ld("anthropic-compaction", r),
            o = `${$d("anthropic-compaction", n)}\n\n<summary>\n${e.text}\n</summary>${Bd("anthropic-compaction", n)}`;
          return {
            message: Or({
              role: "user",
              content: o,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, (t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode()),
            summaryTextLength: o.length
          };
        }
        assembleFinalMessages(e, t) {
          if (!e.systemMessage) throw new Error("Expected system message in conversation");
          return [e.systemMessage, ...(e.userInfoMessage ? [e.userInfoMessage] : []), t];
        }
        async summarize(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = FV(n, (0, ph.VI)(e.withName("AnthropicCompactionHandler.summarize")), !1).ctx,
              s = performance.now();
            UV.info(o, "[anthropic-compaction] summarize starting", {
              messageCount: t.length,
              modelId: this.modelId
            });
            try {
              const e = await ap(this, o, t, r),
                n = br(e.rawSummary.text, Vt.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
              return UV.info(o, "[anthropic-compaction] summarize completed", {
                summaryTextLength: e.rawSummary.text.length,
                fullReplacementMessagesCount: e.fullReplacementMessages.length,
                messagesActuallySummarizedCount: e.messagesActuallySummarized.length
              }), HV.increment(o, 1, {
                outcome: "success",
                errorKind: "Ok",
                ...BV
              }), {
                ...e,
                summary: {
                  summary: n
                },
                onPersisted: () => {
                  this.stateHandler.incrementSelfSummaryCount();
                }
              };
            } catch (e) {
              const t = rp(e, {
                transientRetryDelayMs: 0
              }).errorType;
              throw HV.increment(o, 1, {
                outcome: "failed",
                errorKind: t,
                ...BV
              }), e;
            } finally {
              zV.histogram(o, performance.now() - s, BV);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            LV(n);
          }
        }
      }
      function GV(e, t, ...r) {
        const n = t || {},
          o = (n.children ? Array.isArray(n.children) ? n.children : [n.children] : r).filter(e => null != e && "boolean" != typeof e && "" !== e);
        return {
          type: e,
          props: {
            ...n,
            children: o.length > 0 ? o : void 0
          },
          children: o.length > 0 ? o : void 0
        };
      }
      function YV(e) {
        return GV("Fragment", e);
      }
      function VV(e, t) {
        return GV(e, t);
      }
      const KV = "system_notification",
        ZV = `</${KV}>`;
      function XV(e) {
        return !0 === e.isRootProjectConversation;
      }
      const QV = e => GV("System", e),
        eK = e => GV("User", e),
        tK = {
          System: QV,
          User: eK,
          Assistant: e => GV("Assistant", e),
          Tool: e => GV("Tool", e),
          Conversation: e => GV(YV, e),
          Fragment: YV
        };
      function rK(e, t = {}) {
        const r = new nK(t);
        return {
          messages: r.renderToMessages(e),
          metadata: r.metadata
        };
      }