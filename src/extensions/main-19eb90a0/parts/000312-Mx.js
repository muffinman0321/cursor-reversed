class Mx {
        constructor(e) {
          this.innerExecutor = e;
        }
        appendMessages(e) {
          return this.innerExecutor.appendMessages(e), this;
        }
        getState() {
          return this.innerExecutor.getState();
        }
        getMessages() {
          return this.innerExecutor.getMessages();
        }
        clearMessages() {
          this.innerExecutor.clearMessages();
        }
        executeToolStream(e, t, r, n, s, o, a, c) {
          return function (e, t, r, n, s, o, a, c) {
            const l = Bx(n),
              {
                modelVisibleTools: u
              } = l,
              d = nr(l),
              p = sr(l),
              m = d.flatMap(e => e.executionAliases ?? []),
              h = wx(d),
              f = vx(u),
              g = {
                allTools: ur(d)
              },
              y = Rx(e, t, r, u, a, c, {
                executionToolMap: h,
                acceptedUnadvertisedToolNames: [...p, ...m]
              }),
              w = (async () => {
                const t = [],
                  n = new fI(),
                  a = e.with(gI, n),
                  c = (e, r, s = e.toolName) => {
                    r.catch(() => {}), n.track(e.toolCallId, s, r, kx), t.push(r);
                  };
                let u = !1;
                const d = async (e, t, r, n) => {
                    n === ir.EXEC_BACKEND_UNAVAILABLE && (u = !0), await o(e, t, r, n);
                  },
                  m = (async () => {
                    let n = 0;
                    for await (const o of y.toolCallEvents) {
                      if (u) {
                        (async () => {
                          try {
                            for await (const e of o.argsStream);
                          } catch {}
                        })();
                        const r = {
                            content: [{
                              type: "text",
                              text: "Execution backend unavailable. Tool execution skipped."
                            }],
                            isError: !0
                          },
                          n = cx(o.toolName, h);
                        await d(e, r, n, ir.EXEC_BACKEND_UNAVAILABLE);
                        const s = {
                          role: "tool",
                          id: o.toolCallId,
                          content: [{
                            type: "tool-result",
                            toolName: o.toolName,
                            toolCallId: o.toolCallId,
                            result: "Execution backend unavailable. Tool execution skipped."
                          }]
                        };
                        t.push(Promise.resolve(s)), XI.warn(e, "nal.tool_call.skipped_exec_backend_down", {
                          toolCallId: o.toolCallId,
                          toolName: o.toolName
                        });
                        continue;
                      }
                      if (f.has(o.toolName)) {
                        n += 1;
                        const e = Cx(o.argsStream).catch(() => {}),
                          [t, i] = await Promise.all([o.completedArgs, o.completedArgsText]);
                        await e;
                        const u = _x({
                            toolCallId: o.toolCallId,
                            toolName: o.toolName,
                            args: t
                          }, l),
                          {
                            effectiveNativeToolCall: m
                          } = u,
                          f = void 0 === m ? hx(i) : void 0;
                        c(o, Tx(a, u, h, r, s, d, g, f, void 0, p), m?.toolName ?? o.toolName);
                        continue;
                      }
                      void 0 !== h[o.toolName] && (n += 1);
                      const i = {
                        toolCallId: o.toolCallId,
                        toolName: o.toolName,
                        args: {}
                      };
                      c(o, Tx(a, i, h, r, s, d, g, hI(e, r.singleMessageLoopPolicy, o.toolName, o.argsStream), o.completedArgs, p));
                    }
                    n > 0 && (await r.sendToolRequestsListed(e, n));
                  })(),
                  [w] = await Promise.all([y.response, m]),
                  v = e => w.messages.some(t => "assistant" === t.role && Array.isArray(t.content) && t.content.some(t => "tool-call" === t.type && t.toolCallId === e));
                let _;
                try {
                  _ = await Promise.all(t);
                } catch (e) {
                  if (e instanceof i.l4) {
                    const r = await Promise.allSettled(t);
                    throw KI.set(e, r.flatMap(e => "fulfilled" === e.status && v(e.value.id) ? [e.value] : [])), e;
                  }
                  if (!dt(e)) throw e;
                  return {
                    ...w,
                    error: e instanceof Error ? e : new Error("Unknown tool error")
                  };
                }
                const b = n.takeSettledReminders(),
                  S = _.filter(e => v(e.id)).map(e => {
                    const t = b.get(e.id);
                    return void 0 === t ? e : UI(e, t);
                  }),
                  k = S.at(-1);
                y.toolCallsCapped() && void 0 !== k && (S[S.length - 1] = UI(k, "Your response was cut off after 500 tool calls, and the calls after that were not run."));
                const I = [...w.messages, ...S];
                return {
                  ...w,
                  messages: I
                };
              })();
            return {
              fullStream: y.fullStream,
              response: w,
              providerMetadata: y.providerMetadata,
              usage: y.usage,
              extendedUsage: y.extendedUsage,
              invocationId: y.invocationId
            };
          }(e, this.innerExecutor, r, n, s, o, a, c);
        }
        executeModelStreamOnly(e, t, r, n, s, o) {
          return function (e, t, r, n, s, o) {
            const i = Bx(n),
              {
                modelVisibleTools: a
              } = i,
              c = nr(i),
              l = Rx(e, t, r, a, s, o, {
                emitToolCallEvents: !1,
                acceptedUnadvertisedToolNames: [...sr(i), ...c.flatMap(e => e.executionAliases ?? [])]
              }),
              u = (async () => {
                const e = [];
                for await (const t of l.toolCalls) e.push(_x(t, i));
                return e;
              })();
            return {
              fullStream: l.fullStream,
              response: l.response,
              providerMetadata: l.providerMetadata,
              usage: l.usage,
              extendedUsage: l.extendedUsage,
              invocationId: l.invocationId,
              toolCallDescriptors: u
            };
          }(e, this.innerExecutor, r, n, s, o);
        }
        stream(e, t, r, n) {
          return this.innerExecutor.stream(e, t, r, n);
        }
      }
      class qx {
        constructor(e, t) {
          this.innerToolExecutor = e, this.privacyMode = t, this.redactedWrapperMemo = new WeakMap();
        }
        wrapStablePlainMessages(e) {
          return e.map(e => {
            const t = this.redactedWrapperMemo.get(e);
            if (void 0 !== t) return t;
            const [r] = (0, g.hr)([e], this.privacyMode);
            return this.redactedWrapperMemo.set(e, r), r;
          });
        }
        appendMessages(e) {
          const t = Array.isArray(e) ? e : [e],
            r = (0, g.eb)(t, g.P$.UNSAFE_ALWAYS_ALLOWED);
          for (let e = 0; e < r.length; e++) {
            const n = t[e],
              s = r[e];
            void 0 !== n && void 0 !== s && this.redactedWrapperMemo.set(s, n);
          }
          return this.innerToolExecutor.appendMessages(r), this;
        }
        getState() {
          return this.wrapStablePlainMessages(this.innerToolExecutor.getState());
        }
        getMessages() {
          return this.wrapStablePlainMessages(this.innerToolExecutor.getMessages());
        }
        clearMessages() {
          this.innerToolExecutor.clearMessages(), this.redactedWrapperMemo = new WeakMap();
        }
        runWithToolCallEventRecorder(e, t) {
          return void 0 === this.innerToolExecutor.runWithToolCallEventRecorder ? t(e) : this.innerToolExecutor.runWithToolCallEventRecorder(e, t);
        }
        executeToolStream(e, t, r, n, s, o, i, a) {
          return this.innerToolExecutor.executeToolStream(e, t, r, n, s, o, i, a);
        }
        executeModelStreamOnly(e, t, r, n, s, o) {
          return this.innerToolExecutor.executeModelStreamOnly(e, t, r, n, s, o);
        }
        stream(e, t, r, n) {
          return this.innerToolExecutor.stream(e, t, r, n);
        }
      }
      function Ox(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return !1;
        const t = e;
        return "tool-call" === t.type && "string" == typeof t.toolCallId && "string" == typeof t.toolName;
      }
      function Dx(e) {
        return "string" == typeof e && e.length > 0;
      }
      function Nx(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const t = e;
        if ("string" != typeof t.toolCallId || "string" != typeof t.outerToolName || !Dx(t.toolIdentifier) || "boolean" != typeof t.isDynamic || !Array.isArray(t.allowedToolNames) || !t.allowedToolNames.every(e => "string" == typeof e)) return;
        const r = {
          toolCallId: t.toolCallId,
          outerToolName: t.outerToolName,
          toolIdentifier: t.toolIdentifier,
          isDynamic: t.isDynamic,
          allowedToolNames: t.allowedToolNames
        };
        return "string" == typeof t.effectiveToolName && (r.effectiveToolName = t.effectiveToolName), Dx(t.effectiveToolIdentifier) && (r.effectiveToolIdentifier = t.effectiveToolIdentifier), r;
      }
      function Ux(e) {
        const t = _x({
            toolCallId: e.toolCallId,
            toolName: e.toolName,
            args: fx(e.args) ?? {}
          }, e.toolExecutionSet),
          r = e.resolveIdentity({
            toolName: e.toolName,
            args: e.args
          }) ?? {
            toolIdentifier: "unknown",
            isDynamic: !1
          },
          n = t.effectiveNativeToolCall?.toolName,
          s = t.effectiveNativeToolCall?.args,
          o = void 0 === n ? void 0 : e.resolveIdentity({
            toolName: n,
            args: s
          }) ?? {
            toolIdentifier: "unknown",
            isDynamic: !0
          };
        return {
          toolCallId: e.toolCallId,
          outerToolName: e.toolName,
          toolIdentifier: r.toolIdentifier,
          isDynamic: r.isDynamic || !0 === o?.isDynamic,
          ...(void 0 !== n ? {
            effectiveToolName: n,
            effectiveToolIdentifier: o?.toolIdentifier ?? "unknown"
          } : {}),
          allowedToolNames: [...e.allowedToolNames]
        };
      }
      function Fx(e) {
        const t = {
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          args: fx(e.args) ?? {}
        };
        if (void 0 !== e.contract?.effectiveToolName && null !== t.args && "object" == typeof t.args && !Array.isArray(t.args)) {
          const r = t.args,
            n = r.namespace === gt.jnL && r.toolName === e.contract.effectiveToolName ? gx(r.arguments) : void 0;
          if (void 0 !== n) return {
            ...t,
            effectiveNativeToolCall: {
              toolName: e.contract.effectiveToolName,
              args: n
            }
          };
        }
        return _x(t, e.toolExecutionSet);
      }
      function $x(e) {
        if (void 0 !== e.contract.effectiveToolName && void 0 === e.descriptor.effectiveNativeToolCall) return {
          ok: !1,
          reason: `Pending tool contract mismatch for ${e.descriptor.toolName}: expected effective tool ${e.contract.effectiveToolName}, but none resolved`
        };
        const t = xx(e.descriptor),
          r = Ex(e.descriptor),
          n = rr({
            tool: e.tool,
            args: r,
            isDirectDynamicTool: void 0 !== e.descriptor.effectiveNativeToolCall || e.directDynamicToolNames.has(t),
            ...(t === e.tool.name ? {} : {
              executionAlias: t
            })
          }),
          s = (o = e.contract).effectiveToolIdentifier ?? o.toolIdentifier;
        var o;
        return n.toolIdentifier !== s ? {
          ok: !1,
          reason: `Pending tool contract mismatch for ${t}: expected ${s}, got ${n.toolIdentifier}`
        } : {
          ok: !0
        };
      }
      function Lx(e, t) {
        return {
          role: "tool",
          id: e.toolCallId,
          content: [{
            type: "tool-result",
            toolName: e.toolName,
            toolCallId: e.toolCallId,
            result: t
          }]
        };
      }
      async function jx(e, t, r, n) {
        if (0 === t.length) return;
        const s = function (e, t, r = []) {
            let n = 0;
            const s = new Map(),
              o = new Map();
            let i, a, c;
            for (const t of e) if ("tool" === t.role && Array.isArray(t.content)) for (const e of t.content) {
              const t = e.toolName ?? "unknown",
                r = !e.isError;
              n++;
              const l = s.get(t) ?? 0;
              if (s.set(t, l + 1), r) o.set(t, 0);else {
                const e = o.get(t) ?? 0;
                o.set(t, e + 1);
              }
              i = t, c = r, a = e.isError ? new Error(String(e.result)) : void 0;
            }
            return {
              toolCallCount: n,
              toolTypeCounters: s,
              consecutiveFailures: o,
              currentToolName: i,
              currentToolError: a,
              currentToolSuccess: c,
              todos: t,
              conversationMessages: e,
              responseMessages: r
            };
          }(n, r, e),
          o = [];
        for (const e of t) if (e.shouldTrigger(s)) {
          const t = e.generate(s);
          t && t.length > 0 && o.push(t);
        }
        if (o.length > 0) {
          const t = o.join("\n\n"),
            r = e.filter(e => "tool" === e.role && Array.isArray(e.content));
          if (r.length > 0) {
            const e = r[r.length - 1];
            if (e && Array.isArray(e.content)) {
              const r = e.content[e.content.length - 1];
              r && "tool-result" === r.type && Array.isArray(r.experimental_content) && r.experimental_content.push({
                type: "text",
                text: t
              });
            }
          }
        }
      }
      function Gx(e) {
        return {
          summaryLifecycleId: e.summaryLifecycleId,
          summarizationModelId: e.summarizationModelId,
          mainModelId: e.mainModelId,
          summarizerType: e.summarizerType
        };
      }
      function zx(e) {
        return "status" in e ? e : e.lifecycle;
      }
      function Hx(e) {
        return {
          ...e,
          emittedDeferrals: new Set(),
          status: "completed"
        };
      }
      function Wx(e, t, r) {
        const n = zx(t);
        void 0 === n || "terminal" === n.status || n.emittedDeferrals.has(r) || (n.emittedDeferrals.add(r), se(e).trackSummaryLifecycle(e, {
          ...Gx(n),
          phase: "deferred",
          reason: r
        }));
      }
      function Kx(e, t, r) {
        const n = zx(t);
        void 0 !== n && "terminal" !== n.status && (n.status = "terminal", se(e).trackSummaryLifecycle(e, {
          ...Gx(n),
          ...r
        }));
      }
      function Vx(e, t, r) {
        Kx(e, t, {
          phase: "abandoned",
          reason: r
        });
      }
      const Yx = (0, u.h)("@anysphere/agent"),
        Zx = "agent_self_document",
        Qx = `<${Zx}>`,
        Xx = `</${Zx}>`,
        eE = new RegExp(`${Qx}[\\s\\S]*?${Xx}`),
        tE = "</user_info>";
      function rE(e) {
        const t = e?.trim(),
          r = (void 0 !== t && "" !== t ? t : `You have not written ${Ho} yet.`).replaceAll(Qx, `<\\${Zx}>`).replaceAll(Xx, `<\\/${Zx}>`);
        return [Qx, `The current contents of your self document (${Ho}). This copy is refreshed for you automatically — never read the file to learn who you are.`, "", r, Xx].join("\n");
      }
      function nE(e, t) {
        const r = rE(t);
        if (eE.test(e)) return e.replace(eE, () => r);
        const n = e.indexOf(tE);
        if (-1 === n) return;
        const s = n + 12;
        return `${e.slice(0, s)}\n\n${r}${e.slice(s)}`;
      }
      var sE = r(72730),
        oE = r(88623),
        iE = r(68503);
      const aE = (0, u.h)("@anysphere/agent"),
        cE = (0, p.Pu)("self_summary.xai_compaction_segment.writes", {
          description: "Compaction segment-store writes when an xai-compact summary is applied, by outcome",
          labelNames: ["outcome"]
        }),
        lE = new TextEncoder();
      function uE(e) {
        return new Uint8Array(lE.encode(e));
      }
      async function dE(e, t, r) {
        const n = await t.get(gt.bL4).execute(e, new sE.xe({
            path: r
          })),
          s = "success" === n.result.case || "timeout" === n.result.case ? n.result.value.directoryTreeRoot : void 0;
        return {
          indices: (s?.childrenFiles ?? []).flatMap(e => {
            const t = (0, c.S9)(e.name);
            return void 0 === t ? [] : [t];
          }),
          complete: "success" === n.result.case && !0 === s?.childrenWereProcessed
        };
      }
      async function pE(e, t, r) {
        const n = await t.get(gt._As).execute(e, new oE.a2({
          path: r
        }));
        switch (n.result.case) {
          case "fileNotFound":
            return "";
          case "success":
            {
              const e = n.result.value;
              return "content" !== e.output.case || e.truncated ? void 0 : e.output.value;
            }
          default:
            return;
        }
      }
      async function mE(e, t, r, n) {
        const s = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
        await e, await (0, m.cb)(0);
        const [o, i] = t.withTimeoutAndCancel(15e3);
        try {
          const e = await async function (e, t, r) {
            const n = Ss.join(r.compactionDir, c.I6),
              [s, o] = await Promise.all([pE(e, t, n), dE(e, t, r.compactionDir)]);
            if (void 0 === s && !o.complete) return aE.warn(e, "[xai-compaction] existing compaction segments unknown; skipping write", {
              summarization: {
                listedSegments: o.indices.length
              }
            }), !1;
            const i = [...o.indices, ...(a = s ?? "", [...a.matchAll(/^\| \d+ \| (segment_\d+\.md) \|/gm)].flatMap(e => {
              const t = (0, c.S9)(e[1]);
              return void 0 === t ? [] : [t];
            }))];
            var a;
            const l = 0 === i.length ? 0 : Math.max(...i) + 1,
              u = (0, c.en)(r.messages),
              d = (0, c.l8)(r.rawSummary),
              p = (0, c.V_)({
                turns: u,
                summary: d,
                index: l,
                detail: c.kV,
                timestamp: r.timestamp
              }),
              m = t.get(gt.Lnu),
              h = await m.execute(e, new ks.hY({
                path: Ss.join(r.compactionDir, (0, c.UH)(l)),
                fileBytes: uE(p),
                returnFileContentAfterWrite: !1
              }));
            if ("success" !== h.result.case) return aE.warn(e, "[xai-compaction] compaction segment write failed", {
              summarization: {
                segmentIndex: l,
                outcome: h.result.case ?? "unknown"
              }
            }), !1;
            if (void 0 === s) return aE.warn(e, "[xai-compaction] compaction INDEX unreadable; leaving it unchanged", {
              summarization: {
                segmentIndex: l
              }
            }), !0;
            const f = (0, c.sz)({
                index: l,
                turnCount: u.length,
                approxBytes: (0, c.Jn)(p),
                keywords: (0, c.tT)(d)
              }),
              g = await m.execute(e, new ks.hY({
                path: n,
                fileBytes: uE(`${"" === s ? c.V6 : s}${f}`),
                returnFileContentAfterWrite: !1
              }));
            return "success" !== g.result.case && aE.warn(e, "[xai-compaction] compaction INDEX write failed", {
              summarization: {
                segmentIndex: l,
                outcome: g.result.case ?? "unknown"
              }
            }), !0;
          }(o, r, {
            ...n,
            timestamp: s
          });
          cE.increment(t, 1, {
            outcome: e ? "written" : "write_failed"
          });
        } catch (e) {
          cE.increment(t, 1, {
            outcome: "error"
          }), aE.warn(t, "[xai-compaction] compaction segment persistence failed", {
            summarization: {
              error: e
            }
          });
        } finally {
          i();
        }
      }
      const hE = (0, u.h)("summarization-pending-store"),
        fE = (0, p.Pu)("agent.background_summarization.pending_adoption", {
          description: "Outcomes of pending-summary adoption attempts at request start (adopted | persist_declined | rejected_prefix_mismatch | rejected_too_few_messages | rejected_threshold | rejected_version | error | empty)",
          labelNames: ["model", "outcome"]
        }),
        gE = (0, p.v5)("agent.background_summarization.pending_age_ms", {
          description: "Age of a stashed pending summary when the next request takes it; ages near the store's TTL mean stashes are expiring before the conversation returns",
          labelNames: ["model"]
        }),
        yE = (0, p.Pu)("agent.background_summarization.stashed", {
          description: "Post-turn stash outcomes for background summarizations that outlived their turn (stored | skipped_too_large | skipped_superseded | skipped_error_result | store_error)",
          labelNames: ["model", "outcome"]
        });
      function wE(e) {
        return Buffer.from(e).toString("base64");
      }
      async function vE(e, t) {
        const r = SS(e),
          n = [];
        for (const e of t) {
          const t = r.serialize(e),
            s = new Uint8Array(4);
          new DataView(s.buffer).setUint32(0, t.length), n.push(s, t);
        }
        const s = n.reduce((e, t) => e + t.length, 0),
          o = new Uint8Array(s);
        let i = 0;
        for (const e of n) o.set(e, i), i += e.length;
        const a = await crypto.subtle.digest("SHA-256", o);
        return wE(new Uint8Array(a));
      }
      function _E(e) {
        const t = SS(e.privacyMode),
          {
            record: r
          } = e,
          n = r.replacementLayout.map(r => {
            if ("prefixIndex" in r) {
              const t = e.validatedPrefixMessages[r.prefixIndex];
              if (void 0 === t) throw new Error("Pending summary record has an out-of-range prefix reference");
              return t;
            }
            return t.deserialize((n = r.messageB64, new Uint8Array(Buffer.from(n, "base64"))));
            var n;
          }),
          s = n[r.summaryMessageIndex];
        if (void 0 === s) throw new Error("Pending summary record has an invalid carrier index");
        const o = r.preservedTailIndices.map(e => {
            const t = n[e];
            if (void 0 === t) throw new Error("Pending summary record has an invalid tail index");
            return t;
          }),
          i = (0, g.cZ)(r.summaryText, g.po.CODE, "pendingSummaryText", e.privacyMode);
        return {
          messagesActuallySummarized: e.validatedPrefixMessages.slice(0, r.messagesActuallySummarizedCount),
          newSummaryMessage: s,
          preservedOriginalTailMessages: o,
          rawSummary: {
            text: r.rawSummary.text,
            inputTokens: r.rawSummary.inputTokens,
            outputTokens: r.rawSummary.outputTokens
          },
          summary: {
            summary: i
          },
          fullReplacementMessages: n,
          compactionSegmentsDir: r.compactionSegmentsDir,
          onPersisted: e.onPersisted
        };
      }
      function bE(e) {
        const {
            ctx: t
          } = e,
          r = Date.now();
        let n,
          s = !1;
        const o = async n => {
            if (s = !0, !0 !== n.hadError) try {
              const s = await async function (e) {
                  const t = SS(e.privacyMode),
                    {
                      fullReplacementMessages: r,
                      newSummaryMessage: n
                    } = e.result,
                    s = r.indexOf(n);
                  if (-1 === s) throw new Error("Pending summary stash: summary carrier is not present in the replacement layout by reference");
                  const o = e.result.preservedOriginalTailMessages.map(e => {
                      const t = r.indexOf(e);
                      if (-1 === t) throw new Error("Pending summary stash: preserved tail message is not present in the replacement layout by reference");
                      return t;
                    }),
                    i = new Map();
                  e.messagesSummarized.forEach((e, t) => {
                    i.set(e, t);
                  });
                  const a = r.map(e => {
                    const r = i.get(e);
                    return void 0 !== r ? {
                      prefixIndex: r
                    } : {
                      messageB64: wE(t.serialize(e))
                    };
                  });
                  return {
                    version: 2,
                    conversationId: e.conversationId,
                    prefixHashB64: await vE(e.privacyMode, e.messagesSummarized),
                    messagesSummarizedCount: e.messagesSummarized.length,
                    messagesActuallySummarizedCount: e.result.messagesActuallySummarized.length,
                    replacementLayout: a,
                    summaryMessageIndex: s,
                    preservedTailIndices: o,
                    summaryText: e.result.summary.summary.unwrap(g.P$.STORAGE_FOR_USAGE, {
                      enforcing: !0
                    }),
                    rawSummary: {
                      text: e.result.rawSummary.text,
                      inputTokens: e.result.rawSummary.inputTokens,
                      outputTokens: e.result.rawSummary.outputTokens
                    },
                    compactionSegmentsDir: e.result.compactionSegmentsDir,
                    modelId: e.modelId,
                    summarizerType: e.summarizerType,
                    startInvocationId: e.startInvocationId,
                    startUsedTokens: e.startUsedTokens,
                    startMaxTokens: e.startMaxTokens,
                    usedTokensThresholdToStartBackgroundSummarization: e.usedTokensThresholdToStartBackgroundSummarization,
                    usedTokensThresholdToPersistBackgroundSummarization: e.usedTokensThresholdToPersistBackgroundSummarization,
                    triggerReason: e.triggerReason,
                    summaryLifecycleId: e.summaryLifecycleId,
                    launchedAtMs: e.launchedAtMs,
                    createdAtMs: Date.now()
                  };
                }({
                  privacyMode: e.privacyMode,
                  conversationId: e.conversationId,
                  messagesSummarized: e.messagesSummarized,
                  result: n,
                  modelId: e.modelId,
                  summarizerType: e.summarizerType,
                  startInvocationId: e.startInvocationId,
                  startUsedTokens: e.startUsedTokens,
                  startMaxTokens: e.startMaxTokens,
                  usedTokensThresholdToStartBackgroundSummarization: e.usedTokensThresholdToStartBackgroundSummarization,
                  usedTokensThresholdToPersistBackgroundSummarization: e.usedTokensThresholdToPersistBackgroundSummarization,
                  triggerReason: e.triggerReason,
                  summaryLifecycleId: e.summaryLifecycleId,
                  launchedAtMs: r
                }),
                o = await e.store.store(t, s);
              yE.increment(t, 1, {
                model: e.modelId,
                outcome: o
              }), "stored" === o ? hE.info(t, "[summarization-stash] Stashed pending summary", {
                summarization: {
                  ...e.logFields,
                  messagesSummarizedCount: e.messagesSummarized.length
                }
              }) : hE.info(t, "[summarization-stash] Pending summary not stored", {
                summarization: {
                  ...e.logFields,
                  storeOutcome: o
                }
              });
            } catch (r) {
              yE.increment(t, 1, {
                model: e.modelId,
                outcome: "store_error"
              }), hE.warn(t, "[summarization-stash] Failed to stash pending summary", {
                summarization: {
                  ...e.logFields,
                  error: r
                }
              });
            } else yE.increment(t, 1, {
              model: e.modelId,
              outcome: "skipped_error_result"
            });
          },
          i = t => {
            if (void 0 === t || !e.cancellationToken.cancelled || s) return;
            const r = o(t);
            return e.store.trackPendingWrite?.(r), r;
          };
        e.cancellationToken.onCancelled = () => {
          i(n);
        }, e.summarizationPromise.then(async t => {
          e.cancellationToken.cancelled ? await i(t) : n = t;
        }).catch(() => {});
      }
      function SE(e) {
        let t;
        try {
          t = JSON.parse(e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED));
        } catch {
          return;
        }
        if ("object" != typeof t || null === t || Array.isArray(t) || !("async_original_tool_call_id" in t)) return;
        const r = t.async_original_tool_call_id;
        return "string" == typeof r && r.length > 0 ? r : void 0;
      }
      function kE(e) {
        const t = e.toLowerCase().replace(/_/g, "");
        return "askquestion" === t || "multiplechoice" === t;
      }
      var IE;
      !function (e) {
        e[e.BACKSPACE = 8] = "BACKSPACE", e[e.FORM_FEED = 12] = "FORM_FEED", e[e.NEWLINE = 10] = "NEWLINE", e[e.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", e[e.TAB = 9] = "TAB", e[e.SPACE = 32] = "SPACE", e[e.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", e[e.QUOTATION_MARK = 34] = "QUOTATION_MARK", e[e.NUMBER_SIGN = 35] = "NUMBER_SIGN", e[e.DOLLAR_SIGN = 36] = "DOLLAR_SIGN", e[e.PERCENT_SIGN = 37] = "PERCENT_SIGN", e[e.AMPERSAND = 38] = "AMPERSAND", e[e.APOSTROPHE = 39] = "APOSTROPHE", e[e.LEFT_PARENTHESIS = 40] = "LEFT_PARENTHESIS", e[e.RIGHT_PARENTHESIS = 41] = "RIGHT_PARENTHESIS", e[e.ASTERISK = 42] = "ASTERISK", e[e.PLUS_SIGN = 43] = "PLUS_SIGN", e[e.COMMA = 44] = "COMMA", e[e.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", e[e.FULL_STOP = 46] = "FULL_STOP", e[e.SOLIDUS = 47] = "SOLIDUS", e[e.DIGIT_ZERO = 48] = "DIGIT_ZERO", e[e.DIGIT_ONE = 49] = "DIGIT_ONE", e[e.DIGIT_TWO = 50] = "DIGIT_TWO", e[e.DIGIT_THREE = 51] = "DIGIT_THREE", e[e.DIGIT_FOUR = 52] = "DIGIT_FOUR", e[e.DIGIT_FIVE = 53] = "DIGIT_FIVE", e[e.DIGIT_SIX = 54] = "DIGIT_SIX", e[e.DIGIT_SEVEN = 55] = "DIGIT_SEVEN", e[e.DIGIT_EIGHT = 56] = "DIGIT_EIGHT", e[e.DIGIT_NINE = 57] = "DIGIT_NINE", e[e.COLON = 58] = "COLON", e[e.SEMICOLON = 59] = "SEMICOLON", e[e.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", e[e.EQUALS_SIGN = 61] = "EQUALS_SIGN", e[e.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", e[e.QUESTION_MARK = 63] = "QUESTION_MARK", e[e.COMMERCIAL_AT = 64] = "COMMERCIAL_AT", e[e.LATIN_CAPITAL_LETTER_A = 65] = "LATIN_CAPITAL_LETTER_A", e[e.LATIN_CAPITAL_LETTER_B = 66] = "LATIN_CAPITAL_LETTER_B", e[e.LATIN_CAPITAL_LETTER_C = 67] = "LATIN_CAPITAL_LETTER_C", e[e.LATIN_CAPITAL_LETTER_D = 68] = "LATIN_CAPITAL_LETTER_D", e[e.LATIN_CAPITAL_LETTER_E = 69] = "LATIN_CAPITAL_LETTER_E", e[e.LATIN_CAPITAL_LETTER_F = 70] = "LATIN_CAPITAL_LETTER_F", e[e.LATIN_CAPITAL_LETTER_G = 71] = "LATIN_CAPITAL_LETTER_G", e[e.LATIN_CAPITAL_LETTER_H = 72] = "LATIN_CAPITAL_LETTER_H", e[e.LATIN_CAPITAL_LETTER_I = 73] = "LATIN_CAPITAL_LETTER_I", e[e.LATIN_CAPITAL_LETTER_J = 74] = "LATIN_CAPITAL_LETTER_J", e[e.LATIN_CAPITAL_LETTER_K = 75] = "LATIN_CAPITAL_LETTER_K", e[e.LATIN_CAPITAL_LETTER_L = 76] = "LATIN_CAPITAL_LETTER_L", e[e.LATIN_CAPITAL_LETTER_M = 77] = "LATIN_CAPITAL_LETTER_M", e[e.LATIN_CAPITAL_LETTER_N = 78] = "LATIN_CAPITAL_LETTER_N", e[e.LATIN_CAPITAL_LETTER_O = 79] = "LATIN_CAPITAL_LETTER_O", e[e.LATIN_CAPITAL_LETTER_P = 80] = "LATIN_CAPITAL_LETTER_P", e[e.LATIN_CAPITAL_LETTER_Q = 81] = "LATIN_CAPITAL_LETTER_Q", e[e.LATIN_CAPITAL_LETTER_R = 82] = "LATIN_CAPITAL_LETTER_R", e[e.LATIN_CAPITAL_LETTER_S = 83] = "LATIN_CAPITAL_LETTER_S", e[e.LATIN_CAPITAL_LETTER_T = 84] = "LATIN_CAPITAL_LETTER_T", e[e.LATIN_CAPITAL_LETTER_U = 85] = "LATIN_CAPITAL_LETTER_U", e[e.LATIN_CAPITAL_LETTER_V = 86] = "LATIN_CAPITAL_LETTER_V", e[e.LATIN_CAPITAL_LETTER_W = 87] = "LATIN_CAPITAL_LETTER_W", e[e.LATIN_CAPITAL_LETTER_X = 88] = "LATIN_CAPITAL_LETTER_X", e[e.LATIN_CAPITAL_LETTER_Y = 89] = "LATIN_CAPITAL_LETTER_Y", e[e.LATIN_CAPITAL_LETTER_Z = 90] = "LATIN_CAPITAL_LETTER_Z", e[e.LEFT_SQUARE_BRACKET = 91] = "LEFT_SQUARE_BRACKET", e[e.REVERSE_SOLIDUS = 92] = "REVERSE_SOLIDUS", e[e.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", e[e.CIRCUMFLEX_ACCENT = 94] = "CIRCUMFLEX_ACCENT", e[e.LOW_LINE = 95] = "LOW_LINE", e[e.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", e[e.LATIN_SMALL_LETTER_A = 97] = "LATIN_SMALL_LETTER_A", e[e.LATIN_SMALL_LETTER_B = 98] = "LATIN_SMALL_LETTER_B", e[e.LATIN_SMALL_LETTER_C = 99] = "LATIN_SMALL_LETTER_C", e[e.LATIN_SMALL_LETTER_D = 100] = "LATIN_SMALL_LETTER_D", e[e.LATIN_SMALL_LETTER_E = 101] = "LATIN_SMALL_LETTER_E", e[e.LATIN_SMALL_LETTER_F = 102] = "LATIN_SMALL_LETTER_F", e[e.LATIN_SMALL_LETTER_G = 103] = "LATIN_SMALL_LETTER_G", e[e.LATIN_SMALL_LETTER_H = 104] = "LATIN_SMALL_LETTER_H", e[e.LATIN_SMALL_LETTER_I = 105] = "LATIN_SMALL_LETTER_I", e[e.LATIN_SMALL_LETTER_J = 106] = "LATIN_SMALL_LETTER_J", e[e.LATIN_SMALL_LETTER_K = 107] = "LATIN_SMALL_LETTER_K", e[e.LATIN_SMALL_LETTER_L = 108] = "LATIN_SMALL_LETTER_L", e[e.LATIN_SMALL_LETTER_M = 109] = "LATIN_SMALL_LETTER_M", e[e.LATIN_SMALL_LETTER_N = 110] = "LATIN_SMALL_LETTER_N", e[e.LATIN_SMALL_LETTER_O = 111] = "LATIN_SMALL_LETTER_O", e[e.LATIN_SMALL_LETTER_P = 112] = "LATIN_SMALL_LETTER_P", e[e.LATIN_SMALL_LETTER_Q = 113] = "LATIN_SMALL_LETTER_Q", e[e.LATIN_SMALL_LETTER_R = 114] = "LATIN_SMALL_LETTER_R", e[e.LATIN_SMALL_LETTER_S = 115] = "LATIN_SMALL_LETTER_S", e[e.LATIN_SMALL_LETTER_T = 116] = "LATIN_SMALL_LETTER_T", e[e.LATIN_SMALL_LETTER_U = 117] = "LATIN_SMALL_LETTER_U", e[e.LATIN_SMALL_LETTER_V = 118] = "LATIN_SMALL_LETTER_V", e[e.LATIN_SMALL_LETTER_W = 119] = "LATIN_SMALL_LETTER_W", e[e.LATIN_SMALL_LETTER_X = 120] = "LATIN_SMALL_LETTER_X", e[e.LATIN_SMALL_LETTER_Y = 121] = "LATIN_SMALL_LETTER_Y", e[e.LATIN_SMALL_LETTER_Z = 122] = "LATIN_SMALL_LETTER_Z", e[e.LEFT_CURLY_BRACKET = 123] = "LEFT_CURLY_BRACKET", e[e.VERTICAL_LINE = 124] = "VERTICAL_LINE", e[e.RIGHT_CURLY_BRACKET = 125] = "RIGHT_CURLY_BRACKET", e[e.TILDE = 126] = "TILDE";
      }(IE || (IE = {}));
      const xE = {
        [IE.QUOTATION_MARK]: IE.QUOTATION_MARK,
        [IE.REVERSE_SOLIDUS]: IE.REVERSE_SOLIDUS,
        [IE.SOLIDUS]: IE.SOLIDUS,
        [IE.LATIN_SMALL_LETTER_B]: IE.BACKSPACE,
        [IE.LATIN_SMALL_LETTER_F]: IE.FORM_FEED,
        [IE.LATIN_SMALL_LETTER_N]: IE.NEWLINE,
        [IE.LATIN_SMALL_LETTER_R]: IE.CARRIAGE_RETURN,
        [IE.LATIN_SMALL_LETTER_T]: IE.TAB
      };
      class EE {
        constructor() {
          this.decoder = new TextDecoder("utf-8"), this.strings = [], this.byteLength = 0;
        }
        appendChar(e) {
          this.strings.push(String.fromCharCode(e)), this.byteLength += 1;
        }
        appendBuf(e, t = 0, r = e.length) {
          this.strings.push(this.decoder.decode(e.subarray(t, r))), this.byteLength += r - t;
        }
        reset() {
          this.strings = [], this.byteLength = 0;
        }
        toString() {
          return this.strings.join("");
        }
      }