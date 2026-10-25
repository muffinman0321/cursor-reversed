const ZMe = "Out of disk space. Free some space and try again.";
      function eJe(e) {
        const t = new Set();
        let r = e;
        for (; r instanceof Error && !t.has(r);) {
          t.add(r);
          const e = `${r.name}: ${r.message}`;
          if (UMe.some(t => e.includes(t)) || $Me.test(e)) return !0;
          const n = r.code;
          if ("string" == typeof n && (UMe.some(e => n.includes(e)) || LMe.has(n))) return !0;
          r = r.cause;
        }
        return !1;
      }
      function tJe(e) {
        return UMe.some(t => e.includes(t)) || $Me.test(e);
      }
      function rJe(e) {
        const t = e instanceof CMe ? e : GMe(e);
        return t instanceof PMe && function (e) {
          return !0 === e.isTransport || (e.cause instanceof Error ? eJe(e.cause) : tJe(e.message));
        }(t);
      }
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("ClientInteractionController"), new Set(["askQuestionInteractionQuery", "switchModeRequestQuery", "mcpAuthRequestQuery", "connectScmRequestQuery"]);
      (0, te.Pu)("agent_client.request_context_blob.prepared", {
        description: "Prepared RequestContext blob references"
      }), (0, te.v5)("agent_client.request_context_blob.bytes", {
        description: "Serialized RequestContext bytes staged by the client"
      }), (0, te.v5)("agent_client.request_context_blob.preparation_ms", {
        description: "Time to hydrate, serialize, and hash RequestContext"
      });
      (0, pe.h)("@anysphere/agent-client:stall-detector");
      (0, te.Pu)("agent_client.stream.stall.count", {
        description: "Number of bidirectional stream stalls detected",
        labelNames: ["activity_type", "message_type", "loop"]
      }), (0, te.v5)("agent_client.stream.stall.duration_ms", {
        description: "Duration of stream stalls in milliseconds",
        labelNames: ["activity_type", "loop"]
      }), (0, te.Pu)("agent_client.stream.did_stall", {
        description: "Number of streams that experienced at least one stall",
        labelNames: ["loop"]
      }), (0, te.Pu)("agent_client.stream.total", {
        description: "Total number of streams monitored",
        labelNames: ["loop"]
      });
      Symbol.dispose;
      (0, we.cF)(Symbol("agentTransportTimingRecorder"), void 0);
      let nJe,
        sJe = !1;
      function oJe() {
        const e = function (e) {
          if (!sJe) try {
            void 0 === nJe && (nJe = (0, br.openSync)("/dev/urandom", "r"));
            const t = Buffer.alloc(e);
            let r = 0;
            for (; r < e;) {
              const n = (0, br.readSync)(nJe, t, r, e - r, null);
              if (n <= 0) return;
              r += n;
            }
            return t;
          } catch {
            if (sJe = !0, void 0 !== nJe) {
              try {
                (0, br.closeSync)(nJe);
              } catch {}
              nJe = void 0;
            }
            return;
          }
        }(16);
        return void 0 === e ? (0, Vu.randomUUID)({
          disableEntropyCache: !0
        }) : function (e) {
          const t = e[6] ?? 0,
            r = e[8] ?? 0;
          e[6] = 15 & t | 64, e[8] = 63 & r | 128;
          const n = e.toString("hex");
          return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
        }(e);
      }
      const iJe = (0, pe.h)("@anysphere/agent-client:turn-runner"),
        aJe = 1e3,
        cJe = 6e4,
        lJe = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallDelta", "toolCallStarted", "toolCallCompleted", "tokenDelta"]);
      async function uJe(e, t) {
        await new Promise((r, n) => {
          if (t?.aborted) return void n(new MMe("Cancelled during backoff"));
          const s = setTimeout(() => {
            t?.removeEventListener("abort", o), r();
          }, e);
          function o() {
            clearTimeout(s), n(new MMe("Cancelled during backoff"));
          }
          t?.addEventListener("abort", o, {
            once: !0
          });
        });
      }
      function dJe(e, t, r) {
        const n = t ? 100 : aJe,
          s = r ?? Math.min(n * 2 ** e, cJe);
        return s + (void 0 === r ? .2 * s * Math.random() : 0);
      }
      async function pJe(e) {
        const {
            ctx: t,
            checkpointHandler: r,
            runOptions: n,
            requestId: s,
            hooks: o,
            cancellation: i
          } = e,
          a = e.originalRequestId ?? s;
        let c = aJe;
        const l = async (r, s, o, i) => {
          if (o || (c = aJe), void 0 !== e.backoff) return void (await e.backoff(r, s, i.retryAfterMs));
          const a = o ? function (e, t) {
              const r = Math.min(3e5, 3 * e);
              return t ?? aJe + (r - aJe) * Math.random();
            }(c, n.fixedRetryDelayMs) : dJe(r, n.isRunningInTest, n.fixedRetryDelayMs),
            l = function (e, t) {
              if (void 0 === t || t <= e) return e;
              const r = Math.min(t, cJe),
                n = Math.min(r + .2 * r * Math.random(), cJe);
              return Math.max(e, n);
            }(a, i.retryAfterMs);
          l !== a && e.logging && iJe.info(t, `[${e.logging.tag}] Waiting for Retry-After`, {
            attempt: r,
            retryAfterMs: i.retryAfterMs,
            computedDelayMs: a,
            selectedDelayMs: l,
            endlessRetries: o
          }), o && (c = a, e.logging && iJe.info(t, `[${e.logging.tag}] Endless retry delay selected`, {
            selectedDelayMs: l,
            attempt: r,
            retryCategory: i.countAsServerError ? "server" : "transport",
            endlessRetries: o
          })), await uJe(l, s);
        };
        let u,
          d,
          p,
          m = e.state,
          h = e.action,
          f = 0,
          g = s,
          y = 0,
          w = 0,
          v = !1,
          _ = 0,
          b = !1;
        const S = () => {
            v && (n.onConnectionStateChange?.({
              state: "connected"
            }), v = !1);
          },
          k = () => {
            b = !0, S();
          },
          x = e => ({
            handleCheckpoint: async (t, n, s) => {
              e === f && (b = !0), await r.handleCheckpoint(t, n, s), e === f && (u = n, d = s?.resumeEligibility ?? "eligible", S());
            },
            getLatestCheckpoint: () => r.getLatestCheckpoint()
          });
        for (;;) {
          if (t.canceled) throw i.toCancelledError(void 0, g);
          if (u = void 0, d = void 0, b = !1, o.beginAttempt?.({
            attempt: f,
            originalRequestId: a
          }), f > 0 ? (g = oJe(), await n.onRetryStarting?.(f, {
            actionCase: h.action.case,
            conversationState: m,
            isResume: "resumeAction" === h.action.case,
            attemptRequestId: g
          }), e.logging && iJe.info(t, `[${e.logging.tag}] Retrying attempt ${f}`, {
            attempt: f,
            actionCase: h.action.case,
            requestId: g,
            originalRequestId: a
          }), "resumeAction" === h.action.case && (await n.onRetryResuming?.({
            checkpointState: m,
            nextAttempt: f,
            reason: "resume_action"
          }), e.logging && iJe.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: f,
            reason: "resume_action"
          }))) : (e.logging && iJe.info(t, `[${e.logging.tag}] Initial request`, {
            attempt: f,
            actionCase: h.action.case,
            requestId: g
          }), !0 === e.notifyInitialResume && "resumeAction" === h.action.case && (await n.onRetryResuming?.({
            checkpointState: m,
            nextAttempt: f,
            reason: "resume_action"
          }), e.logging && iJe.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: f,
            reason: "resume_action"
          }))), t.canceled) throw i.toCancelledError(void 0, g);
          try {
            return await o.runAttempt({
              state: m,
              action: h,
              checkpointHandler: x(f),
              attempt: f,
              attemptRequestId: g,
              notifyConnected: S,
              notifyApplicationProgress: k
            }), S(), void (e.logging && iJe.info(t, `[${e.logging.tag}] Request successful`, {
              attempt: f,
              actionCase: h.action.case,
              requestId: g,
              originalRequestId: a
            }));
          } catch (r) {
            if (!0 === i.shortCircuit?.(r)) throw i.toCancelledError(r, g);
            const s = !0 === n.endlessRetries?.(),
              c = e.nowMs?.() ?? Date.now(),
              S = void 0 === p ? void 0 : c - p;
            let k = o.classify(r, {
              attempt: f,
              attemptRequestId: g,
              originalRequestId: a,
              serverErrorRetries: y,
              transportErrorRetries: w,
              stallRetryElapsedMs: S,
              endlessRetries: s
            });
            "retry" === k.action && (void 0 !== u ? _ = 0 : "resumeAction" === h.action.case && b && (_++, _ >= 2 && (e.logging && iJe.warn(t, `[${e.logging.tag}] Resume attempts are streaming but not producing checkpoints; stopping automatic resume`, {
              noProgressResumeFailures: _,
              attempt: f,
              requestId: g,
              originalRequestId: a,
              errorName: r instanceof Error ? r.name : typeof r
            }), k = {
              action: "throw",
              error: new PMe("Agent turn stopped after repeated resume attempts made no progress", {
                cause: r instanceof Error ? r : void 0,
                requestId: g,
                displayInfo: {
                  title: "Agent stopped retrying",
                  detail: "The connection was interrupted repeatedly without saving progress, so the agent stopped to avoid repeating the same work. Retry to continue from the last saved state.",
                  isRetryable: !0
                }
              }),
              transportFailureKind: k.transportFailureKind
            })));
            const x = {
                ...(void 0 === k.transportFailureKind ? {} : {
                  transportFailureKind: k.transportFailureKind
                }),
                ...(void 0 === e.loop ? {} : {
                  loop: e.loop
                })
              },
              E = e.logging?.diagnostics?.(r);
            if (e.logging) {
              const e = "retry" === k.action ? `RETRY (countAsServerError=${k.countAsServerError}, countAsTransportError=${k.countAsTransportError})` : `THROW ${k.error.kind}`;
              iJe.warn(t, `[AGENT_ERROR_DIAGNOSTICS] requestId=${g} originalRequestId=${a} decision=${e}`, {
                decision: e,
                willRetry: "retry" === k.action,
                enableAgentRetries: n.enableAgentRetries ?? !1,
                endlessRetries: s,
                isRunningInTest: n.isRunningInTest ?? !1,
                serverErrorRetries: y,
                transportErrorRetries: w,
                attempt: f,
                requestId: g,
                originalRequestId: a,
                ...x,
                ...E
              });
            }
            if ("throw" === k.action) {
              if (0 === f) {
                const r = {
                  attempt: 0,
                  actionCase: h.action.case,
                  error: k.error,
                  requestId: g,
                  originalRequestId: a,
                  enableAgentRetries: !0 === n.enableAgentRetries,
                  endlessRetries: s,
                  stallAborted: !1,
                  abortSources: []
                };
                try {
                  await n.onErrorNotRetried?.(o.buildNonRetriedErrorInfo?.(r) ?? r);
                } catch (r) {
                  e.logging && iJe.warn(t, `[${e.logging.tag}] onErrorNotRetried callback failed`, {
                    error: String(r),
                    requestId: g,
                    originalRequestId: a
                  });
                }
              }
              throw e.logging && iJe.warn(t, `[${e.logging.tag}] Error not retryable`, {
                ...x,
                ...E,
                attempt: f,
                actionCase: h.action.case,
                requestId: g,
                originalRequestId: a,
                errorName: k.error.name,
                ...(!0 === e.logging.includeErrorObjects ? {
                  error: k.error
                } : {}),
                serverErrorRetries: y,
                transportErrorRetries: w
              }), k.error;
            }
            const I = f + 1;
            if ("ineligible_terminal_turn" === d) return void (e.logging && iJe.warn(t, `[${e.logging.tag}] Terminal checkpoint received before retryable error; completing without automatic resume`, {
              errorName: r instanceof Error ? r.name : typeof r,
              errorMessage: r instanceof Error ? r.message : String(r)
            }));
            n.onConnectionStateChange?.({
              state: "reconnecting",
              attempt: I,
              trigger: {
                ...x,
                ...(o.reconnectTrigger?.(r, k, {
                  originalRequestId: a,
                  failedAttemptRequestId: g,
                  nextAttempt: I
                }) ?? {
                  originatingRequestId: a,
                  attemptRequestId: g
                })
              }
            }), v = !0, k.countAsServerError && y++, k.countAsTransportError && w++, !0 === k.stall ? p ??= c : p = void 0, f = I, void 0 !== u && (m = u, h = new L.QFf({
              action: {
                case: "resumeAction",
                value: new L.qKo()
              }
            })), o.onRetryCommitted?.(), await l(f, t.signal, s, k);
          }
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, we.cF)(Symbol("agentStreamMetadata"), void 0), (0, pe.h)("@anysphere/agent-client:abort"), (0, pe.h)("@anysphere/agent-client:retry"), (0, pe.h)("@anysphere/agent-client:request-context-blob");
      const mJe = "X-Request-Id",
        hJe = "X-Agent-Id";
      function fJe(e, t) {
        const r = new Set(Object.keys(e ?? {}).map(e => e.toLowerCase())),
          n = Object.entries({
            [mJe]: t.requestId,
            [hJe]: t.agentId
          }).flatMap(([e, t]) => void 0 === t || r.has(e.toLowerCase()) ? [] : [[e, xMe(t)]]);
        return {
          ...e,
          ...Object.fromEntries(n)
        };
      }
      const gJe = /^[0-9A-Za-z_-]{1,128}$/;
      function yJe(e) {
        return gJe.test(e);
      }
      const wJe = ["x-request-id", "request-id", "apim-request-id"];
      function vJe(e, t) {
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
              ...EJe(e, l)
            }), e;
          }
          const p = r() - c,
            m = {
              ttfbMs: p,
              httpStatus: d.status,
              gatewayRequestId: xJe(d.headers)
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
                    return _Je.test(e);
                  }(n) && (r.firstContentMs = t()), r.modelId ??= bJe.exec(n)?.[1], n.includes('"usage"'))) {
                    const e = SJe.exec(n)?.[1];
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
                  let a = kJe(i, r);
                  for (; void 0 !== a;) n(i.slice(0, a.index)), i = i.slice(a.index + a.length), a = kJe(i, 0);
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
                } : EJe(e.failure, l))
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
      const _Je = new RegExp([String.raw`"type"\s*:\s*"response\.(?:output_text|reasoning_summary_text|reasoning_text|function_call_arguments|refusal)\.(?:delta|done)"`, String.raw`"(?:content|reasoning_content|reasoning|refusal)"\s*:\s*"(?!")`, String.raw`"tool_calls"\s*:\s*\[\s*\{`, String.raw`"type"\s*:\s*"content_block_delta"`].join("|")),
        bJe = /"model"\s*:\s*"([^"\\\s]{1,256})"/,
        SJe = /"(?:output_tokens|completion_tokens)"\s*:\s*(\d+)/;
      function kJe(e, t) {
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
      function xJe(e) {
        for (const t of wJe) {
          const r = e.get(t)?.trim();
          if (void 0 !== r && yJe(r)) return r;
        }
      }
      function EJe(e, t) {
        const r = "object" == typeof e && null !== e && "name" in e && "string" == typeof e.name ? e.name : void 0;
        return {
          outcome: !0 === t?.aborted || "AbortError" === r || "CancelledError" === r ? "aborted" : "error",
          errorName: void 0 !== r && "" !== r ? r : e instanceof Error ? "Error" : typeof e
        };
      }
      const IJe = new Set(["preview"]);
      function TJe(e, t) {
        const r = e.trim();
        if (!r || 0 === t.length) return;
        if (void 0 !== CJe(t, r)) return r;
        for (const e of function (e) {
          switch (e) {
            case "composer-2":
              return ["grok-composer-2"];
            case "composer-2.5":
              return ["grok-composer-2.5"];
            default:
              return [];
          }
        }(r)) if (void 0 !== CJe(t, e)) return e;
        return function (e, t) {
          const r = PJe(e, t, RJe);
          if (r.length > 0) return AJe(r);
          return AJe(PJe(e, t, MJe));
        }(t, r);
      }
      function CJe(e, t) {
        for (const r of e) if (r.id === t) return r;
      }
      function PJe(e, t, r) {
        const n = [];
        for (const s of e) r(t, s.id) && n.push(s.id);
        return n;
      }
      function AJe(e) {
        if (1 === e.length) return e[0];
      }
      function RJe(e, t) {
        if (t === e) return !1;
        const r = JJe(e);
        return JJe(t) === r;
      }
      function MJe(e, t) {
        const r = JJe(e),
          n = JJe(t),
          s = n.slice(r.length + 1);
        return n.startsWith(`${r}-`) && function (e) {
          const t = e.split("-")[0];
          return IJe.has(t);
        }(s);
      }
      function JJe(e) {
        const t = e.lastIndexOf("/");
        return -1 === t ? e : e.slice(t + 1);
      }
      function OJe(e) {
        const t = e.toLowerCase(),
          r = function (e) {
            return {
              vendor: "unknown",
              modelName: e,
              promptVersion: "latest",
              isSonnet45: !1,
              isGemini3: !1,
              isGpt51: !1,
              isGpt52: !1,
              isGpt5: !1,
              isSonnet4: !1,
              isCodexFamily: !1,
              isGpt54: !1,
              isGpt55: !1,
              isGpt52Codex: !1,
              isGpt53Codex: !1,
              isClaude4X: !1,
              isOpus45: !1,
              isOpus46: !1,
              isOpus48: !1,
              isOpus5: !1,
              isGpt5Family: !1,
              isComposer1: !1,
              isComposer15: !1,
              isComposer2: !1,
              isComposerMatterhorn: !1,
              isRawTrainingSlug: !1,
              isGpt53CodexSpark: !1
            };
          }(e);
        t.includes("claude") ? r.vendor = "anthropic" : (t.startsWith("gpt-") || t.includes("openai")) && (r.vendor = "openai"), r.isGpt51 = t.includes("gpt-5.1"), r.isGpt52 = t.includes("gpt-5.2"), r.isGpt54 = t.includes("gpt-5.4"), r.isGpt55 = t.includes("gpt-5.5") || t.includes("gpt-5-5"), r.isGpt53Codex = t.includes("gpt-5.3") && t.includes("codex"), r.isGpt53CodexSpark = r.isGpt53Codex && t.includes("spark"), r.isGpt52Codex = r.isGpt52 && t.includes("codex"), r.isCodexFamily = t.includes("gpt-5") && t.includes("codex") || Boolean(r.isGpt54), r.isGpt5 = t.includes("gpt-5") && !r.isGpt51 && !r.isGpt52 && !r.isGpt54 && !r.isGpt55 && !r.isCodexFamily && !t.includes("gpt-5-pro") && !t.includes("gpt-5-mini") && !t.includes("gpt-5-nano"), r.isGpt5Family = r.isGpt5 || r.isGpt51 || r.isGpt52 || Boolean(r.isGpt54) || Boolean(r.isGpt55) || r.isCodexFamily, (r.isCodexFamily || r.isGpt55) && (r.promptVersion = "gpt5-codex"), r.isSonnet4 = t.includes("sonnet-4") || t.includes("claude-sonnet-4"), r.isSonnet45 = t.includes("sonnet-4-5") || t.includes("sonnet-4.5"), r.isClaude4X = t.includes("claude") && t.includes("-4"), r.isOpus45 = t.includes("opus-4-5") || t.includes("opus-4.5"), r.isOpus46 = t.includes("opus-4-6") || t.includes("opus-4.6"), r.isOpus48 = t.includes("opus-4-8") || t.includes("opus-4.8"), r.isOpus5 = t.includes("opus-5") || t.includes("opus 5"), r.isOpus55 = t.includes("opus-5-5") || t.includes("opus-5.5") || t.includes("opus 5.5"), r.isFable51 = t.includes("fable-5-1") || t.includes("fable-5.1");
        const n = t.includes("fable-5-5") || t.includes("fable-5.5"),
          s = t.includes("fable");
        r.isFable5 = s && !r.isFable51 && !n, r.isFruitcake = t.includes("fruitcake"), (s || r.isFruitcake || r.isOpus48 || r.isOpus5) && (t.includes("-extra-high") ? r.reasoningEffort = "extra-high" : t.includes("-xhigh") ? r.reasoningEffort = "xhigh" : t.includes("-max") ? r.reasoningEffort = "max" : t.includes("-high") ? r.reasoningEffort = "high" : t.includes("-medium") ? r.reasoningEffort = "medium" : t.includes("-low") ? r.reasoningEffort = "low" : r.reasoningEffort = r.isFruitcake ? "xhigh" : "high");
        const o = function (e) {
          const t = e.toLowerCase();
          return eMe(e) || t === QRe || t.includes("vega") || "grok-4.5" === t || t === XRe || t === ZRe ? "matterhorn" : t.includes("composer-2") ? "composer-2" : t.includes("composer-1.5") || t.includes("composer-1-5") ? "composer-1.5" : t.includes("composer-1") ? "composer-1" : void 0;
        }(e);
        var i;
        return void 0 !== o && Object.assign(r, {
          vendor: "cursor",
          isComposer1: "composer-1" === (i = o),
          isComposer15: "composer-1.5" === i,
          isComposer2: "composer-2" === i,
          isComposerMatterhorn: "matterhorn" === i,
          promptVersion: "matterhorn" === i || "composer-2" === i ? "cursor-0226" : "composer-1.5" === i ? "dsv3-1205" : "dsv3-1018"
        }), r;
      }
      function BJe(e) {
        return e.endpoints[0];
      }
      function DJe(e) {
        return void 0 !== e.localProvider ? "http" === e.localProvider.kind ? e.localProvider : void 0 : void 0 !== e.baseUrl ? {
          kind: "http",
          endpoints: [{
            baseUrl: e.baseUrl,
            ...(void 0 !== e.apiKey ? {
              apiKey: e.apiKey
            } : {}),
            ...(void 0 !== e.apiKeyHelper ? {
              apiKeyHelper: e.apiKeyHelper
            } : {})
          }]
        } : void 0;
      }
      class qJe extends Error {
        constructor() {
          super(...arguments), this.name = "LocalApiKeyHelperError";
        }
      }
      const NJe = new Map();
      function FJe(e) {
        const t = `${e.scriptPath}\0${e.ttlMs}`,
          r = NJe.get(t);
        if (void 0 !== r) return r;
        const n = function (e, t = {}) {
          const r = t.now ?? Date.now,
            n = t.runScript ?? LJe;
          let s, o;
          return {
            async getApiKey() {
              const t = r();
              return void 0 !== s && t < s.expiresAtMs ? s.value : (void 0 !== o || (o = n(e.scriptPath).then(t => {
                const n = t.trim();
                if (!n) throw new qJe(`apiKeyHelper script produced empty stdout: ${e.scriptPath}`);
                return s = {
                  value: n,
                  expiresAtMs: r() + e.ttlMs
                }, n;
              }).catch(t => {
                throw function (e, t) {
                  if (e instanceof qJe) return e;
                  const r = e instanceof Error ? e.message : String(e);
                  return new qJe(`apiKeyHelper script failed: ${t}: ${$Je(r)}`, {
                    cause: e instanceof Error ? e : void 0
                  });
                }(t, e.scriptPath);
              }).finally(() => {
                o = void 0;
              })), o);
            }
          };
        }(e);
        return NJe.set(t, n), n;
      }
      async function UJe(e, t) {
        const r = await t.getApiKey(),
          n = new Headers(e?.headers);
        return n.set("X-Api-Key", r), n.set("Authorization", `Bearer ${r}`), {
          ...e,
          headers: n
        };
      }
      async function LJe(e) {
        const t = e.trim();
        if (!t) throw new qJe("apiKeyHelper script path must not be empty");
        try {
          await (0, rce.access)(t, br.constants.R_OK);
        } catch (e) {
          throw new qJe(`apiKeyHelper script is not readable: ${t}`, {
            cause: e
          });
        }
        return await new Promise((e, r) => {
          const n = (0, p.spawn)("/bin/sh", [t], {
              stdio: ["ignore", "pipe", "pipe"]
            }),
            s = [],
            o = [];
          n.stdout.on("data", e => {
            s.push(Buffer.from(e));
          }), n.stderr.on("data", e => {
            o.push(Buffer.from(e));
          }), n.on("error", e => {
            r(new qJe("apiKeyHelper script failed to start", {
              cause: e
            }));
          }), n.on("close", (t, n) => {
            const i = Buffer.concat(s).toString("utf8");
            if (0 === t) return void e(i);
            const a = Buffer.concat(o).toString("utf8");
            r(new qJe(`apiKeyHelper script exited unsuccessfully: ${function (e, t) {
              if (null !== e) return `exit code ${e}`;
              return null !== t ? `signal ${t}` : "unknown exit status";
            }(t, n)}${function (e) {
              const t = e.trim();
              if (!t) return "";
              return `; stderr: ${$Je(t).slice(0, 1e3)}`;
            }(a)}`));
          });
        });
      }
      function $Je(e) {
        return e.replace(/[A-Za-z0-9_./+=-]{24,}/gu, "[redacted]");
      }
      const jJe = new Set(["chat_completions", "responses", "openai_chat", "openai_responses", "anthropic_messages"]);
      function GJe(e) {
        if (!rOe(e) || "string" != typeof e.id) return;
        const t = XJe(e.api_types),
          r = function (e, t) {
            if (void 0 !== e?.context_length || void 0 === t) return e;
            return {
              ...e,
              context_length: t
            };
          }(function (e) {
            if (!rOe(e)) return;
            const t = XJe(e.output_modalities),
              r = XJe(e.input_modalities),
              n = XJe(e.reasoning_effort),
              s = eOe(e.cost);
            return {
              ...(tOe(e.context_length) ? {
                context_length: e.context_length
              } : {}),
              ...(tOe(e.max_output_tokens) ? {
                max_output_tokens: e.max_output_tokens
              } : {}),
              ...(void 0 !== t ? {
                output_modalities: t
              } : {}),
              ...(void 0 !== r ? {
                input_modalities: r
              } : {}),
              ...("boolean" == typeof e.supports_tool_use ? {
                supports_tool_use: e.supports_tool_use
              } : {}),
              ...("boolean" == typeof e.supports_streaming ? {
                supports_streaming: e.supports_streaming
              } : {}),
              ...("boolean" == typeof e.supports_reasoning ? {
                supports_reasoning: e.supports_reasoning
              } : {}),
              ...("boolean" == typeof e.supports_vision ? {
                supports_vision: e.supports_vision
              } : {}),
              ...(void 0 !== n ? {
                reasoning_effort: n
              } : {}),
              ...(void 0 !== s ? {
                cost: s
              } : {})
            };
          }(e.capabilities), tOe(e.context_length) ? e.context_length : void 0),
          n = eOe(e.cost),
          s = ZJe(e.cost) ?? ZJe(rOe(e.capabilities) ? e.capabilities.cost : void 0) ?? function (e) {
            if (!rOe(e) || !Array.isArray(e.overrides)) return;
            let t;
            for (const r of e.overrides) {
              if (!rOe(r)) continue;
              const e = r.min_prompt_tokens;
              "number" == typeof e && Number.isFinite(e) && e > 0 && (void 0 === t || e < t) && (t = Math.floor(e));
            }
            return t;
          }(e.pricing);
        return {
          id: e.id,
          ...(void 0 !== t ? {
            api_types: t
          } : {}),
          ...(void 0 !== r ? {
            capabilities: r
          } : {}),
          ...(void 0 !== n ? {
            cost: n
          } : {}),
          ...(void 0 !== s ? {
            long_context_threshold_tokens: s
          } : {})
        };
      }
      function zJe(e) {
        return WJe(e).flatMap(e => {
          const t = GJe(e);
          return void 0 !== t ? [t] : [];
        });
      }
      function WJe(e) {
        return rOe(e) && Array.isArray(e.data) ? e.data : Array.isArray(e) ? e : [];
      }
      function HJe(e) {
        return WJe(e).some(QJe);
      }
      const KJe = ys.KC([ys.g1(ys.L5()), ys.YO(ys.g1(ys.L5()))]),
        VJe = ys.Ik({
          context_length: ys.ai().finite().positive().optional(),
          max_output_tokens: ys.ai().finite().positive().optional(),
          output_modalities: ys.YO(ys.Yj()).optional(),
          input_modalities: ys.YO(ys.Yj()).optional(),
          supports_tool_use: ys.zM().optional(),
          supports_streaming: ys.zM().optional(),
          supports_reasoning: ys.zM().optional(),
          supports_vision: ys.zM().optional(),
          reasoning_effort: ys.YO(ys.Yj()).optional(),
          cost: KJe.optional()
        }),
        YJe = ys.Ik({
          api_types: ys.YO(ys.Yj().min(1)).min(1).refine(e => e.some(e => jJe.has(e))),
          capabilities: VJe.optional(),
          cost: KJe.optional()
        });
      function QJe(e) {
        return YJe.safeParse(e).success;
      }
      function XJe(e) {
        if (Array.isArray(e)) return e.filter(e => "string" == typeof e);
      }
      function ZJe(e) {
        const t = Array.isArray(e) ? e : [e];
        for (const e of t) {
          if (!rOe(e) || !rOe(e.long_context)) continue;
          const t = e.long_context.threshold_tokens;
          if ("number" == typeof t && Number.isFinite(t) && t > 0) return Math.floor(t);
        }
      }
      function eOe(e) {
        if (!rOe(e)) return;
        const t = {};
        for (const [r, n] of Object.entries(e)) "number" == typeof n && Number.isFinite(n) && (t[r] = n);
        return t;
      }
      function tOe(e) {
        return "number" == typeof e && Number.isFinite(e);
      }
      function rOe(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      var nOe = r(16698);
      const sOe = 8388608,
        oOe = "[redacted]",
        iOe = /authorization|api[-_]?key|token|secret|password|credential/i,
        aOe = new Set(),
        cOe = new nOe.AsyncLocalStorage();