async function Tx(e, t, r, n, s, a, c, u, d, p = new Set()) {
        const m = e.get(l.fk) ? e.with(l.fk, !1) : e,
          {
            descriptor: h,
            writeToFileEnvelope: f,
            symbolicPathArguments: g
          } = function (e, t) {
            const r = t?.dynamicInvocationEnvelope,
              n = bx(e.args);
            if (void 0 === r || void 0 === n) return {
              descriptor: e,
              writeToFileEnvelope: void 0,
              symbolicPathArguments: []
            };
            const s = e.effectiveNativeToolCall,
              {
                writeToFile: o,
                arguments: i
              } = r.readWriteToFile({
                ...n,
                arguments: bx(s?.args ?? gx(n.arguments))
              });
            return {
              descriptor: void 0 !== s && void 0 !== i ? {
                ...e,
                effectiveNativeToolCall: {
                  ...s,
                  args: i
                }
              } : e,
              writeToFileEnvelope: o ? r : void 0,
              symbolicPathArguments: void 0 === s ? [] : (0, gt.IGV)(i ?? s.args)
            };
          }(t, r[t.toolName]),
          y = xx(h),
          w = Ex(h),
          v = r[y],
          _ = m.get(JI);
        if (void 0 === v) {
          if (XI.warn(m, "nal.tool_call.failure", {
            toolCallId: h.toolCallId,
            toolName: "other",
            harnessToolName: Qt,
            toolNameFromModel: y,
            errorClassification: "tool_not_found",
            team: DI("unknown")
          }), ox.increment(m, 1, {
            toolName: "other",
            outcome: "tool_not_found",
            team: DI("unknown"),
            mcp_version: "",
            ...(0, O.Kw)(m),
            ...(0, O.xs)(m),
            ...(0, O.vB)(m),
            issubagent: (0, O.jg)(m) ? "true" : "false",
            isuserapikey: (0, O.o8)(m) ? "true" : "false",
            isdynamic: "false",
            "user.is_dev": (0, O.bx)(m) ? "true" : "false"
          }), se(m).trackToolCallResult(m, {
            toolName: "other",
            toolCallId: h.toolCallId,
            outcome: "tool_not_found"
          }), void 0 !== _) {
            const e = Date.now();
            RI(_, m, {
              toolCallId: h.toolCallId,
              toolIdentifier: "unknown",
              startedAtMs: e,
              endedAtMs: e,
              success: !1,
              errorClass: "tool_not_found"
            });
          }
          const e = {
            role: "tool",
            id: h.toolCallId,
            content: [{
              type: "tool-result",
              toolName: h.toolName,
              toolCallId: h.toolCallId,
              result: `Tool not found: ${y}. Available tools: ${[...new Set(Object.values(r).map(e => e.name))].join(", ")}`
            }]
          };
          return Sx.add(e), e;
        }
        const b = Date.now(),
          S = u || hx("string" == typeof (k = w) ? k : JSON.stringify(k));
        var k;
        const I = void 0 !== h.effectiveNativeToolCall || p.has(y);
        let x = ux(v, w, I, y),
          E = lx(x),
          C = !1;
        const T = () => {
            C = !0, XI.info(m, "nal.tool_call.start", {
              ...E,
              toolCallId: h.toolCallId,
              toolName: x.loggedToolName,
              team: x.team
            }), se(m).trackToolCallStarted(m, {
              toolName: x.loggedToolName,
              toolCallId: h.toolCallId
            });
          },
          P = s,
          A = !0 === P.enableHookAdditionalContext,
          J = !0 === P.enableAgentStoreConflictNoticeCollector || !0 === P.enableAgentStoreConflictNotices,
          R = A ? [] : J ? function () {
            const e = [],
              t = e.push.bind(e);
            return e.push = (...e) => t(...e.filter(e => e.hookEventName === rx)), e;
          }() : void 0,
          B = m.with(ex, h.toolCallId).with(q, er(v, y)),
          M = void 0 === h.effectiveNativeToolCall ? void 0 : yx(bx(h.args)?.arguments);
        void 0 !== M && j(B, Pc.applied(void 0, {
          log: {
            repaired: M.repaired
          }
        }));
        const D = 0 === g.length ? v : {
          ...v,
          execute: () => Promise.reject(nd(y, g))
        };
        try {
          const e = (() => ar(D, B, n, S, {
            ...s,
            toolCallId: h.toolCallId,
            ...(y === v.name ? {} : {
              executionAlias: y
            }),
            hookContextCollector: R
          }))().then(e => ({
            ok: !0,
            result: e
          }), e => ({
            ok: !1,
            error: e
          }));
          if (void 0 !== v.resolveToolCallTelemetry && void 0 !== d) try {
            const t = await Promise.race([d.then(e => ({
              source: "completedArgs",
              args: e
            })), e.then(e => ({
              source: "toolOutput",
              result: e
            }))]);
            "completedArgs" === t.source && (x = ux(v, t.args, I, y), E = lx(x));
          } catch {}
          T();
          const t = await e;
          if (!t.ok) throw t.error;
          const r = t.result,
            o = s,
            i = o.stateHandler?.getBlobStore?.(),
            l = {
              ...c,
              blobStore: i
            },
            u = await lr(m, v, r, l),
            p = r.result.toJson(),
            g = function (e) {
              const t = NI(e.systemReminders);
              if (0 === t.length) {
                if (void 0 === e.systemReminders) return e;
                const {
                  systemReminders: t,
                  ...r
                } = e;
                return r;
              }
              const r = t.join("\n\n"),
                n = [...e.content],
                s = n.findLastIndex(e => "text" === e.type);
              if (-1 === s) n.push({
                type: "text",
                text: r
              });else {
                const e = n[s];
                "text" === e?.type && (n[s] = {
                  type: "text",
                  text: `${e.text}\n\n${r}`
                });
              }
              return {
                content: n,
                isError: e.isError
              };
            }(void 0 === f || Ix(p) ? u : await f.writeResultToFile(m, u, h.toolCallId)),
            k = {
              output: p,
              isError: g.isError
            },
            C = Date.now(),
            P = C - b;
          let J;
          const M = [];
          for (const e of g.content) "text" === e.type && M.push(e.text);
          M.length > 0 && (J = M.join("\n"));
          const q = "error" in r && r.error instanceof Dr && m.canceled && (N = m.reason, U = h.toolCallId, "object" == typeof N && null !== N && "intentional" in N && !0 === N.intentional && "completedToolCallId" in N && N.completedToolCallId === U),
            F = !0 === g.isError && !q;
          let $;
          F && "error" in r && ($ = r.errorClassification);
          const L = m.reason,
            j = "error" in r && r.error instanceof Dr ? r.error.abortReason : void 0,
            G = F && (m.canceled && (0, Ke.Sc)(m.reason) || !0 === j?.intentional),
            z = F && "error" in r ? function (e) {
              if ("object" != typeof e || null === e) return;
              const t = e.toolCallTransientKind;
              return "string" == typeof t ? t : void 0;
            }(r.error) : void 0;
          if (F && "error" in r) {
            const e = function (e) {
              const t = [],
                r = [e],
                n = new Set();
              for (; r.length > 0;) {
                const e = r.shift();
                if (void 0 !== e && !n.has(e) && (n.add(e), e instanceof Error)) {
                  e.message.length > 0 && t.push(xr(e.message, 2e4, !0).output);
                  const n = e.cause;
                  void 0 !== n && r.push(n);
                }
              }
              return Array.from(new Set(t));
            }(r.error);
            e.length > 0 && (k.rawErrorMessages = e);
            const t = await async function ({
                classification: e,
                args: t,
                completedArgs: r
              }) {
                return "invalid_args" !== e ? {} : {
                  argumentShape: HI(await WI(t, r))
                };
              }({
                classification: $,
                args: w,
                completedArgs: d
              }),
              n = {
                ...E,
                toolCallId: h.toolCallId,
                toolName: x.loggedToolName,
                durationMs: P,
                errorClassification: $,
                toolError: !0,
                intentionalAbort: G,
                abortReason: L?.reason ?? j?.reason,
                team: x.team,
                errorMessage: "string" == typeof J ? J : void 0,
                mcp_version: nx(x.loggedToolName),
                transientKind: z,
                ...CI(r.error),
                ...t,
                ...qu({
                  loggedToolName: x.loggedToolName,
                  error: r.error,
                  errorChainMessages: e,
                  renderedMessage: J
                })
              };
            G ? XI.info(m, "nal.tool_call.aborted", n) : $ === ir.ABORTED ? XI.warn(m, "nal.tool_call.aborted", {
              ...n,
              error: r.error
            }) : XI.error(m, "nal.tool_call.failure", r.error, n);
          } else XI.info(m, "nal.tool_call.success", {
            ...E,
            toolCallId: h.toolCallId,
            toolName: x.loggedToolName,
            durationMs: P,
            team: x.team,
            mcp_version: nx(x.loggedToolName),
            ...(q ? {
              completedByRunAbort: q,
              abortReason: L?.reason
            } : {})
          });
          a && (await a(m, g, x.loggedToolName, $));
          const H = function (e, t) {
            return t ? ir.ABORTED : void 0 === e ? "success" : e.toString();
          }($, G);
          se(m).trackToolCallResult(m, {
            toolName: x.loggedToolName,
            toolCallId: h.toolCallId,
            outcome: H
          });
          const W = x.team,
            K = nx(x.loggedToolName);
          ox.increment(m, 1, {
            toolName: x.loggedToolName,
            outcome: H,
            team: W,
            mcp_version: K,
            ...(0, O.Kw)(m),
            ...(0, O.xs)(m),
            ...(0, O.vB)(m),
            issubagent: (0, O.jg)(m) ? "true" : "false",
            isuserapikey: (0, O.o8)(m) ? "true" : "false",
            isdynamic: x.isDynamic ? "true" : "false",
            "user.is_dev": (0, O.bx)(m) ? "true" : "false"
          }), x.loggedToolName === tx && XI.info(m, "semantic search usage detected"), sx.histogram(m, P, {
            toolName: x.loggedToolName,
            outcome: H,
            team: W,
            mcp_version: K,
            ...(0, O.Kw)(m),
            ...(0, O.xs)(m),
            isdynamic: x.isDynamic ? "true" : "false",
            "user.is_dev": (0, O.bx)(m) ? "true" : "false"
          });
          const V = [...g.content],
            Y = A || void 0 === R ? R ?? [] : R.filter(e => e.hookEventName === rx);
          return (0, wt.nB)(M, V, Y), J = M.length > 0 ? M.join("\n") : J, void 0 !== _ && RI(_, m, {
            toolCallId: h.toolCallId,
            toolIdentifier: x.toolIdentifier,
            startedAtMs: b,
            endedAtMs: C,
            success: !F,
            ...(F ? {
              errorClass: "error" in r ? PI(r.error) : "tool_result_error",
              ...("error" in r ? QI(r.error) : {}),
              ...(G ? {
                errorClassification: ir.ABORTED
              } : void 0 !== $ ? {
                errorClassification: $.toString()
              } : {})
            } : {}),
            ...AI(g)
          }), {
            role: "tool",
            id: h.toolCallId,
            content: [{
              type: "tool-result",
              toolName: h.toolName,
              toolCallId: h.toolCallId,
              result: J,
              experimental_content: V
            }],
            providerOptions: {
              cursor: {
                highLevelToolCallResult: k ?? {},
                ...(void 0 === z ? {} : {
                  transientKind: z
                })
              }
            }
          };
        } catch (e) {
          C || T();
          const t = Date.now(),
            r = t - b,
            n = e instanceof Error ? e.name : typeof e,
            s = e instanceof Error ? e.message : void 0,
            a = (0, pI._o)(e) ? "tool_not_found" : e instanceof Nr ? e.classification : void 0;
          let c = void 0 !== a ? a : "error";
          const l = m.reason,
            u = m.canceled && (0, Ke.Sc)(m.reason);
          if (e instanceof i.l4 && !u) throw XI.info(m, "nal.tool_call.deferred", {
            ...E,
            toolCallId: h.toolCallId,
            toolName: x.loggedToolName,
            durationMs: r,
            errorName: n,
            team: x.team,
            mcp_version: nx(x.loggedToolName)
          }), e;
          if (e instanceof o.Lm || u) {
            XI[u ? "info" : "warn"](m, "nal.tool_call.aborted", {
              ...E,
              error: e,
              toolCallId: h.toolCallId,
              toolName: x.loggedToolName,
              durationMs: r,
              errorName: n,
              errorMessage: s,
              errorClassification: a,
              intentionalAbort: u,
              abortReason: l?.reason,
              team: x.team,
              mcp_version: nx(x.loggedToolName)
            }), c = "aborted";
          } else XI.error(m, "nal.tool_call.unexpected_error_not_user_visible", e, {
            ...E,
            toolCallId: h.toolCallId,
            toolName: x.loggedToolName,
            durationMs: r,
            errorName: n,
            errorMessage: s,
            errorClassification: a,
            team: x.team,
            mcp_version: nx(x.loggedToolName)
          });
          void 0 !== _ && RI(_, m, {
            toolCallId: h.toolCallId,
            toolIdentifier: x.toolIdentifier,
            startedAtMs: b,
            endedAtMs: t,
            success: !1,
            errorClass: PI(e),
            ...("error" === c ? {} : {
              errorClassification: c
            }),
            ...QI(e)
          });
          const d = x.team,
            p = nx(x.loggedToolName);
          throw sx.histogram(m, r, {
            toolName: x.loggedToolName,
            outcome: c,
            team: d,
            mcp_version: p,
            ...(0, O.Kw)(m),
            ...(0, O.xs)(m),
            isdynamic: x.isDynamic ? "true" : "false",
            "user.is_dev": (0, O.bx)(m) ? "true" : "false"
          }), ox.increment(m, 1, {
            toolName: x.loggedToolName,
            outcome: c,
            team: d,
            mcp_version: p,
            ...(0, O.Kw)(m),
            ...(0, O.xs)(m),
            ...(0, O.vB)(m),
            issubagent: (0, O.jg)(m) ? "true" : "false",
            isuserapikey: (0, O.o8)(m) ? "true" : "false",
            isdynamic: x.isDynamic ? "true" : "false",
            "user.is_dev": (0, O.bx)(m) ? "true" : "false"
          }), x.loggedToolName === tx && XI.info(m, "semantic search usage detected"), se(m).trackToolCallResult(m, {
            toolName: x.loggedToolName,
            toolCallId: h.toolCallId,
            outcome: c
          }), e;
        }
        var N, U;
      }
      function Px(e) {
        return "text" === e.type || "reasoning" === e.type ? e.text.trim().length > 0 : "tool-call" === e.type || "file" === e.type;
      }
      function Ax(e) {
        return "text" === e.type ? e.text.trim().length > 0 : "tool-call" === e.type || "file" === e.type;
      }
      function Jx(e) {
        return e.flatMap(e => {
          if ("reasoning" !== e.type) return [e];
          if (!(!0 === e.providerOptions?.cursor?.isAlreadySummarizedThinking)) return [e];
          if (void 0 !== e.signature && e.signature.length > 0) {
            const t = e.providerOptions?.cursor?.modelName;
            if (void 0 === t) return [];
            return [{
              type: "redacted-reasoning",
              data: e.signature,
              providerOptions: {
                cursor: {
                  modelName: t
                }
              }
            }];
          }
          return [];
        });
      }
      function Rx(e, t, r, n, s, o, i) {
        const a = i?.emitToolCallEvents ?? !0;
        let c = i?.executionToolMap;
        if (void 0 === c) {
          const e = {};
          for (const t of n) e[t.name] = t;
          c = e;
        }
        const l = pr(n, s ?? dr(n)),
          u = i?.acceptedUnadvertisedToolNames ?? [],
          [d, p] = e.withCancel(),
          m = t.stream(d, r.invocationId, l, {
            acceptedUnadvertisedToolNames: u
          }),
          h = m.response.then(e => ({
            didReject: !1,
            response: e
          }), e => ({
            didReject: !0,
            error: e
          }));
        let f = !1;
        const g = async function* (e, t, r) {
            const n = new Set();
            let s = !1;
            try {
              for await (const o of e) if (!s) {
                if (("tool-call-streaming-start" === o.type || "tool-call-delta" === o.type || "tool-call" === o.type) && !n.has(o.toolCallId)) {
                  if (n.size >= t) {
                    s = !0, r(o.toolName);
                    continue;
                  }
                  n.add(o.toolCallId);
                }
                yield o;
              }
            } catch (e) {
              if (!s) throw e;
            }
          }(m.fullStream, 500, t => {
            f = !0, p(new Error("Model response passed the tool call limit"));
            const r = c[t];
            j(e.with(q, void 0 === r ? Qt : er(r, t)), dx.applied(void 0, {
              log: {
                limit: 500
              }
            }));
          }),
          y = e.get(yI),
          w = void 0 === y ? g : async function* (e, t) {
            for await (const r of e) t(r.type), yield r;
          }(g, y),
          [v, _] = function (e) {
            const t = (0, mI.Jt)(),
              r = (0, mI.Jt)();
            return async function () {
              try {
                for await (const n of e) await t.write(n), await r.write(n);
              } catch (e) {
                t.throw(e), r.throw(e);
              } finally {
                t.close(), r.close();
              }
            }().catch(e => {
              throw e;
            }), [t, r];
          }(w),
          b = (0, mI.Jt)(),
          S = (0, mI.Jt)(),
          k = (async () => {
            let t,
              n,
              s = !1;
            const i = new Set(),
              l = [],
              u = [];
            let d,
              p = !1,
              m = !1;
            const g = new Set(),
              y = new Set(),
              w = () => {
                if (p || !m) return;
                (a ? y : g).size > 0 || (p = !0, b.close(), S.close());
              },
              _ = () => {
                if (void 0 !== t) {
                  const n = t;
                  n.close().catch(t => {
                    t instanceof Error && t.message.includes("WritableIterable is closed") || XI.error(e, "Error closing tool call stream", t);
                  }), i.add(n.toolCallId);
                  const s = c[n.toolName],
                    o = ZI(s);
                  let a;
                  const u = (() => {
                      if (0 === n.written.length) return {};
                      if (o) return n.written;
                      try {
                        return JSON.parse(n.written);
                      } catch (e) {
                        return a = e, n.written;
                      }
                    })(),
                    d = {
                      type: "tool-call",
                      toolCallId: n.toolCallId,
                      toolName: n.toolName,
                      args: u
                    };
                  l.push(d), n.resolveArgs(u), n.resolveArgsText(n.written);
                  const p = {
                      toolCallId: n.toolCallId,
                      toolName: n.toolName,
                      args: u
                    },
                    m = void 0 === s ? void 0 : ux(s, u, !1, n.toolName),
                    h = void 0 === m || "unknown" === m.toolIdentifier ? "other" : m.toolIdentifier;
                  void 0 !== a && XI.warn(e, "nal.tool_call.args_parse_failure", {
                    toolCallId: n.toolCallId,
                    toolName: h,
                    harnessToolName: m?.harnessToolName ?? Qt,
                    toolNameFromModel: n.toolName,
                    errorClassification: "invalid_args",
                    errorMessage: a instanceof Error ? a.message : String(a),
                    writtenByteLength: Buffer.byteLength(n.written, "utf8"),
                    containsArgMarkup: Sr(n.written),
                    team: m?.team ?? DI("unknown")
                  });
                  const f = 0 === (r = n.written).length ? 0 : Math.floor(r.length / 4);
                  f > 0 && ix.histogram(e, f, {
                    tool_name: h
                  });
                  const y = b.write(p).catch(() => {});
                  g.add(y), y.finally(() => {
                    g.delete(y), w();
                  });
                }
                var r;
              },
              k = () => {
                m = !0, w();
              };
            try {
              for await (const o of v) if ("text-delta" === o.type) {
                if (0 === o.textDelta.length) continue;
                const e = l.at(-1);
                void 0 !== e && "text" === e.type ? e.text += o.textDelta : l.push({
                  type: "text",
                  text: o.textDelta
                });
              } else if ("reasoning" === o.type) {
                const e = o.providerOptions,
                  t = l.at(-1);
                if (void 0 !== t && "reasoning" === t.type && void 0 === t.signature) {
                  t.text += o.textDelta;
                  const r = e?.cursor;
                  !0 !== r?.isAlreadySummarizedThinking && void 0 === r?.modelName || (t.providerOptions = {
                    ...(t.providerOptions ?? {}),
                    cursor: {
                      ...(t.providerOptions?.cursor ?? {}),
                      ...(!0 === r.isAlreadySummarizedThinking ? {
                        isAlreadySummarizedThinking: !0
                      } : {}),
                      ...(void 0 !== r.modelName ? {
                        modelName: r.modelName
                      } : {})
                    }
                  });
                } else l.push({
                  type: "reasoning",
                  text: o.textDelta,
                  ...(void 0 !== e ? {
                    providerOptions: e
                  } : {})
                });
              } else if ("redacted-reasoning" === o.type) {
                const e = o.providerOptions,
                  t = l.at(-1);
                void 0 !== t && "redacted-reasoning" === t.type ? (t.data += o.data, void 0 !== e?.cursor?.modelName && (t.providerOptions = {
                  ...(t.providerOptions ?? {}),
                  cursor: {
                    ...(t.providerOptions?.cursor ?? {}),
                    modelName: e.cursor.modelName
                  }
                })) : l.push({
                  type: "redacted-reasoning",
                  data: o.data,
                  ...(void 0 !== e ? {
                    providerOptions: e
                  } : {})
                });
              } else if ("reasoning-signature" === o.type) {
                const e = l.at(-1);
                void 0 !== e && "reasoning" === e.type && (void 0 === e.signature ? e.signature = o.signature : l.push({
                  type: "reasoning",
                  text: "",
                  signature: o.signature
                }));
              } else if ("tool-call-streaming-start" === o.type) {
                const l = o.toolCallId === n;
                if (s || (s = !0), i.has(o.toolCallId)) {
                  XI.warn(e, "nal.tool_call.duplicate_inbound_id", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    chunkType: o.type,
                    disposition: "dropped"
                  }), ax.increment(e, 1, {
                    chunkType: o.type,
                    disposition: "dropped"
                  });
                  continue;
                }
                if (l) void 0 !== t && ("" === t.toolName ? t.toolName = o.toolName : (XI.warn(e, "nal.tool_call.duplicate_inbound_id", {
                  toolCallId: o.toolCallId,
                  toolName: o.toolName,
                  chunkType: o.type,
                  disposition: "merged"
                }), ax.increment(e, 1, {
                  chunkType: o.type,
                  disposition: "merged"
                })));else if (_(), t = new px(o.toolCallId, o.toolName, a ? (0, mI.Jt)() : void 0), n = o.toolCallId, mx(e, r, c[o.toolName], t), void 0 !== t.inner) {
                  const e = S.write({
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    argsStream: t.inner,
                    completedArgs: t.completedArgs,
                    completedArgsText: t.completedArgsText
                  }).catch(() => {});
                  y.add(e), e.finally(() => {
                    y.delete(e), w();
                  });
                }
              } else if ("tool-call-delta" === o.type || "tool-call" === o.type) {
                if (s || (s = !0), i.has(o.toolCallId)) {
                  XI.warn(e, "nal.tool_call.duplicate_inbound_id", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    chunkType: o.type,
                    disposition: "dropped"
                  }), ax.increment(e, 1, {
                    chunkType: o.type,
                    disposition: "dropped"
                  });
                  continue;
                }
                if (o.toolCallId !== n) {
                  if (_(), t = new px(o.toolCallId, o.toolName, a ? (0, mI.Jt)() : void 0), n = o.toolCallId, mx(e, r, c[o.toolName], t), void 0 !== t.inner) {
                    const e = S.write({
                      toolCallId: o.toolCallId,
                      toolName: o.toolName,
                      argsStream: t.inner,
                      completedArgs: t.completedArgs,
                      completedArgsText: t.completedArgsText
                    }).catch(() => {});
                    y.add(e), e.finally(() => {
                      y.delete(e), w();
                    });
                  }
                  if ("tool-call-delta" === o.type) await t.write(e, o.argsTextDelta);else {
                    const r = "string" == typeof o.args ? o.args : JSON.stringify(o.args);
                    await t.complete(e, r), _(), t = void 0, n = void 0;
                  }
                } else {
                  if (void 0 === t) throw new Error("No current stream found");
                  if ("tool-call-delta" === o.type) await t.write(e, o.argsTextDelta);else {
                    const r = "string" == typeof o.args ? o.args : JSON.stringify(o.args);
                    await t.complete(e, r), _(), t = void 0, n = void 0;
                  }
                }
              }
              _(), k();
              const o = await h;
              if (o.didReject && !f) throw o.error;
              d = o.didReject ? {
                id: r.invocationId,
                modelId: "",
                timestamp: new Date(),
                headers: {},
                messages: []
              } : o.response, f ? u.push({
                role: "assistant",
                content: Jx(l),
                id: d.id
              }) : d.messages.some(e => "assistant" === e.role && ("string" == typeof e.content ? e.content.trim().length > 0 : e.content.some(Px))) && !function (e, t) {
                const r = new Set(e.flatMap(e => "assistant" === e.role && Array.isArray(e.content) ? e.content.flatMap(e => "tool-call" === e.type ? [e.toolCallId] : []) : []));
                return t.some(e => "tool-call" === e.type && !r.has(e.toolCallId));
              }(d.messages, l) ? u.push(...d.messages) : l.some(Ax) ? u.push({
                role: "assistant",
                content: Jx(l),
                id: d.id
              }) : u.push(...d.messages);
            } catch (e) {
              const r = e instanceof Error ? e : new Error("Unknown error"),
                n = t,
                s = void 0 === n || n.written.length > 0 && !ZI(c[n.toolName]) && !function (e) {
                  try {
                    return JSON.parse(e), !0;
                  } catch {
                    return !1;
                  }
                }(n.written);
              (!a || 0 === i.size && s) && YI.add(r), _(), k(), await h;
              const o = [];
              o.push({
                role: "assistant",
                content: Jx(l),
                id: "1"
              }), d = {
                error: r,
                messages: o,
                id: "1",
                timestamp: new Date(),
                modelId: "1",
                headers: {}
              }, u.push(...o);
            }
            return o && (await o(u.map(e => JSON.stringify(e)))), {
              ...d,
              messages: u
            };
          })(),
          I = m.invocationId.catch(e => {
            if (f) return r.invocationId;
            throw e;
          });
        return I.catch(() => {}), {
          fullStream: _,
          toolCalls: b,
          toolCallEvents: S,
          response: k,
          usage: m.usage.catch(() => ({
            totalTokens: 0,
            promptTokens: 0,
            completionTokens: 0
          })),
          extendedUsage: m.extendedUsage.catch(() => ({
            inputTokens: 0,
            outputTokens: 0,
            cacheReadTokens: 0,
            cacheWriteTokens: 0,
            maxTokens: 0
          })),
          providerMetadata: m.providerMetadata.catch(() => {}),
          invocationId: I,
          toolCallsCapped: () => f
        };
      }
      function Bx(e) {
        return Array.isArray(e) ? {
          modelVisibleTools: e,
          additionalExecutableTools: []
        } : e;
      }