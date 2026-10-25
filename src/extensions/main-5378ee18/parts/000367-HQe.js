function HQe(e) {
        const t = new Set();
        let r = e;
        for (; r instanceof Error && !t.has(r);) {
          t.add(r);
          const e = `${r.name}: ${r.message}`;
          if (MQe.some(t => e.includes(t)) || OQe.test(e)) return !0;
          const n = r.code;
          if ("string" == typeof n && (MQe.some(e => n.includes(e)) || RQe.has(n))) return !0;
          r = r.cause;
        }
        return !1;
      }
      function WQe(e) {
        return MQe.some(t => e.includes(t)) || OQe.test(e);
      }
      function GQe(e) {
        const t = e instanceof wQe ? e : NQe(e);
        return t instanceof bQe && function (e) {
          return !0 === e.isTransport || (e.cause instanceof Error ? HQe(e.cause) : WQe(e.message));
        }(t);
      }
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("ClientInteractionController"), new Set(["askQuestionInteractionQuery", "switchModeRequestQuery", "mcpAuthRequestQuery", "connectScmRequestQuery"]);
      (0, et.Pu)("agent_client.request_context_blob.prepared", {
        description: "Prepared RequestContext blob references"
      }), (0, et.v5)("agent_client.request_context_blob.bytes", {
        description: "Serialized RequestContext bytes staged by the client"
      }), (0, et.v5)("agent_client.request_context_blob.preparation_ms", {
        description: "Time to hydrate, serialize, and hash RequestContext"
      });
      (0, dt.h)("@anysphere/agent-client:stall-detector");
      (0, et.Pu)("agent_client.stream.stall.count", {
        description: "Number of bidirectional stream stalls detected",
        labelNames: ["activity_type", "message_type", "loop"]
      }), (0, et.v5)("agent_client.stream.stall.duration_ms", {
        description: "Duration of stream stalls in milliseconds",
        labelNames: ["activity_type", "loop"]
      }), (0, et.Pu)("agent_client.stream.did_stall", {
        description: "Number of streams that experienced at least one stall",
        labelNames: ["loop"]
      }), (0, et.Pu)("agent_client.stream.total", {
        description: "Total number of streams monitored",
        labelNames: ["loop"]
      });
      Symbol.dispose;
      (0, yt.cF)(Symbol("agentTransportTimingRecorder"), void 0);
      let YQe,
        VQe = !1;
      function KQe() {
        const e = function (e) {
          if (!VQe) try {
            void 0 === YQe && (YQe = (0, _n.openSync)("/dev/urandom", "r"));
            const t = Buffer.alloc(e);
            let r = 0;
            for (; r < e;) {
              const n = (0, _n.readSync)(YQe, t, r, e - r, null);
              if (n <= 0) return;
              r += n;
            }
            return t;
          } catch {
            if (VQe = !0, void 0 !== YQe) {
              try {
                (0, _n.closeSync)(YQe);
              } catch {}
              YQe = void 0;
            }
            return;
          }
        }(16);
        return void 0 === e ? (0, Ah.randomUUID)({
          disableEntropyCache: !0
        }) : function (e) {
          const t = e[6] ?? 0,
            r = e[8] ?? 0;
          e[6] = 15 & t | 64, e[8] = 63 & r | 128;
          const n = e.toString("hex");
          return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
        }(e);
      }
      const ZQe = (0, dt.h)("@anysphere/agent-client:turn-runner"),
        XQe = 1e3,
        QQe = 6e4,
        e0e = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallDelta", "toolCallStarted", "toolCallCompleted", "tokenDelta"]);
      async function t0e(e, t) {
        await new Promise((r, n) => {
          if (t?.aborted) return void n(new xQe("Cancelled during backoff"));
          const o = setTimeout(() => {
            t?.removeEventListener("abort", s), r();
          }, e);
          function s() {
            clearTimeout(o), n(new xQe("Cancelled during backoff"));
          }
          t?.addEventListener("abort", s, {
            once: !0
          });
        });
      }
      function r0e(e, t, r) {
        const n = t ? 100 : XQe,
          o = r ?? Math.min(n * 2 ** e, QQe);
        return o + (void 0 === r ? .2 * o * Math.random() : 0);
      }
      async function n0e(e) {
        const {
            ctx: t,
            checkpointHandler: r,
            runOptions: n,
            requestId: o,
            hooks: s,
            cancellation: i
          } = e,
          a = e.originalRequestId ?? o;
        let l = XQe;
        const c = async (r, o, s, i) => {
          if (s || (l = XQe), void 0 !== e.backoff) return void (await e.backoff(r, o, i.retryAfterMs));
          const a = s ? function (e, t) {
              const r = Math.min(3e5, 3 * e);
              return t ?? XQe + (r - XQe) * Math.random();
            }(l, n.fixedRetryDelayMs) : r0e(r, n.isRunningInTest, n.fixedRetryDelayMs),
            c = function (e, t) {
              if (void 0 === t || t <= e) return e;
              const r = Math.min(t, QQe),
                n = Math.min(r + .2 * r * Math.random(), QQe);
              return Math.max(e, n);
            }(a, i.retryAfterMs);
          c !== a && e.logging && ZQe.info(t, `[${e.logging.tag}] Waiting for Retry-After`, {
            attempt: r,
            retryAfterMs: i.retryAfterMs,
            computedDelayMs: a,
            selectedDelayMs: c,
            endlessRetries: s
          }), s && (l = a, e.logging && ZQe.info(t, `[${e.logging.tag}] Endless retry delay selected`, {
            selectedDelayMs: c,
            attempt: r,
            retryCategory: i.countAsServerError ? "server" : "transport",
            endlessRetries: s
          })), await t0e(c, o);
        };
        let u,
          d,
          p,
          h = e.state,
          m = e.action,
          f = 0,
          g = o,
          y = 0,
          v = 0,
          w = !1,
          b = 0,
          _ = !1;
        const S = () => {
            w && (n.onConnectionStateChange?.({
              state: "connected"
            }), w = !1);
          },
          x = () => {
            _ = !0, S();
          },
          k = e => ({
            handleCheckpoint: async (t, n, o) => {
              e === f && (_ = !0), await r.handleCheckpoint(t, n, o), e === f && (u = n, d = o?.resumeEligibility ?? "eligible", S());
            },
            getLatestCheckpoint: () => r.getLatestCheckpoint()
          });
        for (;;) {
          if (t.canceled) throw i.toCancelledError(void 0, g);
          if (u = void 0, d = void 0, _ = !1, s.beginAttempt?.({
            attempt: f,
            originalRequestId: a
          }), f > 0 ? (g = KQe(), await n.onRetryStarting?.(f, {
            actionCase: m.action.case,
            conversationState: h,
            isResume: "resumeAction" === m.action.case,
            attemptRequestId: g
          }), e.logging && ZQe.info(t, `[${e.logging.tag}] Retrying attempt ${f}`, {
            attempt: f,
            actionCase: m.action.case,
            requestId: g,
            originalRequestId: a
          }), "resumeAction" === m.action.case && (await n.onRetryResuming?.({
            checkpointState: h,
            nextAttempt: f,
            reason: "resume_action"
          }), e.logging && ZQe.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: f,
            reason: "resume_action"
          }))) : (e.logging && ZQe.info(t, `[${e.logging.tag}] Initial request`, {
            attempt: f,
            actionCase: m.action.case,
            requestId: g
          }), !0 === e.notifyInitialResume && "resumeAction" === m.action.case && (await n.onRetryResuming?.({
            checkpointState: h,
            nextAttempt: f,
            reason: "resume_action"
          }), e.logging && ZQe.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: f,
            reason: "resume_action"
          }))), t.canceled) throw i.toCancelledError(void 0, g);
          try {
            return await s.runAttempt({
              state: h,
              action: m,
              checkpointHandler: k(f),
              attempt: f,
              attemptRequestId: g,
              notifyConnected: S,
              notifyApplicationProgress: x
            }), S(), void (e.logging && ZQe.info(t, `[${e.logging.tag}] Request successful`, {
              attempt: f,
              actionCase: m.action.case,
              requestId: g,
              originalRequestId: a
            }));
          } catch (r) {
            if (!0 === i.shortCircuit?.(r)) throw i.toCancelledError(r, g);
            const o = !0 === n.endlessRetries?.(),
              l = e.nowMs?.() ?? Date.now(),
              S = void 0 === p ? void 0 : l - p;
            let x = s.classify(r, {
              attempt: f,
              attemptRequestId: g,
              originalRequestId: a,
              serverErrorRetries: y,
              transportErrorRetries: v,
              stallRetryElapsedMs: S,
              endlessRetries: o
            });
            "retry" === x.action && (void 0 !== u ? b = 0 : "resumeAction" === m.action.case && _ && (b++, b >= 2 && (e.logging && ZQe.warn(t, `[${e.logging.tag}] Resume attempts are streaming but not producing checkpoints; stopping automatic resume`, {
              noProgressResumeFailures: b,
              attempt: f,
              requestId: g,
              originalRequestId: a,
              errorName: r instanceof Error ? r.name : typeof r
            }), x = {
              action: "throw",
              error: new bQe("Agent turn stopped after repeated resume attempts made no progress", {
                cause: r instanceof Error ? r : void 0,
                requestId: g,
                displayInfo: {
                  title: "Agent stopped retrying",
                  detail: "The connection was interrupted repeatedly without saving progress, so the agent stopped to avoid repeating the same work. Retry to continue from the last saved state.",
                  isRetryable: !0
                }
              }),
              transportFailureKind: x.transportFailureKind
            })));
            const k = {
                ...(void 0 === x.transportFailureKind ? {} : {
                  transportFailureKind: x.transportFailureKind
                }),
                ...(void 0 === e.loop ? {} : {
                  loop: e.loop
                })
              },
              T = e.logging?.diagnostics?.(r);
            if (e.logging) {
              const e = "retry" === x.action ? `RETRY (countAsServerError=${x.countAsServerError}, countAsTransportError=${x.countAsTransportError})` : `THROW ${x.error.kind}`;
              ZQe.warn(t, `[AGENT_ERROR_DIAGNOSTICS] requestId=${g} originalRequestId=${a} decision=${e}`, {
                decision: e,
                willRetry: "retry" === x.action,
                enableAgentRetries: n.enableAgentRetries ?? !1,
                endlessRetries: o,
                isRunningInTest: n.isRunningInTest ?? !1,
                serverErrorRetries: y,
                transportErrorRetries: v,
                attempt: f,
                requestId: g,
                originalRequestId: a,
                ...k,
                ...T
              });
            }
            if ("throw" === x.action) {
              if (0 === f) {
                const r = {
                  attempt: 0,
                  actionCase: m.action.case,
                  error: x.error,
                  requestId: g,
                  originalRequestId: a,
                  enableAgentRetries: !0 === n.enableAgentRetries,
                  endlessRetries: o,
                  stallAborted: !1,
                  abortSources: []
                };
                try {
                  await n.onErrorNotRetried?.(s.buildNonRetriedErrorInfo?.(r) ?? r);
                } catch (r) {
                  e.logging && ZQe.warn(t, `[${e.logging.tag}] onErrorNotRetried callback failed`, {
                    error: String(r),
                    requestId: g,
                    originalRequestId: a
                  });
                }
              }
              throw e.logging && ZQe.warn(t, `[${e.logging.tag}] Error not retryable`, {
                ...k,
                ...T,
                attempt: f,
                actionCase: m.action.case,
                requestId: g,
                originalRequestId: a,
                errorName: x.error.name,
                ...(!0 === e.logging.includeErrorObjects ? {
                  error: x.error
                } : {}),
                serverErrorRetries: y,
                transportErrorRetries: v
              }), x.error;
            }
            const E = f + 1;
            if ("ineligible_terminal_turn" === d) return void (e.logging && ZQe.warn(t, `[${e.logging.tag}] Terminal checkpoint received before retryable error; completing without automatic resume`, {
              errorName: r instanceof Error ? r.name : typeof r,
              errorMessage: r instanceof Error ? r.message : String(r)
            }));
            n.onConnectionStateChange?.({
              state: "reconnecting",
              attempt: E,
              trigger: {
                ...k,
                ...(s.reconnectTrigger?.(r, x, {
                  originalRequestId: a,
                  failedAttemptRequestId: g,
                  nextAttempt: E
                }) ?? {
                  originatingRequestId: a,
                  attemptRequestId: g
                })
              }
            }), w = !0, x.countAsServerError && y++, x.countAsTransportError && v++, !0 === x.stall ? p ??= l : p = void 0, f = E, void 0 !== u && (h = u, m = new X.QFf({
              action: {
                case: "resumeAction",
                value: new X.qKo()
              }
            })), s.onRetryCommitted?.(), await c(f, t.signal, o, x);
          }
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, yt.cF)(Symbol("agentStreamMetadata"), void 0), (0, dt.h)("@anysphere/agent-client:abort"), (0, dt.h)("@anysphere/agent-client:retry"), (0, dt.h)("@anysphere/agent-client:request-context-blob");
      const o0e = "X-Request-Id",
        s0e = "X-Agent-Id";
      function i0e(e, t) {
        const r = new Set(Object.keys(e ?? {}).map(e => e.toLowerCase())),
          n = Object.entries({
            [o0e]: t.requestId,
            [s0e]: t.agentId
          }).flatMap(([e, t]) => void 0 === t || r.has(e.toLowerCase()) ? [] : [[e, fQe(t)]]);
        return {
          ...e,
          ...Object.fromEntries(n)
        };
      }
      const a0e = /^[0-9A-Za-z_-]{1,128}$/;
      function l0e(e) {
        return a0e.test(e);
      }
      const c0e = ["x-request-id", "request-id", "apim-request-id"];
      function u0e(e, t) {
        const r = t.now ?? (() => performance.now()),
          n = t.epochNow ?? (() => Date.now());
        let o = 0;
        return async (s, i) => {
          const a = {
              requestId: t.requestId,
              attempt: t.attempt ?? 0,
              requestIndex: o++,
              sentAtEpochMs: n()
            },
            l = r(),
            c = i?.signal ?? (s instanceof Request ? s.signal : void 0),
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
            d = await e(s, i);
          } catch (e) {
            throw u({
              totalMs: r() - l,
              ...g0e(e, c)
            }), e;
          }
          const p = r() - l,
            h = {
              ttfbMs: p,
              httpStatus: d.status,
              gatewayRequestId: f0e(d.headers)
            },
            m = d.status >= 400 ? "http_error" : "ok",
            f = !0 === d.headers.get("content-type")?.includes("text/event-stream");
          if (null === d.body || !f) return u({
            ...h,
            totalMs: p,
            outcome: m
          }), d;
          const [g, y] = d.body.tee(),
            v = async function (e, t) {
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
                    return d0e.test(e);
                  }(n) && (r.firstContentMs = t()), r.modelId ??= p0e.exec(n)?.[1], n.includes('"usage"'))) {
                    const e = h0e.exec(n)?.[1];
                    void 0 !== e && (r.outputTokens = Number(e));
                  }
                },
                o = e.getReader(),
                s = new TextDecoder();
              let i = "";
              try {
                for (;;) {
                  const {
                    done: e,
                    value: t
                  } = await o.read();
                  if (e) break;
                  const r = Math.max(0, i.length - 3);
                  i += s.decode(t, {
                    stream: !0
                  });
                  let a = m0e(i, r);
                  for (; void 0 !== a;) n(i.slice(0, a.index)), i = i.slice(a.index + a.length), a = m0e(i, 0);
                }
                i += s.decode(), i.trim().length > 0 && n(i);
              } catch (e) {
                r.failure = e;
              } finally {
                o.releaseLock();
              }
              return r;
            }(y, () => r() - l).then(e => {
              const t = r() - l,
                n = void 0 === e.firstContentMs ? void 0 : Math.max(0, t - e.firstContentMs);
              u({
                ...h,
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
                  outcome: m
                } : g0e(e.failure, c))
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
          }(g, v), {
            status: d.status,
            statusText: d.statusText,
            headers: d.headers
          });
        };
      }
      const d0e = new RegExp([String.raw`"type"\s*:\s*"response\.(?:output_text|reasoning_summary_text|reasoning_text|function_call_arguments|refusal)\.(?:delta|done)"`, String.raw`"(?:content|reasoning_content|reasoning|refusal)"\s*:\s*"(?!")`, String.raw`"tool_calls"\s*:\s*\[\s*\{`, String.raw`"type"\s*:\s*"content_block_delta"`].join("|")),
        p0e = /"model"\s*:\s*"([^"\\\s]{1,256})"/,
        h0e = /"(?:output_tokens|completion_tokens)"\s*:\s*(\d+)/;
      function m0e(e, t) {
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
      function f0e(e) {
        for (const t of c0e) {
          const r = e.get(t)?.trim();
          if (void 0 !== r && l0e(r)) return r;
        }
      }
      function g0e(e, t) {
        const r = "object" == typeof e && null !== e && "name" in e && "string" == typeof e.name ? e.name : void 0;
        return {
          outcome: !0 === t?.aborted || "AbortError" === r || "CancelledError" === r ? "aborted" : "error",
          errorName: void 0 !== r && "" !== r ? r : e instanceof Error ? "Error" : typeof e
        };
      }
      const y0e = new Set(["preview"]);
      function v0e(e, t) {
        const r = e.trim();
        if (!r || 0 === t.length) return;
        if (void 0 !== w0e(t, r)) return r;
        for (const e of function (e) {
          switch (e) {
            case "composer-2":
              return ["grok-composer-2"];
            case "composer-2.5":
              return ["grok-composer-2.5"];
            default:
              return [];
          }
        }(r)) if (void 0 !== w0e(t, e)) return e;
        return function (e, t) {
          const r = b0e(e, t, S0e);
          if (r.length > 0) return _0e(r);
          return _0e(b0e(e, t, x0e));
        }(t, r);
      }
      function w0e(e, t) {
        for (const r of e) if (r.id === t) return r;
      }
      function b0e(e, t, r) {
        const n = [];
        for (const o of e) r(t, o.id) && n.push(o.id);
        return n;
      }
      function _0e(e) {
        if (1 === e.length) return e[0];
      }
      function S0e(e, t) {
        if (t === e) return !1;
        const r = k0e(e);
        return k0e(t) === r;
      }
      function x0e(e, t) {
        const r = k0e(e),
          n = k0e(t),
          o = n.slice(r.length + 1);
        return n.startsWith(`${r}-`) && function (e) {
          const t = e.split("-")[0];
          return y0e.has(t);
        }(o);
      }
      function k0e(e) {
        const t = e.lastIndexOf("/");
        return -1 === t ? e : e.slice(t + 1);
      }
      function T0e(e) {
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
          o = t.includes("fable");
        r.isFable5 = o && !r.isFable51 && !n, r.isFruitcake = t.includes("fruitcake"), (o || r.isFruitcake || r.isOpus48 || r.isOpus5) && (t.includes("-extra-high") ? r.reasoningEffort = "extra-high" : t.includes("-xhigh") ? r.reasoningEffort = "xhigh" : t.includes("-max") ? r.reasoningEffort = "max" : t.includes("-high") ? r.reasoningEffort = "high" : t.includes("-medium") ? r.reasoningEffort = "medium" : t.includes("-low") ? r.reasoningEffort = "low" : r.reasoningEffort = r.isFruitcake ? "xhigh" : "high");
        const s = function (e) {
          const t = e.toLowerCase();
          return HXe(e) || t === jXe || t.includes("vega") || "grok-4.5" === t || t === JXe || t === zXe ? "matterhorn" : t.includes("composer-2") ? "composer-2" : t.includes("composer-1.5") || t.includes("composer-1-5") ? "composer-1.5" : t.includes("composer-1") ? "composer-1" : void 0;
        }(e);
        var i;
        return void 0 !== s && Object.assign(r, {
          vendor: "cursor",
          isComposer1: "composer-1" === (i = s),
          isComposer15: "composer-1.5" === i,
          isComposer2: "composer-2" === i,
          isComposerMatterhorn: "matterhorn" === i,
          promptVersion: "matterhorn" === i || "composer-2" === i ? "cursor-0226" : "composer-1.5" === i ? "dsv3-1205" : "dsv3-1018"
        }), r;
      }
      function E0e(e) {
        return e.endpoints[0];
      }
      function C0e(e) {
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
      class I0e extends Error {
        constructor() {
          super(...arguments), this.name = "LocalApiKeyHelperError";
        }
      }
      const A0e = new Map();
      function P0e(e) {
        const t = `${e.scriptPath}\0${e.ttlMs}`,
          r = A0e.get(t);
        if (void 0 !== r) return r;
        const n = function (e, t = {}) {
          const r = t.now ?? Date.now,
            n = t.runScript ?? R0e;
          let o, s;
          return {
            async getApiKey() {
              const t = r();
              return void 0 !== o && t < o.expiresAtMs ? o.value : (void 0 !== s || (s = n(e.scriptPath).then(t => {
                const n = t.trim();
                if (!n) throw new I0e(`apiKeyHelper script produced empty stdout: ${e.scriptPath}`);
                return o = {
                  value: n,
                  expiresAtMs: r() + e.ttlMs
                }, n;
              }).catch(t => {
                throw function (e, t) {
                  if (e instanceof I0e) return e;
                  const r = e instanceof Error ? e.message : String(e);
                  return new I0e(`apiKeyHelper script failed: ${t}: ${O0e(r)}`, {
                    cause: e instanceof Error ? e : void 0
                  });
                }(t, e.scriptPath);
              }).finally(() => {
                s = void 0;
              })), s);
            }
          };
        }(e);
        return A0e.set(t, n), n;
      }
      async function M0e(e, t) {
        const r = await t.getApiKey(),
          n = new Headers(e?.headers);
        return n.set("X-Api-Key", r), n.set("Authorization", `Bearer ${r}`), {
          ...e,
          headers: n
        };
      }
      async function R0e(e) {
        const t = e.trim();
        if (!t) throw new I0e("apiKeyHelper script path must not be empty");
        try {
          await (0, ZW.access)(t, _n.constants.R_OK);
        } catch (e) {
          throw new I0e(`apiKeyHelper script is not readable: ${t}`, {
            cause: e
          });
        }
        return await new Promise((e, r) => {
          const n = (0, p.spawn)("/bin/sh", [t], {
              stdio: ["ignore", "pipe", "pipe"]
            }),
            o = [],
            s = [];
          n.stdout.on("data", e => {
            o.push(Buffer.from(e));
          }), n.stderr.on("data", e => {
            s.push(Buffer.from(e));
          }), n.on("error", e => {
            r(new I0e("apiKeyHelper script failed to start", {
              cause: e
            }));
          }), n.on("close", (t, n) => {
            const i = Buffer.concat(o).toString("utf8");
            if (0 === t) return void e(i);
            const a = Buffer.concat(s).toString("utf8");
            r(new I0e(`apiKeyHelper script exited unsuccessfully: ${function (e, t) {
              if (null !== e) return `exit code ${e}`;
              return null !== t ? `signal ${t}` : "unknown exit status";
            }(t, n)}${function (e) {
              const t = e.trim();
              if (!t) return "";
              return `; stderr: ${O0e(t).slice(0, 1e3)}`;
            }(a)}`));
          });
        });
      }
      function O0e(e) {
        return e.replace(/[A-Za-z0-9_./+=-]{24,}/gu, "[redacted]");
      }
      const D0e = new Set(["chat_completions", "responses", "openai_chat", "openai_responses", "anthropic_messages"]);
      function N0e(e) {
        if (!G0e(e) || "string" != typeof e.id) return;
        const t = J0e(e.api_types),
          r = function (e, t) {
            if (void 0 !== e?.context_length || void 0 === t) return e;
            return {
              ...e,
              context_length: t
            };
          }(function (e) {
            if (!G0e(e)) return;
            const t = J0e(e.output_modalities),
              r = J0e(e.input_modalities),
              n = J0e(e.reasoning_effort),
              o = H0e(e.cost);
            return {
              ...(W0e(e.context_length) ? {
                context_length: e.context_length
              } : {}),
              ...(W0e(e.max_output_tokens) ? {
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
              ...(void 0 !== o ? {
                cost: o
              } : {})
            };
          }(e.capabilities), W0e(e.context_length) ? e.context_length : void 0),
          n = H0e(e.cost),
          o = z0e(e.cost) ?? z0e(G0e(e.capabilities) ? e.capabilities.cost : void 0) ?? function (e) {
            if (!G0e(e) || !Array.isArray(e.overrides)) return;
            let t;
            for (const r of e.overrides) {
              if (!G0e(r)) continue;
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
          ...(void 0 !== o ? {
            long_context_threshold_tokens: o
          } : {})
        };
      }
      function F0e(e) {
        return L0e(e).flatMap(e => {
          const t = N0e(e);
          return void 0 !== t ? [t] : [];
        });
      }
      function L0e(e) {
        return G0e(e) && Array.isArray(e.data) ? e.data : Array.isArray(e) ? e : [];
      }
      function U0e(e) {
        return L0e(e).some(j0e);
      }
      const B0e = ys.KC([ys.g1(ys.L5()), ys.YO(ys.g1(ys.L5()))]),
        $0e = ys.Ik({
          context_length: ys.ai().finite().positive().optional(),
          max_output_tokens: ys.ai().finite().positive().optional(),
          output_modalities: ys.YO(ys.Yj()).optional(),
          input_modalities: ys.YO(ys.Yj()).optional(),
          supports_tool_use: ys.zM().optional(),
          supports_streaming: ys.zM().optional(),
          supports_reasoning: ys.zM().optional(),
          supports_vision: ys.zM().optional(),
          reasoning_effort: ys.YO(ys.Yj()).optional(),
          cost: B0e.optional()
        }),
        q0e = ys.Ik({
          api_types: ys.YO(ys.Yj().min(1)).min(1).refine(e => e.some(e => D0e.has(e))),
          capabilities: $0e.optional(),
          cost: B0e.optional()
        });
      function j0e(e) {
        return q0e.safeParse(e).success;
      }
      function J0e(e) {
        if (Array.isArray(e)) return e.filter(e => "string" == typeof e);
      }
      function z0e(e) {
        const t = Array.isArray(e) ? e : [e];
        for (const e of t) {
          if (!G0e(e) || !G0e(e.long_context)) continue;
          const t = e.long_context.threshold_tokens;
          if ("number" == typeof t && Number.isFinite(t) && t > 0) return Math.floor(t);
        }
      }
      function H0e(e) {
        if (!G0e(e)) return;
        const t = {};
        for (const [r, n] of Object.entries(e)) "number" == typeof n && Number.isFinite(n) && (t[r] = n);
        return t;
      }
      function W0e(e) {
        return "number" == typeof e && Number.isFinite(e);
      }
      function G0e(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      const Y0e = 8388608,
        V0e = "[redacted]",
        K0e = /authorization|api[-_]?key|token|secret|password|credential/i,
        Z0e = new Set(),
        X0e = new aG.AsyncLocalStorage();