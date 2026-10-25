class VTe {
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
        executeToolStream(e, t, r, n, o, s, i, a) {
          return function (e, t, r, n, o, s, i, a) {
            const l = YTe(n),
              {
                modelVisibleTools: c
              } = l,
              u = iY(l),
              d = aY(l),
              p = u.flatMap(e => e.executionAliases ?? []),
              h = OTe(u),
              m = DTe(c),
              f = {
                allTools: hY(u)
              },
              g = GTe(e, t, r, c, i, a, {
                executionToolMap: h,
                acceptedUnadvertisedToolNames: [...d, ...p]
              }),
              y = (async () => {
                const t = [],
                  n = new Oke(),
                  i = e.with(Dke, n),
                  a = (e, r, o = e.toolName) => {
                    r.catch(() => {}), n.track(e.toolCallId, o, r, UTe), t.push(r);
                  };
                let c = !1;
                const u = async (e, t, r, n) => {
                    n === cY.EXEC_BACKEND_UNAVAILABLE && (c = !0), await s(e, t, r, n);
                  },
                  p = (async () => {
                    let n = 0;
                    for await (const s of g.toolCallEvents) {
                      if (c) {
                        (async () => {
                          try {
                            for await (const e of s.argsStream);
                          } catch {}
                        })();
                        const r = {
                            content: [{
                              type: "text",
                              text: "Execution backend unavailable. Tool execution skipped."
                            }],
                            isError: !0
                          },
                          n = xTe(s.toolName, h);
                        await u(e, r, n, cY.EXEC_BACKEND_UNAVAILABLE);
                        const o = {
                          role: "tool",
                          id: s.toolCallId,
                          content: [{
                            type: "tool-result",
                            toolName: s.toolName,
                            toolCallId: s.toolCallId,
                            result: "Execution backend unavailable. Tool execution skipped."
                          }]
                        };
                        t.push(Promise.resolve(o)), mTe.warn(e, "nal.tool_call.skipped_exec_backend_down", {
                          toolCallId: s.toolCallId,
                          toolName: s.toolName
                        });
                        continue;
                      }
                      if (m.has(s.toolName)) {
                        n += 1;
                        const e = jTe(s.argsStream).catch(() => {}),
                          [t, c] = await Promise.all([s.completedArgs, s.completedArgsText]);
                        await e;
                        const p = NTe({
                            toolCallId: s.toolCallId,
                            toolName: s.toolName,
                            args: t
                          }, l),
                          {
                            effectiveNativeToolCall: m
                          } = p,
                          g = void 0 === m ? ATe(c) : void 0;
                        a(s, JTe(i, p, h, r, o, u, f, g, void 0, d), m?.toolName ?? s.toolName);
                        continue;
                      }
                      void 0 !== h[s.toolName] && (n += 1);
                      const p = {
                        toolCallId: s.toolCallId,
                        toolName: s.toolName,
                        args: {}
                      };
                      a(s, JTe(i, p, h, r, o, u, f, Rke(e, r.singleMessageLoopPolicy, s.toolName, s.argsStream), s.completedArgs, d));
                    }
                    n > 0 && (await r.sendToolRequestsListed(e, n));
                  })(),
                  [y] = await Promise.all([g.response, p]),
                  v = e => y.messages.some(t => "assistant" === t.role && Array.isArray(t.content) && t.content.some(t => "tool-call" === t.type && t.toolCallId === e));
                let w;
                try {
                  w = await Promise.all(t);
                } catch (e) {
                  if (e instanceof Ke) {
                    const r = await Promise.allSettled(t);
                    throw cTe.set(e, r.flatMap(e => "fulfilled" === e.status && v(e.value.id) ? [e.value] : [])), e;
                  }
                  if (!bG(e)) throw e;
                  return {
                    ...y,
                    error: e instanceof Error ? e : new Error("Unknown tool error")
                  };
                }
                const b = n.takeSettledReminders(),
                  _ = w.filter(e => v(e.id)).map(e => {
                    const t = b.get(e.id);
                    return void 0 === t ? e : eTe(e, t);
                  }),
                  S = _.at(-1);
                g.toolCallsCapped() && void 0 !== S && (_[_.length - 1] = eTe(S, "Your response was cut off after 500 tool calls, and the calls after that were not run."));
                const x = [...y.messages, ..._];
                return {
                  ...y,
                  messages: x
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
          }(e, this.innerExecutor, r, n, o, s, i, a);
        }
        executeModelStreamOnly(e, t, r, n, o, s) {
          return function (e, t, r, n, o, s) {
            const i = YTe(n),
              {
                modelVisibleTools: a
              } = i,
              l = iY(i),
              c = aY(i),
              u = l.flatMap(e => e.executionAliases ?? []),
              d = GTe(e, t, r, a, o, s, {
                emitToolCallEvents: !1,
                acceptedUnadvertisedToolNames: [...c, ...u]
              }),
              p = (async () => {
                const e = [];
                for await (const t of d.toolCalls) e.push(NTe(t, i));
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
          }(e, this.innerExecutor, r, n, o, s);
        }
        stream(e, t, r, n) {
          return this.innerExecutor.stream(e, t, r, n);
        }
      }
      class KTe {
        constructor(e, t) {
          this.innerToolExecutor = e, this.privacyMode = t, this.redactedWrapperMemo = new WeakMap();
        }
        wrapStablePlainMessages(e) {
          return e.map(e => {
            const t = this.redactedWrapperMemo.get(e);
            if (void 0 !== t) return t;
            const [r] = Nr([e], this.privacyMode);
            return this.redactedWrapperMemo.set(e, r), r;
          });
        }
        appendMessages(e) {
          const t = Array.isArray(e) ? e : [e],
            r = Fr(t, Zt.UNSAFE_ALWAYS_ALLOWED);
          for (let e = 0; e < r.length; e++) {
            const n = t[e],
              o = r[e];
            void 0 !== n && void 0 !== o && this.redactedWrapperMemo.set(o, n);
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
        executeToolStream(e, t, r, n, o, s, i, a) {
          return this.innerToolExecutor.executeToolStream(e, t, r, n, o, s, i, a);
        }
        executeModelStreamOnly(e, t, r, n, o, s) {
          return this.innerToolExecutor.executeModelStreamOnly(e, t, r, n, o, s);
        }
        stream(e, t, r, n) {
          return this.innerToolExecutor.stream(e, t, r, n);
        }
      }
      function ZTe(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return !1;
        const t = e;
        return "tool-call" === t.type && "string" == typeof t.toolCallId && "string" == typeof t.toolName;
      }
      function XTe(e) {
        return "string" == typeof e && e.length > 0;
      }
      function QTe(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const t = e;
        if ("string" != typeof t.toolCallId || "string" != typeof t.outerToolName || !XTe(t.toolIdentifier) || "boolean" != typeof t.isDynamic || !Array.isArray(t.allowedToolNames) || !t.allowedToolNames.every(e => "string" == typeof e)) return;
        const r = {
          toolCallId: t.toolCallId,
          outerToolName: t.outerToolName,
          toolIdentifier: t.toolIdentifier,
          isDynamic: t.isDynamic,
          allowedToolNames: t.allowedToolNames
        };
        return "string" == typeof t.effectiveToolName && (r.effectiveToolName = t.effectiveToolName), XTe(t.effectiveToolIdentifier) && (r.effectiveToolIdentifier = t.effectiveToolIdentifier), r;
      }
      function eEe(e) {
        const t = NTe({
            toolCallId: e.toolCallId,
            toolName: e.toolName,
            args: PTe(e.args) ?? {}
          }, e.toolExecutionSet),
          r = e.resolveIdentity({
            toolName: e.toolName,
            args: e.args
          }) ?? {
            toolIdentifier: "unknown",
            isDynamic: !1
          },
          n = t.effectiveNativeToolCall?.toolName,
          o = t.effectiveNativeToolCall?.args,
          s = void 0 === n ? void 0 : e.resolveIdentity({
            toolName: n,
            args: o
          }) ?? {
            toolIdentifier: "unknown",
            isDynamic: !0
          };
        return {
          toolCallId: e.toolCallId,
          outerToolName: e.toolName,
          toolIdentifier: r.toolIdentifier,
          isDynamic: r.isDynamic || !0 === s?.isDynamic,
          ...(void 0 !== n ? {
            effectiveToolName: n,
            effectiveToolIdentifier: s?.toolIdentifier ?? "unknown"
          } : {}),
          allowedToolNames: [...e.allowedToolNames]
        };
      }
      function tEe(e) {
        const t = {
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          args: PTe(e.args) ?? {}
        };
        if (void 0 !== e.contract?.effectiveToolName && null !== t.args && "object" == typeof t.args && !Array.isArray(t.args)) {
          const r = t.args,
            n = r.namespace === GW.jnL && r.toolName === e.contract.effectiveToolName ? MTe(r.arguments) : void 0;
          if (void 0 !== n) return {
            ...t,
            effectiveNativeToolCall: {
              toolName: e.contract.effectiveToolName,
              args: n
            }
          };
        }
        return NTe(t, e.toolExecutionSet);
      }
      function rEe(e) {
        if (void 0 !== e.contract.effectiveToolName && void 0 === e.descriptor.effectiveNativeToolCall) return {
          ok: !1,
          reason: `Pending tool contract mismatch for ${e.descriptor.toolName}: expected effective tool ${e.contract.effectiveToolName}, but none resolved`
        };
        const t = $Te(e.descriptor),
          r = qTe(e.descriptor),
          n = sY({
            tool: e.tool,
            args: r,
            isDirectDynamicTool: void 0 !== e.descriptor.effectiveNativeToolCall || e.directDynamicToolNames.has(t),
            ...(t === e.tool.name ? {} : {
              executionAlias: t
            })
          }),
          o = (s = e.contract).effectiveToolIdentifier ?? s.toolIdentifier;
        var s;
        return n.toolIdentifier !== o ? {
          ok: !1,
          reason: `Pending tool contract mismatch for ${t}: expected ${o}, got ${n.toolIdentifier}`
        } : {
          ok: !0
        };
      }
      function nEe(e, t) {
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
      async function oEe(e, t, r, n) {
        if (0 === t.length) return;
        const o = function (e, t, r = []) {
            let n = 0;
            const o = new Map(),
              s = new Map();
            let i, a, l;
            for (const t of e) if ("tool" === t.role && Array.isArray(t.content)) for (const e of t.content) {
              const t = e.toolName ?? "unknown",
                r = !e.isError;
              n++;
              const c = o.get(t) ?? 0;
              if (o.set(t, c + 1), r) s.set(t, 0);else {
                const e = s.get(t) ?? 0;
                s.set(t, e + 1);
              }
              i = t, l = r, a = e.isError ? new Error(String(e.result)) : void 0;
            }
            return {
              toolCallCount: n,
              toolTypeCounters: o,
              consecutiveFailures: s,
              currentToolName: i,
              currentToolError: a,
              currentToolSuccess: l,
              todos: t,
              conversationMessages: e,
              responseMessages: r
            };
          }(n, r, e),
          s = [];
        for (const e of t) if (e.shouldTrigger(o)) {
          const t = e.generate(o);
          t && t.length > 0 && s.push(t);
        }
        if (s.length > 0) {
          const t = s.join("\n\n"),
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
      function sEe(e) {
        return {
          summaryLifecycleId: e.summaryLifecycleId,
          summarizationModelId: e.summarizationModelId,
          mainModelId: e.mainModelId,
          summarizerType: e.summarizerType
        };
      }
      function iEe(e) {
        return "status" in e ? e : e.lifecycle;
      }
      function aEe(e) {
        return {
          ...e,
          emittedDeferrals: new Set(),
          status: "completed"
        };
      }
      function lEe(e, t, r) {
        const n = iEe(t);
        void 0 === n || "terminal" === n.status || n.emittedDeferrals.has(r) || (n.emittedDeferrals.add(r), lf(e).trackSummaryLifecycle(e, {
          ...sEe(n),
          phase: "deferred",
          reason: r
        }));
      }
      function cEe(e, t, r) {
        const n = iEe(t);
        void 0 !== n && "terminal" !== n.status && (n.status = "terminal", lf(e).trackSummaryLifecycle(e, {
          ...sEe(n),
          ...r
        }));
      }
      function uEe(e, t, r) {
        cEe(e, t, {
          phase: "abandoned",
          reason: r
        });
      }
      const dEe = (0, dt.h)("@anysphere/agent"),
        pEe = "agent_self_document",
        hEe = `<${pEe}>`,
        mEe = `</${pEe}>`,
        fEe = new RegExp(`${hEe}[\\s\\S]*?${mEe}`),
        gEe = "</user_info>";
      function yEe(e) {
        const t = e?.trim(),
          r = (void 0 !== t && "" !== t ? t : `You have not written ${tX} yet.`).replaceAll(hEe, `<\\${pEe}>`).replaceAll(mEe, `<\\/${pEe}>`);
        return [hEe, `The current contents of your self document (${tX}). This copy is refreshed for you automatically — never read the file to learn who you are.`, "", r, mEe].join("\n");
      }
      function vEe(e, t) {
        const r = yEe(t);
        if (fEe.test(e)) return e.replace(fEe, () => r);
        const n = e.indexOf(gEe);
        if (-1 === n) return;
        const o = n + 12;
        return `${e.slice(0, o)}\n\n${r}${e.slice(o)}`;
      }
      const wEe = (0, dt.h)("@anysphere/agent"),
        bEe = (0, et.Pu)("self_summary.xai_compaction_segment.writes", {
          description: "Compaction segment-store writes when an xai-compact summary is applied, by outcome",
          labelNames: ["outcome"]
        }),
        _Ee = new TextEncoder();
      function SEe(e) {
        return new Uint8Array(_Ee.encode(e));
      }
      async function xEe(e, t, r) {
        const n = await t.get(GW.bL4).execute(e, new j.xe({
            path: r
          })),
          o = "success" === n.result.case || "timeout" === n.result.case ? n.result.value.directoryTreeRoot : void 0,
          s = (o?.childrenFiles ?? []).flatMap(e => {
            const t = Zr(e.name);
            return void 0 === t ? [] : [t];
          });
        return {
          indices: s,
          complete: "success" === n.result.case && !0 === o?.childrenWereProcessed
        };
      }
      async function kEe(e, t, r) {
        const n = await t.get(GW._As).execute(e, new mG.a2({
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
      async function TEe(e, t, r) {
        const n = xn.join(r.compactionDir, qr),
          [o, s] = await Promise.all([kEe(e, t, n), xEe(e, t, r.compactionDir)]);
        if (void 0 === o && !s.complete) return wEe.warn(e, "[xai-compaction] existing compaction segments unknown; skipping write", {
          summarization: {
            listedSegments: s.indices.length
          }
        }), !1;
        const i = [...s.indices, ...(a = o ?? "", [...a.matchAll(/^\| \d+ \| (segment_\d+\.md) \|/gm)].flatMap(e => {
          const t = Zr(e[1]);
          return void 0 === t ? [] : [t];
        }))];
        var a;
        const l = 0 === i.length ? 0 : Math.max(...i) + 1,
          c = function (e) {
            const t = [];
            for (const r of e) {
              const e = Dr(r, Zt.UNSAFE_ALWAYS_ALLOWED);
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
                    text: Hr(e.content)
                  });
                  break;
                case "assistant":
                  t.push(Wr(e.content));
                  break;
                case "tool":
                  for (const r of e.content) t.push({
                    role: "Function",
                    text: Yr(r.result)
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
              const o = t.indexOf("<summary>", e);
              t = t.slice(0, e) + t.slice(-1 === o ? t.length : o);
              break;
            }
            const r = t.indexOf("<summary>"),
              n = t.lastIndexOf("</summary>");
            if (-1 !== r && -1 !== n && n > r) {
              const e = t.slice(0, r),
                o = t.slice(n + 10),
                s = function (e) {
                  let t = e.trim();
                  const r = t.replace(/^[#*\-> \t]+/, ""),
                    n = t.lastIndexOf("</analysis>");
                  return /^[0-9]/.test(r) || -1 === n || (t = t.slice(n + 11).trimStart()), t.startsWith("<summary>") && (t = t.slice(9).trimStart()), t;
                }(t.slice(r + 9, n).trim());
              t = `${e}Summary:\n${s}${o}`;
            }
            for (t = t.replaceAll("</summary>", "<​/summary>").replaceAll("<summary>", "<​summary>").replaceAll("</analysis>", "<​/analysis>").replaceAll("<analysis>", "<​analysis>").replaceAll("</summary_request>", "<​/summary_request>").replaceAll("<summary_request>", "<​summary_request>"); t.includes("\n\n\n");) t = t.replaceAll("\n\n\n", "\n\n");
            return t.trim();
          }(r.rawSummary),
          d = un({
            turns: c,
            summary: u,
            index: l,
            detail: "verbose",
            timestamp: r.timestamp
          }),
          p = t.get(GW.Lnu),
          h = await p.execute(e, new tG.hY({
            path: xn.join(r.compactionDir, Kr(l)),
            fileBytes: SEe(d),
            returnFileContentAfterWrite: !1
          }));
        if ("success" !== h.result.case) return wEe.warn(e, "[xai-compaction] compaction segment write failed", {
          summarization: {
            segmentIndex: l,
            outcome: h.result.case ?? "unknown"
          }
        }), !1;
        if (void 0 === o) return wEe.warn(e, "[xai-compaction] compaction INDEX unreadable; leaving it unchanged", {
          summarization: {
            segmentIndex: l
          }
        }), !0;
        const m = function ({
            index: e,
            turnCount: t,
            approxBytes: r,
            keywords: n
          }) {
            const o = n.map(e => `"${e}"`).join(", ");
            return `| ${Vr(e)} | ${Kr(e)} | ${t} | ${r} | ${o} |\n`;
          }({
            index: l,
            turnCount: c.length,
            approxBytes: dn(d),
            keywords: hn(u)
          }),
          f = await p.execute(e, new tG.hY({
            path: n,
            fileBytes: SEe(`${"" === o ? "# Compaction Segment Index\n\n| Segment | File | Turns | Approx bytes | Keywords |\n|---|---|---|---|---|\n" : o}${m}`),
            returnFileContentAfterWrite: !1
          }));
        return "success" !== f.result.case && wEe.warn(e, "[xai-compaction] compaction INDEX write failed", {
          summarization: {
            segmentIndex: l,
            outcome: f.result.case ?? "unknown"
          }
        }), !0;
      }
      const EEe = (0, dt.h)("summarization-pending-store"),
        CEe = (0, et.Pu)("agent.background_summarization.pending_adoption", {
          description: "Outcomes of pending-summary adoption attempts at request start (adopted | persist_declined | rejected_prefix_mismatch | rejected_too_few_messages | rejected_threshold | rejected_version | error | empty)",
          labelNames: ["model", "outcome"]
        }),
        IEe = (0, et.v5)("agent.background_summarization.pending_age_ms", {
          description: "Age of a stashed pending summary when the next request takes it; ages near the store's TTL mean stashes are expiring before the conversation returns",
          labelNames: ["model"]
        }),
        AEe = (0, et.Pu)("agent.background_summarization.stashed", {
          description: "Post-turn stash outcomes for background summarizations that outlived their turn (stored | skipped_too_large | skipped_superseded | skipped_error_result | store_error)",
          labelNames: ["model", "outcome"]
        });
      function PEe(e) {
        return Buffer.from(e).toString("base64");
      }
      async function MEe(e, t) {
        const r = LSe(e),
          n = [];
        for (const e of t) {
          const t = r.serialize(e),
            o = new Uint8Array(4);
          new DataView(o.buffer).setUint32(0, t.length), n.push(o, t);
        }
        const o = n.reduce((e, t) => e + t.length, 0),
          s = new Uint8Array(o);
        let i = 0;
        for (const e of n) s.set(e, i), i += e.length;
        const a = await crypto.subtle.digest("SHA-256", s);
        return PEe(new Uint8Array(a));
      }
      function REe(e) {
        const t = LSe(e.privacyMode),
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
          o = n[r.summaryMessageIndex];
        if (void 0 === o) throw new Error("Pending summary record has an invalid carrier index");
        const s = r.preservedTailIndices.map(e => {
            const t = n[e];
            if (void 0 === t) throw new Error("Pending summary record has an invalid tail index");
            return t;
          }),
          i = br(r.summaryText, Vt.CODE, "pendingSummaryText", e.privacyMode);
        return {
          messagesActuallySummarized: e.validatedPrefixMessages.slice(0, r.messagesActuallySummarizedCount),
          newSummaryMessage: o,
          preservedOriginalTailMessages: s,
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
      function OEe(e) {
        const {
            ctx: t
          } = e,
          r = Date.now();
        let n,
          o = !1;
        const s = async n => {
            if (o = !0, !0 !== n.hadError) try {
              const o = await async function (e) {
                  const t = LSe(e.privacyMode),
                    {
                      fullReplacementMessages: r,
                      newSummaryMessage: n
                    } = e.result,
                    o = r.indexOf(n);
                  if (-1 === o) throw new Error("Pending summary stash: summary carrier is not present in the replacement layout by reference");
                  const s = e.result.preservedOriginalTailMessages.map(e => {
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
                      messageB64: PEe(t.serialize(e))
                    };
                  });
                  return {
                    version: 2,
                    conversationId: e.conversationId,
                    prefixHashB64: await MEe(e.privacyMode, e.messagesSummarized),
                    messagesSummarizedCount: e.messagesSummarized.length,
                    messagesActuallySummarizedCount: e.result.messagesActuallySummarized.length,
                    replacementLayout: a,
                    summaryMessageIndex: o,
                    preservedTailIndices: s,
                    summaryText: e.result.summary.summary.unwrap(Zt.STORAGE_FOR_USAGE, {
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
                s = await e.store.store(t, o);
              AEe.increment(t, 1, {
                model: e.modelId,
                outcome: s
              }), "stored" === s ? EEe.info(t, "[summarization-stash] Stashed pending summary", {
                summarization: {
                  ...e.logFields,
                  messagesSummarizedCount: e.messagesSummarized.length
                }
              }) : EEe.info(t, "[summarization-stash] Pending summary not stored", {
                summarization: {
                  ...e.logFields,
                  storeOutcome: s
                }
              });
            } catch (r) {
              AEe.increment(t, 1, {
                model: e.modelId,
                outcome: "store_error"
              }), EEe.warn(t, "[summarization-stash] Failed to stash pending summary", {
                summarization: {
                  ...e.logFields,
                  error: r
                }
              });
            } else AEe.increment(t, 1, {
              model: e.modelId,
              outcome: "skipped_error_result"
            });
          },
          i = t => {
            if (void 0 === t || !e.cancellationToken.cancelled || o) return;
            const r = s(t);
            return e.store.trackPendingWrite?.(r), r;
          };
        e.cancellationToken.onCancelled = () => {
          i(n);
        }, e.summarizationPromise.then(async t => {
          e.cancellationToken.cancelled ? await i(t) : n = t;
        }).catch(() => {});
      }
      function DEe(e) {
        let t;
        try {
          t = JSON.parse(e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED));
        } catch {
          return;
        }
        if ("object" != typeof t || null === t || Array.isArray(t) || !("async_original_tool_call_id" in t)) return;
        const r = t.async_original_tool_call_id;
        return "string" == typeof r && r.length > 0 ? r : void 0;
      }
      function NEe(e) {
        const t = e.toLowerCase().replace(/_/g, "");
        return "askquestion" === t || "multiplechoice" === t;
      }
      var FEe;