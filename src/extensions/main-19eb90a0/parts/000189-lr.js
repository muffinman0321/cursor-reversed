function lr(e, t) {
        const r = t.now ?? (() => performance.now()),
          n = t.epochNow ?? (() => Date.now());
        let s = 0;
        return async (o, i) => {
          const a = {
              requestId: t.requestId,
              attempt: t.attempt ?? 0,
              requestIndex: s++,
              sentAtEpochMs: n()
            },
            c = r(),
            l = i?.signal ?? (o instanceof Request ? o.signal : void 0),
            u = e => {
              try {
                t.onTiming((r = {
                  ...a,
                  modelId: t.modelId,
                  ...e
                }, Object.fromEntries(Object.entries(r).filter(([, e]) => void 0 !== e))));
              } catch {}
              var r;
            };
          let d;
          try {
            d = await e(o, i);
          } catch (e) {
            throw u({
              totalMs: r() - c,
              ...fr(e, l)
            }), e;
          }
          const p = r() - c,
            m = {
              ttfbMs: p,
              httpStatus: d.status,
              gatewayRequestId: hr(d.headers)
            },
            h = d.status >= 400 ? "http_error" : "ok",
            f = !0 === d.headers.get("content-type")?.includes("text/event-stream");
          if (null === d.body || !f) return u({
            ...m,
            totalMs: p,
            outcome: h
          }), d;
          const [g, y] = d.body.tee(),
            w = async function (e, t) {
              const r = {},
                n = e => {
                  const n = function (e) {
                    const t = [];
                    let r = !1;
                    for (const n of e.split("\n")) {
                      const e = n.endsWith("\r") ? n.slice(0, -1) : n;
                      0 === e.length || e.startsWith(":") || (r = !0, e.startsWith("data:") && t.push(e.slice(5).trimStart()));
                    }
                    return r ? t.join("\n") : void 0;
                  }(e);
                  if (void 0 !== n && (r.firstEventMs ??= t(), void 0 === r.firstContentMs && function (e) {
                    return ur.test(e);
                  }(n) && (r.firstContentMs = t()), r.modelId ??= dr.exec(n)?.[1], n.includes('"usage"'))) {
                    const e = pr.exec(n)?.[1];
                    void 0 !== e && (r.outputTokens = Number(e));
                  }
                },
                s = e.getReader(),
                o = new TextDecoder();
              let i = "";
              try {
                for (;;) {
                  const {
                    done: e,
                    value: t
                  } = await s.read();
                  if (e) break;
                  const r = Math.max(0, i.length - 3);
                  i += o.decode(t, {
                    stream: !0
                  });
                  let a = mr(i, r);
                  for (; void 0 !== a;) n(i.slice(0, a.index)), i = i.slice(a.index + a.length), a = mr(i, 0);
                }
                i += o.decode(), i.trim().length > 0 && n(i);
              } catch (e) {
                r.failure = e;
              } finally {
                s.releaseLock();
              }
              return r;
            }(y, () => r() - c).then(e => {
              const t = r() - c,
                n = void 0 === e.firstContentMs ? void 0 : Math.max(0, t - e.firstContentMs);
              u({
                ...m,
                firstEventMs: e.firstEventMs,
                firstContentMs: e.firstContentMs,
                streamMs: n,
                totalMs: t,
                outputTokens: e.outputTokens,
                outputTokensPerSecond: void 0 !== e.outputTokens && void 0 !== n && n > 0 ? e.outputTokens / n * 1e3 : void 0,
                ...(void 0 === e.modelId ? {} : {
                  modelId: e.modelId
                }),
                ...(void 0 === e.failure ? {
                  outcome: h
                } : fr(e.failure, l))
              });
            });
          return new Response(function (e, t) {
            const r = e.getReader();
            return new ReadableStream({
              async pull(e) {
                let n;
                try {
                  n = await r.read();
                } catch (r) {
                  return await t, void e.error(r);
                }
                if (n.done) return await t, void e.close();
                e.enqueue(n.value);
              },
              cancel: e => r.cancel(e)
            });
          }(g, w), {
            status: d.status,
            statusText: d.statusText,
            headers: d.headers
          });
        };
      }
      const ur = new RegExp([String.raw`"type"\s*:\s*"response\.(?:output_text|reasoning_summary_text|reasoning_text|function_call_arguments|refusal)\.(?:delta|done)"`, String.raw`"(?:content|reasoning_content|reasoning|refusal)"\s*:\s*"(?!")`, String.raw`"tool_calls"\s*:\s*\[\s*\{`, String.raw`"type"\s*:\s*"content_block_delta"`].join("|")),
        dr = /"model"\s*:\s*"([^"\\\s]{1,256})"/,
        pr = /"(?:output_tokens|completion_tokens)"\s*:\s*(\d+)/;
      function mr(e, t) {
        const r = e.indexOf("\n\n", t),
          n = e.indexOf("\r\n\r\n", t);
        return -1 !== n && (-1 === r || n < r) ? {
          index: n,
          length: 4
        } : -1 === r ? void 0 : {
          index: r,
          length: 2
        };
      }
      function hr(e) {
        for (const t of cr) {
          const r = e.get(t)?.trim();
          if (void 0 !== r && ar(r)) return r;
        }
      }
      function fr(e, t) {
        const r = "object" == typeof e && null !== e && "name" in e && "string" == typeof e.name ? e.name : void 0;
        return {
          outcome: !0 === t?.aborted || "AbortError" === r || "CancelledError" === r ? "aborted" : "error",
          errorName: void 0 !== r && "" !== r ? r : e instanceof Error ? "Error" : typeof e
        };
      }
      const gr = ["agent_checkpoint", "git_auto_accept", "transcript_recovery", "restore_or_rewind", "host_hydrate", "goal_mutation", "migration_or_import", "other"],
        yr = ["true", "false", "unknown"],
        wr = ["turns", "todos", "plan", "summary", "file_states", "subagent_state", "tool_state", "goal_state", "configuration", "other"],
        vr = ["added", "removed", "changed"];
      function _r(e) {
        return `composerRootWriterDiagnostic:${e}`;
      }
      function br(e) {
        switch (e) {
          case "turns":
            return "turns";
          case "todos":
            return "todos";
          case "plan":
          case "plans":
            return "plan";
          case "summary":
          case "summaryArchive":
          case "summaryArchives":
          case "selfSummaryCount":
            return "summary";
          case "fileStates":
          case "fileStatesV2":
          case "readPaths":
            return "file_states";
          case "subagentStates":
          case "subagentStateRefs":
          case "subagentThreads":
          case "subagentRunsByParentToolCallId":
          case "communicateUpdateHistory":
          case "communicateUpdateFinalSummary":
          case "communicateUpdateCompletedSubtitle":
          case "communicateUpdateStatesByParentToolCallId":
            return "subagent_state";
          case "pendingToolCalls":
          case "completedAskQuestionToolCallIds":
            return "tool_state";
          case "goalState":
            return "goal_state";
          case "mode":
          case "agentType":
          case "isRootProjectConversation":
          case "durableSkillBlocks":
          case "durableCustomModeId":
            return "configuration";
          default:
            return "other";
        }
      }
      function Sr(e, t) {
        if (void 0 === e) return {
          kind: "missing"
        };
        if ("string" != typeof e || new TextEncoder().encode(e).byteLength > 4096) return {
          kind: "unavailable"
        };
        let r;
        try {
          r = JSON.parse(e);
        } catch {
          return {
            kind: "unavailable"
          };
        }
        return kr(r) ? r.writtenAtMs > t || t - r.writtenAtMs > 6048e5 ? {
          kind: "unavailable"
        } : {
          kind: "record",
          record: r
        } : {
          kind: "unavailable"
        };
      }
      function kr(e) {
        return !(!Er(e) || 1 !== e.version) && !(!Cr(e.rendererRootBlobIdHex) || void 0 !== e.previousRendererRootBlobIdHex && !Cr(e.previousRendererRootBlobIdHex) || "boolean" != typeof e.predecessorVerified || !Tr(e.throughWriterSequence) || !Tr(e.writersOmitted) || "string" != typeof e.writerInstanceId || 0 === e.writerInstanceId.length || e.writerInstanceId.length > 128 || !Tr(e.writtenAtMs) || !Array.isArray(e.writers) || e.writers.length > 4) && e.writers.every(Ir);
      }
      function Ir(e) {
        return !(!(Er(e) && xr(gr, e.reason) && xr(yr, e.hostOwnedAtWrite) && Tr(e.fieldsOmitted) && Array.isArray(e.fields)) || e.fields.length > 8) && e.fields.every(e => Er(e) && xr(wr, e.field) && xr(vr, e.direction) && Tr(e.beforeCount) && Tr(e.afterCount));
      }
      function xr(e, t) {
        return "string" == typeof t && e.includes(t);
      }
      function Er(e) {
        return "object" == typeof e && null !== e;
      }
      function Cr(e) {
        return "string" == typeof e && /^[0-9a-f]{64}$/.test(e);
      }
      function Tr(e) {
        return "number" == typeof e && Number.isSafeInteger(e) && e >= 0;
      }