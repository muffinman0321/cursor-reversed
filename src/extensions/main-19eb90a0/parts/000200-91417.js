91417(e, t, r) {
      "use strict";

      r.d(t, {
        S: () => o,
        h: () => i
      });
      var n = r(16090),
        s = r(98106);
      class o extends n.T {
        constructor(e, t) {
          super(e, s.C.Unavailable), this.thresholdMs = t;
        }
      }
      function i(e) {
        let t = e;
        for (let e = 0; e < 10 && void 0 !== t; e++) {
          if (t instanceof o) return !0;
          t = t instanceof Error ? t.cause : void 0;
        }
        return !1;
      }
    },
    1429(e, t, r) {
      "use strict";

      r.d(t, {
        p: () => s
      });
      var n = r(95226);
      class s extends n.SK {
        constructor(e, t) {
          super(`Local loop cannot run this turn: ${e}`, {
            displayInfo: {
              ...o(e, t),
              isRetryable: !1
            }
          }), this.reason = e;
        }
      }
      function o(e, t) {
        return e.startsWith("private-inference-") ? {
          title: "Private inference can't run this turn",
          detail: a(e, t)
        } : {
          title: "Local loop can't run this turn",
          detail: `${a(e, t)} Disable agent_host_local_loop to run on the backend loop.`
        };
      }
      function i(e) {
        return void 0 === e.modelId ? "" : ` "${e.modelId}"`;
      }
      function a(e, t) {
        switch (e) {
          case "action-not-supported":
            return `The local loop only runs user-message turns, plan builds, resumes, summaries, goal continuations, question answers, shell commands, and background wakeups; this turn started from ${void 0 === t.actionCase ? "an unknown action" : `"${t.actionCase}"`}.`;
          case "mode-not-supported":
            {
              const e = void 0 === t.turnModeName ? "an unknown mode" : `mode ${t.turnModeName}`,
                r = function (e) {
                  switch (e) {
                    case "backgroundTaskCompletionAction":
                      return "Background wakeups";
                    case "resumeAction":
                      return "Resumes";
                    case "summarizeAction":
                      return "Summaries";
                    case "goalContinuationAction":
                      return "Goal continuations";
                    case "asyncAskQuestionCompletionAction":
                      return "Question answers";
                    case "shellCommandAction":
                      return "Shell commands";
                    default:
                      return;
                  }
                }(t.actionCase);
              return void 0 !== r ? `${r} only run locally in Agent, Plan, Ask, Debug, or Multitask mode conversations; this conversation is in ${e}.` : `The local loop only supports Agent, Plan, Ask, Debug, and Multitask modes; this turn runs in ${e}.`;
            }
          case "model-not-supported":
            return "The turn resolved no model id for the local loop to request.";
          case "custom-system-prompt-not-supported":
            return "Subagent turns with a custom system prompt are not supported on the local loop.";
          case "harness-not-supported":
            return "Turns with a harness override are not supported on the local loop.";
          case "exclude-workspace-context-not-supported":
            return "Turns that exclude workspace context are not supported on the local loop.";
          case "direct-meta-subagent-not-supported":
            return "Meta parent-child subagent turns are not supported on the local loop.";
          case "private-inference-unavailable":
            return "Private inference is configured but its runtime was not wired into this build. Turns fail rather than falling back to Cursor-managed models; remove the private-inference config (the enterprise private-inference.toml, or CURSOR_PRIVATE_INFERENCE_* for development) to use the backend loop.";
          case "private-inference-enablement-unavailable":
            return "Private inference is configured but your team's private inference setting could not be read. Turns fail rather than falling back to Cursor-managed models; retry, or reload the window.";
          case "private-inference-enrolled-after-activation":
            return "Private inference was enabled for your team after this window started. Turns no longer run on Cursor-managed models; reload the window to run them on private inference.";
          case "private-inference-disabled-for-team":
            return "Private inference is configured on this device but is not enabled for your team. Turns fail rather than falling back to Cursor-managed models; ask your admin to enable private inference, or reload the window to run on Cursor-managed models.";
          case "private-inference-byok-not-supported":
            return `Private inference does not accept per-turn API keys (BYOK) on the request. Each catalog model uses the endpoint and credential from the config file${void 0 === t.modelId ? "" : ` ("${t.modelId}")`}. Remove the custom key from this model or pick a catalog model.`;
          case "private-inference-model-not-in-catalog":
            {
              const e = t.catalogModelIds?.join(", ");
              return `The requested model${i(t)} is not in the private inference catalog${e ? ` (available: ${e})` : ""}. Pick one of the configured models.`;
            }
          case "private-inference-reasoning-not-supported":
            {
              const e = t.reasoning?.requested,
                r = t.reasoning?.supported.join(", ");
              return `The requested reasoning tier${e ? ` "${e}"` : ""} is not one the model${i(t)} declares${r ? ` (supported: ${r})` : ""}. Pick a supported tier.`;
            }
          case "private-inference-context-not-supported":
            {
              const e = t.contextWindow?.requested,
                r = t.contextWindow?.supported.map(e => e.toLocaleString()).join(", ");
              return `The requested context window${e ? ` "${e}"` : ""} is not one the model${i(t)} advertises${r ? ` (supported token counts: ${r})` : ""}. Pick a supported context size.`;
            }
          case "private-inference-vision-not-supported":
            {
              const e = t.imageCount ?? 0,
                r = 1 === e ? "the attached image was not sent" : `the ${e} attached images were not sent`;
              return `The model${i(t)} is not configured for image input, so ${r}. Remove the attachment, or have your admin set vision = true on this model's private-inference.toml entry if the model accepts images.`;
            }
          default:
            return e;
        }
      }
    },
    51635(e, t, r) {
      "use strict";

      r.d(t, {
        SY: () => i,
        au: () => a,
        gy: () => c
      });
      var n = r(95981),
        s = r(69584);
      const o = new Set([s.xyI.AGENT, s.xyI.PLAN, s.xyI.ASK, s.xyI.DEBUG, s.xyI.MULTITASK]);
      function i(e) {
        switch (e.action.case) {
          case "userMessageAction":
            return e.action.value.userMessage?.mode;
          case "executePlanAction":
            return e.action.value.executionMode === s.xyI.UNSPECIFIED ? s.xyI.AGENT : e.action.value.executionMode;
          default:
            return;
        }
      }
      function a(e, t) {
        return (0, n.wLs)(t.mode, i(e));
      }
      function c(e) {
        return Boolean(e.subagentTypeName || e.parentAgentToolCallId);
      }
      r.d(t, ["nn", 0, o]);
    },
    56151(e, t, r) {
      "use strict";

      r.d(t, {
        Am: () => m,
        ct: () => g,
        eS: () => _,
        kI: () => x,
        lJ: () => P,
        mX: () => v,
        qk: () => A,
        qo: () => f,
        qt: () => S
      });
      var n,
        s = r(14170),
        o = r(33002),
        i = r(37949),
        a = r(98875),
        c = r(46144),
        l = r(51635),
        u = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        },
        d = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        };
      const p = (0, i.h)("@anysphere/agent-host:local-loop-turn-telemetry");
      function m(e, t) {
        return e.with(a.b6, {
          ...e.get(a.b6),
          requestId: t.attemptRequestId,
          reqId: t.attemptRequestId,
          "composer.id": t.composerId,
          "agent_host.local_loop": !0
        });
      }
      const h = "local_loop";
      function f(e, t) {
        const r = (0, i.o1)(e, {
          loop: h
        });
        return r.with(c.Fm, (0, c.ts)({
          backend: r.get(c.Fm),
          labels: {
            loop: h,
            ...t
          }
        }));
      }
      function g(e, t) {
        return void 0 === t || 0 === Object.keys(t).length ? e : e.with(c.Fm, (0, c.ts)({
          backend: e.get(c.Fm),
          labels: {
            ...t
          }
        }));
      }
      const y = {
          book: e => e()
        },
        w = (0, o.cF)(Symbol("localLoopRunFailureSink"), y);
      function v(e) {
        return e.with(w, y);
      }
      class _ {
        constructor(e = y) {
          this.runSink = e, n.set(this, []), this.sink = {
            book: e => {
              u(this, n, "f").push(e);
            }
          };
        }
        dropHeld() {
          d(this, n, [], "f");
        }
        flushHeld(e) {
          const t = u(this, n, "f");
          d(this, n, [], "f");
          for (const r of t) this.runSink.book(() => {
            try {
              r();
            } catch (t) {
              p.warn(e, "Held turn teardown telemetry failed", {
                error: t instanceof Error ? t.stack ?? t.message : String(t)
              });
            }
          });
        }
      }
      n = new WeakMap();
      const b = "unknown";
      function S(e) {
        let t = b;
        const {
          onHeader: r
        } = e.runOptions;
        return {
          options: {
            ...e,
            runOptions: {
              ...e.runOptions,
              onHeader: e => {
                const n = e.get(s.E);
                null !== n && "" !== n && (t = n), r?.(e);
              }
            }
          },
          transportMode: () => t
        };
      }
      const k = "agent_host.local_loop.turn.result",
        I = "agent_host.local_loop.turn.duration_ms";
      function x(e, t, r) {
        return void 0 === t ? e : {
          run: async n => {
            const s = performance.now();
            let o = !1;
            const i = S(n);
            try {
              await e.run(i.options);
            } catch (e) {
              throw o = !0, e;
            } finally {
              const e = performance.now() - s,
                a = {
                  ...r,
                  issubagent: (0, l.gy)(n.runOptions) ? "true" : "false",
                  outcome: E(n, o),
                  transport_mode: i.transportMode()
                };
              C(k, () => t.increment?.({
                stat: k,
                value: 1,
                tags: a
              })), C(I, () => t.distribution({
                stat: I,
                value: e,
                tags: a
              }));
            }
          },
          dispose: () => e.dispose()
        };
      }
      function E(e, t) {
        return e.ctx.canceled || e.conversationActionManager.abortRequested ? "aborted" : t ? "error" : "success";
      }
      function C(e, t) {
        try {
          t();
        } catch (t) {
          console.warn(`${e} not emitted`, t instanceof Error ? t.name : typeof t);
        }
      }
      const T = new Set(["textDelta", "thinkingDelta", "partialToolCall", "toolCallStarted", "toolCallDelta"]);
      function P(e) {
        const {
          onTtftBreakdown: t
        } = e;
        if (void 0 === t) return {
          beginAttempt: () => {},
          markRunStreamStart: () => {},
          markFirstInvocationStart: () => {},
          wrapListener: e => e
        };
        const r = e.now ?? (() => performance.now());
        let n,
          s = !1;
        const o = o => {
          const i = n,
            a = i?.runStreamStartedAt;
          if (s || void 0 === i || void 0 === a) return;
          if (!function (e) {
            const t = e.message.case;
            if (void 0 === t || !T.has(t)) return !1;
            if ("textDelta" === e.message.case) {
              const t = e.message.value;
              return !t.isServerNotice && t.text.length > 0;
            }
            return !0;
          }(o)) return;
          s = !0;
          const c = r(),
            {
              firstInvocationStartedAt: l
            } = i,
            u = void 0 === l ? {
              providerTtftMs: c - a
            } : {
              providerTtftMs: c - l,
              clientPrepMs: l - a
            };
          try {
            t({
              serverFirstTokenMs: c - i.startedAt,
              preStreamSetupMs: a - i.startedAt,
              waitForFirstEventMs: 0,
              ...u,
              slowPoolWaitMs: 0,
              clock: "client"
            }, i.attempt);
          } catch (t) {
            p.warn(e.ctx, "onTtftBreakdown callback failed", {
              requestId: e.requestId,
              error: t instanceof Error ? t.stack ?? t.message : String(t)
            });
          }
        };
        return {
          beginAttempt: e => {
            n = {
              attempt: e,
              startedAt: r()
            };
          },
          markRunStreamStart: () => {
            void 0 !== n && void 0 === n.runStreamStartedAt && (n.runStreamStartedAt = r());
          },
          markFirstInvocationStart: () => {
            void 0 !== n && void 0 !== n.runStreamStartedAt && void 0 === n.firstInvocationStartedAt && (n.firstInvocationStartedAt = r());
          },
          wrapListener: e => {
            const {
              enqueuePostTurnEndedWork: t,
              flushPostTurnEndedWork: r
            } = e;
            return {
              sendUpdate: (t, r) => (o(r), e.sendUpdate(t, r)),
              query: (t, r) => e.query(t, r),
              enqueuePostTurnEndedWork: void 0 === t ? void 0 : r => t.call(e, r),
              flushPostTurnEndedWork: void 0 === r ? void 0 : t => r.call(e, t)
            };
          }
        };
      }
      function A(e) {
        try {
          const t = (0, a.mJ)(e);
          if (void 0 === t) return {};
          const r = `00-${t.traceId}-${t.spanId}-${t.traceFlags.toString(16).padStart(2, "0")}`;
          return {
            traceparent: r,
            "backend-traceparent": r
          };
        } catch {
          return {};
        }
      }
      r.d(t, ["n8", 0, w, "rJ", 0, b]);
    }