class Dse {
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
        executeToolStream(e, t, r, n, s, o, i, a) {
          return function (e, t, r, n, s, o, i, a) {
            const c = Bse(n),
              {
                modelVisibleTools: l
              } = c,
              u = Sz(c),
              d = kz(c),
              p = u.flatMap(e => e.executionAliases ?? []),
              m = _se(u),
              h = bse(l),
              f = {
                allTools: Pz(u)
              },
              g = Ose(e, t, r, l, i, a, {
                executionToolMap: m,
                acceptedUnadvertisedToolNames: [...d, ...p]
              }),
              y = (async () => {
                const t = [],
                  n = new _ne(),
                  i = e.with(bne, n),
                  a = (e, r, s = e.toolName) => {
                    r.catch(() => {}), n.track(e.toolCallId, s, r, Ese), t.push(r);
                  };
                let l = !1;
                const u = async (e, t, r, n) => {
                    n === Ez.EXEC_BACKEND_UNAVAILABLE && (l = !0), await o(e, t, r, n);
                  },
                  p = (async () => {
                    let n = 0;
                    for await (const o of g.toolCallEvents) {
                      if (l) {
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
                          n = use(o.toolName, m);
                        await u(e, r, n, Ez.EXEC_BACKEND_UNAVAILABLE);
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
                        t.push(Promise.resolve(s)), tse.warn(e, "nal.tool_call.skipped_exec_backend_down", {
                          toolCallId: o.toolCallId,
                          toolName: o.toolName
                        });
                        continue;
                      }
                      if (h.has(o.toolName)) {
                        n += 1;
                        const e = Pse(o.argsStream).catch(() => {}),
                          [t, l] = await Promise.all([o.completedArgs, o.completedArgsText]);
                        await e;
                        const p = Sse({
                            toolCallId: o.toolCallId,
                            toolName: o.toolName,
                            args: t
                          }, c),
                          {
                            effectiveNativeToolCall: h
                          } = p,
                          g = void 0 === h ? gse(l) : void 0;
                        a(o, Ase(i, p, m, r, s, u, f, g, void 0, d), h?.toolName ?? o.toolName);
                        continue;
                      }
                      void 0 !== m[o.toolName] && (n += 1);
                      const p = {
                        toolCallId: o.toolCallId,
                        toolName: o.toolName,
                        args: {}
                      };
                      a(o, Ase(i, p, m, r, s, u, f, vne(e, r.singleMessageLoopPolicy, o.toolName, o.argsStream), o.completedArgs, d));
                    }
                    n > 0 && (await r.sendToolRequestsListed(e, n));
                  })(),
                  [y] = await Promise.all([g.response, p]),
                  w = e => y.messages.some(t => "assistant" === t.role && Array.isArray(t.content) && t.content.some(t => "tool-call" === t.type && t.toolCallId === e));
                let v;
                try {
                  v = await Promise.all(t);
                } catch (e) {
                  if (e instanceof Q) {
                    const r = await Promise.allSettled(t);
                    throw Yne.set(e, r.flatMap(e => "fulfilled" === e.status && w(e.value.id) ? [e.value] : [])), e;
                  }
                  if (!RG(e)) throw e;
                  return {
                    ...y,
                    error: e instanceof Error ? e : new Error("Unknown tool error")
                  };
                }
                const _ = n.takeSettledReminders(),
                  b = v.filter(e => w(e.id)).map(e => {
                    const t = _.get(e.id);
                    return void 0 === t ? e : Lne(e, t);
                  }),
                  S = b.at(-1);
                g.toolCallsCapped() && void 0 !== S && (b[b.length - 1] = Lne(S, "Your response was cut off after 500 tool calls, and the calls after that were not run."));
                const k = [...y.messages, ...b];
                return {
                  ...y,
                  messages: k
                };
              })();
            return {
              fullStream: g.fullStream,
              response: y,
              providerMetadata: g.providerMetadata,
              usage: g.usage,
              extendedUsage: g.extendedUsage,
              invocationId: g.invocationId
            };
          }(e, this.innerExecutor, r, n, s, o, i, a);
        }
        executeModelStreamOnly(e, t, r, n, s, o) {
          return function (e, t, r, n, s, o) {
            const i = Bse(n),
              {
                modelVisibleTools: a
              } = i,
              c = Sz(i),
              l = kz(i),
              u = c.flatMap(e => e.executionAliases ?? []),
              d = Ose(e, t, r, a, s, o, {
                emitToolCallEvents: !1,
                acceptedUnadvertisedToolNames: [...l, ...u]
              }),
              p = (async () => {
                const e = [];
                for await (const t of d.toolCalls) e.push(Sse(t, i));
                return e;
              })();
            return {
              fullStream: d.fullStream,
              response: d.response,
              providerMetadata: d.providerMetadata,
              usage: d.usage,
              extendedUsage: d.extendedUsage,
              invocationId: d.invocationId,
              toolCallDescriptors: p
            };
          }(e, this.innerExecutor, r, n, s, o);
        }
        stream(e, t, r, n) {
          return this.innerExecutor.stream(e, t, r, n);
        }
      }
      class qse {
        constructor(e, t) {
          this.innerToolExecutor = e, this.privacyMode = t, this.redactedWrapperMemo = new WeakMap();
        }
        wrapStablePlainMessages(e) {
          return e.map(e => {
            const t = this.redactedWrapperMemo.get(e);
            if (void 0 !== t) return t;
            const [r] = Dt([e], this.privacyMode);
            return this.redactedWrapperMemo.set(e, r), r;
          });
        }
        appendMessages(e) {
          const t = Array.isArray(e) ? e : [e],
            r = qt(t, Xe.UNSAFE_ALWAYS_ALLOWED);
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
      function Nse(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return !1;
        const t = e;
        return "tool-call" === t.type && "string" == typeof t.toolCallId && "string" == typeof t.toolName;
      }
      function Fse(e) {
        return "string" == typeof e && e.length > 0;
      }
      function Use(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const t = e;
        if ("string" != typeof t.toolCallId || "string" != typeof t.outerToolName || !Fse(t.toolIdentifier) || "boolean" != typeof t.isDynamic || !Array.isArray(t.allowedToolNames) || !t.allowedToolNames.every(e => "string" == typeof e)) return;
        const r = {
          toolCallId: t.toolCallId,
          outerToolName: t.outerToolName,
          toolIdentifier: t.toolIdentifier,
          isDynamic: t.isDynamic,
          allowedToolNames: t.allowedToolNames
        };
        return "string" == typeof t.effectiveToolName && (r.effectiveToolName = t.effectiveToolName), Fse(t.effectiveToolIdentifier) && (r.effectiveToolIdentifier = t.effectiveToolIdentifier), r;
      }
      function Lse(e) {
        const t = Sse({
            toolCallId: e.toolCallId,
            toolName: e.toolName,
            args: yse(e.args) ?? {}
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
      function $se(e) {
        const t = {
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          args: yse(e.args) ?? {}
        };
        if (void 0 !== e.contract?.effectiveToolName && null !== t.args && "object" == typeof t.args && !Array.isArray(t.args)) {
          const r = t.args,
            n = r.namespace === DG.jnL && r.toolName === e.contract.effectiveToolName ? wse(r.arguments) : void 0;
          if (void 0 !== n) return {
            ...t,
            effectiveNativeToolCall: {
              toolName: e.contract.effectiveToolName,
              args: n
            }
          };
        }
        return Sse(t, e.toolExecutionSet);
      }
      function jse(e) {
        if (void 0 !== e.contract.effectiveToolName && void 0 === e.descriptor.effectiveNativeToolCall) return {
          ok: !1,
          reason: `Pending tool contract mismatch for ${e.descriptor.toolName}: expected effective tool ${e.contract.effectiveToolName}, but none resolved`
        };
        const t = Tse(e.descriptor),
          r = Cse(e.descriptor),
          n = bz({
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
      function Gse(e, t) {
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
      async function zse(e, t, r, n) {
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
      function Wse(e) {
        return {
          summaryLifecycleId: e.summaryLifecycleId,
          summarizationModelId: e.summarizationModelId,
          mainModelId: e.mainModelId,
          summarizerType: e.summarizerType
        };
      }
      function Hse(e) {
        return "status" in e ? e : e.lifecycle;
      }
      function Kse(e) {
        return {
          ...e,
          emittedDeferrals: new Set(),
          status: "completed"
        };
      }
      function Vse(e, t, r) {
        const n = Hse(t);
        void 0 === n || "terminal" === n.status || n.emittedDeferrals.has(r) || (n.emittedDeferrals.add(r), Ep(e).trackSummaryLifecycle(e, {
          ...Wse(n),
          phase: "deferred",
          reason: r
        }));
      }
      function Yse(e, t, r) {
        const n = Hse(t);
        void 0 !== n && "terminal" !== n.status && (n.status = "terminal", Ep(e).trackSummaryLifecycle(e, {
          ...Wse(n),
          ...r
        }));
      }
      function Qse(e, t, r) {
        Yse(e, t, {
          phase: "abandoned",
          reason: r
        });
      }
      const Xse = (0, pe.h)("@anysphere/agent"),
        Zse = "agent_self_document",
        eoe = `<${Zse}>`,
        toe = `</${Zse}>`,
        roe = new RegExp(`${eoe}[\\s\\S]*?${toe}`),
        noe = "</user_info>";
      function soe(e) {
        const t = e?.trim(),
          r = (void 0 !== t && "" !== t ? t : `You have not written ${nV} yet.`).replaceAll(eoe, `<\\${Zse}>`).replaceAll(toe, `<\\/${Zse}>`);
        return [eoe, `The current contents of your self document (${nV}). This copy is refreshed for you automatically — never read the file to learn who you are.`, "", r, toe].join("\n");
      }
      function ooe(e, t) {
        const r = soe(t);
        if (roe.test(e)) return e.replace(roe, () => r);
        const n = e.indexOf(noe);
        if (-1 === n) return;
        const s = n + 12;
        return `${e.slice(0, s)}\n\n${r}${e.slice(s)}`;
      }
      var ioe = r(88623),
        aoe = r(68503);
      const coe = (0, pe.h)("@anysphere/agent"),
        loe = (0, te.Pu)("self_summary.xai_compaction_segment.writes", {
          description: "Compaction segment-store writes when an xai-compact summary is applied, by outcome",
          labelNames: ["outcome"]
        }),
        uoe = new TextEncoder();
      function doe(e) {
        return new Uint8Array(uoe.encode(e));
      }
      async function poe(e, t, r) {
        const n = await t.get(DG.bL4).execute(e, new gx.xe({
            path: r
          })),
          s = "success" === n.result.case || "timeout" === n.result.case ? n.result.value.directoryTreeRoot : void 0;
        return {
          indices: (s?.childrenFiles ?? []).flatMap(e => {
            const t = Xt(e.name);
            return void 0 === t ? [] : [t];
          }),
          complete: "success" === n.result.case && !0 === s?.childrenWereProcessed
        };
      }
      async function moe(e, t, r) {
        const n = await t.get(DG._As).execute(e, new ioe.a2({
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
      async function hoe(e, t, r) {
        const n = kr.join(r.compactionDir, $t),
          [s, o] = await Promise.all([moe(e, t, n), poe(e, t, r.compactionDir)]);
        if (void 0 === s && !o.complete) return coe.warn(e, "[xai-compaction] existing compaction segments unknown; skipping write", {
          summarization: {
            listedSegments: o.indices.length
          }
        }), !1;
        const i = [...o.indices, ...(a = s ?? "", [...a.matchAll(/^\| \d+ \| (segment_\d+\.md) \|/gm)].flatMap(e => {
          const t = Xt(e[1]);
          return void 0 === t ? [] : [t];
        }))];
        var a;
        const c = 0 === i.length ? 0 : Math.max(...i) + 1,
          l = function (e) {
            const t = [];
            for (const r of e) {
              const e = Bt(r, Xe.UNSAFE_ALWAYS_ALLOWED);
              switch (e.role) {
                case "system":
                  t.push({
                    role: "System",
                    text: e.content
                  });
                  break;
                case "user":
                  t.push({
                    role: "Human",
                    text: Wt(e.content)
                  });
                  break;
                case "assistant":
                  t.push(Ht(e.content));
                  break;
                case "tool":
                  for (const r of e.content) t.push({
                    role: "Function",
                    text: Vt(r.result)
                  });
              }
            }
            return t;
          }(r.messages),
          u = function (e) {
            let t = e;
            for (let e = t.indexOf("<analysis>"); -1 !== e; e = t.indexOf("<analysis>")) {
              const r = t.indexOf("<summary>");
              if (!(-1 === r ? 0 === t.slice(0, e).trim().length : e < r || r + 9 <= e && 0 === t.slice(r + 9, e).trim().length)) break;
              const n = t.indexOf("</analysis>", e);
              if (-1 !== n) {
                t = t.slice(0, e) + t.slice(n + 11);
                continue;
              }
              const s = t.indexOf("<summary>", e);
              t = t.slice(0, e) + t.slice(-1 === s ? t.length : s);
              break;
            }
            const r = t.indexOf("<summary>"),
              n = t.lastIndexOf("</summary>");
            if (-1 !== r && -1 !== n && n > r) {
              const e = t.slice(0, r),
                s = t.slice(n + 10),
                o = function (e) {
                  let t = e.trim();
                  const r = t.replace(/^[#*\-> \t]+/, ""),
                    n = t.lastIndexOf("</analysis>");
                  return /^[0-9]/.test(r) || -1 === n || (t = t.slice(n + 11).trimStart()), t.startsWith("<summary>") && (t = t.slice(9).trimStart()), t;
                }(t.slice(r + 9, n).trim());
              t = `${e}Summary:\n${o}${s}`;
            }
            for (t = t.replaceAll("</summary>", "<​/summary>").replaceAll("<summary>", "<​summary>").replaceAll("</analysis>", "<​/analysis>").replaceAll("<analysis>", "<​analysis>").replaceAll("</summary_request>", "<​/summary_request>").replaceAll("<summary_request>", "<​summary_request>"); t.includes("\n\n\n");) t = t.replaceAll("\n\n\n", "\n\n");
            return t.trim();
          }(r.rawSummary),
          d = ur({
            turns: l,
            summary: u,
            index: c,
            detail: "verbose",
            timestamp: r.timestamp
          }),
          p = t.get(DG.Lnu),
          m = await p.execute(e, new qH.hY({
            path: kr.join(r.compactionDir, Qt(c)),
            fileBytes: doe(d),
            returnFileContentAfterWrite: !1
          }));
        if ("success" !== m.result.case) return coe.warn(e, "[xai-compaction] compaction segment write failed", {
          summarization: {
            segmentIndex: c,
            outcome: m.result.case ?? "unknown"
          }
        }), !1;
        if (void 0 === s) return coe.warn(e, "[xai-compaction] compaction INDEX unreadable; leaving it unchanged", {
          summarization: {
            segmentIndex: c
          }
        }), !0;
        const h = function ({
            index: e,
            turnCount: t,
            approxBytes: r,
            keywords: n
          }) {
            const s = n.map(e => `"${e}"`).join(", ");
            return `| ${Yt(e)} | ${Qt(e)} | ${t} | ${r} | ${s} |\n`;
          }({
            index: c,
            turnCount: l.length,
            approxBytes: dr(d),
            keywords: mr(u)
          }),
          f = await p.execute(e, new qH.hY({
            path: n,
            fileBytes: doe(`${"" === s ? "# Compaction Segment Index\n\n| Segment | File | Turns | Approx bytes | Keywords |\n|---|---|---|---|---|\n" : s}${h}`),
            returnFileContentAfterWrite: !1
          }));
        return "success" !== f.result.case && coe.warn(e, "[xai-compaction] compaction INDEX write failed", {
          summarization: {
            segmentIndex: c,
            outcome: f.result.case ?? "unknown"
          }
        }), !0;
      }
      const foe = (0, pe.h)("summarization-pending-store"),
        goe = (0, te.Pu)("agent.background_summarization.pending_adoption", {
          description: "Outcomes of pending-summary adoption attempts at request start (adopted | persist_declined | rejected_prefix_mismatch | rejected_too_few_messages | rejected_threshold | rejected_version | error | empty)",
          labelNames: ["model", "outcome"]
        }),
        yoe = (0, te.v5)("agent.background_summarization.pending_age_ms", {
          description: "Age of a stashed pending summary when the next request takes it; ages near the store's TTL mean stashes are expiring before the conversation returns",
          labelNames: ["model"]
        }),
        woe = (0, te.Pu)("agent.background_summarization.stashed", {
          description: "Post-turn stash outcomes for background summarizations that outlived their turn (stored | skipped_too_large | skipped_superseded | skipped_error_result | store_error)",
          labelNames: ["model", "outcome"]
        });
      function voe(e) {
        return Buffer.from(e).toString("base64");
      }
      async function _oe(e, t) {
        const r = Ste(e),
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
        return voe(new Uint8Array(a));
      }
      function boe(e) {
        const t = Ste(e.privacyMode),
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
          i = bt(r.summaryText, Ye.CODE, "pendingSummaryText", e.privacyMode);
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
      function Soe(e) {
        const {
            ctx: t
          } = e,
          r = Date.now();
        let n,
          s = !1;
        const o = async n => {
            if (s = !0, !0 !== n.hadError) try {
              const s = await async function (e) {
                  const t = Ste(e.privacyMode),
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
                      messageB64: voe(t.serialize(e))
                    };
                  });
                  return {
                    version: 2,
                    conversationId: e.conversationId,
                    prefixHashB64: await _oe(e.privacyMode, e.messagesSummarized),
                    messagesSummarizedCount: e.messagesSummarized.length,
                    messagesActuallySummarizedCount: e.result.messagesActuallySummarized.length,
                    replacementLayout: a,
                    summaryMessageIndex: s,
                    preservedTailIndices: o,
                    summaryText: e.result.summary.summary.unwrap(Xe.STORAGE_FOR_USAGE, {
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
              woe.increment(t, 1, {
                model: e.modelId,
                outcome: o
              }), "stored" === o ? foe.info(t, "[summarization-stash] Stashed pending summary", {
                summarization: {
                  ...e.logFields,
                  messagesSummarizedCount: e.messagesSummarized.length
                }
              }) : foe.info(t, "[summarization-stash] Pending summary not stored", {
                summarization: {
                  ...e.logFields,
                  storeOutcome: o
                }
              });
            } catch (r) {
              woe.increment(t, 1, {
                model: e.modelId,
                outcome: "store_error"
              }), foe.warn(t, "[summarization-stash] Failed to stash pending summary", {
                summarization: {
                  ...e.logFields,
                  error: r
                }
              });
            } else woe.increment(t, 1, {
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
      function koe(e) {
        let t;
        try {
          t = JSON.parse(e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED));
        } catch {
          return;
        }
        if ("object" != typeof t || null === t || Array.isArray(t) || !("async_original_tool_call_id" in t)) return;
        const r = t.async_original_tool_call_id;
        return "string" == typeof r && r.length > 0 ? r : void 0;
      }
      function xoe(e) {
        const t = e.toLowerCase().replace(/_/g, "");
        return "askquestion" === t || "multiplechoice" === t;
      }
      var Eoe;