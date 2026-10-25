async function Ase(e, t, r, n, s, o, i, a, c, l = new Set()) {
        const u = e.get(pc) ? e.with(pc, !1) : e,
          {
            descriptor: d,
            writeToFileEnvelope: p,
            symbolicPathArguments: m
          } = function (e, t) {
            const r = t?.dynamicInvocationEnvelope,
              n = kse(e.args);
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
                arguments: kse(s?.args ?? wse(n.arguments))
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
              symbolicPathArguments: void 0 === s ? [] : (0, DG.IGV)(i ?? s.args)
            };
          }(t, r[t.toolName]),
          h = Tse(d),
          f = Cse(d),
          g = r[h],
          y = u.get(Dne);
        if (void 0 === g) {
          if (tse.warn(u, "nal.tool_call.failure", {
            toolCallId: d.toolCallId,
            toolName: "other",
            harnessToolName: yz,
            toolNameFromModel: h,
            errorClassification: "tool_not_found",
            team: Fne("unknown")
          }), ase.increment(u, 1, {
            toolName: "other",
            outcome: "tool_not_found",
            team: Fne("unknown"),
            mcp_version: "",
            ...Rd(u),
            ...Jd(u),
            ...Od(u),
            issubagent: rp(u) ? "true" : "false",
            isuserapikey: ep(u) ? "true" : "false",
            isdynamic: "false",
            "user.is_dev": tp(u) ? "true" : "false"
          }), Ep(u).trackToolCallResult(u, {
            toolName: "other",
            toolCallId: d.toolCallId,
            outcome: "tool_not_found"
          }), void 0 !== y) {
            const e = Date.now();
            qne(y, u, {
              toolCallId: d.toolCallId,
              toolIdentifier: "unknown",
              startedAtMs: e,
              endedAtMs: e,
              success: !1,
              errorClass: "tool_not_found"
            });
          }
          const e = {
            role: "tool",
            id: d.toolCallId,
            content: [{
              type: "tool-result",
              toolName: d.toolName,
              toolCallId: d.toolCallId,
              result: `Tool not found: ${h}. Available tools: ${[...new Set(Object.values(r).map(e => e.name))].join(", ")}`
            }]
          };
          return xse.add(e), e;
        }
        const w = Date.now(),
          v = a || gse("string" == typeof (_ = f) ? _ : JSON.stringify(_));
        var _;
        const b = void 0 !== d.effectiveNativeToolCall || l.has(h);
        let S = pse(g, f, b, h),
          k = dse(S),
          x = !1;
        const E = () => {
            x = !0, tse.info(u, "nal.tool_call.start", {
              ...k,
              toolCallId: d.toolCallId,
              toolName: S.loggedToolName,
              team: S.team
            }), Ep(u).trackToolCallStarted(u, {
              toolName: S.loggedToolName,
              toolCallId: d.toolCallId
            });
          },
          I = s,
          T = !0 === I.enableHookAdditionalContext,
          C = !0 === I.enableAgentStoreConflictNoticeCollector || !0 === I.enableAgentStoreConflictNotices,
          P = T ? [] : C ? function () {
            const e = [],
              t = e.push.bind(e);
            return e.push = (...e) => t(...e.filter(e => e.hookEventName === sse)), e;
          }() : void 0,
          A = u.with(rse, d.toolCallId).with(Zu, vz(g, h)),
          R = void 0 === d.effectiveNativeToolCall ? void 0 : vse(kse(d.args)?.arguments);
        void 0 !== R && dp(A, DQ.applied(void 0, {
          log: {
            repaired: R.repaired
          }
        }));
        const M = 0 === m.length ? g : {
          ...g,
          execute: () => Promise.reject(i0(h, m))
        };
        try {
          const e = (() => Iz(M, A, n, v, {
            ...s,
            toolCallId: d.toolCallId,
            ...(h === g.name ? {} : {
              executionAlias: h
            }),
            hookContextCollector: P
          }))().then(e => ({
            ok: !0,
            result: e
          }), e => ({
            ok: !1,
            error: e
          }));
          if (void 0 !== g.resolveToolCallTelemetry && void 0 !== c) try {
            const t = await Promise.race([c.then(e => ({
              source: "completedArgs",
              args: e
            })), e.then(e => ({
              source: "toolOutput",
              result: e
            }))]);
            "completedArgs" === t.source && (S = pse(g, t.args, b, h), k = dse(S));
          } catch {}
          E();
          const t = await e;
          if (!t.ok) throw t.error;
          const r = t.result,
            a = s,
            l = a.stateHandler?.getBlobStore?.(),
            m = {
              ...i,
              blobStore: l
            },
            _ = await Cz(u, g, r, m),
            x = r.result.toJson(),
            I = function (e) {
              const t = Une(e.systemReminders);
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
            }(void 0 === p || Ise(x) ? _ : await p.writeResultToFile(u, _, d.toolCallId)),
            C = {
              output: x,
              isError: I.isError
            },
            R = Date.now(),
            B = R - w;
          let D;
          const q = [];
          for (const e of I.content) "text" === e.type && q.push(e.text);
          q.length > 0 && (D = q.join("\n"));
          const N = "error" in r && r.error instanceof rW && u.canceled && (J = u.reason, O = d.toolCallId, "object" == typeof J && null !== J && "intentional" in J && !0 === J.intentional && "completedToolCallId" in J && J.completedToolCallId === O),
            F = !0 === I.isError && !N;
          let U;
          F && "error" in r && (U = r.errorClassification);
          const L = u.reason,
            $ = "error" in r && r.error instanceof rW ? r.error.abortReason : void 0,
            j = F && (u.canceled && vG(u.reason) || !0 === $?.intentional),
            G = F && "error" in r ? function (e) {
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
                  e.message.length > 0 && t.push(Gz(e.message, 2e4, !0).output);
                  const n = e.cause;
                  void 0 !== n && r.push(n);
                }
              }
              return Array.from(new Set(t));
            }(r.error);
            e.length > 0 && (C.rawErrorMessages = e);
            const t = await async function ({
                classification: e,
                args: t,
                completedArgs: r
              }) {
                return "invalid_args" !== e ? {} : {
                  argumentShape: Kne(await Vne(t, r))
                };
              }({
                classification: U,
                args: f,
                completedArgs: c
              }),
              n = {
                ...k,
                toolCallId: d.toolCallId,
                toolName: S.loggedToolName,
                durationMs: B,
                errorClassification: U,
                toolError: !0,
                intentionalAbort: j,
                abortReason: L?.reason ?? $?.reason,
                team: S.team,
                errorMessage: "string" == typeof D ? D : void 0,
                mcp_version: ose(S.loggedToolName),
                transientKind: G,
                ...Mne(r.error),
                ...t,
                ...NZ({
                  loggedToolName: S.loggedToolName,
                  error: r.error,
                  errorChainMessages: e,
                  renderedMessage: D
                })
              };
            j ? tse.info(u, "nal.tool_call.aborted", n) : U === Ez.ABORTED ? tse.warn(u, "nal.tool_call.aborted", {
              ...n,
              error: r.error
            }) : tse.error(u, "nal.tool_call.failure", r.error, n);
          } else tse.info(u, "nal.tool_call.success", {
            ...k,
            toolCallId: d.toolCallId,
            toolName: S.loggedToolName,
            durationMs: B,
            team: S.team,
            mcp_version: ose(S.loggedToolName),
            ...(N ? {
              completedByRunAbort: N,
              abortReason: L?.reason
            } : {})
          });
          o && (await o(u, I, S.loggedToolName, U));
          const z = function (e, t) {
            return t ? Ez.ABORTED : void 0 === e ? "success" : e.toString();
          }(U, j);
          Ep(u).trackToolCallResult(u, {
            toolName: S.loggedToolName,
            toolCallId: d.toolCallId,
            outcome: z
          });
          const W = S.team,
            H = ose(S.loggedToolName);
          ase.increment(u, 1, {
            toolName: S.loggedToolName,
            outcome: z,
            team: W,
            mcp_version: H,
            ...Rd(u),
            ...Jd(u),
            ...Od(u),
            issubagent: rp(u) ? "true" : "false",
            isuserapikey: ep(u) ? "true" : "false",
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": tp(u) ? "true" : "false"
          }), S.loggedToolName === nse && tse.info(u, "semantic search usage detected"), ise.histogram(u, B, {
            toolName: S.loggedToolName,
            outcome: z,
            team: W,
            mcp_version: H,
            ...Rd(u),
            ...Jd(u),
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": tp(u) ? "true" : "false"
          });
          const K = [...I.content],
            V = T || void 0 === P ? P ?? [] : P.filter(e => e.hookEventName === sse);
          return (0, NG.nB)(q, K, V), D = q.length > 0 ? q.join("\n") : D, void 0 !== y && qne(y, u, {
            toolCallId: d.toolCallId,
            toolIdentifier: S.toolIdentifier,
            startedAtMs: w,
            endedAtMs: R,
            success: !F,
            ...(F ? {
              errorClass: "error" in r ? One(r.error) : "tool_result_error",
              ...("error" in r ? ese(r.error) : {}),
              ...(j ? {
                errorClassification: Ez.ABORTED
              } : void 0 !== U ? {
                errorClassification: U.toString()
              } : {})
            } : {}),
            ...Bne(I)
          }), {
            role: "tool",
            id: d.toolCallId,
            content: [{
              type: "tool-result",
              toolName: d.toolName,
              toolCallId: d.toolCallId,
              result: D,
              experimental_content: K
            }],
            providerOptions: {
              cursor: {
                highLevelToolCallResult: C ?? {},
                ...(void 0 === G ? {} : {
                  transientKind: G
                })
              }
            }
          };
        } catch (e) {
          x || E();
          const t = Date.now(),
            r = t - w,
            n = e instanceof Error ? e.name : typeof e,
            s = e instanceof Error ? e.message : void 0,
            o = (0, yne._o)(e) ? "tool_not_found" : e instanceof nW ? e.classification : void 0;
          let i = void 0 !== o ? o : "error";
          const a = u.reason,
            c = u.canceled && vG(u.reason);
          if (e instanceof Q && !c) throw tse.info(u, "nal.tool_call.deferred", {
            ...k,
            toolCallId: d.toolCallId,
            toolName: S.loggedToolName,
            durationMs: r,
            errorName: n,
            team: S.team,
            mcp_version: ose(S.loggedToolName)
          }), e;
          if (e instanceof j || c) {
            tse[c ? "info" : "warn"](u, "nal.tool_call.aborted", {
              ...k,
              error: e,
              toolCallId: d.toolCallId,
              toolName: S.loggedToolName,
              durationMs: r,
              errorName: n,
              errorMessage: s,
              errorClassification: o,
              intentionalAbort: c,
              abortReason: a?.reason,
              team: S.team,
              mcp_version: ose(S.loggedToolName)
            }), i = "aborted";
          } else tse.error(u, "nal.tool_call.unexpected_error_not_user_visible", e, {
            ...k,
            toolCallId: d.toolCallId,
            toolName: S.loggedToolName,
            durationMs: r,
            errorName: n,
            errorMessage: s,
            errorClassification: o,
            team: S.team,
            mcp_version: ose(S.loggedToolName)
          });
          void 0 !== y && qne(y, u, {
            toolCallId: d.toolCallId,
            toolIdentifier: S.toolIdentifier,
            startedAtMs: w,
            endedAtMs: t,
            success: !1,
            errorClass: One(e),
            ...("error" === i ? {} : {
              errorClassification: i
            }),
            ...ese(e)
          });
          const l = S.team,
            p = ose(S.loggedToolName);
          throw ise.histogram(u, r, {
            toolName: S.loggedToolName,
            outcome: i,
            team: l,
            mcp_version: p,
            ...Rd(u),
            ...Jd(u),
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": tp(u) ? "true" : "false"
          }), ase.increment(u, 1, {
            toolName: S.loggedToolName,
            outcome: i,
            team: l,
            mcp_version: p,
            ...Rd(u),
            ...Jd(u),
            ...Od(u),
            issubagent: rp(u) ? "true" : "false",
            isuserapikey: ep(u) ? "true" : "false",
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": tp(u) ? "true" : "false"
          }), S.loggedToolName === nse && tse.info(u, "semantic search usage detected"), Ep(u).trackToolCallResult(u, {
            toolName: S.loggedToolName,
            toolCallId: d.toolCallId,
            outcome: i
          }), e;
        }
        var J, O;
      }
      function Rse(e) {
        return "text" === e.type || "reasoning" === e.type ? e.text.trim().length > 0 : "tool-call" === e.type || "file" === e.type;
      }
      function Mse(e) {
        return "text" === e.type ? e.text.trim().length > 0 : "tool-call" === e.type || "file" === e.type;
      }
      function Jse(e) {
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
      function Ose(e, t, r, n, s, o, i) {
        const a = i?.emitToolCallEvents ?? !0;
        let c = i?.executionToolMap;
        if (void 0 === c) {
          const e = {};
          for (const t of n) e[t.name] = t;
          c = e;
        }
        const l = Rz(n, s ?? Az(n)),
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
            dp(e.with(Zu, void 0 === r ? yz : vz(r, t)), mse.applied(void 0, {
              log: {
                limit: 500
              }
            }));
          }),
          y = e.get(Sne),
          w = void 0 === y ? g : async function* (e, t) {
            for await (const r of e) t(r.type), yield r;
          }(g, y),
          [v, _] = function (e) {
            const t = (0, wne.Jt)(),
              r = (0, wne.Jt)();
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
          b = (0, wne.Jt)(),
          S = (0, wne.Jt)(),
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
                    t instanceof Error && t.message.includes("WritableIterable is closed") || tse.error(e, "Error closing tool call stream", t);
                  }), i.add(n.toolCallId);
                  const s = c[n.toolName],
                    o = Zne(s);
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
                    m = void 0 === s ? void 0 : pse(s, u, !1, n.toolName),
                    h = void 0 === m || "unknown" === m.toolIdentifier ? "other" : m.toolIdentifier;
                  void 0 !== a && tse.warn(e, "nal.tool_call.args_parse_failure", {
                    toolCallId: n.toolCallId,
                    toolName: h,
                    harnessToolName: m?.harnessToolName ?? yz,
                    toolNameFromModel: n.toolName,
                    errorClassification: "invalid_args",
                    errorMessage: a instanceof Error ? a.message : String(a),
                    writtenByteLength: Buffer.byteLength(n.written, "utf8"),
                    containsArgMarkup: Lz(n.written),
                    team: m?.team ?? Fne("unknown")
                  });
                  const f = 0 === (r = n.written).length ? 0 : Math.floor(r.length / 4);
                  f > 0 && cse.histogram(e, f, {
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
                  tse.warn(e, "nal.tool_call.duplicate_inbound_id", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    chunkType: o.type,
                    disposition: "dropped"
                  }), lse.increment(e, 1, {
                    chunkType: o.type,
                    disposition: "dropped"
                  });
                  continue;
                }
                if (l) void 0 !== t && ("" === t.toolName ? t.toolName = o.toolName : (tse.warn(e, "nal.tool_call.duplicate_inbound_id", {
                  toolCallId: o.toolCallId,
                  toolName: o.toolName,
                  chunkType: o.type,
                  disposition: "merged"
                }), lse.increment(e, 1, {
                  chunkType: o.type,
                  disposition: "merged"
                })));else if (_(), t = new hse(o.toolCallId, o.toolName, a ? (0, wne.Jt)() : void 0), n = o.toolCallId, fse(e, r, c[o.toolName], t), void 0 !== t.inner) {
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
                  tse.warn(e, "nal.tool_call.duplicate_inbound_id", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    chunkType: o.type,
                    disposition: "dropped"
                  }), lse.increment(e, 1, {
                    chunkType: o.type,
                    disposition: "dropped"
                  });
                  continue;
                }
                if (o.toolCallId !== n) {
                  if (_(), t = new hse(o.toolCallId, o.toolName, a ? (0, wne.Jt)() : void 0), n = o.toolCallId, fse(e, r, c[o.toolName], t), void 0 !== t.inner) {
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
                content: Jse(l),
                id: d.id
              }) : d.messages.some(e => "assistant" === e.role && ("string" == typeof e.content ? e.content.trim().length > 0 : e.content.some(Rse))) && !function (e, t) {
                const r = new Set(e.flatMap(e => "assistant" === e.role && Array.isArray(e.content) ? e.content.flatMap(e => "tool-call" === e.type ? [e.toolCallId] : []) : []));
                return t.some(e => "tool-call" === e.type && !r.has(e.toolCallId));
              }(d.messages, l) ? u.push(...d.messages) : l.some(Mse) ? u.push({
                role: "assistant",
                content: Jse(l),
                id: d.id
              }) : u.push(...d.messages);
            } catch (e) {
              const r = e instanceof Error ? e : new Error("Unknown error"),
                n = t,
                s = void 0 === n || n.written.length > 0 && !Zne(c[n.toolName]) && !function (e) {
                  try {
                    return JSON.parse(e), !0;
                  } catch {
                    return !1;
                  }
                }(n.written);
              (!a || 0 === i.size && s) && Xne.add(r), _(), k(), await h;
              const o = [];
              o.push({
                role: "assistant",
                content: Jse(l),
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
          x = m.invocationId.catch(e => {
            if (f) return r.invocationId;
            throw e;
          });
        return x.catch(() => {}), {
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
          invocationId: x,
          toolCallsCapped: () => f
        };
      }
      function Bse(e) {
        return Array.isArray(e) ? {
          modelVisibleTools: e,
          additionalExecutableTools: []
        } : e;
      }