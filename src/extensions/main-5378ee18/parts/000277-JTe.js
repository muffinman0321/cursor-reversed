async function JTe(e, t, r, n, o, s, i, a, l, c = new Set()) {
        const u = e.get(Yc) ? e.with(Yc, !1) : e,
          {
            descriptor: d,
            writeToFileEnvelope: p,
            symbolicPathArguments: h
          } = function (e, t) {
            const r = t?.dynamicInvocationEnvelope,
              n = FTe(e.args);
            if (void 0 === r || void 0 === n) return {
              descriptor: e,
              writeToFileEnvelope: void 0,
              symbolicPathArguments: []
            };
            const o = e.effectiveNativeToolCall,
              {
                writeToFile: s,
                arguments: i
              } = r.readWriteToFile({
                ...n,
                arguments: FTe(o?.args ?? MTe(n.arguments))
              });
            return {
              descriptor: void 0 !== o && void 0 !== i ? {
                ...e,
                effectiveNativeToolCall: {
                  ...o,
                  args: i
                }
              } : e,
              writeToFileEnvelope: s ? r : void 0,
              symbolicPathArguments: void 0 === o ? [] : (0, GW.IGV)(i ?? o.args)
            };
          }(t, r[t.toolName]),
          m = $Te(d),
          f = qTe(d),
          g = r[m],
          y = u.get(Vke);
        if (void 0 === g) {
          if (mTe.warn(u, "nal.tool_call.failure", {
            toolCallId: d.toolCallId,
            toolName: "other",
            harnessToolName: tY,
            toolNameFromModel: m,
            errorClassification: "tool_not_found",
            team: Xke("unknown")
          }), bTe.increment(u, 1, {
            toolName: "other",
            outcome: "tool_not_found",
            team: Xke("unknown"),
            mcp_version: "",
            ...um(u),
            ...pm(u),
            ...hm(u),
            issubagent: Nm(u) ? "true" : "false",
            isuserapikey: Om(u) ? "true" : "false",
            isdynamic: "false",
            "user.is_dev": Dm(u) ? "true" : "false"
          }), lf(u).trackToolCallResult(u, {
            toolName: "other",
            toolCallId: d.toolCallId,
            outcome: "tool_not_found"
          }), void 0 !== y) {
            const e = Date.now();
            Kke(y, u, {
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
              result: `Tool not found: ${m}. Available tools: ${[...new Set(Object.values(r).map(e => e.name))].join(", ")}`
            }]
          };
          return LTe.add(e), e;
        }
        const v = Date.now(),
          w = a || ATe("string" == typeof (b = f) ? b : JSON.stringify(b));
        var b;
        const _ = void 0 !== d.effectiveNativeToolCall || c.has(m);
        let S = TTe(g, f, _, m),
          x = kTe(S),
          k = !1;
        const T = () => {
            k = !0, mTe.info(u, "nal.tool_call.start", {
              ...x,
              toolCallId: d.toolCallId,
              toolName: S.loggedToolName,
              team: S.team
            }), lf(u).trackToolCallStarted(u, {
              toolName: S.loggedToolName,
              toolCallId: d.toolCallId
            });
          },
          E = o,
          C = !0 === E.enableHookAdditionalContext,
          I = !0 === E.enableAgentStoreConflictNoticeCollector || !0 === E.enableAgentStoreConflictNotices,
          A = C ? [] : I ? function () {
            const e = [],
              t = e.push.bind(e);
            return e.push = (...e) => t(...e.filter(e => e.hookEventName === yTe)), e;
          }() : void 0,
          P = u.with(fTe, d.toolCallId).with(Rh, nY(g, m)),
          M = void 0 === d.effectiveNativeToolCall ? void 0 : RTe(FTe(d.args)?.arguments);
        void 0 !== M && zm(P, Z0.applied(void 0, {
          log: {
            repaired: M.repaired
          }
        }));
        const R = 0 === h.length ? g : {
          ...g,
          execute: () => Promise.reject(S4(m, h))
        };
        try {
          const e = (() => uY(R, P, n, w, {
            ...o,
            toolCallId: d.toolCallId,
            ...(m === g.name ? {} : {
              executionAlias: m
            }),
            hookContextCollector: A
          }))().then(e => ({
            ok: !0,
            result: e
          }), e => ({
            ok: !1,
            error: e
          }));
          if (void 0 !== g.resolveToolCallTelemetry && void 0 !== l) try {
            const t = await Promise.race([l.then(e => ({
              source: "completedArgs",
              args: e
            })), e.then(e => ({
              source: "toolOutput",
              result: e
            }))]);
            "completedArgs" === t.source && (S = TTe(g, t.args, _, m), x = kTe(S));
          } catch {}
          T();
          const t = await e;
          if (!t.ok) throw t.error;
          const r = t.result,
            a = o,
            c = a.stateHandler?.getBlobStore?.(),
            h = {
              ...i,
              blobStore: c
            },
            b = await pY(u, g, r, h),
            k = r.result.toJson(),
            E = function (e) {
              const t = Qke(e.systemReminders);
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
                o = n.findLastIndex(e => "text" === e.type);
              if (-1 === o) n.push({
                type: "text",
                text: r
              });else {
                const e = n[o];
                "text" === e?.type && (n[o] = {
                  type: "text",
                  text: `${e.text}\n\n${r}`
                });
              }
              return {
                content: n,
                isError: e.isError
              };
            }(void 0 === p || BTe(k) ? b : await p.writeResultToFile(u, b, d.toolCallId)),
            I = {
              output: k,
              isError: E.isError
            },
            M = Date.now(),
            N = M - v;
          let F;
          const L = [];
          for (const e of E.content) "text" === e.type && L.push(e.text);
          L.length > 0 && (F = L.join("\n"));
          const U = "error" in r && r.error instanceof $Y && u.canceled && (O = u.reason, D = d.toolCallId, "object" == typeof O && null !== O && "intentional" in O && !0 === O.intentional && "completedToolCallId" in O && O.completedToolCallId === D),
            B = !0 === E.isError && !U;
          let $;
          B && "error" in r && ($ = r.errorClassification);
          const q = u.reason,
            j = "error" in r && r.error instanceof $Y ? r.error.abortReason : void 0,
            J = B && (u.canceled && qW(u.reason) || !0 === j?.intentional),
            z = B && "error" in r ? function (e) {
              if ("object" != typeof e || null === e) return;
              const t = e.toolCallTransientKind;
              return "string" == typeof t ? t : void 0;
            }(r.error) : void 0;
          if (B && "error" in r) {
            const e = function (e) {
              const t = [],
                r = [e],
                n = new Set();
              for (; r.length > 0;) {
                const e = r.shift();
                if (void 0 !== e && !n.has(e) && (n.add(e), e instanceof Error)) {
                  e.message.length > 0 && t.push(IY(e.message, 2e4, !0).output);
                  const n = e.cause;
                  void 0 !== n && r.push(n);
                }
              }
              return Array.from(new Set(t));
            }(r.error);
            e.length > 0 && (I.rawErrorMessages = e);
            const t = await async function ({
                classification: e,
                args: t,
                completedArgs: r
              }) {
                return "invalid_args" !== e ? {} : {
                  argumentShape: aTe(await lTe(t, r))
                };
              }({
                classification: $,
                args: f,
                completedArgs: l
              }),
              n = {
                ...x,
                toolCallId: d.toolCallId,
                toolName: S.loggedToolName,
                durationMs: N,
                errorClassification: $,
                toolError: !0,
                intentionalAbort: J,
                abortReason: q?.reason ?? j?.reason,
                team: S.team,
                errorMessage: "string" == typeof F ? F : void 0,
                mcp_version: vTe(S.loggedToolName),
                transientKind: z,
                ...Hke(r.error),
                ...t,
                ...e4({
                  loggedToolName: S.loggedToolName,
                  error: r.error,
                  errorChainMessages: e,
                  renderedMessage: F
                })
              };
            J ? mTe.info(u, "nal.tool_call.aborted", n) : $ === cY.ABORTED ? mTe.warn(u, "nal.tool_call.aborted", {
              ...n,
              error: r.error
            }) : mTe.error(u, "nal.tool_call.failure", r.error, n);
          } else mTe.info(u, "nal.tool_call.success", {
            ...x,
            toolCallId: d.toolCallId,
            toolName: S.loggedToolName,
            durationMs: N,
            team: S.team,
            mcp_version: vTe(S.loggedToolName),
            ...(U ? {
              completedByRunAbort: U,
              abortReason: q?.reason
            } : {})
          });
          s && (await s(u, E, S.loggedToolName, $));
          const H = function (e, t) {
            return t ? cY.ABORTED : void 0 === e ? "success" : e.toString();
          }($, J);
          lf(u).trackToolCallResult(u, {
            toolName: S.loggedToolName,
            toolCallId: d.toolCallId,
            outcome: H
          });
          const W = S.team,
            G = vTe(S.loggedToolName);
          bTe.increment(u, 1, {
            toolName: S.loggedToolName,
            outcome: H,
            team: W,
            mcp_version: G,
            ...um(u),
            ...pm(u),
            ...hm(u),
            issubagent: Nm(u) ? "true" : "false",
            isuserapikey: Om(u) ? "true" : "false",
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": Dm(u) ? "true" : "false"
          }), S.loggedToolName === gTe && mTe.info(u, "semantic search usage detected"), wTe.histogram(u, N, {
            toolName: S.loggedToolName,
            outcome: H,
            team: W,
            mcp_version: G,
            ...um(u),
            ...pm(u),
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": Dm(u) ? "true" : "false"
          });
          const Y = [...E.content];
          return hG(L, Y, C || void 0 === A ? A ?? [] : A.filter(e => e.hookEventName === yTe)), F = L.length > 0 ? L.join("\n") : F, void 0 !== y && Kke(y, u, {
            toolCallId: d.toolCallId,
            toolIdentifier: S.toolIdentifier,
            startedAtMs: v,
            endedAtMs: M,
            success: !B,
            ...(B ? {
              errorClass: "error" in r ? Gke(r.error) : "tool_result_error",
              ...("error" in r ? hTe(r.error) : {}),
              ...(J ? {
                errorClassification: cY.ABORTED
              } : void 0 !== $ ? {
                errorClassification: $.toString()
              } : {})
            } : {}),
            ...Yke(E)
          }), {
            role: "tool",
            id: d.toolCallId,
            content: [{
              type: "tool-result",
              toolName: d.toolName,
              toolCallId: d.toolCallId,
              result: F,
              experimental_content: Y
            }],
            providerOptions: {
              cursor: {
                highLevelToolCallResult: I ?? {},
                ...(void 0 === z ? {} : {
                  transientKind: z
                })
              }
            }
          };
        } catch (e) {
          k || T();
          const t = Date.now(),
            r = t - v,
            n = e instanceof Error ? e.name : typeof e,
            o = e instanceof Error ? e.message : void 0,
            s = Ppe(e) ? "tool_not_found" : e instanceof qY ? e.classification : void 0;
          let i = void 0 !== s ? s : "error";
          const a = u.reason,
            l = u.canceled && qW(u.reason);
          if (e instanceof Ke && !l) throw mTe.info(u, "nal.tool_call.deferred", {
            ...x,
            toolCallId: d.toolCallId,
            toolName: S.loggedToolName,
            durationMs: r,
            errorName: n,
            team: S.team,
            mcp_version: vTe(S.loggedToolName)
          }), e;
          if (e instanceof Je || l) {
            mTe[l ? "info" : "warn"](u, "nal.tool_call.aborted", {
              ...x,
              error: e,
              toolCallId: d.toolCallId,
              toolName: S.loggedToolName,
              durationMs: r,
              errorName: n,
              errorMessage: o,
              errorClassification: s,
              intentionalAbort: l,
              abortReason: a?.reason,
              team: S.team,
              mcp_version: vTe(S.loggedToolName)
            }), i = "aborted";
          } else mTe.error(u, "nal.tool_call.unexpected_error_not_user_visible", e, {
            ...x,
            toolCallId: d.toolCallId,
            toolName: S.loggedToolName,
            durationMs: r,
            errorName: n,
            errorMessage: o,
            errorClassification: s,
            team: S.team,
            mcp_version: vTe(S.loggedToolName)
          });
          void 0 !== y && Kke(y, u, {
            toolCallId: d.toolCallId,
            toolIdentifier: S.toolIdentifier,
            startedAtMs: v,
            endedAtMs: t,
            success: !1,
            errorClass: Gke(e),
            ...("error" === i ? {} : {
              errorClassification: i
            }),
            ...hTe(e)
          });
          const c = S.team,
            p = vTe(S.loggedToolName);
          throw wTe.histogram(u, r, {
            toolName: S.loggedToolName,
            outcome: i,
            team: c,
            mcp_version: p,
            ...um(u),
            ...pm(u),
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": Dm(u) ? "true" : "false"
          }), bTe.increment(u, 1, {
            toolName: S.loggedToolName,
            outcome: i,
            team: c,
            mcp_version: p,
            ...um(u),
            ...pm(u),
            ...hm(u),
            issubagent: Nm(u) ? "true" : "false",
            isuserapikey: Om(u) ? "true" : "false",
            isdynamic: S.isDynamic ? "true" : "false",
            "user.is_dev": Dm(u) ? "true" : "false"
          }), S.loggedToolName === gTe && mTe.info(u, "semantic search usage detected"), lf(u).trackToolCallResult(u, {
            toolName: S.loggedToolName,
            toolCallId: d.toolCallId,
            outcome: i
          }), e;
        }
        var O, D;
      }
      function zTe(e) {
        return "text" === e.type || "reasoning" === e.type ? e.text.trim().length > 0 : "tool-call" === e.type || "file" === e.type;
      }
      function HTe(e) {
        return "text" === e.type ? e.text.trim().length > 0 : "tool-call" === e.type || "file" === e.type;
      }
      function WTe(e) {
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
      function GTe(e, t, r, n, o, s, i) {
        const a = i?.emitToolCallEvents ?? !0;
        let l = i?.executionToolMap;
        if (void 0 === l) {
          const e = {};
          for (const t of n) e[t.name] = t;
          l = e;
        }
        const c = fY(n, o ?? mY(n)),
          u = i?.acceptedUnadvertisedToolNames ?? [],
          [d, p] = e.withCancel(),
          h = t.stream(d, r.invocationId, c, {
            acceptedUnadvertisedToolNames: u
          }),
          m = h.response.then(e => ({
            didReject: !1,
            response: e
          }), e => ({
            didReject: !0,
            error: e
          }));
        let f = !1;
        const g = async function* (e, t, r) {
            const n = new Set();
            let o = !1;
            try {
              for await (const s of e) if (!o) {
                if (("tool-call-streaming-start" === s.type || "tool-call-delta" === s.type || "tool-call" === s.type) && !n.has(s.toolCallId)) {
                  if (n.size >= t) {
                    o = !0, r(s.toolName);
                    continue;
                  }
                  n.add(s.toolCallId);
                }
                yield s;
              }
            } catch (e) {
              if (!o) throw e;
            }
          }(h.fullStream, 500, t => {
            f = !0, p(new Error("Model response passed the tool call limit"));
            const r = l[t];
            zm(e.with(Rh, void 0 === r ? tY : nY(r, t)), ETe.applied(void 0, {
              log: {
                limit: 500
              }
            }));
          }),
          y = e.get(Nke),
          v = void 0 === y ? g : async function* (e, t) {
            for await (const r of e) t(r.type), yield r;
          }(g, y),
          [w, b] = function (e) {
            const t = (0, Zhe.Jt)(),
              r = (0, Zhe.Jt)();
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
          }(v),
          _ = (0, Zhe.Jt)(),
          S = (0, Zhe.Jt)(),
          x = (async () => {
            let t,
              n,
              o = !1;
            const i = new Set(),
              c = [],
              u = [];
            let d,
              p = !1,
              h = !1;
            const g = new Set(),
              y = new Set(),
              v = () => {
                if (p || !h) return;
                (a ? y : g).size > 0 || (p = !0, _.close(), S.close());
              },
              b = () => {
                if (void 0 !== t) {
                  const n = t;
                  n.close().catch(t => {
                    t instanceof Error && t.message.includes("WritableIterable is closed") || mTe.error(e, "Error closing tool call stream", t);
                  }), i.add(n.toolCallId);
                  const o = l[n.toolName],
                    s = pTe(o);
                  let a;
                  const u = (() => {
                      if (0 === n.written.length) return {};
                      if (s) return n.written;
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
                  c.push(d), n.resolveArgs(u), n.resolveArgsText(n.written);
                  const p = {
                      toolCallId: n.toolCallId,
                      toolName: n.toolName,
                      args: u
                    },
                    h = void 0 === o ? void 0 : TTe(o, u, !1, n.toolName),
                    m = void 0 === h || "unknown" === h.toolIdentifier ? "other" : h.toolIdentifier;
                  void 0 !== a && mTe.warn(e, "nal.tool_call.args_parse_failure", {
                    toolCallId: n.toolCallId,
                    toolName: m,
                    harnessToolName: h?.harnessToolName ?? tY,
                    toolNameFromModel: n.toolName,
                    errorClassification: "invalid_args",
                    errorMessage: a instanceof Error ? a.message : String(a),
                    writtenByteLength: Buffer.byteLength(n.written, "utf8"),
                    containsArgMarkup: TY(n.written),
                    team: h?.team ?? Xke("unknown")
                  });
                  const f = 0 === (r = n.written).length ? 0 : Math.floor(r.length / 4);
                  f > 0 && _Te.histogram(e, f, {
                    tool_name: m
                  });
                  const y = _.write(p).catch(() => {});
                  g.add(y), y.finally(() => {
                    g.delete(y), v();
                  });
                }
                var r;
              },
              x = () => {
                h = !0, v();
              };
            try {
              for await (const s of w) if ("text-delta" === s.type) {
                if (0 === s.textDelta.length) continue;
                const e = c.at(-1);
                void 0 !== e && "text" === e.type ? e.text += s.textDelta : c.push({
                  type: "text",
                  text: s.textDelta
                });
              } else if ("reasoning" === s.type) {
                const e = s.providerOptions,
                  t = c.at(-1);
                if (void 0 !== t && "reasoning" === t.type && void 0 === t.signature) {
                  t.text += s.textDelta;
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
                } else c.push({
                  type: "reasoning",
                  text: s.textDelta,
                  ...(void 0 !== e ? {
                    providerOptions: e
                  } : {})
                });
              } else if ("redacted-reasoning" === s.type) {
                const e = s.providerOptions,
                  t = c.at(-1);
                void 0 !== t && "redacted-reasoning" === t.type ? (t.data += s.data, void 0 !== e?.cursor?.modelName && (t.providerOptions = {
                  ...(t.providerOptions ?? {}),
                  cursor: {
                    ...(t.providerOptions?.cursor ?? {}),
                    modelName: e.cursor.modelName
                  }
                })) : c.push({
                  type: "redacted-reasoning",
                  data: s.data,
                  ...(void 0 !== e ? {
                    providerOptions: e
                  } : {})
                });
              } else if ("reasoning-signature" === s.type) {
                const e = c.at(-1);
                void 0 !== e && "reasoning" === e.type && (void 0 === e.signature ? e.signature = s.signature : c.push({
                  type: "reasoning",
                  text: "",
                  signature: s.signature
                }));
              } else if ("tool-call-streaming-start" === s.type) {
                const c = s.toolCallId === n;
                if (o || (o = !0), i.has(s.toolCallId)) {
                  mTe.warn(e, "nal.tool_call.duplicate_inbound_id", {
                    toolCallId: s.toolCallId,
                    toolName: s.toolName,
                    chunkType: s.type,
                    disposition: "dropped"
                  }), STe.increment(e, 1, {
                    chunkType: s.type,
                    disposition: "dropped"
                  });
                  continue;
                }
                if (c) void 0 !== t && ("" === t.toolName ? t.toolName = s.toolName : (mTe.warn(e, "nal.tool_call.duplicate_inbound_id", {
                  toolCallId: s.toolCallId,
                  toolName: s.toolName,
                  chunkType: s.type,
                  disposition: "merged"
                }), STe.increment(e, 1, {
                  chunkType: s.type,
                  disposition: "merged"
                })));else if (b(), t = new CTe(s.toolCallId, s.toolName, a ? (0, Zhe.Jt)() : void 0), n = s.toolCallId, ITe(e, r, l[s.toolName], t), void 0 !== t.inner) {
                  const e = S.write({
                    toolCallId: s.toolCallId,
                    toolName: s.toolName,
                    argsStream: t.inner,
                    completedArgs: t.completedArgs,
                    completedArgsText: t.completedArgsText
                  }).catch(() => {});
                  y.add(e), e.finally(() => {
                    y.delete(e), v();
                  });
                }
              } else if ("tool-call-delta" === s.type || "tool-call" === s.type) {
                if (o || (o = !0), i.has(s.toolCallId)) {
                  mTe.warn(e, "nal.tool_call.duplicate_inbound_id", {
                    toolCallId: s.toolCallId,
                    toolName: s.toolName,
                    chunkType: s.type,
                    disposition: "dropped"
                  }), STe.increment(e, 1, {
                    chunkType: s.type,
                    disposition: "dropped"
                  });
                  continue;
                }
                if (s.toolCallId !== n) {
                  if (b(), t = new CTe(s.toolCallId, s.toolName, a ? (0, Zhe.Jt)() : void 0), n = s.toolCallId, ITe(e, r, l[s.toolName], t), void 0 !== t.inner) {
                    const e = S.write({
                      toolCallId: s.toolCallId,
                      toolName: s.toolName,
                      argsStream: t.inner,
                      completedArgs: t.completedArgs,
                      completedArgsText: t.completedArgsText
                    }).catch(() => {});
                    y.add(e), e.finally(() => {
                      y.delete(e), v();
                    });
                  }
                  if ("tool-call-delta" === s.type) await t.write(e, s.argsTextDelta);else {
                    const r = "string" == typeof s.args ? s.args : JSON.stringify(s.args);
                    await t.complete(e, r), b(), t = void 0, n = void 0;
                  }
                } else {
                  if (void 0 === t) throw new Error("No current stream found");
                  if ("tool-call-delta" === s.type) await t.write(e, s.argsTextDelta);else {
                    const r = "string" == typeof s.args ? s.args : JSON.stringify(s.args);
                    await t.complete(e, r), b(), t = void 0, n = void 0;
                  }
                }
              }
              b(), x();
              const s = await m;
              if (s.didReject && !f) throw s.error;
              d = s.didReject ? {
                id: r.invocationId,
                modelId: "",
                timestamp: new Date(),
                headers: {},
                messages: []
              } : s.response, f ? u.push({
                role: "assistant",
                content: WTe(c),
                id: d.id
              }) : d.messages.some(e => "assistant" === e.role && ("string" == typeof e.content ? e.content.trim().length > 0 : e.content.some(zTe))) && !function (e, t) {
                const r = new Set(e.flatMap(e => "assistant" === e.role && Array.isArray(e.content) ? e.content.flatMap(e => "tool-call" === e.type ? [e.toolCallId] : []) : []));
                return t.some(e => "tool-call" === e.type && !r.has(e.toolCallId));
              }(d.messages, c) ? u.push(...d.messages) : c.some(HTe) ? u.push({
                role: "assistant",
                content: WTe(c),
                id: d.id
              }) : u.push(...d.messages);
            } catch (e) {
              const r = e instanceof Error ? e : new Error("Unknown error"),
                n = t,
                o = void 0 === n || n.written.length > 0 && !pTe(l[n.toolName]) && !function (e) {
                  try {
                    return JSON.parse(e), !0;
                  } catch {
                    return !1;
                  }
                }(n.written);
              (!a || 0 === i.size && o) && dTe.add(r), b(), x(), await m;
              const s = [];
              s.push({
                role: "assistant",
                content: WTe(c),
                id: "1"
              }), d = {
                error: r,
                messages: s,
                id: "1",
                timestamp: new Date(),
                modelId: "1",
                headers: {}
              }, u.push(...s);
            }
            return s && (await s(u.map(e => JSON.stringify(e)))), {
              ...d,
              messages: u
            };
          })(),
          k = h.invocationId.catch(e => {
            if (f) return r.invocationId;
            throw e;
          });
        return k.catch(() => {}), {
          fullStream: b,
          toolCalls: _,
          toolCallEvents: S,
          response: x,
          usage: h.usage.catch(() => ({
            totalTokens: 0,
            promptTokens: 0,
            completionTokens: 0
          })),
          extendedUsage: h.extendedUsage.catch(() => ({
            inputTokens: 0,
            outputTokens: 0,
            cacheReadTokens: 0,
            cacheWriteTokens: 0,
            maxTokens: 0
          })),
          providerMetadata: h.providerMetadata.catch(() => {}),
          invocationId: k,
          toolCallsCapped: () => f
        };
      }
      function YTe(e) {
        return Array.isArray(e) ? {
          modelVisibleTools: e,
          additionalExecutableTools: []
        } : e;
      }